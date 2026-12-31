// ============================================================================
// Little Roots Academy — Live Supabase Data Adapter (data-store.js)
// Source of truth: Supabase (Auth + Postgres RLS + Storage + Realtime)
// localStorage is used ONLY as an offline read cache & UI preference store.
// ============================================================================

(function () {
  const SUPABASE_URL = "https://wrqxfvaipekluyyzvezl.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Hqz_7NIhFe3Hsivuet-vTQ_5t4bREuN";
  const CACHE_KEY = "lr_os_offline_cache_v1";

  let client = null;
  let realtimeChannel = null;

  function getClient() {
    if (client) return client;
    if (window.supabase && typeof window.supabase.createClient === "function") {
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: false,
        },
      });
    }
    return client;
  }

  function readCache(key, fallback) {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed && key in parsed ? parsed[key] : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeCache(key, value) {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      parsed[key] = value;
      parsed._updatedAt = new Date().toISOString();
      localStorage.setItem(CACHE_KEY, JSON.stringify(parsed));
    } catch (_) {}
  }

  function clearCache() {
    try {
      localStorage.removeItem(CACHE_KEY);
    } catch (_) {}
  }

  async function requireClient() {
    const sb = getClient();
    if (!sb) throw new Error("Supabase SDK not loaded");
    return sb;
  }

  // ---- Auth ----
  async function signIn(email, password) {
    const sb = await requireClient();
    const { data, error } = await sb.auth.signInWithPassword({
      email: String(email || "").trim().toLowerCase(),
      password: String(password || ""),
    });
    if (error) throw error;
    const profile = await getProfile();
    return { session: data.session, user: data.user, profile };
  }

  async function signUpParent({ email, password, fullName }) {
    const sb = await requireClient();
    const { data, error } = await sb.auth.signUp({
      email: String(email || "").trim().toLowerCase(),
      password: String(password || ""),
      options: { data: { full_name: String(fullName || "").trim() } },
    });
    if (error) throw error;
    return data;
  }

  async function signOut() {
    const sb = getClient();
    if (realtimeChannel && sb) {
      try { await sb.removeChannel(realtimeChannel); } catch (_) {}
      realtimeChannel = null;
    }
    clearCache();
    if (sb) await sb.auth.signOut();
  }

  async function getSession() {
    const sb = getClient();
    if (!sb) return null;
    const { data } = await sb.auth.getSession();
    return data ? data.session : null;
  }

  async function getProfile() {
    const sb = await requireClient();
    const { data: userRes } = await sb.auth.getUser();
    const user = userRes && userRes.user;
    if (!user) return null;

    const { data: profile, error } = await sb
      .from("profiles")
      .select("id, email, full_name, role, title")
      .eq("id", user.id)
      .maybeSingle();
    if (error) throw error;

    let assignedClassrooms = [];
    let isFloater = false;
    let guardianId = null;

    if (profile && profile.role === "teacher") {
      const { data: st } = await sb
        .from("staff")
        .select("assigned_classrooms, is_floater")
        .eq("user_id", user.id)
        .maybeSingle();
      if (st) {
        assignedClassrooms = st.assigned_classrooms || [];
        isFloater = !!st.is_floater;
      }
    } else if (profile && profile.role === "parent") {
      const { data: g } = await sb
        .from("guardians")
        .select("id")
        .eq("user_id", user.id)
        .maybeSingle();
      if (g) guardianId = g.id;
    }

    const enriched = profile
      ? Object.assign({}, profile, { assignedClassrooms, isFloater, guardianId })
      : null;
    if (enriched) writeCache("profile", enriched);
    return enriched;
  }

  // ---- Classrooms & Children ----
  async function loadClassrooms() {
    try {
      const sb = await requireClient();
      const { data, error } = await sb.from("classrooms").select("*").order("id");
      if (error) throw error;
      writeCache("classrooms", data || []);
      return data || [];
    } catch (err) {
      return readCache("classrooms", []);
    }
  }

  async function loadChildren() {
    try {
      const sb = await requireClient();
      const { data, error } = await sb
        .from("children")
        .select("*")
        .order("full_name");
      if (error) throw error;
      writeCache("children", data || []);
      return data || [];
    } catch (err) {
      return readCache("children", []);
    }
  }

  async function updatePhotoConsent(childId, photoConsent) {
    const sb = await requireClient();
    const valid = ["none", "family_only", "classroom_group"];
    if (!valid.includes(photoConsent)) throw new Error("Invalid photo consent value");
    const { data, error } = await sb
      .from("children")
      .update({ photo_consent: photoConsent, updated_at: new Date().toISOString() })
      .eq("id", childId)
      .select("*")
      .single();
    if (error) throw error;
    return data;
  }

  // ---- Enrollment -> Admin Placement ----
  async function loadEnrollments() {
    try {
      const sb = await requireClient();
      const { data, error } = await sb
        .from("enrollments")
        .select("*")
        .order("submitted_at", { ascending: false });
      if (error) throw error;
      writeCache("enrollments", data || []);
      return data || [];
    } catch (err) {
      return readCache("enrollments", []);
    }
  }

  async function submitEnrollment(payload) {
    const sb = await requireClient();
    const { data: userRes } = await sb.auth.getUser();
    const user = userRes && userRes.user;
    if (!user) throw new Error("Please sign in to submit an enrollment.");

    // Ensure guardian record exists for this parent
    let { data: guardian } = await sb
      .from("guardians")
      .select("id, full_name, email")
      .eq("user_id", user.id)
      .maybeSingle();

    if (!guardian) {
      const { data: createdG, error: gErr } = await sb
        .from("guardians")
        .insert({
          user_id: user.id,
          full_name: payload.parentName || user.email,
          email: payload.parentEmail || user.email,
          phone: payload.parentPhone || "",
          emergency_contact: payload.emergencyContact || "",
        })
        .select("*")
        .single();
      if (gErr) throw gErr;
      guardian = createdG;
    }

    const parts = String(payload.childName || "").trim().split(/\s+/);
    const firstName = parts[0] || "Student";
    const lastName = parts.slice(1).join(" ");
    const consent = ["none", "family_only", "classroom_group"].includes(payload.photoConsent)
      ? payload.photoConsent
      : "family_only";

    // 1. Insert pending child
    const { data: child, error: cErr } = await sb
      .from("children")
      .insert({
        first_name: firstName,
        last_name: lastName,
        full_name: String(payload.childName || "").trim(),
        dob: payload.childDob || null,
        age_label: payload.ageLabel || "",
        classroom_id: null,
        enrollment_status: "pending",
        photo_consent: consent,
        allergies: payload.allergies || "None known",
        created_by: user.id,
      })
      .select("*")
      .single();
    if (cErr) throw cErr;

    // 2. Link child to guardian
    const { error: cgErr } = await sb.from("child_guardians").insert({
      child_id: child.id,
      guardian_id: guardian.id,
      is_primary: true,
    });
    if (cgErr) throw cgErr;

    // 3. Insert enrollment record
    const { data: enrollment, error: eErr } = await sb
      .from("enrollments")
      .insert({
        child_id: child.id,
        guardian_id: guardian.id,
        submitted_by: user.id,
        requested_classroom_id: payload.requestedClassroomId || null,
        status: "pending",
        child_name: child.full_name,
        child_dob: payload.childDob || null,
        parent_name: payload.parentName || guardian.full_name,
        parent_email: payload.parentEmail || guardian.email,
        parent_phone: payload.parentPhone || "",
        emergency_contact: payload.emergencyContact || "",
        allergies: payload.allergies || "None known",
        photo_consent: consent,
        notes: payload.notes || "",
      })
      .select("*")
      .single();
    if (eErr) throw eErr;

    // Optional initial pickup PIN
    if (payload.pickupPin && String(payload.pickupPin).trim().length >= 4) {
      await addAuthorizedPickup(
        child.id,
        payload.parentName || guardian.full_name,
        "Parent",
        payload.parentPhone || "",
        payload.pickupPin
      );
    }

    return { child, enrollment };
  }

  async function placeEnrollment(enrollmentId, classroomId) {
    const sb = await requireClient();
    const { data: userRes } = await sb.auth.getUser();
    const user = userRes && userRes.user;

    const { data: enr, error: eErr } = await sb
      .from("enrollments")
      .update({
        status: "placed",
        placed_classroom_id: classroomId,
        placed_at: new Date().toISOString(),
        placed_by: user ? user.id : null,
      })
      .eq("id", enrollmentId)
      .select("*")
      .single();
    if (eErr) throw eErr;

    const { data: child, error: cErr } = await sb
      .from("children")
      .update({
        classroom_id: classroomId,
        enrollment_status: "placed",
        updated_at: new Date().toISOString(),
      })
      .eq("id", enr.child_id)
      .select("*")
      .single();
    if (cErr) throw cErr;

    return { enrollment: enr, child };
  }

  // ---- Attendance (Check-In / Check-Out) ----
  async function loadAttendance(dateStr) {
    const targetDate = dateStr || chicagoToday();
    try {
      const sb = await requireClient();
      const { data, error } = await sb
        .from("attendance")
        .select("*")
        .eq("attendance_date", targetDate)
        .order("updated_at", { ascending: false });
      if (error) throw error;
      writeCache("attendance_" + targetDate, data || []);
      return data || [];
    } catch (err) {
      return readCache("attendance_" + targetDate, []);
    }
  }

  async function checkInChild(childId, classroomId, notes) {
    const sb = await requireClient();
    const { data: userRes } = await sb.auth.getUser();
    const today = chicagoToday();
    const nowIso = new Date().toISOString();

    const { data: existing } = await sb
      .from("attendance")
      .select("id")
      .eq("child_id", childId)
      .eq("attendance_date", today)
      .maybeSingle();

    if (existing) {
      const { data, error } = await sb
        .from("attendance")
        .update({
          classroom_id: classroomId,
          status: "checked_in",
          check_in_at: nowIso,
          check_out_at: null,
          checked_in_by: userRes && userRes.user ? userRes.user.id : null,
          notes: notes || "Checked in",
          updated_at: nowIso,
        })
        .eq("id", existing.id)
        .select("*")
        .single();
      if (error) throw error;
      return data;
    }

    const { data, error } = await sb
      .from("attendance")
      .insert({
        child_id: childId,
        classroom_id: classroomId,
        attendance_date: today,
        status: "checked_in",
        check_in_at: nowIso,
        checked_in_by: userRes && userRes.user ? userRes.user.id : null,
        notes: notes || "Checked in",
      })
      .select("*")
      .single();
    if (error) throw error;
    return data;
  }

  async function checkOutChild(childId, verifiedBy, notes) {
    const sb = await requireClient();
    const { data: userRes } = await sb.auth.getUser();
    const today = chicagoToday();
    const nowIso = new Date().toISOString();

    const { data: existing } = await sb
      .from("attendance")
      .select("id")
      .eq("child_id", childId)
      .eq("attendance_date", today)
      .maybeSingle();

    if (!existing) {
      const { data, error } = await sb
        .from("attendance")
        .insert({
          child_id: childId,
          attendance_date: today,
          status: "checked_out",
          check_out_at: nowIso,
          checked_out_by: userRes && userRes.user ? userRes.user.id : null,
          pickup_verified_by: verifiedBy || "",
          notes: notes || "Checked out",
        })
        .select("*")
        .single();
      if (error) throw error;
      return data;
    }

    const { data, error } = await sb
      .from("attendance")
      .update({
        status: "checked_out",
        check_out_at: nowIso,
        checked_out_by: userRes && userRes.user ? userRes.user.id : null,
        pickup_verified_by: verifiedBy || "",
        notes: notes || "Checked out",
        updated_at: nowIso,
      })
      .eq("id", existing.id)
      .select("*")
      .single();
    if (error) throw error;
    return data;
  }

  // ---- Authorized Pickups (Hashed PINs) & Custody Alerts ----
  async function loadAuthorizedPickups(childId) {
    const sb = await requireClient();
    let q = sb
      .from("authorized_pickups")
      .select("id, child_id, full_name, relationship, phone, is_active, created_at")
      .eq("is_active", true);
    if (childId) q = q.eq("child_id", childId);
    const { data, error } = await q.order("created_at");
    if (error) throw error;
    return data || [];
  }

  async function addAuthorizedPickup(childId, fullName, relationship, phone, pin) {
    const sb = await requireClient();
    const { data, error } = await sb.rpc("add_authorized_pickup", {
      p_child_id: childId,
      p_full_name: fullName,
      p_relationship: relationship || "Authorized Pickup",
      p_phone: phone || "",
      p_pin: String(pin || "").trim(),
    });
    if (error) throw error;
    return data;
  }

  async function verifyPickupPin(childId, pin) {
    const sb = await requireClient();
    const { data, error } = await sb.rpc("verify_pickup_pin", {
      p_child_id: childId,
      p_pin: String(pin || "").trim(),
    });
    if (error) throw error;
    return data;
  }

  async function loadCustodyAlerts() {
    const sb = await requireClient();
    const { data, error } = await sb.from("custody_alerts").select("*").order("updated_at", { ascending: false });
    if (error) throw error;
    return data || [];
  }

  async function saveCustodyAlert(payload) {
    const sb = await requireClient();
    const uid = await currentUserId();
    const { data: existing, error: readError } = await sb
      .from("custody_alerts").select("id").eq("child_id", payload.childId).maybeSingle();
    if (readError) throw readError;
    const patch = {
      active: payload.active !== false,
      note: payload.note || "",
      updated_by: uid,
      updated_at: new Date().toISOString(),
    };
    if (payload.restrictedPerson !== undefined) patch.restricted_person = payload.restrictedPerson;
    if (payload.courtOrderRef !== undefined) patch.court_order_ref = payload.courtOrderRef;
    const q = existing
      ? sb.from("custody_alerts").update(patch).eq("id", existing.id)
      : sb.from("custody_alerts").insert(Object.assign({ child_id: payload.childId }, patch));
    const { data, error } = await q.select("*").single();
    if (error) throw error;
    return data;
  }

  async function loadReleaseLogs() {
    const sb = await requireClient();
    const { data, error } = await sb.from("release_logs").select("*").order("created_at", { ascending: false }).limit(100);
    if (error) throw error;
    return data || [];
  }

  async function loadActivityFeed() {
    const sb = await requireClient();
    const { data, error } = await sb.from("activity_feed").select("*").order("created_at", { ascending: false }).limit(100);
    if (error) throw error;
    return data || [];
  }

  async function loadPinLockouts() {
    const sb = await requireClient();
    const { data, error } = await sb.from("pin_lockouts").select("*").order("created_at", { ascending: false }).limit(30);
    if (error) throw error;
    return data || [];
  }

  async function resolvePinLockout(id, unlock) {
    const sb = await requireClient();
    const { data, error } = await sb.rpc("resolve_pin_lockout", { p_lockout: id, p_unlock: !!unlock });
    if (error) throw error;
    return data;
  }

  // ---- Incidents & Medications (with Parent Signatures) ----
  async function loadIncidents() {
    const sb = await requireClient();
    const { data, error } = await sb
      .from("incidents")
      .select("*")
      .order("occurred_at", { ascending: false });
    if (error) throw error;
    writeCache("incidents", data || []);
    return data || [];
  }

  async function saveIncident(payload) {
    const sb = await requireClient();
    const { data, error } = await sb
      .from("incidents")
      .insert({
        child_id: payload.childId,
        classroom_id: payload.classroomId || null,
        incident_type: payload.incidentType || "General",
        severity: payload.severity || "minor",
        description: payload.description || "",
        action_taken: payload.actionTaken || "",
        logged_by_name: payload.loggedByName || "",
      })
      .select("*")
      .single();
    if (error) throw error;
    return data;
  }

  async function signIncident(incidentId, signatureName) {
    const sb = await requireClient();
    const { data: userRes } = await sb.auth.getUser();
    const { data, error } = await sb
      .from("incidents")
      .update({
        parent_signed: true,
        parent_signature_name: signatureName,
        parent_signed_at: new Date().toISOString(),
        parent_signed_by: userRes && userRes.user ? userRes.user.id : null,
      })
      .eq("id", incidentId)
      .select("*")
      .single();
    if (error) throw error;
    return data;
  }

  async function loadMedications() {
    const sb = await requireClient();
    const { data, error } = await sb
      .from("medications")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    writeCache("medications", data || []);
    return data || [];
  }

  async function saveMedication(payload) {
    const sb = await requireClient();
    const { data, error } = await sb
      .from("medications")
      .insert({
        child_id: payload.childId,
        classroom_id: payload.classroomId || null,
        medication_name: payload.medicationName,
        dosage: payload.dosage,
        schedule: payload.schedule || "",
        administered_by_name: payload.administeredByName || "",
        notes: payload.notes || "",
      })
      .select("*")
      .single();
    if (error) throw error;
    return data;
  }

  async function signMedication(medicationId, signatureName) {
    const sb = await requireClient();
    const { data: userRes } = await sb.auth.getUser();
    const { data, error } = await sb
      .from("medications")
      .update({
        parent_signed: true,
        parent_signature_name: signatureName,
        parent_signed_at: new Date().toISOString(),
        parent_signed_by: userRes && userRes.user ? userRes.user.id : null,
      })
      .eq("id", medicationId)
      .select("*")
      .single();
    if (error) throw error;
    return data;
  }

  // ---- Photos (Supabase Storage + Consent Enforcement) ----
  async function loadPhotos() {
    const sb = await requireClient();
    const { data, error } = await sb
      .from("photos")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    const rows = data || [];
    // Attach short-lived signed URLs for private bucket photos
    for (const row of rows) {
      if (row.storage_path && !row.storage_path.startsWith("http") && !row.storage_path.startsWith("./")) {
        const { data: signed } = await sb.storage
          .from("classroom-photos")
          .createSignedUrl(row.storage_path, 3600);
        if (signed && signed.signedUrl) row.signed_url = signed.signedUrl;
      } else {
        row.signed_url = row.storage_path;
      }
    }
    return rows;
  }

  async function uploadPhoto({ file, classroomId, caption, isGroupPhoto, taggedChildIds, childrenList, uploadedByName }) {
    const sb = await requireClient();
    const tagged = Array.isArray(taggedChildIds) ? taggedChildIds : [];
    const lookup = Array.isArray(childrenList) ? childrenList : await loadChildren();

    // Client-side consent check before touching Storage (DB trigger also enforces!)
    const taggedKids = lookup.filter((c) => tagged.includes(c.id));
    const noConsentKids = taggedKids.filter((c) => c.photo_consent === "none");
    if (noConsentKids.length > 0) {
      throw new Error(
        "Photo consent blocked: " +
          noConsentKids.map((c) => c.full_name).join(", ") +
          " has photo consent set to 'No photos'."
      );
    }
    if (isGroupPhoto) {
      const familyOnlyKids = taggedKids.filter((c) => c.photo_consent === "family_only");
      if (familyOnlyKids.length > 0) {
        throw new Error(
          "Group post blocked: " +
            familyOnlyKids.map((c) => c.full_name).join(", ") +
            " is restricted to 'Photos for my family only'. Uncheck Classroom Group Post or remove them."
        );
      }
    }

    const ext = file && file.name ? file.name.split(".").pop().toLowerCase() : "jpg";
    const safeName = Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;
    const storagePath = (classroomId || "C4") + "/" + safeName;

    if (file) {
      const { error: upErr } = await sb.storage
        .from("classroom-photos")
        .upload(storagePath, file, { upsert: false });
      if (upErr) throw upErr;
    }

    const { data, error } = await sb
      .from("photos")
      .insert({
        classroom_id: classroomId || "C4",
        storage_path: storagePath,
        caption: caption || "",
        is_group_photo: !!isGroupPhoto,
        tagged_child_ids: tagged,
        uploaded_by_name: uploadedByName || "",
      })
      .select("*")
      .single();
    if (error) throw error;
    return data;
  }

  // ---- Messages, Drills, Staff Credentials, Meal Counts, Billing ----
  async function loadMessages() {
    const sb = await requireClient();
    const { data, error } = await sb.from("messages").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return data || [];
  }

  async function sendMessage(payload) {
    const sb = await requireClient();
    const { data, error } = await sb
      .from("messages")
      .insert({
        child_id: payload.childId || null,
        classroom_id: payload.classroomId || null,
        sender_name: payload.senderName || "User",
        sender_role: payload.senderRole || "parent",
        recipient_role: payload.recipientRole || "teacher",
        category: payload.category || "general",
        body: payload.body,
      })
      .select("*")
      .single();
    if (error) throw error;
    return data;
  }

  async function loadDrills() {
    const sb = await requireClient();
    const { data, error } = await sb.from("drills").select("*").order("drill_date", { ascending: false });
    if (error) throw error;
    return data || [];
  }

  async function saveDrill(payload) {
    const sb = await requireClient();
    const { data, error } = await sb.from("drills").insert(payload).select("*").single();
    if (error) throw error;
    return data;
  }

  async function loadStaff() {
    const sb = await requireClient();
    const { data, error } = await sb.from("staff").select("*").order("full_name");
    if (error) throw error;
    return data || [];
  }

  async function loadStaffCredentials() {
    const sb = await requireClient();
    const { data, error } = await sb.from("staff_credentials").select("*").order("expires_on");
    if (error) throw error;
    return data || [];
  }

  async function saveStaffCredential(payload) {
    const sb = await requireClient();
    const { data, error } = await sb.from("staff_credentials").insert(payload).select("*").single();
    if (error) throw error;
    return data;
  }

  async function loadMealCounts() {
    const sb = await requireClient();
    const { data, error } = await sb.from("meal_counts").select("*").order("meal_date", { ascending: false });
    if (error) throw error;
    return data || [];
  }

  async function saveMealCount(payload) {
    const sb = await requireClient();
    const { data, error } = await sb.from("meal_counts").insert(payload).select("*").single();
    if (error) throw error;
    return data;
  }

  async function loadBilling() {
    const sb = await requireClient();
    const { data, error } = await sb.from("billing").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return data || [];
  }

  async function saveBilling(payload) {
    const sb = await requireClient();
    const { data, error } = await sb.from("billing").insert(payload).select("*").single();
    if (error) throw error;
    return data;
  }


  // ==========================================================================
  // FROST10: Director ops, subsidy, messaging, one-day pickups, staff, emergency
  // All calls run as the signed-in user; Postgres RLS enforces role access.
  // ==========================================================================
  async function currentUserId() {
    const sb = await requireClient();
    const { data } = await sb.auth.getUser();
    return data && data.user ? data.user.id : null;
  }

  function isUuid(v) {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(v || ""));
  }

  function chicagoToday() {
    try {
      return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    } catch (_) {
      return new Date().toISOString().slice(0, 10);
    }
  }

  function parseDurationLabel(label) {
    const s = String(label || "");
    const m = s.match(/(\d+)\s*m/i);
    const sec = s.match(/(\d+)\s*s/i);
    if (!m && !sec) return null;
    return (m ? Number(m[1]) * 60 : 0) + (sec ? Number(sec[1]) : 0);
  }

  function formatDuration(seconds) {
    const n = Number(seconds);
    if (!isFinite(n) || n <= 0) return "";
    return Math.floor(n / 60) + "m " + String(n % 60).padStart(2, "0") + "s";
  }

  const DRILL_TYPE_LABEL = { fire: "Fire", tornado: "Tornado", lockdown: "Lockdown", earthquake: "Earthquake" };

  async function loadOpsDrills() {
    const sb = await requireClient();
    const { data, error } = await sb.from("drills").select("*").order("drill_date", { ascending: false }).order("created_at", { ascending: false });
    if (error) throw error;
    return (data || []).map((d) => ({
      id: d.id,
      type: DRILL_TYPE_LABEL[d.drill_type] || d.drill_type,
      date: d.drill_date,
      time: d.drill_time || "",
      durationSec: d.duration_seconds || 0,
      durationLabel: d.duration_label || formatDuration(d.duration_seconds),
      staffCount: d.headcount_staff == null ? 0 : d.headcount_staff,
      childrenCount: d.headcount_children == null ? 0 : d.headcount_children,
      notes: d.notes || "",
    }));
  }

  async function insertOpsDrill(rec) {
    const sb = await requireClient();
    const uid = await currentUserId();
    const type = String(rec.type || "fire").toLowerCase();
    const { data, error } = await sb
      .from("drills")
      .insert({
        drill_type: ["fire", "tornado", "lockdown", "earthquake"].includes(type) ? type : "fire",
        drill_date: rec.date,
        drill_time: rec.time || null,
        duration_seconds: rec.durationSec || parseDurationLabel(rec.durationLabel),
        duration_label: rec.durationLabel || null,
        headcount_staff: rec.staffCount == null ? null : rec.staffCount,
        headcount_children: rec.childrenCount == null ? null : rec.childrenCount,
        notes: rec.notes || "",
        logged_by: uid,
      })
      .select("*")
      .single();
    if (error) throw error;
    return data;
  }

  async function loadCredentialProfiles() {
    const sb = await requireClient();
    const { data, error } = await sb.from("staff_credential_profiles").select("*").order("ui_key");
    if (error) throw error;
    return (data || []).map((c) => ({
      id: c.ui_key,
      name: c.staff_name,
      role: c.role_label,
      bgCheckExp: c.bg_check_exp,
      cprExp: c.cpr_exp,
      trainingHours: c.training_hours,
      trainingGoal: c.training_goal,
    }));
  }

  async function saveCredentialProfile(c) {
    const sb = await requireClient();
    const { data, error } = await sb
      .from("staff_credential_profiles")
      .update({
        bg_check_exp: c.bgCheckExp || null,
        cpr_exp: c.cprExp || null,
        training_hours: Number(c.trainingHours) || 0,
        training_goal: Number(c.trainingGoal) || 18,
        updated_at: new Date().toISOString(),
      })
      .eq("ui_key", c.id)
      .select("ui_key");
    if (error) throw error;
    return data;
  }

  async function loadCenterLicenseRow() {
    const sb = await requireClient();
    const { data, error } = await sb.from("center_license").select("*").eq("id", "main").maybeSingle();
    if (error) throw error;
    if (!data) return null;
    return {
      licenseNumber: data.license_number,
      agency: data.agency,
      capacity: data.capacity,
      issuedDate: data.issued_date,
      expirationDate: data.expiration_date,
      renewalStatus: data.renewal_status,
      fireMarshalInspection: data.fire_marshal_inspection,
      healthInspection: data.health_inspection,
    };
  }

  async function saveCenterLicenseRow(lic) {
    const sb = await requireClient();
    const uid = await currentUserId();
    const { error } = await sb.from("center_license").upsert(
      {
        id: "main",
        license_number: lic.licenseNumber || "",
        agency: lic.agency || "Tennessee Department of Human Services",
        capacity: Number(lic.capacity) || 0,
        issued_date: lic.issuedDate || null,
        expiration_date: lic.expirationDate || null,
        renewal_status: lic.renewalStatus || "",
        fire_marshal_inspection: lic.fireMarshalInspection || "",
        health_inspection: lic.healthInspection || "",
        updated_by: uid,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "id" }
    );
    if (error) throw error;
    return true;
  }

  const MEAL_KEYS = ["breakfast", "amSnack", "lunch", "pmSnack"];

  async function loadCenterMealCounts(dateStr) {
    const sb = await requireClient();
    const day = dateStr || chicagoToday();
    const { data, error } = await sb.from("center_meal_counts").select("*").eq("meal_date", day);
    if (error) throw error;
    if (!data || !data.length) {
      // No row for today yet: carry the latest saved counts forward as the baseline.
      const { data: prev, error: pErr } = await sb.from("center_meal_counts").select("*").lt("meal_date", day).order("meal_date", { ascending: false }).limit(4);
      if (pErr) throw pErr;
      if (!prev || !prev.length) return null;
      const out = { date: day, monthLabel: prev[0].month_label || "", today: {}, monthToDate: {} };
      prev.forEach((r) => {
        out.today[r.meal_type] = r.children_served;
        out.monthToDate[r.meal_type] = r.month_to_date;
      });
      return out;
    }
    const out = { date: day, monthLabel: data[0].month_label || "", today: {}, monthToDate: {} };
    data.forEach((r) => {
      out.today[r.meal_type] = r.children_served;
      out.monthToDate[r.meal_type] = r.month_to_date;
    });
    return out;
  }

  async function saveCenterMealCounts(mc) {
    const sb = await requireClient();
    const uid = await currentUserId();
    const day = mc.date || chicagoToday();
    const rows = MEAL_KEYS.map((k) => ({
      meal_date: day,
      meal_type: k,
      children_served: Math.max(0, Number(mc.today && mc.today[k]) || 0),
      month_to_date: Math.max(0, Number(mc.monthToDate && mc.monthToDate[k]) || 0),
      month_label: mc.monthLabel || "",
      logged_by: uid,
      updated_at: new Date().toISOString(),
    }));
    const { error } = await sb.from("center_meal_counts").upsert(rows, { onConflict: "meal_date,meal_type" });
    if (error) throw error;
    return true;
  }

  async function loadSubsidyData() {
    const sb = await requireClient();
    const [profiles, logs] = await Promise.all([
      sb.from("subsidy_profiles").select("*"),
      sb.from("subsidy_hour_logs").select("*").order("log_date").order("created_at"),
    ]);
    if (profiles.error) throw profiles.error;
    if (logs.error) throw logs.error;
    const map = {};
    (profiles.data || []).forEach((p) => {
      map[p.child_id] = {
        funded: !!p.funded,
        programLabel: p.program_label || "TN Child Care Certificate",
        certificateId: p.certificate_id || "",
        authorizedWeeklyHrs: Number(p.authorized_weekly_hrs) || 40,
        logs: [],
      };
    });
    (logs.data || []).forEach((l) => {
      if (!map[l.child_id]) {
        map[l.child_id] = { funded: true, programLabel: "TN Child Care Certificate", certificateId: "", authorizedWeeklyHrs: 40, logs: [] };
      }
      map[l.child_id].logs.push({ id: l.id, date: l.log_date, checkIn: l.check_in, checkOut: l.check_out, hours: Number(l.hours) || 0 });
    });
    return map;
  }

  async function saveSubsidyProfileRow(childId, p) {
    const sb = await requireClient();
    const uid = await currentUserId();
    const { error } = await sb.from("subsidy_profiles").upsert(
      {
        child_id: childId,
        funded: !!p.funded,
        program_label: p.programLabel || "TN Child Care Certificate",
        certificate_id: p.certificateId || "",
        authorized_weekly_hrs: Number(p.authorizedWeeklyHrs) || 40,
        updated_by: uid,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "child_id" }
    );
    if (error) throw error;
    return true;
  }

  async function insertSubsidyHourLog(childId, log) {
    const sb = await requireClient();
    const uid = await currentUserId();
    const { data, error } = await sb
      .from("subsidy_hour_logs")
      .insert({
        child_id: childId,
        log_date: log.date || chicagoToday(),
        check_in: log.checkIn || "",
        check_out: log.checkOut || "",
        hours: Number(log.hours) || 0,
        logged_by: uid,
      })
      .select("*")
      .single();
    if (error) throw error;
    return data;
  }

  function timeLabelFromIso(iso) {
    if (!iso) return "";
    try {
      return new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/Chicago" });
    } catch (_) {
      return "";
    }
  }

  async function loadThreadMessages() {
    const sb = await requireClient();
    const { data, error } = await sb.from("messages").select("*").not("child_id", "is", null).order("created_at", { ascending: true });
    if (error) throw error;
    const map = {};
    (data || []).forEach((m) => {
      if (!map[m.child_id]) map[m.child_id] = [];
      map[m.child_id].push({
        id: m.id,
        senderRole: m.sender_role,
        senderName: m.sender_name,
        text: m.body,
        time: timeLabelFromIso(m.created_at),
        iso: m.created_at,
        kind: m.kind || "note",
        meta: m.meta || null,
        readByParent: !!m.read_by_parent,
        readByStaff: !!m.read_by_staff,
        readAt: m.read_label || (m.read_at ? timeLabelFromIso(m.read_at) : ""),
      });
    });
    return map;
  }

  async function sendThreadMessage(childId, classroomId, msg) {
    const sb = await requireClient();
    const uid = await currentUserId();
    const category = msg.kind === "absence" ? "sick_day" : msg.kind === "alt-pickup" ? "pickup_change" : "general";
    const { data, error } = await sb
      .from("messages")
      .insert({
        child_id: childId,
        classroom_id: classroomId || null,
        sender_id: uid,
        sender_name: msg.senderName || "User",
        sender_role: msg.senderRole,
        recipient_role: msg.senderRole === "parent" ? "teacher" : "parent",
        category,
        body: msg.text,
        kind: msg.kind || "note",
        meta: msg.meta || null,
        read_by_parent: !!msg.readByParent,
        read_by_staff: !!msg.readByStaff,
      })
      .select("*")
      .single();
    if (error) throw error;
    return data;
  }

  async function markThreadMessagesRead(messageIds, viewerRole, stamp) {
    if (!messageIds || !messageIds.length) return [];
    const sb = await requireClient();
    const patch = viewerRole === "parent" ? { read_by_parent: true } : { read_by_staff: true };
    patch.read_at = new Date().toISOString();
    patch.read_label = stamp || "";
    const { data, error } = await sb.from("messages").update(patch).in("id", messageIds).select("id");
    if (error) throw error;
    return data || [];
  }

  async function loadPickupRecords() {
    const sb = await requireClient();
    const { data, error } = await sb
      .from("authorized_pickups")
      .select("id, child_id, full_name, relationship, phone, is_active, one_day_only, expires_on, approved_via, created_at")
      .eq("is_active", true)
      .order("created_at");
    if (error) throw error;
    return data || [];
  }

  async function addOneDayPickup(childId, fullName, relationship, phone, expiresOn) {
    const sb = await requireClient();
    const { data, error } = await sb.rpc("add_one_day_pickup", {
      p_child_id: childId,
      p_full_name: fullName,
      p_relationship: relationship || "Alternate Pickup",
      p_phone: phone || "",
      p_expires_on: expiresOn || chicagoToday(),
    });
    if (error) throw error;
    return data;
  }

  async function loadTimecards() {
    const sb = await requireClient();
    const { data, error } = await sb.from("staff_timecards").select("*").order("sort_order");
    if (error) throw error;
    return (data || []).map((t) => ({
      id: t.ui_key,
      name: t.staff_name,
      role: t.role_label,
      homeRoom: t.home_room,
      status: t.status,
      clockInTime: t.clock_in_time || "",
      clockOutTime: t.clock_out_time || "",
      hoursToday: Number(t.hours_today) || 0,
    }));
  }

  async function saveTimecard(t) {
    const sb = await requireClient();
    const { data, error } = await sb
      .from("staff_timecards")
      .update({
        status: t.status === "in" ? "in" : "out",
        clock_in_time: t.clockInTime || "",
        clock_out_time: t.clockOutTime || "",
        hours_today: Number(t.hoursToday) || 0,
        updated_at: new Date().toISOString(),
      })
      .eq("ui_key", t.id)
      .select("ui_key");
    if (error) throw error;
    return data;
  }

  async function loadScheduleCells() {
    const sb = await requireClient();
    const { data, error } = await sb.from("weekly_schedule_cells").select("*").order("day").order("classroom_id").order("slot_idx");
    if (error) throw error;
    if (!data || !data.length) return null;
    const sched = {};
    data.forEach((c) => {
      if (!sched[c.day]) sched[c.day] = {};
      if (!sched[c.day][c.classroom_id]) sched[c.day][c.classroom_id] = [];
      sched[c.day][c.classroom_id][c.slot_idx] = { slot: c.slot, expectedKids: c.expected_kids, staff: c.staff_names || [] };
    });
    return sched;
  }

  async function saveScheduleCell(day, roomId, slotIdx, cell) {
    const sb = await requireClient();
    const { error } = await sb.from("weekly_schedule_cells").upsert(
      {
        day,
        classroom_id: roomId,
        slot_idx: slotIdx,
        slot: cell.slot,
        expected_kids: Number(cell.expectedKids) || 0,
        staff_names: cell.staff || [],
        updated_at: new Date().toISOString(),
      },
      { onConflict: "day,classroom_id,slot_idx" }
    );
    if (error) throw error;
    return true;
  }

  // One statement keeps moves and swaps atomic across classroom blocks.
  async function saveScheduleCells(changes) {
    const sb = await requireClient();
    if (!changes.length) return true;
    const days = Array.from(new Set(changes.map((c) => c.day)));
    const { data: current, error: readError } = await sb
      .from("weekly_schedule_cells")
      .select("day,classroom_id,slot_idx,slot,expected_kids,staff_names")
      .in("day", days);
    if (readError) throw readError;
    changes.forEach((c) => {
      const row = (current || []).find((r) => r.day === c.day && r.classroom_id === c.room && Number(r.slot_idx) === Number(c.idx));
      if (!row) throw new Error("Schedule block is unavailable.");
      if (c.expected && (JSON.stringify(row.staff_names || []) !== JSON.stringify(c.expected.staff || []) ||
          Number(row.expected_kids) !== Number(c.expected.expectedKids))) {
        throw new Error("This schedule block changed on another device.");
      }
    });
    const now = new Date().toISOString();
    const { data, error } = await sb.from("weekly_schedule_cells").upsert(
      changes.map((c) => ({
        day: c.day,
        classroom_id: c.room,
        slot_idx: c.idx,
        slot: c.cell.slot,
        expected_kids: Number(c.cell.expectedKids) || 0,
        staff_names: c.cell.staff || [],
        updated_at: now
      })),
      { onConflict: "day,classroom_id,slot_idx" }
    ).select("day,classroom_id,slot_idx");
    if (error) throw error;
    if (!data || data.length !== changes.length) throw new Error("Schedule change was not saved.");
    return true;
  }

  async function loadEmergencyData() {
    const sb = await requireClient();
    const [alerts, acks] = await Promise.all([
      sb.from("emergency_alerts").select("*").order("sent_at", { ascending: false }),
      sb.from("emergency_acknowledgements").select("*").order("created_at"),
    ]);
    if (alerts.error) throw alerts.error;
    if (acks.error) throw acks.error;
    return (alerts.data || []).map((a) => ({
      id: a.id,
      type: a.alert_type,
      label: a.label,
      title: a.title,
      message: a.message,
      sentAt: a.sent_label || timeLabelFromIso(a.sent_at),
      sentBy: a.sent_by,
      active: !!a.active,
      acknowledgements: (acks.data || [])
        .filter((k) => k.alert_id === a.id)
        .map((k) => ({
          id: k.id,
          guardianId: k.guardian_id,
          familyKey: k.family_key,
          familyName: k.family_name,
          childNames: k.child_names || [],
          acked: !!k.acked,
          ackedAt: k.acked_label || (k.acked_at ? timeLabelFromIso(k.acked_at) : ""),
        })),
    }));
  }

  async function createEmergencyAlert(alertObj, families) {
    const sb = await requireClient();
    const uid = await currentUserId();
    const { data: alert, error } = await sb
      .from("emergency_alerts")
      .insert({
        alert_type: alertObj.type || "weather",
        label: alertObj.label || "Emergency Alert",
        title: alertObj.title || "Emergency Notice",
        message: alertObj.message || "",
        sent_label: alertObj.sentAt || "",
        sent_by: alertObj.sentBy || "",
        sent_by_user: uid,
        active: true,
      })
      .select("*")
      .single();
    if (error) throw error;
    if (families && families.length) {
      const { error: aErr } = await sb.from("emergency_acknowledgements").insert(
        families.map((f) => ({
          alert_id: alert.id,
          guardian_id: f.guardianId || null,
          family_key: f.familyKey,
          family_name: f.familyName,
          child_names: f.childNames || [],
        }))
      );
      if (aErr) throw aErr;
    }
    return alert;
  }

  async function acknowledgeEmergency(alertId, familyKey, stamp) {
    const sb = await requireClient();
    let q = sb
      .from("emergency_acknowledgements")
      .update({ acked: true, acked_at: new Date().toISOString(), acked_label: stamp || "" })
      .eq("alert_id", alertId);
    if (familyKey) q = q.eq("family_key", familyKey);
    const { data, error } = await q.select("id");
    if (error) throw error;
    return data || [];
  }

  async function closeEmergencyAlert(alertId) {
    const sb = await requireClient();
    const { error } = await sb.from("emergency_alerts").update({ active: false }).eq("id", alertId);
    if (error) throw error;
    return true;
  }

  async function loadFamilyLinks() {
    const sb = await requireClient();
    const [links, guardians] = await Promise.all([
      sb.from("child_guardians").select("child_id, guardian_id"),
      sb.from("guardians").select("id, full_name"),
    ]);
    if (links.error) throw links.error;
    if (guardians.error) throw guardians.error;
    return { links: links.data || [], guardians: guardians.data || [] };
  }


  // ==========================================================================
  // FROST11: family kiosk PINs, permanent pickups, tuition billing, verified
  // check-out, teacher comments and photo caption/tag edits.
  // ==========================================================================
  async function listFamilyKioskPins() {
    const sb = await requireClient();
    const { data, error } = await sb.rpc("list_family_kiosk_pins");
    if (error) throw error;
    return data || [];
  }

  async function setFamilyKioskPin(childId, pin) {
    const sb = await requireClient();
    const { data, error } = await sb.rpc("set_family_kiosk_pin", { p_child_id: childId, p_pin: String(pin || "").trim() });
    if (error) throw error;
    return data;
  }

  async function checkoutWithKioskPin(childId, pin, pickupPerson, late) {
    const sb = await requireClient();
    const { data, error } = await sb.rpc("checkout_with_kiosk_pin", {
      p_child_id: childId,
      p_pin: String(pin || "").trim(),
      p_pickup_person: pickupPerson || "",
      p_late: !!late,
      p_late_minutes: 12,
      p_late_fee_cents: 1200,
    });
    if (error) throw error;
    return data || { ok: false, verified: false };
  }

  async function loadBillingRows() {
    const sb = await requireClient();
    const { data, error } = await sb.from("billing").select("*").order("created_at", { ascending: true });
    if (error) throw error;
    return data || [];
  }

  async function updateFamilyAutopay(guardianId, enabled, method) {
    const sb = await requireClient();
    const patch = { autopay_enabled: !!enabled, updated_at: new Date().toISOString() };
    if (method) patch.autopay_method = method;
    let q = sb.from("billing").update(patch).neq("funding_type", "late_pickup_fee");
    q = guardianId ? q.eq("guardian_id", guardianId) : q;
    const { data, error } = await q.select("id");
    if (error) throw error;
    return data || [];
  }

  async function loadTeacherComments() {
    const sb = await requireClient();
    const { data, error } = await sb.from("teacher_comments").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return data || [];
  }

  async function insertTeacherComment(childId, classroomId, entry) {
    const sb = await requireClient();
    const uid = await currentUserId();
    const { data, error } = await sb
      .from("teacher_comments")
      .insert({
        child_id: childId,
        classroom_id: classroomId || null,
        author_id: uid,
        author_name: entry.author || "",
        category: entry.category || "Win / Joy",
        body: entry.text || "",
        visibility: entry.visibility === "staff" ? "staff" : "family",
      })
      .select("*")
      .single();
    if (error) throw error;
    return data;
  }

  async function updateTeacherComment(id, entry) {
    const sb = await requireClient();
    const { data, error } = await sb
      .from("teacher_comments")
      .update({
        body: entry.text || "",
        category: entry.category || "Care",
        visibility: entry.visibility === "staff" ? "staff" : "family"
      })
      .eq("id", id)
      .select("*")
      .single();
    if (error) throw error;
    return data;
  }

  async function deleteTeacherComment(id) {
    const sb = await requireClient();
    const { error } = await sb.from("teacher_comments").delete().eq("id", id);
    if (error) throw error;
    return true;
  }

  function dataUrlToBlob(dataUrl) {
    const parts = String(dataUrl || "").split(",");
    const mime = (parts[0].match(/data:([^;]+)/) || [])[1] || "image/jpeg";
    const bin = atob(parts[1] || "");
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new Blob([bytes], { type: mime });
  }

  async function uploadMomentPhoto({ dataUrl, classroomId, caption, tag, isGroupPhoto, taggedChildIds, uploadedByName }) {
    const sb = await requireClient();
    const tagged = Array.isArray(taggedChildIds) ? taggedChildIds.filter((x) => isUuid(x)) : [];
    const lookup = await loadChildren();
    const taggedKids = lookup.filter((c) => tagged.includes(c.id));
    const noConsent = taggedKids.filter((c) => c.photo_consent === "none");
    if (noConsent.length) {
      throw new Error("Photo consent blocked: " + noConsent.map((c) => c.full_name).join(", ") + " has photo consent set to 'No photos'.");
    }
    if (isGroupPhoto && taggedKids.some((c) => c.photo_consent === "family_only")) {
      throw new Error("Group post blocked: a tagged child is restricted to 'Photos for my family only'.");
    }
    const room = classroomId || "C4";
    const path = room + "/" + Date.now() + "-" + Math.random().toString(36).slice(2, 8) + ".jpg";
    const { error: upErr } = await sb.storage.from("classroom-photos").upload(path, dataUrlToBlob(dataUrl), { upsert: false, contentType: "image/jpeg" });
    if (upErr) throw upErr;
    const { data, error } = await sb
      .from("photos")
      .insert({
        classroom_id: room,
        storage_path: path,
        caption: caption || "",
        moment_tag: tag || null,
        is_group_photo: !!isGroupPhoto,
        tagged_child_ids: tagged,
        uploaded_by_name: uploadedByName || "",
      })
      .select("*")
      .single();
    if (error) throw error;
    return data;
  }

  async function updatePhotoDetails(photoId, patch) {
    const sb = await requireClient();
    const upd = {};
    if (patch.caption !== undefined) upd.caption = patch.caption;
    if (patch.tag !== undefined) upd.moment_tag = patch.tag || null;
    if (patch.taggedChildIds !== undefined) upd.tagged_child_ids = patch.taggedChildIds;
    if (patch.isGroupPhoto !== undefined) upd.is_group_photo = !!patch.isGroupPhoto;
    const { data, error } = await sb.from("photos").update(upd).eq("id", photoId).select("*").single();
    if (error) throw error;
    return data;
  }

  async function deletePhoto(photoId) {
    const sb = await requireClient();
    const { data: row } = await sb.from("photos").select("storage_path").eq("id", photoId).maybeSingle();
    const { error } = await sb.from("photos").delete().eq("id", photoId);
    if (error) throw error;
    if (row && row.storage_path && !row.storage_path.startsWith("./") && !row.storage_path.startsWith("http")) {
      try { await sb.storage.from("classroom-photos").remove([row.storage_path]); } catch (_) {}
    }
    return true;
  }

  // ---- Realtime Live Sync ----
  function subscribeLive(onChange, onStatus) {
    const sb = getClient();
    if (!sb) return null;
    if (realtimeChannel) {
      try { sb.removeChannel(realtimeChannel); } catch (_) {}
    }
    realtimeChannel = sb
      .channel("lr-portal-live")
      .on("postgres_changes", { event: "*", schema: "public", table: "children" }, (p) => onChange("children", p))
      .on("postgres_changes", { event: "*", schema: "public", table: "enrollments" }, (p) => onChange("enrollments", p))
      .on("postgres_changes", { event: "*", schema: "public", table: "attendance" }, (p) => onChange("attendance", p))
      .on("postgres_changes", { event: "*", schema: "public", table: "incidents" }, (p) => onChange("incidents", p))
      .on("postgres_changes", { event: "*", schema: "public", table: "medications" }, (p) => onChange("medications", p))
      .on("postgres_changes", { event: "*", schema: "public", table: "photos" }, (p) => onChange("photos", p))
      .on("postgres_changes", { event: "*", schema: "public", table: "messages" }, (p) => onChange("messages", p))
      .on("postgres_changes", { event: "*", schema: "public", table: "authorized_pickups" }, (p) => onChange("authorized_pickups", p))
      .on("postgres_changes", { event: "*", schema: "public", table: "billing" }, (p) => onChange("billing", p))
      .on("postgres_changes", { event: "*", schema: "public", table: "teacher_comments" }, (p) => onChange("teacher_comments", p))
      .on("postgres_changes", { event: "*", schema: "public", table: "custody_alerts" }, (p) => onChange("custody_alerts", p))
      .on("postgres_changes", { event: "*", schema: "public", table: "release_logs" }, (p) => onChange("release_logs", p))
      .on("postgres_changes", { event: "*", schema: "public", table: "activity_feed" }, (p) => onChange("activity_feed", p))
      .on("postgres_changes", { event: "*", schema: "public", table: "pin_lockouts" }, (p) => onChange("pin_lockouts", p))
      .on("postgres_changes", { event: "*", schema: "public", table: "emergency_alerts" }, (p) => onChange("emergency_alerts", p))
      .on("postgres_changes", { event: "*", schema: "public", table: "emergency_acknowledgements" }, (p) => onChange("emergency_acknowledgements", p))
      .subscribe((status) => {
        if (typeof onStatus === "function") onStatus(status);
      });
    return realtimeChannel;
  }


  const MASTER_BUCKET = "curriculum-masters";

  async function createMasterSignedUrls(paths, expiresIn) {
    const sb = getClient();
    if (!sb) throw new Error("Store unavailable");
    const unique = Array.from(new Set((paths || []).filter(Boolean)));
    if (!unique.length) return [];
    const { data, error } = await sb.storage.from(MASTER_BUCKET).createSignedUrls(unique, expiresIn || 600);
    if (error) throw error;
    return (data || []).map((row) => {
      let url = row && row.signedUrl ? row.signedUrl : "";
      if (url && url.startsWith("/")) url = SUPABASE_URL + "/storage/v1" + url;
      return { path: row.path, signedUrl: url, error: row.error || null };
    });
  }

  async function downloadMasterSvg(path) {
    const sb = getClient();
    if (!sb) throw new Error("Store unavailable");
    const { data, error } = await sb.storage.from(MASTER_BUCKET).download(path);
    if (error) throw error;
    return data;
  }

  window.LR_STORE = {
    SUPABASE_URL,
    getClient,
    signIn,
    signUpParent,
    signOut,
    getSession,
    getProfile,
    loadClassrooms,
    loadChildren,
    updatePhotoConsent,
    loadEnrollments,
    submitEnrollment,
    placeEnrollment,
    loadAttendance,
    checkInChild,
    checkOutChild,
    loadAuthorizedPickups,
    addAuthorizedPickup,
    verifyPickupPin,
    loadCustodyAlerts,
    saveCustodyAlert,
    loadReleaseLogs,
    loadActivityFeed,
    loadPinLockouts,
    resolvePinLockout,
    loadIncidents,
    saveIncident,
    signIncident,
    loadMedications,
    saveMedication,
    signMedication,
    loadPhotos,
    uploadPhoto,
    loadMessages,
    sendMessage,
    loadDrills,
    saveDrill,
    loadStaff,
    loadStaffCredentials,
    saveStaffCredential,
    loadMealCounts,
    saveMealCount,
    loadBilling,
    saveBilling,
    subscribeLive,
    isUuid,
    chicagoToday,
    loadOpsDrills,
    insertOpsDrill,
    loadCredentialProfiles,
    saveCredentialProfile,
    loadCenterLicenseRow,
    saveCenterLicenseRow,
    loadCenterMealCounts,
    saveCenterMealCounts,
    loadSubsidyData,
    saveSubsidyProfileRow,
    insertSubsidyHourLog,
    loadThreadMessages,
    sendThreadMessage,
    markThreadMessagesRead,
    loadPickupRecords,
    addOneDayPickup,
    loadTimecards,
    saveTimecard,
    loadScheduleCells,
    saveScheduleCell,
    saveScheduleCells,
    loadEmergencyData,
    createEmergencyAlert,
    acknowledgeEmergency,
    closeEmergencyAlert,
    loadFamilyLinks,
    readCache,
    writeCache,
    clearCache,
    listFamilyKioskPins,
    setFamilyKioskPin,
    checkoutWithKioskPin,
    loadBillingRows,
    updateFamilyAutopay,
    loadTeacherComments,
    insertTeacherComment,
    updateTeacherComment,
    deleteTeacherComment,
    uploadMomentPhoto,
    updatePhotoDetails,
    deletePhoto,
    createMasterSignedUrls,
    downloadMasterSvg,
  };
})();
