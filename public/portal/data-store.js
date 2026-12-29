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
    const targetDate = dateStr || new Date().toISOString().slice(0, 10);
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
    const today = new Date().toISOString().slice(0, 10);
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
    const today = new Date().toISOString().slice(0, 10);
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
    const { data, error } = await sb.from("custody_alerts").select("*").eq("active", true);
    if (error) throw error;
    return data || [];
  }

  async function saveCustodyAlert(payload) {
    const sb = await requireClient();
    const { data, error } = await sb
      .from("custody_alerts")
      .upsert(
        {
          child_id: payload.childId,
          active: payload.active !== false,
          restricted_person: payload.restrictedPerson || "",
          note: payload.note || "",
          court_order_ref: payload.courtOrderRef || "",
          updated_at: new Date().toISOString(),
        },
        { onConflict: "child_id" }
      )
      .select("*")
      .single();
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

  // ---- Realtime Live Sync ----
  function subscribeLive(onChange) {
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
      .subscribe();
    return realtimeChannel;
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
    readCache,
    writeCache,
    clearCache,
  };
})();
