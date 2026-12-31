// ============================================================================
// Little Roots OS — Flagship Full-Bleed Intelligence Platform (v4)
// Grok / xAI + Qualtrics XM Architecture · 5-Axis Radar · Individual KPIs
// 3D Mini Bitmojis Everywhere · Strict Parent Isolation · Zero Console Errors
// ============================================================================

(function () {
  const D = window.LR_DATA;
  const PREFS_KEY = "lr_os_prefs_v5_botanical";

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({
        theme: state.theme,
        brandSaved: !!state.brandSaved,
        brandMode: state.brandSaved ? state.savedBrandMode : "littleroots",
        customBrandName: state.brandSaved ? state.savedCustomBrandName : state.customBrandName,
        customBrandAccent: state.brandSaved ? state.savedCustomBrandAccent : state.customBrandAccent,
        ritualLoggedByRoom: state.ritualLoggedByRoom,
        homeDoneByChild: state.homeDoneByChild
      }));
    } catch (_) {}
  }

  const saved = loadPrefs();
  const urlParams = new URLSearchParams(window.location.search);
  const urlPresent = urlParams.get("present") === "1" || urlParams.get("demo") === "1";

  const STAFF_APP = window.LR_APP_MODE === "staff";

  function isParentSession() {
    return !!(state.signedIn && state.currentUser && state.currentUser.role === "parent" && !urlPresent);
  }

  function staffAppAllows(role) {
    return !STAFF_APP || role === "admin" || role === "teacher";
  }

  const THEME_ORDER = ["frost", "obsidian", "emerald"];
  const THEME_NAMES = {
    obsidian: "Obsidian Aurora",
    frost: "Botanical Frost",
    emerald: "Emerald Noir"
  };

  const state = {
    theme: THEME_ORDER.includes(saved.theme) ? saved.theme : "frost",
    brandSaved: saved.brandSaved === true,
    savedBrandMode: saved.brandSaved === true ? (saved.brandMode || "littleroots") : "littleroots",
    savedCustomBrandName: saved.customBrandName || "Willow Creek Academy",
    savedCustomBrandAccent: saved.customBrandAccent || "#10B981",
    brandMode: saved.brandSaved === true ? (saved.brandMode || "littleroots") : "littleroots",
    customBrandName: saved.brandSaved === true ? (saved.customBrandName || "Willow Creek Academy") : "Willow Creek Academy",
    customBrandAccent: saved.brandSaved === true ? (saved.customBrandAccent || "#10B981") : "#10B981",
    showBrandEditor: false,
    mobileNavOpen: false,

    // Auth & Navigation
    signedIn: false,
    currentUser: null,
    role: "admin",
    loginEmail: "",
    loginPass: "",
    loginError: "",
    loginBusy: false,
    liveBackend: false,
    showDemoTour: false,
    lastViewKey: "",
    globalSearch: "",

    // Admin
    adminTab: "command", // command | enrollments | ops | staff | messages | billing | worksheets | kpis | print | outcomes
    opsSubTab: "compliance", // compliance | drills | credentials | meals | wellness
    billingSubTab: "private", // private | subsidy
    staffDay: "Wed",
    activeMsgChildId: "s-maya",
    msgRoomFilter: "ALL",
    msgReplyDraft: "",
    parentQuickAction: null, // null | "absence" | "alt-pickup"
    emergencyRosterRoom: "C4",
    kpiRoomFilter: "ALL",
    kpiSortBy: "mastery", // mastery | velocity | attendance | readiness
    campusMode: "flagship",
    printColorMode: "color",
    printStudentsCount: 54,
    roiStudentsCount: 72,
    exportPreviewMode: "none",

    // Teacher & Floater
    teacherTab: "classroom", // classroom | kpis | scan | floater
    teacherRoomId: "C4",
    careSelectedIds: [],
    floaterRoomFilter: "ALL",
    offlineMode: false,
    offlineQueue: [],
    batchScanStage: "idle",
    verifiedScanIds: [],
    scanSupportOverrides: {},
    ritualLoggedByRoom: saved.ritualLoggedByRoom || {},
    homeDoneByChild: saved.homeDoneByChild || {},
    videoWeekIdx: 0,

    // Curriculum & Worksheets Hub (Teacher + Admin only; strictly blocked for Parents)
    wsWeek: 1,         // 1..10 or "roadmap"
    wsRoom: "C4",      // C1..C5
    wsDay: 1,          // 1..5 or "ALL"
    wsSubject: "ALL",  // ALL | literacy | math | discovery

    // Parent
    parentTab: "overview", // overview | keepsakes | care | privacy
    parentChildId: "s-maya",
    trendRange: "6",
    trendDomain: "all",
    parentMsgDraft: "",
    parentMessagesByChild: {
      "s-maya": [{ time: "8:05 AM", sender: "You", text: "Maya slept great last night — excited for garden day!" }],
      "s-noah": [{ time: "7:55 AM", sender: "You", text: "Noah loved his sprout book last night — can't wait to hear about dauber day!" }],
      "s-leo": [{ time: "8:00 AM", sender: "You", text: "Leo practiced his big S at breakfast — excited for letter day!" }]
    },
    parentConsent: {
      photos: true,
      completedWork: true,
      research: true
    },

    // Spotlight Drawer & Modals
    spotlightChildId: null,
    drawerNoteDraft: "",
    drawerNoteCategory: "Win / Joy",
    historyFilter: "ALL",
    historyShowAll: false,
    drawerScrollToHistory: false,
    adminRoomView: null,
    adminRoomReturnTab: "command",
    modal: null,
    b2bShowForm: false,
    b2bSubmitted: false,
    tourStep: -1,

    // Live Clones & Dynamic Enrollments
    classrooms: JSON.parse(JSON.stringify(D.classrooms)),
    students: JSON.parse(JSON.stringify(D.students)),
    customAccounts: [],
    customStudents: [],
    attendanceOverrides: {},
    enrollDraft: {
      mode: "new",
      parentName: "",
      parentEmail: "",
      phone: "",
      emergencyContact: "",
      childName: "",
      ageVal: "3",
      allergy: "",
      avatar: "./assets/avatars/mini-fox.jpg",
      error: ""
    },
    researchObsCount: 1842,
    researchEvents: JSON.parse(JSON.stringify(D.researchSampleEvents)),
    activityPulse: [
      { time: "2:12 PM", room: "C3", text: "Ms. Rachel verified 9 literacy sheets · Synced to families" },
      { time: "1:40 PM", room: "C2", text: "Ms. Brianna completed 30s Raindrop Finger Tap ritual" },
      { time: "11:55 AM", room: "C4", text: "12/12 lunch logs recorded in under 18 seconds" },
      { time: "9:02 AM", room: "All", text: "54 personalized 9:00 AM sheets printed with 3D Mini avatars" }
    ],
    releaseLogs: [
      { time: "12:15 PM", child: "Elijah Brooks (C4)", pickedUpBy: "Rachel Brooks (Mom)", releasedBy: "Ms. Claire", status: "Authorized" }
    ],
    compliance: null
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function hexToRgb(hex) {
    const clean = String(hex || "#10B981").replace("#", "");
    const n = parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
    if (isNaN(n)) return [16, 185, 129];
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function relLuminance(hex) {
    const [r, g, b] = hexToRgb(hex).map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function contrastTextFor(bgHex) {
    return relLuminance(bgHex) > 0.38 ? "#04110B" : "#FFFFFF";
  }

  function downloadFile(filename, content, mimeType) {
    try {
      const blob = new Blob([content], { type: mimeType || "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 250);
    } catch (_) {}
  }

  function buildTnAuditCsv() {
    const rows = [["Classroom","Name","Age Band","Present","Staff","TN Max Cap","Headroom","Status","Timestamp"]];
    const stamp = formatStamp(new Date());
    state.classrooms.forEach((c) => {
      const cap = (c.tnRatioMax || c.maxRatio || 10) * c.staffCount;
      rows.push([c.id, c.name, c.ageLabel || c.ageBand || "", c.presentCount, c.staffCount, cap, cap - c.presentCount, c.presentCount <= cap ? "Compliant" : "Action Needed", stamp]);
    });
    return rows.map((r) => r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(",")).join("\n");
  }

  function buildPrintBatchCsv() {
    const rows = [["Classroom","Student","Age","QR Payload","Print Mode","Week","Day"]];
    state.students.forEach((s) => {
      const qr = "LR|W1|D1|" + s.classroomId + "|" + s.id.toUpperCase();
      rows.push([s.classroomId, s.name, s.age || "", qr, state.printColorMode === "color" ? "EcoTank Color" : "B&W Saver", "W1", "D1"]);
    });
    return rows.map((r) => r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(",")).join("\n");
  }

  function buildOutcomesCsv() {
    const rows = [["anon_child_hash","classroom_band","domain","standard_code","support_level","verified_at"]];
    state.researchEvents.forEach((ev) => {
      rows.push([ev.anon_child_hash || ev.childHash || "lr_anon", ev.classroom_band || ev.room || "C4", ev.domain || "Literacy", ev.standard_code || ev.tnCode || "TN-ELDS.PK.FL.PC.1", ev.support_level || ev.support || "Independent", ev.verified_at || "Today"]);
    });
    return rows.map((r) => r.map((v) => '"' + String(v).replace(/"/g, '""') + '"').join(",")).join("\n");
  }

  function toast(msg, undoFn, duration) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    while (root.children.length >= 1) root.removeChild(root.firstChild);
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = "<span>" + esc(staffPrivacyActive() ? redactStaffPins(msg) : msg) + "</span>";
    if (undoFn) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-secondary btn-xs";
      btn.textContent = "Undo";
      if (duration) el.classList.add("cp-toast");
      btn.style.minHeight = "34px";
      btn.onclick = () => {
        undoFn();
        el.remove();
      };
      el.appendChild(btn);
    }
    root.appendChild(el);
    setTimeout(() => { if (el.parentNode) el.remove(); }, duration || (undoFn ? 5000 : 2800));
  }


  function savedBrandMode() {
    return state.brandSaved ? (state.savedBrandMode || "littleroots") : "littleroots";
  }

  function isBrandPreview() {
    return state.brandMode !== savedBrandMode();
  }

  function brandPreviewLabel() {
    if (state.brandMode === "oakridge") return "Oakridge";
    if (state.brandMode === "custom") return (state.customBrandName || "Custom").trim() || "Custom";
    return "Little Roots";
  }

  function renderBrandPreviewChip() {
    if (!isBrandPreview()) return "";
    return '<button type="button" class="brand-preview-chip" id="btn-exit-brand-preview" title="Leave this white-label preview">Previewing as ' + esc(brandPreviewLabel()) + ' · Exit</button>';
  }

  function getBrand() {
    if (state.brandMode === "custom") {
      const stop = new Set(["the", "of", "and", "&", "for", "at", "in"]);
      const words = (state.customBrandName || "Custom Academy")
        .trim().split(/\s+/).filter((w) => w && !stop.has(w.toLowerCase()));
      const w0 = words[0] || "C";
      const w1 = words[1] || "";
      const initials = (w0[0] + (w1 ? w1[0] : (w0[1] || "A"))).toUpperCase();
      return {
        name: (state.customBrandName || "Custom Academy").trim() || "Custom Academy",
        tagline: "White-Label Early Learning OS",
        initials,
        accent: state.customBrandAccent
      };
    }
    const base = D.brandPresets[state.brandMode] || D.brandPresets.littleroots;
    return base.id === "littleroots" ? Object.assign({}, base, { accent: "#79BC3A" }) : base;
  }

  function applyThemeAndBrand() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const brand = getBrand();
    const isCustom = state.brandMode === "custom" || state.brandMode === "oakridge";
    if (isCustom) {
      const fg = contrastTextFor(brand.accent);
      document.documentElement.style.setProperty("--aurora-1", brand.accent);
      document.documentElement.style.setProperty("--accent", brand.accent);
      document.documentElement.style.setProperty("--accent-fg", fg);
      document.documentElement.style.setProperty("--grad-primary", brand.accent);
    } else {
      document.documentElement.style.removeProperty("--aurora-1");
      document.documentElement.style.removeProperty("--accent");
      document.documentElement.style.removeProperty("--accent-fg");
      document.documentElement.style.removeProperty("--grad-primary");
    }
    document.title = STAFF_APP ? "LR Staff" : brand.name + " — Early Learning Intelligence OS";
    savePrefs();
  }

  function getStudent(id) { return state.students.find((s) => s.id === id); }
  function getClassroom(id) { return state.classrooms.find((c) => c.id === id); }

  // ==========================================================================
  // PARENT SELF-ENROLLMENT · ADMIN PLACEMENT · LIVE ARRIVAL CHECK-IN ENGINE
  // ==========================================================================
  const ENROLL_KEY = "lr_os_enrollments_v1";
  const AVATAR_CHOICES = [
    { label: "Fox", src: "./assets/avatars/mini-fox.jpg" },
    { label: "Bear", src: "./assets/avatars/mini-bear.jpg" },
    { label: "Bunny", src: "./assets/avatars/mini-bunny.jpg" },
    { label: "Raincoat", src: "./assets/avatars/mini-raincoat.jpg" },
    { label: "Sprout", src: "./assets/avatars/mini-sprout.jpg" }
  ];
  const AGE_OPTIONS = {
    "2":   { label: "Age 2 (24–30 mos)",      room: "C1", ageText: "2 yrs",  nextStage: "C2 Toddler Transition" },
    "2.5": { label: "Ages 2–3 (30–35 mos)",   room: "C2", ageText: "2y 8m",  nextStage: "C3 Preschool Transition" },
    "3":   { label: "Age 3",                  room: "C3", ageText: "3 yrs",  nextStage: "C4 Pre-K Readiness" },
    "4":   { label: "Age 4 (Pre-K)",          room: "C4", ageText: "4 yrs",  nextStage: "C5 Kindergarten Bridge" },
    "5":   { label: "Age 5 (Kindergarten)",   room: "C5", ageText: "5 yrs",  nextStage: "1st Grade Mastery" },
    "6":   { label: "Age 6 (Kindergarten)",   room: "C5", ageText: "6 yrs",  nextStage: "1st Grade Mastery" }
  };

  function recommendedRoomForAge(ageVal) {
    const info = AGE_OPTIONS[String(ageVal)] || AGE_OPTIONS["3"];
    return info.room;
  }

  function nowTimeLabel() {
    const d = new Date();
    const h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, "0");
    return ((h % 12) || 12) + ":" + m + " " + (h >= 12 ? "PM" : "AM");
  }

  function allAccounts() {
    return D.demoAccounts.concat(state.customAccounts || []);
  }

  function isPendingStudent(s) {
    return !!(s && s.enrollmentStatus === "Pending Placement");
  }

  function enrolledStudents() {
    return state.students.filter((s) => !isPendingStudent(s));
  }

  function pendingEnrollments() {
    return state.students.filter((s) => isPendingStudent(s));
  }

  function initClassroomBaselines() {
    state.classrooms.forEach((c) => {
      if (typeof c.baseEnrolledCount !== "number") c.baseEnrolledCount = c.enrolledCount || 0;
      if (typeof c.basePresentCount !== "number") c.basePresentCount = c.presentCount || 0;
      if (typeof c.baseSeededPresent !== "number") {
        c.baseSeededPresent = D.students.filter((s) => s.classroomId === c.id && s.checkedIn).length;
      }
    });
  }

  function recomputeClassroomCounts() {
    initClassroomBaselines();
    state.classrooms.forEach((c) => {
      const customInRoom = state.students.filter((s) => s.isCustomEnrollment && !isPendingStudent(s) && s.classroomId === c.id);
      const checkedInRoom = state.students.filter((s) => !isPendingStudent(s) && s.classroomId === c.id && s.checkedIn && !s.checkedOut);
      c.enrolledCount = c.baseEnrolledCount + customInRoom.length;
      c.presentCount = Math.max(0, c.basePresentCount + (checkedInRoom.length - c.baseSeededPresent));
    });
  }

  function loadEnrollmentStore() {
    try {
      const raw = localStorage.getItem(ENROLL_KEY);
      if (!raw) return { accounts: [], students: [], attendance: {} };
      const parsed = JSON.parse(raw);
      return {
        accounts: Array.isArray(parsed.accounts) ? parsed.accounts : [],
        students: Array.isArray(parsed.students) ? parsed.students : [],
        attendance: parsed.attendance && typeof parsed.attendance === "object" ? parsed.attendance : {}
      };
    } catch (_) {
      return { accounts: [], students: [], attendance: {} };
    }
  }

  function saveEnrollmentStore() {
    try {
      const customStudents = state.students.filter((s) => s.isCustomEnrollment);
      localStorage.setItem(ENROLL_KEY, JSON.stringify({
        accounts: state.customAccounts || [],
        students: customStudents,
        attendance: state.attendanceOverrides || {}
      }));
    } catch (_) {}
  }

  function applyEnrollmentStore() {
    const store = loadEnrollmentStore();
    state.customAccounts = store.accounts;
    state.customStudents = store.students;
    state.attendanceOverrides = store.attendance;

    store.students.forEach((cs) => {
      if (!state.students.some((s) => s.id === cs.id)) {
        state.students.push(cs);
      }
    });

    Object.keys(store.attendance).forEach((sid) => {
      const st = getStudent(sid);
      const ov = store.attendance[sid];
      if (!st || !ov) return;
      st.checkedIn = !!ov.checkedIn;
      st.checkedOut = !!ov.checkedOut;
      st.checkInTime = ov.checkInTime || null;
      st.checkOutTime = ov.checkOutTime || null;
      if (ov.lastCare) st.lastCare = ov.lastCare;
      if (Array.isArray(ov.timelineExtra) && ov.timelineExtra.length) {
        if (!Array.isArray(st.careTimeline)) st.careTimeline = [];
        ov.timelineExtra.forEach((ev) => {
          if (!st.careTimeline.some((x) => x.time === ev.time && x.type === ev.type && x.note === ev.note)) {
            st.careTimeline.unshift(ev);
          }
        });
      }
    });

    recomputeClassroomCounts();
  }

  function generateGenericEmail(parentName) {
    const clean = String(parentName || "").trim().toLowerCase().replace(/[^a-z0-9\s]/g, "").split(/\s+/).filter(Boolean);
    const base = clean.length >= 2 ? clean[0] + "." + clean[clean.length - 1] : clean.length === 1 ? "family." + clean[0] : "family." + (101 + (state.customAccounts ? state.customAccounts.length : 0));
    let candidate = base + "@littleroots.demo";
    let n = 2;
    const existing = allAccounts().map((a) => a.email.toLowerCase());
    while (existing.includes(candidate.toLowerCase())) {
      candidate = base + n + "@littleroots.demo";
      n += 1;
    }
    return candidate;
  }

  function buildNewStudentRecord(form) {
    const ageInfo = AGE_OPTIONS[String(form.ageVal)] || AGE_OPTIONS["3"];
    const first = String(form.childName || "Child").trim().split(/\s+/)[0];
    const seq = 201 + state.students.filter((s) => s.isCustomEnrollment).length;
    const qrId = "LR-CH-" + seq;
    const slug = String(form.childName || "child").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 18) || "student";
    const id = "s-enr-" + slug + "-" + seq;
    const stamp = nowTimeLabel();
    const allergy = String(form.allergy || "").trim() || "None";
    const phone = String(form.phone || "").trim() || "(615) 555-0194";
    const emerg = String(form.emergencyContact || "").trim() || (form.parentName + " (Primary)");

    return {
      id,
      qrId,
      isCustomEnrollment: true,
      enrollmentStatus: "Pending Placement",
      enrolledAt: stamp,
      placedAt: null,
      name: String(form.childName).trim(),
      age: ageInfo.ageText,
      ageVal: String(form.ageVal),
      recommendedRoomId: ageInfo.room,
      requestedClassroomId: form.classroomId && getClassroom(form.classroomId) ? form.classroomId : ageInfo.room,
      placementReason: form.classroomId && form.classroomId !== ageInfo.room ? String(form.placementReason || "").trim() : "",
      classroomId: null,
      avatar: form.avatar || "./assets/avatars/mini-fox.jpg",
      checkedIn: false,
      checkedOut: false,
      checkInTime: null,
      checkOutTime: null,
      allergy,
      parentName: String(form.parentName).trim(),
      parentEmail: String(form.parentEmail).trim().toLowerCase(),
      phone,
      emergencyContact: emerg,
      pickups: [String(form.parentName).trim() + " (Parent)", emerg],
      lastCare: "Awaiting Classroom Placement",
      joyCount: 0,
      tuitionStatus: "New Family · Enrolled via Portal",
      stages: { literacy: 2, math: 2, motor: 2, sensory: 2 },
      careTimeline: [
        { time: stamp, type: "Enrollment", note: "Self-enrollment submitted for " + first + " (" + ageInfo.ageText + ")." }
      ],
      trends6: {
        labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6"],
        literacy: [2.0, 2.1, 2.2, 2.3, 2.4, 2.5],
        math:     [2.0, 2.1, 2.2, 2.3, 2.4, 2.5],
        motor:    [2.0, 2.1, 2.2, 2.3, 2.4, 2.5],
        sensory:  [2.1, 2.2, 2.3, 2.4, 2.5, 2.6],
        milestones: [
          { wk: "Wk 1", domain: "Onboarding", text: "Week 1: Welcome baseline scheduled with Lead Teacher." }
        ]
      },
      trends12: {
        labels: ["W1","W2","W3","W4","W5","W6","W7","W8","W9","W10","W11","W12"],
        literacy: [2.0,2.0,2.1,2.1,2.2,2.2,2.3,2.3,2.4,2.4,2.5,2.5],
        math:     [2.0,2.0,2.1,2.1,2.2,2.2,2.3,2.3,2.4,2.4,2.5,2.5],
        motor:    [2.0,2.0,2.1,2.1,2.2,2.2,2.3,2.3,2.4,2.4,2.5,2.5],
        sensory:  [2.1,2.1,2.2,2.2,2.3,2.3,2.4,2.4,2.5,2.5,2.6,2.6]
      },
      thenNow: {
        thenLabel: "Day 1 · Baseline",
        thenCaption: first + "'s first completed classroom sheet will appear here right after their first QR Scan & Sprout afternoon.",
        nowLabel: "Ready for Week 1",
        nowCaption: "Personalized 3D Mini + QR sheet (" + qrId + ") is queued for classroom placement."
      },
      completedWork: [],
      tonightAtHome: {
        title: "2-Minute Welcome Ritual: Hello Little Roots",
        prompt: "Ask " + first + " which 3D Mini animal they picked for their cubby badge and practice a 3-second 'smell the flower, blow the breeze' calm breath together.",
        rootedMoment: "Share one thing you're excited to explore at school tomorrow morning."
      },
      kpi: {
        masteryIndex: 76,
        masteryDelta: "New",
        velocity: "Baseline",
        velocitySeries: [72, 73, 74, 74, 75, 76],
        domainBalance: 88,
        domainBalanceLabel: "Baseline Ready",
        homeSchoolLift: "+10%",
        nextStageReadiness: 78,
        nextStageLabel: ageInfo.nextStage,
        qrStreak: 0,
        qrCompletion: 100,
        attendance: 100,
        homeEngagement: 4.0,
        readiness: "On Track",
        daysSinceWin: 0,
        sensoryNote: "New enrollment — baseline sensory preferences will be logged during Week 1.",
        domains: {
          literacy: { pct: 76, prev: 72, delta: "New", label: "Baseline Literacy" },
          math:     { pct: 75, prev: 71, delta: "New", label: "Baseline Math" },
          motor:    { pct: 77, prev: 73, delta: "New", label: "Baseline Motor" },
          sensory:  { pct: 78, prev: 74, delta: "New", label: "Baseline Sensory" }
        }
      }
    };
  }

  function submitEnrollment(form) {
    const parentName = String(form.parentName || "").trim();
    const parentEmail = String(form.parentEmail || "").trim().toLowerCase();
    const childName = String(form.childName || "").trim();
    if (!parentName || !parentEmail || !childName) {
      return { error: "Please enter Parent Name, Parent Email, and Child Full Name." };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(parentEmail)) {
      return { error: "Please enter a valid email address (or tap Generate Generic Login)." };
    }

    const student = buildNewStudentRecord({ ...form, parentName, parentEmail, childName });
    state.students.push(student);

    let acct = allAccounts().find((a) => a.email.toLowerCase() === parentEmail);
    let isNewAccount = false;
    if (acct && acct.role === "parent") {
      if (!Array.isArray(acct.childIds)) acct.childIds = acct.childId ? [acct.childId] : [];
      if (!acct.childIds.includes(student.id)) acct.childIds.push(student.id);
    } else if (acct && acct.role !== "parent") {
      return { error: "That email belongs to a staff account. Tap 'Generate Generic Login' for a parent account." };
    } else {
      isNewAccount = true;
      acct = {
        email: parentEmail,
        pass: "roots2026",
        role: "parent",
        name: parentName,
        title: "Parent · " + student.name + " (Pending Placement)",
        badge: "New Family · Pending",
        childId: student.id,
        childIds: [student.id],
        isCustom: true
      };
      state.customAccounts.push(acct);
    }

    state.activityPulse.unshift({
      time: student.enrolledAt,
      room: "Intake",
      text: "New family enrollment: " + student.name + " (" + student.age + ") · Pending Admin Placement"
    });
    saveEnrollmentStore();
    ensureChildCompliance(student);
    return { student, account: acct, isNewAccount };
  }

  function approveEnrollment(studentId, classroomId) {
    const st = getStudent(studentId);
    const room = getClassroom(classroomId);
    if (!st || !room) return;
    const stamp = nowTimeLabel();
    st.enrollmentStatus = "Enrolled";
    st.classroomId = room.id;
    st.placedAt = stamp;
    st.lastCare = "Placed in " + room.id + " · Awaiting Check-In";
    if (!Array.isArray(st.careTimeline)) st.careTimeline = [];
    st.careTimeline.unshift({
      time: stamp,
      type: "Classroom Placement",
      note: "Assigned to " + room.id + " · " + room.name + " (" + room.teacher + ")."
    });

    const acct = (state.customAccounts || []).find((a) => a.email.toLowerCase() === String(st.parentEmail || "").toLowerCase());
    if (acct) {
      acct.title = "Parent · " + st.name + " (" + st.age + ", " + room.id + ")";
      acct.badge = room.id + " · Enrolled";
    }

    recomputeClassroomCounts();
    state.activityPulse.unshift({
      time: stamp,
      room: room.id,
      text: "Director placed " + st.name + " into " + room.id + " (" + room.name + ") · QR " + (st.qrId || "")
    });
    saveEnrollmentStore();
    toast(st.name + " added to " + room.id + " · " + room.name + (st.qrId ? " (QR: " + st.qrId + ")" : ""));
  }

  function recordAttendanceChange(st, next) {
    const stamp = nowTimeLabel();
    st.checkedIn = !!next.checkedIn;
    st.checkedOut = !!next.checkedOut;
    st.checkInTime = next.checkInTime !== undefined ? next.checkInTime : st.checkInTime;
    st.checkOutTime = next.checkOutTime !== undefined ? next.checkOutTime : st.checkOutTime;
    st.lastCare = next.lastCare || st.lastCare;

    if (!Array.isArray(st.careTimeline)) st.careTimeline = [];
    let extraEv = null;
    if (next.timelineNote) {
      extraEv = { time: stamp, type: next.timelineType || "Attendance", note: next.timelineNote };
      st.careTimeline.unshift(extraEv);
    }

    const existingOv = state.attendanceOverrides[st.id] || { timelineExtra: [] };
    const extraList = Array.isArray(existingOv.timelineExtra) ? existingOv.timelineExtra.slice() : [];
    if (extraEv) extraList.unshift(extraEv);

    state.attendanceOverrides[st.id] = {
      checkedIn: st.checkedIn,
      checkedOut: st.checkedOut,
      checkInTime: st.checkInTime,
      checkOutTime: st.checkOutTime,
      lastCare: st.lastCare,
      timelineExtra: extraList.slice(0, 12)
    };

    recomputeClassroomCounts();
    saveEnrollmentStore();
  }

  function checkInStudent(studentId) {
    const st = getStudent(studentId);
    if (!st || isPendingStudent(st)) return;
    const stamp = nowTimeLabel();
    const room = getClassroom(st.classroomId);
    const by = authorName();
    recordAttendanceChange(st, {
      checkedIn: true,
      checkedOut: false,
      checkInTime: stamp,
      checkOutTime: null,
      lastCare: "Checked In · " + stamp,
      timelineType: "Check-In",
      timelineNote: "Arrived at " + (room ? room.id + " (" + room.name + ")" : st.classroomId) + " · Checked in by " + by + "."
    });
    state.activityPulse.unshift({
      time: stamp,
      room: st.classroomId,
      text: st.name + " checked in at " + stamp + " (" + st.classroomId + ")"
    });
    toast(st.name + " checked in at " + stamp + " (" + st.classroomId + ")", () => {
      undoCheckInStudent(st.id);
      render();
    });
  }

  function checkOutStudent(studentId) {
    const st = getStudent(studentId);
    if (!st || isPendingStudent(st)) return;
    const stamp = nowTimeLabel();
    const by = authorName();
    recordAttendanceChange(st, {
      checkedIn: false,
      checkedOut: true,
      checkOutTime: stamp,
      lastCare: "Checked Out · " + stamp,
      timelineType: "Check-Out",
      timelineNote: "Checked out at " + stamp + " by " + by + "."
    });
    state.activityPulse.unshift({
      time: stamp,
      room: st.classroomId,
      text: st.name + " checked out at " + stamp + " (" + st.classroomId + ")"
    });
    toast(st.name + " checked out at " + stamp);
  }

  function undoCheckInStudent(studentId) {
    const st = getStudent(studentId);
    if (!st || isPendingStudent(st)) return;
    recordAttendanceChange(st, {
      checkedIn: false,
      checkedOut: false,
      checkInTime: null,
      checkOutTime: null,
      lastCare: "Awaiting Arrival Check-In"
    });
    toast("Attendance reset for " + st.name);
  }

  function resetDemoEnrollments() {
    try { localStorage.removeItem(ENROLL_KEY); localStorage.removeItem(COMPLIANCE_KEY); } catch (_) {}
    state.compliance = defaultComplianceState();
    state.customAccounts = [];
    state.customStudents = [];
    state.attendanceOverrides = {};
    state.classrooms = JSON.parse(JSON.stringify(D.classrooms));
    state.students = JSON.parse(JSON.stringify(D.students));
    applyStoredComments();
    recomputeClassroomCounts();
    if (state.currentUser && state.currentUser.isCustom) {
      state.signedIn = false;
      state.currentUser = null;
    }
    state.modal = null;
    toast("Demo enrollments & check-ins reset to clean baseline");
    render();
  }

  function hasDemoChanges() {
    return (state.customAccounts && state.customAccounts.length > 0) ||
      state.students.some((s) => s.isCustomEnrollment) ||
      Object.keys(state.attendanceOverrides || {}).length > 0;
  }


  // ==========================================================================
  // COMMERCIAL COMPLIANCE & OPERATIONS SUITE (FROST8)
  // Authorized Pickup & PIN · Custody Alerts · TN DHS Audit · RN Logs · Billing
  // ==========================================================================
  const COMPLIANCE_KEY = "lr_compliance_v1";

  const RN_BODY_AREAS = ["Forehead", "Knee", "Elbow", "Hand", "Lip/Chin", "Other"];
  const RN_INCIDENT_TYPES = ["Bump/Scrape", "Minor Fall", "Playground", "Biting/Peer", "Fever Check"];
  const RN_CARE_OPTIONS = ["Ice Pack", "Soap & Bandage", "Rest & Comfort", "Temp Checked", "Parent Called"];
  const RN_MED_PRESETS = ["Children's Tylenol", "Albuterol Inhaler", "EpiPen Check", "Hydrocortisone Cream"];

  function familyKeyForStudent(st) {
    if (!st) return "fam-chen";
    if (state.liveBackend && st.dbId && typeof liveFamilyKeyForStudent === "function") {
      const liveKey = liveFamilyKeyForStudent(st);
      if (liveKey) return liveKey;
    }
    return legacyFamilyKeyForStudent(st);
  }

  function legacyFamilyKeyForStudent(st) {
    if (!st) return "fam-chen";
    const id = st.id || "";
    if (id === "s-maya" || id === "s-noah") return "fam-chen";
    if (id === "s-leo" || id === "s-elijah") return "fam-brooks";
    if (st.parentEmail) return "fam-" + String(st.parentEmail).toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const last = String(st.name || "family").trim().split(/\s+/).pop().toLowerCase().replace(/[^a-z0-9]/g, "");
    return "fam-" + (last || id);
  }

  function initialsOf(name) {
    return String(name || "AP").trim().split(/\s+/).slice(0, 2).map((w) => (w[0] || "").toUpperCase()).join("") || "AP";
  }

  function parsePickupString(raw, idx) {
    const str = String(raw || "").trim();
    const m = str.match(/^(.+?)\s*\((.+?)\)$/);
    const name = m ? m[1].trim() : str;
    const relation = m ? m[2].trim() : (idx === 0 ? "Parent / Guardian" : "Authorized Adult");
    const phones = ["(615) 555-0142", "(615) 555-0188", "(615) 555-0194", "(615) 555-0127"];
    return {
      id: "pk-" + idx + "-" + name.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 10),
      name,
      relation,
      phone: phones[idx % phones.length],
      initials: initialsOf(name),
      verifiedId: true
    };
  }

  function defaultComplianceState() {
    const byChild = {};
    const immSeed = {
      "s-maya":   { status: "Current",  nextDue: "2027-08-15", vaccine: "DTaP / Kindergarten Booster" },
      "s-noah":   { status: "Due Soon", nextDue: "2027-01-18", vaccine: "HepA 2nd Dose (Due in 27 days)" },
      "s-leo":    { status: "Current",  nextDue: "2027-06-10", vaccine: "Annual Wellness Check" },
      "s-elijah": { status: "Due Soon", nextDue: "2027-01-10", vaccine: "Varicella Booster (Due in 19 days)" },
      "s-ava":    { status: "Current",  nextDue: "2027-09-01", vaccine: "MMR Kindergarten Booster" }
    };
    const pinSeed = {
      "s-maya": "4821",
      "s-noah": "4821",
      "s-leo": "7390",
      "s-elijah": "7390"
    };
    state.students.forEach((s, idx) => {
      const fKey = familyKeyForStudent(s);
      const pin = pinSeed[s.id] || String(2100 + ((idx * 317) % 7800)).padStart(4, "0");
      const pickups = Array.isArray(s.pickups) && s.pickups.length
        ? s.pickups.map((p, i) => parsePickupString(p, i))
        : [
            parsePickupString((s.parentName || "Primary Guardian") + " (Parent)", 0),
            parsePickupString("Emergency Contact (Authorized)", 1)
          ];
      const isLeo = s.id === "s-leo";
      byChild[s.id] = {
        familyKey: fKey,
        kioskPin: pin,
        authorizedPickups: pickups,
        custodyAlert: isLeo
          ? { active: true, note: "Court Order on File: Biological uncle (Marcus Brooks) is NOT authorized for pickup. Verify photo ID & notify Director immediately." }
          : { active: false, note: "" },
        immunization: immSeed[s.id] || {
          status: idx % 6 === 5 ? "Due Soon" : "Current",
          nextDue: idx % 6 === 5 ? "2027-01-24" : "2027-08-30",
          vaccine: idx % 6 === 5 ? "DTaP Booster (Upcoming)" : "TN DHS Immunization Form Current"
        }
      };
    });

    const billingFamilies = [
      {
        familyKey: "fam-chen",
        familyName: "Chen Family (Sarah Chen)",
        childIds: ["s-maya", "s-noah"],
        childrenLabel: "Maya Chen (C4), Noah Chen (C1)",
        planName: "Full-Time Sibling Plan (10% Multi-Child)",
        monthlyAmount: 1980,
        autopayEnabled: true,
        autopayMethod: "ACH •••• 4412",
        status: "Autopay Active",
        lateFees: [],
        receipts: [
          { date: "Dec 1, 2026", desc: "Monthly Tuition — Maya & Noah (Autopay)", amount: 1980, status: "Paid" },
          { date: "Nov 1, 2026", desc: "Monthly Tuition — Maya & Noah (Autopay)", amount: 1980, status: "Paid" }
        ]
      },
      {
        familyKey: "fam-brooks",
        familyName: "Brooks Family (David & Rachel Brooks)",
        childIds: ["s-leo", "s-elijah"],
        childrenLabel: "Leo Brooks (C3), Elijah Brooks (C4)",
        planName: "Full-Time Sibling Plan (10% Multi-Child)",
        monthlyAmount: 1920,
        autopayEnabled: true,
        autopayMethod: "Visa •••• 8821",
        status: "Paid",
        lateFees: [],
        receipts: [
          { date: "Dec 1, 2026", desc: "Monthly Tuition — Leo & Elijah (Autopay)", amount: 1920, status: "Paid" },
          { date: "Nov 1, 2026", desc: "Monthly Tuition — Leo & Elijah (Autopay)", amount: 1920, status: "Paid" }
        ]
      },
      {
        familyKey: "fam-patel",
        familyName: "Patel Family (Priya Patel)",
        childIds: ["s-ava"],
        childrenLabel: "Ava Patel (C4)",
        planName: "Full-Time Pre-K (5 Days/Wk)",
        monthlyAmount: 1095,
        autopayEnabled: true,
        autopayMethod: "ACH •••• 9104",
        status: "Paid",
        lateFees: [],
        receipts: [
          { date: "Dec 1, 2026", desc: "Monthly Tuition — Ava Patel", amount: 1095, status: "Paid" }
        ]
      },
      {
        familyKey: "fam-miller",
        familyName: "Miller Family (Hannah Miller)",
        childIds: ["s-oliver"],
        childrenLabel: "Oliver Miller (C2)",
        planName: "Full-Time Toddler Discovery",
        monthlyAmount: 1140,
        autopayEnabled: false,
        autopayMethod: "Manual Invoice",
        status: "Due",
        lateFees: [],
        receipts: [
          { date: "Nov 1, 2026", desc: "Monthly Tuition — Oliver Miller", amount: 1140, status: "Paid" }
        ]
      },
      {
        familyKey: "fam-carter",
        familyName: "Carter Family (Jordan Carter)",
        childIds: ["s-chloe"],
        childrenLabel: "Chloe Carter (C5)",
        planName: "Kindergarten Readiness Academy",
        monthlyAmount: 1050,
        autopayEnabled: true,
        autopayMethod: "Mastercard •••• 3319",
        status: "Autopay Active",
        lateFees: [],
        receipts: [
          { date: "Dec 1, 2026", desc: "Monthly Tuition — Chloe Carter", amount: 1050, status: "Paid" }
        ]
      }
    ];

    const rnLogs = [
      {
        id: "rn-seed-1",
        kind: "med",
        childId: "s-elijah",
        childName: "Elijah Brooks",
        classroomId: "C4",
        medName: "Albuterol Inhaler (Pre-Outdoor Check)",
        dosage: "2 puffs w/ spacer",
        timeAdmin: "10:15 AM",
        staffInitials: "CV",
        loggedBy: "Ms. Claire Vance",
        loggedAt: "Today · 10:16 AM",
        signed: true,
        signedBy: "David Brooks",
        signedAt: "Today · 10:24 AM"
      }
    ];

    return { byChild, billingFamilies, rnLogs };
  }

  function loadComplianceStore() {
    const def = defaultComplianceState();
    try {
      const raw = localStorage.getItem(COMPLIANCE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return {
        byChild: Object.assign({}, def.byChild, parsed.byChild || {}),
        billingFamilies: Array.isArray(parsed.billingFamilies) && parsed.billingFamilies.length ? parsed.billingFamilies : def.billingFamilies,
        rnLogs: Array.isArray(parsed.rnLogs) ? parsed.rnLogs : def.rnLogs
      };
    } catch (_) {
      return def;
    }
  }

  function saveComplianceStore() {
    try {
      let data = state.compliance;
      if (state.liveBackend && data) {
        const byChild = {};
        Object.keys(data.byChild || {}).forEach((id) => {
          byChild[id] = Object.assign({}, data.byChild[id], {
            kioskPin: "",
            custodyAlert: { active: false, note: "" }
          });
        });
        data = Object.assign({}, data, { byChild });
      }
      localStorage.setItem(COMPLIANCE_KEY, JSON.stringify(data));
    } catch (_) {}
  }

  function ensureChildCompliance(st) {
    if (!st) return null;
    if (!state.compliance) state.compliance = loadComplianceStore();
    if (!state.compliance.byChild[st.id]) {
      const pin = String(1000 + Math.floor(Math.random() * 8999));
      const fKey = familyKeyForStudent(st);
      const pickups = [];
      if (st.parentName) pickups.push(parsePickupString(st.parentName + " (Parent)", 0));
      if (st.emergencyContact) pickups.push(parsePickupString(st.emergencyContact + " (Emergency)", 1));
      if (!pickups.length) pickups.push(parsePickupString("Authorized Guardian (Parent)", 0));
      state.compliance.byChild[st.id] = {
        familyKey: fKey,
        kioskPin: pin,
        authorizedPickups: pickups,
        custodyAlert: { active: false, note: "" },
        immunization: { status: "Current", nextDue: "2027-08-30", vaccine: "Enrollment Immunization Form Verified" }
      };
      if (!state.compliance.billingFamilies.some((f) => f.familyKey === fKey)) {
        state.compliance.billingFamilies.unshift({
          familyKey: fKey,
          familyName: (st.parentName || st.name) + " Family",
          childIds: [st.id],
          childrenLabel: st.name + " (" + (st.classroomId || "Pending") + ")",
          planName: "Full-Time Academy Plan (5 Days/Wk)",
          monthlyAmount: 1095,
          autopayEnabled: true,
          autopayMethod: "ACH •••• 5018",
          status: "Autopay Active",
          lateFees: [],
          receipts: [
            { date: "Today", desc: "Enrollment Registration — " + st.name, amount: 150, status: "Paid" }
          ]
        });
      }
      saveComplianceStore();
    }
    return state.compliance.byChild[st.id];
  }

  function getFamilyBillingForChild(st) {
    if (!st) return null;
    const comp = ensureChildCompliance(st);
    const fKey = comp ? comp.familyKey : familyKeyForStudent(st);
    let fam = state.compliance.billingFamilies.find((f) => f.familyKey === fKey || (Array.isArray(f.childIds) && f.childIds.includes(st.id)));
    if (!fam) {
      fam = {
        familyKey: fKey,
        familyName: (st.parentName || st.name) + " Family",
        childIds: [st.id],
        childrenLabel: st.name + " (" + (st.classroomId || "C4") + ")",
        planName: "Full-Time Academy Plan",
        monthlyAmount: 1095,
        autopayEnabled: true,
        autopayMethod: "ACH •••• 4412",
        status: "Autopay Active",
        lateFees: [],
        receipts: []
      };
      state.compliance.billingFamilies.push(fam);
      saveComplianceStore();
    }
    return fam;
  }

  let livePickupRowsLoaded = false;
  // Hide family PINs from every staff-facing view, including legacy stored text.
  function redactStaffPins(value) {
    const before = String(value == null ? "" : value);
    let text = before.replace(/\s*[-–—|·]\s*(?:(?:family|kiosk|pickup)\s+)*PIN\s*[:#= -]*\s*\d{4,8}\b/ig, "");
    text = text.replace(/\b((?:(?:family|kiosk|pickup)\s+)*PIN\b)\s*[:#= -]?\s*\(?\s*\d{4,8}\b\s*\)?/ig, "$1 hidden");
    return text;
  }

  function staffPrivacyActive() {
    if (!state.signedIn) return false;
    const actual = state.currentUser && state.currentUser.role;
    if (state.liveBackend && actual !== "parent") return true;
    return state.role !== "parent";
  }

  function scrubStaffPinDom() {
    if (!staffPrivacyActive()) return;
    ["app", "drawer-root", "modal-root", "tour-root", "toast-root", "print-root"].forEach((id) => {
      const root = document.getElementById(id);
      if (!root) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        const el = n.parentElement;
        if (!state.liveBackend && el && el.closest("#pin-demo-hint")) continue;
        const v = n.nodeValue || "";
        if (/pin/i.test(v)) {
          const clean = redactStaffPins(v);
          if (clean !== v) n.nodeValue = clean;
        }
      }
      root.querySelectorAll("*").forEach((el) => {
        if (!state.liveBackend && el.closest("#pin-demo-hint")) return;
        Array.from(el.attributes).forEach((attr) => {
          if (/pin/i.test(attr.value)) {
            const clean = redactStaffPins(attr.value);
            if (clean !== attr.value) el.setAttribute(attr.name, clean);
          }
        });
        el.removeAttribute("data-pin");
        el.removeAttribute("data-kiosk-pin");
      });
    });
  }

  function checkoutPickupToday() {
    try {
      const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
      const get = (t) => parts.find((p) => p.type === t).value;
      return get("year") + "-" + get("month") + "-" + get("day");
    } catch (_) { return todayIsoDate(); }
  }

  function checkoutPickupsFor(st) {
    if (!st) return [];
    const comp = ensureChildCompliance(st);
    const today = checkoutPickupToday();
    let list = ((comp && comp.authorizedPickups) || []).slice();
    if (liveOpsActive() && st.dbId) {
      // A live child can only be released to pickup adults recorded for that child.
      const mapped = livePickupRows.filter((p) => p.child_id === st.dbId && p.is_active !== false).map((p) => ({
        id: p.id,
        name: p.full_name,
        relation: p.relationship || (p.one_day_only ? "Alternate Pickup" : "Authorized Pickup"),
        phone: p.phone || "",
        initials: initialsOf(p.full_name),
        verifiedId: !p.one_day_only,
        oneDayOnly: !!p.one_day_only,
        expiresDate: p.expires_on || null,
        approvedVia: p.approved_via || ""
      }));
      const cachedNew = list.filter((p) => p.oneDayOnly);
      // Preserve the locally saved list only before the first live sync.
      list = livePickupRowsLoaded ? mapped : cachedNew.concat(list.filter((p) => !p.oneDayOnly));
    }
    list = list.filter((p) => !p.oneDayOnly || !p.expiresDate || String(p.expiresDate).slice(0, 10) >= today);
    return list.filter((p) => p.oneDayOnly).concat(list.filter((p) => !p.oneDayOnly));
  }

  function selectedCheckoutPickup(st, modalObj) {
    const selected = modalObj.selectedPickupId;
    return checkoutPickupsFor(st).find((p) => p.id === selected || (selected && p.id === opsIdMap[selected])) || null;
  }

  function openPickupVerifyModal(studentId) {
    const st = getStudent(studentId);
    if (!st || isPendingStudent(st)) return;
    const available = checkoutPickupsFor(st);
    const initialPk = available.find((p) => !p.oneDayOnly) || available[0];
    const firstPk = initialPk ? initialPk.id : "";
    const now = new Date();
    const isActuallyLate = now.getHours() >= 18;
    state.modal = {
      type: "pickup-verify",
      childId: st.id,
      selectedPickupId: firstPk,
      pinInput: "",
      simulateLate: isActuallyLate,
      error: ""
    };
    if (liveOpsActive() && st.dbId) {
      const opened = state.modal;
      const actor = state.currentUser && state.currentUser.id;
      window.LR_STORE.loadPickupRecords().then((rows) => {
        if (!liveOpsActive() || !state.currentUser || state.currentUser.id !== actor || !Array.isArray(rows)) return;
        livePickupRows = rows;
        livePickupRowsLoaded = true;
        applyLivePickups();
        if (state.modal !== opened) return;
        if (!selectedCheckoutPickup(st, opened) && !opened.userSelectedPickup) {
          const latest = checkoutPickupsFor(st);
          const initial = latest.find((p) => !p.oneDayOnly) || latest[0];
          opened.selectedPickupId = initial ? initial.id : "";
        }
        render();
      }).catch((err) => {
        console.warn("Could not refresh pickup list", err);
        if (state.modal === opened) toast("Could not refresh today's pickup list. Check your connection.");
      });
    }
    render();
  }

  function completeVerifiedCheckOut(modalObj) {
    const st = getStudent(modalObj.childId);
    if (!st) return;
    const comp = ensureChildCompliance(st);
    const pk = selectedCheckoutPickup(st, modalObj);
    if (!pk) {
      modalObj.error = "Choose an authorized pickup adult for this child.";
      render();
      return;
    }
    const enteredPin = String(modalObj.pinInput || "").trim();
    const nowMs = Date.now();
    if ((demoPinLocks[st.id] || 0) > nowMs) {
      modalObj.lockedUntil = demoPinLocks[st.id];
      modalObj.error = "Check-out is locked after 5 incorrect attempts. Contact the director.";
      modalObj.pinInput = "";
      render();
      return;
    }
    if (enteredPin !== String(comp.kioskPin)) {
      demoPinFails[st.id] = (demoPinFails[st.id] || []).filter((t) => nowMs - t < 600000);
      demoPinFails[st.id].push(nowMs);
      const remaining = 5 - demoPinFails[st.id].length;
      modalObj.error = "4-digit Kiosk PIN does not match. " + Math.max(0, remaining) + " attempt" + (remaining === 1 ? "" : "s") + " remaining.";
      if (remaining <= 0) {
        demoPinLocks[st.id] = nowMs + 600000;
        demoPinFails[st.id] = [];
        modalObj.lockedUntil = demoPinLocks[st.id];
        modalObj.error = "Check-out is locked for 10 minutes after 5 incorrect attempts. The director would be alerted.";
      }
      modalObj.pinInput = "";
      render();
      return;
    }
    const isLate = !!modalObj.simulateLate;
    const stamp = isLate ? "6:12 PM" : nowTimeLabel();
    const by = authorName();
    const lateNote = isLate ? " · LATE PICKUP (12 min · $12 fee)" : "";
    const pkLabel = pk ? (pk.name + " (" + pk.relation + ")") : "Authorized Guardian";

    recordAttendanceChange(st, {
      checkedIn: false,
      checkedOut: true,
      checkOutTime: stamp,
      lastCare: "Checked Out · " + stamp + (isLate ? " (Late +12m)" : ""),
      timelineType: isLate ? "Late Pickup Check-Out" : "Verified Check-Out",
      timelineNote: "Released to " + pkLabel + " · PIN Verified · Released by " + by + lateNote
    });

    state.releaseLogs.unshift({
      time: stamp,
      child: st.name + " (" + st.classroomId + ")",
      pickedUpBy: pkLabel + " · PIN ✓",
      releasedBy: by,
      status: isLate ? "Late (+12m · $12)" : "Authorized"
    });

    state.activityPulse.unshift({
      time: stamp,
      room: st.classroomId,
      text: st.name + " released to " + (pk ? pk.name : "Guardian") + " (PIN verified)" + lateNote
    });

    if (isLate) {
      const fam = getFamilyBillingForChild(st);
      if (fam) {
        if (!Array.isArray(fam.lateFees)) fam.lateFees = [];
        fam.lateFees.unshift({
          id: "lf-" + Date.now(),
          date: "Today · 6:12 PM",
          childName: st.name,
          minutes: 12,
          amount: 12,
          pickedUpBy: pk ? pk.name : "Guardian",
          note: "Late Pickup (6:12 PM · 12 min past 6:00 PM cutoff)"
        });
        fam.status = "Late Fee Pending";
        saveComplianceStore();
      }
    }

    state.modal = null;
    toast(
      st.name + " checked out to " + (pk ? pk.name : "Guardian") + " (PIN ✓)" + (isLate ? " · $12 late fee added to Tuition Ledger" : "")
    );
    render();
  }


  // ==========================================================================
  // Modular Data Layer (loadX / saveX) — Ready for Supabase Adapter Swap
  // ==========================================================================
  const DRILLS_KEY = "lr_drills_v1";
  const STAFF_CREDS_KEY = "lr_staff_creds_v1";
  const CENTER_LICENSE_KEY = "lr_center_license_v1";
  const MEALS_KEY = "lr_cacfp_meals_v1";
  const SUBSIDY_KEY = "lr_subsidy_v1";
  const MESSAGES_KEY = "lr_messages_v2";
  const STAFF_TIMECARDS_KEY = "lr_staff_timecards_v1";
  const WEEKLY_SCHEDULE_KEY = "lr_weekly_schedule_v1";
  const EMERGENCIES_KEY = "lr_emergencies_v1";

  function todayIsoDate() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function daysBetweenIso(isoA, isoB) {
    const a = new Date(isoA + "T12:00:00");
    const b = new Date(isoB + "T12:00:00");
    return Math.round((b.getTime() - a.getTime()) / 86400000);
  }

  // --- 1A. Fire & Tornado Drills ---
  function defaultDrills() {
    return [
      { id: "dr-1", type: "Fire", date: "2026-12-14", time: "10:15 AM", durationSec: 108, durationLabel: "1m 48s", staffCount: 9, childrenCount: 49, notes: "All 5 rooms exited via east garden doors; attendance verified at fence." },
      { id: "dr-2", type: "Tornado", date: "2026-11-12", time: "2:05 PM", durationSec: 142, durationLabel: "2m 22s", staffCount: 9, childrenCount: 47, notes: "Interior hallway shelter-in-place; emergency binders & go-bags brought." },
      { id: "dr-3", type: "Fire", date: "2026-11-06", time: "9:40 AM", durationSec: 116, durationLabel: "1m 56s", staffCount: 8, childrenCount: 46, notes: "Smooth C1 evacuation crib roll-out." }
    ];
  }
  function loadDrills() {
    try {
      const raw = localStorage.getItem(DRILLS_KEY);
      if (raw) { const p = JSON.parse(raw); if (Array.isArray(p) && p.length) return p; }
    } catch (_) {}
    return defaultDrills();
  }
  function saveDrills(list) {
    state.drills = list;
    try { localStorage.setItem(DRILLS_KEY, JSON.stringify(list)); } catch (_) {}
    if (typeof liveAfterSave === "function") liveAfterSave("drills", list);
  }
  function getDrillOverdueStatus() {
    const today = todayIsoDate();
    const byType = (t) => (state.drills || []).filter((d) => d.type === t).sort((a, b) => String(b.date).localeCompare(String(a.date)))[0];
    const lastFire = byType("Fire");
    const lastTornado = byType("Tornado");
    const fireDays = lastFire ? daysBetweenIso(lastFire.date, today) : 999;
    const tornadoDays = lastTornado ? daysBetweenIso(lastTornado.date, today) : 999;
    return {
      lastFire, lastTornado, fireDays, tornadoDays,
      fireOverdue: fireDays > 30,
      tornadoOverdue: tornadoDays > 30,
      anyOverdue: fireDays > 30 || tornadoDays > 30
    };
  }

  // --- 1B. Staff Credentials ---
  function defaultStaffCredentials() {
    return [
      { id: "st-hannah",  name: "Ms. Hannah Reed",   role: "Lead Teacher · C1", bgCheckExp: "2028-04-15", cprExp: "2027-01-14", trainingHours: 16, trainingGoal: 18 },
      { id: "st-priya",   name: "Ms. Priya Patel",   role: "Lead Teacher · C2", bgCheckExp: "2027-09-20", cprExp: "2027-08-10", trainingHours: 18, trainingGoal: 18 },
      { id: "st-elena",   name: "Ms. Elena Morales", role: "Lead Teacher · C3", bgCheckExp: "2027-01-19", cprExp: "2026-12-10", trainingHours: 12, trainingGoal: 18 },
      { id: "st-claire",  name: "Ms. Claire Vance",  role: "Lead Teacher · C4", bgCheckExp: "2028-06-30", cprExp: "2027-11-05", trainingHours: 20, trainingGoal: 18 },
      { id: "st-devon",   name: "Mr. Devon Brooks",  role: "Lead Teacher · C5", bgCheckExp: "2027-05-12", cprExp: "2027-01-22", trainingHours: 15, trainingGoal: 18 },
      { id: "st-brianna", name: "Ms. Brianna Cole",  role: "Floater / Support", bgCheckExp: "2028-02-01", cprExp: "2027-09-18", trainingHours: 18, trainingGoal: 18 }
    ];
  }
  function loadStaffCredentials() {
    try {
      const raw = localStorage.getItem(STAFF_CREDS_KEY);
      if (raw) { const p = JSON.parse(raw); if (Array.isArray(p) && p.length) return p; }
    } catch (_) {}
    return defaultStaffCredentials();
  }
  function saveStaffCredentials(list) {
    state.staffCredentials = list;
    try { localStorage.setItem(STAFF_CREDS_KEY, JSON.stringify(list)); } catch (_) {}
    if (typeof liveAfterSave === "function") liveAfterSave("staffCredentials", list);
  }
  function credentialStatus(expIso) {
    const days = daysBetweenIso(todayIsoDate(), expIso);
    if (days < 0) return { label: "Expired (" + Math.abs(days) + "d ago)", cls: "badge-coral", level: "expired", days };
    if (days <= 45) return { label: "Due Soon (" + days + "d)", cls: "badge-warn", level: "due", days };
    return { label: "Current", cls: "badge-sprout", level: "ok", days };
  }

  // --- 1C. Center License Renewal ---
  function defaultCenterLicense() {
    return {
      licenseNumber: "TN-DHS-74-04182",
      agency: "Tennessee Department of Human Services",
      capacity: 64,
      issuedDate: "2026-03-01",
      expirationDate: "2027-03-01",
      renewalStatus: "Renewal Packet In Progress",
      fireMarshalInspection: "Passed · 2026-10-18",
      healthInspection: "Passed · 2026-11-04"
    };
  }
  function loadCenterLicense() {
    try {
      const raw = localStorage.getItem(CENTER_LICENSE_KEY);
      if (raw) return Object.assign(defaultCenterLicense(), JSON.parse(raw));
    } catch (_) {}
    return defaultCenterLicense();
  }
  function saveCenterLicense(obj) {
    state.centerLicense = obj;
    try { localStorage.setItem(CENTER_LICENSE_KEY, JSON.stringify(obj)); } catch (_) {}
    if (typeof liveAfterSave === "function") liveAfterSave("centerLicense", obj);
  }

  // --- 1D. CACFP Meal Counts ---
  function defaultMealCounts() {
    return {
      date: todayIsoDate(),
      monthLabel: "December 2026",
      today: { breakfast: 44, amSnack: 48, lunch: 49, pmSnack: 45 },
      monthToDate: { breakfast: 792, amSnack: 864, lunch: 882, pmSnack: 810 }
    };
  }
  function loadMealCounts() {
    try {
      const raw = localStorage.getItem(MEALS_KEY);
      if (raw) return Object.assign(defaultMealCounts(), JSON.parse(raw));
    } catch (_) {}
    return defaultMealCounts();
  }
  function saveMealCounts(obj) {
    state.mealCounts = obj;
    try { localStorage.setItem(MEALS_KEY, JSON.stringify(obj)); } catch (_) {}
    if (typeof liveAfterSave === "function") liveAfterSave("mealCounts", obj);
  }
  function adjustMealCount(mealKey, delta) {
    const mc = loadMealCounts();
    const prev = Number(mc.today[mealKey]) || 0;
    const next = Math.max(0, prev + delta);
    const diff = next - prev;
    mc.today[mealKey] = next;
    mc.monthToDate[mealKey] = Math.max(0, (Number(mc.monthToDate[mealKey]) || 0) + diff);
    saveMealCounts(mc);
  }

  // --- 2. Subsidy Families (TN Child Care Certificate) ---
  function defaultSubsidyProfiles() {
    return {
      "s-noah": {
        funded: true, programLabel: "TN Child Care Certificate", certificateId: "TN-CC-88412",
        authorizedWeeklyHrs: 45,
        logs: [
          { date: "2026-12-22", checkIn: "7:45 AM", checkOut: "5:15 PM", hours: 9.5 },
          { date: "2026-12-23", checkIn: "7:50 AM", checkOut: "5:20 PM", hours: 9.5 },
          { date: "2026-12-26", checkIn: "8:00 AM", checkOut: "5:00 PM", hours: 9.0 },
          { date: "2026-12-28", checkIn: "7:40 AM", checkOut: "5:10 PM", hours: 9.5 },
          { date: "2026-12-29", checkIn: "7:55 AM", checkOut: "4:55 PM", hours: 9.0 }
        ]
      },
      "s-elijah": {
        funded: true, programLabel: "TN Child Care Certificate", certificateId: "TN-CC-89104",
        authorizedWeeklyHrs: 40,
        logs: [
          { date: "2026-12-22", checkIn: "8:05 AM", checkOut: "4:35 PM", hours: 8.5 },
          { date: "2026-12-23", checkIn: "8:00 AM", checkOut: "4:30 PM", hours: 8.5 },
          { date: "2026-12-28", checkIn: "8:10 AM", checkOut: "4:40 PM", hours: 8.5 },
          { date: "2026-12-29", checkIn: "8:00 AM", checkOut: "4:00 PM", hours: 8.0 }
        ]
      },
      "s-ezra": {
        funded: true, programLabel: "TN Child Care Certificate", certificateId: "TN-CC-90217",
        authorizedWeeklyHrs: 45,
        logs: [
          { date: "2026-12-22", checkIn: "7:30 AM", checkOut: "5:00 PM", hours: 9.5 },
          { date: "2026-12-23", checkIn: "7:35 AM", checkOut: "5:05 PM", hours: 9.5 },
          { date: "2026-12-26", checkIn: "7:45 AM", checkOut: "4:45 PM", hours: 9.0 },
          { date: "2026-12-28", checkIn: "7:30 AM", checkOut: "5:00 PM", hours: 9.5 }
        ]
      }
    };
  }
  function loadSubsidyProfiles() {
    try {
      const raw = localStorage.getItem(SUBSIDY_KEY);
      if (raw) return Object.assign(defaultSubsidyProfiles(), JSON.parse(raw));
    } catch (_) {}
    return defaultSubsidyProfiles();
  }
  function saveSubsidyProfiles(map) {
    state.subsidyProfiles = map;
    try { localStorage.setItem(SUBSIDY_KEY, JSON.stringify(map)); } catch (_) {}
    if (typeof liveAfterSave === "function") liveAfterSave("subsidyProfiles", map);
  }
  function getSubsidyForStudent(studentId) {
    return (state.subsidyProfiles && state.subsidyProfiles[studentId]) || {
      funded: false, programLabel: "TN Child Care Certificate", certificateId: "", authorizedWeeklyHrs: 40, logs: []
    };
  }
  function toggleSubsidyStudent(studentId, certId) {
    const map = Object.assign({}, loadSubsidyProfiles());
    const cur = map[studentId] || { funded: false, programLabel: "TN Child Care Certificate", certificateId: "", authorizedWeeklyHrs: 40, logs: [] };
    cur.funded = !cur.funded;
    if (cur.funded && !cur.certificateId) {
      cur.certificateId = certId || ("TN-CC-" + String(91000 + Math.floor(Math.random() * 8000)));
    }
    if (cur.funded && (!cur.logs || !cur.logs.length)) {
      cur.logs = [{ date: todayIsoDate(), checkIn: "8:00 AM", checkOut: "4:30 PM", hours: 8.5 }];
    }
    map[studentId] = cur;
    saveSubsidyProfiles(map);
    return cur;
  }
  function logSubsidyHours(studentId, dateStr, checkIn, checkOut, hoursVal) {
    const map = Object.assign({}, loadSubsidyProfiles());
    const cur = map[studentId] || { funded: true, programLabel: "TN Child Care Certificate", certificateId: "TN-CC-91402", authorizedWeeklyHrs: 40, logs: [] };
    cur.funded = true;
    cur.logs = (cur.logs || []).concat([{ date: dateStr || todayIsoDate(), checkIn: checkIn || "8:00 AM", checkOut: checkOut || "4:30 PM", hours: Number(hoursVal) || 8.5 }]);
    map[studentId] = cur;
    saveSubsidyProfiles(map);
  }
  function buildSubsidyAttendanceCsv() {
    const lines = [];
    const pushRow = (arr) => lines.push(arr.map((v) => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"').join(","));
    pushRow(["=== LITTLE ROOTS ACADEMY · MONTHLY SUBSIDY ATTENDANCE BILLING REPORT ===", "Program: TN Child Care Certificate", "Month: December 2026"]);
    pushRow(["Student", "Room", "Certificate ID", "Days Logged", "Total Exact Hours", "Authorized Weekly Hrs", "Date Breakdown"]);
    enrolledStudents().forEach((s) => {
      const sub = getSubsidyForStudent(s.id);
      if (!sub.funded) return;
      const totalHrs = (sub.logs || []).reduce((a, l) => a + (Number(l.hours) || 0), 0);
      const breakdown = (sub.logs || []).map((l) => l.date + " (" + l.checkIn + "-" + l.checkOut + ": " + l.hours + "h)").join("; ");
      pushRow([s.name, s.classroomId, sub.certificateId, (sub.logs || []).length, totalHrs.toFixed(1), sub.authorizedWeeklyHrs, breakdown]);
    });
    return lines.join("\n");
  }

  // --- 3. Two-Way Parent Messaging + Read Receipts + Quick Actions ---
  function defaultMessageThreads() {
    return {
      "s-maya": [
        { id: "m-1", senderRole: "parent", senderName: "Sarah Chen", text: "Maya slept great last night — excited for garden day!", time: "8:05 AM", iso: "2026-12-29T08:05:00", kind: "note", readByParent: true, readByStaff: true, readAt: "8:12 AM" },
        { id: "m-2", senderRole: "teacher", senderName: "Ms. Claire Vance", text: "She came in beaming! She already traced her sprout letter on the morning board.", time: "8:14 AM", iso: "2026-12-29T08:14:00", kind: "note", readByParent: true, readByStaff: true, readAt: "8:20 AM" }
      ],
      "s-noah": [
        { id: "m-3", senderRole: "parent", senderName: "Sarah Chen", text: "Noah loved his sprout book last night. Packing extra socks just in case!", time: "7:55 AM", iso: "2026-12-29T07:55:00", kind: "note", readByParent: true, readByStaff: true, readAt: "8:02 AM" }
      ],
      "s-leo": [
        { id: "m-4", senderRole: "parent", senderName: "David Brooks", text: "Leo is practicing counting to 5 on the drive in this morning.", time: "8:18 AM", iso: "2026-12-29T08:18:00", kind: "note", readByParent: true, readByStaff: false, readAt: "" }
      ]
    };
  }
  function loadMessageThreads() {
    try {
      const raw = localStorage.getItem(MESSAGES_KEY);
      if (raw) return Object.assign(defaultMessageThreads(), JSON.parse(raw));
    } catch (_) {}
    return defaultMessageThreads();
  }
  function saveMessageThreads(map) {
    state.messageThreads = map;
    try { localStorage.setItem(MESSAGES_KEY, JSON.stringify(map)); } catch (_) {}
  }
  function getThreadMessages(childId) {
    return (state.messageThreads && state.messageThreads[childId]) || [];
  }
  function unreadCountForViewer(role, roomId) {
    const map = state.messageThreads || {};
    let total = 0;
    enrolledStudents().forEach((s) => {
      if (role === "teacher" && roomId && s.classroomId !== roomId) return;
      if (role === "parent" && !allowedParentChildIds().includes(s.id)) return;
      const msgs = map[s.id] || [];
      msgs.forEach((m) => {
        if (role === "parent" && m.senderRole !== "parent" && !m.readByParent) total++;
        if (role !== "parent" && m.senderRole === "parent" && !m.readByStaff) total++;
      });
    });
    return total;
  }
  function markThreadRead(childId, viewerRole) {
    const map = Object.assign({}, loadMessageThreads());
    const list = (map[childId] || []).slice();
    let changed = false;
    const stamp = nowTimeLabel();
    list.forEach((m) => {
      if (viewerRole === "parent" && m.senderRole !== "parent" && !m.readByParent) {
        m.readByParent = true; m.readAt = stamp; changed = true;
      }
      if (viewerRole !== "parent" && m.senderRole === "parent" && !m.readByStaff) {
        m.readByStaff = true; m.readAt = stamp; changed = true;
      }
    });
    if (changed) {
      map[childId] = list;
      saveMessageThreads(map);
      if (liveOpsActive() && liveOpsHydrated) {
        const ids = list
          .filter((m) => window.LR_STORE.isUuid(m.id) && (viewerRole === "parent" ? (m.senderRole !== "parent" && m.readByParent) : (m.senderRole === "parent" && m.readByStaff)))
          .map((m) => m.id);
        if (ids.length) queueOpsWrite("read receipt", () => window.LR_STORE.markThreadMessagesRead(ids, viewerRole, stamp));
      }
    }
  }
  function addOneDayAuthorizedPickup(childId, name, relation, phone) {
    const st = getStudent(childId);
    if (!st) return null;
    const comp = ensureChildCompliance(st);
    const today = todayIsoDate();
    const rec = {
      id: "pk-day-" + Date.now(),
      name: name.trim(),
      relation: (relation || "Alternate Pickup").trim(),
      phone: (phone || "(615) 555-0199").trim(),
      initials: initialsOf(name),
      verifiedId: false,
      oneDayOnly: true,
      expiresDate: today,
      approvedVia: "Parent Message"
    };
    comp.authorizedPickups = (comp.authorizedPickups || []).concat([rec]);
    saveComplianceStore();
    if (liveOpsActive() && st.dbId) {
      const dbId = st.dbId;
      queueOpsWrite("today-only pickup", async () => {
        const row = await window.LR_STORE.addOneDayPickup(dbId, rec.name, rec.relation, rec.phone, today);
        if (row && row.id) opsIdMap[rec.id] = row.id;
      });
    }
    return rec;
  }
  function sendTwoWayMessage(childId, opts) {
    const map = Object.assign({}, loadMessageThreads());
    const list = (map[childId] || []).slice();
    const role = opts.senderRole || state.role;
    const senderName = opts.senderName || (state.currentUser ? state.currentUser.name : (role === "parent" ? "Parent" : "Staff"));
    const msg = {
      id: "msg-" + Date.now() + "-" + Math.floor(Math.random() * 999),
      senderRole: role === "parent" ? "parent" : (role === "admin" ? "admin" : "teacher"),
      senderName,
      text: opts.text,
      time: nowTimeLabel(),
      iso: new Date().toISOString(),
      kind: opts.kind || "note",
      meta: opts.meta || null,
      readByParent: role === "parent",
      readByStaff: role !== "parent",
      readAt: ""
    };
    list.push(msg);
    map[childId] = list;
    saveMessageThreads(map);

    const st = getStudent(childId);
    if (st && opts.kind === "absence") {
      st.absentToday = true;
      st.absenceReason = (opts.meta && opts.meta.reason) || "Sick / Absent";
      st.checkedIn = false;
      recomputeClassroomCounts();
    }
    if (st && opts.kind === "alt-pickup" && opts.meta && opts.meta.pickupName) {
      addOneDayAuthorizedPickup(childId, opts.meta.pickupName, opts.meta.relation, opts.meta.phone);
    }
    if (liveOpsActive() && liveOpsHydrated && st && st.dbId) {
      const dbId = st.dbId;
      const room = st.classroomId || null;
      const snap = Object.assign({}, msg, { meta: msg.meta ? Object.assign({}, msg.meta) : null });
      queueOpsWrite("message", async () => {
        const row = await window.LR_STORE.sendThreadMessage(dbId, room, snap);
        if (row && row.id) opsIdMap[msg.id] = row.id;
      });
    }
    return msg;
  }

  // --- 4. Staff Clock-In/Out & Weekly Ratio Forecast ---
  function defaultStaffTimecards() {
    return [
      { id: "st-hannah",  name: "Ms. Hannah Reed",   role: "Lead Teacher", homeRoom: "C1", status: "in",  clockInTime: "7:15 AM", clockOutTime: "", hoursToday: 7.5 },
      { id: "st-priya",   name: "Ms. Priya Patel",   role: "Lead Teacher", homeRoom: "C2", status: "in",  clockInTime: "7:30 AM", clockOutTime: "", hoursToday: 7.25 },
      { id: "st-elena",   name: "Ms. Elena Morales", role: "Lead Teacher", homeRoom: "C3", status: "in",  clockInTime: "7:45 AM", clockOutTime: "", hoursToday: 7.0 },
      { id: "st-claire",  name: "Ms. Claire Vance",  role: "Lead Teacher", homeRoom: "C4", status: "in",  clockInTime: "7:20 AM", clockOutTime: "", hoursToday: 7.4 },
      { id: "st-devon",   name: "Mr. Devon Brooks",  role: "Lead Teacher", homeRoom: "C5", status: "in",  clockInTime: "7:50 AM", clockOutTime: "", hoursToday: 6.9 },
      { id: "st-brianna", name: "Ms. Brianna Cole",  role: "Floater / Sub", homeRoom: "ALL", status: "out", clockInTime: "", clockOutTime: "12:30 PM", hoursToday: 4.5 }
    ];
  }
  function loadStaffTimecards() {
    try {
      const raw = localStorage.getItem(STAFF_TIMECARDS_KEY);
      if (raw) { const p = JSON.parse(raw); if (Array.isArray(p) && p.length) return p; }
    } catch (_) {}
    return defaultStaffTimecards();
  }
  function saveStaffTimecards(list) {
    state.staffTimecards = list;
    try { localStorage.setItem(STAFF_TIMECARDS_KEY, JSON.stringify(list)); } catch (_) {}
    if (typeof liveAfterSave === "function") liveAfterSave("staffTimecards", list);
  }
  function toggleStaffClock(staffId) {
    const list = loadStaffTimecards().map((s) => Object.assign({}, s));
    const item = list.find((s) => s.id === staffId);
    if (!item) return null;
    if (item.status === "in") {
      item.status = "out";
      item.clockOutTime = nowTimeLabel();
    } else {
      item.status = "in";
      item.clockInTime = nowTimeLabel();
      item.clockOutTime = "";
    }
    saveStaffTimecards(list);
    return item;
  }

  const SCHEDULE_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const SCHEDULE_SLOTS = ["7-9 AM", "9-12 PM", "12-3 PM", "3-6 PM"];

  function defaultWeeklySchedule() {
    const base = {};
    SCHEDULE_DAYS.forEach((day) => {
      base[day] = {
        C1: [
          { slot: "7-9 AM",  expectedKids: day === "Thu" ? 8 : 6, staff: ["Ms. Hannah"] },
          { slot: "9-12 PM", expectedKids: 7, staff: ["Ms. Hannah"] },
          { slot: "12-3 PM", expectedKids: 6, staff: ["Ms. Hannah"] },
          { slot: "3-6 PM",  expectedKids: 5, staff: ["Ms. Hannah"] }
        ],
        C2: [
          { slot: "7-9 AM",  expectedKids: 6, staff: ["Ms. Priya"] },
          { slot: "9-12 PM", expectedKids: 7, staff: ["Ms. Priya"] },
          { slot: "12-3 PM", expectedKids: 7, staff: ["Ms. Priya"] },
          { slot: "3-6 PM",  expectedKids: 6, staff: ["Ms. Priya"] }
        ],
        C3: [
          { slot: "7-9 AM",  expectedKids: 8, staff: ["Ms. Elena"] },
          { slot: "9-12 PM", expectedKids: 9, staff: ["Ms. Elena"] },
          { slot: "12-3 PM", expectedKids: 9, staff: ["Ms. Elena"] },
          { slot: "3-6 PM",  expectedKids: 7, staff: ["Ms. Elena"] }
        ],
        C4: [
          { slot: "7-9 AM",  expectedKids: 10, staff: ["Ms. Claire"] },
          { slot: "9-12 PM", expectedKids: 13, staff: ["Ms. Claire", "Ms. Brianna"] },
          { slot: "12-3 PM", expectedKids: 12, staff: ["Ms. Claire"] },
          { slot: "3-6 PM",  expectedKids: day === "Wed" ? 15 : 11, staff: ["Ms. Claire"] }
        ],
        C5: [
          { slot: "7-9 AM",  expectedKids: 10, staff: ["Mr. Devon"] },
          { slot: "9-12 PM", expectedKids: 14, staff: ["Mr. Devon"] },
          { slot: "12-3 PM", expectedKids: 13, staff: ["Mr. Devon"] },
          { slot: "3-6 PM",  expectedKids: 11, staff: ["Mr. Devon"] }
        ]
      };
    });
    return base;
  }
  function loadWeeklySchedule() {
    try {
      const raw = localStorage.getItem(WEEKLY_SCHEDULE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return defaultWeeklySchedule();
  }
  function saveWeeklySchedule(sched) {
    state.weeklySchedule = sched;
    try { localStorage.setItem(WEEKLY_SCHEDULE_KEY, JSON.stringify(sched)); } catch (_) {}
    if (typeof liveAfterSave === "function") liveAfterSave("weeklySchedule", sched);
  }
  function findScheduleShortages(sched) {
    const warnings = [];
    SCHEDULE_DAYS.forEach((day) => {
      const dayMap = sched[day] || {};
      state.classrooms.forEach((room) => {
        const maxPerStaff = room.tnRatioMax || 10;
        (dayMap[room.id] || []).forEach((cell, slotIdx) => {
          const cap = cell.staff.length * maxPerStaff;
          if (cell.expectedKids > cap) {
            const busyInSlot = new Set();
            Object.keys(dayMap).forEach((rid) => {
              const c = (dayMap[rid] || [])[slotIdx];
              if (c) c.staff.forEach((n) => busyInSlot.add(n));
            });
            const candidates = ["Ms. Brianna", "Ms. Hannah", "Mr. Devon", "Ms. Priya"].filter((n) => !busyInSlot.has(n));
            warnings.push({
              day, roomId: room.id, roomName: room.name, slotIdx, slot: cell.slot,
              expectedKids: cell.expectedKids, cap, shortageBy: cell.expectedKids - cap,
              suggestedCover: candidates[0] || "Ms. Brianna"
            });
          }
        });
      });
    });
    return warnings;
  }
  function assignScheduleCover(day, roomId, slotIdx, staffName) {
    if (!cpAdmin()) return;
    const person = cpRoster().find((p) => p.key === cpKey(staffName));
    if (!person) return;
    cpOpen("shortage", day, roomId, slotIdx, person.key);
  }

  // ==========================================================================
  // FROST17 — searchable cover picker and editable forecast blocks
  // ==========================================================================
  const CP_HOURS = [2, 3, 3, 3];
  const CP_DEMO_KEY = "lr_weekly_schedule_demo_v1";
  let cp = null;
  let cpExtra = null;
  let cpRevision = 0;
  let cpSaving = 0;

  function cpClone(v) { return JSON.parse(JSON.stringify(v)); }
  function cpSame(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function cpKey(name) {
    const parts = String(name || "").trim().split(/\s+/);
    if (/^(Ms\.|Mr\.|Mrs\.|Dr\.)$/i.test(parts[0]) && parts.length > 1) return parts[0] + " " + parts[1];
    return parts.join(" ");
  }
  function cpAdmin() { return !!(state.signedIn && state.role === "admin"); }
  function cpSched() { return state.weeklySchedule || loadWeeklySchedule(); }
  function cpCell(sched, day, room, idx) {
    return sched && sched[day] && sched[day][room] && sched[day][room][idx];
  }
  function cpHas(cell, name) {
    return !!(cell && (cell.staff || []).some((n) => cpKey(n) === cpKey(name)));
  }
  function cpWithout(cell, name) {
    return (cell.staff || []).filter((n) => cpKey(n) !== cpKey(name));
  }
  function cpRatio(roomId) {
    const r = (state.classrooms || []).find((x) => x.id === roomId);
    return (r && r.tnRatioMax) || 10;
  }
  function cpShort(cell, roomId) {
    return cell ? Math.max(0, Number(cell.expectedKids) - (cell.staff || []).length * cpRatio(roomId)) : 0;
  }
  function cpDemoSchedule() {
    try {
      const raw = localStorage.getItem(CP_DEMO_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return defaultWeeklySchedule();
  }

  function cpRoster() {
    const map = new Map();
    const add = (name, info) => {
      if (!name) return;
      const key = cpKey(name);
      const prev = map.get(key) || { key, fullName: String(name), role: "", homeRoom: "", status: "", knownClock: false };
      if (info) Object.assign(prev, Object.fromEntries(Object.entries(info).filter(([, v]) => v !== "" && v != null)));
      if (String(name).length > prev.fullName.length) prev.fullName = String(name);
      map.set(key, prev);
    };
    const cards = state.staffTimecards || loadStaffTimecards();
    cards.forEach((t) => add(t.name, { fullName: t.name, role: t.role || "", homeRoom: t.homeRoom || "", status: t.status || "out", knownClock: true }));
    (state.staffCredentials || loadStaffCredentials()).forEach((c) => add(c.name, { fullName: c.name, role: map.has(cpKey(c.name)) ? map.get(cpKey(c.name)).role : (c.role || "") }));
    if (liveOpsActive() && cpExtra) {
      (cpExtra.staff || []).filter((s) => s.active !== false).forEach((s) => {
        const existing = map.get(cpKey(s.full_name));
        add(s.full_name, existing ? {} : {
          fullName: s.full_name, role: s.role_title || "Staff",
          homeRoom: "", status: s.clocked_in_at ? "in" : "out", knownClock: true
        });
      });
    }
    const sched = cpSched();
    Object.keys(sched).forEach((d) => Object.keys(sched[d] || {}).forEach((r) => {
      (sched[d][r] || []).forEach((c) => { if (c) (c.staff || []).forEach((n) => add(n)); });
    }));
    return Array.from(map.values());
  }

  function cpHours(sched, name) {
    let total = 0;
    SCHEDULE_DAYS.forEach((d) => SCHEDULE_SLOTS.forEach((_, i) => {
      const working = Object.keys(sched[d] || {}).some((r) => cpHas(cpCell(sched, d, r, i), name));
      if (working) total += CP_HOURS[i];
    }));
    return total;
  }

  function cpTargetDate(day) {
    const now = new Date();
    const dow = (now.getDay() + 6) % 7;
    const idx = SCHEDULE_DAYS.indexOf(day);
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - dow + idx);
    const iso = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    return iso > todayIsoDate() ? iso : todayIsoDate();
  }

  function cpCredentials(name, day) {
    const out = [];
    const today = todayIsoDate();
    const target = cpTargetDate(day);
    const check = (label, exp, status) => {
      let msg = "";
      if (exp && exp < today) msg = label + " expired";
      else if (String(status || "").toLowerCase() === "expired") msg = label + " expired";
      else if (exp && exp < target) msg = label + " expires before " + day;
      if (msg && !out.includes(msg)) out.push(msg);
    };
    (state.staffCredentials || loadStaffCredentials()).forEach((c) => {
      if (cpKey(c.name) !== cpKey(name)) return;
      check("CPR", c.cprExp);
      check("Background check", c.bgCheckExp);
    });
    if (liveOpsActive() && cpExtra) {
      (cpExtra.credentials || []).forEach((c) => {
        if (cpKey(c.staff_name) !== cpKey(name)) return;
        const type = String(c.credential_type || "Credential");
        check(/cpr/i.test(type) ? "CPR" : type, c.expires_on, c.status);
      });
    }
    return out;
  }

  function cpOtherRooms(sched, day, room, idx, name) {
    return Object.keys(sched[day] || {}).filter((r) => r !== room && cpHas(cpCell(sched, day, r, idx), name));
  }

  // Swapping with someone in another room exchanges the two educators.
  function cpBuild(sched, ctx, name) {
    const next = cpClone(sched);
    const target = cpCell(next, ctx.day, ctx.room, ctx.idx);
    if (!target) return null;
    if (ctx.action === "remove") {
      target.staff = cpWithout(target, name);
      return next;
    }
    const key = cpKey(name);
    if (cpHas(target, key)) return null;
    const others = cpOtherRooms(next, ctx.day, ctx.room, ctx.idx, key);
    others.forEach((r, n) => {
      const c = cpCell(next, ctx.day, r, ctx.idx);
      c.staff = c.staff.flatMap((s) => {
        if (cpKey(s) !== key) return [s];
        if (ctx.action === "swap" && ctx.swap && n === 0 && !cpHas(c, ctx.swap)) return [ctx.swap];
        return [];
      });
    });
    if (ctx.action === "swap") {
      if (!ctx.swap || !cpHas(target, ctx.swap)) return null;
      target.staff = target.staff.map((s) => cpKey(s) === cpKey(ctx.swap) ? key : s);
    } else {
      target.staff = (target.staff || []).concat([key]);
    }
    return next;
  }

  function cpDiff(before, after) {
    const changes = [];
    Object.keys(after || {}).forEach((day) => Object.keys(after[day] || {}).forEach((room) => {
      (after[day][room] || []).forEach((cell, idx) => {
        const old = cpCell(before, day, room, idx);
        if (cell && old && !cpSame(old, cell)) changes.push({ day, room, idx, before: cpClone(old), after: cpClone(cell) });
      });
    }));
    return changes;
  }

  function cpWeekday() {
    const d = new Date().getDay();
    return d >= 1 && d <= 5 ? SCHEDULE_DAYS[d - 1] : "";
  }

  function cpEvaluate(ctx, person) {
    const sched = cpSched();
    const name = person.key;
    const target = cpCell(sched, ctx.day, ctx.room, ctx.idx);
    const notes = [];
    const warnings = [];
    const warn = (text) => { notes.push({ text, tone: "warn" }); if (!warnings.includes(text)) warnings.push(text); };
    if (!target) return null;
    if (cpHas(target, name)) {
      return { person, disabled: true, notes: [{ text: "Already in " + ctx.room + " this block", tone: "muted" }], warnings: [], score: 1000, hours: cpHours(sched, name) };
    }
    const next = cpBuild(sched, ctx, name);
    if (!next) return null;
    const others = cpOtherRooms(sched, ctx.day, ctx.room, ctx.idx, name);
    let score = 0;
    if (!others.length) {
      notes.push({ text: "Free this block", tone: "good" });
    } else {
      others.forEach((r) => {
        const a = cpCell(sched, ctx.day, r, ctx.idx);
        const b = cpCell(next, ctx.day, r, ctx.idx);
        const short = cpShort(b, r);
        const exchange = ctx.action === "swap" && ctx.swap && cpHas(b, ctx.swap);
        if (short > 0) {
          warn("Covering " + r + " now — moving leaves " + r + " short by " + short);
          score += 100 + short;
        } else {
          notes.push({
            text: exchange
              ? "Covering " + r + " now — " + ctx.swap + " moves to " + r + " · ratio stays covered"
              : "Covering " + r + " now — " + r + " stays covered",
            tone: "neutral"
          });
          score += 20;
        }
        if (exchange) {
          cpCredentials(ctx.swap, ctx.day).forEach((w) => { warn(ctx.swap + ": " + w); score += 150; });
        }
      });
    }

    const scheduledThatDay = Object.keys(sched[ctx.day] || {}).some((r) =>
      (sched[ctx.day][r] || []).some((c) => cpHas(c, name))
    );
    const clockedOut = !person.knownClock || person.status !== "in";
    if (clockedOut || !scheduledThatDay) {
      // The forecast plans ahead, so a scheduled educator who is currently clocked out
      // can still be assigned. Someone with no scheduled blocks that day needs confirmation.
      if (!scheduledThatDay) {
        warn("Clocked out / not scheduled");
        score += 30;
      } else {
        notes.push({ text: "Clocked out / not scheduled", tone: "muted" });
        score += 5;
      }
    }

    const beforeHours = cpHours(sched, name);
    const afterHours = cpHours(next, name);
    if (afterHours > 40 && afterHours > beforeHours) {
      warn("Would exceed 40 hrs this week (" + afterHours + " hrs)");
      score += 60;
    }
    if (ctx.action === "swap" && ctx.swap) {
      const swBefore = cpHours(sched, ctx.swap);
      const swAfter = cpHours(next, ctx.swap);
      if (swAfter > 40 && swAfter > swBefore) {
        warn(ctx.swap + " would exceed 40 hrs this week");
        score += 60;
      }
    }
    cpCredentials(name, ctx.day).forEach((w) => { warn(w); score += 200; });
    const dest = cpCell(next, ctx.day, ctx.room, ctx.idx);
    const destShort = cpShort(dest, ctx.room);
    if (ctx.action === "swap" && destShort > cpShort(target, ctx.room)) {
      warn(ctx.room + " would be short by " + destShort);
      score += 100;
    }
    return { person, disabled: false, notes, warnings, score, hours: beforeHours, afterHours, next };
  }

  function cpOptions(ctx) {
    return cpRoster().map((p, i) => {
      const o = cpEvaluate(ctx, p);
      if (o) o.order = i;
      return o;
    }).filter(Boolean).sort((a, b) => a.score - b.score || a.warnings.length - b.warnings.length || a.order - b.order);
  }

  function cpAnchor() {
    if (!cp) return null;
    const all = Array.from(document.querySelectorAll("[data-cp-open]"));
    return all.find((el) => el.getAttribute("data-cp-open") === cp.anchor) ||
      (cpCell(cpSched(), cp.day, cp.room, cp.idx)
        ? all.find((el) => el.getAttribute("data-cp-open") === "cell|" + cp.day + "|" + cp.room + "|" + cp.idx)
        : null);
  }

  function cpPosition() {
    const el = document.getElementById("cp-popover");
    if (!el || !cp) return;
    const vw = window.innerWidth, vh = window.innerHeight;
    const margin = 12;
    const width = Math.min(440, vw - margin * 2);
    el.style.width = width + "px";
    el.style.maxHeight = Math.min(600, vh - margin * 2) + "px";
    const h = el.getBoundingClientRect().height;
    const a = cpAnchor();
    let left = (vw - width) / 2, top = (vh - h) / 2;
    if (a) {
      const r = a.getBoundingClientRect();
      left = r.right - width;
      if (r.width < 200 && cp.origin === "cell") left = r.left + r.width / 2 - width / 2;
      const below = r.bottom + 8;
      const above = r.top - h - 8;
      if (below + h <= vh - margin) top = below;
      else if (above >= margin) top = above;
      else top = Math.max(margin, (vh - h) / 2);
    }
    el.style.left = Math.max(margin, Math.min(left, vw - width - margin)) + "px";
    el.style.top = Math.max(margin, Math.min(top, vh - h - margin)) + "px";
  }

  function cpClose(restoreFocus) {
    const a = restoreFocus ? cpAnchor() : null;
    cp = null;
    const el = document.getElementById("cp-popover");
    if (el) el.remove();
    document.querySelectorAll("[data-cp-open]").forEach((b) => {
      b.setAttribute("aria-expanded", "false");
      b.classList.remove("cp-active");
    });
    if (a) a.focus({ preventScroll: true });
  }

  function cpOpen(origin, day, room, idx, initialConfirm) {
    if (!cpAdmin()) return;
    if (state.liveBackend && !liveOpsHydrated) {
      toast("The schedule is still loading. Please try again in a moment.");
      return;
    }
    const same = cp && cp.anchor === origin + "|" + day + "|" + room + "|" + idx;
    if (same && !initialConfirm) { cpClose(true); return; }
    cp = {
      origin, day, room, idx, anchor: origin + "|" + day + "|" + room + "|" + idx,
      view: origin === "cell" ? "cell" : "pick", action: "add", swap: null,
      query: "", confirm: null
    };
    if (initialConfirm) cpSelect(initialConfirm, true);
    else cpDraw(true);
  }

  function cpInitials(name) {
    return String(name).replace(/^(Ms\.|Mr\.|Mrs\.|Dr\.)\s*/i, "").split(/\s+/).map((p) => p[0] || "").join("").slice(0, 2).toUpperCase();
  }

  function cpListHtml() {
    if (!cp) return "";
    const q = cp.query.trim().toLowerCase();
    const opts = cpOptions(cp).filter((o) => {
      if (!q) return true;
      const p = o.person;
      return [p.key, p.fullName, p.role, p.homeRoom].concat(o.notes.map((n) => n.text)).join(" ").toLowerCase().includes(q);
    });
    if (!opts.length) return '<div class="cp-empty">No staff match that search.</div>';
    return opts.map((o) => {
      const p = o.person;
      return '<button type="button" class="cp-option" data-cp-pick="' + esc(p.key) + '"' + (o.disabled ? " disabled" : "") + '>' +
        '<span class="cp-avatar" aria-hidden="true">' + esc(cpInitials(p.fullName)) + '</span>' +
        '<span class="cp-option-main"><span class="cp-name">' + esc(p.fullName) + '</span>' +
        '<span class="cp-role">' + esc(p.role || "Staff") + ' · ' + o.hours + ' hrs/wk</span>' +
        o.notes.map((n) => '<span class="cp-note cp-' + n.tone + '">' + (n.tone === "warn" ? "⚠ " : "") + esc(n.text) + '</span>').join("") +
        '</span><span class="cp-chevron" aria-hidden="true">' + (o.disabled ? "✓" : "›") + '</span></button>';
    }).join("");
  }

  function cpImpactHtml(changes) {
    return '<div class="cp-impact">' + changes.map((c) => {
      const ratio = cpRatio(c.room);
      const short = cpShort(c.after, c.room);
      return '<div class="cp-impact-row"><strong>' + esc(c.room) + '</strong><span>' +
        esc(c.after.staff.join(" + ") || "No staff") + '</span><span class="' + (short ? "cp-warn" : "cp-good") + '">' +
        c.after.expectedKids + ' / ' + (c.after.staff.length * ratio) + ' kids</span></div>';
    }).join("") + '</div>';
  }

  function cpDraw(focus) {
    if (!cp) return;
    if (!cpAdmin() || state.adminTab !== "staff") { cpClose(false); return; }
    const sched = cpSched();
    const cell = cpCell(sched, cp.day, cp.room, cp.idx);
    if (!cell) { cpClose(false); return; }
    let el = document.getElementById("cp-popover");
    if (!el) {
      el = document.createElement("div");
      el.id = "cp-popover";
      el.className = "cp-popover no-print";
      el.setAttribute("role", "dialog");
      el.setAttribute("aria-modal", "false");
      el.setAttribute("aria-labelledby", "cp-title");
      document.body.appendChild(el);
    }
    const active = document.activeElement;
    const searching = active && active.id === "cp-search";
    const selStart = searching ? active.selectionStart : null;
    const selEnd = searching ? active.selectionEnd : null;
    const oldList = el.querySelector(".cp-body");
    const scroll = oldList ? oldList.scrollTop : 0;

    const room = (state.classrooms || []).find((r) => r.id === cp.room) || {};
    const cap = cell.staff.length * cpRatio(cp.room);
    const short = cpShort(cell, cp.room);
    let title = cp.room + (room.name ? " · " + room.name : "");
    let body = "";
    let back = "";

    if (cp.view === "cell") {
      body = '<div class="cp-section-label">Assigned this block</div>' +
        (cell.staff.length ? cell.staff.map((n) => {
          const p = cpRoster().find((x) => x.key === cpKey(n));
          return '<div class="cp-assigned"><span class="cp-avatar" aria-hidden="true">' + esc(cpInitials(p ? p.fullName : n)) + '</span>' +
            '<span class="cp-assigned-name">' + esc(n) + '</span>' +
            '<button type="button" class="cp-text-btn" data-cp-swap="' + esc(n) + '" aria-label="Swap ' + esc(n) + '">Swap</button>' +
            '<button type="button" class="cp-text-btn cp-remove" data-cp-remove="' + esc(n) + '" aria-label="Remove ' + esc(n) + '">Remove</button></div>';
        }).join("") : '<div class="cp-empty">No staff assigned yet.</div>') +
        '<button type="button" class="cp-confirm cp-add" data-cp-add>+ Add staff</button>';
    } else if (cp.view === "pick") {
      title = cp.action === "swap" ? "Swap " + cp.swap : "Choose cover for " + cp.room;
      if (cp.origin === "cell") back = '<button type="button" class="cp-back" data-cp-back>‹ Back to ' + esc(cp.room) + '</button>';
      body = '<label class="cp-search-wrap"><span class="cp-sr">Search staff</span>' +
        '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
        '<input id="cp-search" type="search" autocomplete="off" placeholder="Search staff, role, or classroom" value="' + esc(cp.query) + '"></label>' +
        (cp.action === "swap" ? '<p class="cp-help">Replaces ' + esc(cp.swap) + '. If the new person is in another room, the two exchange rooms.</p>' : '<p class="cp-help">Best options first. Staff in another room move here.</p>') +
        '<div class="cp-list">' + cpListHtml() + '</div>';
    } else if (cp.view === "confirm") {
      title = "Check before changing";
      const c = cp.confirm;
      body = '<div class="cp-confirm-title">' + esc(c.title) + '</div>' +
        '<ul class="cp-warnings">' + c.warnings.map((w) => '<li>' + esc(w) + '</li>').join("") + '</ul>' +
        '<div class="cp-section-label">After this change</div>' + cpImpactHtml(c.changes) +
        '<div class="cp-confirm-actions"><button type="button" class="cp-cancel" data-cp-cancel>Cancel</button>' +
        '<button type="button" class="cp-confirm" data-cp-confirm>' + esc(c.button || "Assign anyway") + '</button></div>';
    }

    el.innerHTML = '<div class="cp-head"><div class="cp-head-text">' + back +
      '<div id="cp-title" class="cp-title">' + esc(title) + '</div>' +
      '<div class="cp-sub">' + esc(cp.day + " · " + cpCell(sched, cp.day, cp.room, cp.idx).slot) +
      ' · <span class="' + (short ? "cp-warn" : "cp-good") + '">' + cell.expectedKids + ' / ' + cap + ' kids</span></div></div>' +
      '<button type="button" class="cp-close" data-cp-close aria-label="Close">×</button></div>' +
      '<div class="cp-body">' + body + '</div>';
    document.querySelectorAll("[data-cp-open]").forEach((b) => {
      const on = b.getAttribute("data-cp-open") === cp.anchor;
      b.setAttribute("aria-expanded", on ? "true" : "false");
      b.classList.toggle("cp-active", on);
    });
    const input = el.querySelector("#cp-search");
    if (input) {
      input.addEventListener("input", () => {
        cp.query = input.value;
        el.querySelector(".cp-list").innerHTML = cpListHtml();
        cpPosition();
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          const first = el.querySelector("[data-cp-pick]:not(:disabled)");
          if (first) { e.preventDefault(); first.focus(); }
        } else if (e.key === "Enter") {
          e.preventDefault();
          const first = el.querySelector("[data-cp-pick]:not(:disabled)");
          if (first && cp.query.trim()) first.click();
        }
      });
    }
    const list = el.querySelector(".cp-body");
    if (list && !focus) list.scrollTop = scroll;
    cpPosition();
    if (focus) {
      // Avoid opening the on-screen keyboard until a tablet user taps search.
      const touch = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
      const target = input && !touch ? input : (el.querySelector("[data-cp-cancel]") || el.querySelector(".cp-close"));
      if (target) target.focus({ preventScroll: true });
    } else if (searching && input) {
      input.focus({ preventScroll: true });
      try { input.setSelectionRange(selStart, selEnd); } catch (_) {}
    }
  }

  function cpLocalWrite(changes, direction, demo) {
    const sched = cpClone(cpSched());
    changes.forEach((c) => {
      if (sched[c.day] && sched[c.day][c.room]) sched[c.day][c.room][c.idx] = cpClone(c[direction]);
    });
    state.weeklySchedule = sched;
    cpRevision++;
    try { localStorage.setItem(demo ? CP_DEMO_KEY : WEEKLY_SCHEDULE_KEY, JSON.stringify(sched)); } catch (_) {}
    if (!demo && liveOpsBaseline) {
      if (!liveOpsBaseline.weeklySchedule) liveOpsBaseline.weeklySchedule = cpClone(sched);
      changes.forEach((c) => {
        const b = liveOpsBaseline.weeklySchedule;
        if (b[c.day] && b[c.day][c.room]) b[c.day][c.room][c.idx] = cpClone(c[direction]);
      });
    }
  }

  function cpPersist(changes, direction) {
    const demo = !liveOpsActive();
    cpLocalWrite(changes, direction, demo);
    if (demo) return Promise.resolve(true);
    const reverse = direction === "after" ? "before" : "after";
    cpSaving++;
    return new Promise((resolve) => {
      let ok = false;
      queueOpsWrite("weekly schedule", async () => {
        try {
          await window.LR_STORE.saveScheduleCells(changes.map((c) => ({
            day: c.day, room: c.room, idx: c.idx, cell: cpClone(c[direction]), expected: cpClone(c[reverse])
          })));
          ok = true;
        } catch (err) {
          const current = cpSched();
          const reversible = changes.filter((c) => cpSame(cpCell(current, c.day, c.room, c.idx), c[direction]));
          if (!state.liveBackend || state.role !== "admin") throw err;
          if (reversible.length) {
            cpLocalWrite(reversible, reverse, false);
            render();
          }
          throw err;
        } finally {
          cpSaving--;
        }
      });
      opsWriteChain = opsWriteChain.then(() => resolve(ok));
    });
  }

  function cpCommit(ctx, changes, message) {
    if (!cpAdmin() || !changes.length) return;
    if (state.liveBackend && (!liveOpsActive() || !liveOpsHydrated)) {
      toast("The schedule is still loading. Please try again in a moment.");
      return;
    }
    const current = cpSched();
    if (changes.some((c) => !cpSame(cpCell(current, c.day, c.room, c.idx), c.before))) {
      toast("This block changed on another device. Please choose again.");
      if (cp) { cp.view = cp.origin === "cell" ? "cell" : "pick"; cp.confirm = null; cpDraw(true); }
      return;
    }
    const live = liveOpsActive();
    const user = state.currentUser && (state.currentUser.id || state.currentUser.email);
    // Show the affected day so the director can see the updated ratio.
    state.staffDay = ctx.day;
    cpClose(false);
    const saved = cpPersist(changes, "after");
    render();
    let undone = false;
    toast(message, () => {
      if (undone) return;
      undone = true;
      if (!cpAdmin() || live !== liveOpsActive() || user !== (state.currentUser && (state.currentUser.id || state.currentUser.email))) return;
      saved.then((ok) => {
        if (!ok) return;
        if (!cpAdmin() || live !== liveOpsActive() || user !== (state.currentUser && (state.currentUser.id || state.currentUser.email))) return;
        const now = cpSched();
        if (changes.some((c) => !cpSame(cpCell(now, c.day, c.room, c.idx), c.after))) {
          toast("Can't undo because this block has changed since. Open the block to edit it.");
          return;
        }
        cpClose(false);
        const undoSaved = cpPersist(changes, "before");
        render();
        undoSaved.then((success) => { if (success) toast("Schedule change undone"); });
      });
    }, 9000);
  }

  function cpSelect(name, primary) {
    if (!cp || !cpAdmin()) return;
    const person = cpRoster().find((p) => p.key === cpKey(name));
    if (!person) return;
    const o = cpEvaluate(cp, person);
    if (!o || o.disabled) return;
    const ctx = cpClone(cp);
    const changes = cpDiff(cpSched(), o.next);
    const swap = ctx.action === "swap";
    const message = swap
      ? "Swapped " + ctx.swap + " for " + person.key + " in " + ctx.room + " · " + ctx.day + " " + SCHEDULE_SLOTS[ctx.idx]
      : "Assigned " + person.key + " to " + ctx.room + " · " + ctx.day + " " + SCHEDULE_SLOTS[ctx.idx];
    if (o.warnings.length) {
      cp.view = "confirm";
      cp.confirm = {
        title: swap ? "Swap " + ctx.swap + " for " + person.fullName + "?" : "Assign " + person.fullName + " to " + ctx.room + "?",
        warnings: o.warnings, changes, ctx, message,
        button: swap ? "Swap anyway" : "Assign anyway",
        returnView: primary ? "pick" : "pick"
      };
      cpDraw(true);
    } else cpCommit(ctx, changes, message);
  }

  function cpRemove(name) {
    if (!cp || !cpAdmin()) return;
    const ctx = Object.assign(cpClone(cp), { action: "remove" });
    const next = cpBuild(cpSched(), ctx, name);
    if (!next) return;
    const changes = cpDiff(cpSched(), next);
    const message = "Removed " + name + " from " + ctx.room + " · " + ctx.day + " " + SCHEDULE_SLOTS[ctx.idx];
    const cell = cpCell(next, ctx.day, ctx.room, ctx.idx);
    const short = cpShort(cell, ctx.room);
    if (short > 0) {
      cp.view = "confirm";
      cp.confirm = {
        title: "Remove " + name + " from " + ctx.room + "?",
        warnings: [ctx.room + " would be short by " + short + (cell.staff.length ? "" : " and have no staff")],
        changes, ctx, message, button: "Remove anyway", returnView: "cell"
      };
      cpDraw(true);
    } else cpCommit(ctx, changes, message);
  }

  document.addEventListener("click", (e) => {
    const t = e.target instanceof Element ? e.target : null;
    if (!t) return;
    const opener = t.closest("[data-cp-open]");
    if (opener) {
      e.preventDefault();
      const parts = opener.getAttribute("data-cp-open").split("|");
      cpOpen(parts[0], parts[1], parts[2], Number(parts[3]));
      return;
    }
    const pop = t.closest("#cp-popover");
    if (!pop) {
      if (cp && !t.closest("#toast-root")) cpClose(false);
      return;
    }
    if (!cp) return;
    const btn = t.closest("button");
    if (!btn || btn.disabled) return;
    if (btn.hasAttribute("data-cp-close")) cpClose(true);
    else if (btn.hasAttribute("data-cp-pick")) cpSelect(btn.getAttribute("data-cp-pick"));
    else if (btn.hasAttribute("data-cp-add")) {
      cp.view = "pick"; cp.action = "add"; cp.swap = null; cp.query = ""; cpDraw(true);
    } else if (btn.hasAttribute("data-cp-swap")) {
      cp.view = "pick"; cp.action = "swap"; cp.swap = btn.getAttribute("data-cp-swap"); cp.query = ""; cpDraw(true);
    } else if (btn.hasAttribute("data-cp-remove")) cpRemove(btn.getAttribute("data-cp-remove"));
    else if (btn.hasAttribute("data-cp-back")) {
      cp.view = "cell"; cp.action = "add"; cp.swap = null; cp.query = ""; cpDraw(true);
    } else if (btn.hasAttribute("data-cp-cancel")) {
      const c = cp.confirm;
      cp.confirm = null;
      cp.query = "";
      cp.view = c ? c.returnView : "cell";
      if (c && c.ctx) { cp.action = c.ctx.action; cp.swap = c.ctx.swap; }
      cpDraw(true);
    } else if (btn.hasAttribute("data-cp-confirm") && cp.confirm) {
      const c = cp.confirm;
      // Recalculate warnings in case credentials or availability changed while open.
      if (c.ctx.action !== "remove") {
        const incoming = (c.changes.find((x) => x.room === c.ctx.room && x.day === c.ctx.day && x.idx === c.ctx.idx) || {});
        const added = incoming.after ? incoming.after.staff.find((n) => !cpHas(incoming.before, n)) : null;
        const person = added && cpRoster().find((p) => p.key === cpKey(added));
        const fresh = person ? cpEvaluate(c.ctx, person) : null;
        const freshChanges = fresh && fresh.next ? cpDiff(cpSched(), fresh.next) : [];
        if (!fresh || !cpSame(freshChanges, c.changes) || !cpSame(fresh.warnings, c.warnings)) {
          if (fresh && !fresh.disabled) { cp.view = "pick"; cpSelect(person.key); }
          else { toast("This block has changed. Please choose again."); cpClose(false); }
          return;
        }
      }
      cpCommit(c.ctx, c.changes, c.message);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (cp && e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      cpClose(true);
    }
  }, true);
  window.addEventListener("resize", cpPosition);
  window.addEventListener("scroll", (e) => {
    if (!cp) return;
    const el = document.getElementById("cp-popover");
    if (el && e.target instanceof Node && el.contains(e.target)) return;
    cpPosition();
  }, true);

  function cpAfterRender() {
    if (!cp) return;
    if (!cpAdmin() || state.adminTab !== "staff" || !cpAnchor()) { cpClose(false); return; }
    const signature = JSON.stringify([cpSched(), state.staffCredentials, state.staffTimecards, cpExtra]);
    if (cp.signature !== signature) {
      const sig = signature;
      cpDraw(false);
      if (cp) cp.signature = sig;
    } else {
      document.querySelectorAll("[data-cp-open]").forEach((b) => {
        const on = b.getAttribute("data-cp-open") === cp.anchor;
        b.setAttribute("aria-expanded", on ? "true" : "false");
        b.classList.toggle("cp-active", on);
      });
      cpPosition();
    }
  }

  // --- 5. Emergency Broadcast & Parent Acknowledgement Tracking ---
  const EMERGENCY_TEMPLATES = {
    closure: {
      label: "Center Closure",
      title: "Little Roots Academy — Center Closure Notice",
      message: "Due to local conditions in White House / Robertson County, Little Roots Academy will be closed tomorrow. All families will receive an update by 6:00 PM with reopening details. Please tap Acknowledge below."
    },
    weather: {
      label: "Weather Early Pickup",
      title: "Weather Advisory — Early Pickup Requested",
      message: "Severe weather is approaching Robertson County. All children are safe indoors with their classroom teachers. Please arrange pickup by 2:30 PM if possible and tap Acknowledge so we can prepare your child."
    },
    lockdown: {
      label: "Lockdown / Shelter-in-Place",
      title: "Safety Notice — Shelter-in-Place Active",
      message: "Little Roots is in a precautionary shelter-in-place per local guidance. All doors are locked and every child is accounted for with staff. Please do not come to the entrance until we send the All-Clear. Tap Acknowledge below."
    }
  };
  function loadEmergencyAlerts() {
    try {
      const raw = localStorage.getItem(EMERGENCIES_KEY);
      if (raw) { const p = JSON.parse(raw); if (Array.isArray(p)) return p; }
    } catch (_) {}
    return [];
  }
  function saveEmergencyAlerts(list) {
    state.emergencyAlerts = list;
    try { localStorage.setItem(EMERGENCIES_KEY, JSON.stringify(list)); } catch (_) {}
  }
  function createEmergencyBroadcast(typeKey, title, message) {
    const famMap = {};
    enrolledStudents().forEach((s) => {
      const fk = familyKeyForStudent(s);
      if (!famMap[fk]) {
        const last = String(s.name || "Family").split(" ").pop();
        famMap[fk] = {
          familyKey: fk,
          familyName: s.parentName ? (s.parentName + " (" + last + " Family)") : (last + " Family"),
          childNames: [s.name.split(" ")[0]],
          acked: false,
          ackedAt: ""
        };
      } else {
        famMap[fk].childNames.push(s.name.split(" ")[0]);
      }
    });
    const alertObj = {
      id: "em-" + Date.now(),
      type: typeKey,
      label: (EMERGENCY_TEMPLATES[typeKey] && EMERGENCY_TEMPLATES[typeKey].label) || "Emergency Alert",
      title: title.trim() || "Emergency Notice",
      message: message.trim(),
      sentAt: formatStamp(new Date()),
      sentBy: state.currentUser ? state.currentUser.name : "Teri Huff, RN",
      active: true,
      acknowledgements: Object.values(famMap)
    };
    if (liveOpsActive() && liveOpsHydrated) {
      alertObj.acknowledgements = buildLiveFamilies();
      const families = opsClone(alertObj.acknowledgements);
      const localId = alertObj.id;
      queueOpsWrite("emergency alert", async () => {
        const row = await window.LR_STORE.createEmergencyAlert(alertObj, families);
        if (row && row.id) opsIdMap[localId] = row.id;
      });
    }
    const next = [alertObj].concat(loadEmergencyAlerts());
    saveEmergencyAlerts(next);
    return alertObj;
  }
  function acknowledgeEmergencyAlert(alertId, familyKey) {
    if (liveOpsActive() && liveOpsHydrated) {
      const dbAlert = resolveOpsId(alertId);
      const stamp = nowTimeLabel();
      // RLS limits a parent to their own family's acknowledgement row.
      queueOpsWrite("acknowledgement", () => window.LR_STORE.acknowledgeEmergency(dbAlert, state.role === "parent" ? null : familyKey, stamp));
    }
    const list = loadEmergencyAlerts().map((a) => {
      if (a.id !== alertId) return a;
      const copy = Object.assign({}, a);
      copy.acknowledgements = (a.acknowledgements || []).map((f) => {
        if (f.familyKey !== familyKey) return f;
        return Object.assign({}, f, { acked: true, ackedAt: nowTimeLabel() });
      });
      return copy;
    });
    saveEmergencyAlerts(list);
  }
  function clearActiveEmergency(alertId) {
    if (liveOpsActive() && liveOpsHydrated) {
      const dbAlert = resolveOpsId(alertId);
      queueOpsWrite("all-clear", () => window.LR_STORE.closeEmergencyAlert(dbAlert));
    }
    const list = loadEmergencyAlerts().map((a) => a.id === alertId ? Object.assign({}, a, { active: false }) : a);
    saveEmergencyAlerts(list);
  }

  // Initialize all 5 modular stores onto state
  state.drills = loadDrills();
  state.staffCredentials = loadStaffCredentials();
  state.centerLicense = loadCenterLicense();
  state.mealCounts = loadMealCounts();
  state.subsidyProfiles = loadSubsidyProfiles();
  state.messageThreads = loadMessageThreads();
  state.staffTimecards = loadStaffTimecards();
  state.weeklySchedule = loadWeeklySchedule();
  state.emergencyAlerts = loadEmergencyAlerts();

  function buildFullLicensingAuditCsv() {
    const stamp = formatStamp(new Date());
    const lines = [];
    const pushRow = (arr) => lines.push(arr.map((v) => '"' + String(v == null ? "" : v).replace(/"/g, '""') + '"').join(","));

    pushRow(["=== LITTLE ROOTS ACADEMY · TN DHS LICENSING AUDIT PACKET ===", "Generated: " + stamp, "Campus: White House, TN"]);
    pushRow([]);
    pushRow(["SECTION 1: LIVE CLASSROOM RATIOS"]);
    pushRow(["Classroom", "Name", "Age Band", "Present", "Staff", "TN Max Cap", "Headroom", "Compliance Status"]);
    state.classrooms.forEach((c) => {
      const cap = (c.tnRatioMax || c.maxRatio || 10) * c.staffCount;
      pushRow([c.id, c.name, c.ageLabel || c.ageBand || "", c.presentCount, c.staffCount, cap, cap - c.presentCount, c.presentCount <= cap ? "Compliant" : "Action Needed"]);
    });

    pushRow([]);
    pushRow(["SECTION 2: DAILY SIGN-IN / SIGN-OUT & AUTHORIZED PICKUP LOG"]);
    pushRow(["Student", "Room", "Attendance Status", "Check-In", "Check-Out", "PIN Verification", "Authorized Pickups", "Custody Alert"]);
    enrolledStudents().forEach((s) => {
      const comp = ensureChildCompliance(s);
      const status = s.checkedIn && !s.checkedOut ? "Checked In" : s.checkedOut ? "Checked Out" : "Not Arrived";
      const pkList = (comp.authorizedPickups || []).map((p) => p.name + " (" + p.relation + ")").join("; ");
      pushRow([s.name, s.classroomId, status, s.checkInTime || "-", s.checkOutTime || "-", s.checkedOut ? "PIN keypad check-out" : "-", pkList, comp.custodyAlert.active ? "ACTIVE: " + comp.custodyAlert.note : "None"]);
    });

    pushRow([]);
    pushRow(["SECTION 3: ALLERGY, MEDICAL & IMMUNIZATION COMPLIANCE ROSTER"]);
    pushRow(["Student", "Room", "Allergy / Medical Note", "Immunization Status", "Next Due Date", "Vaccine / Note"]);
    enrolledStudents().forEach((s) => {
      const comp = ensureChildCompliance(s);
      pushRow([s.name, s.classroomId, s.allergy || "None", comp.immunization.status, comp.immunization.nextDue, comp.immunization.vaccine]);
    });

    pushRow([]);
    pushRow(["SECTION 4: RN INCIDENT & MEDICATION LOGS"]);
    pushRow(["Type", "Student", "Room", "Details", "Logged By", "Timestamp", "Parent Sign-Off"]);
    (state.compliance.rnLogs || []).forEach((r) => {
      const det = r.kind === "med"
        ? (r.medName + " · " + r.dosage + " at " + r.timeAdmin)
        : (r.incidentType + " (" + r.bodyArea + ") · Care: " + (r.careGiven || []).join(", "));
      pushRow([r.kind === "med" ? "Medication" : "Boo-Boo / Incident", r.childName, r.classroomId, det, r.loggedBy, r.loggedAt, r.signed ? "Signed by " + r.signedBy + " (" + r.signedAt + ")" : "Awaiting Parent Signature"]);
    });

    pushRow([]);
    pushRow(["SECTION 5: CENTER LICENSE RENEWAL STATUS"]);
    pushRow(["License #", "Agency", "Capacity", "Issued", "Expiration", "Renewal Status", "Fire Marshal", "Health Inspection"]);
    const lic = state.centerLicense || loadCenterLicense();
    pushRow([lic.licenseNumber, lic.agency, lic.capacity, lic.issuedDate, lic.expirationDate, lic.renewalStatus, lic.fireMarshalInspection, lic.healthInspection]);

    pushRow([]);
    pushRow(["SECTION 6: FIRE & TORNADO DRILL LOG"]);
    pushRow(["Type", "Date", "Time", "Evacuation Duration", "Staff Present", "Children Present", "Notes"]);
    (state.drills || []).forEach((d) => {
      pushRow([d.type, d.date, d.time, d.durationLabel, d.staffCount, d.childrenCount, d.notes || ""]);
    });

    pushRow([]);
    pushRow(["SECTION 7: STAFF CREDENTIALS & ANNUAL TRAINING"]);
    pushRow(["Staff Member", "Role", "Background Check Exp", "BG Status", "CPR/First Aid Exp", "CPR Status", "Annual Training Hours"]);
    (state.staffCredentials || []).forEach((c) => {
      pushRow([c.name, c.role, c.bgCheckExp, credentialStatus(c.bgCheckExp).label, c.cprExp, credentialStatus(c.cprExp).label, c.trainingHours + " / " + c.trainingGoal + " hrs"]);
    });

    pushRow([]);
    pushRow(["SECTION 8: CACFP MEAL COUNTS"]);
    const mc = state.mealCounts || loadMealCounts();
    pushRow(["Period", "Breakfast", "AM Snack", "Lunch", "PM Snack", "Total Meals"]);
    const tSum = mc.today.breakfast + mc.today.amSnack + mc.today.lunch + mc.today.pmSnack;
    const mSum = mc.monthToDate.breakfast + mc.monthToDate.amSnack + mc.monthToDate.lunch + mc.monthToDate.pmSnack;
    pushRow(["Today (" + mc.date + ")", mc.today.breakfast, mc.today.amSnack, mc.today.lunch, mc.today.pmSnack, tSum]);
    pushRow([mc.monthLabel + " MTD", mc.monthToDate.breakfast, mc.monthToDate.amSnack, mc.monthToDate.lunch, mc.monthToDate.pmSnack, mSum]);

    return lines.join("\n");
  }

  function openRnModal(defaultChildId, defaultTab) {
    const kids = enrolledStudents();
    const fallbackId = defaultChildId || (state.role === "teacher" ? (kids.find((s) => s.classroomId === state.teacherRoomId) || kids[0] || {}).id : (kids[0] || {}).id) || "s-maya";
    state.modal = {
      type: "rn-incident",
      tab: defaultTab || "booboo",
      childId: fallbackId,
      bodyArea: "Knee",
      incidentType: "Bump/Scrape",
      careGiven: ["Ice Pack", "Soap & Bandage"],
      note: "",
      medName: "Children's Tylenol",
      dosage: "5 mL",
      timeAdmin: nowTimeLabel(),
      staffInitials: state.role === "teacher" ? "CV" : "TH",
      error: ""
    };
    render();
  }

  function submitRnModal(m) {
    const st = getStudent(m.childId);
    if (!st) return;
    const stamp = "Today · " + nowTimeLabel();
    const entry = m.tab === "med"
      ? {
          id: "rn-" + Date.now(),
          kind: "med",
          childId: st.id,
          childName: st.name,
          classroomId: st.classroomId,
          medName: String(m.medName || "").trim() || "Children's Tylenol",
          dosage: String(m.dosage || "").trim() || "5 mL",
          timeAdmin: String(m.timeAdmin || "").trim() || nowTimeLabel(),
          staffInitials: String(m.staffInitials || "").trim() || "RN",
          loggedBy: authorName(),
          loggedAt: stamp,
          signed: false,
          signedBy: null,
          signedAt: null
        }
      : {
          id: "rn-" + Date.now(),
          kind: "booboo",
          childId: st.id,
          childName: st.name,
          classroomId: st.classroomId,
          bodyArea: m.bodyArea || "Knee",
          incidentType: m.incidentType || "Bump/Scrape",
          careGiven: Array.isArray(m.careGiven) && m.careGiven.length ? m.careGiven.slice() : ["Rest & Comfort"],
          note: String(m.note || "").trim(),
          loggedBy: authorName(),
          loggedAt: stamp,
          signed: false,
          signedBy: null,
          signedAt: null
        };

    state.compliance.rnLogs.unshift(entry);
    saveComplianceStore();

    if (!Array.isArray(st.careTimeline)) st.careTimeline = [];
    st.careTimeline.unshift({
      time: nowTimeLabel(),
      type: entry.kind === "med" ? "RN Medication Log" : "RN Boo-Boo Report",
      note: entry.kind === "med"
        ? entry.medName + " (" + entry.dosage + ") administered by " + entry.staffInitials + " — Sent to Parent"
        : entry.incidentType + " · " + entry.bodyArea + " · Care: " + entry.careGiven.join(", ") + " — Awaiting Parent Sign-Off"
    });
    state.activityPulse.unshift({
      time: nowTimeLabel(),
      room: st.classroomId,
      text: (entry.kind === "med" ? "RN Med Log" : "RN Incident Report") + " sent to " + st.name + "'s parent for sign-off"
    });

    state.modal = null;
    toast((entry.kind === "med" ? "Medication logged" : "RN Boo-Boo report sent") + " for " + st.name + " · Live in Parent Portal");
    render();
  }

  function signRnReport(reportId) {
    const rep = (state.compliance.rnLogs || []).find((r) => r.id === reportId);
    if (!rep || rep.signed) return;
    const signer = (state.currentUser && state.currentUser.name) || "Parent Guardian";
    const stamp = "Today · " + nowTimeLabel();
    rep.signed = true;
    rep.signedBy = signer;
    rep.signedAt = stamp;
    rememberSignedRn(rep);
    saveComplianceStore();
    state.activityPulse.unshift({
      time: nowTimeLabel(),
      room: rep.classroomId,
      text: signer + " digitally signed RN report for " + rep.childName
    });
    toast("Signed & acknowledged by " + signer + " (" + stamp + ")");
    render();
  }

  function renderRnWellnessPanel(filterRoomId) {
    const logs = (state.compliance.rnLogs || []).filter((r) => !filterRoomId || r.classroomId === filterRoomId);
    const unsignedCount = logs.filter((r) => !r.signed).length;
    return `
      <section class="panel" style="margin-top:16px">
        <div class="panel-head">
          <div>
            <div class="kicker">RN-Designed Wellness &amp; Legal Protection</div>
            <div class="panel-title">RN Incident / Boo-Boo &amp; Medication Log (${logs.length})</div>
            <div class="panel-sub">${unsignedCount > 0 ? unsignedCount + " awaiting parent digital signature" : "All reports signed &amp; archived"}</div>
          </div>
          <button type="button" class="btn-rn-quick" data-open-rn-modal="${filterRoomId || ''}">+ Log Incident / Med</button>
        </div>
        ${logs.length ? `
          <div style="display:flex;flex-direction:column;gap:9px">
            ${logs.slice(0, 6).map((r) => `
              <div class="switch-row" style="align-items:flex-start;gap:12px;padding:12px 14px">
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px">
                    <span class="badge ${r.kind === 'med' ? 'badge-info' : 'badge-coral'}">${r.kind === 'med' ? '💊 Medication' : '🩹 Boo-Boo / Incident'}</span>
                    <strong style="font-size:13.5px;color:var(--text)">${esc(r.childName)} (${esc(r.classroomId)})</strong>
                    <span class="mono" style="font-size:11px;color:var(--text-muted)">${esc(r.loggedAt)}</span>
                  </div>
                  <div style="font-size:12.5px;color:var(--text-secondary)">
                    ${r.kind === 'med'
                      ? esc(r.medName) + ' · Dosage: <strong>' + esc(r.dosage) + '</strong> · Administered at ' + esc(r.timeAdmin) + ' (' + esc(r.staffInitials) + ')'
                      : '<strong>' + esc(r.incidentType) + '</strong> · Body Area: <strong>' + esc(r.bodyArea) + '</strong> · RN Care: ' + esc((r.careGiven || []).join(', ')) + (r.note ? ' · “' + esc(r.note) + '”' : '')}
                  </div>
                </div>
                <div style="flex-shrink:0;text-align:right">
                  ${r.signed
                    ? '<span class="badge badge-sprout">✓ Signed · ' + esc(r.signedBy) + '</span><div class="mono" style="font-size:10.5px;color:var(--text-muted);margin-top:3px">' + esc(r.signedAt) + '</div>'
                    : '<span class="badge badge-coral">Awaiting Parent Signature</span>'}
                </div>
              </div>
            `).join("")}
          </div>
        ` : '<div style="font-size:13px;color:var(--text-muted)">No incidents or medications logged today. Tap <strong>+ Log Incident / Med</strong> to record a 30-second RN report.</div>'}
      </section>
    `;
  }

  function renderParentRnBanner(child) {
    const childLogs = (state.compliance.rnLogs || []).filter((r) => r.childId === child.id);
    const recent = (state.recentlySignedRn || []).filter((r) => r.childId === child.id).map((r) => {
      const current = childLogs.find((x) => x.id === r.id);
      return current && current.signed ? current : r;
    });
    if (!childLogs.length && !recent.length) return "";
    const pending = childLogs.filter((r) => !r.signed && !recent.some((x) => x.id === r.id));
    const itemsToShow = recent.length ? recent.concat(pending) : (pending.length ? pending : childLogs.slice(0, 1));
    return itemsToShow.map((r) => `
      <section class="rn-action-card ${r.signed ? 'is-signed' : ''}" style="margin-top:14px" data-rn-card="${r.id}">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:14px;flex-wrap:wrap">
          <div style="flex:1;min-width:220px">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:5px">
              <span class="badge ${r.signed ? 'badge-sprout' : 'badge-coral'}">${r.signed ? '✓ Signed &amp; Acknowledged' : 'Action Needed · Parent Sign-Off'}</span>
              <span class="mono" style="font-size:11px;color:var(--text-muted)">${esc(r.loggedAt)} · Logged by ${esc(r.loggedBy)}</span>
            </div>
            <div style="font-weight:800;font-size:15.5px;color:var(--text);margin-bottom:4px">
              RN Wellness / ${r.kind === 'med' ? 'Medication Administration Log' : 'Incident &amp; Boo-Boo Report'} — ${esc(r.childName)}
            </div>
            <div style="font-size:13px;color:var(--text-secondary);line-height:1.5">
              ${r.kind === 'med'
                ? 'Medication: <strong>' + esc(r.medName) + '</strong> · Dosage: <strong>' + esc(r.dosage) + '</strong> · Given at ' + esc(r.timeAdmin) + ' (Staff: ' + esc(r.staffInitials) + ')'
                : 'Type: <strong>' + esc(r.incidentType) + '</strong> · Body Area: <strong>' + esc(r.bodyArea) + '</strong> · RN Care Given: <strong>' + esc((r.careGiven || []).join(', ')) + '</strong>' + (r.note ? '<br/>Note: “' + esc(r.note) + '”' : '')}
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
            ${r.signed
              ? '<div class="rn-signature-confirmation" role="status">✓ Signed by ' + esc(r.signedBy) + ' · ' + esc(r.signedAt || '') + '</div>'
              : '<button type="button" class="btn-sprout" data-sign-rn="' + r.id + '" style="min-height:46px;padding:10px 18px">✓ Acknowledge &amp; Sign</button>'}
          </div>
        </div>
      </section>
    `).join("");
  }


  // ==========================================================================
  // Frost9 Feature Renderers: Compliance · Subsidy · Messaging · Staff · Emergency
  // ==========================================================================

  function renderEmergencyBannerForParent(child) {
    const active = (state.emergencyAlerts || []).find((a) => a.active);
    if (!active) return "";
    const fk = familyKeyForStudent(child);
    const entry = (active.acknowledgements || []).find((f) => f.familyKey === fk);
    const acked = !!(entry && entry.acked);
    return `
      <section class="emergency-live-banner ${acked ? 'acked' : ''}" id="parent-emergency-banner" role="alert">
        <div style="flex:1;min-width:240px">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
            <span class="badge ${acked ? 'badge-sprout' : 'badge-coral'}">${acked ? '✓ Alert Acknowledged' : '⚠ Urgent Academy Alert · ' + esc(active.label)}</span>
            <span class="mono" style="font-size:11px;color:var(--text-muted)">Sent ${esc(active.sentAt)}</span>
          </div>
          <div style="font-size:15px;font-weight:700;color:var(--text)">${esc(active.title)}</div>
          <div style="font-size:13px;color:var(--text-secondary);margin-top:3px;line-height:1.45">${esc(active.message)}</div>
        </div>
        <div>
          ${acked
            ? '<span class="badge badge-sprout" style="padding:8px 14px;font-size:12.5px">Confirmed at ' + esc(entry.ackedAt || 'Now') + ' ✓</span>'
            : '<button type="button" class="btn-coral" data-ack-emergency="' + esc(active.id) + '" style="min-height:46px">Acknowledge Alert ✓</button>'}
        </div>
      </section>
    `;
  }

  function renderDirectorComplianceHub(executiveStrip) {
    const drills = state.drills || loadDrills();
    const drillStat = getDrillOverdueStatus();
    const creds = state.staffCredentials || loadStaffCredentials();
    const lic = state.centerLicense || loadCenterLicense();
    const mc = state.mealCounts || loadMealCounts();
    const licDays = daysBetweenIso(todayIsoDate(), lic.expirationDate);
    const licBadge = licDays < 0 ? "badge-coral" : licDays <= 90 ? "badge-warn" : "badge-sprout";
    const expiredCreds = creds.filter((c) => credentialStatus(c.bgCheckExp).level === "expired" || credentialStatus(c.cprExp).level === "expired").length;
    const dueCreds = creds.filter((c) => credentialStatus(c.bgCheckExp).level === "due" || credentialStatus(c.cprExp).level === "due").length;
    const todayMealSum = mc.today.breakfast + mc.today.amSnack + mc.today.lunch + mc.today.pmSnack;
    const mtdMealSum = mc.monthToDate.breakfast + mc.monthToDate.amSnack + mc.monthToDate.lunch + mc.monthToDate.pmSnack;
    const activeEm = (state.emergencyAlerts || []).find((a) => a.active);
    const sub = state.opsSubTab || "compliance";

    return executiveStrip + `
      <section class="license-hero-strip">
        <div>
          <div class="kicker">Center License Renewal · ${esc(lic.agency)}</div>
          <div style="font-size:18px;font-weight:700;font-family:var(--font-serif);color:var(--text);margin-top:2px">License #${esc(lic.licenseNumber)} · Capacity ${lic.capacity} Children</div>
          <div style="font-size:12.5px;color:var(--text-secondary);margin-top:3px">
            Expires <strong class="mono">${esc(lic.expirationDate)}</strong> · Fire Marshal: ${esc(lic.fireMarshalInspection)} · Health: ${esc(lic.healthInspection)}
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="badge ${licBadge}" style="padding:6px 12px">${licDays >= 0 ? licDays + ' days until renewal' : 'Expired'}</span>
          <span class="badge badge-neutral">${esc(lic.renewalStatus)}</span>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-edit-license" style="min-height:40px">Update License</button>
          <button type="button" class="btn-audit-quick" data-open-licensing-audit style="min-height:40px">1-Click Audit Export</button>
        </div>
      </section>

      <div class="subtab-bar" role="tablist" aria-label="Director Compliance Sections">
        <button type="button" class="subtab-btn ${sub==='compliance'?'active':''}" data-ops-sub="compliance">Overview &amp; Emergencies</button>
        <button type="button" class="subtab-btn ${sub==='drills'?'active':''}" data-ops-sub="drills">
          Fire &amp; Tornado Drills
          ${drillStat.anyOverdue ? '<span class="subtab-pill-count alert">Overdue</span>' : '<span class="subtab-pill-count">Current</span>'}
        </button>
        <button type="button" class="subtab-btn ${sub==='credentials'?'active':''}" data-ops-sub="credentials">
          Staff Credentials
          ${(expiredCreds + dueCreds) > 0 ? '<span class="subtab-pill-count alert">' + (expiredCreds + dueCreds) + ' Flagged</span>' : '<span class="subtab-pill-count">All OK</span>'}
        </button>
        <button type="button" class="subtab-btn ${sub==='meals'?'active':''}" data-ops-sub="meals">
          CACFP Meal Counts
          <span class="subtab-pill-count">${todayMealSum} today</span>
        </button>
        <button type="button" class="subtab-btn ${sub==='wellness'?'active':''}" data-ops-sub="wellness">RN Wellness Logs</button>
      </div>

      ${sub === "compliance" ? `
        <div class="grid-4" style="margin-bottom:16px">
          <div class="kpi-tile">
            <div class="kpi-top"><span class="kpi-label">Monthly Drills</span><span class="badge ${drillStat.anyOverdue ? 'badge-coral' : 'badge-sprout'}">${drillStat.anyOverdue ? 'Action Needed' : 'On Track'}</span></div>
            <div class="kpi-val">${drills.length} <span style="font-size:13px;color:var(--text-muted)">logged</span></div>
            <div class="kpi-foot"><span>${drillStat.tornadoOverdue ? 'Tornado drill overdue (' + drillStat.tornadoDays + 'd)' : 'Fire & Tornado current'}</span></div>
          </div>
          <div class="kpi-tile">
            <div class="kpi-top"><span class="kpi-label">Staff Credentials</span><span class="badge ${expiredCreds ? 'badge-coral' : dueCreds ? 'badge-warn' : 'badge-sprout'}">${expiredCreds} Expired · ${dueCreds} Due</span></div>
            <div class="kpi-val">${creds.length} <span style="font-size:13px;color:var(--text-muted)">staff</span></div>
            <div class="kpi-foot"><span>BG Check · CPR/First Aid · Annual Hrs</span></div>
          </div>
          <div class="kpi-tile">
            <div class="kpi-top"><span class="kpi-label">CACFP Meals Today</span><span class="badge badge-sprout">Claim Ready</span></div>
            <div class="kpi-val">${todayMealSum}</div>
            <div class="kpi-foot"><span>${mtdMealSum.toLocaleString()} meals MTD (${esc(mc.monthLabel)})</span></div>
          </div>
          <div class="kpi-tile">
            <div class="kpi-top"><span class="kpi-label">Emergency Readiness</span><span class="badge ${activeEm ? 'badge-coral' : 'badge-sprout'}">${activeEm ? 'Alert Active' : 'Standby'}</span></div>
            <div class="kpi-val">5 <span style="font-size:13px;color:var(--text-muted)">rosters</span></div>
            <div class="kpi-foot"><span>Offline US Letter rosters ready</span></div>
          </div>
        </div>

        <div class="grid-12">
          <section class="panel span-6">
            <div class="panel-head">
              <div>
                <div class="kicker">Director Safety &amp; Continuity</div>
                <div class="panel-title">Emergency Alerts &amp; Offline Rosters</div>
                <div class="panel-sub">One-tap parent notification with acknowledgement tracking + printable binders</div>
              </div>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px">
              <button type="button" class="btn-coral" data-open-emergency-modal="weather" style="min-height:46px;flex:1">⚠ Notify All Parents</button>
              <button type="button" class="btn btn-secondary" data-open-emergency-roster="C4" style="min-height:46px;flex:1">🖨 Printable Emergency Roster</button>
            </div>
            ${activeEm ? `
              <div class="overdue-banner">
                <div>
                  <div style="font-weight:700;font-size:13px">Active Alert: ${esc(activeEm.title)}</div>
                  <div style="font-size:12px;color:var(--text-secondary)">
                    ${(activeEm.acknowledgements || []).filter((f) => f.acked).length} of ${(activeEm.acknowledgements || []).length} families acknowledged · Sent ${esc(activeEm.sentAt)}
                  </div>
                </div>
                <button type="button" class="btn btn-secondary btn-xs" data-open-emergency-modal="status" style="min-height:38px">View Tracker</button>
              </div>
            ` : `
              <div style="font-size:12.5px;color:var(--text-secondary);padding:10px 12px;border-radius:12px;background:var(--bg-subtle)">
                No active emergency alerts. Templates ready for <strong>Center Closure</strong>, <strong>Weather Early Pickup</strong>, and <strong>Lockdown / Shelter-in-Place</strong>.
              </div>
            `}
          </section>

          <section class="panel span-6">
            <div class="panel-head">
              <div>
                <div class="kicker">Unannounced Inspection Packet</div>
                <div class="panel-title">Everything Feeds 1-Click Audit Export</div>
                <div class="panel-sub">Live ratios, attendance, allergies, immunizations, RN logs, drills, credentials, license &amp; CACFP meals</div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px">
              <div class="switch-row"><span>Center License &amp; Inspections</span><span class="badge ${licBadge}">${esc(lic.licenseNumber)}</span></div>
              <div class="switch-row"><span>Monthly Fire &amp; Tornado Drills</span><span class="badge ${drillStat.anyOverdue ? 'badge-coral' : 'badge-sprout'}">${drillStat.anyOverdue ? '1 Overdue' : 'Compliant'}</span></div>
              <div class="switch-row"><span>Staff BG Check, CPR &amp; Training</span><span class="badge ${expiredCreds ? 'badge-coral' : 'badge-warn'}">${expiredCreds} Expired · ${dueCreds} Due</span></div>
              <div class="switch-row"><span>CACFP Meal Counts (${esc(mc.monthLabel)})</span><span class="badge badge-sprout">${mtdMealSum.toLocaleString()} MTD</span></div>
            </div>
            <button type="button" class="btn-sprout" data-open-licensing-audit style="width:100%;min-height:46px">Open TN DHS Licensing Audit Export →</button>
          </section>
        </div>
      ` : ""}

      ${sub === "compliance" ? renderDirectorCustody() : ""}

      ${sub === "drills" ? `
        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="kicker">TN DHS Safety Compliance</div>
              <div class="panel-title">Fire &amp; Tornado Drill Log</div>
              <div class="panel-sub">Monthly drills automatically feed your Licensing Audit Export</div>
            </div>
          </div>

          <div class="overdue-banner ${drillStat.anyOverdue ? '' : 'ok'}">
            <div>
              <div style="font-weight:700;font-size:13.5px">
                ${drillStat.anyOverdue
                  ? '⚠ Monthly Drill Overdue: ' + [drillStat.fireOverdue ? 'Fire (' + drillStat.fireDays + 'd ago)' : '', drillStat.tornadoOverdue ? 'Tornado (' + drillStat.tornadoDays + 'd ago)' : ''].filter(Boolean).join(' · ')
                  : '✓ Monthly Fire & Tornado Drills Current'}
              </div>
              <div style="font-size:12px;color:var(--text-secondary)">
                Last Fire: ${drillStat.lastFire ? esc(drillStat.lastFire.date + ' (' + drillStat.lastFire.durationLabel + ')') : 'None'} · Last Tornado: ${drillStat.lastTornado ? esc(drillStat.lastTornado.date + ' (' + drillStat.lastTornado.durationLabel + ')') : 'None'}
              </div>
            </div>
            <span class="badge ${drillStat.anyOverdue ? 'badge-coral' : 'badge-sprout'}">${drillStat.anyOverdue ? 'Overdue > 30 Days' : 'Compliant'}</span>
          </div>

          <form id="form-log-drill" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:10px;padding:14px;border-radius:14px;background:var(--bg-subtle);border:1px solid var(--border);margin-bottom:16px">
            <div>
              <label style="font-size:11px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px">Drill Type</label>
              <select id="drill-type" class="select" style="width:100%;min-height:42px">
                <option value="Tornado" ${drillStat.tornadoOverdue ? 'selected' : ''}>Tornado</option>
                <option value="Fire">Fire</option>
              </select>
            </div>
            <div>
              <label style="font-size:11px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px">Date</label>
              <input id="drill-date" type="date" class="input" value="${todayIsoDate()}" style="width:100%;min-height:42px" required />
            </div>
            <div>
              <label style="font-size:11px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px">Time</label>
              <input id="drill-time" type="text" class="input" value="${nowTimeLabel()}" style="width:100%;min-height:42px" required />
            </div>
            <div>
              <label style="font-size:11px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px">Evac Duration</label>
              <input id="drill-duration" type="text" class="input" value="1m 52s" placeholder="e.g. 1m 52s" style="width:100%;min-height:42px" required />
            </div>
            <div>
              <label style="font-size:11px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px">Staff / Children</label>
              <div style="display:flex;gap:6px">
                <input id="drill-staff" type="number" class="input" value="9" min="1" style="width:50%;min-height:42px" aria-label="Staff count" />
                <input id="drill-kids" type="number" class="input" value="49" min="0" style="width:50%;min-height:42px" aria-label="Children count" />
              </div>
            </div>
            <div style="display:flex;align-items:flex-end">
              <button type="submit" class="btn-sprout" style="width:100%;min-height:42px">+ Log Drill</button>
            </div>
          </form>

          <div class="billing-table-wrap">
            <table class="billing-table">
              <thead><tr><th>Type</th><th>Date &amp; Time</th><th>Evacuation Duration</th><th>Staff / Children</th><th>Notes</th></tr></thead>
              <tbody>
                ${drills.map((d) => `
                  <tr>
                    <td><span class="badge ${d.type==='Fire'?'badge-coral':'badge-sprout'}">${esc(d.type)} Drill</span></td>
                    <td class="mono">${esc(d.date)} · ${esc(d.time)}</td>
                    <td><strong class="mono">${esc(d.durationLabel)}</strong></td>
                    <td class="mono">${d.staffCount} staff · ${d.childrenCount} kids</td>
                    <td style="color:var(--text-secondary)">${esc(d.notes || 'Completed cleanly.')}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
      ` : ""}

      ${sub === "credentials" ? `
        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="kicker">Personnel File Readiness</div>
              <div class="panel-title">Staff Credentials &amp; Annual Training Tracker</div>
              <div class="panel-sub">Color-coded expiration tracking for Background Checks, CPR/First Aid &amp; Annual Hours</div>
            </div>
          </div>

          <div class="billing-table-wrap">
            <table class="billing-table">
              <thead>
                <tr>
                  <th>Staff Member</th>
                  <th>Background Check</th>
                  <th>CPR / First Aid</th>
                  <th>Annual Training</th>
                  <th>Quick Renew</th>
                </tr>
              </thead>
              <tbody>
                ${creds.map((c) => {
                  const bg = credentialStatus(c.bgCheckExp);
                  const cpr = credentialStatus(c.cprExp);
                  const hrsOk = c.trainingHours >= c.trainingGoal;
                  return `
                    <tr>
                      <td>
                        <div style="font-weight:700">${esc(c.name)}</div>
                        <div style="font-size:11.5px;color:var(--text-muted)">${esc(c.role)}</div>
                      </td>
                      <td>
                        <div class="mono" style="font-size:12px">${esc(c.bgCheckExp)}</div>
                        <span class="badge ${bg.cls}" style="margin-top:3px">${esc(bg.label)}</span>
                      </td>
                      <td>
                        <div class="mono" style="font-size:12px">${esc(c.cprExp)}</div>
                        <span class="badge ${cpr.cls}" style="margin-top:3px">${esc(cpr.label)}</span>
                      </td>
                      <td>
                        <div class="mono" style="font-weight:700">${c.trainingHours} / ${c.trainingGoal} hrs</div>
                        <span class="badge ${hrsOk ? 'badge-sprout' : 'badge-warn'}" style="margin-top:3px">${hrsOk ? 'Met Goal' : (c.trainingGoal - c.trainingHours) + ' hrs left'}</span>
                      </td>
                      <td>
                        <div style="display:flex;gap:6px;flex-wrap:wrap">
                          <button type="button" class="btn btn-secondary btn-xs" data-renew-cpr="${esc(c.id)}" style="min-height:36px">Renew CPR</button>
                          <button type="button" class="btn btn-ghost btn-xs" data-add-training="${esc(c.id)}" style="min-height:36px">+2h Train</button>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        </section>
      ` : ""}

      ${sub === "meals" ? `
        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="kicker">Federal Child Care Food Program (CACFP)</div>
              <div class="panel-title">Daily &amp; Monthly Meal Count Tracker</div>
              <div class="panel-sub">Point-of-service meal counts for ${esc(mc.date)} · Feeds directly into Licensing &amp; CACFP Exports</div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-sync-meals-present" style="min-height:40px">Sync to Present Count</button>
          </div>

          <div class="meal-grid">
            ${[
              { key: "breakfast", label: "Breakfast", time: "7:45 – 8:30 AM" },
              { key: "amSnack",   label: "AM Snack",  time: "10:00 AM" },
              { key: "lunch",     label: "Lunch",     time: "11:45 AM – 12:30 PM" },
              { key: "pmSnack",   label: "PM Snack",  time: "3:00 PM" }
            ].map((m) => `
              <div class="meal-card">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <strong style="font-size:14px">${m.label}</strong>
                  <span class="mono" style="font-size:10.5px;color:var(--text-muted)">${m.time}</span>
                </div>
                <div style="font-size:28px;font-weight:700;font-family:var(--font-mono);color:var(--text)">${mc.today[m.key]}</div>
                <div class="meal-stepper">
                  <button type="button" class="meal-step-btn" data-meal-adj="${m.key}|-1" aria-label="Decrease ${m.label}">−</button>
                  <button type="button" class="meal-step-btn" data-meal-adj="${m.key}|1" aria-label="Increase ${m.label}">+</button>
                  <span class="mono" style="font-size:11px;color:var(--text-muted);margin-left:auto">MTD: ${mc.monthToDate[m.key]}</span>
                </div>
              </div>
            `).join("")}
          </div>

          <div class="switch-row" style="padding:14px 16px">
            <div>
              <strong>Total Meals Served Today: <span class="mono">${todayMealSum}</span></strong>
              <div style="font-size:12px;color:var(--text-secondary)">${esc(mc.monthLabel)} Month-to-Date Total: <strong class="mono">${mtdMealSum.toLocaleString()}</strong> reimbursable meals logged</div>
            </div>
            <button type="button" class="btn-sprout" data-open-licensing-audit style="min-height:42px">Export in Audit Packet</button>
          </div>
        </section>
      ` : ""}

      ${sub === "wellness" ? renderRnWellnessPanel(null) : ""}
    `;
  }

  function renderAdminStaffTab(executiveStrip) {
    const cards = state.staffTimecards || loadStaffTimecards();
    const sched = state.weeklySchedule || loadWeeklySchedule();
    const shortages = findScheduleShortages(sched);
    const activeDay = state.staffDay || "Wed";
    const dayMap = sched[activeDay] || {};
    const clockedInCount = cards.filter((c) => c.status === "in").length;

    return executiveStrip + `
      <section class="panel" style="margin-bottom:16px">
        <div class="panel-head">
          <div>
            <div class="kicker">Live Educator Timecards</div>
            <div class="panel-title">Staff Clock-In / Clock-Out (${clockedInCount} of ${cards.length} On Floor)</div>
            <div class="panel-sub">Real-time staff presence synced with classroom ratio forecasting</div>
          </div>
        </div>
        <div class="staff-clock-grid">
          ${cards.map((c) => `
            <div class="staff-clock-card ${c.status === 'in' ? 'is-in' : ''}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
                <div>
                  <div style="font-weight:700;font-size:14px">${esc(c.name)}</div>
                  <div style="font-size:11.5px;color:var(--text-muted)">${esc(c.role)} · ${esc(c.homeRoom)}</div>
                </div>
                <span class="badge ${c.status === 'in' ? 'badge-sprout' : 'badge-neutral'}">${c.status === 'in' ? 'Clocked In' : 'Clocked Out'}</span>
              </div>
              <div style="font-size:12px;color:var(--text-secondary)" class="mono">
                ${c.status === 'in' ? 'In since ' + esc(c.clockInTime || '7:30 AM') : 'Out at ' + esc(c.clockOutTime || '—')} · ${c.hoursToday}h today
              </div>
              <button type="button" class="btn ${c.status === 'in' ? 'btn-secondary' : 'btn-primary'} btn-sm" data-toggle-staff-clock="${esc(c.id)}" style="min-height:40px;width:100%">
                ${c.status === 'in' ? 'Clock Out' : 'Clock In Now'}
              </button>
            </div>
          `).join("")}
        </div>
      </section>

      <section class="panel">
        <div class="panel-head">
          <div>
            <div class="kicker">Proactive Pre-Day Ratio Planning</div>
            <div class="panel-title">Weekly Classroom Ratio Coverage Forecast</div>
            <div class="panel-sub">Flags hour blocks over TN DHS ratio capacity · Tap any block to change its staff</div>
          </div>
          <div class="segmented">
            ${SCHEDULE_DAYS.map((d) => `
              <button type="button" class="seg-btn ${activeDay === d ? 'active' : ''}" data-staff-day="${d}">${d}</button>
            `).join("")}
          </div>
        </div>

        ${shortages.length ? `
          <div class="overdue-banner" style="flex-direction:column;align-items:stretch;gap:10px">
            <div style="font-weight:700;font-size:13.5px;color:#A8381E">⚠ ${shortages.length} Upcoming Ratio Shortage${shortages.length > 1 ? 's' : ''} Forecasted This Week</div>
            ${shortages.map((w) => `
              <div class="cp-shortage">
                <div class="cp-shortage-text">
                  <strong>${esc(w.day)} · ${esc(w.slot)} · ${esc(w.roomId)}</strong> — ${w.expectedKids} expected kids vs. ${w.cap} cap (short by ${w.shortageBy}).
                  <span class="cp-suggested">Suggested cover: ${esc(w.suggestedCover)}</span>
                </div>
                <div class="cp-split" role="group" aria-label="Assign cover for ${esc(w.roomId)} on ${esc(w.day)}">
                  <button type="button" class="cp-primary" data-assign-cover="${w.day}|${w.roomId}|${w.slotIdx}|${esc(w.suggestedCover)}">Assign ${esc(w.suggestedCover)} ✓</button>
                  <button type="button" class="cp-secondary" data-cp-open="shortage|${w.day}|${w.roomId}|${w.slotIdx}" aria-haspopup="dialog" aria-expanded="false">Choose someone else <span aria-hidden="true">▾</span></button>
                </div>
              </div>
            `).join("")}
          </div>
        ` : `
          <div class="overdue-banner ok">
            <div><strong>✓ Full Week Ratio Coverage Cleared</strong> — Every classroom block Mon–Fri meets TN DHS staffing ratios.</div>
            <span class="badge badge-sprout">0 Shortages</span>
          </div>
        `}

        <div class="forecast-table-wrap">
          <table class="forecast-table">
            <thead>
              <tr>
                <th>Classroom (TN Max)</th>
                ${SCHEDULE_SLOTS.map((sl) => '<th>' + sl + '</th>').join("")}
              </tr>
            </thead>
            <tbody>
              ${state.classrooms.map((rm) => {
                const slots = dayMap[rm.id] || [];
                const maxPer = rm.tnRatioMax || 10;
                return `
                  <tr>
                    <td>
                      <strong>${rm.id} · ${esc(rm.ageLabel || '')}</strong>
                      <div style="font-size:10.5px;color:var(--text-muted)">1:${maxPer} max</div>
                    </td>
                    ${slots.map((cell, slotIdx) => {
                      const cap = cell.staff.length * maxPer;
                      const cls = cell.expectedKids > cap ? "short" : (cap - cell.expectedKids <= 1 ? "tight" : "ok");
                      return `
                        <td>
                          <button type="button" class="forecast-cell cp-cell ${cls}" data-cp-open="cell|${activeDay}|${rm.id}|${slotIdx}" aria-haspopup="dialog" aria-expanded="false" aria-label="${esc(rm.id + ', ' + activeDay + ' ' + cell.slot + ': ' + cell.expectedKids + ' of ' + cap + ' kids. ' + (cell.staff.join(', ') || 'No staff') + '. Edit staff')}">
                            <span class="mono cp-cell-count">${cell.expectedKids} / ${cap} kids</span>
                            <span class="cp-cell-staff">${esc(cell.staff.join(" + ") || "No staff")}</span>
                            ${cls === "short" ? '<span class="cp-cell-short">⚠ SHORT</span>' : ''}
                          </button>
                        </td>
                      `;
                    }).join("")}
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderStaffMessagingWorkspace(mode) {
    const isAdmin = mode === "admin";
    const roomFilter = isAdmin ? (state.msgRoomFilter || "ALL") : state.teacherRoomId;
    const kids = enrolledStudents().filter((s) => roomFilter === "ALL" || s.classroomId === roomFilter);
    if (!kids.some((s) => s.id === state.activeMsgChildId) && kids[0]) {
      state.activeMsgChildId = kids[0].id;
    }
    const activeChild = getStudent(state.activeMsgChildId) || kids[0];
    if (activeChild) markThreadRead(activeChild.id, state.role);
    const msgs = activeChild ? getThreadMessages(activeChild.id) : [];

    return `
      <section class="panel">
        <div class="panel-head">
          <div>
            <div class="kicker">${isAdmin ? 'Director Oversight · All Classrooms' : 'Classroom Family Thread · ' + esc(state.teacherRoomId)}</div>
            <div class="panel-title">Two-Way Parent Messaging &amp; Pickup Notices</div>
            <div class="panel-sub">Live read receipts, sick-day absence alerts &amp; parent-approved one-day pickups</div>
          </div>
          ${isAdmin ? `
            <div class="segmented">
              <button type="button" class="seg-btn ${roomFilter==='ALL'?'active':''}" data-msg-room="ALL">All Rooms</button>
              ${state.classrooms.map((c) => '<button type="button" class="seg-btn ' + (roomFilter===c.id?'active':'') + '" data-msg-room="' + c.id + '">' + c.id + '</button>').join("")}
            </div>
          ` : ''}
        </div>

        <div class="msg-workspace">
          <div class="msg-thread-list">
            ${kids.map((s) => {
              const list = getThreadMessages(s.id);
              const last = list[list.length - 1];
              const unread = list.filter((m) => m.senderRole === "parent" && !m.readByStaff).length;
              return `
                <button type="button" class="msg-thread-item ${activeChild && activeChild.id === s.id ? 'active' : ''}" data-select-msg-child="${s.id}">
                  ${miniAvatar(s.avatar, s.name, "sz-44")}
                  <div style="flex:1;min-width:0">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                      <strong style="font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(s.name)}</strong>
                      <span class="badge badge-neutral" style="font-size:10px">${s.classroomId}</span>
                    </div>
                    <div style="font-size:11.5px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                      ${s.absentToday ? '🤒 Absent Today · ' : ''}${last ? esc(last.text) : 'No messages yet'}
                    </div>
                  </div>
                  ${unread > 0 ? '<span class="subtab-pill-count alert">' + unread + '</span>' : ''}
                </button>
              `;
            }).join("")}
          </div>

          ${activeChild ? `
            <div style="display:flex;flex-direction:column;gap:12px;padding:14px 16px;border-radius:16px;background:var(--surface-solid);border:1px solid var(--border)">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding-bottom:10px;border-bottom:1px solid var(--border);flex-wrap:wrap">
                <div style="display:flex;align-items:center;gap:10px">
                  ${miniAvatar(activeChild.avatar, activeChild.name, "sz-44")}
                  <div>
                    <div style="font-weight:700;font-size:14.5px">${esc(activeChild.name)} <span class="badge badge-sprout">${activeChild.classroomId}</span></div>
                    <div style="font-size:11.5px;color:var(--text-muted)">
                      ${activeChild.absentToday ? '<strong style="color:#C94A32">Reported Absent Today (' + esc(activeChild.absenceReason || 'Sick') + ')</strong>' : 'Family Direct Thread · Read receipts active'}
                    </div>
                  </div>
                </div>
                <button type="button" class="btn btn-secondary btn-xs" data-open-pickup-verify="${activeChild.id}" style="min-height:38px">Check-Out / Pickups</button>
              </div>

              <div class="msg-bubble-list">
                ${msgs.length ? msgs.map((m) => {
                  const mine = m.senderRole !== "parent";
                  const isAlert = m.kind === "absence" || m.kind === "alt-pickup";
                  return `
                    <div class="msg-bubble ${mine ? 'mine' : ''} ${isAlert ? 'alert-kind' : ''}">
                      <div style="display:flex;justify-content:space-between;gap:12px;font-size:11px;color:var(--text-muted);margin-bottom:3px">
                        <strong style="color:var(--text)">${esc(m.senderName)}</strong>
                        <span class="mono">${esc(m.time)}</span>
                      </div>
                      ${m.kind === "absence" ? '<div style="margin-bottom:4px"><span class="badge badge-coral">Sick Day / Absence Notice</span></div>' : ''}
                      ${m.kind === "alt-pickup" ? '<div style="margin-bottom:4px"><span class="badge badge-sprout">Today-Only Authorized Pickup Added ✓</span></div>' : ''}
                      <div style="font-size:13px;line-height:1.45">${esc(m.text)}</div>
                      ${mine ? `
                        <div class="msg-receipt ${m.readByParent ? 'seen' : ''}">
                          ${m.readByParent ? '✓✓ Read by Parent' + (m.readAt ? ' · ' + esc(m.readAt) : '') : '✓ Delivered to Parent Portal'}
                        </div>
                      ` : `
                        <div class="msg-receipt seen">✓✓ Seen by Staff</div>
                      `}
                    </div>
                  `;
                }).join("") : '<div style="font-size:13px;color:var(--text-muted);padding:16px 4px">Start a conversation with ' + esc(activeChild.name.split(" ")[0]) + '\'s family below.</div>'}
              </div>

              <form id="staff-msg-reply-form" style="display:flex;gap:8px;margin-top:auto">
                <input id="staff-msg-reply-input" class="input" style="flex:1;min-height:44px" value="${esc(state.msgReplyDraft || '')}" placeholder="Reply to ${esc(activeChild.name.split(' ')[0])}'s family..." required />
                <button type="submit" class="btn-sprout" style="min-height:44px;padding:0 18px">Send</button>
              </form>
            </div>
          ` : ''}
        </div>
      </section>
    `;
  }

  function renderAdminBillingTab(executiveStrip) {
    const fams = state.compliance.billingFamilies || [];
    const subTab = state.billingSubTab || "private";
    const allKids = enrolledStudents();
    const subsidyKids = allKids.filter((s) => getSubsidyForStudent(s.id).funded);
    const totalSubsidyHrs = subsidyKids.reduce((sum, s) => sum + (getSubsidyForStudent(s.id).logs || []).reduce((a, l) => a + (Number(l.hours) || 0), 0), 0);

    const billingSwitcher = `
      <div class="subtab-bar" role="tablist" aria-label="Billing Mode">
        <button type="button" class="subtab-btn ${subTab === 'private' ? 'active' : ''}" data-billing-sub="private">Private Tuition &amp; Autopay <span class="subtab-pill-count">${fams.length}</span></button>
        <button type="button" class="subtab-btn ${subTab === 'subsidy' ? 'active' : ''}" data-billing-sub="subsidy">Subsidy Attendance · TN Child Care Certificate <span class="subtab-pill-count">${subsidyKids.length} kids</span></button>
      </div>
    `;

    if (subTab === "subsidy") {
      return executiveStrip + billingSwitcher + `
        <section class="panel" style="margin-bottom:16px">
          <div class="panel-head">
            <div>
              <div class="kicker">State Certificate Attendance Billing · Generic Export</div>
              <div class="panel-title">TN Child Care Certificate — Monthly Attendance Hours</div>
              <div class="panel-sub">Track exact attendance hours for certificate-funded children beside private tuition</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-secondary btn-sm" id="btn-download-subsidy-csv" style="min-height:42px">⬇ Download Subsidy CSV</button>
              <button type="button" class="btn-sprout" id="btn-print-subsidy-report" style="min-height:42px">🖨 Monthly Billing Report</button>
            </div>
          </div>

          <div class="grid-3" style="margin-bottom:16px">
            <div class="kpi-tile">
              <div class="kpi-top"><span class="kpi-label">Certificate-Funded Children</span><span class="badge badge-sprout">Active</span></div>
              <div class="kpi-val">${subsidyKids.length}</div>
              <div class="kpi-foot"><span>Marked TN Child Care Certificate</span></div>
            </div>
            <div class="kpi-tile">
              <div class="kpi-top"><span class="kpi-label">Exact Hours Logged (MTD)</span><span class="badge badge-neutral">Dec 2026</span></div>
              <div class="kpi-val">${totalSubsidyHrs.toFixed(1)} <span style="font-size:14px;color:var(--text-muted)">hrs</span></div>
              <div class="kpi-foot"><span>Verified check-in / check-out hours</span></div>
            </div>
            <div class="kpi-tile">
              <div class="kpi-top"><span class="kpi-label">Billing Export Status</span><span class="badge badge-sprout">Ready</span></div>
              <div class="kpi-val">100%</div>
              <div class="kpi-foot"><span>Exact daily timestamps included</span></div>
            </div>
          </div>

          <form id="form-log-subsidy-hours" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:10px;padding:14px;border-radius:14px;background:var(--bg-subtle);border:1px solid var(--border);margin-bottom:16px">
            <div>
              <label style="font-size:11px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px">Certificate Child</label>
              <select id="sub-child-select" class="select" style="width:100%;min-height:42px">
                ${(subsidyKids.length ? subsidyKids : allKids).map((s) => '<option value="' + s.id + '">' + esc(s.name) + ' (' + s.classroomId + ')</option>').join("")}
              </select>
            </div>
            <div>
              <label style="font-size:11px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px">Date</label>
              <input id="sub-date" type="date" class="input" value="${todayIsoDate()}" style="width:100%;min-height:42px" />
            </div>
            <div>
              <label style="font-size:11px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px">Check-In / Out</label>
              <div style="display:flex;gap:5px">
                <input id="sub-in" class="input" value="7:50 AM" style="width:50%;min-height:42px" />
                <input id="sub-out" class="input" value="4:50 PM" style="width:50%;min-height:42px" />
              </div>
            </div>
            <div>
              <label style="font-size:11px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px">Exact Hours</label>
              <input id="sub-hours" type="number" step="0.25" min="0.5" max="14" value="9.0" class="input" style="width:100%;min-height:42px" />
            </div>
            <div style="display:flex;align-items:flex-end">
              <button type="submit" class="btn-sprout" style="width:100%;min-height:42px">+ Log Hours</button>
            </div>
          </form>

          <div class="billing-table-wrap">
            <table class="billing-table">
              <thead>
                <tr>
                  <th>Student &amp; Room</th>
                  <th>Funding Status</th>
                  <th>Certificate ID</th>
                  <th>Days Logged</th>
                  <th>Exact Hours (Dec)</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${allKids.slice(0, 10).map((s) => {
                  const sub = getSubsidyForStudent(s.id);
                  const hrs = (sub.logs || []).reduce((a, l) => a + (Number(l.hours) || 0), 0);
                  return `
                    <tr>
                      <td><strong>${esc(s.name)}</strong> <span class="badge badge-neutral">${s.classroomId}</span></td>
                      <td>
                        <span class="badge ${sub.funded ? 'badge-sprout' : 'badge-neutral'}">${sub.funded ? 'TN Child Care Certificate' : 'Private Pay'}</span>
                      </td>
                      <td class="mono" style="font-size:12px">${sub.funded ? esc(sub.certificateId) : '—'}</td>
                      <td class="mono">${sub.funded ? (sub.logs || []).length + ' days' : '—'}</td>
                      <td><strong class="mono">${sub.funded ? hrs.toFixed(1) + ' hrs' : '—'}</strong></td>
                      <td>
                        <button type="button" class="btn ${sub.funded ? 'btn-ghost' : 'btn-secondary'} btn-xs" data-toggle-subsidy="${s.id}" style="min-height:36px">
                          ${sub.funded ? 'Set Private' : 'Mark Certificate'}
                        </button>
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        </section>
      `;
    }
    const totalMrr = fams.reduce((a, f) => a + (Number(f.monthlyAmount) || 0), 0);
    const activeAutopay = fams.filter((f) => f.autopayEnabled).length;
    const allLateFees = fams.reduce((acc, f) => acc.concat((f.lateFees || []).map((lf) => Object.assign({ familyName: f.familyName }, lf))), []);
    const lateFeeTotal = allLateFees.reduce((a, lf) => a + (Number(lf.amount) || 0), 0);
    const dueCount = fams.filter((f) => f.status === "Due" || (f.lateFees && f.lateFees.length > 0)).length;

    return executiveStrip + billingSwitcher + `
      <section class="panel" style="margin-bottom:16px">
        <div class="panel-head">
          <div>
            <div class="kicker">Stripe / ACH Autopay Ready — Demo Ledger</div>
            <div class="panel-title">Tuition Billing &amp; Autopay Command</div>
            <div class="panel-sub">Automated monthly tuition drafts, ACH/Card autopay, and real-time late-pickup fee sync</div>
          </div>
          <span class="badge badge-sprout">Stripe / ACH Ready · Demo</span>
        </div>

        <div class="grid-3" style="margin-bottom:16px">
          <div class="kpi-tile">
            <div class="kpi-top"><span class="kpi-label">Monthly Recurring Revenue</span><span class="badge badge-sprout">Active Plans</span></div>
            <div class="kpi-val">$${totalMrr.toLocaleString()}<span style="font-size:13px;color:var(--text-muted);font-weight:500">/mo</span></div>
            <div class="kpi-foot"><span>${fams.length} active family accounts</span></div>
          </div>
          <div class="kpi-tile">
            <div class="kpi-top"><span class="kpi-label">Active Autopay Families</span><span class="badge badge-sprout">${Math.round((activeAutopay / Math.max(1, fams.length)) * 100)}%</span></div>
            <div class="kpi-val">${activeAutopay} <span style="font-size:14px;color:var(--text-muted)">/ ${fams.length}</span></div>
            <div class="kpi-foot"><span>ACH &amp; Card scheduled on 1st</span></div>
          </div>
          <div class="kpi-tile">
            <div class="kpi-top"><span class="kpi-label">Pending / Late Pickup Fees</span><span class="badge ${allLateFees.length ? 'badge-coral' : 'badge-neutral'}">${dueCount} Account${dueCount === 1 ? '' : 's'}</span></div>
            <div class="kpi-val">$${lateFeeTotal.toLocaleString()}</div>
            <div class="kpi-foot"><span>${allLateFees.length} auto-logged late pickup${allLateFees.length === 1 ? '' : 's'}</span></div>
          </div>
        </div>

        <div class="billing-table-wrap">
          <table class="billing-table">
            <thead>
              <tr>
                <th>Family</th>
                <th>Children</th>
                <th class="billing-hide-tablet">Monthly Plan</th>
                <th>Autopay Method</th>
                <th>Amount</th>
                <th>Status &amp; Late Fees</th>
              </tr>
            </thead>
            <tbody>
              ${fams.map((f) => {
                const lfSum = (f.lateFees || []).reduce((a, x) => a + (Number(x.amount) || 0), 0);
                const badgeCls = f.status === "Paid" || f.status === "Autopay Active" ? "badge-sprout" : "badge-coral";
                return `
                  <tr>
                    <td><strong>${esc(f.familyName)}</strong></td>
                    <td style="color:var(--text-secondary)">${esc(f.childrenLabel)}</td>
                    <td class="billing-hide-tablet" style="color:var(--text-secondary)">${esc(f.planName)}</td>
                    <td><span class="mono" style="font-size:12px">${esc(f.autopayMethod)}</span></td>
                    <td><strong class="mono">$${Number(f.monthlyAmount).toLocaleString()}</strong></td>
                    <td>
                      <span class="badge ${badgeCls}">${esc(f.status)}</span>
                      ${lfSum > 0 ? '<div style="margin-top:4px"><span class="badge badge-coral">+ $' + lfSum + ' Late Pickup Fee (' + f.lateFees.length + ')</span></div>' : ''}
                    </td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderParentBillingTab(child) {
    const fam = getFamilyBillingForChild(child);
    const lateSum = (fam.lateFees || []).reduce((a, x) => a + (Number(x.amount) || 0), 0);
    const sub = getSubsidyForStudent(child.id);
    const subHrs = (sub.logs || []).reduce((a, l) => a + (Number(l.hours) || 0), 0);
    const subNotice = sub.funded ? `
      <section class="license-hero-strip" style="margin-top:14px">
        <div>
          <div class="kicker">State Certificate Funding</div>
          <div style="font-size:16px;font-weight:700">${esc(sub.programLabel)} · ID ${esc(sub.certificateId)}</div>
          <div style="font-size:12.5px;color:var(--text-secondary)">Exact attendance logged this month: <strong class="mono">${subHrs.toFixed(1)} hrs</strong> across ${(sub.logs || []).length} days · Authorized ${sub.authorizedWeeklyHrs} hrs/wk</div>
        </div>
        <span class="badge badge-sprout" style="padding:7px 12px">Certificate Active ✓</span>
      </section>
    ` : "";
    return subNotice + `
      <section class="panel" style="margin-top:14px">
        <div class="panel-head">
          <div>
            <div class="kicker">Stripe / ACH Autopay Ready — Demo Ledger</div>
            <div class="panel-title">Family Tuition &amp; Autopay</div>
            <div class="panel-sub">${esc(fam.familyName)} · ${esc(fam.childrenLabel)}</div>
          </div>
          <span class="badge ${fam.autopayEnabled ? 'badge-sprout' : 'badge-coral'}">${fam.autopayEnabled ? 'Autopay Active' : 'Manual Billing'}</span>
        </div>

        <div class="grid-2" style="margin-bottom:16px">
          <div class="roster-card">
            <div class="kicker">Current Monthly Plan</div>
            <div style="font-size:24px;font-weight:800;color:var(--text);margin:4px 0">$${Number(fam.monthlyAmount).toLocaleString()}<span style="font-size:13px;font-weight:500;color:var(--text-muted)"> / month</span></div>
            <div style="font-size:13px;color:var(--text-secondary)">${esc(fam.planName)}</div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:6px">Next scheduled draft: <strong>Jan 1, 2027</strong> · Method: <span class="mono">${esc(fam.autopayMethod)}</span></div>
          </div>

          <div class="roster-card">
            <div class="kicker">Autopay Settings (Demo)</div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:6px">
              <div>
                <div style="font-weight:700;font-size:13.5px">Automatic Monthly Draft</div>
                <div style="font-size:12px;color:var(--text-muted)">Zero late tuition fees when enabled</div>
              </div>
              <button type="button" class="btn ${fam.autopayEnabled ? 'btn-primary' : 'btn-secondary'} btn-sm" data-toggle-autopay="${esc(fam.familyKey)}" style="min-height:44px">
                ${fam.autopayEnabled ? 'Autopay ON ✓' : 'Enable Autopay'}
              </button>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
              <button type="button" class="rn-chip ${fam.autopayMethod.startsWith('ACH') ? 'active-sprout' : ''}" data-set-pay-method="${esc(fam.familyKey)}|ACH •••• 4412">ACH •••• 4412</button>
              <button type="button" class="rn-chip ${fam.autopayMethod.startsWith('Visa') ? 'active-sprout' : ''}" data-set-pay-method="${esc(fam.familyKey)}|Visa •••• 8821">Visa •••• 8821</button>
            </div>
          </div>
        </div>

        ${(fam.lateFees && fam.lateFees.length) ? `
          <div style="padding:14px 16px;border-radius:14px;background:rgba(238,115,86,0.10);border:1.5px solid rgba(238,115,86,0.42);margin-bottom:16px">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:6px">
              <strong style="font-size:14px;color:#A8381E">Itemized Late Pickup Fees ($${lateSum})</strong>
              <span class="badge badge-coral">Auto-logged from Check-Out</span>
            </div>
            ${fam.lateFees.map((lf) => `
              <div style="display:flex;justify-content:space-between;font-size:12.5px;padding:6px 0;border-top:1px solid rgba(238,115,86,0.2)">
                <span>${esc(lf.note)} · ${esc(lf.childName)} (${esc(lf.date)})</span>
                <strong class="mono">$${lf.amount}</strong>
              </div>
            `).join("")}
          </div>
        ` : ''}

        <div>
          <div class="kicker" style="margin-bottom:8px">Recent Receipts</div>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${(fam.receipts || []).map((rc) => `
              <div class="switch-row" style="padding:10px 14px">
                <div>
                  <div style="font-weight:700;font-size:13px">${esc(rc.desc)}</div>
                  <div class="mono" style="font-size:11px;color:var(--text-muted)">${esc(rc.date)}</div>
                </div>
                <div style="display:flex;align-items:center;gap:10px">
                  <strong class="mono">$${Number(rc.amount).toLocaleString()}</strong>
                  <span class="badge badge-sprout">${esc(rc.status)}</span>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function openEnrollModal(origin) {
    const isParentNow = !!(state.signedIn && state.currentUser && state.currentUser.role === "parent");
    state.enrollDraft = {
      mode: "new",
      parentName: isParentNow && state.currentUser ? state.currentUser.name : "",
      parentEmail: isParentNow && state.currentUser ? state.currentUser.email : "",
      phone: "",
      emergencyContact: "",
      childName: "",
      ageVal: "3",
      allergy: "",
      avatar: "./assets/avatars/mini-fox.jpg",
      error: "",
      origin: origin || (isParentNow ? "parent" : "signin")
    };
    state.modal = { type: "enroll-student" };
    if (state.liveBackend) state.enrollDraft.capacityStatus = "loading";
    render();
    if (state.liveBackend) refreshEnrollmentCapacity();
  }


  // ===== frost20: enrollment classroom picker =====
  const ENROLL_AGE_BANDS = {
    C1: { ages: ["2", "2.5"], range: "2", label: "Age 2" },
    C2: { ages: ["2", "2.5", "3"], range: "2–3", label: "Ages 2–3" },
    C3: { ages: ["3"], range: "3", label: "Age 3" },
    C4: { ages: ["4"], range: "4", label: "Age 4 · Pre-K" },
    C5: { ages: ["5", "6"], range: "5–6", label: "Ages 5–6 · K" }
  };

  function enrollDirector() {
    return !!(state.signedIn && state.currentUser && state.currentUser.role === "admin");
  }

  function enrollmentChoice() {
    const d = state.enrollDraft || {};
    const rec = recommendedRoomForAge(d.ageVal || "3");
    const chosen = d.classroomManual && getClassroom(d.classroomId) ? d.classroomId : rec;
    return { rec, chosen, override: chosen !== rec };
  }

  function enrollRoomInfo(id) {
    const c = getClassroom(id) || { id, name: id };
    const band = ENROLL_AGE_BANDS[id] || { ages: [], range: c.ageLabel || "", label: c.ageLabel || "" };
    const short = String(c.name || id).replace(/^Classroom\s+\d+\s*·\s*/, "").replace(/\s*\((Pre-K|K|Age[^)]*)\)\s*$/i, "");
    let seats = null;
    if (state.liveBackend) {
      const live = state.enrollDraft && state.enrollDraft.liveCapacity;
      if (live && live[id] && typeof live[id].seats === "number") seats = live[id].seats;
    } else {
      const cap = Number(c.tnRatioMax || c.maxRatio || 10) * Number(c.staffCount == null ? 1 : c.staffCount);
      const waiting = state.students.filter((s) => s.isCustomEnrollment && !isPendingStudent(s) && s.classroomId === id && !s.checkedIn).length;
      seats = Math.max(0, cap - Number(c.presentCount || 0) - waiting);
    }
    const status = state.enrollDraft && state.enrollDraft.capacityStatus;
    const seatText = seats == null
      ? (status === "loading" ? "Checking seats…" : "Director confirms seats")
      : seats <= 0 ? "Full" : seats + (seats === 1 ? " seat left" : " seats left");
    return { id, c, short, band, seats, seatText, full: seats != null && seats <= 0 };
  }

  function enrollPossessive(name) {
    return name + (/s$/i.test(name) ? "'" : "'s");
  }

  async function refreshEnrollmentCapacity() {
    const d = state.enrollDraft;
    if (!state.liveBackend || !window.LR_STORE || !d) return;
    d.capacityStatus = "loading";
    try {
      const sb = window.LR_STORE.getClient();
      const rooms = await sb.from("classrooms").select("id, name, age_band, capacity").order("id");
      if (rooms.error) throw rooms.error;
      const result = {};
      if (enrollDirector()) {
        const kids = await sb.from("children").select("id, classroom_id, enrollment_status").eq("enrollment_status", "placed");
        if (kids.error) throw kids.error;
        (rooms.data || []).forEach((r) => {
          const used = (kids.data || []).filter((k) => k.classroom_id === r.id).length;
          result[r.id] = { seats: Math.max(0, Number(r.capacity || 0) - used) };
        });
      }
      d.liveCapacity = result;
      d.capacityStatus = "ready";
    } catch (_) {
      d.liveCapacity = null;
      d.capacityStatus = "unavailable";
    }
    if (state.enrollDraft === d && document.getElementById("enroll-placement")) updateEnrollmentPicker();
  }

  function renderEnrollmentPicker() {
    const d = state.enrollDraft || {};
    const { rec, chosen } = enrollmentChoice();
    const info = enrollRoomInfo(chosen);
    return '<button type="button" class="enroll-room-trigger" id="enroll-room-trigger" aria-haspopup="listbox" aria-expanded="' + !!d.roomPickerOpen + '" aria-controls="enroll-room-options" aria-label="Classroom: ' +
      esc(chosen + " · " + info.short + " · " + info.band.label + " · " + info.seatText + (chosen === rec ? " · Recommended" : "")) + '">' +
      '<span class="enroll-room-main"><span class="enroll-room-title"><strong>' + esc(chosen + " · " + info.short) + '</strong>' +
      (chosen === rec ? '<span class="enroll-rec-tag">Recommended</span>' : '') + '</span>' +
      '<span class="enroll-room-meta">' + esc(info.band.label + " · " + info.seatText) + '</span></span>' +
      '<svg class="enroll-room-chevron" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m5 7.5 5 5 5-5"/></svg></button>';
  }

  function renderEnrollmentOptions() {
    const d = state.enrollDraft || {};
    const { rec, chosen } = enrollmentChoice();
    return '<div class="enroll-room-options" id="enroll-room-options" role="listbox" aria-label="Choose a classroom"' + (d.roomPickerOpen ? '' : ' hidden') + '>' +
      state.classrooms.map((c) => {
        const i = enrollRoomInfo(c.id);
        return '<button type="button" role="option" tabindex="-1" class="enroll-room-option' + (c.id === chosen ? ' is-selected' : '') + (i.full ? ' is-full' : '') + '" data-enroll-room="' + esc(c.id) + '" aria-selected="' + (c.id === chosen) + '">' +
          '<span class="enroll-option-check" aria-hidden="true">' + (c.id === chosen ? '✓' : '') + '</span>' +
          '<span class="enroll-option-text"><strong>' + esc(c.id + " · " + i.short) + '</strong><span> · ' + esc(i.band.label) + '</span></span>' +
          (c.id === rec ? '<span class="enroll-rec-tag">Recommended</span>' : '') +
          '<span class="enroll-option-seats">' + esc(i.seatText) + '</span></button>';
      }).join("") + '</div>';
  }

  function renderEnrollmentNotes() {
    const d = state.enrollDraft || {};
    const { rec, chosen, override } = enrollmentChoice();
    const i = enrollRoomInfo(chosen);
    const outside = i.band.ages.length > 0 && !i.band.ages.includes(String(d.ageVal || "3"));
    let html = "";
    if (override || outside || i.full || d.capacityConfirm) {
      html += '<div class="enroll-placement-notes">';
      if (override) {
        const r = enrollRoomInfo(rec);
        html += '<div class="enroll-rec-switch"><button type="button" class="enroll-link" id="enroll-use-recommended">Use recommended (' + esc(rec) + ')</button><span>' + esc(r.short + " · " + r.band.label) + '</span></div>';
      }
      if (outside) html += '<div class="enroll-gentle-note" id="enroll-age-note">Outside ' + esc(enrollPossessive(i.short)) + ' usual age range (' + esc(i.band.range) + ') — sibling placement or readiness? That’s okay.</div>';
      if (i.full) html += '<div class="enroll-gentle-note" id="enroll-full-note">' + esc(i.short) + (enrollDirector() || !state.liveBackend ? ' is at capacity; this enrollment will put it over ratio.' : ' is at capacity; the director will review this placement.') + '</div>';
      if (d.capacityConfirm === chosen && i.full) {
        html += '<div class="enroll-capacity-confirm" id="enroll-capacity-confirm" role="group" aria-label="Confirm enrollment in a full classroom">' +
          '<strong>Enroll in ' + esc(chosen + " · " + i.short) + ' anyway?</strong>' +
          '<div><button type="button" class="btn btn-secondary btn-sm" id="enroll-capacity-cancel">Choose another room</button>' +
          '<button type="button" class="btn-sprout btn-sm" id="enroll-capacity-yes">Confirm and enroll</button></div></div>';
      }
      html += '</div>';
    }
    return html;
  }

  function renderEnrollmentPlacement() {
    const d = state.enrollDraft || {};
    const { override } = enrollmentChoice();
    return '<div class="full enroll-placement" id="enroll-placement">' +
      '<div class="enroll-placement-row"><div class="enroll-field"><label for="enroll-child-age">Child Age *</label>' +
      '<select id="enroll-child-age" class="select">' +
      Object.keys(AGE_OPTIONS).map((k) => '<option value="' + k + '" ' + (String(d.ageVal || "3") === k ? "selected" : "") + '>' + esc(AGE_OPTIONS[k].label) + '</option>').join("") +
      '</select></div><div class="enroll-field"><label for="enroll-room-trigger" id="enroll-room-label">Classroom *</label>' +
      '<div id="enroll-room-control">' + renderEnrollmentPicker() + '</div></div></div>' +
      '<div id="enroll-room-options-wrap">' + renderEnrollmentOptions() + '</div>' +
      '<div id="enroll-placement-notes" aria-live="polite">' + renderEnrollmentNotes() + '</div>' +
      '<div class="enroll-field enroll-reason" id="enroll-reason-wrap"' + (override ? '' : ' hidden') + '>' +
      '<label for="enroll-placement-reason">Reason for placement (optional)</label>' +
      '<input id="enroll-placement-reason" class="input" type="text" maxlength="160" value="' + esc(d.placementReason || "") + '" placeholder="e.g. Joining a sibling, or ready for the next group" /></div>' +
      '</div>';
  }

  function updateEnrollmentPicker(focusId) {
    const root = document.getElementById("enroll-placement");
    if (!root) return;
    const d = state.enrollDraft;
    const active = document.activeElement;
    const activeId = active && root.contains(active) ? active.id : "";
    const activeRoom = active && root.contains(active) ? active.getAttribute("data-enroll-room") : null;
    document.getElementById("enroll-room-control").innerHTML = renderEnrollmentPicker();
    document.getElementById("enroll-room-options-wrap").innerHTML = renderEnrollmentOptions();
    document.getElementById("enroll-placement-notes").innerHTML = renderEnrollmentNotes();
    document.getElementById("enroll-reason-wrap").hidden = !enrollmentChoice().override;
    bindEnrollmentPicker();
    let target = null;
    if (focusId === "selected") target = root.querySelector('.enroll-room-option[aria-selected="true"]');
    else if (focusId) target = document.getElementById(focusId);
    else if (activeId) target = document.getElementById(activeId);
    else if (activeRoom) target = root.querySelector('[data-enroll-room="' + activeRoom + '"]');
    if (target) target.focus({ preventScroll: true });
    if (d.roomPickerOpen && focusId === "selected") {
      const list = document.getElementById("enroll-room-options");
      if (list) list.scrollIntoView({ block: "nearest", behavior: "auto" });
    }
  }

  function bindEnrollmentPicker() {
    const d = state.enrollDraft;
    const trigger = document.getElementById("enroll-room-trigger");
    if (!trigger || !d) return;
    const options = Array.from(document.querySelectorAll("[data-enroll-room]"));
    trigger.onclick = () => {
      d.roomPickerOpen = !d.roomPickerOpen;
      updateEnrollmentPicker(d.roomPickerOpen ? "selected" : "enroll-room-trigger");
    };
    trigger.onkeydown = (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        d.roomPickerOpen = true;
        updateEnrollmentPicker("selected");
      } else if (e.key === "Escape" && d.roomPickerOpen) {
        e.preventDefault(); e.stopPropagation();
        d.roomPickerOpen = false;
        updateEnrollmentPicker("enroll-room-trigger");
      }
    };
    options.forEach((o, idx) => {
      o.onclick = () => {
        d.classroomId = o.getAttribute("data-enroll-room");
        d.classroomManual = true;
        d.roomPickerOpen = false;
        d.capacityConfirm = null;
        updateEnrollmentPicker("enroll-room-trigger");
      };
      o.onkeydown = (e) => {
        let next = -1;
        if (e.key === "ArrowDown") next = (idx + 1) % options.length;
        else if (e.key === "ArrowUp") next = (idx - 1 + options.length) % options.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = options.length - 1;
        if (next >= 0) {
          e.preventDefault();
          options[next].focus();
        } else if (e.key === "Escape") {
          e.preventDefault(); e.stopPropagation();
          d.roomPickerOpen = false;
          updateEnrollmentPicker("enroll-room-trigger");
        } else if (e.key === "Tab") {
          d.roomPickerOpen = false;
          // Return to the trigger without cancelling normal tab navigation.
          updateEnrollmentPicker("enroll-room-trigger");
        }
        if (/^[1-5]$/.test(e.key)) {
          e.preventDefault();
          const match = options.find((x) => x.getAttribute("data-enroll-room") === "C" + e.key);
          if (match) match.focus();
        }
      };
    });
    const reset = document.getElementById("enroll-use-recommended");
    if (reset) reset.onclick = () => {
      d.classroomManual = false;
      d.classroomId = recommendedRoomForAge(d.ageVal || "3");
      d.roomPickerOpen = false;
      d.capacityConfirm = null;
      updateEnrollmentPicker("enroll-room-trigger");
    };
    const cancel = document.getElementById("enroll-capacity-cancel");
    if (cancel) cancel.onclick = () => {
      d.capacityConfirm = null;
      d.roomPickerOpen = true;
      updateEnrollmentPicker("selected");
    };
    const yes = document.getElementById("enroll-capacity-yes");
    if (yes) yes.onclick = () => {
      const form = document.getElementById("enroll-student-form");
      if (!form || d.submitting) return;
      d.capacityAccepted = enrollmentChoice().chosen;
      form.requestSubmit();
    };
  }

  document.addEventListener("click", (e) => {
    const d = state.enrollDraft;
    if (!d || !d.roomPickerOpen || !document.getElementById("enroll-placement")) return;
    const path = e.composedPath();
    const inside = [document.getElementById("enroll-room-control"), document.getElementById("enroll-room-options-wrap")].some((el) => el && path.includes(el));
    if (!inside) {
      d.roomPickerOpen = false;
      updateEnrollmentPicker();
    }
  }, true);

  // ===== frost19: calm teacher roster helpers =====
  function rosterHasAlert(s) {
    const a = String(s.allergy || "").trim();
    if (!a) return false;
    return !/^(none|none known|no known allergies|n\/a|none reported|—|-)$/i.test(a);
  }
  function rosterCustody(s) {
    try { const c = ensureChildCompliance(s); return c && c.custodyAlert && c.custodyAlert.active ? (c.custodyAlert.note || "Custody alert active") : ""; } catch (_) { return ""; }
  }
  function rosterPickupPerson(s) {
    const logs = state.releaseLogs || [];
    const hit = logs.find((r) => r.childId === s.id || r.childName === s.name || (r.child && String(r.child).indexOf(s.name) === 0));
    if (!hit || !hit.pickedUpBy) return "";
    return String(hit.pickedUpBy).replace(/\s*·\s*PIN.*$/i, "").trim();
  }
  function rosterStatusLine(s) {
    const isIn = !!(s.checkedIn && !s.checkedOut);
    if (isIn) {
      const t = s.checkInTime && s.checkInTime !== "—" ? s.checkInTime : "";
      return "In since " + (t || "today");
    }
    if (s.checkedOut) {
      const t = s.checkOutTime && s.checkOutTime !== "—" ? s.checkOutTime : "";
      const who = rosterPickupPerson(s);
      return "Picked up" + (t ? " " + t : "") + (who ? " by " + who : "");
    }
    return "Not here yet";
  }
  function rosterClockMinutes(hhmm, fallbackAp) {
    const m = String(hhmm || "").trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
    if (!m) return null;
    let h = Number(m[1]);
    const ap = (m[3] || fallbackAp || "").toUpperCase();
    if (ap === "PM" && h < 12) h += 12;
    if (ap === "AM" && h === 12) h = 0;
    return h * 60 + Number(m[2]);
  }
  function rosterDurationLabel(mins) {
    if (mins < 60) return mins + " min";
    const h = Math.floor(mins / 60), m = mins % 60;
    return h + " hr" + (m ? " " + m + " min" : "");
  }
  // Rewrites "Napped 7:20–7:20 PM · Slept well" into a duration; drops naps with no real length.
  function rosterPrettyNote(text, details) {
    const raw = String(text || "");
    let startStr = null, endStr = null, rest = "";
    if (details && details.kind === "Nap") {
      startStr = details.start ? clockLabel(details.start) : null;
      endStr = details.end ? clockLabel(details.end) : null;
      rest = (details.quality ? " · " + details.quality : "") + (details.note ? " · " + details.note : "");
    } else {
      const m = raw.match(/^Napped\s+(\d{1,2}:\d{2}(?:\s*[AP]M)?)\s*[–-]\s*(\d{1,2}:\d{2}\s*(?:[AP]M)?)(.*)$/i);
      if (m) { startStr = m[1]; endStr = m[2]; rest = m[3] || ""; }
      else if (/^Napped\s+from\s+/i.test(raw)) return raw.replace(/^Napped\s+from\s+/i, "Napping since ");
      else return raw;
    }
    if (!startStr) return raw;
    if (!endStr) return "Napping since " + startStr;
    const endAp = (endStr.match(/[AP]M/i) || [""])[0];
    const a = rosterClockMinutes(startStr, /[AP]M/i.test(startStr) ? "" : endAp);
    const b = rosterClockMinutes(endStr);
    if (a == null || b == null) return raw;
    let mins = b - a;
    if (mins < 0) mins += 24 * 60;
    if (mins <= 0 || mins > 4 * 60) {
      const q = rest.replace(/^\s*·\s*/, "").trim();
      return q ? "Rest time · " + q : "Rest time logged";
    }
    return "Napped " + rosterDurationLabel(mins) + rest;
  }
  function rosterLatestNote(s) {
    const all = commentsFor(s, "staff");
    const lw = all.find((c) => c.category === "Win / Joy") || all[0];
    return { all, lw };
  }
  const ROSTER_ALERT_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M12 3.2 22 20.2H2L12 3.2Z" fill="#D93A2B"/><path d="M12 9v5" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="17" r="1.25" fill="#fff"/></svg>';

  function renderRosterRow(s) {
    const isIn = !!(s.checkedIn && !s.checkedOut);
    const selected = (state.careSelectedIds || []).includes(s.id);
    const alert = rosterHasAlert(s) ? String(s.allergy) : "";
    const custody = rosterCustody(s);
    const alertText = [alert ? "Allergy / medical: " + alert : "", custody ? "Custody alert: " + custody : ""].filter(Boolean).join(" · ");
    const popOpen = state.rosterAlertPopId === s.id;
    const pct = s.kpi && typeof s.kpi.masteryIndex === "number" ? s.kpi.masteryIndex : 0;
    return `
      <div class="lr-row ${selected ? "is-selected" : ""} ${isIn ? "is-in" : s.checkedOut ? "is-out" : "is-away"}" data-roster-row="${s.id}">
        <label class="lr-check" title="Select ${esc(s.name)}">
          <input type="checkbox" data-care-select="${s.id}" ${selected ? "checked" : ""} aria-label="Select ${esc(s.name)}" />
          <span class="lr-check-box" aria-hidden="true"></span>
        </label>
        <button type="button" class="lr-row-main" data-roster-open="${s.id}" aria-label="Open ${esc(s.name)} details">
          ${miniAvatar(s.avatar, s.name, "sz-44")}
          <span class="lr-row-id">
            <span class="lr-row-name"><span class="lr-row-name-text">${esc(s.name)}</span>${alertText ? `<span class="lr-alert" role="button" tabindex="0" data-roster-alert="${s.id}" title="${esc(alertText)}" aria-label="${esc(alertText)}">${ROSTER_ALERT_SVG}</span>` : ""}</span>
            <span class="lr-row-meta"><span class="lr-row-age">${esc(s.age)}</span><span class="lr-sep" aria-hidden="true">·</span><span class="lr-status"><span class="lr-status-dot" aria-hidden="true"></span>${esc(rosterStatusLine(s))}</span></span>
            ${popOpen && alertText ? `<span class="lr-alert-pop" role="status">${esc(alertText)}</span>` : ""}
          </span>
        </button>
        <button type="button" class="lr-ring" data-open-spotlight="${s.id}" title="Mastery ${pct}% · open KPI spotlight" aria-label="Mastery ${pct} percent, open ${esc(s.name)} KPI spotlight">
          ${renderKpiRing(pct, 42, "#79BC3A")}
        </button>
        ${isIn
          ? `<button type="button" class="lr-act lr-act-out" data-check-out="${s.id}">Check Out</button>`
          : `<button type="button" class="lr-act lr-act-in" data-check-in="${s.id}">Check In</button>`}
        <button type="button" class="lr-chev" data-roster-open="${s.id}" aria-label="More for ${esc(s.name)}" tabindex="-1">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>
        </button>
      </div>`;
  }

  function renderRosterDrawer() {
    const root = document.getElementById("drawer-root");
    if (!root || state.spotlightChildId) return;
    if (!state.rosterDrawerId || state.role === "parent") { if (root.querySelector(".lr-drawer")) root.innerHTML = ""; return; }
    const s = getStudent(state.rosterDrawerId);
    if (!s) { root.innerHTML = ""; return; }
    const isIn = !!(s.checkedIn && !s.checkedOut);
    const alert = rosterHasAlert(s) ? String(s.allergy) : "";
    const custody = rosterCustody(s);
    const { all, lw } = rosterLatestNote(s);
    const k = s.kpi || {};
    const careToday = all.filter((c) => c.careKind || (c.category === "Care" && /^(Napp|Nap|Rest time|Breakfast|AM snack|Lunch|PM snack|Meal|Potty)/.test(String(c.text || "")))).slice(0, 3);
    root.innerHTML = `
      <div class="lr-drawer-backdrop" data-roster-close>
        <aside class="lr-drawer" role="dialog" aria-modal="true" aria-label="${esc(s.name)} details" onclick="event.stopPropagation()">
          <div class="lr-drawer-grip" aria-hidden="true"></div>
          <header class="lr-drawer-head">
            ${miniAvatar(s.avatar, s.name, "sz-64")}
            <div class="lr-drawer-title">
              <h2>${esc(s.name)}</h2>
              <div class="lr-drawer-sub">${esc(s.age)} · ${esc(s.classroomId || "")}</div>
              <div class="lr-drawer-status ${isIn ? "is-in" : ""}"><span class="lr-status-dot" aria-hidden="true"></span>${esc(rosterStatusLine(s))}</div>
            </div>
            <div class="lr-drawer-ring">${renderKpiRing(k.masteryIndex || 0, 52, "#79BC3A")}</div>
            <button type="button" class="lr-drawer-x" data-roster-close aria-label="Close">✕</button>
          </header>

          ${alert || custody ? `<div class="lr-drawer-alert">${ROSTER_ALERT_SVG}<div>${alert ? `<strong>Allergy / medical:</strong> ${esc(alert)}` : ""}${alert && custody ? "<br>" : ""}${custody ? `<strong>Custody alert:</strong> ${esc(custody)}` : ""}</div></div>` : ""}

          <section class="lr-drawer-sec">
            <div class="lr-drawer-kicker">Quick log</div>
            <div class="lr-quick">
              <button type="button" data-care="${s.id}|Meal"><span aria-hidden="true">🥣</span>Meal</button>
              <button type="button" data-care="${s.id}|Nap"><span aria-hidden="true">🌙</span>Nap</button>
              <button type="button" data-care="${s.id}|Potty"><span aria-hidden="true">🚽</span>Potty</button>
              <button type="button" data-care="${s.id}|Joy"><span aria-hidden="true">★</span>Joy</button>
            </div>
            ${careToday.length ? `<ul class="lr-care-today">${careToday.map((c) => `<li><span>${esc(rosterPrettyNote(c.text, c.details))}</span><span class="lr-care-time">${esc(((c.timestamp || "").split(" · ")[1]) || "")}</span></li>`).join("")}</ul>` : ""}
          </section>

          <section class="lr-drawer-sec">
            <div class="lr-drawer-kicker">Attendance</div>
            <div class="lr-att-actions">
              ${isIn
                ? `<button type="button" class="lr-act lr-act-out" data-check-out="${s.id}">Check Out</button>`
                : `<button type="button" class="lr-act lr-act-in" data-check-in="${s.id}">Check In</button>`}
              ${(s.checkedIn || s.checkedOut) ? `<button type="button" class="lr-quiet-btn" data-undo-checkin="${s.id}">Undo</button>` : ""}
              <button type="button" class="lr-quiet-btn" data-open-release="${s.id}">Release</button>
            </div>
          </section>

          <section class="lr-drawer-sec">
            <div class="lr-drawer-kicker">Progress</div>
            <div class="lr-tags">
              ${k.readiness ? readinessBadge(k.readiness) : ""}
              ${k.qrStreak != null ? `<span class="badge badge-neutral">Streak ${k.qrStreak}d</span>` : ""}
              ${k.domainBalance != null ? `<span class="badge badge-neutral">Balance ${k.domainBalance}</span>` : ""}
            </div>
          </section>

          <section class="lr-drawer-sec">
            <div class="lr-drawer-kicker">Latest note</div>
            ${lw ? `<div class="lr-note"><div class="lr-note-meta"><span class="badge ${catBadgeClass(lw.category)}">${esc(catLabel(lw.category))}</span><span class="lr-care-time">${esc(lw.timestamp || "")}</span></div><p>${esc(rosterPrettyNote(lw.text, lw.details))}</p></div>` : '<p class="lr-note-empty">No notes yet.</p>'}
            <button type="button" class="lr-link" data-open-history="${s.id}">View ${all.length} past note${all.length === 1 ? "" : "s"} →</button>
          </section>

          <button type="button" class="lr-link lr-spotlight-link" data-open-spotlight="${s.id}">Open full KPI spotlight →</button>
        </aside>
      </div>`;
  }

  function renderAttendanceBar(s) {
    const isIn = !!(s.checkedIn && !s.checkedOut);
    const isOut = !!s.checkedOut;
    const statusText = isIn
      ? "Checked In · " + esc(s.checkInTime || "Today")
      : isOut
      ? "Checked Out · " + esc(s.checkOutTime || "Today")
      : "Not Arrived Yet";

    return `
      <div class="attendance-bar ${isIn ? 'is-in' : isOut ? 'is-out' : ''}" data-attendance-for="${s.id}">
        <span class="att-status"><span class="att-dot"></span><span>${statusText}</span></span>
        <div class="att-actions">
          ${!isIn ? `
            <button type="button" class="btn-sprout btn-checkin" data-check-in="${s.id}">✓ Check In</button>
          ` : `
            <button type="button" class="btn btn-secondary btn-checkin" data-check-out="${s.id}">Check Out</button>
            <button type="button" class="btn btn-ghost btn-xs" data-undo-checkin="${s.id}" style="min-height:44px;padding:0 10px">Undo</button>
          `}
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // APPEND-ONLY COMMENTS & WIN HISTORY (never overwrite; date + time stamped)
  // ==========================================================================
  const COMMENTS_KEY = "lr_os_comments_v1";
  const COMMENT_CATEGORIES = ["Win / Joy", "Sensory", "Coaching", "Care"];
  const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  function pad2(n) { return String(n).padStart(2, "0"); }
  function localISO(d) {
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()) + "T" + pad2(d.getHours()) + ":" + pad2(d.getMinutes()) + ":" + pad2(d.getSeconds());
  }
  function formatStamp(d) {
    let hh = d.getHours(); const ap = hh >= 12 ? "PM" : "AM"; hh = hh % 12 || 12;
    return MONTHS[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear() + " · " + hh + ":" + pad2(d.getMinutes()) + " " + ap;
  }
  function loadCommentStore() {
    try { const raw = localStorage.getItem(COMMENTS_KEY); return raw ? JSON.parse(raw) : {}; } catch (_) { return {}; }
  }
  function saveCommentStore() {
    try {
      const out = {};
      state.students.forEach((s) => { out[s.id] = (s.comments || []).filter((c) => !c.seed); });
      localStorage.setItem(COMMENTS_KEY, JSON.stringify(out));
    } catch (_) {}
  }
  function sortComments(s) {
    s.comments.sort((a, b) => String(b.dateISO).localeCompare(String(a.dateISO)));
  }
  function refreshWinState(s) {
    if (!s.kpi) return;
    const wins = (s.comments || []).filter((c) => c.category === "Win / Joy");
    if (wins.length && !wins[0].seed) {
      const then = new Date(wins[0].dateISO); const now = new Date();
      s.kpi.daysSinceWin = Math.max(0, Math.floor((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - new Date(then.getFullYear(), then.getMonth(), then.getDate())) / 86400000));
    }
  }
  function applyStoredComments() {
    const store = loadCommentStore();
    state.students.forEach((s) => {
      if (!Array.isArray(s.comments)) s.comments = [];
      const extra = Array.isArray(store[s.id]) ? store[s.id] : [];
      extra.forEach((c) => { if (c && c.id && !s.comments.some((x) => x.id === c.id)) s.comments.push(c); });
      sortComments(s);
      refreshWinState(s);
      const logged = s.comments.filter((c) => !c.seed && c.category !== "Coaching");
      if (logged.length) {
        const c = logged[0];
        s.lastCare = (c.category === "Win / Joy" ? "Joy" : c.category) + " · " + c.timestamp.split(" · ")[1];
      }
    });
  }
  function authorName() {
    return state.currentUser ? state.currentUser.name : "Little Roots Staff";
  }
  // Append a new entry to the TOP of the child's timeline. Never replaces earlier entries.
  function logComment(studentId, category, text) {
    const st = getStudent(studentId);
    if (!st) return null;
    if (!Array.isArray(st.comments)) st.comments = [];
    const now = new Date();
    const cat = COMMENT_CATEGORIES.includes(category) ? category : "Win / Joy";
    const entry = {
      id: "c-" + st.id + "-" + now.getTime() + "-" + Math.random().toString(36).slice(2, 7),
      dateISO: localISO(now),
      timestamp: formatStamp(now),
      author: authorName(),
      category: cat,
      text: text,
      visibility: cat === "Coaching" ? "staff" : "family",
      seed: false,
      offline: !!state.offlineMode
    };
    st.comments.unshift(entry);
    sortComments(st);
    if (cat === "Win / Joy" && st.kpi) st.kpi.daysSinceWin = 0;
    if (cat !== "Coaching") st.lastCare = (cat === "Win / Joy" ? "Joy" : cat) + " · " + entry.timestamp.split(" · ")[1];
    saveCommentStore();
    if (liveOpsActive() && st.dbId) {
      const localId = entry.id;
      const sid = st.id;
      window.LR_STORE.insertTeacherComment(st.dbId, st.classroomId, entry).then((row) => {
        if (row && row.id) {
          const cur = getStudent(sid);
          const c = cur && (cur.comments || []).find((x) => x.id === localId);
          if (c) c.id = row.id;
        }
      }).catch((err) => toast("Could not save comment to the live database: " + (err.message || err)));
    }
    return entry;
  }
  function removeComment(studentId, entryId) {
    const st = getStudent(studentId);
    if (!st || !st.comments) return;
    if (liveOpsActive() && window.LR_STORE.isUuid(entryId)) {
      window.LR_STORE.deleteTeacherComment(entryId).catch((err) => console.warn("comment delete failed", err));
    }
    st.comments = st.comments.filter((c) => c.id !== entryId);
    refreshWinState(st);
    saveCommentStore();
  }
  function commentsFor(s, audience) {
    const list = Array.isArray(s.comments) ? s.comments : [];
    return audience === "family" ? list.filter((c) => c.visibility !== "staff" && c.category !== "Coaching") : list;
  }

  const NAP_QUALITIES = ["Slept well", "Short nap", "Rested but didn't sleep", "Restless or upset"];
  const MEAL_TYPES = ["Breakfast", "AM snack", "Lunch", "PM snack"];
  const MEAL_AMOUNTS = ["All", "Most", "Some", "A little", "None"];
  const POTTY_RESULTS = ["Wet", "BM", "Dry", "Tried"];

  function clockValue(d) {
    const dt = d || new Date();
    return pad2(dt.getHours()) + ":" + pad2(dt.getMinutes());
  }
  function clockLabel(hhmm) {
    if (!hhmm) return "";
    const parts = String(hhmm).split(":");
    let h = Number(parts[0]);
    const m = parts[1] || "00";
    const ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + ":" + m + " " + ap;
  }
  function defaultMealType() {
    const h = new Date().getHours();
    if (h < 9) return "Breakfast";
    if (h < 11) return "AM snack";
    if (h < 14) return "Lunch";
    return "PM snack";
  }
  function ateLabel(amount) {
    if (amount === "All") return "Ate all";
    if (amount === "Most") return "Ate most";
    if (amount === "Some") return "Ate some";
    if (amount === "A little") return "Ate a little";
    return "Ate none";
  }
  function careSummary(details) {
    if (!details) return "";
    const note = details.note ? " · " + details.note : "";
    if (details.kind === "Nap") {
      const start = clockLabel(details.start);
      const span = details.end ? start.replace(/ (AM|PM)$/, "") + "–" + clockLabel(details.end) : "from " + start;
      return "Napped " + span + " · " + (details.quality || "Slept well") + note;
    }
    if (details.kind === "Meal") {
      const served = details.served ? " · " + details.served : "";
      return (details.mealType || "Lunch") + " · " + ateLabel(details.amount || "Most") + served + note;
    }
    if (details.kind === "Potty") {
      return "Potty · " + (details.result || "Wet") + note;
    }
    return details.note || "";
  }
  function blankCareDetails(kind) {
    if (kind === "Nap") return { kind: "Nap", quality: "Slept well", start: clockValue(), end: "", note: "" };
    if (kind === "Meal") return { kind: "Meal", mealType: defaultMealType(), amount: "Most", served: "", note: "" };
    return { kind: "Potty", result: "Wet", note: "" };
  }
  function openCareSheet(kind, childIds, existing) {
    const ids = (childIds || []).filter(Boolean);
    if (!ids.length) return;
    const base = existing && existing.details ? Object.assign({}, existing.details) : blankCareDetails(kind);
    const perChild = {};
    ids.forEach((id) => { perChild[id] = Object.assign({}, base); });
    state.modal = {
      type: "care-log",
      kind: kind,
      childIds: ids,
      details: base,
      perChild: perChild,
      editId: existing ? existing.id : null,
      editChildId: existing ? existing.childId : null,
      confirmDelete: false
    };
    render();
  }
  function stampFromClock(hhmm, baseDate) {
    const d = baseDate ? new Date(baseDate) : new Date();
    const parts = String(hhmm || clockValue()).split(":");
    d.setHours(Number(parts[0]) || 0, Number(parts[1]) || 0, 0, 0);
    return d;
  }
  function syncCareTimeline(st, entry, remove) {
    if (!st) return;
    if (!Array.isArray(st.careTimeline)) st.careTimeline = [];
    st.careTimeline = st.careTimeline.filter((ev) => ev.commentId !== entry.id);
    if (!remove) {
      st.careTimeline.unshift({
        commentId: entry.id,
        time: clockLabel(clockValue(new Date(entry.dateISO))),
        type: (entry.details && entry.details.kind) || "Care",
        note: entry.text
      });
    }
  }
  function persistCareComment(st, entry, isNew) {
    if (!liveOpsActive() || !st.dbId || !window.LR_STORE) return;
    if (isNew) {
      const localId = entry.id;
      window.LR_STORE.insertTeacherComment(st.dbId, st.classroomId, entry).then((row) => {
        if (row && row.id) {
          const cur = getStudent(st.id);
          const c = cur && (cur.comments || []).find((x) => x.id === localId);
          if (c) {
            c.id = row.id;
            syncCareTimeline(cur, c, false);
            saveCommentStore();
          }
        }
      }).catch((err) => toast("Could not save care log: " + (err.message || err)));
      return;
    }
    if (window.LR_STORE.isUuid(entry.id) && window.LR_STORE.updateTeacherComment) {
      window.LR_STORE.updateTeacherComment(entry.id, entry).catch((err) => toast("Could not update care log: " + (err.message || err)));
    }
  }
  function saveCareSheet() {
    const m = state.modal;
    if (!m || m.type !== "care-log") return;
    if (m.editId) {
      const st = getStudent(m.editChildId);
      const entry = st && (st.comments || []).find((c) => c.id === m.editId);
      if (!st || !entry) return;
      const details = Object.assign({}, m.perChild[st.id] || m.details);
      entry.details = details;
      entry.careKind = details.kind;
      entry.text = careSummary(details);
      entry.edited = true;
      const when = stampFromClock(details.kind === "Nap" ? details.start : clockValue(), entry.dateISO);
      if (details.kind !== "Nap") {
        // keep original clock unless the teacher changed the entry time field
        if (m.details.loggedAt) {
          const next = stampFromClock(m.details.loggedAt, entry.dateISO);
          entry.dateISO = localISO(next);
          entry.timestamp = formatStamp(next);
        }
      } else {
        entry.dateISO = localISO(when);
        entry.timestamp = formatStamp(when);
      }
      sortComments(st);
      st.lastCare = entry.text + " · " + entry.timestamp.split(" · ")[1];
      syncCareTimeline(st, entry, false);
      saveCommentStore();
      persistCareComment(st, entry, false);
      state.modal = null;
      toast("Updated " + st.name.split(" ")[0] + " · " + entry.text);
      render();
      return;
    }
    m.childIds.forEach((id) => {
      const st = getStudent(id);
      if (!st) return;
      const details = Object.assign({}, m.details, m.perChild[id] || {});
      const when = details.kind === "Nap" ? stampFromClock(details.start) : new Date();
      const entry = {
        id: "c-" + st.id + "-" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
        dateISO: localISO(when),
        timestamp: formatStamp(when),
        author: authorName(),
        category: "Care",
        text: careSummary(details),
        visibility: "family",
        seed: false,
        offline: !!state.offlineMode,
        edited: false,
        careKind: details.kind,
        details: details
      };
      if (!Array.isArray(st.comments)) st.comments = [];
      st.comments.unshift(entry);
      sortComments(st);
      st.lastCare = entry.text;
      syncCareTimeline(st, entry, false);
      persistCareComment(st, entry, true);
    });
    saveCommentStore();
    state.careSelectedIds = [];
    state.modal = null;
    toast(m.kind + " logged for " + m.childIds.length + (m.childIds.length === 1 ? " child" : " children"));
    render();
  }
  function deleteCareEntry(childId, entryId) {
    const st = getStudent(childId);
    const entry = st && (st.comments || []).find((c) => c.id === entryId);
    if (!st || !entry) return;
    removeComment(childId, entryId);
    syncCareTimeline(st, entry, true);
    const latest = (st.comments || []).find((c) => !c.seed);
    st.lastCare = latest ? latest.text : "Care updated";
    state.modal = null;
    toast("Deleted care log for " + st.name.split(" ")[0]);
    render();
  }
  function findCareEntry(entryId) {
    for (let i = 0; i < state.students.length; i++) {
      const st = state.students[i];
      const entry = (st.comments || []).find((c) => c.id === entryId);
      if (entry) return { st: st, entry: entry };
    }
    return null;
  }
  function renderCareChipRow(label, values, current, attr) {
    return `
      <div class="care-field">
        <div class="kicker">${esc(label)}</div>
        <div class="care-chips">
          ${values.map((v) => `<button type="button" class="care-chip ${current === v ? "active" : ""}" ${attr}="${esc(v)}">${esc(v)}</button>`).join("")}
        </div>
      </div>`;
  }
  function renderCareSheet() {
    const m = state.modal;
    const editing = !!m.editId;
    const names = m.childIds.map((id) => {
      const st = getStudent(id);
      return st ? st.name.split(" ")[0] : "";
    }).filter(Boolean);
    const d = m.details;
    let fields = "";
    if (m.kind === "Nap") {
      fields = `
        ${renderCareChipRow("How did rest go?", NAP_QUALITIES, d.quality, "data-care-quality")}
        <div class="care-time-row">
          <label>Start <input id="care-start" class="input" type="time" value="${esc(d.start || "")}" /></label>
          <label>End <input id="care-end" class="input" type="time" value="${esc(d.end || "")}" /></label>
          <button type="button" class="btn btn-secondary" id="btn-woke-now">Woke up now</button>
        </div>`;
    } else if (m.kind === "Meal") {
      fields = `
        ${renderCareChipRow("Meal", MEAL_TYPES, d.mealType, "data-care-meal")}
        ${renderCareChipRow("How much eaten", MEAL_AMOUNTS, d.amount, "data-care-amount")}
        <label class="care-field">What was served <input id="care-served" class="input" value="${esc(d.served || "")}" placeholder="Optional" /></label>`;
    } else {
      fields = renderCareChipRow("Potty", POTTY_RESULTS, d.result, "data-care-potty");
    }
    const batchAdjust = !editing && m.childIds.length > 1 ? `
      <div class="care-field">
        <div class="kicker">Adjust one child</div>
        ${m.childIds.map((id) => {
          const st = getStudent(id);
          const cd = m.perChild[id] || d;
          const current = m.kind === "Nap" ? cd.quality : m.kind === "Meal" ? cd.amount : cd.result;
          const values = m.kind === "Nap" ? NAP_QUALITIES : m.kind === "Meal" ? MEAL_AMOUNTS : POTTY_RESULTS;
          return `<div class="care-child-adjust"><strong>${esc(st ? st.name.split(" ")[0] : id)}</strong><div class="care-chips">${values.map((v) => `<button type="button" class="care-chip ${current === v ? "active" : ""}" data-care-child="${esc(id)}" data-care-child-val="${esc(v)}">${esc(v)}</button>`).join("")}</div></div>`;
        }).join("")}
      </div>` : "";
    return `
      <div class="modal-backdrop care-sheet-backdrop" data-close-modal>
        <div class="care-sheet" role="dialog" aria-modal="true" aria-label="${esc(m.kind)} details" onclick="event.stopPropagation()">
          <div class="care-sheet-head">
            <div>
              <div class="kicker">${editing ? "Edit care log" : "Quick log"}</div>
              <h2>${esc(m.kind)} · ${esc(names.join(", "))}</h2>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
          </div>
          ${fields}
          <label class="care-field">Note <input id="care-note" class="input" value="${esc(d.note || "")}" placeholder="Optional" /></label>
          ${editing ? `<label class="care-field">Time <input id="care-logged-at" class="input" type="time" value="${esc(d.loggedAt || d.start || clockValue())}" /></label>` : ""}
          ${batchAdjust}
          <div class="care-sheet-actions">
            ${editing ? `<button type="button" class="btn btn-secondary" id="btn-care-delete">${m.confirmDelete ? "Confirm delete" : "Delete"}</button>` : `<button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>`}
            <button type="button" class="btn btn-primary" id="btn-care-save">${editing ? "Save changes" : "Log " + esc(m.kind)}</button>
          </div>
        </div>
      </div>`;
  }
  function renderDailyCareFeed(roomId) {
    const today = localISO(new Date()).slice(0, 10);
    const rows = [];
    enrolledStudents().filter((s) => s.classroomId === roomId).forEach((s) => {
      (s.comments || []).forEach((c) => {
        if (c.seed || c.category !== "Care") return;
        if (String(c.dateISO || "").slice(0, 10) !== today) return;
        rows.push({ st: s, c: c });
      });
    });
    rows.sort((a, b) => String(b.c.dateISO).localeCompare(String(a.c.dateISO)));
    return `
      <section class="panel" id="daily-care-feed">
        <div class="panel-head">
          <div>
            <div class="kicker">${esc(roomId)} · Today</div>
            <div class="panel-title">Daily Feed</div>
            <div class="panel-sub">Tap a nap, meal, or potty entry to edit or delete it. Families see the same details.</div>
          </div>
        </div>
        <div class="care-feed-list">
          ${rows.length ? rows.map(({ st, c }) => `
            <button type="button" class="care-feed-item" data-edit-care="${esc(c.id)}">
              <span><strong>${esc(st.name.split(" ")[0])}</strong> · ${esc(c.text)}${c.edited ? ' <em class="care-edited">edited</em>' : ""}</span>
              <span class="mono">${esc((c.timestamp || "").split(" · ")[1] || "")}</span>
            </button>`).join("") : '<div class="hist-empty">No care logs yet today.</div>'}
        </div>
      </section>`;
  }
  function bindCareLogEvents() {
    document.querySelectorAll("[data-care-select]").forEach((b) => {
      b.onclick = () => {
        const id = b.getAttribute("data-care-select");
        const cur = state.careSelectedIds || [];
        state.careSelectedIds = cur.includes(id) ? cur.filter((x) => x !== id) : cur.concat([id]);
        render();
      };
    });
    document.querySelectorAll("[data-care-batch]").forEach((b) => {
      b.onclick = () => openCareSheet(b.getAttribute("data-care-batch"), state.careSelectedIds || []);
    });
    document.querySelectorAll("[data-edit-care]").forEach((b) => {
      b.onclick = () => {
        if (state.role === "parent") return;
        const found = findCareEntry(b.getAttribute("data-edit-care"));
        if (!found || found.entry.seed) return;
        const details = found.entry.details || blankCareDetails(found.entry.careKind || "Nap");
        details.loggedAt = clockValue(new Date(found.entry.dateISO));
        openCareSheet(details.kind || "Nap", [found.st.id], { id: found.entry.id, childId: found.st.id, details: details });
      };
    });
    const m = state.modal;
    if (!m || m.type !== "care-log") return;
    const syncFields = () => {
      const note = document.getElementById("care-note");
      const served = document.getElementById("care-served");
      const start = document.getElementById("care-start");
      const end = document.getElementById("care-end");
      const logged = document.getElementById("care-logged-at");
      if (note) m.details.note = note.value.trim();
      if (served) m.details.served = served.value.trim();
      if (start) m.details.start = start.value;
      if (end) m.details.end = end.value;
      if (logged) m.details.loggedAt = logged.value;
      m.childIds.forEach((id) => {
        m.perChild[id] = Object.assign({}, m.details, m.perChild[id] || {}, {
          note: m.details.note,
          served: m.details.served,
          start: m.details.start,
          end: m.details.end,
          mealType: m.details.mealType,
          loggedAt: m.details.loggedAt
        });
      });
    };
    document.querySelectorAll("[data-care-quality]").forEach((b) => { b.onclick = () => { syncFields(); m.details.quality = b.getAttribute("data-care-quality"); m.childIds.forEach((id) => { m.perChild[id].quality = m.details.quality; }); render(); }; });
    document.querySelectorAll("[data-care-meal]").forEach((b) => { b.onclick = () => { syncFields(); m.details.mealType = b.getAttribute("data-care-meal"); render(); }; });
    document.querySelectorAll("[data-care-amount]").forEach((b) => { b.onclick = () => { syncFields(); m.details.amount = b.getAttribute("data-care-amount"); m.childIds.forEach((id) => { m.perChild[id].amount = m.details.amount; }); render(); }; });
    document.querySelectorAll("[data-care-potty]").forEach((b) => { b.onclick = () => { syncFields(); m.details.result = b.getAttribute("data-care-potty"); m.childIds.forEach((id) => { m.perChild[id].result = m.details.result; }); render(); }; });
    document.querySelectorAll("[data-care-child]").forEach((b) => {
      b.onclick = () => {
        syncFields();
        const id = b.getAttribute("data-care-child");
        const val = b.getAttribute("data-care-child-val");
        if (!m.perChild[id]) m.perChild[id] = Object.assign({}, m.details);
        if (m.kind === "Nap") m.perChild[id].quality = val;
        else if (m.kind === "Meal") m.perChild[id].amount = val;
        else m.perChild[id].result = val;
        render();
      };
    });
    const woke = document.getElementById("btn-woke-now");
    if (woke) woke.onclick = () => { syncFields(); m.details.end = clockValue(); render(); };
    const save = document.getElementById("btn-care-save");
    if (save) save.onclick = () => { syncFields(); saveCareSheet(); };
    const del = document.getElementById("btn-care-delete");
    if (del) del.onclick = () => {
      if (!m.confirmDelete) { m.confirmDelete = true; render(); return; }
      deleteCareEntry(m.editChildId, m.editId);
    };
  }
  function catBadgeClass(cat) {
    return cat === "Win / Joy" ? "badge-ok" : cat === "Sensory" ? "badge-aurora" : cat === "Coaching" ? "badge-warn" : "badge-info";
  }
  function catLabel(cat) { return cat === "Win / Joy" ? "★ Win / Joy" : cat; }

  function renderHistoryList(entries, opts) {
    const o = opts || {};
    if (!entries.length) return '<div class="hist-empty">No entries yet' + (o.filter && o.filter !== "ALL" ? " in this category" : "") + '.</div>';
    return '<ol class="hist-list">' + entries.map((c, i) => `
      <li class="hist-item ${i === 0 ? 'is-latest' : ''}" data-comment-id="${esc(c.id)}" data-comment-cat="${esc(c.category)}" ${o.editable && !c.seed ? 'data-edit-care="' + esc(c.id) + '"' : ''}>
        <div class="hist-meta">
          <span class="badge ${catBadgeClass(c.category)}">${esc(catLabel(c.category))}</span>
          <time class="mono hist-stamp">${esc(c.timestamp)}</time>
          ${i === 0 ? '<span class="hist-latest">Latest</span>' : ''}
        </div>
        <div class="hist-text">${esc(c.text)}${c.edited ? ' <em class="care-edited">edited</em>' : ''}</div>
        <div class="hist-author">${esc(c.author)}${c.offline ? ' · logged offline' : ''}${o.editable && !c.seed ? ' · Tap to edit' : ''}</div>
      </li>`).join("") + '</ol>';
  }

  function renderStaffHistorySection(child) {
    const all = commentsFor(child, "staff");
    const f = state.historyFilter;
    const filtered = f === "ALL" ? all : all.filter((c) => c.category === f);
    const LIMIT = 3;
    const shown = state.historyShowAll ? filtered : filtered.slice(0, LIMIT);
    return `
      <section class="hist-section" id="comment-history" aria-label="Comments and Win History">
        <div class="hist-head">
          <div>
            <div class="kicker">Timeline · Newest First</div>
            <div class="hist-title">Comments &amp; Win History</div>
          </div>
          <span class="badge badge-neutral" id="hist-count-pill">${all.length} logged</span>
        </div>

        <form id="drawer-obs-form" class="hist-add">
          <select id="drawer-obs-cat" class="select hist-cat" aria-label="Entry category">
            ${COMMENT_CATEGORIES.map((c) => `<option value="${esc(c)}" ${state.drawerNoteCategory === c ? 'selected' : ''}>${esc(c)}</option>`).join("")}
          </select>
          <input id="drawer-obs-input" class="input hist-input" value="${esc(state.drawerNoteDraft)}" placeholder="Add a win, observation or note for ${esc(child.name.split(' ')[0])}..." aria-label="Log observation"/>
          <button type="submit" class="btn btn-primary btn-sm" id="btn-log-entry">Log Entry</button>
        </form>
        <div class="hist-hint">Every entry is saved with its date, time and your name. Earlier entries are never overwritten.</div>

        <div class="hist-toolbar">
          <div class="segmented hist-filters" role="group" aria-label="Filter history">
            ${["ALL"].concat(COMMENT_CATEGORIES).map((c) => `<button type="button" class="seg-btn ${f === c ? 'active' : ''}" data-hist-filter="${esc(c)}">${c === "ALL" ? "All" : esc(c)}</button>`).join("")}
          </div>
          ${filtered.length > LIMIT ? `<button type="button" class="btn btn-ghost btn-xs" data-hist-toggle>${state.historyShowAll ? 'Show Recent' : 'Show All (' + filtered.length + ')'}</button>` : ''}
        </div>

        <div class="hist-scroll">${renderHistoryList(shown, { filter: f, editable: true })}</div>
      </section>
    `;
  }

  function renderParentHistoryPanel(child, compact) {
    const all = commentsFor(child, "family");
    const LIMIT = 4;
    const shown = (compact && !state.historyShowAll) ? all.slice(0, LIMIT) : all;
    const first = child.name.split(" ")[0];
    return `
      <div class="panel hist-parent" id="parent-win-history">
        <div class="panel-head">
          <div>
            <div class="kicker">Wins &amp; Teacher Notes</div>
            <div class="panel-title">${esc(first)}'s Moments, Day by Day</div>
            <div class="panel-sub">Every win and note from the classroom, newest first, with date and time.</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <span class="badge badge-neutral">${all.length} shared</span>
            ${compact && all.length > LIMIT ? `<button type="button" class="btn btn-ghost btn-xs" data-hist-toggle>${state.historyShowAll ? 'Show Recent' : 'Show All (' + all.length + ')'}</button>` : ''}
          </div>
        </div>
        ${renderHistoryList(shown, {})}
      </div>
    `;
  }

  function parentThreadFor(child) {
    if (!state.parentMessagesByChild[child.id]) state.parentMessagesByChild[child.id] = [];
    return state.parentMessagesByChild[child.id];
  }
  function allowedParentChildIds() {
    if (state.currentUser && state.currentUser.role === "parent" && Array.isArray(state.currentUser.childIds)) {
      return state.currentUser.childIds;
    }
    return ["s-maya", "s-noah"];
  }

  function readinessBadge(r) {
    if (r === "Ahead of Pace") return '<span class="badge badge-ok">Ahead of Pace</span>';
    if (r === "Targeted Support") return '<span class="badge badge-warn">Targeted Support</span>';
    return '<span class="badge badge-info">On Track</span>';
  }

  function miniAvatar(src, alt, size) {
    const sz = size || "sz-52";
    return '<span class="mini-ring ' + sz + '"><img src="' + esc(src) + '" alt="' + esc(alt) + '" /></span>';
  }

  function signInAs(email, silent, passCheck) {
    const acct = allAccounts().find((a) => a.email.toLowerCase() === String(email || "").toLowerCase());
    if (!acct) {
      state.loginError = "Account not found. Use one of the 1-click access profiles below or enroll a new family.";
      render();
      return;
    }
    if (passCheck !== undefined && passCheck !== "" && passCheck !== acct.pass) {
      state.loginError = "Invalid email or password.";
      render();
      return;
    }
    if (!staffAppAllows(acct.role)) {
      state.loginError = "This app is for staff. Families use LR Check-In at the lobby.";
      render();
      return;
    }
    if (state.showDemoTour) closeDemoChooser(false);
    state.liveBackend = false;
    state.signedIn = true;
    state.currentUser = acct;
    cpExtra = null;
    state.weeklySchedule = cpDemoSchedule();
    state.role = acct.role;
    state.loginError = "";
    state.showBrandEditor = false;
    state.mobileNavOpen = false;
    state.spotlightChildId = null;
    if (acct.classroomId) state.teacherRoomId = acct.classroomId;
    if (acct.childId) state.parentChildId = acct.childId;
    if (!silent) toast("Signed in as " + acct.name);
    render();
  }


  // ==========================================================================
  // LIVE SUPABASE BACKEND INTEGRATION (Auth + RLS + Storage + Realtime)
  // ==========================================================================

  function formatShortTime(iso) {
    if (!iso) return null;
    try {
      return new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    } catch (_) {
      return null;
    }
  }

  function mapSupabaseChildToStudent(c, att, enr) {
    const base = (D.students || []).find((s) => s.id === c.legacy_code || s.name.toLowerCase() === String(c.full_name || "").toLowerCase());
    const fallback = buildNewStudentRecord({
      parentName: (enr && enr.parent_name) || (state.currentUser && state.currentUser.name) || "Family",
      parentEmail: (enr && enr.parent_email) || (state.currentUser && state.currentUser.email) || "",
      phone: (enr && enr.parent_phone) || "",
      emergencyContact: (enr && enr.emergency_contact) || "",
      childName: c.full_name || "Student",
      ageVal: String((c.age_label || "4").replace(/[^0-9]/g, "") || "4"),
      allergy: c.allergies || "None known",
      avatar: c.avatar_url || "./assets/avatars/mini-sprout.jpg"
    });
    const tpl = base ? structuredClone(base) : fallback;
    const isPending = c.enrollment_status === "pending";
    const checkedIn = !!(att && att.status === "checked_in");
    const checkedOut = !!(att && att.status === "checked_out");
    const checkInTime = att ? formatShortTime(att.check_in_at) : null;
    const checkOutTime = att ? formatShortTime(att.check_out_at) : null;
    const lastCare = isPending
      ? "Pending Admin Placement"
      : checkedIn
      ? "Checked in at " + (checkInTime || "today")
      : checkedOut
      ? "Checked out at " + (checkOutTime || "today")
      : "Placed in " + (c.classroom_id || "—") + " · Awaiting Check-In";

    return Object.assign(tpl, {
      id: c.id,
      dbId: c.id,
      enrollmentId: enr ? enr.id : null,
      legacyCode: c.legacy_code || null,
      name: c.full_name,
      firstName: c.first_name,
      age: c.age_label || tpl.age || "3 yrs",
      classroomId: c.classroom_id || null,
      requestedClassroomId: (enr && enr.requested_classroom_id) || tpl.requestedClassroomId || "C4",
      recommendedRoomId: enr ? recommendedRoomForAge(parseFloat(c.age_label || "") || tpl.ageVal || "3") : tpl.recommendedRoomId,
      placementReason: (enr && enr.notes && enr.notes.startsWith("Reason for placement: ") ? enr.notes.slice("Reason for placement: ".length).split(String.fromCharCode(10))[0] : "") || tpl.placementReason || "",
      enrollmentStatus: isPending ? "Pending Placement" : "Enrolled",
      photoConsent: c.photo_consent || "family_only",
      allergies: c.allergies || tpl.allergies || "None known",
      avatar: c.avatar_url || tpl.avatar || "./assets/avatars/mini-sprout.jpg",
      checkedIn,
      checkedOut,
      checkInTime,
      checkOutTime,
      lastCare,
      parentName: (enr && enr.parent_name) || tpl.parentName || "",
      parentEmail: (enr && enr.parent_email) || tpl.parentEmail || "",
      emergencyContact: (enr && enr.emergency_contact) || tpl.emergencyContact || "",
      careTimeline: [
        ...(checkInTime ? [{ time: checkInTime, type: "Arrival Check-In", note: "Checked in live via Little Roots Portal." }] : []),
        ...(checkOutTime ? [{ time: checkOutTime, type: "Pickup Check-Out", note: "Checked out live." }] : []),
        ...(Array.isArray(tpl.careTimeline) ? tpl.careTimeline : []),
      ],
      isLiveSupabase: true
    });
  }


  // ==========================================================================
  // FROST10 LIVE OPS SYNC — director ops, subsidy, messaging, one-day pickups,
  // staff timeclock/schedule and emergency alerts persist in Supabase when a
  // real account is signed in. localStorage stays the offline cache and the
  // store for the explicit Demo Tour (state.liveBackend === false).
  // ==========================================================================
  const LIVE_OPS_KEYS = {
    drills: DRILLS_KEY,
    staffCredentials: STAFF_CREDS_KEY,
    centerLicense: CENTER_LICENSE_KEY,
    mealCounts: MEALS_KEY,
    subsidyProfiles: SUBSIDY_KEY,
    messageThreads: MESSAGES_KEY,
    staffTimecards: STAFF_TIMECARDS_KEY,
    weeklySchedule: WEEKLY_SCHEDULE_KEY,
    emergencyAlerts: EMERGENCIES_KEY
  };
  let liveOpsHydrated = false;
  let liveOpsBaseline = null;
  let liveFamilyLinks = { links: [], guardians: [] };
  let livePickupRows = [];
  let opsWriteChain = Promise.resolve();
  let opsWritesPending = 0;
  let opsRefreshTimer = null;
  let livePollTimer = null;
  const opsIdMap = {}; // local temporary id -> database uuid

  function liveOpsActive() {
    return !!(state.liveBackend && window.LR_STORE);
  }

  function opsClone(v) {
    return v == null ? v : JSON.parse(JSON.stringify(v));
  }

  function resolveOpsId(id) {
    return opsIdMap[id] || id;
  }

  function queueOpsWrite(label, fn) {
    if (!liveOpsActive()) return;
    opsWritesPending++;
    opsWriteChain = opsWriteChain
      .then(() => fn())
      .catch((err) => {
        console.warn("Live sync (" + label + ") failed:", err && err.message ? err.message : err);
        if (typeof toast === "function") toast("Couldn't save " + label + " to the live database. Check your connection and try again.");
      })
      .then(() => {
        opsWritesPending--;
        if (opsWritesPending === 0) scheduleOpsRefresh(150);
      });
  }

  function scheduleOpsRefresh(delay) {
    if (!liveOpsActive()) return;
    clearTimeout(opsRefreshTimer);
    opsRefreshTimer = setTimeout(() => { refreshLiveOps(true); }, delay == null ? 350 : delay);
  }

  function cacheOpsLocal(field) {
    try { localStorage.setItem(LIVE_OPS_KEYS[field], JSON.stringify(state[field])); } catch (_) {}
  }

  function dbIdForStudent(sid) {
    const st = getStudent(sid);
    if (st && st.dbId) return st.dbId;
    return window.LR_STORE && window.LR_STORE.isUuid(sid) ? sid : null;
  }

  function guardianIdForChild(childId) {
    const link = (liveFamilyLinks.links || []).find((l) => l.child_id === childId);
    return link ? link.guardian_id : null;
  }

  function liveFamilyKeyForStudent(st) {
    if (!st) return "fam-unknown";
    const gid = st.dbId ? guardianIdForChild(st.dbId) : null;
    if (gid) return "g-" + gid;
    return legacyFamilyKeyForStudent(st);
  }

  function buildLiveFamilies() {
    const famMap = {};
    enrolledStudents().forEach((s) => {
      const fk = liveFamilyKeyForStudent(s);
      const gid = s.dbId ? guardianIdForChild(s.dbId) : null;
      const first = String(s.name || "").split(" ")[0];
      if (!famMap[fk]) {
        const last = String(s.name || "Family").split(" ").pop();
        const g = gid ? (liveFamilyLinks.guardians || []).find((x) => x.id === gid) : null;
        const parentName = (g && g.full_name) || s.parentName;
        famMap[fk] = {
          familyKey: fk,
          guardianId: gid,
          familyName: parentName ? (parentName + " (" + last + " Family)") : (last + " Family"),
          childNames: [first],
          acked: false,
          ackedAt: ""
        };
      } else if (!famMap[fk].childNames.includes(first)) {
        famMap[fk].childNames.push(first);
      }
    });
    return Object.values(famMap);
  }

  function applyLivePickups() {
    if (!liveOpsActive()) return;
    const today = todayIsoDate();
    (state.students || []).forEach((st) => {
      if (!st.dbId) return;
      const comp = ensureChildCompliance(st);
      const rows = livePickupRows.filter((p) => p.child_id === st.dbId);
      const permanent = rows.filter((p) => !p.one_day_only).map((p) => ({
        id: p.id,
        name: p.full_name,
        relation: p.relationship || "Authorized Pickup",
        phone: p.phone || "",
        initials: initialsOf(p.full_name),
        verifiedId: true
      }));
      const oneDay = rows
        .filter((p) => p.one_day_only && (!p.expires_on || p.expires_on >= today))
        .map((p) => ({
          id: p.id,
          name: p.full_name,
          relation: p.relationship || "Alternate Pickup",
          phone: p.phone || "",
          initials: initialsOf(p.full_name),
          verifiedId: false,
          oneDayOnly: true,
          expiresDate: p.expires_on || today,
          approvedVia: p.approved_via || "Parent Message"
        }));
      // Keep any locally added permanent pickups that are not in the database yet.
      // Live mode: the database is the only source of permanent pickups.
      comp.authorizedPickups = permanent.concat(oneDay);
      const gid = guardianIdForChild(st.dbId);
      if (gid) comp.familyKey = "g-" + gid;
    });
  }

  function opsSignature() {
    try {
      return JSON.stringify([state.drills, state.staffCredentials, state.centerLicense, state.mealCounts, state.subsidyProfiles,
        state.messageThreads, state.staffTimecards, state.weeklySchedule, state.emergencyAlerts,
        (state.students || []).map((s) => { const c = state.compliance && state.compliance.byChild[s.id]; return c ? c.authorizedPickups : null; })]);
    } catch (_) { return String(Date.now()); }
  }

  function modalHasFocus() {
    const ae = document.activeElement;
    if (!ae) return false;
    const tag = String(ae.tagName || "").toLowerCase();
    return (tag === "input" || tag === "textarea" || tag === "select") && !!ae.closest("#modal-root");
  }

  let liveOpsInFlight = false;
  async function refreshLiveOps(fromRealtime) {
    if (!liveOpsActive() || liveOpsInFlight) return;
    if (opsWritesPending > 0 && fromRealtime) { scheduleOpsRefresh(400); return; }
    liveOpsInFlight = true;
    const S = window.LR_STORE;
    const before = opsSignature();
    const scheduleRevision = cpRevision;
    try {
      const safe = (p, fallback) => p.then((v) => v, () => fallback);
      const [drills, creds, lic, meals, subsidy, threads, cards, sched, alerts, pickups, fam] = await Promise.all([
        safe(S.loadOpsDrills(), null),
        safe(S.loadCredentialProfiles(), null),
        safe(S.loadCenterLicenseRow(), null),
        safe(S.loadCenterMealCounts(todayIsoDate()), null),
        safe(S.loadSubsidyData(), null),
        safe(S.loadThreadMessages(), null),
        safe(S.loadTimecards(), null),
        safe(S.loadScheduleCells(), null),
        safe(S.loadEmergencyData(), null),
        safe(S.loadPickupRecords(), null),
        safe(S.loadFamilyLinks(), null)
      ]);
      const coverExtra = state.role === "admin" ? await Promise.all([
        safe(S.loadStaff(), null),
        safe(S.loadStaffCredentials(), null)
      ]) : null;
      if (!liveOpsActive()) return;
      if (state.role === "admin" && coverExtra) {
        cpExtra = {
          staff: coverExtra[0] || (cpExtra && cpExtra.staff) || [],
          credentials: coverExtra[1] || (cpExtra && cpExtra.credentials) || []
        };
      } else cpExtra = null;
      if (fam) liveFamilyLinks = fam;
      if (drills) state.drills = drills;
      if (creds && creds.length) state.staffCredentials = creds;
      if (lic) state.centerLicense = Object.assign(defaultCenterLicense(), lic);
      if (meals) state.mealCounts = Object.assign(defaultMealCounts(), meals, { today: Object.assign(defaultMealCounts().today, meals.today), monthToDate: Object.assign(defaultMealCounts().monthToDate, meals.monthToDate) });
      if (subsidy) {
        // Live subsidy map is keyed by database child id; demo defaults keyed by legacy codes are not shown as live data.
        const map = {};
        Object.keys(subsidy).forEach((cid) => {
          map[cid] = subsidy[cid];
          const st = (state.students || []).find((s) => s.dbId === cid);
          if (st && st.legacyCode) map[st.legacyCode] = subsidy[cid];
        });
        state.subsidyProfiles = map;
      }
      if (threads) state.messageThreads = threads;
      if (cards && cards.length) state.staffTimecards = cards;
      const keepSchedule = cpSaving > 0 || scheduleRevision !== cpRevision;
      if (sched && !keepSchedule) state.weeklySchedule = sched;
      if (alerts) {
        state.emergencyAlerts = alerts.map((a) => Object.assign({}, a, { id: a.id }));
      }
      if (pickups) { livePickupRows = pickups; livePickupRowsLoaded = true; }
      if (state.role === "parent" && state.currentUser && state.currentUser.guardianId) {
        // Parent sees only their own acknowledgement row; key it to their guardian.
      }
      applyLivePickups();
      Object.keys(LIVE_OPS_KEYS).forEach(cacheOpsLocal);
      liveOpsHydrated = true;
      liveOpsBaseline = opsClone({
        drills: state.drills, staffCredentials: state.staffCredentials, centerLicense: state.centerLicense,
        mealCounts: state.mealCounts, subsidyProfiles: state.subsidyProfiles, messageThreads: state.messageThreads,
        staffTimecards: state.staffTimecards, weeklySchedule: state.weeklySchedule, emergencyAlerts: state.emergencyAlerts
      });
      const after = opsSignature();
      if (!fromRealtime || (before !== after && !modalHasFocus())) render();
    } catch (err) {
      console.warn("Live ops refresh failed:", err);
    } finally {
      liveOpsInFlight = false;
    }
  }

  function startLiveOpsPolling() {
    if (livePollTimer) return;
    livePollTimer = setInterval(() => {
      if (!liveOpsActive() || document.hidden) return;
      hydrateFromSupabase();
    }, 12000);
  }

  function stopLiveOpsPolling() {
    if (livePollTimer) { clearInterval(livePollTimer); livePollTimer = null; }
  }

  // ---- save hooks: called by the existing saveX helpers after the local cache write ----
  function liveAfterSave(field, value) {
    if (!liveOpsActive() || !liveOpsHydrated) return;
    const base = liveOpsBaseline || {};
    const S = window.LR_STORE;
    if (field === "drills") {
      (value || []).forEach((d) => {
        if (S.isUuid(d.id) || opsIdMap[d.id] || d._queued) return;
        d._queued = true;
        const localId = d.id;
        queueOpsWrite("drill log", async () => {
          const row = await S.insertOpsDrill(d);
          if (row && row.id) opsIdMap[localId] = row.id;
        });
      });
    } else if (field === "staffCredentials") {
      const prev = base.staffCredentials || [];
      (value || []).forEach((c) => {
        const p = prev.find((x) => x.id === c.id);
        if (!p || JSON.stringify(p) !== JSON.stringify(c)) queueOpsWrite("staff credential", () => S.saveCredentialProfile(c));
      });
    } else if (field === "centerLicense") {
      queueOpsWrite("center license", () => S.saveCenterLicenseRow(value));
    } else if (field === "mealCounts") {
      const snap = opsClone(value);
      snap.date = todayIsoDate();
      queueOpsWrite("meal counts", () => S.saveCenterMealCounts(snap));
    } else if (field === "subsidyProfiles") {
      const prev = base.subsidyProfiles || {};
      Object.keys(value || {}).forEach((sid) => {
        const cur = value[sid];
        const old = prev[sid];
        if (old && JSON.stringify(old) === JSON.stringify(cur)) return;
        const cid = dbIdForStudent(sid) || (S.isUuid(sid) ? sid : null);
        if (!cid) return;
        const profileChanged = !old || old.funded !== cur.funded || old.certificateId !== cur.certificateId ||
          Number(old.authorizedWeeklyHrs) !== Number(cur.authorizedWeeklyHrs) || old.programLabel !== cur.programLabel;
        if (profileChanged) queueOpsWrite("subsidy profile", () => S.saveSubsidyProfileRow(cid, cur));
        const oldLogs = (old && old.logs) || [];
        const newLogs = (cur.logs || []).filter((l) => !l.id && !oldLogs.some((o) => JSON.stringify(o) === JSON.stringify(l)));
        // Logs appended by the UI have no id; match by position against the previous list as well.
        const appended = (cur.logs || []).slice(oldLogs.length).filter((l) => !l.id);
        const toInsert = appended.length ? appended : newLogs;
        toInsert.forEach((l) => { l.id = "pending"; queueOpsWrite("subsidy hours", () => S.insertSubsidyHourLog(cid, l)); });
      });
    } else if (field === "staffTimecards") {
      const prev = base.staffTimecards || [];
      (value || []).forEach((t) => {
        const p = prev.find((x) => x.id === t.id);
        if (!p || JSON.stringify(p) !== JSON.stringify(t)) queueOpsWrite("staff timecard", () => S.saveTimecard(t));
      });
    } else if (field === "weeklySchedule") {
      const prev = base.weeklySchedule || {};
      Object.keys(value || {}).forEach((day) => {
        Object.keys(value[day] || {}).forEach((rid) => {
          (value[day][rid] || []).forEach((cell, idx) => {
            const p = prev[day] && prev[day][rid] && prev[day][rid][idx];
            if (!p || JSON.stringify(p) !== JSON.stringify(cell)) {
              const snap = opsClone(cell);
              queueOpsWrite("weekly schedule", () => S.saveScheduleCell(day, rid, idx, snap));
            }
          });
        });
      });
    }
    if (liveOpsBaseline) liveOpsBaseline[field] = opsClone(value);
  }

  let hydrateInFlight = false;
  async function hydrateFromSupabase() {
    if (!window.LR_STORE || !state.liveBackend) return;
    if (hydrateInFlight) { hydratePending = true; return; }
    hydrateInFlight = true;
    const hydrateUser = state.currentUser && state.currentUser.id;
    try {
      const [children, enrollments, attendance, custodyAlerts, incidents, medications, photos] = await Promise.all([
        window.LR_STORE.loadChildren(),
        window.LR_STORE.loadEnrollments().catch(() => []),
        window.LR_STORE.loadAttendance().catch(() => []),
        window.LR_STORE.loadCustodyAlerts().catch(() => []),
        window.LR_STORE.loadIncidents().catch(() => []),
        window.LR_STORE.loadMedications().catch(() => []),
        window.LR_STORE.loadPhotos().catch(() => []),
      ]);

      const attByChild = new Map();
      for (const a of attendance) {
        if (!attByChild.has(a.child_id)) attByChild.set(a.child_id, a);
      }
      const enrByChild = new Map();
      for (const e of enrollments) {
        if (!enrByChild.has(e.child_id)) enrByChild.set(e.child_id, e);
      }

      // Strictly populate ONLY rows permitted by Postgres RLS!
      state.students = children.map((c) => mapSupabaseChildToStudent(c, attByChild.get(c.id), enrByChild.get(c.id)));
      recomputeClassroomCounts();

      // Ensure parentChildId points to a valid child belonging to this parent
      if (state.role === "parent") {
        const ids = state.students.map((s) => s.id);
        if (state.currentUser) {
          state.currentUser.childIds = ids;
          state.currentUser.childId = ids[0] || null;
        }
        if (!ids.includes(state.parentChildId)) {
          state.parentChildId = ids[0] || null;
        }
      }

      if (!state.liveBackend || (state.currentUser && state.currentUser.id) !== hydrateUser) return;
      // Map custody alerts, incidents, medications into state.compliance
      if (!state.compliance) state.compliance = { byChild: {}, incidentLogs: [], medLogs: [], billing: {} };
      applyLiveSafetyCustody(custodyAlerts);
      applyLivePins();
      await refreshLiveSafety(false);
      if (!state.liveBackend || (state.currentUser && state.currentUser.id) !== hydrateUser) return;
      state.compliance.incidentLogs = incidents.map((i) => ({
        id: i.id,
        studentId: i.child_id,
        classroomId: i.classroom_id,
        type: i.incident_type,
        severity: i.severity,
        note: i.description,
        action: i.action_taken,
        time: formatShortTime(i.occurred_at) || "Today",
        loggedBy: i.logged_by_name || "Staff",
        parentSigned: !!i.parent_signed,
        signedBy: i.parent_signature_name || "",
        signedAt: i.parent_signed_at ? formatShortTime(i.parent_signed_at) : ""
      }));
      state.compliance.medLogs = medications.map((m) => ({
        id: m.id,
        studentId: m.child_id,
        classroomId: m.classroom_id,
        medName: m.medication_name,
        dose: m.dosage,
        schedule: m.schedule || "",
        note: m.notes || "",
        time: formatShortTime(m.administered_at) || "Today",
        loggedBy: m.administered_by_name || "RN",
        parentSigned: !!m.parent_signed,
        signedBy: m.parent_signature_name || "",
        signedAt: m.parent_signed_at ? formatShortTime(m.parent_signed_at) : ""
      }));

      // Map live photos from Supabase Storage
      if (false && photos.length > 0) {
        state.photos = photos.map((p) => ({
          id: p.id,
          sample: false,
          src: p.signed_url || p.storage_path,
          scope: p.is_group_photo ? "room" : "child",
          childId: (p.tagged_child_ids && p.tagged_child_ids[0]) || null,
          taggedChildIds: p.tagged_child_ids || [],
          roomId: p.classroom_id || "C4",
          tag: p.is_group_photo ? "Classroom Group" : "Learning Moment",
          note: p.caption || "",
          teacher: p.uploaded_by_name || "Teacher",
          iso: p.created_at,
          stamp: formatShortTime(p.created_at) || "Today"
        }));
      }

      render();
      await refreshLiveOps(true);
      await refreshLiveRecords();
    } catch (err) {
      console.error("Supabase hydrate error:", err);
    } finally {
      hydrateInFlight = false;
      if (hydratePending && state.liveBackend) {
        hydratePending = false;
        setTimeout(() => hydrateFromSupabase(), 0);
      }
    }
  }

  async function signInLive(email, password) {
    if (!window.LR_STORE) {
      state.loginError = "Live backend SDK failed to load. Refresh and try again.";
      render();
      return;
    }
    state.loginBusy = true;
    state.loginError = "";
    render();
    try {
      const { profile } = await window.LR_STORE.signIn(email, password);
      if (!profile) throw new Error("Account profile not found.");
      if (!staffAppAllows(profile.role)) {
        try { await window.LR_STORE.signOut(); } catch (_) {}
        throw new Error("This app is for staff. Families use LR Check-In at the lobby.");
      }
      state.liveBackend = true;
      state.signedIn = true;
      state.role = profile.role;
      state.currentUser = {
        id: profile.id,
        email: profile.email,
        role: profile.role,
        name: profile.full_name,
        title: profile.title || profile.role,
        classroomId: (profile.assignedClassrooms && profile.assignedClassrooms[0]) || "C4",
        assignedClassrooms: profile.assignedClassrooms || [],
        isFloater: !!profile.isFloater,
        childIds: [],
        childId: null,
      };
      if (profile.role === "teacher" && state.currentUser.classroomId) {
        state.teacherRoomId = state.currentUser.classroomId;
      }
      beginLiveSafetySession();
      state.loginBusy = false;
      state.loginError = "";
      await hydrateFromSupabase();
      window.LR_STORE.subscribeLive((table) => {
        if (["messages", "authorized_pickups", "emergency_alerts", "emergency_acknowledgements"].includes(table)) scheduleOpsRefresh(250);
        if (["custody_alerts", "release_logs", "activity_feed", "pin_lockouts"].includes(table)) {
          refreshLiveSafety(true);
          return;
        }
        hydrateFromSupabase();
      });
      startLiveOpsPolling();
      toast("Signed in live as " + profile.full_name);
    } catch (err) {
      const demoAcct = allAccounts().find((a) => a.email.toLowerCase() === String(email || "").toLowerCase() && a.pass === password);
      if (demoAcct) {
        state.loginBusy = false;
        signInAs(demoAcct.email, false, password);
        return;
      }
      state.loginBusy = false;
      state.loginError = (err && err.message) ? err.message : "Sign-in failed. Check your email and password.";
      render();
    }
  }

  // ==========================================================================
  // FROST11 LIVE RECORDS — family kiosk PINs, tuition billing, RN logs,
  // teacher comments and photo moments persist in Supabase for signed-in
  // accounts. Demo Tour (state.liveBackend === false) keeps localStorage.
  // ==========================================================================
  let liveRecordsInFlight = false;
  let livePinByChild = {};

  function chicagoStamp(iso) {
    if (!iso) return "";
    try {
      const d = new Date(iso);
      const day = d.toLocaleDateString("en-US", { timeZone: "America/Chicago", month: "short", day: "numeric" });
      const today = new Date().toLocaleDateString("en-US", { timeZone: "America/Chicago", month: "short", day: "numeric" });
      const t = d.toLocaleTimeString("en-US", { timeZone: "America/Chicago", hour: "numeric", minute: "2-digit" });
      return (day === today ? "Today" : day) + " · " + t;
    } catch (_) { return ""; }
  }

  function applyLivePins() {
    if (!liveOpsActive() || !state.compliance) return;
    Object.keys(state.compliance.byChild || {}).forEach((id) => {
      state.compliance.byChild[id].kioskPin = "";
    });
    (state.students || []).forEach((st) => {
      if (!st.dbId) return;
      const comp = ensureChildCompliance(st);
      comp.kioskPin = state.role === "parent" ? (livePinByChild[st.dbId] || "Not set") : "";
    });
  }

  function buildLiveBillingFamilies(rows) {
    const fams = [];
    const byGid = {};
    (rows || []).forEach((b) => {
      const st = (state.students || []).find((s) => s.dbId === b.child_id);
      const gid = b.guardian_id || (st ? guardianIdForChild(st.dbId) : null) || ("child-" + b.child_id);
      if (!byGid[gid]) {
        const kids = (state.students || []).filter((s) => s.dbId && guardianIdForChild(s.dbId) === gid);
        const f = {
          familyKey: "g-" + gid,
          guardianId: b.guardian_id || null,
          familyName: b.family_name || ((st && st.parentName) ? st.parentName + " Family" : "Family"),
          childIds: kids.map((s) => s.id).concat(st && !kids.length ? [st.id] : []),
          childrenLabel: kids.length ? kids.map((s) => s.name + " (" + (s.classroomId || "Pending") + ")").join(", ") : (st ? st.name + " (" + (st.classroomId || "Pending") + ")" : ""),
          planName: "Full-Time Academy Plan (5 Days/Wk)",
          monthlyAmount: 0,
          autopayEnabled: true,
          autopayMethod: "Manual Invoice",
          status: "Due",
          lateFees: [],
          receipts: [],
          _hasPlan: false
        };
        byGid[gid] = f;
        fams.push(f);
      }
      const f = byGid[gid];
      if (b.funding_type === "late_pickup_fee") {
        const childName = st ? st.name : "Child";
        f.lateFees.push({
          id: b.id,
          date: chicagoStamp(b.created_at),
          childName,
          minutes: b.late_minutes || 12,
          amount: Math.round((Number(b.tuition_cents) || 0) / 100),
          pickedUpBy: b.picked_up_by || "",
          note: b.note || "Late Pickup"
        });
        return;
      }
      if (!f._hasPlan) {
        f._hasPlan = true;
        f.familyName = b.family_name || f.familyName;
        f.planName = b.plan_name || f.planName;
        f.monthlyAmount = Math.round((Number(b.tuition_cents) || 0) / 100);
        f.autopayEnabled = b.autopay_enabled !== false;
        f.autopayMethod = b.autopay_method || (f.autopayEnabled ? "Autopay" : "Manual Invoice");
        f.status = b.status === "paid" ? "Paid" : (f.autopayEnabled ? "Autopay Active" : "Due");
        f.receipts = Array.isArray(b.receipts) ? b.receipts : [];
      }
    });
    // Families with children but no billing row yet still appear, with no charges.
    (state.students || []).forEach((st) => {
      if (!st.dbId || isPendingStudent(st)) return;
      const gid = guardianIdForChild(st.dbId);
      if (!gid || byGid[gid]) return;
      const f = {
        familyKey: "g-" + gid, guardianId: gid,
        familyName: (st.parentName || st.name) + " Family",
        childIds: [st.id], childrenLabel: st.name + " (" + (st.classroomId || "Pending") + ")",
        planName: "Full-Time Academy Plan (5 Days/Wk)", monthlyAmount: 0,
        autopayEnabled: false, autopayMethod: "Manual Invoice", status: "Due", lateFees: [], receipts: []
      };
      byGid[gid] = f;
      fams.push(f);
    });
    fams.forEach((f) => {
      if (f.lateFees.length) f.status = "Late Fee Pending";
      delete f._hasPlan;
    });
    return fams;
  }

  function mapLiveRnLogs(incidents, medications) {
    const nameOf = (cid) => { const s = (state.students || []).find((x) => x.dbId === cid); return s ? s : null; };
    const out = [];
    (incidents || []).forEach((i) => {
      const s = nameOf(i.child_id);
      const desc = String(i.description || "");
      const area = (desc.match(/Body area: ([^.\n]+)/) || [])[1] || "";
      const care = (desc.match(/Care: ([^.\n]+)/) || [])[1] || i.action_taken || "";
      const note = (desc.match(/Note: ([\s\S]*)$/) || [])[1] || (area ? "" : desc);
      out.push({
        id: i.id, kind: "booboo", childId: s ? s.id : i.child_id, childName: s ? s.name : "Child",
        classroomId: i.classroom_id || (s ? s.classroomId : ""),
        bodyArea: area || "—", incidentType: i.incident_type || "Incident",
        careGiven: care ? care.split(", ") : [], note: note || "",
        loggedBy: i.logged_by_name || "Staff", loggedAt: chicagoStamp(i.occurred_at || i.created_at),
        signed: !!i.parent_signed, signedBy: i.parent_signature_name || (i.parent_signed ? "Parent" : null),
        signedAt: i.parent_signed_at ? chicagoStamp(i.parent_signed_at) : null,
        _sort: i.occurred_at || i.created_at
      });
    });
    (medications || []).forEach((m) => {
      const s = nameOf(m.child_id);
      out.push({
        id: m.id, kind: "med", childId: s ? s.id : m.child_id, childName: s ? s.name : "Child",
        classroomId: m.classroom_id || (s ? s.classroomId : ""),
        medName: m.medication_name, dosage: m.dosage, timeAdmin: formatShortTime(m.administered_at) || "",
        staffInitials: initialsOf(m.administered_by_name || "RN"),
        loggedBy: m.administered_by_name || "RN", loggedAt: chicagoStamp(m.administered_at || m.created_at),
        signed: !!m.parent_signed, signedBy: m.parent_signature_name || (m.parent_signed ? "Parent" : null),
        signedAt: m.parent_signed_at ? chicagoStamp(m.parent_signed_at) : null,
        _sort: m.administered_at || m.created_at
      });
    });
    out.sort((a, b) => String(b._sort).localeCompare(String(a._sort)));
    return out;
  }

  function applyLiveComments(rows) {
    (state.students || []).forEach((st) => {
      if (!Array.isArray(st.comments)) st.comments = [];
      // Live accounts show seed history plus database comments only (no device-local entries).
      st.comments = st.comments.filter((c) => c.seed);
      (rows || []).filter((r) => r.child_id === st.dbId).forEach((r) => {
        const d = new Date(r.created_at);
        st.comments.push({
          id: r.id, dateISO: localISO(d), timestamp: formatStamp(d), author: r.author_name || "Little Roots Staff",
          category: r.category || "Win / Joy", text: r.body, visibility: r.visibility || "family", seed: false, offline: false
        });
      });
      sortComments(st);
      refreshWinState(st);
    });
  }

  function mapLivePhoto(p) {
    const tagged = p.tagged_child_ids || [];
    const child = tagged.length ? (state.students || []).find((s) => s.dbId === tagged[0]) : null;
    return {
      id: p.id, sample: false, live: true,
      src: p.signed_url || p.storage_path,
      scope: p.is_group_photo ? "room" : "child",
      childId: p.is_group_photo ? null : (child ? child.id : (tagged[0] || null)),
      taggedChildIds: tagged,
      roomId: p.classroom_id || "C4",
      tag: p.moment_tag || (p.is_group_photo ? "Classroom Group" : "Learning Moment"),
      note: p.caption || "",
      teacher: p.uploaded_by_name || "Teacher",
      iso: p.created_at,
      stamp: chicagoStamp(p.created_at) || "Today"
    };
  }

  async function refreshLiveRecords() {
    if (!liveOpsActive() || liveRecordsInFlight) return;
    liveRecordsInFlight = true;
    const S = window.LR_STORE;
    const safe = (p, fallback) => p.then((v) => v, () => fallback);
    try {
      const [pins, billing, comments, incidents, meds, photos] = await Promise.all([
        state.role === "parent" ? safe(S.listFamilyKioskPins(), null) : Promise.resolve([]),
        safe(S.loadBillingRows(), null),
        safe(S.loadTeacherComments(), null),
        safe(S.loadIncidents(), null),
        safe(S.loadMedications(), null),
        safe(S.loadPhotos(), null)
      ]);
      if (!liveOpsActive()) return;
      if (pins) {
        livePinByChild = {};
        if (state.role === "parent") pins.forEach((r) => { livePinByChild[r.child_id] = r.pin_display; });
        applyLivePins();
      }
      if (!state.compliance) state.compliance = loadComplianceStore();
      if (billing) state.compliance.billingFamilies = buildLiveBillingFamilies(billing);
      if (incidents && meds) state.compliance.rnLogs = mapLiveRnLogs(incidents, meds);
      if (comments) {
        liveCubbyRows = comments.filter((r) => r.category === "Completed Work" && parseCubbyWork(r.body));
        applyLiveComments(comments);
      }
      if (photos) {
        const live = photos.map(mapLivePhoto);
        state.photos = live.concat(seedSamplePhotos());
      }
      if (!modalHasFocus()) render();
    } catch (err) {
      console.warn("Live records refresh failed:", err);
    } finally {
      liveRecordsInFlight = false;
    }
  }

  async function completeVerifiedCheckOutLive(modalObj) {
    const st = getStudent(modalObj.childId);
    if (!st || !st.dbId || modalObj.busy || isCheckoutLocked(modalObj)) return;
    const comp = ensureChildCompliance(st);
    const pk = selectedCheckoutPickup(st, modalObj);
    if (!pk) {
      modalObj.error = "Choose an authorized pickup adult for this child.";
      render();
      return;
    }
    const enteredPin = String(modalObj.pinInput || "").trim();
    if (!/^[0-9]{4}$/.test(enteredPin)) {
      modalObj.error = "Enter the 4-digit family Kiosk PIN.";
      render();
      return;
    }
    const pkLabel = pk ? (pk.name + " (" + pk.relation + ")") : "Authorized Guardian";
    const isLate = !!modalObj.simulateLate;
    let res;
    modalObj.busy = true;
    updateKeypadDisplay(modalObj);
    try {
      res = await window.LR_STORE.checkoutWithKioskPin(st.dbId, enteredPin, pkLabel, isLate);
    } catch (err) {
      modalObj.busy = false;
      modalObj.error = "Check-out could not be saved: " + (err.message || err);
      render();
      return;
    }
    modalObj.busy = false;
    modalObj.pinInput = "";
    if (!res || !res.verified) {
      if (res && res.locked) {
        modalObj.lockedUntil = res.locked_until ? new Date(res.locked_until).getTime() : Date.now() + 600000;
        modalObj.error = "Check-out is locked after 5 incorrect PIN attempts. The director has been alerted. Try again after " +
          (formatShortTime(new Date(modalObj.lockedUntil).toISOString()) || "10 minutes") + ".";
      } else {
        const remaining = res && typeof res.remaining === "number" ? res.remaining : null;
        modalObj.error = "4-digit Kiosk PIN does not match." + (remaining !== null ? " " + remaining + " attempt" + (remaining === 1 ? "" : "s") + " remaining." : "");
      }
      render();
      return;
    }
    if (state.modal === modalObj) state.modal = null;
    const stamp = formatShortTime(res.check_out_at) || nowTimeLabel();
    state.releaseLogs.unshift({
      time: stamp,
      child: st.name + " (" + st.classroomId + ")",
      childId: st.id,
      pickedUpBy: pkLabel + " · PIN ✓",
      releasedBy: authorName(),
      status: isLate ? "Late (+12m · $12)" : "Authorized"
    });
    toast(st.name + " checked out to " + (pk ? pk.name : "Guardian") + " (PIN ✓)" + (isLate ? " · $12 late fee added to Tuition Ledger" : ""));
    await hydrateFromSupabase();
  }

  async function submitRnModalLive(m) {
    const st = getStudent(m.childId);
    if (!st || !st.dbId) { submitRnModal(m); return; }
    const S = window.LR_STORE;
    try {
      if (m.tab === "med") {
        await S.saveMedication({
          childId: st.dbId,
          classroomId: st.classroomId,
          medicationName: String(m.medName || "").trim() || "Children's Tylenol",
          dosage: String(m.dosage || "").trim() || "5 mL",
          schedule: String(m.timeAdmin || "").trim(),
          administeredByName: authorName() + (m.staffInitials ? " (" + String(m.staffInitials).trim() + ")" : ""),
          notes: ""
        });
      } else {
        const care = Array.isArray(m.careGiven) && m.careGiven.length ? m.careGiven.slice() : ["Rest & Comfort"];
        const note = String(m.note || "").trim();
        await S.saveIncident({
          childId: st.dbId,
          classroomId: st.classroomId,
          incidentType: m.incidentType || "Bump/Scrape",
          severity: "minor",
          description: "Body area: " + (m.bodyArea || "Knee") + ". Care: " + care.join(", ") + "." + (note ? " Note: " + note : ""),
          actionTaken: care.join(", "),
          loggedByName: authorName()
        });
      }
    } catch (err) {
      toast("Could not save RN report: " + (err.message || err));
      return;
    }
    state.modal = null;
    toast((m.tab === "med" ? "Medication logged" : "RN Boo-Boo report sent") + " for " + st.name + " · Live in Parent Portal");
    await hydrateFromSupabase();
  }

  async function signRnReportLive(reportId) {
    const rep = (state.compliance.rnLogs || []).find((r) => r.id === reportId);
    if (!rep || rep.signed) return;
    const signer = (state.currentUser && state.currentUser.name) || "Parent Guardian";
    try {
      if (rep.kind === "med") await window.LR_STORE.signMedication(reportId, signer);
      else await window.LR_STORE.signIncident(reportId, signer);
    } catch (err) {
      toast("Could not save signature: " + (err.message || err));
      return;
    }
    rep.signed = true;
    rep.signedBy = signer;
    rep.signedAt = chicagoStamp(new Date().toISOString());
    rememberSignedRn(rep);
    render();
    toast("Signed & acknowledged by " + signer);
    await hydrateFromSupabase();
  }

  function rememberSignedRn(rep) {
    if (!Array.isArray(state.recentlySignedRn)) state.recentlySignedRn = [];
    state.recentlySignedRn = [Object.assign({}, rep)].concat(state.recentlySignedRn.filter((r) => r.id !== rep.id));
  }

  async function resetKioskPinLive(childId) {
    const st = getStudent(childId);
    if (!st || !st.dbId) return;
    const next = window.prompt("Choose a new 4-digit Kiosk PIN for your family:", "");
    if (next == null) return;
    const pin = String(next).trim();
    if (!/^[0-9]{4}$/.test(pin)) { toast("PIN must be exactly 4 digits."); return; }
    try {
      await window.LR_STORE.setFamilyKioskPin(st.dbId, pin);
      if (state.role === "parent") {
        const comp = ensureChildCompliance(st);
        (state.students || []).forEach((other) => {
          const c = ensureChildCompliance(other);
          if (other.id === st.id || c.familyKey === comp.familyKey) {
            livePinByChild[other.dbId] = pin;
            c.kioskPin = pin;
          }
        });
        render();
      }
      toast("Kiosk PIN updated for your family");
      await refreshLiveRecords();
    } catch (err) {
      toast("Could not update PIN: " + (err.message || err));
    }
  }

  async function postPhotoDraftLive() {
    const d = state.photoDraft;
    if (!d.items.length) { toast("Take or choose a photo first."); return; }
    const target = d.target || defaultPhotoTarget();
    const isRoom = target.indexOf("room:") === 0;
    const child = isRoom ? null : getStudent(target);
    const roomId = isRoom ? target.slice(5) : (child ? child.classroomId : state.teacherRoomId);
    const tagged = isRoom
      ? (state.students || []).filter((s) => s.classroomId === roomId && s.dbId).map((s) => s.dbId)
      : (child && child.dbId ? [child.dbId] : []);
    try {
      for (const it of d.items) {
        await window.LR_STORE.uploadMomentPhoto({
          dataUrl: it.dataUrl, classroomId: roomId, caption: (d.note || "").trim().slice(0, 140),
          tag: d.tag || "", isGroupPhoto: isRoom, taggedChildIds: tagged, uploadedByName: authorName()
        });
      }
    } catch (err) {
      toast(err.message || "Photo could not be posted.");
      return;
    }
    const who = isRoom ? "the whole " + roomId + " classroom" : (child ? child.name : "child");
    state.photoDraft = { items: [], target, tag: d.tag, note: "", busy: false };
    state.photoScrollPending = true;
    toast("Posted " + d.items.length + " photo" + (d.items.length > 1 ? "s" : "") + " for " + who + " · Live in Parent Portal");
    await refreshLiveRecords();
  }

  async function removePhotoLive(id) {
    try {
      await window.LR_STORE.deletePhoto(id);
      if (state.modal && state.modal.type === "photo-lightbox") state.modal = null;
      toast("Photo removed");
      await refreshLiveRecords();
    } catch (err) {
      toast("Could not remove photo: " + (err.message || err));
    }
  }

  // Auto-restore persisted Supabase session on page load
  (async function restoreLiveSession() {
    if (!window.LR_STORE) return;
    try {
      const sess = await window.LR_STORE.getSession();
      if (!sess) return;
      const profile = await window.LR_STORE.getProfile();
      if (!profile) return;
      if (!staffAppAllows(profile.role)) {
        try { await window.LR_STORE.signOut(); } catch (_) {}
        return;
      }
      state.liveBackend = true;
      state.signedIn = true;
      state.role = profile.role;
      state.currentUser = {
        id: profile.id,
        email: profile.email,
        role: profile.role,
        name: profile.full_name,
        title: profile.title || profile.role,
        classroomId: (profile.assignedClassrooms && profile.assignedClassrooms[0]) || "C4",
        assignedClassrooms: profile.assignedClassrooms || [],
        isFloater: !!profile.isFloater,
        childIds: [],
        childId: null,
      };
      if (profile.role === "teacher" && state.currentUser.classroomId) {
        state.teacherRoomId = state.currentUser.classroomId;
      }
      beginLiveSafetySession();
      await hydrateFromSupabase();
      window.LR_STORE.subscribeLive((table) => {
        if (["messages", "authorized_pickups", "emergency_alerts", "emergency_acknowledgements"].includes(table)) scheduleOpsRefresh(250);
        if (["custody_alerts", "release_logs", "activity_feed", "pin_lockouts"].includes(table)) {
          refreshLiveSafety(true);
          return;
        }
        hydrateFromSupabase();
      });
      startLiveOpsPolling();
    } catch (_) {}
  })();

  // ==========================================================================
  // SVG DATA VISUALIZATIONS (KPI RINGS, SPARKLINES, 5-AXIS RADAR, TRAJECTORY)
  // ==========================================================================

  function renderKpiRing(pct, size, strokeColor, subLabel) {
    const sz = size || 64;
    const stroke = sz >= 72 ? 6 : 5;
    const r = (sz - stroke * 2) / 2;
    const circ = 2 * Math.PI * r;
    const offset = circ * (1 - Math.max(0, Math.min(100, pct)) / 100);
    const gid = "rg" + Math.random().toString(36).slice(2, 7);
    const col = strokeColor || "url(#" + gid + ")";
    return `
      <div style="position:relative;width:${sz}px;height:${sz}px;display:inline-grid;place-items:center;flex-shrink:0">
        <svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" style="transform:rotate(-90deg)">
          <defs>
            <linearGradient id="${gid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#10F5A0"/>
              <stop offset="55%" stop-color="#06B6D4"/>
              <stop offset="100%" stop-color="#D97706"/>
            </linearGradient>
          </defs>
          <circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="var(--border)" stroke-width="${stroke}"/>
          <circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"/>
        </svg>
        <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1">
          <span class="mono" style="font-size:${sz>=72?17:sz>=56?13:11}px;font-weight:700;color:var(--text)">${pct}%</span>
          ${subLabel ? '<span style="font-size:8.5px;color:var(--text-muted);margin-top:2px">' + esc(subLabel) + '</span>' : ''}
        </div>
      </div>
    `;
  }

  function renderSparkline(pts, color, w, h) {
    const W = w || 92, H = h || 28;
    const min = Math.min(...pts) - 4;
    const max = Math.max(...pts) + 4;
    const coords = pts.map((v, i) => {
      const x = (i / Math.max(1, pts.length - 1)) * (W - 8) + 4;
      const y = H - 4 - ((v - min) / Math.max(1, max - min)) * (H - 8);
      return [x.toFixed(1), y.toFixed(1)];
    });
    const d = coords.map((p, i) => (i === 0 ? "M" : "L") + p[0] + "," + p[1]).join(" ");
    const area = d + " L" + coords[coords.length - 1][0] + "," + (H - 1) + " L" + coords[0][0] + "," + (H - 1) + " Z";
    const last = coords[coords.length - 1];
    const gid = "sp" + Math.random().toString(36).slice(2, 7);
    const c = color || "#10F5A0";
    return `
      <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${c}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="${c}" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <path d="${area}" fill="url(#${gid})"/>
        <path d="${d}" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${last[0]}" cy="${last[1]}" r="3" fill="${c}"/>
      </svg>
    `;
  }

  // Glowing 5-Axis Radar / Spider Chart with dual translucent polygons + interactive hover tooltips
  function renderRadarSvg(child, mode) {
    // mode: "parent" (Now vs 6 Weeks Ago) | "benchmark" (Child vs Classroom Benchmark)
    const k = child.kpi;
    const bench = D.classroomBenchmarks[child.classroomId] || D.classroomBenchmarks.C4;
    const axes = [
      { key: "literacy",  label: "Literacy",       now: k.domains.literacy.pct, ref: mode === "parent" ? k.domains.literacy.prev : bench.literacy },
      { key: "math",      label: "Numeracy",       now: k.domains.math.pct,     ref: mode === "parent" ? k.domains.math.prev     : bench.math },
      { key: "motor",     label: "Sensory & Motor",now: k.domains.motor.pct,    ref: mode === "parent" ? k.domains.motor.prev    : bench.motor },
      { key: "sensory",   label: "SEL & Calm",     now: k.domains.sensory.pct,  ref: mode === "parent" ? k.domains.sensory.prev  : bench.sensory },
      { key: "readiness", label: "Readiness",      now: k.nextStageReadiness,   ref: mode === "parent" ? Math.max(52, k.nextStageReadiness - 14) : bench.readiness }
    ];

    const W = 340, H = 268, cx = 170, cy = 136, R = 88;
    const rings = [25, 50, 75, 100];
    const angleFor = (i) => (-Math.PI / 2) + (i * 2 * Math.PI / axes.length);
    const pt = (val, i) => {
      const a = angleFor(i);
      const r = (Math.max(0, Math.min(100, val)) / 100) * R;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    };

    const polyPath = (vals) => vals.map((v, i) => {
      const [x, y] = pt(v, i);
      return (i === 0 ? "M" : "L") + x.toFixed(1) + "," + y.toFixed(1);
    }).join(" ") + " Z";

    const refLabel = mode === "parent" ? "6 Weeks Ago" : (child.classroomId + " Benchmark");
    const nowLabel = mode === "parent" ? "Now (Week 6)" : child.name.split(" ")[0];
    const gid = "rad" + Math.random().toString(36).slice(2, 7);

    return `
      <div class="chart-stage" data-chart-stage>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;max-height:268px;display:block;overflow:visible" role="img" aria-label="5-Axis Developmental Radar Chart">
          <defs>
            <linearGradient id="${gid}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#10F5A0" stop-opacity="0.34"/>
              <stop offset="55%" stop-color="#06B6D4" stop-opacity="0.24"/>
              <stop offset="100%" stop-color="#D97706" stop-opacity="0.28"/>
            </linearGradient>
            <linearGradient id="${gid}-st" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#10F5A0"/>
              <stop offset="55%" stop-color="#06B6D4"/>
              <stop offset="100%" stop-color="#D97706"/>
            </linearGradient>
          </defs>

          <!-- Concentric spider webs -->
          ${rings.map((rv) => `
            <path d="${polyPath([rv, rv, rv, rv, rv])}" fill="none" stroke="var(--border)" stroke-width="${rv===100?1.2:0.9}" stroke-dasharray="${rv===100?'none':'3 3'}"/>
          `).join("")}

          <!-- Spokes & Axis Labels -->
          ${axes.map((ax, i) => {
            const [x2, y2] = pt(100, i);
            const [lx, ly] = pt(124, i);
            const anchor = Math.abs(lx - cx) < 12 ? "middle" : (lx > cx ? "start" : "end");
            return `
              <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--border)" stroke-width="1"/>
              <text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="${anchor}" font-size="10.5" font-weight="600" fill="var(--text-secondary)">${ax.label}</text>
            `;
          }).join("")}

          <!-- Reference Polygon (6 Weeks Ago or Classroom Benchmark) -->
          <path d="${polyPath(axes.map((a) => a.ref))}" fill="rgba(217, 119, 6, 0.12)" stroke="#D97706" stroke-width="1.6" stroke-dasharray="4 3"/>

          <!-- Active Child / Now Polygon -->
          <path d="${polyPath(axes.map((a) => a.now))}" fill="url(#${gid})" stroke="url(#${gid}-st)" stroke-width="2.4"/>

          <!-- Interactive Hover Points -->
          ${axes.map((ax, i) => {
            const [x, y] = pt(ax.now, i);
            const diff = ax.now - ax.ref;
            const tip = ax.label + " · " + nowLabel + ": " + ax.now + "% | " + refLabel + ": " + ax.ref + "% (" + (diff >= 0 ? "+" : "") + diff + " pts)";
            return `<circle class="svg-pt" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.8" fill="#10F5A0" stroke="var(--surface-solid)" stroke-width="1.8" tabindex="0" data-tip="${esc(tip)}"/>`;
          }).join("")}
        </svg>
        <div class="chart-tooltip" data-chart-tip></div>
        <div style="display:flex;align-items:center;justify-content:center;gap:16px;margin-top:6px;font-size:11px;color:var(--text-muted);flex-wrap:wrap">
          <span style="display:inline-flex;align-items:center;gap:6px"><span style="width:12px;height:3px;border-radius:99px;background:var(--grad-primary)"></span><strong style="color:var(--text)">${esc(nowLabel)}</strong></span>
          <span style="display:inline-flex;align-items:center;gap:6px"><span style="width:12px;height:0;border-top:2px dashed #D97706"></span>${esc(refLabel)}</span>
          <span style="font-size:10.5px;color:var(--accent-text)">Hover points for exact breakdown</span>
        </div>
      </div>
    `;
  }

  // Interactive Multi-Series Growth Trajectory Chart with hover tooltips
  function renderParentTrajectoryChart(child) {
    const t = state.trendRange === "12" && child.trends12 ? child.trends12 : child.trends6;
    const labels = t.labels;
    const seriesList = [
      { key: "literacy", label: "Literacy", color: "#10F5A0", pts: t.literacy },
      { key: "math",     label: "Early Math", color: "#06B6D4", pts: t.math },
      { key: "motor",    label: "Fine Motor", color: "#D97706", pts: t.motor },
      { key: "sensory",  label: "Sensory & Calm", color: "#F59E0B", pts: t.sensory }
    ].filter((s) => state.trendDomain === "all" || state.trendDomain === s.key);

    const W = 560, H = 210, padL = 34, padR = 16, padT = 16, padB = 28;
    const cw = W - padL - padR, ch = H - padT - padB;
    const xFor = (i) => padL + (i / Math.max(1, labels.length - 1)) * cw;
    const yFor = (v) => padT + ch - ((v - 1) / 3.2) * ch;

    return `
      <div class="chart-stage" data-chart-stage>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img" aria-label="Growth Trajectory Chart">
          <defs>
            <linearGradient id="trajGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#10F5A0" stop-opacity="0.22"/>
              <stop offset="100%" stop-color="#10F5A0" stop-opacity="0"/>
            </linearGradient>
          </defs>
          ${[1, 2, 3, 4].map((lvl) => {
            const y = yFor(lvl);
            const names = { 1: "Exp", 2: "Prac", 3: "Stdy", 4: "Next" };
            return `
              <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 3"/>
              <text x="${padL - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--text-muted)" class="mono">${names[lvl]}</text>
            `;
          }).join("")}

          ${labels.map((lb, i) => `
            <text x="${xFor(i).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="9.5" fill="var(--text-muted)" class="mono">${lb}</text>
          `).join("")}

          ${seriesList.map((s, idx) => {
            const d = s.pts.map((v, i) => (i === 0 ? "M" : "L") + xFor(i).toFixed(1) + "," + yFor(v).toFixed(1)).join(" ");
            const area = idx === 0 ? (d + " L" + xFor(s.pts.length - 1).toFixed(1) + "," + (padT + ch) + " L" + xFor(0).toFixed(1) + "," + (padT + ch) + " Z") : "";
            return `
              ${area ? '<path d="' + area + '" fill="url(#trajGrad)"/>' : ''}
              <path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
              ${s.pts.map((v, i) => {
                const pct = Math.min(99, Math.round(52 + v * 11));
                const tip = labels[i] + " · " + s.label + ": Stage " + v.toFixed(1) + " (" + pct + "% mastery)";
                return `<circle class="svg-pt" cx="${xFor(i).toFixed(1)}" cy="${yFor(v).toFixed(1)}" r="4.2" fill="${s.color}" stroke="var(--surface-solid)" stroke-width="1.6" tabindex="0" data-tip="${esc(tip)}"/>`;
              }).join("")}
            `;
          }).join("")}
        </svg>
        <div class="chart-tooltip" data-chart-tip></div>
        <div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:6px;font-size:11px;color:var(--text-secondary)">
          ${seriesList.map((s) => `<span style="display:inline-flex;align-items:center;gap:5px"><span style="width:9px;height:9px;border-radius:50%;background:${s.color}"></span>${s.label}</span>`).join("")}
        </div>
      </div>
    `;
  }

  function renderQrSvg(code, size) {
    const sz = size || 54;
    let seed = 0;
    for (let i = 0; i < code.length; i++) seed = (seed * 31 + code.charCodeAt(i)) % 9973;
    const cells = 9, cell = sz / cells;
    let rects = "";
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        const finder = (r < 3 && c < 3) || (r < 3 && c >= cells - 3) || (r >= cells - 3 && c < 3);
        const bit = finder ? ((r === 1 && c === 1) || (r === 1 && c === cells - 2) || (r === cells - 2 && c === 1) || r === 0 || c === 0 || r === 2 || c === 2 || c === cells - 1 || c === cells - 3 || r === cells - 1 || r === cells - 3) : (((seed + r * 17 + c * 31) % 3) === 0);
        if (bit) rects += `<rect x="${(c*cell).toFixed(1)}" y="${(r*cell).toFixed(1)}" width="${cell.toFixed(1)}" height="${cell.toFixed(1)}" fill="#090E1A"/>`;
      }
    }
    return `<svg width="${sz}" height="${sz}" viewBox="0 0 ${sz} ${sz}" style="background:#FFF;padding:3px;border-radius:6px;flex-shrink:0" aria-label="QR Code">${rects}</svg>`;
  }

  // Age-accurate SVG worksheet previews for Parent Then vs Now (Toddler Dauber for Noah, Pre-K for Maya, Age-3 for Leo)
  function renderChildWorksheetSvg(child, kind) {
    if (child.classroomId === "C1") {
      const isNow = kind === "now";
      return `
        <svg viewBox="0 0 240 132" style="width:100%;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1;display:block" role="img" aria-label="${isNow?'Week 6 dot dauber work':'Week 1 dot dauber work'}">
          <rect width="240" height="24" fill="#0F172A"/>
          <text x="10" y="15" font-size="8.5" font-weight="700" fill="#10F5A0" font-family="monospace">${isNow ? "WEEK 6 · STEADY DOTS INSIDE" : "WEEK 1 · BIG-GRIP DOT DAUBER"}</text>
          ${[44, 120, 196].map((cx, i) => `
            <circle cx="${cx}" cy="78" r="24" fill="none" stroke="#0F766E" stroke-width="2" stroke-dasharray="4 3"/>
            <circle cx="${isNow ? cx : cx + (i===0?-14:i===1?16:-10)}" cy="${isNow ? 78 : 78 + (i===1?-12:11)}" r="15" fill="#10B981" fill-opacity="0.72"/>
          `).join("")}
        </svg>
      `;
    }
    const isNow = kind === "now";
    return `
      <svg viewBox="0 0 240 132" style="width:100%;border-radius:10px;background:#F8FAFC;border:1px solid #CBD5E1;display:block" role="img" aria-label="${isNow?'Week 6 completed sheet':'Week 1 completed sheet'}">
        <rect width="240" height="24" fill="#0F172A"/>
        <text x="10" y="15" font-size="8.5" font-weight="700" fill="#10F5A0" font-family="monospace">${isNow ? "WEEK 6 · INDEPENDENT CONTROL" : "WEEK 1 · SEED CURVES & S"}</text>
        <line x1="16" y1="68" x2="224" y2="68" stroke="#94A3B8" stroke-dasharray="3 3"/>
        <line x1="16" y1="98" x2="224" y2="98" stroke="#0F172A" stroke-width="1.2"/>
        ${isNow
          ? '<path d="M36,54 C24,54 24,72 38,74 C52,76 52,96 34,96" fill="none" stroke="#059669" stroke-width="3.2" stroke-linecap="round"/><path d="M74,96 L74,54 L90,76 L106,54 L106,96" fill="none" stroke="#0891B2" stroke-width="3.2" stroke-linecap="round"/><rect x="134" y="54" width="84" height="42" rx="4" fill="none" stroke="#334155" stroke-width="1.5"/>' + [0,1,2,3,4,5,6,7].map((i)=>'<circle cx="'+(144+(i%5)*16)+'" cy="'+(65+Math.floor(i/5)*20)+'" r="5.5" fill="#D97706"/>').join("")
          : '<path d="M34,58 C18,62 46,72 28,88 C18,98 48,104 42,92" fill="none" stroke="#64748B" stroke-width="3" stroke-linecap="round"/><path d="M78,94 C72,62 88,52 98,84 C104,98 112,64 114,96" fill="none" stroke="#64748B" stroke-width="3" stroke-linecap="round"/>'}
      </svg>
    `;
  }

  // ==========================================================================
  // FULL-BLEED SPLIT-SCREEN SIGN-IN (100vw × 100vh)
  // ==========================================================================

  function renderStaffAppSignIn() {
    const brand = getBrand();
    return `
      <div class="staff-app-signin">
        <div class="staff-app-card">
          <img src="./icons/staff-192.png" alt="" class="staff-app-icon" />
          <div class="kicker">Little Roots Academy</div>
          <h1>LR Staff</h1>
          <p>Sign in with your staff email and password. This tablet is shared, so please sign out when you are done.</p>
          <form id="signin-form" class="staff-app-form">
            <label>Email
              <input id="login-email" class="input" type="email" value="${esc(state.loginEmail)}" placeholder="Email address" autocomplete="username" required />
            </label>
            <label>Password
              <input id="login-pass" class="input" type="password" value="${esc(state.loginPass)}" placeholder="Password" autocomplete="current-password" required />
            </label>
            ${state.loginError ? '<div class="staff-app-error" role="alert">' + esc(state.loginError) + '</div>' : ''}
            <button type="submit" id="btn-signin-submit" class="btn btn-primary" ${state.loginBusy ? "disabled" : ""}>${state.loginBusy ? "Signing in..." : "Sign in"}</button>
          </form>
          <div class="staff-app-demo">
            <button type="button" class="btn btn-secondary" data-demo-login="director@littleroots.demo">Director demo</button>
            <button type="button" class="btn btn-secondary" data-demo-login="ms.claire@littleroots.demo">Teacher demo</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderSignIn() {
    if (STAFF_APP) return renderStaffAppSignIn();
    const brand = getBrand();
    const liveTotal = (D.curriculum && D.curriculum.totalLiveSheets) || 750;
    const liveWeeksCount = (D.curriculum && D.curriculum.liveWeeks && D.curriculum.liveWeeks.length) || 10;
    const avatarStrip = [
      { img: "./assets/avatars/mini-fox.jpg", name: "Maya · C4" },
      { img: "./assets/avatars/mini-bear.jpg", name: "Noah · C1" },
      { img: "./assets/avatars/mini-bunny.jpg", name: "Harper · C5" },
      { img: "./assets/avatars/mini-sprout.jpg", name: "Zoe · C4" },
      { img: "./assets/avatars/mini-raincoat.jpg", name: "Liam · C4" }
    ];

    return `
      <div class="signin-shell">
        <section class="signin-hero">
          <div class="signin-hero-grid"></div>

          <div style="position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
            <div style="display:flex;align-items:center;gap:11px">
              <div class="brand-mark">${esc(brand.initials)}</div>
              <div>
                <div class="brand-name" style="font-size:17px">${esc(brand.name)}</div>
                <div class="brand-sub">${esc(brand.tagline)}</div>
              </div>
            </div>
            <div class="segmented" role="group" aria-label="Theme Switcher">
              ${THEME_ORDER.map((t) => `
                <button type="button" class="seg-btn ${state.theme===t?'active':''}" data-theme-set="${t}">${THEME_NAMES[t].split(" ")[0]}</button>
              `).join("")}
            </div>
          </div>

          <div class="signin-hero-content" style="margin:24px 0">
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <span class="badge badge-aurora">Rooted Inside &amp; Out · Early Learning OS</span>
              <span class="badge badge-neutral">TN-ELDS Aligned</span>
              <span class="badge badge-neutral">White-Label Ready</span>
            </div>

            <h1 class="signin-h1">
              More than a daycare.<br/>
              <span class="grad-text">Visible child intelligence.</span>
            </h1>

            <p class="signin-sub">
              The first paper-to-portal operating system built for modern early learning academies. Turn daily hands-on classroom work into real-time individual KPIs, 5-axis growth radars, and 2-minute home rituals—without teachers typing a single report.
            </p>

            <div class="mini-showcase-strip">
              <div class="mini-stack">
                ${avatarStrip.map((a) => miniAvatar(a.img, a.name, "sz-52")).join("")}
              </div>
              <div style="flex:1;min-width:180px">
                <div style="font-weight:700;font-size:13px;color:var(--text)">3D Mini Student Identity Baked In</div>
                <div style="font-size:11.5px;color:var(--text-muted)">Every child's personalized 3D Mini anchors their daily sheets, classroom roster, KPI spotlight, and parent portfolio.</div>
              </div>
            </div>

            <div class="grid-3" style="gap:10px">
              <div class="kpi-tile" style="padding:12px 14px">
                <div class="kpi-label">Live Master Sheets</div>
                <div class="kpi-val" style="font-size:22px">${liveTotal.toLocaleString()}</div>
                <div class="kpi-foot"><span>W1–W${liveWeeksCount} · C1–C5 Ready</span></div>
              </div>
              <div class="kpi-tile" style="padding:12px 14px">
                <div class="kpi-label">Retention Health</div>
                <div class="kpi-val" style="font-size:22px">96%</div>
                <div class="kpi-foot"><span>+6% vs. traditional daycare</span></div>
              </div>
              <div class="kpi-tile" style="padding:12px 14px">
                <div class="kpi-label">Teacher Time Saved</div>
                <div class="kpi-val" style="font-size:22px">4.2 hrs</div>
                <div class="kpi-foot"><span>Per teacher / week</span></div>
              </div>
            </div>
          </div>

          <div style="position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:11.5px;color:var(--text-muted)">
            <span>White-Label Switcher:</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
              <button type="button" class="btn ${state.brandMode==='littleroots'?'btn-primary':'btn-secondary'} btn-xs" data-brand="littleroots">Little Roots</button>
              <button type="button" class="btn ${state.brandMode==='oakridge'?'btn-primary':'btn-secondary'} btn-xs" data-brand="oakridge">Oakridge</button>
              <button type="button" class="btn ${state.brandMode==='custom'?'btn-primary':'btn-secondary'} btn-xs" data-brand="custom">Custom ✎</button>
              <button type="button" class="btn btn-ghost btn-xs" data-open-modal="b2b">For Childcare Directors →</button>
            </div>
          </div>
        </section>

        <section class="signin-panel">
          <div>
            <div class="kicker">Choose Your Workspace</div>
            <h2 class="panel-title-serif" style="font-size:26px;margin-top:4px">Built for Every Audience</h2>
            <p style="font-size:12.5px;color:var(--text-muted);margin-top:4px">One-click interactive tour across all three live roles—Director, Lead Teacher, and Parent.</p>
          </div>

          ${state.showBrandEditor ? `
            <div class="panel" style="padding:12px 14px">
              <div style="font-size:11px;font-weight:700;color:var(--accent-text);margin-bottom:8px">LIVE WHITE-LABEL PREVIEW</div>
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                <input id="custom-brand-input" class="input" style="flex:1;min-width:160px;height:36px" value="${esc(state.customBrandName)}" placeholder="School name..." aria-label="Custom school name"/>
                <div style="display:flex;gap:6px">
                  ${D.customSwatches.map((sw) => `<button type="button" class="swatch ${state.customBrandAccent===sw.hex?'active':''}" style="background:${sw.hex}" data-swatch="${sw.hex}" aria-label="${sw.name}"></button>`).join("")}
                </div>
              </div>
            </div>
          ` : ""}

          ${state.customAccounts && state.customAccounts.length ? `
            <div class="custom-families-bar" aria-label="Enrolled Demo Families">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                <span class="kicker" style="margin:0">Enrolled Demo Families (1-Tap Sign In)</span>
                <span class="badge badge-ok">${state.customAccounts.length} Active</span>
              </div>
              ${state.customAccounts.map((ca) => {
                const kid = getStudent(ca.childId);
                const statusBadge = kid
                  ? (isPendingStudent(kid) ? '<span class="badge badge-coral">Pending Placement</span>' : kid.checkedIn ? '<span class="badge badge-ok">' + kid.classroomId + ' · Checked In</span>' : '<span class="badge badge-info">' + kid.classroomId + ' · Enrolled</span>')
                  : '<span class="badge badge-neutral">Parent</span>';
                return `
                  <button type="button" class="custom-family-btn" data-demo-login="${esc(ca.email)}">
                    <span style="display:flex;align-items:center;gap:10px;min-width:0">
                      ${kid ? miniAvatar(kid.avatar, kid.name, "sz-44") : ''}
                      <span style="min-width:0">
                        <strong style="display:block;font-size:13px">${esc(ca.name)}</strong>
                        <span class="mono" style="display:block;font-size:11px;color:var(--text-muted);overflow:hidden;text-overflow:ellipsis">${esc(ca.email)}</span>
                      </span>
                    </span>
                    ${statusBadge}
                  </button>
                `;
              }).join("")}
            </div>
          ` : ""}

          <form id="signin-form" style="display:flex;flex-direction:column;gap:10px;padding:14px;border-radius:16px;background:var(--surface-2, #FFFFFF);border:1px solid var(--border)">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
              <div style="font-size:12px;font-weight:700;color:var(--text)">Account Sign In</div>
              <span class="badge badge-sprout" style="font-size:10px">Encrypted · RLS Protected</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <input id="login-email" class="input" type="email" value="${esc(state.loginEmail)}" placeholder="Email address" autocomplete="username" aria-label="Email address" required/>
              <input id="login-pass" class="input" type="password" value="${esc(state.loginPass)}" placeholder="Password" autocomplete="current-password" aria-label="Password" required/>
            </div>
            ${state.loginError ? '<div style="font-size:12px;color:var(--danger);font-weight:600" role="alert">' + esc(state.loginError) + '</div>' : ''}
            <button type="submit" id="btn-signin-submit" class="btn btn-primary" style="width:100%;min-height:44px" ${state.loginBusy ? 'disabled' : ''}>${state.loginBusy ? 'Signing In...' : 'Sign In to Portal'}</button>
            <button type="button" id="btn-toggle-demo-tour" class="btn signin-demo-btn" aria-haspopup="dialog" aria-expanded="${state.showDemoTour ? 'true' : 'false'}" ${state.showDemoTour ? 'aria-controls="signin-demo-roles"' : ''}>
              <span class="signin-demo-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-9"/><path d="M12 12C12 7 8.5 4 4 4c0 5 3 8 8 8Z"/><path d="M12 14c0-4.5 3.5-7.5 8-7.5 0 4.5-3 7.5-8 7.5Z"/></svg></span>
              <span class="signin-demo-copy">
                <span class="signin-demo-title">Try the Interactive Demo</span>
                <span class="signin-demo-sub">No login needed — explore as Director, Teacher or Parent</span>
              </span>
              <span class="signin-demo-arrow" aria-hidden="true">→</span>
            </button>
            <div class="signin-privacy">
              <a href="./privacy.html" style="font-size:12px;color:var(--text-muted);text-decoration:underline;font-weight:500">Family Privacy Policy (Draft)</a>
            </div>
          </form>

          <div class="signin-enroll-cta">
            <div>
              <strong>New Family? Enroll a Student</strong>
              <span>Self-enroll in 30 seconds · Auto-creates a Parent Portal login</span>
            </div>
            <button type="button" class="btn-sprout" id="btn-open-enroll-signin" data-open-enroll="signin">+ Enroll a Student</button>
          </div>
        </section>
      </div>
    `;
  }

  // ==========================================================================
  // FULL-BLEED SIDEBAR + STICKY TOP COMMAND BAR
  // ==========================================================================

  function renderSidebar() {
    const brand = getBrand();
    const isParent = isParentSession();
    let navItems = [];
    if (state.role === "admin") {
      const liveTotal = (D.curriculum && D.curriculum.totalLiveSheets) || 750;
      const pendCnt = pendingEnrollments().length;
      const drillWarn = getDrillOverdueStatus().anyOverdue;
      const adminUnread = unreadCountForViewer("admin", null);
      const schedShort = findScheduleShortages(state.weeklySchedule || loadWeeklySchedule()).length;
      navItems = [
        { id: "command",     label: "Command Center",     badge: "5 Rooms" },
        { id: "enrollments", label: "Enrollments",        badge: pendCnt > 0 ? pendCnt + " Pending" : "All Placed" },
        { id: "ops",         label: "Operations & DHS",   badge: drillWarn ? "1 Overdue" : "TN Ready" },
        { id: "staff",       label: "Staff & Ratios",     badge: schedShort > 0 ? schedShort + " Short" : "Covered" },
        { id: "messages",    label: "Parent Messages",    badge: adminUnread > 0 ? adminUnread + " New" : "All Threads" },
        { id: "billing",     label: "Tuition & Billing",  badge: "Private + Cert" },
        { id: "worksheets",  label: "Curriculum Library", badge: liveTotal + " Live" },
        { id: "kpis",        label: "Individual KPIs",    badge: enrolledStudents().length + " Kids" },
        { id: "print",       label: "9AM Print Batch",    badge: "QR + Mini" },
        { id: "outcomes",    label: "Outcomes & Export",  badge: state.researchObsCount }
      ];
    } else if (state.role === "teacher") {
      const liveTotal = (D.curriculum && D.curriculum.totalLiveSheets) || 750;
      const tUnread = unreadCountForViewer("teacher", state.teacherRoomId);
      navItems = [
        { id: "classroom",  label: "Classroom Cockpit",       badge: state.teacherRoomId },
        { id: "messages",   label: "Parent Messages",         badge: tUnread > 0 ? tUnread + " New" : "2-Way" },
        { id: "photos",     label: "Photo Moments",           badge: state.photos.length + " Shared" },
        { id: "worksheets", label: "Curriculum & Worksheets", badge: liveTotal + " Live" },
        { id: "kpis",       label: "Student KPIs",            badge: "Spotlight" },
        { id: "scan",       label: "2:30 PM Batch Scan",      badge: visibleScanEntries().filter((sc) => !state.verifiedScanIds.includes(sc.id) && (getStudent(sc.childId) || state.students.some((s) => s.legacyCode === sc.childId))).length + " left" },
        { id: "floater",    label: "Floater Mode",            badge: "All Rooms" }
      ];
    } else {
      navItems = [
        { id: "overview",  label: "Growth Intelligence", badge: "Live" },
        { id: "keepsakes", label: "Then vs. Now",        badge: "Wk 1→6" },
        { id: "care",      label: "Care & Messages",     badge: "Today" },
        { id: "billing",   label: "Tuition & Billing",   badge: "Autopay" },
        { id: "privacy",   label: "Privacy & Consent",   badge: "Protected" }
      ];
    }

    const activeId = state.role === "admin" ? state.adminTab : state.role === "teacher" ? state.teacherTab : state.parentTab;
    const allowedKids = allowedParentChildIds().map(getStudent).filter(Boolean);

    return `
      <div class="sidebar-backdrop ${state.mobileNavOpen ? 'open' : ''}" data-close-nav></div>
      <aside class="sidebar ${state.mobileNavOpen ? 'open' : ''}" aria-label="Primary Navigation">
        <div class="sidebar-brand">
          <div class="brand-mark">${esc(brand.initials)}</div>
          <div class="brand-meta">
            <div class="brand-name">${esc(brand.name)}</div>
            <div class="brand-sub">${esc(brand.tagline)}</div>
          </div>
        </div>
        ${renderBrandPreviewChip()}

        <div class="sidebar-section">
          <div class="sidebar-label">${state.role === "admin" ? "Director OS" : state.role === "teacher" ? "Educator Cockpit" : "Family Portal"}</div>
          ${navItems.map((it) => `
            <button type="button" class="nav-item ${activeId===it.id?'active':''}" data-nav-tab="${it.id}">
              <span class="nav-item-left"><span class="nav-dot"></span><span>${esc(it.label)}</span></span>
              <span class="mono" style="font-size:10.5px;color:var(--text-muted)">${esc(it.badge)}</span>
            </button>
          `).join("")}
        </div>

        ${state.role !== "parent" ? `
          <div class="sidebar-section">
            <div class="sidebar-label">Quick Room Jump</div>
            <div class="sidebar-rooms">
              ${state.classrooms.map((c) => {
                const isAct = (state.role === "teacher" && state.teacherRoomId === c.id) || (state.role === "admin" && state.adminRoomView === c.id);
                return `<button type="button" class="room-chip ${isAct?'active':''}" data-quick-room="${c.id}">${c.id}</button>`;
              }).join("")}
            </div>
          </div>
        ` : `
          <div class="sidebar-section">
            <div class="sidebar-label">Your Children</div>
            <div style="display:flex;flex-direction:column;gap:6px">
              ${allowedKids.map((k) => `
                <button type="button" class="nav-item ${state.parentChildId===k.id?'active':''}" data-parent-child="${k.id}" style="padding:7px 9px">
                  <span class="nav-item-left">
                    ${miniAvatar(k.avatar, k.name, "sz-44")}
                    <span>
                      <span style="display:block;font-weight:700;font-size:12.5px;color:var(--text)">${esc(k.name.split(" ")[0])}</span>
                      <span style="display:block;font-size:10.5px;color:var(--text-muted)">${esc(k.age)} · ${isPendingStudent(k) ? 'Pending' : k.classroomId}</span>
                    </span>
                  </span>
                </button>
              `).join("")}
            </div>
          </div>
        `}

        <div class="sidebar-footer">
          ${!isParent ? `
            <div>
              <div class="sidebar-label" style="padding-left:2px">Switch Workspace Role</div>
              <div class="segmented" style="width:100%;display:grid;grid-template-columns:repeat(${STAFF_APP ? 2 : 3},1fr)">
                <button type="button" class="seg-btn ${state.role==='admin'?'active':''}" data-role="admin">Admin</button>
                <button type="button" class="seg-btn ${state.role==='teacher'?'active':''}" data-role="teacher">Teacher</button>
                ${STAFF_APP ? "" : `<button type="button" class="seg-btn ${state.role==='parent'?'active':''}" data-role="parent">Parent</button>`}
              </div>
            </div>
          ` : ""}

          <div class="user-pill">
            <div class="user-avatar-initial">${esc((state.currentUser ? state.currentUser.name : "LR").split(" ").map((w)=>w[0]).join("").slice(0,2))}</div>
            <div style="min-width:0;flex:1">
              <div style="font-size:12px;font-weight:700;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(state.currentUser ? state.currentUser.name : "User")}</div>
              <div style="font-size:10.5px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(state.currentUser ? state.currentUser.role.toUpperCase() : "")}</div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-sign-out-side" title="Sign out">Sign out</button>
          </div>
        </div>
      </aside>
    `;
  }

  function renderTopbar() {
    const isParent = isParentSession();
    const roleTitle = state.role === "admin" ? (state.adminRoomView ? "Director Command / Live Classroom View · " + state.adminRoomView : "Director Command") : state.role === "teacher" ? "Educator Cockpit · " + state.teacherRoomId : "Family Growth Intelligence";

    // Instant student search hits (strictly scoped to own children for Parent!)
    const q = state.globalSearch.trim().toLowerCase();
    const searchable = isParent ? allowedParentChildIds().map(getStudent).filter(Boolean) : enrolledStudents();
    const hits = q ? searchable.filter((s) => s.name.toLowerCase().includes(q) || String(s.classroomId || "").toLowerCase().includes(q)).slice(0, 6) : [];

    return `
      <header class="topbar">
        <div class="topbar-left">
          <button type="button" class="mobile-menu-btn" id="btn-mobile-nav" aria-label="Open menu">☰</button>
          <div class="breadcrumb">
            <span>${esc(getBrand().name)}</span>
            <span>/</span>
            <strong>${esc(roleTitle)}</strong>
          </div>
        </div>

        <div class="topbar-search-wrap">
          <span class="topbar-search-icon">⌕</span>
          <input id="global-search-input" class="topbar-search" type="search" value="${esc(state.globalSearch)}" placeholder="${isParent ? 'Search your child...' : 'Jump to any student KPI profile...'}" aria-label="Search students"/>
          ${hits.length ? `
            <div class="search-dropdown">
              ${hits.map((s) => `
                <button type="button" class="search-hit" data-open-spotlight="${s.id}">
                  ${miniAvatar(s.avatar, s.name, "sz-44")}
                  <div style="flex:1;min-width:0">
                    <div style="font-weight:700;font-size:12.5px">${esc(s.name)}</div>
                    <div style="font-size:11px;color:var(--text-muted)">${s.classroomId} · Mastery ${s.kpi.masteryIndex}% (${s.kpi.masteryDelta})</div>
                  </div>
                  ${readinessBadge(s.kpi.readiness)}
                </button>
              `).join("")}
            </div>
          ` : ""}
        </div>

        <div class="topbar-right">
          ${state.role === "admin" && !isParent ? `
            <button type="button" class="btn-coral" data-open-emergency-modal="weather" style="min-height:38px;padding:7px 12px;font-size:12px">⚠ Notify All Parents</button>
            <button type="button" class="btn-audit-quick" id="btn-topbar-audit">Licensing Audit Export</button>
          ` : ""}
          ${state.role === "teacher" && !isParent ? `
            ${(() => {
              const tc = (state.staffTimecards || loadStaffTimecards()).find((x) => x.id === "st-claire") || { id: "st-claire", status: "in" };
              return '<button type="button" class="btn ' + (tc.status === 'in' ? 'btn-secondary' : 'btn-primary') + ' btn-xs" data-toggle-staff-clock="st-claire" style="min-height:38px">' + (tc.status === 'in' ? '● Clocked In · Out' : 'Clock In') + '</button>';
            })()}
            <button type="button" class="btn btn-ghost btn-xs topbar-hide-tablet" data-open-emergency-roster="${state.teacherRoomId}" style="min-height:38px">Emergency Roster</button>
            <button type="button" class="btn-rn-quick" id="btn-topbar-rn" data-open-rn-modal="${state.teacherRoomId}">+ Log Incident / Med</button>
            <button type="button" class="btn topbar-photo-btn" id="btn-topbar-photo" aria-label="Upload Photo">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.6"/></svg>
              <span>Upload Photo</span>
            </button>
          ` : ""}
          ${state.role === "parent" ? `
            <button type="button" class="btn-sprout" id="btn-topbar-enroll" data-open-enroll="parent" style="padding:8px 14px;font-size:12.5px">+ Enroll a Student</button>
          ` : ""}
          <span class="live-pulse"><span class="pulse-dot"></span>${state.offlineMode ? "Offline Queue (" + state.offlineQueue.length + ")" : "Live · Synced"}</span>
          ${STAFF_APP ? "" : `
          <div class="segmented" role="group" aria-label="Theme Switcher">
            ${THEME_ORDER.map((t) => `
              <button type="button" class="seg-btn ${state.theme===t?'active':''}" data-theme-set="${t}" title="${THEME_NAMES[t]}">${t==="obsidian"?"Obsidian":t==="frost"?"Frost":"Emerald"}</button>
            `).join("")}
          </div>`}
          ${!isParent && !STAFF_APP ? `
            <button type="button" class="btn btn-secondary btn-sm" id="btn-toggle-brand-ribbon">White-Label ✎</button>
          ` : ""}
          <button type="button" class="btn btn-primary btn-sm" id="btn-sign-out" title="Sign out">Sign out</button>
        </div>
      </header>

      ${!isParent && state.showBrandEditor ? `
        <div class="brand-ribbon">
          <span class="kicker">White-Label Live Skin</span>
          <button type="button" class="btn ${state.brandMode==='littleroots'?'btn-primary':'btn-secondary'} btn-xs" data-brand="littleroots">Little Roots</button>
          <button type="button" class="btn ${state.brandMode==='oakridge'?'btn-primary':'btn-secondary'} btn-xs" data-brand="oakridge">Oakridge</button>
          <button type="button" class="btn ${state.brandMode==='custom'?'btn-primary':'btn-secondary'} btn-xs" data-brand="custom">Custom</button>
          <input id="custom-brand-input" class="input" style="height:32px;width:210px" value="${esc(state.customBrandName)}" placeholder="Prospect school name..." aria-label="Custom brand name"/>
          <div style="display:flex;gap:6px">
            ${D.customSwatches.map((sw) => `<button type="button" class="swatch ${state.customBrandAccent===sw.hex?'active':''}" style="background:${sw.hex}" data-swatch="${sw.hex}" aria-label="${sw.name}"></button>`).join("")}
          </div>
          <button type="button" class="btn btn-secondary btn-xs" id="btn-save-brand">Save as academy brand</button>
          <button type="button" class="btn btn-ghost btn-xs" id="btn-close-brand-bar" style="margin-left:auto">Done ✕</button>
        </div>
      ` : ""}
    `;
  }

  // ==========================================================================
  // QUALTRICS-GRADE INDIVIDUAL CHILD KPI TELEMETRY TABLE (ADMIN & TEACHER)
  // ==========================================================================

  function renderTelemetryTable(studentsList, showRoomFilter) {
    let rows = studentsList.slice();
    if (showRoomFilter && state.kpiRoomFilter !== "ALL") {
      rows = rows.filter((s) => s.classroomId === state.kpiRoomFilter);
    }
    const readinessRank = { "Ahead of Pace": 3, "On Track": 2, "Targeted Support": 1 };
    rows.sort((a, b) => {
      if (state.kpiSortBy === "velocity") return parseFloat(b.kpi.velocity) - parseFloat(a.kpi.velocity);
      if (state.kpiSortBy === "attendance") return b.kpi.attendance - a.kpi.attendance;
      if (state.kpiSortBy === "readiness") return (readinessRank[b.kpi.readiness] || 0) - (readinessRank[a.kpi.readiness] || 0);
      return b.kpi.masteryIndex - a.kpi.masteryIndex;
    });

    return `
      <div class="panel">
        <div class="panel-head">
          <div>
            <div class="kicker">Individual Student Telemetry</div>
            <div class="panel-title">Child KPI Directory &amp; Readiness Matrix</div>
            <div class="panel-sub">Click any student row to open their full 5-Axis Radar &amp; Individual KPI Spotlight Drawer</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            ${showRoomFilter ? `
              <div class="segmented">
                ${["ALL", "C1", "C2", "C3", "C4", "C5"].map((rm) => `
                  <button type="button" class="seg-btn ${state.kpiRoomFilter===rm?'active':''}" data-kpi-room="${rm}">${rm}</button>
                `).join("")}
              </div>
            ` : ""}
            <select class="select" id="kpi-sort-select" style="height:34px;font-size:12px" aria-label="Sort students">
              <option value="mastery" ${state.kpiSortBy==="mastery"?"selected":""}>Sort: Mastery Index</option>
              <option value="velocity" ${state.kpiSortBy==="velocity"?"selected":""}>Sort: Growth Velocity</option>
              <option value="attendance" ${state.kpiSortBy==="attendance"?"selected":""}>Sort: Attendance %</option>
              <option value="readiness" ${state.kpiSortBy==="readiness"?"selected":""}>Sort: Readiness</option>
            </select>
          </div>
        </div>

        <div class="table-wrap">
          <table class="data-table kpi-dir-table">
            <thead>
              <tr>
                <th>Student (3D Mini)</th>
                <th>Mastery Index</th>
                <th>4-Domain Micro-Profile</th>
                <th>6-Wk Velocity</th>
                <th>Domain Balance</th>
                <th>QR Streak</th>
                <th>Attendance</th>
                <th>Home Nights</th>
                <th>Readiness</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((s) => {
                const k = s.kpi;
                return `
                  <tr class="clickable" data-open-spotlight="${s.id}">
                    <td>
                      <div style="display:flex;align-items:center;gap:11px">
                        ${miniAvatar(s.avatar, s.name, "sz-44")}
                        <div>
                          <div style="font-weight:700;color:var(--text)">${esc(s.name)}</div>
                          <div style="font-size:11px;color:var(--text-muted)">${s.classroomId} · ${esc(s.age)}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style="display:flex;align-items:center;gap:9px">
                        ${renderKpiRing(k.masteryIndex, 46)}
                        <div>
                          <div class="mono" style="font-size:11.5px;font-weight:700;color:var(--ok)">${esc(k.masteryDelta)}</div>
                          <div style="font-size:10px;color:var(--text-muted)">30-day</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div class="micro-bars">
                        ${[
                          { l: "LIT", v: k.domains.literacy.pct, c: "#10F5A0" },
                          { l: "MTH", v: k.domains.math.pct,     c: "#06B6D4" },
                          { l: "MOT", v: k.domains.motor.pct,    c: "#D97706" },
                          { l: "SEL", v: k.domains.sensory.pct,  c: "#F59E0B" }
                        ].map((b) => `
                          <div class="micro-bar-col">
                            <div class="micro-bar-track"><div class="micro-bar-fill" style="width:${b.v}%;background:${b.c}"></div></div>
                            <span class="micro-bar-lbl">${b.l} ${b.v}</span>
                          </div>
                        `).join("")}
                      </div>
                    </td>
                    <td>
                      <div style="display:flex;align-items:center;gap:8px">
                        ${renderSparkline(k.velocitySeries, k.readiness === "Targeted Support" ? "#F59E0B" : "#10F5A0", 72, 24)}
                        <span class="mono" style="font-size:11px;font-weight:600">${esc(k.velocity)}</span>
                      </div>
                    </td>
                    <td>
                      <div class="mono" style="font-weight:700;font-size:12px">${k.domainBalance}/100</div>
                      <div style="font-size:10.5px;color:var(--text-muted)">${esc(k.domainBalanceLabel)}</div>
                    </td>
                    <td>
                      <div class="mono" style="font-weight:700">${k.qrStreak}d</div>
                      <div style="font-size:10.5px;color:var(--text-muted)">${k.qrCompletion}% done</div>
                    </td>
                    <td class="mono" style="font-weight:700">${k.attendance}%</td>
                    <td class="mono" style="font-weight:700">${k.homeEngagement}/5</td>
                    <td>${readinessBadge(k.readiness)}</td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // ADMIN VIEW (DIRECTOR EXECUTIVE COMMAND + FLAGSHIP ORG KPIs)
  // ==========================================================================

  function renderAdmin() {
    if (state.adminRoomView) return renderAdminRoomView(state.adminRoomView);
    const totalPresent = state.classrooms.reduce((a, c) => a + c.presentCount, 0);
    const totalCap = state.classrooms.reduce((a, c) => a + (c.tnRatioMax || c.maxRatio || 10) * c.staffCount, 0);
    const openSeats = Math.max(0, totalCap - totalPresent);
    const revenueHeadroom = openSeats * D.orgMetrics.monthlyTuitionPerSeat;

    const executiveStrip = `
      <div class="grid-4">
        <div class="kpi-tile" role="button" tabindex="0" data-nav-tab="kpis" style="cursor:pointer" title="View Individual KPIs">
          <div class="kpi-top">
            <span class="kpi-label">Family Retention Health</span>
            <span class="badge badge-ok">${D.orgMetrics.retentionDelta}</span>
          </div>
          <div class="kpi-val">${D.orgMetrics.retentionHealthPct}%</div>
          <div class="kpi-foot">
            <span>Healthy · ${D.orgMetrics.retentionWatchlistCount} Watchlist</span>
            ${renderSparkline([88, 90, 91, 93, 95, 96], "#10F5A0", 64, 20)}
          </div>
        </div>

        <div class="kpi-tile" role="button" tabindex="0" data-nav-tab="ops" style="cursor:pointer" title="View Operations & DHS Ratios">
          <div class="kpi-top">
            <span class="kpi-label">Open-Seat Revenue Headroom</span>
            <span class="badge badge-info">${openSeats} DHS Seats</span>
          </div>
          <div class="kpi-val">$${revenueHeadroom.toLocaleString()}<span style="font-size:13px;color:var(--text-muted);font-weight:500">/mo</span></div>
          <div class="kpi-foot">
            <span>Live TN DHS capacity headroom</span>
          </div>
        </div>

        <div class="kpi-tile" role="button" tabindex="0" data-nav-tab="print" style="cursor:pointer" title="View 9AM Print Batch">
          <div class="kpi-top">
            <span class="kpi-label">Curriculum Fidelity</span>
            <span class="badge badge-ok">${D.orgMetrics.curriculumFidelityDelta}</span>
          </div>
          <div class="kpi-val">${D.orgMetrics.curriculumFidelityPct}%</div>
          <div class="kpi-foot">
            <span>5/5 rooms on Week 1 pace</span>
            ${renderSparkline([84, 86, 89, 90, 92, 94], "#06B6D4", 64, 20)}
          </div>
        </div>

        <div class="kpi-tile" role="button" tabindex="0" data-nav-tab="outcomes" style="cursor:pointer" title="View Outcomes & Export">
          <div class="kpi-top">
            <span class="kpi-label">Verified Outcomes</span>
            <span class="badge badge-aurora">Zero PII</span>
          </div>
          <div class="kpi-val">${state.researchObsCount.toLocaleString()}</div>
          <div class="kpi-foot">
            <span>Live QR-verified research rows</span>
          </div>
        </div>
      </div>
    `;

    if (state.adminTab === "worksheets") {
      return renderWorksheetsHub("admin");
    }

    if (state.adminTab === "kpis") {
      return executiveStrip + renderTelemetryTable(state.students, true);
    }

    if (state.adminTab === "print") {
      const n = state.printStudentsCount;
      const inkAnnual = Math.round(n * 4.9);
      const laserAnnual = Math.round(n * 48.6);
      return executiveStrip + `
        <div class="grid-12">
          <div class="panel span-7">
            <div class="panel-head">
              <div>
                <div class="kicker">9:00 AM Daily Print Engine</div>
                <div class="panel-title">Personalized QR + 3D Mini Worksheet Batch</div>
                <div class="panel-sub">Zero manual sorting — each sheet carries child's 3D Mini avatar &amp; auto-route QR code</div>
              </div>
              <div class="segmented">
                <button type="button" class="seg-btn ${state.printColorMode==='color'?'active':''}" data-print-mode="color">Ink-Tank Color</button>
                <button type="button" class="seg-btn ${state.printColorMode==='bw'?'active':''}" data-print-mode="bw">B&amp;W Saver</button>
              </div>
            </div>

            <div style="margin-bottom:14px">
              <label for="print-students-slider" style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px">
                <span>Active Enrolled Students</span>
                <strong class="mono">${n} students · ${n * 5} sheets/wk</strong>
              </label>
              <input id="print-students-slider" type="range" min="20" max="150" value="${n}" style="width:100%;accent-color:var(--aurora-1)"/>
            </div>

            <div class="grid-2" style="margin-bottom:14px">
              <div class="kpi-tile">
                <div class="kpi-label">EcoTank / MegaTank Annual</div>
                <div class="kpi-val" style="color:var(--ok)">$${inkAnnual.toLocaleString()}</div>
                <div class="kpi-foot"><span>Full-color keepsakes · ~$0.01/sheet</span></div>
              </div>
              <div class="kpi-tile">
                <div class="kpi-label">Traditional Color Laser</div>
                <div class="kpi-val" style="color:var(--text-muted);text-decoration:line-through">$${laserAnnual.toLocaleString()}</div>
                <div class="kpi-foot"><span style="color:var(--ok)">Saves $${(laserAnnual - inkAnnual).toLocaleString()}/yr</span></div>
              </div>
            </div>

            <button type="button" class="btn btn-primary" data-open-modal="print-batch">Generate 9:00 AM Print Batch (${n} Sheets)</button>
          </div>

          <div class="panel span-5">
            <div class="panel-head">
              <div>
                <div class="kicker">Live Sheet Preview</div>
                <div class="panel-title">C4 Pre-K · Maya Chen</div>
              </div>
              <span class="badge badge-aurora">Auto-Sort QR</span>
            </div>
            <div class="paper-sheet" style="padding:14px">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:2px solid #059669;padding-bottom:10px;margin-bottom:10px">
                <div style="display:flex;align-items:center;gap:10px">
                  <img src="./assets/avatars/mini-fox.jpg" alt="Maya Mini" style="width:52px;height:52px;border-radius:12px;object-fit:cover;border:2px solid #059669"/>
                  <div>
                    <div style="font-size:10px;font-weight:700;color:#059669">WEEK 1 · SEEDS &amp; SPROUTS</div>
                    <div style="font-size:15px;font-weight:800;color:#090E1A">Maya Chen · C4 Pre-K</div>
                    <div style="font-size:10.5px;color:#475569">TN-ELDS.PK.FL.PC.1 · Beginning Sounds</div>
                  </div>
                </div>
                ${renderQrSvg("LR|W1|D3|C4|LIT|MAYA", 52)}
              </div>
              <div style="font-size:11.5px;color:#334155;margin-bottom:8px">Trace uppercase &amp; lowercase <strong>S, M, R</strong> and circle the sprout pictures that start with each sound.</div>
              <div style="padding:8px 10px;border-radius:8px;background:#ECFDF5;border:1px solid #A7F3D0;font-size:11px;color:#065F46">
                <strong>Tonight at Home (2 Min):</strong> Spot 3 kitchen items starting with /s/ while setting dinner plates.
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (state.adminTab === "billing") {
      return renderAdminBillingTab(executiveStrip);
    }

    if (state.adminTab === "staff") {
      return renderAdminStaffTab(executiveStrip);
    }

    if (state.adminTab === "messages") {
      return executiveStrip + renderStaffMessagingWorkspace("admin");
    }

    if (state.adminTab === "ops") {
      return renderDirectorComplianceHub(executiveStrip);
    }

    if (false && state.adminTab === "ops-legacy") {
      const roiMonthly = Math.round(state.roiStudentsCount * 38);
      return executiveStrip + `
        <div class="grid-12">
          <div class="panel span-6">
            <div class="panel-head">
              <div>
                <div class="kicker">Tennessee DHS Compliance</div>
                <div class="panel-title">1-Click Licensing Audit Packet</div>
                <div class="panel-sub">Instant timestamped ratio logs, sign-in/out signers, and allergy protocols</div>
              </div>
              <button type="button" class="btn-audit-quick" id="btn-export-licensing">Licensing Audit Export</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px">
              ${(D.tnLicensingChecklist || [
                "Mixed-age ratio compliance log (youngest-child rule verified)",
                "Authorized pickup & photo-ID release signatures",
                "Classroom EpiPen & allergy placement matrix",
                "Same-day incident & sensory care ledger"
              ]).map((item) => `
                <div class="switch-row" style="padding:9px 12px">
                  <span style="font-size:12.5px">${esc(item)}</span>
                  <span class="badge badge-ok">Verified</span>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="panel span-6">
            <div class="panel-head">
              <div>
                <div class="kicker">White-Label Growth Economics</div>
                <div class="panel-title">Center ROI &amp; B2B Pitch</div>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" data-open-modal="b2b">Open Director Pitch</button>
            </div>
            <div style="margin-bottom:12px">
              <label for="roi-slider" style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px">
                <span>Center Enrollment</span>
                <strong class="mono">${state.roiStudentsCount} children</strong>
              </label>
              <input id="roi-slider" type="range" min="30" max="180" value="${state.roiStudentsCount}" style="width:100%;accent-color:var(--aurora-1)"/>
            </div>
            <div class="kpi-tile">
              <div class="kpi-label">Estimated Monthly Value Created</div>
              <div class="kpi-val grad-text">$${roiMonthly.toLocaleString()}/mo</div>
              <div class="kpi-foot"><span>Teacher hours reclaimed + tour conversion lift + retention protection</span></div>
            </div>
          </div>
        </div>
        ${renderRnWellnessPanel(null)}
      `;
    }

    if (state.adminTab === "outcomes") {
      return executiveStrip + `
        <div class="panel">
          <div class="panel-head">
            <div>
              <div class="kicker">Longitudinal Science Engine</div>
              <div class="panel-title">De-Identified Research Export (Zero PII)</div>
              <div class="panel-sub">Opt-in cohort telemetry ready for pediatric, university, or TN-ELDS accreditation review</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
              <div class="segmented">
                <button type="button" class="seg-btn ${state.exportPreviewMode==='none'?'active':''}" data-export-mode="none">Hidden</button>
                <button type="button" class="seg-btn ${state.exportPreviewMode==='table'?'active':''}" data-export-mode="table">Preview Table</button>
                <button type="button" class="seg-btn ${state.exportPreviewMode==='json'?'active':''}" data-export-mode="json">JSON Schema</button>
              </div>
              <button type="button" class="btn btn-secondary btn-xs" id="btn-download-outcomes-csv">Download CSV</button>
              <button type="button" class="btn btn-primary btn-xs" id="btn-download-outcomes-json">Download JSON</button>
            </div>
          </div>

          ${state.exportPreviewMode === "table" ? `
            <div class="table-wrap" style="margin-bottom:14px">
              <table class="data-table">
                <thead><tr><th>Anon Hash</th><th>Room</th><th>Domain</th><th>Standard</th><th>Support Level</th><th>Verified</th></tr></thead>
                <tbody>
                  ${state.researchEvents.slice(0, 8).map((ev) => `
                    <tr>
                      <td class="mono">${esc(ev.anon_child_hash || ev.childHash || "lr_anon_8f2a")}</td>
                      <td>${esc(ev.classroom_band || ev.room || "C4")}</td>
                      <td>${esc(ev.domain || "Literacy")}</td>
                      <td class="mono" style="font-size:11px">${esc(ev.standard_code || ev.tnCode || "TN-ELDS.PK.FL.PC.1")}</td>
                      <td><span class="badge badge-aurora">${esc(ev.support_level || ev.support || "Independent")}</span></td>
                      <td class="mono" style="font-size:11px">${esc(ev.verified_at || "Today")}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          ` : state.exportPreviewMode === "json" ? `
            <pre class="mono" style="padding:14px;border-radius:12px;background:var(--bg-subtle);border:1px solid var(--border);overflow-x:auto;font-size:11px;max-height:260px">${esc(JSON.stringify(state.researchEvents.slice(0, 4), null, 2))}</pre>
          ` : `
            <div style="font-size:12.5px;color:var(--text-muted)">Select <strong>Preview Table</strong> or <strong>JSON Schema</strong> to inspect the live de-identified dataset (${state.researchObsCount.toLocaleString()} verified observations).</div>
          `}
        </div>
      `;
    }

    const pendingList = pendingEnrollments();
    const renderPendingPanel = (alwaysShow) => {
      if (!alwaysShow && !pendingList.length) return "";
      return `
        <section class="panel pending-panel" id="admin-pending-enrollments" aria-label="Pending Enrollments">
          <div class="panel-head">
            <div>
              <div class="kicker">Parent Self-Enrollment Queue</div>
              <div class="panel-title">Pending Enrollments (${pendingList.length})</div>
              <div class="panel-sub">Assign each new student to an age-appropriate classroom (C1–C5) to activate their roster spot, QR ID, and live check-in</div>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              ${pendingList.length ? '<span class="badge badge-coral">' + pendingList.length + ' Waiting Placement</span>' : '<span class="badge badge-ok">All Placed</span>'}
              ${state.role === "admin" && alwaysShow ? '<button type="button" class="btn-sprout btn-sm" id="btn-admin-enroll" data-open-enroll="admin" style="min-height:44px">+ Enroll a Student</button>' : ''}
              ${hasDemoChanges() ? '<button type="button" class="btn btn-ghost btn-xs" data-open-modal="confirm-reset-demo" style="min-height:44px">Reset Demo Enrollments</button>' : ''}
            </div>
          </div>
          ${pendingList.length ? `
            <div class="pending-list">
              ${pendingList.map((s) => `
                <div class="pending-card" data-pending-student="${s.id}">
                  <div class="pending-card-info">
                    ${miniAvatar(s.avatar, s.name, "sz-52")}
                    <div style="min-width:0">
                      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                        <strong style="font-size:14.5px;color:var(--text)">${esc(s.name)}</strong>
                        <span class="badge badge-neutral">${esc(s.age)}</span>
                        <span class="badge badge-aurora mono">${esc(s.qrId || 'LR-CH-201')}</span>
                        ${s.allergy && s.allergy !== "None" ? '<span class="badge badge-danger">⚠ ' + esc(s.allergy) + '</span>' : ''}
                      </div>
                      <div style="font-size:12px;color:var(--text-secondary);margin-top:3px">
                        Parent: <strong>${esc(s.parentName || '')}</strong> · <span class="mono">${esc(s.parentEmail || '')}</span>
                      </div>
                      <div style="font-size:11px;color:var(--text-muted);margin-top:2px">
                        Submitted ${esc(s.enrolledAt || 'Today')} · Recommended: <strong>${esc(s.recommendedRoomId || 'C3')}</strong>
                        ${s.requestedClassroomId ? ' · Requested: <strong>' + esc(s.requestedClassroomId) + '</strong>' : ''}
                        ${s.placementReason ? '<div>Reason for placement: ' + esc(s.placementReason) + '</div>' : ''}
                      </div>
                    </div>
                  </div>
                  <div class="pending-card-controls">
                    <select class="select" data-place-room="${s.id}" aria-label="Select classroom for ${esc(s.name)}">
                      ${state.classrooms.map((c) => `
                        <option value="${c.id}" ${(s.requestedClassroomId || s.recommendedRoomId || "C3") === c.id ? "selected" : ""}>${c.id} · ${esc(c.name)} (${esc(c.ageLabel)})</option>
                      `).join("")}
                    </select>
                    <button type="button" class="btn-sprout" data-approve-enroll="${s.id}">Approve &amp; Add to Classroom</button>
                  </div>
                </div>
              `).join("")}
            </div>
          ` : `
            <div style="font-size:13px;color:var(--text-muted);padding:6px 2px">No families waiting for placement right now. New self-enrollments from the Login screen or Parent Portal appear here immediately.</div>
          `}
        </section>
      `;
    };

    if (state.adminTab === "enrollments") {
      const customPlaced = enrolledStudents().filter((s) => s.isCustomEnrollment);
      return executiveStrip + renderPendingPanel(true) + `
        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="kicker">Active Placements</div>
              <div class="panel-title">Recently Enrolled &amp; Placed Families (${customPlaced.length})</div>
              <div class="panel-sub">Check students in directly from Front Desk or jump to their classroom</div>
            </div>
            ${hasDemoChanges() ? '<button type="button" class="btn btn-secondary btn-sm" data-open-modal="confirm-reset-demo">Reset Demo Enrollments</button>' : ''}
          </div>
          ${customPlaced.length ? `
            <div class="grid-2">
              ${customPlaced.map((s) => `
                <div class="roster-card">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
                    <div style="display:flex;align-items:center;gap:10px;min-width:0">
                      ${miniAvatar(s.avatar, s.name, "sz-52")}
                      <div style="min-width:0">
                        <div style="font-weight:700;font-size:14px">${esc(s.name)} <span class="badge badge-info">${esc(s.classroomId)}</span></div>
                        <div style="font-size:11.5px;color:var(--text-muted)">${esc(s.age)} · Parent: ${esc(s.parentName || '')} (${esc(s.parentEmail || '')})</div>
                        <div class="mono" style="font-size:11px;color:var(--accent-text)">QR: ${esc(s.qrId || '')}</div>
                      </div>
                    </div>
                    <button type="button" class="btn btn-ghost btn-xs" data-quick-room="${s.classroomId}" style="min-height:44px">View ${s.classroomId} →</button>
                  </div>
                  ${renderAttendanceBar(s)}
                </div>
              `).join("")}
            </div>
          ` : `
            <div style="font-size:13px;color:var(--text-muted)">Once you approve a pending enrollment, the placed child appears here with Front Desk Check-In controls.</div>
          `}
        </section>
      `;
    }

    // Default Admin Command Center: Executive Strip + Pending Enrollments + Ratios & Watchlist + Live Individual KPI Directory
    const activeStudents = enrolledStudents();
    const watchlist = activeStudents.filter((s) => s.kpi.readiness === "Targeted Support");
    return executiveStrip + renderPendingPanel(false) + `
      <div class="grid-12">
        <div class="panel span-8">
          <div class="panel-head">
            <div>
              <div class="kicker">Live Tennessee DHS Ratio Monitor</div>
              <div class="panel-title">All 5 Classrooms · Real-Time Staffing &amp; Headroom</div>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <span class="badge badge-ok">5/5 Rooms Compliant</span>
              <button type="button" class="btn btn-secondary btn-sm" data-open-emergency-roster="C4" style="min-height:44px">🖨 Emergency Roster</button>
              <button type="button" class="btn-audit-quick" data-open-licensing-audit style="min-height:44px">Licensing Audit Export</button>
              ${hasDemoChanges() ? '<button type="button" class="btn btn-ghost btn-xs" data-open-modal="confirm-reset-demo" style="min-height:44px">Reset Demo</button>' : ''}
            </div>
          </div>

          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Room</th><th>Ages</th><th>Present / Cap</th><th>Enrolled</th><th>Staff</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                ${state.classrooms.map((c) => {
                  const cap = (c.tnRatioMax || c.maxRatio || 10) * c.staffCount;
                  const atLimit = c.presentCount >= cap;
                  return `
                    <tr>
                      <td><strong>${c.id}</strong> · ${esc(c.name)}</td>
                      <td style="color:var(--text-muted)">${esc((c.ageLabel || c.ageBand || ''))}</td>
                      <td class="mono"><strong>${c.presentCount}</strong> / ${cap}</td>
                      <td class="mono">${c.enrolledCount}</td>
                      <td class="mono">${c.staffCount} adult${c.staffCount>1?'s':''}</td>
                      <td>${atLimit ? '<span class="badge badge-warn">At Limit</span>' : '<span class="badge badge-ok">' + (cap - c.presentCount) + ' Open</span>'}</td>
                      <td style="display:flex;gap:6px;flex-wrap:wrap">
                        <button type="button" class="btn btn-ghost btn-xs" data-quick-room="${c.id}">View Room →</button>
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="panel panel-glow span-4">
          <div class="panel-head">
            <div>
              <div class="kicker">Early-Support Watchlist</div>
              <div class="panel-title">Targeted Support (${watchlist.length})</div>
              <div class="panel-sub">Staff only · Click any child for 5-Axis Radar</div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:9px">
            ${watchlist.map((s) => `
              <button type="button" class="demo-card" data-open-spotlight="${s.id}" style="padding:10px 12px">
                <div style="display:flex;align-items:center;gap:10px;min-width:0">
                  ${miniAvatar(s.avatar, s.name, "sz-44")}
                  <div style="min-width:0">
                    <div style="font-weight:700;font-size:12.5px">${esc(s.name)} <span style="color:var(--text-muted);font-weight:500">(${s.classroomId})</span></div>
                    <div style="font-size:11px;color:var(--warn)">${esc(s.kpi.domainBalanceLabel)} · Mastery ${s.kpi.masteryIndex}%</div>
                  </div>
                </div>
                <span class="mono" style="font-size:11px;color:var(--accent-text)">Inspect →</span>
              </button>
            `).join("")}
          </div>
        </div>
      </div>

      ${renderSafetyHistory(null)}
      ${renderTelemetryTable(activeStudents, true)}
    `;
  }


  // ==========================================================================
  // ADMIN · LIVE CLASSROOM VIEW (opened by View Room → and C1–C5 Quick Room Jump)
  // ==========================================================================
  function renderAdminRoomView(roomId) {
    const room = getClassroom(roomId) || state.classrooms[0];
    const kids = state.students.filter((s) => s.classroomId === room.id);
    const tm = D.teacherMetricsByRoom[room.id] || {};
    const cap = (room.tnRatioMax || 10) * room.staffCount;
    const open = cap - room.presentCount;
    const avg = (key) => kids.length ? Math.round(kids.reduce((a, s) => a + (s.kpi[key] || 0), 0) / kids.length) : 0;
    const quiet = tm.quietChildId ? getStudent(tm.quietChildId) : null;
    return `
      <div class="room-breadcrumb" id="room-breadcrumb">
        <button type="button" class="btn btn-secondary btn-sm" data-back-director id="btn-back-director">← Back to Director Command</button>
        <div class="room-breadcrumb-path"><span>Director Command</span><span>/</span><strong>Live Classroom View · ${esc(room.id)}</strong></div>
        <div class="segmented room-switch" role="group" aria-label="Switch classroom">
          ${state.classrooms.map((c) => `<button type="button" class="seg-btn ${c.id === room.id ? 'active' : ''}" data-quick-room="${c.id}">${c.id}</button>`).join("")}
        </div>
      </div>

      <section class="parent-hero room-hero">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
            <span class="badge badge-aurora">${esc(room.id)} · ${esc(room.ageLabel || '')}</span>
            <span class="badge ${open <= 0 ? 'badge-warn' : 'badge-ok'}">${open <= 0 ? 'At Ratio Limit' : open + ' Open Seats'} · ${esc(room.tnRatioLabel || '')}</span>
          </div>
          <h1 id="room-view-title" style="font-size:26px;line-height:1.1">${esc(room.name)} · Live Classroom View</h1>
          <div style="font-size:12.5px;color:var(--text-secondary);margin-top:4px">Lead Teacher: <strong>${esc(room.teacher)}</strong> · ${room.staffCount} adult${room.staffCount > 1 ? 's' : ''} on floor · ${room.presentCount} present / ${cap} capacity</div>
        </div>
        <div class="grid-3 room-hero-kpis">
          <div class="kpi-tile" style="padding:10px 12px"><div class="kpi-label">Avg Mastery</div><div class="kpi-val" style="font-size:20px">${avg('masteryIndex')}%</div></div>
          <div class="kpi-tile" style="padding:10px 12px"><div class="kpi-label">Intervention Closure</div><div class="kpi-val" style="font-size:20px">${tm.interventionClosurePct || '—'}%</div></div>
          <div class="kpi-tile" style="padding:10px 12px"><div class="kpi-label">Admin Time Reclaimed</div><div class="kpi-val" style="font-size:20px">${tm.adminHoursReclaimed || '—'}<span style="font-size:11px;color:var(--text-muted)"> hrs/wk</span></div></div>
        </div>
      </section>

      <div class="grid-12">
        <div class="panel span-8">
          <div class="panel-head">
            <div>
              <div class="kicker">${esc(room.id)} Live Roster</div>
              <div class="panel-title">${kids.length} Students · 3D Mini Profiles &amp; Win History</div>
              <div class="panel-sub">Click any child to open their Individual KPI Spotlight &amp; Comments history</div>
            </div>
          </div>
          <div class="grid-2" id="room-student-list">
            ${kids.map((s) => {
              const all = commentsFor(s, "staff");
              const latestWin = all.find((c) => c.category === "Win / Joy");
              return `
              <div class="roster-card" data-room-student="${s.id}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
                  <button type="button" data-open-spotlight="${s.id}" style="display:flex;align-items:center;gap:11px;background:none;border:none;padding:0;color:inherit;cursor:pointer;text-align:left;min-width:0">
                    ${miniAvatar(s.avatar, s.name, "sz-52")}
                    <div style="min-width:0">
                      <div style="font-weight:700;font-size:14px;color:var(--text)">${esc(s.name)}</div>
                      <div style="font-size:11px;color:var(--text-muted)">${esc(s.age)} · ${esc(s.lastCare)}</div>
                    </div>
                  </button>
                  <button type="button" data-open-spotlight="${s.id}" style="background:none;border:none;padding:0;cursor:pointer" title="Open Individual KPI Spotlight">${renderKpiRing(s.kpi.masteryIndex, 48)}</button>
                </div>
                ${renderAttendanceBar(s)}
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                  ${readinessBadge(s.kpi.readiness)}
                  <span class="badge badge-neutral">Balance ${s.kpi.domainBalance}</span>
                  <span class="badge badge-neutral">Ready ${s.kpi.nextStageReadiness}%</span>
                  ${s.allergy !== "None" ? '<span class="badge badge-danger">⚠ ' + esc(s.allergy) + '</span>' : ''}
                </div>
                ${latestWin ? `<div class="card-latest-win"><span class="mono hist-stamp">${esc(latestWin.timestamp)}</span> · ${esc(latestWin.text)}</div>` : ''}
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button type="button" class="btn btn-secondary btn-xs" data-care="${s.id}|Joy">Log Joy ★</button>
                  <button type="button" class="hist-pill" data-open-history="${s.id}">View ${all.length} past note${all.length === 1 ? '' : 's'} →</button>
                </div>
              </div>`;
            }).join("")}
          </div>
        </div>

        <div class="span-4" style="display:flex;flex-direction:column;gap:14px">
          <div class="panel panel-glow">
            <div class="kicker">Today's 30-Second Sensory Ritual</div>
            <div class="panel-title" style="margin-top:4px">${esc(room.ritualTitle || '')}</div>
            <p style="font-size:12px;color:var(--text-secondary);margin:6px 0 0">${esc(room.ritualSteps || '')}</p>
          </div>
          <div class="panel">
            <div class="kicker">Classroom Focus Takeaways</div>
            <div class="panel-title" style="margin:4px 0 10px">Top 3 Coaching Cues</div>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:12px;color:var(--text-secondary)">
              ${(room.takeaways || []).map((t, i) => `
                <div style="padding:9px 11px;border-radius:10px;background:var(--bg-subtle);border:1px solid var(--border)">
                  <strong style="color:var(--text)">${i + 1}. ${esc(t.title)}</strong>
                  <div style="font-size:10.5px;color:var(--text-muted);margin:2px 0">${esc(t.domain)} · ${esc(t.code)} · ${esc(t.affected)}</div>
                  ${esc(t.action)}
                </div>`).join("")}
            </div>
          </div>
          ${quiet ? `
          <div class="panel">
            <div class="kicker">Quiet-Child Equity Check</div>
            <div style="display:flex;align-items:center;gap:10px;margin-top:8px">
              ${miniAvatar(quiet.avatar, quiet.name, "sz-44")}
              <div style="flex:1;min-width:0">
                <div style="font-weight:700;font-size:13px">${esc(quiet.name)}</div>
                <div style="font-size:11px;color:var(--text-muted)">${quiet.kpi.daysSinceWin}d since last logged win</div>
              </div>
              <button type="button" class="btn btn-primary btn-xs" data-care="${quiet.id}|Joy">Log Joy</button>
            </div>
          </div>` : ''}
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // TEACHER VIEW (COCKPIT KPIs, ROSTER WITH BITMOJIS, QUIET-CHILD CHECK, BATCH SCAN)
  // ==========================================================================

  // ==========================================================================
  // TEACHER TABLET PHOTO UPLOAD · Camera / Photo Library → compress → tag → Parent Portal Moments
  // ==========================================================================
  const PHOTOS_KEY = "lr_os_teacher_photos_v1";
  const PHOTO_TAGS = ["Learning Moment", "Sensory", "Outdoor Play", "Artwork", "Milestone"];
  const PHOTO_TAG_CLASS = { "Learning Moment": "pt-learn", "Sensory": "pt-sensory", "Outdoor Play": "pt-outdoor", "Artwork": "pt-art", "Milestone": "pt-milestone" };

  function samplePhotoStamp(daysAgo, hh, mm) {
    const d = new Date(); d.setDate(d.getDate() - daysAgo); d.setHours(hh, mm, 0, 0);
    return { iso: localISO(d), stamp: formatStamp(d) };
  }
  function seedSamplePhotos() {
    const a = samplePhotoStamp(0, 9, 42), b = samplePhotoStamp(0, 10, 15), c = samplePhotoStamp(0, 11, 5), e = samplePhotoStamp(1, 14, 20);
    return [
      { id: "ph-seed-1", sample: true, src: "./assets/moments/sample-garden.jpg", scope: "child", childId: "s-maya", roomId: "C4", tag: "Learning Moment", note: "Maya measured her sprout with cubes and counted 4 tall!", teacher: "Ms. Claire", iso: a.iso, stamp: a.stamp },
      { id: "ph-seed-2", sample: true, src: "./assets/moments/sample-sensory.jpg", scope: "child", childId: "s-noah", roomId: "C1", tag: "Sensory", note: "Noah scooped and poured colored beans with both hands.", teacher: "Ms. Hannah", iso: b.iso, stamp: b.stamp },
      { id: "ph-seed-3", sample: true, src: "./assets/moments/sample-outdoor.jpg", scope: "room", childId: null, roomId: "C4", tag: "Outdoor Play", note: "Oaks enjoyed snack and story time under the garden trees.", teacher: "Ms. Claire", iso: c.iso, stamp: c.stamp },
      { id: "ph-seed-4", sample: true, src: "./assets/moments/sample-artwork.jpg", scope: "child", childId: "s-leo", roomId: "C3", tag: "Artwork", note: "Leo painted leaves and practiced big strokes.", teacher: "Ms. Rachel", iso: e.iso, stamp: e.stamp }
    ];
  }
  function loadPhotoStore() {
    const seeds = seedSamplePhotos();
    try {
      const raw = localStorage.getItem(PHOTOS_KEY);
      if (!raw) return seeds;
      const saved = JSON.parse(raw);
      const deleted = new Set(saved.deletedSeeds || []);
      const uploaded = Array.isArray(saved.uploaded) ? saved.uploaded : [];
      return uploaded.concat(seeds.filter((s) => !deleted.has(s.id)));
    } catch (_) { return seeds; }
  }
  function savePhotoStore() {
    const uploaded = state.photos.filter((p) => !p.sample);
    const keptSeeds = new Set(state.photos.filter((p) => p.sample).map((p) => p.id));
    const deletedSeeds = seedSamplePhotos().filter((s) => !keptSeeds.has(s.id)).map((s) => s.id);
    for (let drop = 0; drop <= uploaded.length; drop++) {
      try {
        localStorage.setItem(PHOTOS_KEY, JSON.stringify({ uploaded: uploaded.slice(drop), deletedSeeds }));
        if (drop > 0) toast("Storage was full — the oldest saved photo was cleared.");
        return true;
      } catch (_) { /* quota: drop oldest uploaded and retry */ }
    }
    toast("Could not save photo on this tablet (storage full).");
    return false;
  }
  state.photos = loadPhotoStore();
  state.photoDraft = { items: [], target: "", tag: "Learning Moment", note: "", busy: false };
  state.photoScrollPending = false;

  window.addEventListener("storage", (e) => {
    if (e.key === PHOTOS_KEY) { state.photos = loadPhotoStore(); if (state.signedIn) render(); }
  });

  function sortPhotos(list) { return list.slice().sort((a, b) => String(b.iso).localeCompare(String(a.iso))); }
  function photoRecipientLabel(p) {
    if (p.scope === "room") {
      const rm = getClassroom(p.roomId);
      return "Whole Classroom · " + p.roomId;
    }
    const s = getStudent(p.childId);
    return s ? s.name : "Child";
  }
  function photosForChild(child) {
    return sortPhotos(state.photos.filter((p) => (p.scope === "child" && p.childId === child.id) || (p.scope === "room" && p.roomId === child.classroomId)));
  }
  function photoTagPill(tag) {
    if (!tag) return "";
    return '<span class="photo-tag ' + (PHOTO_TAG_CLASS[tag] || "") + '">' + esc(tag) + '</span>';
  }

  function compressImageFile(file, maxSide, quality) {
    maxSide = maxSide || 1000; quality = quality || 0.78;
    return new Promise((resolve, reject) => {
      const done = (img, revoke) => {
        try {
          const w0 = img.naturalWidth || img.width, h0 = img.naturalHeight || img.height;
          const scale = Math.min(1, maxSide / Math.max(w0, h0));
          const w = Math.max(1, Math.round(w0 * scale)), h = Math.max(1, Math.round(h0 * scale));
          const c = document.createElement("canvas"); c.width = w; c.height = h;
          const ctx = c.getContext("2d");
          ctx.fillStyle = "#FFFFFF"; ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          if (revoke) URL.revokeObjectURL(revoke);
          resolve({ dataUrl: c.toDataURL("image/jpeg", quality), w, h });
        } catch (err) { reject(err); }
      };
      const viaImg = () => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => done(img, url);
        img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("bad image")); };
        img.src = url;
      };
      if (window.createImageBitmap) {
        createImageBitmap(file, { imageOrientation: "from-image" }).then((bmp) => done(bmp)).catch(viaImg);
      } else viaImg();
    });
  }

  async function handlePhotoFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => /^image\//.test(f.type) || /\.(heic|heif|jpe?g|png|webp)$/i.test(f.name));
    if (!files.length) { toast("Please choose a photo (JPG, PNG or HEIC)."); return; }
    state.photoDraft.busy = true;
    let added = 0;
    for (const f of files) {
      try {
        const out = await compressImageFile(f);
        state.photoDraft.items.push({ dataUrl: out.dataUrl, name: f.name });
        added++;
      } catch (_) { /* skip unreadable file */ }
    }
    state.photoDraft.busy = false;
    if (!state.photoDraft.target) state.photoDraft.target = defaultPhotoTarget();
    state.photoScrollPending = true;
    render();
    toast(added ? added + " photo" + (added > 1 ? "s" : "") + " ready — tag & post" : "That photo could not be read. Try a JPG or PNG.");
  }

  function defaultPhotoTarget() {
    const inRoom = state.students.filter((s) => s.classroomId === state.teacherRoomId);
    return inRoom.length ? inRoom[0].id : "room:" + state.teacherRoomId;
  }

  function postPhotoDraft() {
    const d = state.photoDraft;
    if (!d.items.length) { toast("Take or choose a photo first."); return; }
    const target = d.target || defaultPhotoTarget();
    const now = new Date();
    const isRoom = target.indexOf("room:") === 0;
    const child = isRoom ? null : getStudent(target);
    const roomId = isRoom ? target.slice(5) : (child ? child.classroomId : state.teacherRoomId);
    const teacher = (getClassroom(roomId) || {}).teacher || (state.currentUser ? state.currentUser.name : "Teacher");
    const newOnes = d.items.map((it, i) => ({
      id: "ph-" + Date.now() + "-" + i + "-" + Math.random().toString(36).slice(2, 6),
      sample: false, src: it.dataUrl,
      scope: isRoom ? "room" : "child", childId: isRoom ? null : target, roomId,
      tag: d.tag || "", note: (d.note || "").trim().slice(0, 140),
      teacher, iso: localISO(now), stamp: formatStamp(now)
    }));
    state.photos = newOnes.concat(state.photos);
    savePhotoStore();
    const who = isRoom ? "the whole " + roomId + " classroom" : (child ? child.name : "child");
    state.photoDraft = { items: [], target, tag: d.tag, note: "", busy: false };
    state.photoScrollPending = true;
    render();
    toast("Posted " + newOnes.length + " photo" + (newOnes.length > 1 ? "s" : "") + " for " + who + " · Live in Parent Portal");
  }

  function removePhoto(id) {
    const p = state.photos.find((x) => x.id === id);
    if (!p) return;
    state.photos = state.photos.filter((x) => x.id !== id);
    savePhotoStore();
    if (state.modal && state.modal.type === "photo-lightbox") state.modal = null;
    render();
    toast("Photo removed", () => { state.photos = [p].concat(state.photos); savePhotoStore(); render(); });
  }

  function photoInputsHtml(prefix) {
    return `
      <input type="file" id="${prefix}-camera-input" class="photo-file-input" accept="image/*" capture="environment" aria-hidden="true" tabindex="-1" />
      <input type="file" id="${prefix}-library-input" class="photo-file-input" accept="image/*" multiple aria-hidden="true" tabindex="-1" />
    `;
  }

  function renderPhotoCard(p, opts) {
    opts = opts || {};
    const child = p.scope === "child" ? getStudent(p.childId) : null;
    return `
      <figure class="photo-card ${p.sample ? "is-sample" : "is-upload"}" data-photo-id="${esc(p.id)}">
        <button type="button" class="photo-thumb-btn" data-photo-open="${esc(p.id)}" aria-label="Enlarge photo: ${esc(photoRecipientLabel(p))}">
          <img src="${esc(p.src)}" alt="${esc(p.tag || "Classroom moment")} · ${esc(photoRecipientLabel(p))}" loading="lazy" />
          <span class="photo-zoom-hint">Tap to enlarge</span>
        </button>
        <figcaption class="photo-meta">
          <div class="photo-meta-top">
            ${child ? miniAvatar(child.avatar, child.name, "sz-44") : '<span class="photo-room-chip">' + esc(p.roomId) + '</span>'}
            <div class="photo-meta-text">
              <div class="photo-who">${esc(photoRecipientLabel(p))}</div>
              <div class="photo-stamp">${esc(p.stamp)} · ${esc(p.teacher || "Teacher")}</div>
            </div>
          </div>
          ${p.tag ? '<div class="photo-tag-line">' + photoTagPill(p.tag) + '</div>' : ""}
          ${p.note ? '<div class="photo-note">“' + esc(p.note) + '”</div>' : ""}
          ${opts.canDelete ? '<button type="button" class="btn btn-ghost photo-delete" data-photo-delete="' + esc(p.id) + '" aria-label="Remove photo">🗑 Remove</button>' : ""}
        </figcaption>
      </figure>
    `;
  }

  function renderTeacherPhotoStudio() {
    const d = state.photoDraft;
    const rooms = state.classrooms;
    const target = d.target || defaultPhotoTarget();
    const feed = sortPhotos(state.photos);
    const roomFeed = feed.filter((p) => p.roomId === state.teacherRoomId);
    const otherCount = feed.length - roomFeed.length;
    const shown = roomFeed.concat(feed.filter((p) => p.roomId !== state.teacherRoomId));
    return `
      <section class="panel photo-studio" id="photo-studio" aria-label="Tablet Photo Upload">
        ${photoInputsHtml("tp")}
        <div class="photo-studio-head">
          <div>
            <div class="kicker">Tablet Camera · Parent Portal Moments</div>
            <div class="panel-title panel-title-serif">Share a Classroom Photo</div>
            <div class="panel-sub">Snap or pick photos on the tablet, tag a child or the whole classroom, and families see it instantly.</div>
          </div>
          <span class="badge badge-ok">${feed.length} shared</span>
        </div>

        <div class="photo-capture-row">
          <button type="button" class="photo-big-btn photo-big-primary" id="btn-take-photo">
            <span class="photo-big-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.6"/></svg></span>
            <span class="photo-big-text"><strong>Take Photo</strong><small>Opens the tablet camera</small></span>
          </button>
          <button type="button" class="photo-big-btn photo-big-secondary" id="btn-choose-library">
            <span class="photo-big-ico" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 8"/></svg></span>
            <span class="photo-big-text"><strong>Choose from Library</strong><small>Pick one or more photos</small></span>
          </button>
        </div>

        ${d.items.length ? `
          <div class="photo-draft" id="photo-draft">
            <div class="photo-draft-previews">
              ${d.items.map((it, i) => `
                <div class="photo-draft-thumb">
                  <img src="${it.dataUrl}" alt="Preview ${i + 1}" />
                  <button type="button" class="photo-draft-x" data-draft-remove="${i}" aria-label="Remove preview ${i + 1}">✕</button>
                </div>
              `).join("")}
              <div class="photo-draft-count">${d.items.length} photo${d.items.length > 1 ? "s" : ""} ready<br><small>Resized for fast, safe sharing</small></div>
            </div>

            <div class="photo-draft-fields">
              <label class="photo-field">
                <span class="photo-field-label">Share with</span>
                <select class="select photo-select" id="photo-target" aria-label="Recipient child or classroom">
                  ${rooms.map((rm) => `
                    <optgroup label="${esc(rm.name)}">
                      <option value="room:${rm.id}" ${target === "room:" + rm.id ? "selected" : ""}>Whole Classroom · ${rm.id}</option>
                      ${state.students.filter((s) => s.classroomId === rm.id).map((s) => `<option value="${s.id}" ${target === s.id ? "selected" : ""}>${esc(s.name)} · ${rm.id}</option>`).join("")}
                    </optgroup>
                  `).join("")}
                </select>
              </label>

              <div class="photo-field">
                <span class="photo-field-label">Moment tag <em>(optional)</em></span>
                <div class="photo-tag-row" role="group" aria-label="Moment tag">
                  ${PHOTO_TAGS.map((t) => `<button type="button" class="photo-tag-pick ${d.tag === t ? "active" : ""}" data-photo-tag="${esc(t)}" aria-pressed="${d.tag === t}">${esc(t)}</button>`).join("")}
                </div>
              </div>

              <label class="photo-field">
                <span class="photo-field-label">Teacher note <em>(optional)</em></span>
                <input type="text" class="input photo-note-input" id="photo-note" maxlength="140" value="${esc(d.note)}" placeholder="One line for families, e.g. Maya counted 6 seeds!" />
              </label>
            </div>

            <div class="photo-draft-actions">
              <button type="button" class="btn btn-secondary photo-cancel" id="btn-photo-cancel">Cancel</button>
              <button type="button" class="btn photo-post-btn" id="btn-photo-post">Post to Portal →</button>
            </div>
          </div>
        ` : ""}
      </section>

      <section class="panel photo-feed" id="teacher-photo-feed" aria-label="Today's Shared Photos">
        <div class="panel-head">
          <div>
            <div class="kicker">Classroom Feed · ${esc(state.teacherRoomId)} first</div>
            <div class="panel-title">Today's Shared Photos</div>
            <div class="panel-sub">${roomFeed.length} from ${esc(state.teacherRoomId)}${otherCount ? " · " + otherCount + " from other classrooms" : ""} · Remove clears practice uploads before the demo</div>
          </div>
        </div>
        ${shown.length ? `<div class="photo-grid">${shown.map((p) => renderPhotoCard(p, { canDelete: true })).join("")}</div>` : '<div class="photo-empty">No photos shared yet. Tap <strong>Take Photo</strong> or <strong>Choose from Library</strong> above.</div>'}
      </section>
    `;
  }

  function renderParentMoments(child) {
    if (!state.parentConsent.photos) {
      return `
        <section class="panel photo-feed" id="parent-moments">
          <div class="panel-head"><div><div class="kicker">Classroom Moments</div><div class="panel-title">${esc(child.name.split(" ")[0])}'s Photos</div></div></div>
          <div class="photo-empty">Classroom photos are hidden by your Privacy &amp; Consent setting.</div>
        </section>`;
    }
    const list = photosForChild(child);
    return `
      <section class="panel photo-feed parent-moments" id="parent-moments" aria-label="Classroom Moments and Photos">
        <div class="panel-head">
          <div>
            <div class="kicker">From the Classroom · Teacher Photos</div>
            <div class="panel-title panel-title-serif">${esc(child.name.split(" ")[0])}'s Classroom Moments</div>
            <div class="panel-sub">Photos shared by ${esc((getClassroom(child.classroomId) || {}).teacher || "your child's teacher")} · Tap any photo to enlarge</div>
          </div>
          <span class="badge badge-ok">${list.length} moment${list.length === 1 ? "" : "s"}</span>
        </div>
        ${list.length ? `<div class="photo-grid">${list.map((p) => renderPhotoCard(p)).join("")}</div>` : '<div class="photo-empty">No photos yet today — new classroom moments will appear here.</div>'}
      </section>
    `;
  }

  function renderPhotoLightbox() {
    const m = state.modal;
    const p = m && state.photos.find((x) => x.id === m.id);
    if (!p) return "";
    if (state.role === "parent" || isParentSession()) {
      const allowed = allowedParentChildIds().map(getStudent).filter(Boolean);
      if (!allowed.some((c) => photosForChild(c).some((x) => x.id === p.id))) return "";
    }
    const staff = state.role !== "parent" && !isParentSession();
    return `
      <div class="modal-backdrop photo-lightbox-backdrop" data-close-modal>
        <div class="modal photo-lightbox" role="dialog" aria-modal="true" aria-label="Photo moment" onclick="event.stopPropagation()">
          <button type="button" class="photo-lightbox-close" data-close-modal aria-label="Close photo">✕</button>
          <img class="photo-lightbox-img" src="${esc(p.src)}" alt="${esc(p.tag || "Classroom moment")}" />
          <div class="photo-lightbox-meta">
            <div class="photo-meta-top">
              <div class="photo-meta-text">
                <div class="photo-who">${esc(photoRecipientLabel(p))}</div>
                <div class="photo-stamp">${esc(p.stamp)} · ${esc(p.teacher || "Teacher")}</div>
              </div>
              ${photoTagPill(p.tag)}
            </div>
            ${p.note ? '<div class="photo-note">“' + esc(p.note) + '”</div>' : ""}
            ${staff ? '<button type="button" class="btn btn-ghost photo-delete" data-photo-delete="' + esc(p.id) + '">🗑 Remove photo</button>' : ""}
          </div>
        </div>
      </div>
    `;
  }

  function bindPhotoEvents() {
    const cam = document.getElementById("tp-camera-input");
    const lib = document.getElementById("tp-library-input");
    const takeBtn = document.getElementById("btn-take-photo");
    const libBtn = document.getElementById("btn-choose-library");
    if (takeBtn && cam) takeBtn.onclick = () => cam.click();
    if (libBtn && lib) libBtn.onclick = () => lib.click();
    [cam, lib].forEach((inp) => {
      if (inp) inp.onchange = (e) => { const fl = e.target.files; handlePhotoFiles(fl); };
    });
    const sel = document.getElementById("photo-target");
    if (sel) sel.onchange = (e) => { state.photoDraft.target = e.target.value; };
    const note = document.getElementById("photo-note");
    if (note) note.oninput = (e) => { state.photoDraft.note = e.target.value; };
    document.querySelectorAll("[data-photo-tag]").forEach((b) => {
      b.onclick = () => {
        const t = b.getAttribute("data-photo-tag");
        state.photoDraft.tag = state.photoDraft.tag === t ? "" : t;
        render();
      };
    });
    document.querySelectorAll("[data-draft-remove]").forEach((b) => {
      b.onclick = () => { state.photoDraft.items.splice(Number(b.getAttribute("data-draft-remove")), 1); render(); };
    });
    const cancel = document.getElementById("btn-photo-cancel");
    if (cancel) cancel.onclick = () => { state.photoDraft.items = []; state.photoDraft.note = ""; render(); };
    const post = document.getElementById("btn-photo-post");
    if (post) post.onclick = () => { if (liveOpsActive()) postPhotoDraftLive(); else postPhotoDraft(); };
    document.querySelectorAll("[data-photo-delete]").forEach((b) => {
      b.onclick = (e) => {
        e.stopPropagation();
        const pid = b.getAttribute("data-photo-delete");
        if (liveOpsActive() && window.LR_STORE.isUuid(pid)) removePhotoLive(pid);
        else removePhoto(pid);
      };
    });
    document.querySelectorAll("[data-photo-open]").forEach((b) => {
      b.onclick = () => { state.modal = { type: "photo-lightbox", id: b.getAttribute("data-photo-open") }; render(); };
    });
    const quick = document.getElementById("btn-topbar-photo");
    if (quick) quick.onclick = () => {
      state.teacherTab = "classroom"; state.photoScrollPending = true; state.mobileNavOpen = false; render();
    };
    if (state.photoScrollPending) {
      state.photoScrollPending = false;
      const el = document.getElementById(state.photoDraft.items.length ? "photo-draft" : "photo-studio");
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
    }
  }

  // ==========================================================================
  // CUBBY STICKER QR SCANNING — only children visible to the current session
  // ==========================================================================
  let liveCubbyRows = [];
  const cubbySaving = new Set();
  const cubbyNorm = (v) => String(v == null ? "" : v).trim().toUpperCase();
  const cubbyInitials = (s) => String((s && s.name) || "").split(/[^A-Za-z]+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 3).toUpperCase();

  function cubbyRoster() {
    return (state.students || []).filter((s) => s && !isPendingStudent(s) && s.classroomId && (!state.liveBackend || !!s.dbId));
  }

  function computeCubbyCode(student, roster) {
    if (!student || !student.classroomId) return "";
    if (student.cubbyCode) return cubbyNorm(student.cubbyCode);
    const initials = cubbyInitials(student) || "CH";
    // Preserve printed codes for existing children regardless of live query order.
    if (!roster && state.liveBackend) {
      const seedRoom = (D.students || []).filter((s) => s.classroomId === student.classroomId);
      const seedIdx = seedRoom.findIndex((s) => student.legacyCode && s.id === student.legacyCode);
      if (seedIdx >= 0 && cubbyInitials(seedRoom[seedIdx]) === cubbyInitials(student)) {
        return student.classroomId + "-" + initials + String(seedIdx + 1).padStart(2, "0");
      }
      const added = cubbyRoster().filter((s) => {
        if (s.classroomId !== student.classroomId) return false;
        const seed = (D.students || []).find((x) => s.legacyCode && x.id === s.legacyCode);
        return !(seed && seed.classroomId === s.classroomId && cubbyInitials(seed) === cubbyInitials(s));
      }).sort((a, b) => String(a.enrolledAt || "").localeCompare(String(b.enrolledAt || "")) || String(a.name).localeCompare(String(b.name)) || String(a.id).localeCompare(String(b.id)));
      const ai = added.findIndex((s) => s.id === student.id);
      return student.classroomId + "-" + initials + String(seedRoom.length + Math.max(0, ai) + 1).padStart(2, "0");
    }
    const list = (roster || cubbyRoster()).filter((s) => s.classroomId === student.classroomId);
    const idx = Math.max(1, list.findIndex((s) => s.id === student.id) + 1);
    return student.classroomId + "-" + initials + String(idx).padStart(2, "0");
  }

  function resolveCubbyStudent(childCode, roomHint) {
    const code = cubbyNorm(childCode);
    if (!code || /^SLOT-\d*$/.test(code)) return null;
    const hint = cubbyNorm(roomHint);
    const roster = cubbyRoster().filter((s) => !hint || cubbyNorm(s.classroomId) === hint);
    const hit = roster.find((s) => cubbyNorm(s.id) === code ||
      (s.legacyCode && (cubbyNorm(s.legacyCode) === code || cubbyNorm(s.legacyCode).replace(/^S-/, "") === code)) ||
      (!state.liveBackend && cubbyNorm(s.id).replace(/^S-/, "") === code) ||
      (s.cubbyCode && cubbyNorm(s.cubbyCode) === code));
    if (hit) return hit;
    const exact = roster.filter((s) => computeCubbyCode(s) === code);
    if (exact.length) return exact.length === 1 ? exact[0] : null;
    const m = code.match(/^(C[1-5])-([A-Z]{1,3})(\d*)$/);
    if (m) {
      const known = (D.students || []).some((s) => computeCubbyCode(s, D.students) === code);
      if (known) return null;
      const candidates = roster.filter((s) => cubbyNorm(s.classroomId) === m[1] && cubbyInitials(s) === m[2]);
      return candidates.length === 1 ? candidates[0] : null;
    }
    const named = roster.filter((s) => cubbyNorm(String(s.name || "").split(" ")[0]) === code);
    return named.length === 1 ? named[0] : null;
  }

  function parseQrPayload(raw) {
    const text = String(raw || "").trim();
    if (!text) return null;
    const sep = text.includes("|") ? "|" : ":";
    const parts = text.split(sep).map((p) => p.trim());
    if (parts[0].toUpperCase() !== "LR") return null;
    if ((parts[1] || "").toUpperCase() === "CUBBY") {
      if (parts.length !== 3 && parts.length !== 4) return null;
      const classroomId = parts.length === 4 ? parts[2].toUpperCase() : "";
      const childCode = (parts.length === 4 ? parts[3] : parts[2] || "").toUpperCase();
      const student = resolveCubbyStudent(childCode, classroomId);
      return { kind: "cubby", raw: text, classroomId: classroomId || (student ? student.classroomId : ""), childCode, student };
    }
    if (/^W\d+$/i.test(parts[1] || "") && /^D\d+$/i.test(parts[2] || "") && (parts.length === 5 || parts.length === 6)) {
      const week = parseInt(parts[1].slice(1), 10);
      const day = parseInt(parts[2].slice(1), 10);
      const classroomId = (parts[3] || "").toUpperCase();
      const subject = (parts[4] || "").toUpperCase();
      const tail = (parts[5] || "MASTER").toUpperCase();
      const isMaster = tail === "MASTER";
      const student = isMaster ? null : resolveCubbyStudent(tail, classroomId);
      return { kind: "sheet", raw: text, week, day, classroomId, subject, tail, isMaster, student };
    }
    return null;
  }

  window.LR_SCANNER = { computeCubbyCode, resolveCubbyStudent, parseQrPayload };

  function cubbySubject(raw) {
    const code = cubbyNorm(raw);
    const names = { LIT: "LITERACY", LITERACY: "LITERACY", MA: "MATH", MATH: "MATH", MAT: "MATH", DIS: "DISCOVERY", DISC: "DISCOVERY", DISCOVERY: "DISCOVERY" };
    return names[code] || code;
  }

  function visibleScanEntries() {
    return D.pendingBatchScans.filter((sc) => !sc.cubby ||
      (!!sc.live === !!state.liveBackend && (!sc.live || sc.actor === (state.currentUser && state.currentUser.id))));
  }

  function cubbyWorkText(sc) {
    return "Completed worksheet: Week " + sc.week + ", Day " + sc.day + " · " + sc.baseSubject + " (cubby sticker " + sc.childCode + ").";
  }

  function parseCubbyWork(body) {
    const m = String(body || "").match(/^Completed worksheet: Week (\d+), Day (\d+) · ([A-Z]+) \(cubby sticker ([A-Z0-9-]+)\)\.$/);
    return m ? { week: Number(m[1]), day: Number(m[2]), subject: m[3], childCode: m[4] } : null;
  }

  function portfolioCubbyWork(child) {
    if (!child) return [];
    if (state.liveBackend) {
      if (!child.dbId) return [];
      return liveCubbyRows.filter((r) => r.child_id === child.dbId).map((r) => {
        const parsed = parseCubbyWork(r.body);
        return parsed ? Object.assign(parsed, { id: r.id, author: r.author_name || "Teacher", stamp: formatStamp(new Date(r.created_at)) }) : null;
      }).filter(Boolean);
    }
    return D.pendingBatchScans.filter((sc) => sc.cubby && !sc.live && sc.childId === child.id && state.verifiedScanIds.includes(sc.id))
      .map((sc) => ({ id: sc.id, week: sc.week, day: sc.day, subject: sc.baseSubject, childCode: sc.childCode, author: sc.author || "Teacher", stamp: sc.stamp || "Today" }));
  }

  function renderCubbyPortfolio(child) {
    if (!child || !state.parentConsent || !state.parentConsent.completedWork) return "";
    const work = portfolioCubbyWork(child);
    if (!work.length) return "";
    return '<section class="cubby-portfolio" id="parent-cubby-portfolio" aria-label="Recently completed classroom work">' +
      '<div class="cubby-heading"><div><div class="kicker">Classroom Paper-to-Portal</div>' +
      '<div class="panel-title">' + esc(String(child.name || "").split(" ")[0]) + "'s Recently Completed Work</div></div>" +
      '<span class="cubby-status">✓ Teacher verified</span></div>' +
      work.map((w) => '<div class="cubby-portfolio-item">' + miniAvatar(child.avatar, child.name, "sz-44") +
        '<div class="cubby-copy"><strong>Week ' + w.week + ' · Day ' + w.day + ' · ' + esc(w.subject.charAt(0) + w.subject.slice(1).toLowerCase()) + '</strong>' +
        '<div>Verified by ' + esc(w.author) + ' · ' + esc(w.stamp) + '</div></div></div>').join("") +
      '</section>';
  }

  function renderCubbyScanBar() {
    const roster = cubbyRoster();
    const preferred = roster.find((s) => s.legacyCode === "s-maya" || s.id === "s-maya") ||
      roster.find((s) => s.classroomId === state.teacherRoomId) || roster[0];
    const room = preferred ? preferred.classroomId : (state.teacherRoomId || "C4");
    const defaultCubby = preferred ? "LR|CUBBY|" + room + "|" + computeCubbyCode(preferred) : "";
    const defaultMaster = "LR|W1|D3|" + room + "|LITERACY|MASTER";
    const last = state.lastCubbyMatch && !!state.lastCubbyMatch.live === !!state.liveBackend ? state.lastCubbyMatch : null;
    const lastSt = last ? getStudent(last.childId) : null;
    const lastScan = last ? D.pendingBatchScans.find((x) => x.id === last.scanId) : null;
    let html = '<section class="cubby-scan" id="cubby-scan-bar" aria-label="Cubby sticker and master sheet scanner">' +
      '<div class="cubby-heading"><div><div class="cubby-title">Cubby Sticker + Master Sheet</div>' +
      '<div class="cubby-sub">Pair a late arrival\'s cubby sticker with the sheet they completed.</div></div><button type="button" class="btn btn-primary cubby-submit" id="btn-scan-cubby">Scan Cubby + Master →</button></div>' +
      '<div class="cubby-fields">' +
      '<label class="cubby-field"><span>Cubby sticker QR</span><input type="text" id="cubby-qr-input" autocomplete="off" spellcheck="false" value="' +
      esc(state.cubbyQrDraft != null ? state.cubbyQrDraft : defaultCubby) + '" placeholder="LR|CUBBY|C4|C4-MC01" /></label>' +
      '<label class="cubby-field"><span>Master sheet QR</span><input type="text" id="master-qr-input" autocomplete="off" spellcheck="false" value="' +
      esc(state.masterQrDraft != null ? state.masterQrDraft : defaultMaster) + '" placeholder="LR|W1|D3|C4|LITERACY|MASTER" /></label>' +
      '</div>';
    if (lastSt) {
      html += '<div class="cubby-match" id="cubby-match" role="status">' + miniAvatar(lastSt.avatar, lastSt.name, "sz-44") +
        '<div class="cubby-copy"><strong>Matched: ' + esc(lastSt.name) + ' (' + esc(lastSt.classroomId) + ' · ' + esc(last.childCode) + ')</strong><div>' +
        (lastScan && state.verifiedScanIds.includes(lastScan.id) ? "Auto-sorted to portfolio · synced to parent" : "Matched to this child · ready for 1-tap verification") +
        '</div></div></div>';
    }
    if (state.cubbyError) html += '<div class="cubby-error" id="cubby-error" role="alert">' + esc(state.cubbyError) + '</div>';
    return html + '</section>';
  }

  function clearCubbySession() {
    const removed = new Set(D.pendingBatchScans.filter((sc) => sc.cubby && sc.live).map((sc) => sc.id));
    D.pendingBatchScans = D.pendingBatchScans.filter((sc) => !removed.has(sc.id));
    state.verifiedScanIds = state.verifiedScanIds.filter((id) => !removed.has(id));
    liveCubbyRows = [];
    state.lastCubbyMatch = null;
    state.cubbyError = "";
    state.cubbyQrDraft = null;
    state.masterQrDraft = null;
  }

  async function verifyCubbyScan(sc) {
    if (!sc || state.verifiedScanIds.includes(sc.id) || cubbySaving.has(sc.id)) return;
    const st = getStudent(sc.childId);
    if (!st || !["teacher", "admin"].includes(state.role) || !!sc.live !== !!state.liveBackend) return;
    const actor = state.currentUser && state.currentUser.id;
    if (sc.live) {
      cubbySaving.add(sc.id);
      render();
      try {
        const row = await window.LR_STORE.insertTeacherComment(st.dbId, st.classroomId, {
          author: authorName(), category: "Completed Work", text: cubbyWorkText(sc), visibility: "family"
        });
        if (!state.liveBackend || !state.currentUser || state.currentUser.id !== actor) {
          cubbySaving.delete(sc.id);
          return;
        }
        liveCubbyRows = [row].concat(liveCubbyRows.filter((r) => r.id !== row.id));
        sc.dbId = row.id;
        const current = getStudent(st.id);
        if (current) {
          const d = new Date(row.created_at);
          current.comments = current.comments || [];
          if (!current.comments.some((c) => c.id === row.id)) {
            current.comments.unshift({ id: row.id, dateISO: localISO(d), timestamp: formatStamp(d), author: row.author_name, category: row.category, text: row.body, visibility: row.visibility, seed: false });
          }
        }
      } catch (err) {
        cubbySaving.delete(sc.id);
        toast("Could not save this sheet to the portfolio: " + (err.message || err));
        render();
        return;
      }
      cubbySaving.delete(sc.id);
    }
    sc.author = authorName();
    sc.stamp = formatStamp(new Date());
    state.verifiedScanIds.push(sc.id);
    state.researchObsCount += 1;
    toast("Verified & synced to Parent Portfolio (+1 Research Observation)", async () => {
      if (!!sc.live !== !!state.liveBackend || (state.currentUser && state.currentUser.id) !== actor) return;
      try {
        if (sc.live && sc.dbId) {
          await window.LR_STORE.deleteTeacherComment(sc.dbId);
          liveCubbyRows = liveCubbyRows.filter((r) => r.id !== sc.dbId);
          const current = getStudent(sc.childId);
          if (current) current.comments = (current.comments || []).filter((c) => c.id !== sc.dbId);
          sc.dbId = null;
        }
        state.verifiedScanIds = state.verifiedScanIds.filter((x) => x !== sc.id);
        state.researchObsCount -= 1;
      } catch (err) {
        toast("Could not undo this verification: " + (err.message || err));
      }
      render();
    });
    render();
  }

  function bindCubbyScanner() {
    const ci = document.getElementById("cubby-qr-input");
    const mi = document.getElementById("master-qr-input");
    const btn = document.getElementById("btn-scan-cubby");
    if (!ci || !mi || !btn) return;
    ci.oninput = () => { state.cubbyQrDraft = ci.value; };
    mi.oninput = () => { state.masterQrDraft = mi.value; };
    const fail = (msg) => {
      state.cubbyError = msg;
      state.lastCubbyMatch = null;
      toast(msg);
      render();
    };
    btn.onclick = () => {
      if (!["teacher", "admin"].includes(state.role)) return;
      const cubbyVal = ci.value.trim(), masterVal = mi.value.trim();
      state.cubbyQrDraft = cubbyVal;
      state.masterQrDraft = masterVal;
      const cubby = parseQrPayload(cubbyVal);
      const sheet = parseQrPayload(masterVal);
      if (!cubby || cubby.kind !== "cubby" || !cubby.student) {
        fail("Unrecognized cubby sticker QR — no child available to you matches this sticker.");
        return;
      }
      if (!sheet || sheet.kind !== "sheet" || sheet.week < 1 || sheet.week > 52 || sheet.day < 1 || sheet.day > 5 ||
          !["LITERACY", "MATH", "DISCOVERY"].includes(cubbySubject(sheet.subject))) {
        fail("Unrecognized worksheet QR — expected LR|W1|D3|C4|LITERACY|MASTER.");
        return;
      }
      const st = cubby.student;
      if (sheet.classroomId !== cubbyNorm(st.classroomId)) {
        fail("This sheet is for " + (sheet.classroomId || "another classroom") + ", but " + st.name + " is in " + st.classroomId + ".");
        return;
      }
      if (!sheet.isMaster && (!sheet.student || sheet.student.id !== st.id)) {
        fail("This personalized sheet belongs to a different child.");
        return;
      }
      const subject = cubbySubject(sheet.subject);
      const canonical = computeCubbyCode(st) || cubby.childCode;
      const actor = state.currentUser && state.currentUser.id;
      const scanId = "scan-cubby-" + st.id + "-w" + sheet.week + "d" + sheet.day + "-" + subject.toLowerCase() + (state.liveBackend ? "-live" : "");
      const existing = D.pendingBatchScans.find((x) => x.id === scanId);
      if (!existing) {
        const saved = state.liveBackend ? liveCubbyRows.find((r) => {
          const w = r.child_id === st.dbId ? parseCubbyWork(r.body) : null;
          return w && w.week === sheet.week && w.day === sheet.day && w.subject === subject;
        }) : null;
        state.verifiedScanIds = state.verifiedScanIds.filter((x) => x !== scanId);
        D.pendingBatchScans.unshift({
          id: scanId, cubby: true, live: !!state.liveBackend, actor,
          childId: st.id, classroomId: st.classroomId, childCode: canonical,
          week: sheet.week, day: sheet.day, baseSubject: subject,
          qrCode: cubby.raw, masterQr: sheet.raw,
          subject: "W" + sheet.week + " D" + sheet.day + " · " + subject + " (Cubby Sticker)",
          aiConfidence: 0.99, defaultSupport: "Independent",
          suggestedNote: "Routed via cubby sticker " + cubby.childCode + " + Master sheet " + sheet.raw + ".",
          dbId: saved ? saved.id : null
        });
        if (saved) state.verifiedScanIds.push(scanId);
      }
      state.cubbyError = "";
      state.lastCubbyMatch = { childId: st.id, childCode: canonical, scanId, live: !!state.liveBackend };
      state.batchScanStage = "ready";
      toast("Cubby QR " + cubby.childCode + " matched " + st.name + " (" + st.classroomId + ") — " +
        (existing ? "already in the scan tray" : "ready to verify"));
      render();
    };
    [ci, mi].forEach((input, i) => {
      input.onkeydown = (e) => {
        if (e.key !== "Enter") return;
        e.preventDefault();
        if (i === 0) mi.focus();
        else btn.click();
      };
    });
  }

  function renderTeacher() {
    const room = getClassroom(state.teacherRoomId) || state.classrooms[3];
    const roomStudents = enrolledStudents().filter((s) => s.classroomId === room.id);
    const tm = D.teacherMetricsByRoom[room.id] || D.teacherMetricsByRoom.C4;
    const quietChild = getStudent(tm.quietChildId) || roomStudents[0];

    const cockpitStrip = `
      <div class="grid-4">
        <div class="kpi-tile">
          <div class="kpi-top">
            <span class="kpi-label">Intervention Closure Rate</span>
            <span class="badge badge-ok">14-Day Rebound</span>
          </div>
          <div class="kpi-val">${tm.interventionClosurePct}%</div>
          <div class="kpi-foot"><span>Children rebounded after micro-cue</span></div>
        </div>

        <div class="kpi-tile">
          <div class="kpi-top">
            <span class="kpi-label">Admin Time Reclaimed</span>
            <span class="badge badge-aurora">QR Batch Scan</span>
          </div>
          <div class="kpi-val">${tm.adminHoursReclaimed} <span style="font-size:14px;color:var(--text-muted)">hrs/wk</span></div>
          <div class="kpi-foot"><span>Zero manual assessment typing</span></div>
        </div>

        <div class="kpi-tile" style="border-color:rgba(245,158,11,0.32)">
          <div class="kpi-top">
            <span class="kpi-label">Quiet-Child Equity Check</span>
            <span class="badge badge-warn">${tm.quietChildDays}d Since Win</span>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:2px">
            <div style="display:flex;align-items:center;gap:8px;min-width:0">
              ${miniAvatar(quietChild.avatar, quietChild.name, "sz-44")}
              <div style="min-width:0">
                <div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(quietChild.name.split(" ")[0])}</div>
                <div style="font-size:10.5px;color:var(--text-muted)">Due for a Joy note</div>
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-xs" data-care="${quietChild.id}|Joy">Log Joy</button>
          </div>
        </div>

        <div class="kpi-tile">
          <div class="kpi-top">
            <span class="kpi-label">Classroom Resilience</span>
            <span class="badge ${state.offlineMode?'badge-warn':'badge-ok'}">${state.offlineMode?'Offline':'Online'}</span>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:4px">
            <span style="font-size:12px;color:var(--text-secondary)">${state.offlineMode ? state.offlineQueue.length + " queued logs" : "Instant parent sync"}</span>
            <button type="button" class="btn btn-secondary btn-xs" id="btn-toggle-offline">${state.offlineMode ? "Reconnect" : "Test Offline"}</button>
          </div>
        </div>
      </div>
    `;

    if (state.teacherTab === "messages") {
      return cockpitStrip + renderStaffMessagingWorkspace("teacher");
    }

    if (state.teacherTab === "photos") {
      return cockpitStrip + renderTeacherPhotoStudio();
    }
    if (state.teacherTab === "worksheets") {
      return renderWorksheetsHub("teacher");
    }

    if (state.teacherTab === "kpis") {
      return cockpitStrip + renderTelemetryTable(roomStudents, false);
    }

    if (state.teacherTab === "floater") {
      const fKids = state.floaterRoomFilter === "ALL" ? state.students : state.students.filter((s) => s.classroomId === state.floaterRoomFilter);
      return cockpitStrip + `
        <div class="panel">
          <div class="panel-head">
            <div>
              <div class="kicker">Floater Safety Mode</div>
              <div class="panel-title">All-Campus Allergy, Care &amp; Safe-Release Roster</div>
            </div>
            <div class="segmented">
              ${["ALL", "C1", "C2", "C3", "C4", "C5"].map((rm) => `
                <button type="button" class="seg-btn ${state.floaterRoomFilter===rm?'active':''}" data-floater-room="${rm}">${rm}</button>
              `).join("")}
            </div>
          </div>
          <div class="grid-3">
            ${fKids.map((s) => `
              <div class="roster-card">
                <div style="display:flex;align-items:center;gap:10px">
                  ${miniAvatar(s.avatar, s.name, "sz-44")}
                  <div style="flex:1;min-width:0">
                    <div style="font-weight:700;font-size:13px">${esc(s.name)} <span style="color:var(--text-muted)">(${s.classroomId})</span></div>
                    <div style="font-size:11px;color:${s.allergy!=='None'?'var(--danger)':'var(--text-muted)'}">${s.allergy !== 'None' ? '⚠ ' + esc(s.allergy) : 'No known allergies'}</div>
                  </div>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <button type="button" class="btn btn-secondary btn-xs" data-care="${s.id}|Meal">Meal</button>
                  <button type="button" class="btn btn-secondary btn-xs" data-care="${s.id}|Nap">Nap</button>
                  <button type="button" class="btn btn-secondary btn-xs" data-open-release="${s.id}">Safe Release</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    if (state.teacherTab === "scan") {
      return cockpitStrip + `
        <div class="panel panel-glow">
          <div class="panel-head">
            <div>
              <div class="kicker">2:30 PM Paper-to-Portal Pipeline</div>
              <div class="panel-title">QR Batch Scan &amp; 1-Tap Teacher Verification</div>
              <div class="panel-sub">Verifying a sheet instantly updates the child's Parent Portfolio &amp; increments the Director Research Counter</div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="btn-run-batch-scan">${state.batchScanStage === "ready" ? "Re-Scan Tray" : "Run 2:30 PM Batch Scan"}</button>
          </div>

          ${renderCubbyScanBar()}

          <div class="grid-3">
            ${visibleScanEntries().map((sc) => {
              const st = getStudent(sc.childId) || (state.students || []).find((x) => x.legacyCode === sc.childId);
              if (!st) return "";
              const verified = state.verifiedScanIds.includes(sc.id);
              return `
                <div class="roster-card ${sc.cubby ? 'cubby-scan-item' : ''}" data-scan-id="${esc(sc.id)}" style="${verified ? 'border-color:rgba(16,245,160,0.45);background:var(--ok-soft)' : ''}">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
                    <div style="display:flex;align-items:center;gap:10px">
                      ${miniAvatar(st.avatar, st.name, "sz-52")}
                      <div>
                        <div style="font-weight:700;font-size:13.5px">${esc(st.name)}</div>
                        <div style="font-size:11px;color:var(--text-muted)">${esc(sc.subject)} · ${Math.round(sc.aiConfidence*100)}% match</div>
                      </div>
                    </div>
                    ${renderQrSvg(sc.qrCode, 44)}
                  </div>
                  <div style="font-size:12px;color:var(--text-secondary)">${esc(sc.suggestedNote)}</div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto">
                    <span class="badge badge-aurora">${esc(sc.defaultSupport)}</span>
                    ${verified
                      ? '<span class="badge badge-ok">✓ Synced to Parent</span>'
                      : '<button type="button" class="btn btn-primary btn-xs" ' + (cubbySaving.has(sc.id) ? 'disabled ' : '') + 'data-verify-scan="' + esc(sc.id) + '">' + (cubbySaving.has(sc.id) ? 'Saving…' : 'Verify &amp; Sync →') + '</button>'}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }

    // Default Teacher Classroom Cockpit
    const rosterHere = roomStudents.filter((s) => s.checkedIn && !s.checkedOut).length;
    const rosterSelCount = (state.careSelectedIds || []).length;
    const roomSwitcherBar = `
      <nav class="lr-rooms" aria-label="Classroom Switcher">
        <span class="lr-rooms-label">Classroom</span>
        <div class="lr-rooms-seg" role="group" aria-label="Select classroom">
          ${state.classrooms.map((c) => {
            const here = enrolledStudents().filter((s) => s.classroomId === c.id && s.checkedIn && !s.checkedOut).length;
            const total = enrolledStudents().filter((s) => s.classroomId === c.id).length;
            return `<button type="button" class="lr-room ${c.id === room.id ? "active" : ""}" data-quick-room="${c.id}" aria-pressed="${c.id === room.id}" title="${esc(c.name)} · ${here} of ${total} here"><span class="lr-room-id">${c.id}</span><span class="lr-room-count">${here}/${total}</span></button>`;
          }).join("")}
        </div>
        <span class="lr-rooms-current">${esc(room.name)}</span>
      </nav>
    `;

    return cockpitStrip + roomSwitcherBar + `
      <div class="grid-12">
        <div class="span-8 lr-roster-panel ${state.rosterSelectMode || rosterSelCount ? "is-selecting" : ""}">
          <header class="lr-roster-head">
            <div class="lr-roster-heading">
              <div class="lr-roster-kicker">${esc(room.name)}</div>
              <h2 class="lr-roster-title">Today's Attendance <span class="lr-roster-count">${rosterHere} of ${roomStudents.length} here</span></h2>
            </div>
            <div class="lr-roster-tools">
              <button type="button" class="lr-tool ${state.rosterSelectMode ? "is-on" : ""}" data-roster-select-mode aria-pressed="${!!state.rosterSelectMode}">${state.rosterSelectMode ? "Done" : "Select"}</button>
              <button type="button" class="lr-tool lr-tool-alert" data-open-rn-modal="${room.id}">Log Incident</button>
              <button type="button" class="lr-tool" data-nav-tab="scan">Batch Scan <span aria-hidden="true">→</span></button>
            </div>
          </header>

          <div class="lr-roster-list" id="lr-roster-list">
            ${roomStudents.length ? roomStudents.map((s) => renderRosterRow(s)).join("") : '<div class="lr-roster-empty">No children enrolled in this classroom yet.</div>'}
          </div>
        </div>

        ${rosterSelCount ? `
        <div class="lr-batch-float" role="toolbar" aria-label="Batch care actions">
          <span class="lr-batch-count">${rosterSelCount} selected</span>
          <button type="button" data-care-batch="Nap">Batch Nap</button>
          <button type="button" data-care-batch="Meal">Batch Meal</button>
          <button type="button" data-care-batch="Potty">Batch Potty</button>
          <button type="button" class="lr-batch-clear" data-roster-clear aria-label="Clear selection">✕</button>
        </div>` : ""}

        <div class="span-4" style="display:flex;flex-direction:column;gap:14px">
          <div class="panel panel-glow">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
              <div class="kicker">Today's 30-Second Sensory Ritual</div>
              ${state.ritualLoggedByRoom[room.id] ? '<span class="badge badge-ok">✓ Logged ' + esc(state.ritualLoggedByRoom[room.id]) + '</span>' : ''}
            </div>
            <div class="panel-title" style="margin-top:4px">Warm Palms &amp; Sprout Stretch</div>
            <p style="font-size:12px;color:var(--text-secondary);margin:6px 0 10px">Rub palms briskly for 10 seconds, press gently over eyes, then reach high like a growing sprout before table sheets.</p>
            <button type="button" class="btn ${state.ritualLoggedByRoom[room.id] ? 'btn-secondary' : 'btn-primary'} btn-sm" id="btn-log-ritual" style="width:100%">${state.ritualLoggedByRoom[room.id] ? '✓ Ritual Logged · Log Again' : 'Log 30s Ritual Complete'}</button>
          </div>

          <div class="panel">
            <div class="kicker">Top 3 Classroom Takeaways</div>
            <div class="panel-title" style="margin:4px 0 10px">Actionable Coaching Cues</div>
            <div style="display:flex;flex-direction:column;gap:8px;font-size:12px;color:var(--text-secondary)">
              <div style="padding:9px 11px;border-radius:10px;background:var(--bg-subtle);border:1px solid var(--border)">
                <strong style="color:var(--ok)">1. Baseline Control +10%:</strong> Tripod grip held steady across 88% of Pre-K sheets.
              </div>
              <div style="padding:9px 11px;border-radius:10px;background:var(--bg-subtle);border:1px solid var(--border)">
                <strong style="color:var(--info)">2. Ten-Frame Bridge:</strong> Pair wooden line-up tray for Liam W. on counts 7–10.
              </div>
              <div style="padding:9px 11px;border-radius:10px;background:var(--bg-subtle);border:1px solid var(--border)">
                <strong style="color:var(--warn)">3. Equity Check:</strong> Celebrate Elijah B. with an individual Joy note today.
              </div>
            </div>
          </div>
        </div>
      </div>
    ` + renderDailyCareFeed(room.id) + renderSafetyHistory(null) + renderRnWellnessPanel(room.id) + renderTeacherPhotoStudio();
  }

  // ==========================================================================
  // PARENT VIEW (OURA / APPLE HEALTH / GROK PERSONAL INTELLIGENCE — STRICT ISOLATION)
  // ==========================================================================

  // ==========================================================================
  // CURRICULUM & WORKSHEETS HUB (TEACHER + ADMIN ONLY · 100% BLOCKED FOR PARENTS)
  // ==========================================================================


  const wsSignedCache = new Map();

  function worksheetDemoMode() {
    return !state.liveBackend;
  }

  function demoSampleSrc(storagePath) {
    const m = /c(\d)-/.exec(String(storagePath || ""));
    const c = m ? m[1] : "1";
    return "./samples/w1-c" + c + "-d1-literacy.png";
  }

  function renderSheetFrame(storagePath, alt) {
    return '<div class="ws-sheet-frame is-loading">' +
      '<div class="ws-sheet-shimmer" aria-hidden="true"></div>' +
      '<img class="ws-sheet-img" data-ws-sheet="' + esc(storagePath) + '" alt="' + esc(alt) + '" />' +
      '<div class="ws-sheet-error" hidden><strong>Preview unavailable</strong><span>This sheet could not be loaded right now.</span><span class="btn btn-secondary btn-xs" role="button" tabindex="0" data-ws-retry>Try again</span></div>' +
      '</div>';
  }

  function markSheetReady(img) {
    const frame = img.closest(".ws-sheet-frame");
    if (!frame) return;
    frame.classList.remove("is-loading", "is-error");
    frame.classList.add("is-ready");
    img.classList.add("is-ready");
    const err = frame.querySelector(".ws-sheet-error");
    if (err) err.hidden = true;
  }

  function markSheetError(img) {
    const frame = img.closest(".ws-sheet-frame");
    if (!frame) return;
    frame.classList.remove("is-loading", "is-ready");
    frame.classList.add("is-error");
    const err = frame.querySelector(".ws-sheet-error");
    if (err) err.hidden = false;
  }

  function bindSheetImage(img) {
    if (img.dataset.wsBound === "1") return;
    img.dataset.wsBound = "1";
    img.addEventListener("load", () => markSheetReady(img));
    img.addEventListener("error", () => markSheetError(img));
    if (img.complete && img.naturalWidth > 0) markSheetReady(img);
  }

  async function ensureMasterSignedUrls(paths) {
    const now = Date.now();
    const missing = [];
    paths.forEach((path) => {
      const hit = wsSignedCache.get(path);
      if (!hit || hit.exp < now + 30000) missing.push(path);
    });
    if (!missing.length) return;
    if (!window.LR_STORE || typeof window.LR_STORE.createMasterSignedUrls !== "function") {
      throw new Error("Private curriculum store unavailable");
    }
    const rows = await window.LR_STORE.createMasterSignedUrls(missing, 600);
    rows.forEach((row) => {
      if (row && row.signedUrl && !row.error) {
        wsSignedCache.set(row.path, { url: row.signedUrl, exp: now + 9 * 60 * 1000 });
      }
    });
  }

  async function hydrateWorksheetImages() {
    const imgs = Array.from(document.querySelectorAll("img[data-ws-sheet]"));
    if (!imgs.length) return;
    const token = (hydrateWorksheetImages.token = (hydrateWorksheetImages.token || 0) + 1);
    if (worksheetDemoMode()) {
      imgs.forEach((img) => {
        bindSheetImage(img);
        img.src = demoSampleSrc(img.getAttribute("data-ws-sheet"));
      });
      return;
    }
    const paths = imgs.map((img) => img.getAttribute("data-ws-sheet"));
    try {
      await ensureMasterSignedUrls(paths);
    } catch (_) {
      if (token !== hydrateWorksheetImages.token) return;
      imgs.forEach((img) => markSheetError(img));
      return;
    }
    if (token !== hydrateWorksheetImages.token) return;
    imgs.forEach((img) => {
      if (!img.isConnected) return;
      const path = img.getAttribute("data-ws-sheet");
      const hit = wsSignedCache.get(path);
      bindSheetImage(img);
      if (!hit || !hit.url) {
        markSheetError(img);
        return;
      }
      img.src = hit.url;
    });
  }

  function getWorksheetMeta(weekNum, roomId, dayNum, subjId) {
    const cur = D.curriculum || {};
    const weekObj = (cur.weeks || []).find((w) => w.week === weekNum) || { week: weekNum, theme: "Week " + weekNum, emoji: "🌱", verse: "", focus: [] };
    const roomObj = (cur.classroomsMeta || []).find((c) => c.id === roomId) || { id: "C4", num: 4, name: "Oaks", age: "Age 4 · Pre-K", skill: "" };
    const subjObj = (cur.subjects || []).find((s) => s.id === subjId) || { id: "literacy", label: "Literacy", qrCode: "LITERACY", accent: "#059669" };
    const dayTopic = (weekObj.focus && weekObj.focus[dayNum - 1]) || ("Day " + dayNum + " Activity");
    const tnElds = (cur.tnEldsMap && cur.tnEldsMap[roomObj.id + "|" + subjObj.id]) || "TN-ELDS";
    const mEntry = cur.manifestIndex && cur.manifestIndex[weekNum + "|" + roomObj.num + "|" + dayNum + "|" + subjObj.id];
    const storagePath = mEntry ? mEntry.file : "w" + weekNum + "/c" + roomObj.num + "-d" + dayNum + "-" + subjObj.id + ".svg";
    const file = storagePath;
    const qr = mEntry ? mEntry.qr : "LR|W" + weekNum + "|D" + dayNum + "|" + roomObj.id + "|" + subjObj.qrCode + "|MASTER";
    return { weekObj, roomObj, subjObj, dayTopic, tnElds, file, storagePath, qr, weekNum, dayNum };
  }

  function renderWorksheetsHub(viewMode) {
    // Strict IP & Privacy isolation: Parents NEVER see blank master sheets
    if (state.role === "parent" || isParentSession()) return "";

    const cur = D.curriculum || { liveWeeks: [1,2,3,4,5,6,7,8,9,10], totalLiveSheets: 750, classroomsMeta: [], subjects: [], weeks: [] };
    const liveWeeks = cur.liveWeeks || [1,2,3,4,5,6,7,8,9,10];
    const maxLiveWeek = liveWeeks.length ? liveWeeks[liveWeeks.length - 1] : 10;
    const isRoadmap = state.wsWeek === "roadmap";
    const activeWeekNum = isRoadmap ? 1 : (liveWeeks.includes(state.wsWeek) ? state.wsWeek : liveWeeks[0]);
    const activeWeekObj = (cur.weeks || []).find((w) => w.week === activeWeekNum) || { week: 1, theme: "Seeds & Sprouts", emoji: "🌱", verse: "", focus: [] };
    const activeRoom = (cur.classroomsMeta || []).find((c) => c.id === state.wsRoom) || (cur.classroomsMeta && cur.classroomsMeta[3]) || { id: "C4", num: 4, name: "Oaks", age: "Age 4 · Pre-K", skill: "" };
    const compareDay = state.wsDay === "ALL" ? 1 : state.wsDay;
    const compareSubj = state.wsSubject === "ALL" ? "literacy" : state.wsSubject;

    // Build visible cards for Live weeks
    const daysToShow = state.wsDay === "ALL" ? [1, 2, 3, 4, 5] : [state.wsDay];
    const subjsToShow = state.wsSubject === "ALL" ? ["literacy", "math", "discovery"] : [state.wsSubject];
    const cards = [];
    if (!isRoadmap) {
      daysToShow.forEach((d) => {
        subjsToShow.forEach((subj) => {
          cards.push(getWorksheetMeta(activeWeekNum, activeRoom.id, d, subj));
        });
      });
    }

    const roadmapWeeks = (cur.weeks || []).filter((w) => !liveWeeks.includes(w.week));

    return `
      <div class="ws-hero">
        <div style="flex:1;min-width:260px">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="badge badge-aurora">${viewMode === "admin" ? "Director Curriculum Library" : "Teacher Curriculum Studio"}</span>
            <span class="badge badge-ok">${cur.totalLiveSheets.toLocaleString()} Live Master SVGs · W1–W${maxLiveWeek}</span>
            <span class="badge badge-neutral">Staff Only · Never Visible to Parents</span>
          </div>
          <h2 class="ws-hero-title">
            ${isRoadmap
              ? "52-Week Curriculum Roadmap (Weeks " + (maxLiveWeek + 1) + "–52)"
              : esc(activeWeekObj.emoji) + " Week " + activeWeekObj.week + " · " + esc(activeWeekObj.theme)}
          </h2>
          ${!isRoadmap && activeWeekObj.verse ? `<div class="ws-hero-verse">${esc(activeWeekObj.verse)}</div>` : `<div class="ws-hero-verse">Full-year TN-ELDS aligned scope &amp; sequence across all 5 Little Roots classrooms.</div>`}
          ${!isRoadmap && activeWeekObj.focus && activeWeekObj.focus.length ? (
            state.wsDay === 'ALL'
              ? '<div class="ws-focus-line">' + activeWeekObj.focus.map((f, idx) => 'Day ' + (idx + 1) + ': ' + esc(f)).join(' · ') + '</div>'
              : '<div class="ws-focus-line">Day ' + state.wsDay + ': ' + esc(activeWeekObj.focus[Number(state.wsDay) - 1] || '') + '</div>'
          ) : ""}
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          <button type="button" class="btn btn-primary" data-ws-compare="${activeWeekNum}|${compareDay}|${compareSubj}">
            Compare C1 → C5 Differentiation
          </button>
          <span style="font-size:11px;color:var(--text-muted)">See Age 2 → Kindergarten side-by-side for the exact same lesson</span>
        </div>
      </div>

      <div class="ws-filters-panel ws-toolbar">
        <div class="ws-week-picker">
          <button type="button" class="ws-week-step" data-ws-week-step="-1" aria-label="Previous week">‹</button>
          <div class="ws-combo" id="ws-week-combo">
            <button type="button" class="ws-combo-btn" id="ws-week-combo-btn" aria-haspopup="listbox" aria-expanded="false" aria-controls="ws-week-list">
              <span class="ws-combo-copy">
                <span class="ws-combo-value">${isRoadmap ? 'Curriculum roadmap' : ('Week ' + activeWeekObj.week + ' · ' + esc(activeWeekObj.theme))}</span>
                <span class="ws-combo-theme">${isRoadmap ? 'Weeks still in planning' : esc(activeWeekObj.verse || '')}</span>
              </span>
              <span class="ws-combo-caret" aria-hidden="true">▾</span>
            </button>
            <div class="ws-combo-pop" id="ws-week-combo-pop" hidden>
              <input id="ws-week-search" class="ws-combo-search" type="search" placeholder="Search week or theme" autocomplete="off" aria-label="Search week or theme" />
              <div class="ws-combo-list" role="listbox" id="ws-week-list">
                ${liveWeeks.map((w) => { const wk = (cur.weeks || []).find((x) => x.week === w) || { theme: 'Week ' + w, verse: '' }; const label = 'Week ' + w + ' · ' + wk.theme; return '<button type="button" class="ws-combo-option' + (!isRoadmap && activeWeekNum === w ? ' is-selected' : '') + '" role="option" data-ws-week="' + w + '" data-ws-search="' + esc(String(w) + ' ' + wk.theme.toLowerCase()) + '" aria-selected="' + (!isRoadmap && activeWeekNum === w ? 'true' : 'false') + '"><span class="ws-combo-option-title">' + esc(label) + '</span><span class="ws-combo-option-sub">' + esc(wk.verse || '') + '</span></button>'; }).join('')}${roadmapWeeks.length ? '<button type="button" class="ws-combo-option' + (isRoadmap ? ' is-selected' : '') + '" role="option" data-ws-week="roadmap" data-ws-search="roadmap"><span class="ws-combo-option-title">Roadmap</span><span class="ws-combo-option-sub">Upcoming weeks</span></button>' : ''}
              </div>
            </div>
          </div>
          <button type="button" class="ws-week-step" data-ws-week-step="1" aria-label="Next week">›</button>
        </div>
        ${!isRoadmap ? '<div class="ws-seg-group"><span class="ws-filter-label">Classroom</span><div class="ws-seg" role="group" aria-label="Classroom">' + (cur.classroomsMeta || []).map((c) => '<button type="button" class="ws-seg-btn' + (activeRoom.id === c.id ? ' active' : '') + '" data-ws-room="' + c.id + '" title="' + esc(c.age) + '">' + c.id + '</button>').join('') + '</div></div><div class="ws-seg-group"><span class="ws-filter-label">Day</span><div class="ws-seg" role="group" aria-label="Day">' + [1,2,3,4,5].map((d) => '<button type="button" class="ws-seg-btn' + (state.wsDay === d ? ' active' : '') + '" data-ws-day="' + d + '">Day ' + d + '</button>').join('') + '<button type="button" class="ws-seg-btn' + (state.wsDay === 'ALL' ? ' active' : '') + '" data-ws-day="ALL">All</button></div></div><div class="ws-seg-group"><span class="ws-filter-label">Subject</span><div class="ws-seg" role="group" aria-label="Subject">' + '<button type="button" class="ws-seg-btn' + (state.wsSubject === 'ALL' ? ' active' : '') + '" data-ws-subject="ALL">All</button>' + (cur.subjects || []).map((sbj) => '<button type="button" class="ws-seg-btn' + (state.wsSubject === sbj.id ? ' active' : '') + '" data-ws-subject="' + sbj.id + '">' + esc(sbj.label) + '</button>').join('') + '</div></div>' : ''}
      </div>

      ${isRoadmap ? `
        <div class="ws-roadmap-grid">
          ${roadmapWeeks.map((w) => `
            <div class="ws-roadmap-card">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                <span class="badge badge-neutral">Week ${w.week} · ${esc(w.monday)}</span>
                <span style="font-size:18px">${esc(w.emoji)}</span>
              </div>
              <div style="font-family:var(--font-serif);font-weight:700;font-size:15.5px;color:var(--text)">${esc(w.theme)}</div>
              <div style="font-size:11.5px;color:var(--text-muted);font-style:italic">${esc(w.verse)}</div>
              <div style="font-size:11px;color:var(--text-secondary);margin-top:4px;padding-top:6px;border-top:1px dashed var(--border)">
                ${(w.focus || []).join(" · ")}
              </div>
            </div>
          `).join("")}
        </div>
      ` : `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
          <div style="font-size:12.5px;color:var(--text-secondary)">
            Showing <strong>${cards.length}</strong> differentiated master ${cards.length === 1 ? "sheet" : "sheets"} for <strong>${activeRoom.id} ${esc(activeRoom.name)} (${esc(activeRoom.age)})</strong> · <span style="color:var(--text-muted)">${esc(activeRoom.skill)}</span>
          </div>
        </div>

        <div class="ws-grid">
          ${cards.map((m) => `
            <article class="ws-card">
              <div class="ws-thumb-wrap" data-ws-preview="${m.weekNum}|${m.roomObj.id}|${m.dayNum}|${m.subjObj.id}" role="button" tabindex="0" aria-label="Preview ${esc(m.subjObj.label)} sheet for ${m.roomObj.id} Day ${m.dayNum}">
                <span class="ws-thumb-badge">${m.roomObj.id} · Day ${m.dayNum}</span>
                <span class="ws-thumb-elds">${esc(m.tnElds)}</span>
                <div class="ws-thumb-paper">
                  ${renderSheetFrame(m.storagePath, "Week " + m.weekNum + " " + m.roomObj.id + " Day " + m.dayNum + " " + m.subjObj.label + " worksheet")}
                </div>
              </div>
              <div class="ws-card-body">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="badge badge-ok" style="font-size:10.5px">${esc(m.subjObj.label)}</span>
                  <span style="font-size:11px;color:var(--text-muted);font-weight:600">${esc(m.roomObj.age)}</span>
                </div>
                <div class="ws-card-title">Day ${m.dayNum} · ${esc(m.dayTopic)}</div>
                <div class="ws-card-skill">${esc(m.roomObj.skill)}</div>
                <div class="ws-card-qr" title="QR Paper-to-Portal Auto-Route Code">QR: ${esc(m.qr)}</div>
                <div class="ws-card-actions">
                  <button type="button" class="btn btn-primary btn-xs" data-ws-preview="${m.weekNum}|${m.roomObj.id}|${m.dayNum}|${m.subjObj.id}">Preview Sheet</button>
                  <button type="button" class="btn btn-secondary btn-xs" data-ws-compare="${m.weekNum}|${m.dayNum}|${m.subjObj.id}">Compare C1→C5</button>
                </div>
              </div>
            </article>
          `).join("")}
        </div>
      `}
    `;
  }

  let parentPinReveal = null;
  function parentPinKey(child) {
    return String((state.currentUser && (state.currentUser.id || state.currentUser.email)) || "") + "|" + String(child ? child.id : "");
  }
  function hideParentPin() {
    if (parentPinReveal) clearTimeout(parentPinReveal.timer);
    parentPinReveal = null;
  }
  function renderParentKioskPin(child, pin) {
    const value = String(pin || "");
    const available = /^\d{4}$/.test(value);
    const revealed = available && parentPinReveal && parentPinReveal.key === parentPinKey(child);
    const eye = revealed
      ? '<path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 4.2A10.7 10.7 0 0 1 12 4c7 0 10 8 10 8a16 16 0 0 1-3 3.9M6.6 6.6C3.5 8.5 2 12 2 12s3 8 10 8a10.7 10.7 0 0 0 5.4-1.6"/>'
      : '<path d="M2 12s3-8 10-8 10 8 10 8-3 8-10 8S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
    const label = revealed ? "Hide family PIN" : "Show family PIN";
    return '<span class="parent-pin-control"><span id="parent-kiosk-pin" class="badge badge-sprout mono" style="font-size:13px;padding:7px 12px">Kiosk PIN: ' +
      esc(available ? (revealed ? value : "••••") : (value || "Not set")) + '</span>' +
      (available ? '<button type="button" class="btn btn-secondary parent-pin-toggle" id="btn-toggle-parent-pin" aria-label="' + label + '" title="' + label + '" aria-pressed="' + (revealed ? "true" : "false") + '" aria-controls="parent-kiosk-pin"><svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + eye + '</svg></button>' : '') +
      '</span>';
  }

  function renderParent() {
    const allowedIds = allowedParentChildIds();
    if (!allowedIds.includes(state.parentChildId)) state.parentChildId = allowedIds[0];
    const child = getStudent(state.parentChildId) || getStudent("s-maya");
    const room = getClassroom(child.classroomId);
    const k = child.kpi;

    const isPending = isPendingStudent(child);
    const arrivalSub = isPending
      ? "Pending Admin Classroom Placement · QR " + esc(child.qrId || "Pending")
      : child.checkedIn && !child.checkedOut
      ? esc(room ? room.name : child.classroomId) + " · Checked in at " + esc(child.checkInTime || "Today")
      : child.checkedOut
      ? esc(room ? room.name : child.classroomId) + " · Checked out at " + esc(child.checkOutTime || "Today")
      : esc(room ? room.name : child.classroomId) + " · Awaiting arrival check-in today";

    const statusBanner = isPending ? `
      <section class="parent-status-banner status-pending" id="parent-status-banner" aria-label="Enrollment Status">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
            <span class="badge badge-coral">Pending Classroom Placement</span>
            <span class="badge badge-neutral mono">${esc(child.qrId || "")}</span>
          </div>
          <div style="font-size:15px;font-weight:700;color:var(--text)">Welcome to Little Roots, ${esc(child.name.split(" ")[0])}!</div>
          <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px">Your enrollment is received. Our Academy Director is assigning ${esc(child.name.split(" ")[0])}'s classroom (${esc(child.recommendedRoomId || "C1–C5")} recommended) — live attendance and classroom updates will appear right here as soon as placement is confirmed.</div>
        </div>
      </section>
    ` : child.checkedIn && !child.checkedOut ? `
      <section class="parent-status-banner status-checked-in" id="parent-status-banner" aria-label="Live Arrival Status">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px">
            <span class="badge badge-ok">✓ Arrived at School</span>
            <span class="badge badge-aurora">Classroom ${esc(child.classroomId)}</span>
          </div>
          <div style="font-size:15.5px;font-weight:700;color:var(--text)">${esc(child.name.split(" ")[0])} is Checked In · ${esc(child.checkInTime || "Today")}</div>
          <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px">${esc(room ? room.name + " · Lead Teacher " + room.teacher : child.classroomId)} · Present for today's QR Scan &amp; Sprout batch.</div>
        </div>
      </section>
    ` : `
      <section class="parent-status-banner status-awaiting" id="parent-status-banner" aria-label="Attendance Status">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px">
            <span class="badge badge-info">Classroom ${esc(child.classroomId)}</span>
            <span class="badge badge-neutral">${child.checkedOut ? "Checked Out · " + esc(child.checkOutTime || "Today") : "Awaiting Arrival Check-In"}</span>
          </div>
          <div style="font-size:14.5px;font-weight:700;color:var(--text)">${esc(child.name.split(" ")[0])} is enrolled in ${esc(room ? room.name : child.classroomId)}</div>
          <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px">${child.checkedOut ? "Checked out for the day. See you tomorrow!" : "Live arrival timestamp will appear here the moment their teacher checks them in."}</div>
        </div>
      </section>
    `;

    const hero = `
      ${renderEmergencyBannerForParent(child)}
      <section class="parent-hero">
        <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap">
          ${miniAvatar(child.avatar, child.name, "sz-84")}
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
              <span class="badge badge-aurora">Rooted Progress™</span>
              ${isPending ? '<span class="badge badge-coral">Pending Placement</span>' : readinessBadge(k.readiness)}
            </div>
            <h1 style="font-size:26px;line-height:1.1">${esc(child.name)}</h1>
            <div style="font-size:12.5px;color:var(--text-secondary);margin-top:3px">
              ${esc(child.age)} · ${arrivalSub}
            </div>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          ${allowedIds.length > 1 ? `
            <div class="segmented" role="group" aria-label="Switch child">
              ${allowedIds.map((cid) => {
                const sc = getStudent(cid);
                return `<button type="button" class="seg-btn ${state.parentChildId===cid?'active':''}" data-parent-child="${cid}">${esc(sc.name.split(" ")[0])}</button>`;
              }).join("")}
            </div>
          ` : ""}
          <button type="button" class="btn btn-secondary" data-open-enroll="parent" style="min-height:44px">+ Enroll a Student</button>
          <button type="button" class="btn btn-primary" data-open-modal="print-home" style="min-height:44px">Tonight at Home (2 Min) →</button>
        </div>
      </section>
      ${statusBanner}
      ${renderParentRnBanner(child)}
    `;

    if (state.parentTab === "billing") {
      return hero + renderParentBillingTab(child);
    }

    if (state.parentTab === "privacy") {
      return hero + `
        <div class="panel">
          <div class="panel-head">
            <div>
              <div class="kicker">Family Controls</div>
              <div class="panel-title">Privacy &amp; Sharing Preferences</div>
              <div class="panel-sub">You control what appears in your private family timeline at any time</div>
            </div>
          </div>
          <div style="margin-bottom:18px;padding:16px;border-radius:14px;background:var(--surface-2, #FAF9F6);border:1px solid var(--border)">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:10px">
              <div>
                <div style="font-weight:700;font-size:14px">Photo Consent for ${esc(child.name)}</div>
                <div style="font-size:12px;color:var(--text-muted)">Enforced at both the classroom upload screen and database security layer.</div>
              </div>
              <a href="./privacy.html" target="_blank" rel="noopener" class="btn btn-secondary btn-xs" style="min-height:36px">Read Full Privacy Policy (Draft) ↗</a>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px">
              ${[
                { val: "none", title: "No photos", desc: "Blocks teachers from tagging your child in any photo." },
                { val: "family_only", title: "Photos for my family only", desc: "Visible only to your family, classroom teacher & director." },
                { val: "classroom_group", title: "OK in classroom group posts", desc: "May appear in group photos shared with classroom families." }
              ].map((opt) => {
                const active = (child.photoConsent || "family_only") === opt.val;
                return `
                  <button type="button" data-set-photo-consent="${opt.val}" data-consent-child="${esc(child.id)}"
                    style="text-align:left;padding:12px 14px;border-radius:12px;cursor:pointer;min-height:44px;border:2px solid ${active ? '#79BC3A' : 'var(--border)'};background:${active ? 'rgba(121,188,58,0.10)' : '#FFFFFF'}">
                    <div style="font-weight:700;font-size:13px;color:var(--text)">${active ? '✓ ' : ''}${opt.title}</div>
                    <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px">${opt.desc}</div>
                  </button>
                `;
              }).join("")}
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px">
            ${[
              { key: "photos", title: "Classroom Moments & Photos", desc: "Include teacher-captured classroom photos in your private feed." },
              { key: "completedWork", title: "Completed Work & Then vs. Now Keepsakes", desc: "Show scanned classroom sheets alongside your child's growth charts." },
              { key: "research", title: "Anonymous Curriculum Improvement", desc: "Allow anonymous, name-free learning progress to help strengthen early childhood curriculum." }
            ].map((item) => `
              <div class="switch-row">
                <div>
                  <div style="font-weight:700;font-size:13px">${item.title}</div>
                  <div style="font-size:11.5px;color:var(--text-muted)">${item.desc}</div>
                </div>
                <button type="button" class="toggle-btn ${state.parentConsent[item.key]?'on':''}" data-consent="${item.key}" role="switch" aria-checked="${state.parentConsent[item.key]}" aria-label="${item.title}">
                  <span class="toggle-knob"></span>
                </button>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    if (state.parentTab === "care") {
      markThreadRead(child.id, "parent");
      const msgs = getThreadMessages(child.id);
      const comp = ensureChildCompliance(child);
      return hero + `
        <section class="panel" style="margin-bottom:16px">
          <div class="panel-head">
            <div>
              <div class="kicker">Authorized Pickup &amp; Family Kiosk Security</div>
              <div class="panel-title">Pickup Roster &amp; 4-Digit Kiosk PIN</div>
              <div class="panel-sub">Share your 4-digit PIN only with approved pickup adults</div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
              ${state.role === "parent" && !staffPrivacyActive() ? renderParentKioskPin(child, comp.kioskPin) : ''}
              ${liveOpsActive() && child.dbId ? '<button type="button" class="btn btn-secondary btn-xs" data-reset-kiosk-pin="' + esc(child.id) + '" style="min-height:38px">Reset PIN</button>' : ''}
            </div>
          </div>
          <div class="grid-2" style="margin-bottom:12px">
            ${(comp.authorizedPickups || []).map((pk) => `
              <div class="switch-row" style="padding:10px 14px">
                <div style="display:flex;align-items:center;gap:10px">
                  <div class="pickup-avatar">${esc(pk.initials)}</div>
                  <div>
                    <div style="font-weight:700;font-size:13.5px">${esc(pk.name)}</div>
                    <div style="font-size:12px;color:var(--text-muted)">${esc(pk.relation)} · ${esc(pk.phone)}</div>
                  </div>
                </div>
                <span class="badge ${pk.oneDayOnly ? 'badge-coral' : 'badge-sprout'}">${pk.oneDayOnly ? 'Today Only · Approved' : 'ID Verified'}</span>
              </div>
            `).join("")}
          </div>
          <form id="parent-add-pickup-form" style="display:flex;gap:8px;flex-wrap:wrap">
            <input id="parent-pickup-name" class="input" style="flex:1;min-width:170px;min-height:44px" placeholder="Add authorized adult name..." required />
            <input id="parent-pickup-rel" class="input" style="width:150px;min-height:44px" placeholder="Relationship (e.g. Grandma)" />
            <input id="parent-pickup-phone" class="input" style="width:150px;min-height:44px" placeholder="(615) 555-0199" />
            <button type="submit" class="btn-sprout" style="min-height:44px">+ Add Pickup</button>
          </form>
        </section>
        <div class="grid-12">
          <div class="panel span-6">
            <div class="panel-head">
              <div>
                <div class="kicker">Today's Rhythm</div>
                <div class="panel-title">Care &amp; Sensory Timeline</div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:9px">
              ${(child.careTimeline || []).map((ev) => `
                <div class="switch-row" style="align-items:flex-start">
                  <div>
                    <div style="font-weight:700;font-size:12.5px">${esc(ev.type)}</div>
                    <div style="font-size:12px;color:var(--text-secondary)">${esc(ev.note)}</div>
                  </div>
                  <span class="mono" style="font-size:11px;color:var(--text-muted);flex-shrink:0">${esc(ev.time)}</span>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="panel span-6">
            <div class="panel-head">
              <div>
                <div class="kicker">Direct Line</div>
                <div class="panel-title">Message ${esc(room ? (room.teacher || room.leadTeacher || 'Lead Teacher') : "Lead Teacher")}</div>
              </div>
            </div>
            <div class="quick-action-strip">
              <button type="button" class="btn btn-secondary btn-xs" data-parent-quick="absence" style="min-height:38px">🤒 Report Sick Day / Absence</button>
              <button type="button" class="btn btn-secondary btn-xs" data-parent-quick="alt-pickup" style="min-height:38px">🚗 Someone Else Picking Up Today</button>
            </div>

            ${state.parentQuickAction === "absence" ? `
              <form id="parent-absence-form" style="padding:12px 14px;border-radius:14px;background:rgba(238,115,86,0.10);border:1px solid rgba(238,115,86,0.38);margin-bottom:12px;display:flex;flex-direction:column;gap:8px">
                <div style="font-weight:700;font-size:13px">Report Sick Day / Absence for ${esc(child.name.split(" ")[0])}</div>
                <div style="display:flex;gap:8px;flex-wrap:wrap">
                  <select id="absence-reason" class="select" style="min-height:40px;flex:1;min-width:140px">
                    <option value="Fever / Flu Symptoms">Fever / Flu Symptoms</option>
                    <option value="Cough / Cold">Cough / Cold</option>
                    <option value="Doctor / Dental Appointment">Doctor / Dental Appointment</option>
                    <option value="Family Day / Travel">Family Day / Travel</option>
                  </select>
                  <input id="absence-note" class="input" style="min-height:40px;flex:2;min-width:160px" placeholder="Optional note for teacher..." />
                </div>
                <div style="display:flex;gap:8px;justify-content:flex-end">
                  <button type="button" class="btn btn-ghost btn-xs" data-parent-quick="close">Cancel</button>
                  <button type="submit" class="btn-coral" style="min-height:38px;padding:6px 14px;font-size:12.5px">Send Absence Notice</button>
                </div>
              </form>
            ` : ""}

            ${state.parentQuickAction === "alt-pickup" ? `
              <form id="parent-alt-pickup-form" style="padding:12px 14px;border-radius:14px;background:rgba(121,188,58,0.10);border:1px solid rgba(121,188,58,0.38);margin-bottom:12px;display:flex;flex-direction:column;gap:8px">
                <div style="font-weight:700;font-size:13px">Authorize One-Day Alternate Pickup (Today Only)</div>
                <div style="font-size:11.5px;color:var(--text-secondary)">Adds this adult to today's Check-Out Kiosk PIN list automatically.</div>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px">
                  <input id="alt-pickup-name" class="input" style="min-height:40px" placeholder="Full Name (e.g. Grandma Linda)" required />
                  <input id="alt-pickup-rel" class="input" style="min-height:40px" placeholder="Relationship (e.g. Grandmother)" />
                  <input id="alt-pickup-phone" class="input" style="min-height:40px" placeholder="(615) 555-0199" />
                </div>
                <div style="display:flex;gap:8px;justify-content:flex-end">
                  <button type="button" class="btn btn-ghost btn-xs" data-parent-quick="close">Cancel</button>
                  <button type="submit" class="btn-sprout" style="min-height:38px;padding:6px 14px;font-size:12.5px">Approve Today-Only Pickup ✓</button>
                </div>
              </form>
            ` : ""}

            <div class="msg-bubble-list" style="margin-bottom:12px">
              ${msgs.map((m) => {
                const mine = m.senderRole === "parent";
                const isAlert = m.kind === "absence" || m.kind === "alt-pickup";
                return `
                  <div class="msg-bubble ${mine ? 'mine' : ''} ${isAlert ? 'alert-kind' : ''}">
                    <div style="display:flex;justify-content:space-between;gap:10px;font-size:11px;color:var(--text-muted);margin-bottom:3px">
                      <strong style="color:var(--text)">${mine ? 'You' : esc(m.senderName)}</strong>
                      <span class="mono">${esc(m.time)}</span>
                    </div>
                    ${m.kind === "absence" ? '<div style="margin-bottom:4px"><span class="badge badge-coral">Sick Day / Absence Reported</span></div>' : ''}
                    ${m.kind === "alt-pickup" ? '<div style="margin-bottom:4px"><span class="badge badge-sprout">Today-Only Pickup Added to Kiosk ✓</span></div>' : ''}
                    <div style="font-size:12.5px;line-height:1.45">${esc(m.text)}</div>
                    ${mine ? `
                      <div class="msg-receipt ${m.readByStaff ? 'seen' : ''}">
                        ${m.readByStaff ? '✓✓ Read by Classroom Teacher' + (m.readAt ? ' · ' + esc(m.readAt) : '') : '✓ Delivered to Classroom'}
                      </div>
                    ` : '<div class="msg-receipt seen">✓✓ Read</div>'}
                  </div>
                `;
              }).join("")}
            </div>
            <form id="parent-msg-form" style="display:flex;gap:8px">
              <input id="parent-msg-input" class="input" style="flex:1;min-height:42px" value="${esc(state.parentMsgDraft)}" placeholder="Write a quick note for ${esc(child.name.split(' ')[0])}'s teacher..." aria-label="Message teacher"/>
              <button type="submit" class="btn-sprout" style="min-height:42px">Send</button>
            </form>
          </div>
        </div>

        ${renderCubbyPortfolio(child)}
        ${renderSafetyHistory(child)}
        ${renderParentHistoryPanel(child, false)}
      `;
    }

    if (state.parentTab === "keepsakes") {
      return hero + `
        <div class="panel">
          <div class="panel-head">
            <div>
              <div class="kicker">6-Week Visual Comparison</div>
              <div class="panel-title">Then vs. Now Keepsake · ${esc(child.name.split(" ")[0])}</div>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <span class="badge badge-ok">Visible Progress</span>
              ${state.parentConsent.completedWork ? '<button type="button" class="btn btn-primary btn-xs" data-open-modal="print-keepsake">Print Completed Keepsake</button>' : ''}
            </div>
          </div>
          ${state.parentConsent.completedWork ? `
            <div class="grid-2">
              <div class="roster-card">
                <div class="kicker">${esc(child.thenNow.thenLabel)}</div>
                ${renderChildWorksheetSvg(child, "then")}
                <p style="font-size:12.5px;color:var(--text-secondary)">${esc(child.thenNow.thenCaption)}</p>
              </div>
              <div class="roster-card" style="border-color:rgba(16,245,160,0.35)">
                <div class="kicker">${esc(child.thenNow.nowLabel)}</div>
                ${renderChildWorksheetSvg(child, "now")}
                <p style="font-size:12.5px;color:var(--text)">${esc(child.thenNow.nowCaption)}</p>
              </div>
            </div>
          ` : `
            <div style="padding:20px;text-align:center;color:var(--text-muted)">Completed classroom work is currently hidden by your Privacy &amp; Consent settings.</div>
          `}
        </div>
      ${renderCubbyPortfolio(child)}
      `;
    }

    // Default Parent Growth Intelligence Dashboard
    return hero + renderCubbyPortfolio(child) + renderParentMoments(child) + `
      <!-- 6 Executive Individual Child KPI Tiles -->
      <div class="grid-3">
        <div class="kpi-tile">
          <div class="kpi-top"><span class="kpi-label">Mastery Index</span><span class="badge badge-ok">${esc(k.masteryDelta)} (30d)</span></div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
            <div>
              <div class="kpi-val">${k.masteryIndex}%</div>
              <div style="font-size:11.5px;color:var(--text-muted);margin-top:4px">Velocity ${esc(k.velocity)}</div>
            </div>
            ${renderKpiRing(k.masteryIndex, 62)}
          </div>
        </div>

        <div class="kpi-tile">
          <div class="kpi-top"><span class="kpi-label">Domain Balance Index</span><span class="badge badge-aurora">${esc(k.domainBalanceLabel)}</span></div>
          <div class="kpi-val">${k.domainBalance}<span style="font-size:14px;color:var(--text-muted)">/100</span></div>
          <div class="kpi-foot"><span>Harmonic balance across all 4 domains</span></div>
        </div>

        <div class="kpi-tile">
          <div class="kpi-top"><span class="kpi-label">Home-to-School Lift</span><span class="badge badge-ok">Verified Lift</span></div>
          <div class="kpi-val grad-text">${esc(k.homeSchoolLift)}</div>
          <div class="kpi-foot"><span>Faster mastery on Tonight-at-Home weeks</span></div>
        </div>

        <div class="kpi-tile">
          <div class="kpi-top"><span class="kpi-label">Next-Stage Readiness</span><span class="badge badge-info">${esc(k.nextStageLabel)}</span></div>
          <div class="kpi-val">${k.nextStageReadiness}%</div>
          <div class="kpi-foot"><span>Rolling developmental benchmark</span></div>
        </div>

        <div class="kpi-tile">
          <div class="kpi-top"><span class="kpi-label">Learning Streak &amp; Attendance</span><span class="badge badge-ok">${k.attendance}% On-Time</span></div>
          <div class="kpi-val">${k.qrStreak} <span style="font-size:14px;color:var(--text-muted)">days</span></div>
          <div class="kpi-foot"><span>${k.qrCompletion}% hands-on sheet completion</span></div>
        </div>

        <div class="kpi-tile">
          <div class="kpi-top"><span class="kpi-label">Family Home Engagement</span><span class="badge badge-aurora">Kitchen Table</span></div>
          <div class="kpi-val">${Math.min(5, k.homeEngagement + (state.homeDoneByChild[child.id] ? 1 : 0))} <span style="font-size:14px;color:var(--text-muted)">/ 5 nights</span></div>
          <div class="kpi-foot"><span>${state.homeDoneByChild[child.id] ? '✓ Tonight completed · ' + esc(state.homeDoneByChild[child.id]) : '2-minute screen-free evening rituals'}</span></div>
        </div>
      </div>

      <!-- 5-Axis Radar (Now vs 6 Weeks Ago) + Interactive Growth Trajectory -->
      <div class="grid-12">
        <div class="panel panel-glow span-5">
          <div class="panel-head">
            <div>
              <div class="kicker">Personal Growth Shape</div>
              <div class="panel-title">5-Axis Developmental Radar</div>
              <div class="panel-sub">${esc(child.name.split(" ")[0])} Now vs. 6 Weeks Ago — zero peer comparison</div>
            </div>
          </div>
          ${renderRadarSvg(child, "parent")}
        </div>

        <div class="panel span-7">
          <div class="panel-head">
            <div>
              <div class="kicker">Multi-Domain Momentum</div>
              <div class="panel-title">Visible Growth Trajectory</div>
              <div class="panel-sub">Hover any point for exact week &amp; mastery progress</div>
            </div>
            <div class="segmented">
              <button type="button" class="seg-btn ${state.trendRange==='6'?'active':''}" data-trend-range="6">6 Weeks</button>
              <button type="button" class="seg-btn ${state.trendRange==='12'?'active':''}" data-trend-range="12">12 Weeks</button>
            </div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">
            ${[
              { k: "all", l: "All 4 Domains" },
              { k: "literacy", l: "Literacy" },
              { k: "math", l: "Early Math" },
              { k: "motor", l: "Fine Motor" },
              { k: "sensory", l: "Sensory & Calm" }
            ].map((f) => `
              <button type="button" class="btn ${state.trendDomain===f.k?'btn-primary':'btn-secondary'} btn-xs" data-trend-domain="${f.k}">${f.l}</button>
            `).join("")}
          </div>
          ${renderParentTrajectoryChart(child)}
        </div>
      </div>

      <!-- 4 Domain KPI Rings -->
      <div class="grid-4">
        ${[
          { name: "Literacy & Phonics", d: k.domains.literacy, c: "#10F5A0" },
          { name: "Numeracy & Logic",   d: k.domains.math,     c: "#06B6D4" },
          { name: "Sensory & Motor",    d: k.domains.motor,    c: "#D97706" },
          { name: "SEL & Inner-Self",   d: k.domains.sensory,  c: "#F59E0B" }
        ].map((dom) => `
          <div class="panel" style="padding:14px 16px;display:flex;align-items:center;gap:14px">
            ${renderKpiRing(dom.d.pct, 58, dom.c)}
            <div style="min-width:0">
              <div style="font-weight:700;font-size:13px">${dom.name}</div>
              <div style="font-size:11.5px;color:var(--text-muted)">${esc(dom.d.label)}</div>
              <div class="mono" style="font-size:11px;font-weight:700;color:var(--ok);margin-top:3px">${esc(dom.d.delta)} last 30d</div>
            </div>
          </div>
        `).join("")}
      </div>

      <!-- Then vs Now Keepsake + Recent Completed Work -->
      <div class="grid-12">
        <div class="panel span-7">
          <div class="panel-head">
            <div>
              <div class="kicker">Visual Proof of Growth</div>
              <div class="panel-title">6-Week "Then vs. Now" Keepsake</div>
            </div>
            <span class="badge badge-ok">Visible Progress</span>
          </div>
          ${state.parentConsent.completedWork ? `
            <div class="grid-2">
              <div>
                <div class="kicker" style="margin-bottom:5px">${esc(child.thenNow.thenLabel)}</div>
                ${renderChildWorksheetSvg(child, "then")}
                <p style="font-size:11.5px;color:var(--text-muted);margin-top:6px">${esc(child.thenNow.thenCaption)}</p>
              </div>
              <div>
                <div class="kicker" style="margin-bottom:5px">${esc(child.thenNow.nowLabel)}</div>
                ${renderChildWorksheetSvg(child, "now")}
                <p style="font-size:11.5px;color:var(--text);margin-top:6px">${esc(child.thenNow.nowCaption)}</p>
              </div>
            </div>
          ` : `
            <div style="padding:18px;color:var(--text-muted)">Completed work is hidden per your Privacy &amp; Consent setting.</div>
          `}
        </div>

        <div class="panel span-5">
          <div class="panel-head">
            <div>
              <div class="kicker">Tonight at Home</div>
              <div class="panel-title">${esc(child.tonightAtHome.title)}</div>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button type="button" class="btn ${state.homeDoneByChild[child.id] ? 'btn-primary' : 'btn-secondary'} btn-xs" data-mark-home-done="${child.id}">${state.homeDoneByChild[child.id] ? '✓ Done Tonight' : 'Mark Done'}</button>
              <button type="button" class="btn btn-secondary btn-xs" data-open-modal="print-home">Print Sheet</button>
            </div>
          </div>
          <p style="font-size:13px;color:var(--text);line-height:1.5;margin-bottom:10px">${esc(child.tonightAtHome.prompt)}</p>
          <div style="padding:11px 13px;border-radius:12px;background:var(--grad-subtle);border:1px solid rgba(16,245,160,0.25);font-size:12px;color:var(--text-secondary)">
            <strong style="color:var(--accent-text)">Rooted Calm Moment:</strong> ${esc(child.tonightAtHome.rootedMoment)}
          </div>
        </div>
      </div>

      ${renderParentHistoryPanel(child, true)}
    `;
  }

  // ==========================================================================
  // INDIVIDUAL CHILD KPI SPOTLIGHT SLIDE-OVER DRAWER (ADMIN & TEACHER)
  // ==========================================================================

  function renderSpotlightDrawer() {
    const root = document.getElementById("drawer-root");
    if (!root) return;
    if (!state.spotlightChildId) { root.innerHTML = ""; return; }
    const child = getStudent(state.spotlightChildId);
    if (!child) { root.innerHTML = ""; return; }
    const k = child.kpi;

    root.innerHTML = `
      <div class="drawer-backdrop" data-close-drawer>
        <aside class="drawer-panel" role="dialog" aria-modal="true" aria-label="Individual Child KPI Spotlight" onclick="event.stopPropagation()">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px">
            <div style="display:flex;align-items:center;gap:14px">
              ${miniAvatar(child.avatar, child.name, "sz-64")}
              <div>
                <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-bottom:3px">
                  <span class="badge badge-aurora">${child.classroomId} · ${esc(child.age)}</span>
                  ${readinessBadge(k.readiness)}
                </div>
                <h2 style="font-size:21px">${esc(child.name)}</h2>
                <div style="font-size:11.5px;color:var(--text-muted)">Individual KPI Spotlight · Mastery ${k.masteryIndex}% (${esc(k.masteryDelta)})</div>
              </div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-drawer aria-label="Close drawer">✕</button>
          </div>

          <div class="grid-3" style="gap:10px">
            <div class="kpi-tile" style="padding:11px 12px">
              <div class="kpi-label">Domain Balance</div>
              <div class="kpi-val" style="font-size:20px">${k.domainBalance}<span style="font-size:11px;color:var(--text-muted)">/100</span></div>
              <div style="font-size:10.5px;color:var(--text-muted)">${esc(k.domainBalanceLabel)}</div>
            </div>
            <div class="kpi-tile" style="padding:11px 12px">
              <div class="kpi-label">Home Lift</div>
              <div class="kpi-val grad-text" style="font-size:20px">${esc(k.homeSchoolLift)}</div>
              <div style="font-size:10.5px;color:var(--text-muted)">${k.homeEngagement}/5 nights</div>
            </div>
            <div class="kpi-tile" style="padding:11px 12px">
              <div class="kpi-label">Next-Stage</div>
              <div class="kpi-val" style="font-size:20px">${k.nextStageReadiness}%</div>
              <div style="font-size:10.5px;color:var(--text-muted)">${esc(k.nextStageLabel)}</div>
            </div>
          </div>

          <!-- 5-Axis Radar: Child vs Classroom Benchmark -->
          <div class="panel" style="padding:14px 16px">
            <div class="kicker" style="margin-bottom:2px">5-Axis Comparison Radar</div>
            <div style="font-weight:700;font-size:14px;margin-bottom:6px">${esc(child.name.split(" ")[0])} vs. ${child.classroomId} Age Benchmark</div>
            ${renderRadarSvg(child, "benchmark")}
          </div>

          <!-- 4 Domain KPI Rings -->
          <div class="grid-2" style="gap:10px">
            ${[
              { name: "Literacy", d: k.domains.literacy, c: "#10F5A0" },
              { name: "Numeracy", d: k.domains.math,     c: "#06B6D4" },
              { name: "Sensory & Motor", d: k.domains.motor, c: "#D97706" },
              { name: "SEL & Calm", d: k.domains.sensory, c: "#F59E0B" }
            ].map((dom) => `
              <div class="roster-card" style="flex-direction:row;align-items:center;padding:10px 12px">
                ${renderKpiRing(dom.d.pct, 48, dom.c)}
                <div style="min-width:0">
                  <div style="font-weight:700;font-size:12.5px">${dom.name}</div>
                  <div style="font-size:10.5px;color:var(--text-muted)">${esc(dom.d.label)}</div>
                  <div class="mono" style="font-size:10.5px;color:var(--ok)">${esc(dom.d.delta)}</div>
                </div>
              </div>
            `).join("")}
          </div>

          <!-- Sensory Profile (stable) + append-only Comments & Win History -->
          <div class="roster-card">
            <div class="kicker">Sensory Profile</div>
            <div style="font-size:12.5px;color:var(--text-secondary)">${esc(k.sensoryNote)}</div>
            <div style="display:flex;gap:8px;font-size:11.5px;color:var(--text-muted);flex-wrap:wrap">
              <span>QR Streak: <strong class="mono" style="color:var(--text)">${k.qrStreak}d (${k.qrCompletion}%)</strong></span>
              <span>·</span>
              <span>Attendance: <strong class="mono" style="color:var(--text)">${k.attendance}%</strong></span>
              <span>·</span>
              <span>Last Win: <strong class="mono" style="color:var(--text)">${k.daysSinceWin === 0 ? 'Today' : k.daysSinceWin + 'd ago'}</strong></span>
            </div>
          </div>

          ${renderStaffHistorySection(child)}
        </aside>
      </div>
    `;
  }

  // ==========================================================================
  // MODALS (SAFE RELEASE, PRINTABLE TONIGHT AT HOME, B2B PITCH, 9AM BATCH)
  // ==========================================================================

  function renderModal() {
    const root = document.getElementById("modal-root");
    if (!root) return;
    if (!state.modal) { root.innerHTML = ""; return; }
    const m = state.modal;
    if (m.type === "photo-lightbox") { root.innerHTML = renderPhotoLightbox(); bindPhotoEvents(); return; }
    if (m.type === "care-log") { root.innerHTML = renderCareSheet(); bindCareLogEvents(); document.querySelectorAll("[data-close-modal]").forEach((b) => { b.onclick = () => { state.modal = null; render(); }; }); return; }
    let body = "";

    if (m.type === "ws-preview" && state.role !== "parent" && !isParentSession()) {
      const meta = getWorksheetMeta(m.week, m.room, m.day, m.subject);
      body = `
        <div class="modal modal-xl" role="dialog" aria-modal="true" aria-label="Worksheet Preview">
          <div class="panel-head no-print">
            <div>
              <div class="kicker">Master Printable Sheet · US Letter 8.5×11"</div>
              <div class="panel-title panel-title-serif" style="font-size:21px">Week ${meta.weekNum}: ${esc(meta.weekObj.theme)} · ${meta.roomObj.id} (${esc(meta.roomObj.age)})</div>
              <div class="panel-sub">Day ${meta.dayNum}: ${esc(meta.dayTopic)} · ${esc(meta.subjObj.label)}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
              <button type="button" class="btn btn-secondary btn-sm" data-ws-compare="${meta.weekNum}|${meta.dayNum}|${meta.subjObj.id}">Compare C1 → C5</button>
              <button type="button" class="btn btn-secondary btn-sm" id="btn-ws-download-svg" data-svg-path="${meta.storagePath}" data-svg-name="LR-W${meta.weekNum}-${meta.roomObj.id}-D${meta.dayNum}-${meta.subjObj.id}.svg"${worksheetDemoMode() ? " disabled aria-disabled=\"true\"" : ""}>Download SVG</button>
              <button type="button" class="btn btn-primary btn-sm" id="btn-trigger-print" data-ws-print="1"${worksheetDemoMode() ? " disabled aria-disabled=\"true\"" : ""}>Print Master Sheet</button>
              <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
            </div>
          </div>
          ${worksheetDemoMode() ? "<p class=\"ws-demo-note\">Demo tour shows a watermarked sample only. Sign in as a teacher or director to preview, download, and print the real master sheet.</p>" : ""}
          <div class="ws-preview-layout">
            <div class="ws-preview-stage">
              ${renderSheetFrame(meta.storagePath, "Full-size worksheet preview")}
            </div>
            <div class="ws-preview-meta no-print">
              <div class="ws-meta-box">
                <span class="kicker">TN-ELDS Alignment</span>
                <strong class="mono" style="font-size:15px;color:var(--accent-text)">${esc(meta.tnElds)}</strong>
                <span style="font-size:12px;color:var(--text-secondary)">Aligned to Tennessee Early Learning Developmental Standards.</span>
              </div>
              <div class="ws-meta-box">
                <span class="kicker">Differentiation Level</span>
                <strong style="font-size:14px;color:var(--text)">${meta.roomObj.id} ${esc(meta.roomObj.name)} · ${esc(meta.roomObj.age)}</strong>
                <span style="font-size:12px;color:var(--text-secondary)">${esc(meta.roomObj.skill)}</span>
              </div>
              <div class="ws-meta-box">
                <span class="kicker">Paper-to-Portal QR Route</span>
                <code class="mono" style="font-size:11px;color:var(--text);word-break:break-all">${esc(meta.qr)}</code>
                <span style="font-size:11.5px;color:var(--text-muted)">Batch scan at 2:30 PM auto-sorts each child's completed work to their Parent Portal without exposing this blank master.</span>
              </div>
              <div class="ws-meta-box">
                <span class="kicker">Switch Classroom Level</span>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">
                  ${((D.curriculum && D.curriculum.classroomsMeta) || []).map((c) => `
                    <button type="button" class="btn ${c.id === meta.roomObj.id ? 'btn-primary' : 'btn-secondary'} btn-xs" data-ws-preview="${meta.weekNum}|${c.id}|${meta.dayNum}|${meta.subjObj.id}">${c.id}</button>
                  `).join("")}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (m.type === "ws-compare" && state.role !== "parent" && !isParentSession()) {
      const cur = D.curriculum || {};
      const weekObj = (cur.weeks || []).find((w) => w.week === m.week) || { week: m.week, theme: "Week " + m.week, focus: [] };
      const subjObj = (cur.subjects || []).find((s) => s.id === m.subject) || { id: "literacy", label: "Literacy" };
      const dayTopic = (weekObj.focus && weekObj.focus[m.day - 1]) || ("Day " + m.day);
      const cols = (cur.classroomsMeta || []).map((c) => getWorksheetMeta(m.week, c.id, m.day, m.subject));
      body = `
        <div class="modal modal-compare" role="dialog" aria-modal="true" aria-label="Compare C1 to C5 Differentiation">
          <div class="panel-head no-print" style="align-items:flex-start">
            <div>
              <div class="kicker">5-Classroom Differentiation Showcase · Same Theme, Same Day, 5 Skill Levels</div>
              <div class="panel-title panel-title-serif" style="font-size:22px">Week ${m.week}: ${esc(weekObj.theme)} · Day ${m.day} (${esc(dayTopic)}) · ${esc(subjObj.label)}</div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px">
                ${(cur.subjects || []).map((s) => `
                  <button type="button" class="ws-pill ws-pill-gold ${s.id === m.subject ? 'active' : ''}" data-ws-compare="${m.week}|${m.day}|${s.id}">${esc(s.label)}</button>
                `).join("")}
                <span style="width:1px;background:var(--border);margin:0 4px"></span>
                ${[1, 2, 3, 4, 5].map((d) => `
                  <button type="button" class="ws-pill ${d === m.day ? 'active' : ''}" data-ws-compare="${m.week}|${d}|${m.subject}">Day ${d}</button>
                `).join("")}
              </div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
          </div>

          <div class="ws-compare-grid">
            ${cols.map((col) => `
              <div class="ws-compare-col">
                <div class="ws-compare-col-head">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:4px">
                    <strong style="font-size:13px;color:var(--text)">${col.roomObj.id} · ${esc(col.roomObj.name)}</strong>
                    <span class="mono" style="font-size:10px;color:var(--accent-text);font-weight:700">${esc(col.tnElds)}</span>
                  </div>
                  <div style="font-size:11.5px;font-weight:600;color:var(--text-secondary)">${esc(col.roomObj.age)}</div>
                  <div style="font-size:10.5px;color:var(--text-muted);line-height:1.35;min-height:28px">${esc(col.roomObj.skill)}</div>
                </div>
                <button type="button" class="ws-compare-img-btn" data-ws-preview="${col.weekNum}|${col.roomObj.id}|${col.dayNum}|${col.subjObj.id}" title="Click to open full-page preview & print">
                  ${renderSheetFrame(col.storagePath, col.roomObj.id + " " + col.subjObj.label + " preview")}
                </button>
                <button type="button" class="btn btn-secondary btn-xs" style="width:100%" data-ws-preview="${col.weekNum}|${col.roomObj.id}|${col.dayNum}|${col.subjObj.id}">Inspect &amp; Print →</button>
              </div>
            `).join("")}
          </div>
        </div>
      `;

    } else if (m.type === "pickup-verify") {
      const st = getStudent(m.childId);
      const comp = ensureChildCompliance(st);
      const pkList = checkoutPickupsFor(st);
      const selectedPk = selectedCheckoutPickup(st, m);
      const locked = isCheckoutLocked(m);
      const digits = String(m.pinInput || "");
      body = `
        <div class="modal checkout-modal" id="checkout-modal" role="dialog" aria-modal="true" aria-label="Authorized Pickup Verification">
          <div class="panel-head checkout-head">
            <div style="display:flex;align-items:center;gap:12px">
              ${miniAvatar(st.avatar, st.name, "sz-44")}
              <div>
                <div class="panel-title">Pickup Verification · ${esc(st.name)}</div>
                <div class="panel-sub">${esc(st.classroomId)} · Choose the pickup adult, then hand them the tablet</div>
              </div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close" style="min-height:44px;min-width:44px">✕</button>
          </div>

          ${state.role !== "parent" && comp.custodyAlert && comp.custodyAlert.active ? `
            <div class="custody-alert-banner" role="alert">
              <span class="custody-alert-badge">CUSTODY ALERT</span>
              <div style="font-size:12.5px;line-height:1.45;font-weight:600">${esc(comp.custodyAlert.note)}</div>
            </div>
          ` : ""}

          <div class="checkout-layout">
            <div class="checkout-people">
              <div class="checkout-label">Who is picking up?</div>
              <div class="checkout-pickup-list">
                ${pkList.map((pk) => `
                  <button type="button" class="pickup-card ${(selectedPk && selectedPk.id === pk.id) ? 'selected' : ''}" data-one-day="${pk.oneDayOnly ? 'true' : 'false'}" data-select-pickup="${esc(pk.id)}" aria-pressed="${(selectedPk && selectedPk.id === pk.id)}">
                    <div style="display:flex;align-items:center;gap:10px;min-width:0">
                      <div class="pickup-avatar">${esc(pk.initials)}</div>
                      <div style="min-width:0">
                        <div style="font-weight:700;font-size:13.5px;color:var(--text)">${esc(redactStaffPins(pk.name))}</div>
                        <div class="checkout-person-detail">${esc(redactStaffPins(pk.relation))}${pk.phone && redactStaffPins(pk.phone) === String(pk.phone) && !/^\d{4}$/.test(String(pk.phone).trim()) ? ' · ' + esc(pk.phone) : ''}</div>
                        <div class="checkout-person-status ${pk.oneDayOnly ? 'today' : ''}">${pk.oneDayOnly ? 'Today Only · Parent Approved' : (pk.verifiedId ? 'ID Verified ✓' : 'Check ID')}${(selectedPk && selectedPk.id === pk.id) ? ' · Selected' : ''}</div>
                      </div>
                    </div>
                  </button>
                `).join("")}
              </div>
              <label class="late-pickup-toggle checkout-late">
                <div>
                  <div style="font-weight:700;font-size:13px;color:#A8381E">Simulate Late Pickup (6:12 PM)</div>
                  <div style="font-size:11.5px;color:var(--text-secondary)">Adds a 12-minute, $12 late fee</div>
                </div>
                <input type="checkbox" id="chk-simulate-late" ${m.simulateLate ? 'checked' : ''} />
              </label>
            </div>

            <div class="pin-keypad-area">
              <div class="checkout-label">Enter 4-digit family PIN</div>
              <div class="pin-dots" id="pin-dots" role="status" aria-label="${digits.length} of 4 digits entered">
                ${[0,1,2,3].map((i) => `<span aria-hidden="true" class="pin-dot ${i < digits.length ? 'filled' : ''}" style="display:inline-block;flex:0 0 18px;width:18px;height:18px;border-radius:50%;background:${i < digits.length ? '#252624' : 'transparent'};border:2px solid ${i < digits.length ? '#252624' : '#777970'};"></span>`).join("")}
              </div>
              <div class="pin-keypad" aria-label="PIN keypad">
                ${["1","2","3","4","5","6","7","8","9","clear","0","back"].map((k) => `
                  <button type="button" class="pin-key ${k.length > 1 ? 'pin-key-action' : ''}" data-pin-key="${k}"
                    aria-label="${k === 'clear' ? 'Clear PIN' : k === 'back' ? 'Delete last digit' : 'Digit ' + k}"
                    ${locked || m.busy ? 'disabled' : ''}>${k === 'clear' ? 'Clear' : k === 'back' ? '⌫' : k}</button>
                `).join("")}
              </div>
              ${m.error ? '<div class="pin-error" role="alert">' + esc(m.error) + '</div>' : '<div class="pin-privacy-note">The pickup adult enters this privately.</div>'}
              ${!state.liveBackend ? '<div class="pin-demo-hint" id="pin-demo-hint">Demo Tour PIN: ' + esc(comp.kioskPin) + '</div>' : ''}
            </div>
          </div>

          <div class="checkout-footer">
            ${state.role === "admin" ? `
              <button type="button" class="btn btn-ghost btn-xs" id="btn-toggle-custody-demo" data-toggle-custody="${esc(st.id)}" style="min-height:44px">
                ${comp.custodyAlert && comp.custodyAlert.active ? 'Clear Custody Alert' : (state.liveBackend ? 'Add Custody Alert' : 'Add Demo Custody Alert')}
              </button>
            ` : '<span></span>'}
            <div style="display:flex;gap:8px">
              <button type="button" class="btn btn-secondary" data-close-modal style="min-height:46px">Cancel</button>
              <button type="button" class="btn-sprout" id="btn-confirm-verified-checkout" style="min-height:46px;padding:10px 20px"
                ${locked || m.busy || digits.length !== 4 ? 'disabled' : ''}>Confirm Check-Out ✓</button>
            </div>
          </div>
        </div>
      `;
    } else if (m.type === "custody-edit" && state.role === "admin") {
      const st = getStudent(m.childId);
      body = `
        <div class="modal" role="dialog" aria-modal="true" aria-label="Add Custody Alert">
          <div class="panel-head">
            <div>
              <div class="kicker">Staff &amp; Director Only</div>
              <div class="panel-title">Custody Alert · ${esc(st.name)}</div>
              <div class="panel-sub">Shown to the director and this child's classroom teacher.</div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close" style="min-height:44px;min-width:44px">✕</button>
          </div>
          <form id="custody-note-form" data-child="${esc(st.id)}">
            <label for="custody-note-input" class="checkout-label">Instructions for staff</label>
            <textarea id="custody-note-input" class="input custody-note-input" required maxlength="1000">Custody Restriction on File: Only listed parents may pick up. Verify photo ID and call Director if an unlisted adult arrives.</textarea>
            <div class="checkout-footer" style="justify-content:flex-end">
              <button type="button" class="btn btn-secondary" data-close-modal>Cancel</button>
              <button type="submit" class="btn-sprout">Activate Custody Alert</button>
            </div>
          </form>
        </div>`;
    } else if (m.type === "licensing-audit") {
      const kids = enrolledStudents();
      const allergies = kids.filter((s) => s.allergy && s.allergy !== "None");
      const immDue = kids.filter((s) => ensureChildCompliance(s).immunization.status === "Due Soon");
      const checkedInCnt = kids.filter((s) => s.checkedIn && !s.checkedOut).length;
      const isPrintView = m.view === "printable";
      body = `
        <div class="modal modal-wide" role="dialog" aria-modal="true" aria-label="State Licensing Inspector Audit">
          <div class="panel-head no-print">
            <div>
              <div class="kicker">Tennessee DHS Unannounced Inspection Ready</div>
              <div class="panel-title">${isPrintView ? 'Printable State Inspector Report (US Letter)' : '1-Click State Licensing Inspector Export'}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${isPrintView ? '<button type="button" class="btn btn-secondary btn-sm" id="btn-audit-back" style="min-height:44px">← Summary</button><button type="button" class="btn-sprout" id="btn-trigger-print" style="min-height:44px">Print / Save PDF</button>' : ''}
              <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close" style="min-height:44px;min-width:44px">✕</button>
            </div>
          </div>

          ${!isPrintView ? `
            <div class="grid-4" style="margin-bottom:16px">
              <div class="kpi-tile"><div class="kpi-label">TN Ratio Status</div><div class="kpi-val" style="font-size:20px">5/5 OK</div><div class="kpi-foot"><span>Live compliant</span></div></div>
              <div class="kpi-tile"><div class="kpi-label">Checked In Today</div><div class="kpi-val" style="font-size:20px">${checkedInCnt}</div><div class="kpi-foot"><span>${state.releaseLogs.length} verified pickups</span></div></div>
              <div class="kpi-tile"><div class="kpi-label">Allergy Alerts</div><div class="kpi-val" style="font-size:20px">${allergies.length}</div><div class="kpi-foot"><span>EpiPen &amp; dietary</span></div></div>
              <div class="kpi-tile"><div class="kpi-label">Immunizations Due</div><div class="kpi-val" style="font-size:20px;color:#A8381E">${immDue.length}</div><div class="kpi-foot"><span>Upcoming boosters</span></div></div>
            </div>

            <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:16px">
              <button type="button" class="btn-sprout" id="btn-download-audit-csv" style="flex:1;min-width:220px;min-height:50px">⬇ Download Audit CSV (TN DHS)</button>
              <button type="button" class="btn-audit-quick" id="btn-open-printable-audit" style="flex:1;min-width:220px;min-height:50px">🖨 Open Printable Inspector Report</button>
            </div>

            <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.5;background:var(--bg-subtle);padding:12px 14px;border-radius:12px;border:1px solid var(--border)">
              Includes timestamped <strong>Live Classroom Ratios</strong>, <strong>Daily Sign-In/Out &amp; Authorized Pickup PIN Verification</strong>, <strong>Allergy &amp; Medical Roster</strong>, <strong>Immunization Due Dates</strong>, <strong>Signed RN Incident/Med Logs</strong>, <strong>Center License Renewal</strong>, <strong>Fire &amp; Tornado Drill Logs</strong>, <strong>Staff Credentials &amp; Training</strong>, and <strong>CACFP Meal Counts</strong>.
            </div>
          ` : `
            <div class="inspector-report-sheet">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #252624;padding-bottom:12px;flex-wrap:wrap;gap:10px">
                <div>
                  <div style="font-size:11px;font-weight:800;color:#79BC3A;text-transform:uppercase;letter-spacing:0.08em">State Licensing Inspector Packet · TN DHS</div>
                  <h2 style="font-size:20px;margin:2px 0;color:#252624">${esc(getBrand().name)}</h2>
                  <div style="font-size:12px;color:#5A5D57">White House, TN · Robertson County · RN-Founded Early Learning Academy</div>
                </div>
                <div style="text-align:right;font-size:11.5px;color:#5A5D57">
                  <div><strong>Generated:</strong> ${esc(formatStamp(new Date()))}</div>
                  <div><strong>Director:</strong> Teri Huff, RN</div>
                  <div><strong>Ratio Compliance:</strong> 5/5 Rooms Compliant</div>
                </div>
              </div>

              <div>
                <div class="inspector-section-title">1. Live Classroom Ratios</div>
                <table class="inspector-table">
                  <thead><tr><th>Room</th><th>Ages</th><th>Present</th><th>Staff</th><th>TN Max Cap</th><th>Status</th></tr></thead>
                  <tbody>
                    ${state.classrooms.map((c) => {
                      const cap = (c.tnRatioMax || 10) * c.staffCount;
                      return '<tr><td><strong>' + c.id + ' · ' + esc(c.name) + '</strong></td><td>' + esc(c.ageLabel || '') + '</td><td>' + c.presentCount + '</td><td>' + c.staffCount + '</td><td>' + cap + '</td><td><strong style="color:#2E5A10">Compliant</strong></td></tr>';
                    }).join("")}
                  </tbody>
                </table>
              </div>

              <div>
                <div class="inspector-section-title">2. Daily Attendance Sign-In / Sign-Out &amp; Pickup Log</div>
                <table class="inspector-table">
                  <thead><tr><th>Student</th><th>Room</th><th>Status</th><th>Check-In</th><th>Check-Out</th><th>Custody Flag</th></tr></thead>
                  <tbody>
                    ${kids.slice(0, 12).map((s) => {
                      const comp = ensureChildCompliance(s);
                      const stLbl = s.checkedIn && !s.checkedOut ? "Checked In" : s.checkedOut ? "Checked Out" : "Not Arrived";
                      return '<tr><td><strong>' + esc(s.name) + '</strong></td><td>' + s.classroomId + '</td><td>' + stLbl + '</td><td>' + esc(s.checkInTime || "—") + '</td><td>' + esc(s.checkOutTime || "—") + '</td><td>' + (comp.custodyAlert.active ? '<strong style="color:#DC2626">RESTRICTED</strong>' : 'Clear') + '</td></tr>';
                    }).join("")}
                  </tbody>
                </table>
              </div>

              <div class="grid-2">
                <div>
                  <div class="inspector-section-title">3. Allergy &amp; Medical Alert Roster (${allergies.length})</div>
                  <table class="inspector-table">
                    <thead><tr><th>Student</th><th>Room</th><th>Alert</th></tr></thead>
                    <tbody>
                      ${allergies.map((s) => '<tr><td><strong>' + esc(s.name) + '</strong></td><td>' + s.classroomId + '</td><td style="color:#A8381E;font-weight:700">' + esc(s.allergy) + '</td></tr>').join("")}
                    </tbody>
                  </table>
                </div>
                <div>
                  <div class="inspector-section-title">4. Immunization Compliance (${immDue.length} Due Soon)</div>
                  <table class="inspector-table">
                    <thead><tr><th>Student</th><th>Status</th><th>Next Due</th></tr></thead>
                    <tbody>
                      ${kids.filter((s) => ensureChildCompliance(s).immunization.status === "Due Soon").concat(kids.filter((s) => ensureChildCompliance(s).immunization.status !== "Due Soon").slice(0, 4)).map((s) => {
                        const im = ensureChildCompliance(s).immunization;
                        const due = im.status === "Due Soon";
                        return '<tr><td><strong>' + esc(s.name) + '</strong></td><td><span style="font-weight:700;color:' + (due ? '#A8381E' : '#2E5A10') + '">' + esc(im.status) + '</span></td><td>' + esc(im.nextDue) + '</td></tr>';
                      }).join("")}
                    </tbody>
                  </table>
                </div>
              </div>

              ${(() => {
                const lic = state.centerLicense || loadCenterLicense();
                const drills = state.drills || loadDrills();
                const creds = state.staffCredentials || loadStaffCredentials();
                const mc = state.mealCounts || loadMealCounts();
                const tSum = mc.today.breakfast + mc.today.amSnack + mc.today.lunch + mc.today.pmSnack;
                const mSum = mc.monthToDate.breakfast + mc.monthToDate.amSnack + mc.monthToDate.lunch + mc.monthToDate.pmSnack;
                return `
                  <div>
                    <div class="inspector-section-title">5. Center License Renewal &amp; Inspections</div>
                    <table class="inspector-table">
                      <thead><tr><th>License #</th><th>Capacity</th><th>Expires</th><th>Status</th><th>Fire Marshal</th><th>Health</th></tr></thead>
                      <tbody>
                        <tr>
                          <td><strong>${esc(lic.licenseNumber)}</strong></td>
                          <td>${lic.capacity}</td>
                          <td>${esc(lic.expirationDate)}</td>
                          <td>${esc(lic.renewalStatus)}</td>
                          <td>${esc(lic.fireMarshalInspection)}</td>
                          <td>${esc(lic.healthInspection)}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div>
                    <div class="inspector-section-title">6. Fire &amp; Tornado Drill Log</div>
                    <table class="inspector-table">
                      <thead><tr><th>Type</th><th>Date &amp; Time</th><th>Evac Duration</th><th>Staff / Kids</th><th>Notes</th></tr></thead>
                      <tbody>
                        ${drills.map((d) => '<tr><td><strong>' + esc(d.type) + '</strong></td><td>' + esc(d.date) + ' · ' + esc(d.time) + '</td><td>' + esc(d.durationLabel) + '</td><td>' + d.staffCount + ' / ' + d.childrenCount + '</td><td>' + esc(d.notes || '') + '</td></tr>').join("")}
                      </tbody>
                    </table>
                  </div>

                  <div>
                    <div class="inspector-section-title">7. Staff Credentials &amp; Annual Training</div>
                    <table class="inspector-table">
                      <thead><tr><th>Staff</th><th>Role</th><th>BG Check Exp</th><th>CPR/First Aid Exp</th><th>Annual Training</th></tr></thead>
                      <tbody>
                        ${creds.map((c) => '<tr><td><strong>' + esc(c.name) + '</strong></td><td>' + esc(c.role) + '</td><td>' + esc(c.bgCheckExp) + ' (' + esc(credentialStatus(c.bgCheckExp).label) + ')</td><td>' + esc(c.cprExp) + ' (' + esc(credentialStatus(c.cprExp).label) + ')</td><td>' + c.trainingHours + ' / ' + c.trainingGoal + ' hrs</td></tr>').join("")}
                      </tbody>
                    </table>
                  </div>

                  <div>
                    <div class="inspector-section-title">8. CACFP Meal Counts (${esc(mc.monthLabel)})</div>
                    <table class="inspector-table">
                      <thead><tr><th>Period</th><th>Breakfast</th><th>AM Snack</th><th>Lunch</th><th>PM Snack</th><th>Total</th></tr></thead>
                      <tbody>
                        <tr><td><strong>Today (${esc(mc.date)})</strong></td><td>${mc.today.breakfast}</td><td>${mc.today.amSnack}</td><td>${mc.today.lunch}</td><td>${mc.today.pmSnack}</td><td><strong>${tSum}</strong></td></tr>
                        <tr><td><strong>${esc(mc.monthLabel)} MTD</strong></td><td>${mc.monthToDate.breakfast}</td><td>${mc.monthToDate.amSnack}</td><td>${mc.monthToDate.lunch}</td><td>${mc.monthToDate.pmSnack}</td><td><strong>${mSum.toLocaleString()}</strong></td></tr>
                      </tbody>
                    </table>
                  </div>
                `;
              })()}
            </div>
          `}
        </div>
      `;
    } else if (m.type === "rn-incident") {
      const kids = enrolledStudents();
      const isMed = m.tab === "med";
      body = `
        <div class="modal modal-wide" role="dialog" aria-modal="true" aria-label="30-Second RN Incident and Medication Log">
          <div class="panel-head">
            <div>
              <div class="kicker">RN-Designed · 30-Second Digital Sign-Off</div>
              <div class="panel-title">Log Incident / Boo-Boo or Medication</div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close" style="min-height:44px;min-width:44px">✕</button>
          </div>

          <div class="segmented" style="margin-bottom:16px">
            <button type="button" class="seg-btn ${!isMed ? 'active' : ''}" data-rn-tab="booboo" style="min-height:44px">🩹 Boo-Boo / Incident Report</button>
            <button type="button" class="seg-btn ${isMed ? 'active' : ''}" data-rn-tab="med" style="min-height:44px">💊 Medication Log</button>
          </div>

          <div style="display:flex;flex-direction:column;gap:14px">
            <div>
              <label class="kicker" for="rn-child-select" style="display:block;margin-bottom:6px">Child</label>
              <select id="rn-child-select" class="select" style="width:100%;min-height:46px">
                ${kids.map((s) => '<option value="' + s.id + '" ' + (m.childId === s.id ? 'selected' : '') + '>' + esc(s.name) + ' (' + s.classroomId + ' · ' + esc(s.age) + ')</option>').join("")}
              </select>
            </div>

            ${!isMed ? `
              <div>
                <div class="kicker" style="margin-bottom:6px">Body Area</div>
                <div class="chip-group">
                  ${RN_BODY_AREAS.map((area) => '<button type="button" class="rn-chip ' + (m.bodyArea === area ? 'active-coral' : '') + '" data-rn-body="' + esc(area) + '">' + esc(area) + '</button>').join("")}
                </div>
              </div>

              <div>
                <div class="kicker" style="margin-bottom:6px">Incident Type</div>
                <div class="chip-group">
                  ${RN_INCIDENT_TYPES.map((tp) => '<button type="button" class="rn-chip ' + (m.incidentType === tp ? 'active' : '') + '" data-rn-type="' + esc(tp) + '">' + esc(tp) + '</button>').join("")}
                </div>
              </div>

              <div>
                <div class="kicker" style="margin-bottom:6px">RN Care Given (Select All That Apply)</div>
                <div class="chip-group">
                  ${RN_CARE_OPTIONS.map((cg) => '<button type="button" class="rn-chip ' + ((m.careGiven || []).includes(cg) ? 'active-sprout' : '') + '" data-rn-care="' + esc(cg) + '">' + esc(cg) + '</button>').join("")}
                </div>
              </div>

              <div>
                <label class="kicker" for="rn-note-input" style="display:block;margin-bottom:6px">Optional 1-Line Note</label>
                <input id="rn-note-input" class="input" style="width:100%;min-height:46px" value="${esc(m.note || '')}" placeholder="e.g., Tripped on garden mat, smiled after 2 minutes with ice pack" />
              </div>
            ` : `
              <div>
                <div class="kicker" style="margin-bottom:6px">Quick Medication Presets</div>
                <div class="chip-group" style="margin-bottom:8px">
                  ${RN_MED_PRESETS.map((mp) => '<button type="button" class="rn-chip ' + (m.medName === mp ? 'active-sprout' : '') + '" data-rn-med-preset="' + esc(mp) + '">' + esc(mp) + '</button>').join("")}
                </div>
                <input id="rn-med-name" class="input" style="width:100%;min-height:46px" value="${esc(m.medName || '')}" placeholder="Medication name..." />
              </div>
              <div class="grid-3">
                <div>
                  <label class="kicker" for="rn-med-dosage" style="display:block;margin-bottom:6px">Dosage</label>
                  <input id="rn-med-dosage" class="input" style="width:100%;min-height:46px" value="${esc(m.dosage || '')}" placeholder="e.g. 5 mL" />
                </div>
                <div>
                  <label class="kicker" for="rn-med-time" style="display:block;margin-bottom:6px">Time Administered</label>
                  <input id="rn-med-time" class="input" style="width:100%;min-height:46px" value="${esc(m.timeAdmin || '')}" />
                </div>
                <div>
                  <label class="kicker" for="rn-med-initials" style="display:block;margin-bottom:6px">Staff Initials</label>
                  <input id="rn-med-initials" class="input" style="width:100%;min-height:46px" value="${esc(m.staffInitials || '')}" maxlength="4" />
                </div>
              </div>
            `}

            <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:6px;flex-wrap:wrap">
              <button type="button" class="btn btn-secondary" data-close-modal style="min-height:46px">Cancel</button>
              <button type="button" class="btn-coral" id="btn-submit-rn-report" style="min-height:46px;padding:10px 20px">
                ${isMed ? 'Log &amp; Notify Parent →' : 'Send to Parent for Sign-Off →'}
              </button>
            </div>
          </div>
        </div>
      `;
    } else     if (m.type === "release") {
      const st = getStudent(m.childId);
      body = `
        <div class="modal" role="dialog" aria-modal="true" aria-label="Safe Release">
          <div class="panel-head">
            <div style="display:flex;align-items:center;gap:11px">
              ${miniAvatar(st.avatar, st.name, "sz-44")}
              <div>
                <div class="panel-title">Authorized Pickup · ${esc(st.name)}</div>
                <div class="panel-sub">Verify photo ID before releasing child</div>
              </div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${st.pickups.map((p) => `
              <div class="switch-row">
                <strong style="font-size:13px">${esc(p)}</strong>
                <button type="button" class="btn btn-primary btn-xs" data-confirm-release="${st.id}|${esc(p)}">Verify ID &amp; Release</button>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else if (m.type === "print-home") {
      const child = getStudent(state.parentChildId) || getStudent("s-maya");
      body = `
        <div class="modal modal-wide" role="dialog" aria-modal="true" aria-label="Printable Tonight at Home">
          <div class="panel-head no-print">
            <div class="panel-title">Printable "Tonight at Home" Sheet · ${esc(child.name)}</div>
            <div style="display:flex;gap:8px">
              <button type="button" class="btn btn-primary btn-sm" id="btn-trigger-print">Print / Save PDF</button>
              <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
            </div>
          </div>
          <div class="paper-sheet" style="padding:20px">
            <div style="display:flex;align-items:center;gap:14px;border-bottom:2px solid #059669;padding-bottom:12px;margin-bottom:14px">
              <img src="${child.avatar}" alt="${esc(child.name)}" style="width:64px;height:64px;border-radius:14px;object-fit:cover;border:2px solid #059669"/>
              <div>
                <div style="font-size:11px;font-weight:700;color:#059669;text-transform:uppercase">${esc(getBrand().name)} · Rooted Progress™</div>
                <h2 style="font-size:20px;color:#090E1A;margin:2px 0">${esc(child.name)} — Tonight at Home (2 Min)</h2>
                <div style="font-size:12px;color:#475569">Screen-free kitchen-table connection · Week 1: Seeds &amp; Sprouts</div>
              </div>
            </div>
            <h3 style="font-size:15px;color:#090E1A;margin-bottom:6px">${esc(child.tonightAtHome.title)}</h3>
            <p style="font-size:13.5px;color:#1E293B;line-height:1.55;margin-bottom:12px">${esc(child.tonightAtHome.prompt)}</p>
            <div style="padding:12px 14px;border-radius:10px;background:#ECFDF5;border:1px solid #A7F3D0;color:#065F46;font-size:12.5px">
              <strong>Rooted Calm Moment:</strong> ${esc(child.tonightAtHome.rootedMoment)}
            </div>
          </div>
        </div>
      `;
    } else if (m.type === "print-batch") {
      const sampleKids = state.students.slice(0, 6);
      body = `
        <div class="modal modal-wide" role="dialog" aria-modal="true" aria-label="9AM Batch Ready">
          <div class="panel-head no-print">
            <div>
              <div class="kicker">9:00 AM Daily Print Engine</div>
              <div class="panel-title">9:00 AM Print Batch Ready (${state.printStudentsCount} Sheets)</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-secondary btn-sm" id="btn-download-batch-csv">Download CSV</button>
              <button type="button" class="btn btn-primary btn-sm" id="btn-trigger-print">Print / Save PDF</button>
              <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
            </div>
          </div>
          <p style="font-size:12.5px;color:var(--text-secondary);margin-bottom:12px">
            Sorted <strong>C1 → C5</strong> with each child's 3D Mini avatar &amp; auto-route QR code (${state.printColorMode === "color" ? "EcoTank Color Keepsake" : "B&W Saver"}).
          </p>
          <div class="grid-3" style="margin-bottom:14px">
            ${sampleKids.map((s) => `
              <div class="paper-sheet" style="padding:10px;border:1px solid #CBD5E1;border-radius:10px">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
                  <img src="${s.avatar}" alt="${esc(s.name)}" style="width:34px;height:34px;border-radius:8px;object-fit:cover"/>
                  <div>
                    <div style="font-weight:700;font-size:12px;color:#0F172A">${esc(s.name)}</div>
                    <div style="font-size:10.5px;color:#475569">${esc(s.classroomId)} · Week 1 · Day 1</div>
                  </div>
                </div>
                <div class="mono" style="font-size:9.5px;color:#059669;background:#ECFDF5;padding:4px 6px;border-radius:6px">QR: LR|W1|D1|${esc(s.classroomId)}|${esc(s.id.toUpperCase())}</div>
              </div>
            `).join("")}
          </div>
          <button type="button" class="btn btn-ghost btn-sm no-print" data-close-modal style="width:100%">Close Preview</button>
        </div>
      `;
    } else if (m.type === "tn-packet") {
      const stamp = formatStamp(new Date());
      body = `
        <div class="modal modal-wide" role="dialog" aria-modal="true" aria-label="TN DHS Licensing Audit Packet">
          <div class="panel-head no-print">
            <div>
              <div class="kicker">Tennessee DHS Compliance Export</div>
              <div class="panel-title">TN DHS Licensing Audit Packet · ${esc(getBrand().name)}</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-secondary btn-sm" id="btn-download-tn-csv">Download Audit CSV</button>
              <button type="button" class="btn btn-primary btn-sm" id="btn-trigger-print">Print / Save PDF</button>
              <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
            </div>
          </div>
          <div class="paper-sheet" style="padding:16px">
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #059669;padding-bottom:10px;margin-bottom:12px">
              <div>
                <div style="font-size:11px;font-weight:700;color:#059669;text-transform:uppercase">TN DHS Snapshot · Generated ${esc(stamp)}</div>
                <div style="font-size:16px;font-weight:700;color:#0F172A">Live Classroom Ratios &amp; Licensing Readiness</div>
              </div>
              <span class="badge badge-ok">5/5 Rooms Compliant</span>
            </div>
            <table class="data-table" style="width:100%;font-size:12px">
              <thead><tr><th>Room</th><th>Present / Cap</th><th>Staff</th><th>Status</th></tr></thead>
              <tbody>
                ${state.classrooms.map((c) => {
                  const cap = (c.tnRatioMax || c.maxRatio || 10) * c.staffCount;
                  return `<tr><td><strong>${c.id}</strong> · ${esc(c.name)}</td><td class="mono">${c.presentCount} / ${cap}</td><td class="mono">${c.staffCount}</td><td><span class="badge badge-ok">Compliant</span></td></tr>`;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (m.type === "print-keepsake") {
      const child = getStudent(state.parentChildId) || getStudent("s-maya");
      body = `
        <div class="modal modal-wide" role="dialog" aria-modal="true" aria-label="Printable Completed Keepsake">
          <div class="panel-head no-print">
            <div class="panel-title">Completed Work Keepsake · ${esc(child.name)}</div>
            <div style="display:flex;gap:8px">
              <button type="button" class="btn btn-primary btn-sm" id="btn-trigger-print">Print / Save PDF</button>
              <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
            </div>
          </div>
          <div class="paper-sheet" style="padding:18px">
            <div style="display:flex;align-items:center;gap:12px;border-bottom:2px solid #059669;padding-bottom:10px;margin-bottom:12px">
              <img src="${child.avatar}" alt="${esc(child.name)}" style="width:54px;height:54px;border-radius:12px;object-fit:cover;border:2px solid #059669"/>
              <div>
                <div style="font-size:11px;font-weight:700;color:#059669;text-transform:uppercase">${esc(getBrand().name)} · Completed Scanned Work Only</div>
                <h2 style="font-size:18px;color:#090E1A;margin:2px 0">${esc(child.name)} — Then vs. Now Growth Keepsake</h2>
              </div>
            </div>
            <div class="grid-2">
              <div><div class="kicker">${esc(child.thenNow.thenLabel)}</div>${renderChildWorksheetSvg(child, "then")}<p style="font-size:12px;color:#334155">${esc(child.thenNow.thenCaption)}</p></div>
              <div><div class="kicker">${esc(child.thenNow.nowLabel)}</div>${renderChildWorksheetSvg(child, "now")}<p style="font-size:12px;color:#0F172A">${esc(child.thenNow.nowCaption)}</p></div>
            </div>
          </div>
        </div>
      `;
    } else if (m.type === "enroll-student") {
      const d = state.enrollDraft || {};
      body = `
        <div class="modal enroll-modal" role="dialog" aria-modal="true" aria-label="Enroll a Student">
          <div class="panel-head">
            <div>
              <div class="kicker">${enrollDirector() ? "Director Enrollment" : "Little Roots Self-Enrollment"}</div>
              <div class="panel-title panel-title-serif">Enroll a New Student</div>
              <div class="panel-sub">${enrollDirector() ? "Adds the child directly to the classroom you choose" : "Creates a working Parent Portal login and queues your child for Admin classroom placement"}</div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
          </div>

          <form id="enroll-student-form" style="display:flex;flex-direction:column;gap:14px">
            <div class="enroll-grid">
              <div class="enroll-field">
                <label for="enroll-parent-name">Parent / Guardian Name *</label>
                <input id="enroll-parent-name" class="input" type="text" required value="${esc(d.parentName || '')}" placeholder="e.g. Jordan Hayes" />
              </div>

              <div class="enroll-field">
                <label for="enroll-phone">Phone (optional)</label>
                <input id="enroll-phone" class="input" type="tel" value="${esc(d.phone || '')}" placeholder="(615) 555-0194" />
              </div>

              <div class="enroll-field full">
                <label for="enroll-parent-email">Parent Email (Generic Login Account) *</label>
                <div class="enroll-email-row">
                  <input id="enroll-parent-email" class="input" type="email" required value="${esc(d.parentEmail || '')}" placeholder="e.g. jordan.hayes@littleroots.demo" />
                  <button type="button" class="btn btn-secondary" id="btn-gen-generic-email" style="min-height:44px">✨ Generate Generic Login</button>
                </div>
              </div>

              <div class="enroll-field">
                <label for="enroll-child-name">Child Full Name *</label>
                <input id="enroll-child-name" class="input" type="text" required value="${esc(d.childName || '')}" placeholder="e.g. Oliver Hayes" />
              </div>

              <div class="enroll-field">
                <label for="enroll-emergency">Emergency Contact (optional)</label>
                <input id="enroll-emergency" class="input" type="text" value="${esc(d.emergencyContact || '')}" placeholder="e.g. Sam Hayes (Spouse)" />
              </div>

              ${renderEnrollmentPlacement()}

              <div class="enroll-field full">
                <label for="enroll-allergy">Allergies / Wellness Notes (optional)</label>
                <input id="enroll-allergy" class="input" type="text" value="${esc(d.allergy || '')}" placeholder="None, or e.g. Peanut-free" />
              </div>

              <div class="enroll-field full">
                <label>Choose 3D Mini Cubby Avatar</label>
                <div class="avatar-picker-row" role="group" aria-label="Choose 3D Mini Avatar">
                  ${AVATAR_CHOICES.map((av) => `
                    <button type="button" class="avatar-pick-btn ${(d.avatar || AVATAR_CHOICES[0].src) === av.src ? 'active' : ''}" data-pick-avatar="${esc(av.src)}">
                      <img src="${esc(av.src)}" alt="${esc(av.label)} Mini" />
                      <span>${esc(av.label)}</span>
                    </button>
                  `).join("")}
                </div>
              </div>
            </div>

            ${d.error ? '<div style="font-size:12.5px;color:var(--danger);font-weight:700">' + esc(d.error) + '</div>' : ''}

            <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap;padding-top:6px;border-top:1px solid var(--border)">
              <button type="button" class="btn btn-secondary" data-close-modal style="min-height:44px">Cancel</button>
              <button type="submit" class="btn-sprout" id="btn-submit-enrollment">Submit Enrollment →</button>
            </div>
          </form>
        </div>
      `;
    } else if (m.type === "enroll-confirm") {
      const st = getStudent(m.studentId);
      const acct = m.account || {};
      body = `
        <div class="modal enroll-modal" role="dialog" aria-modal="true" aria-label="Enrollment Submitted">
          <div class="panel-head">
            <div>
              <div class="kicker">Enrollment Confirmed</div>
              <div class="panel-title panel-title-serif">Welcome to Little Roots!</div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
          </div>
          <div class="enroll-confirm-card">
            <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
              ${st ? miniAvatar(st.avatar, st.name, "sz-68") : ""}
              <div>
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
                  ${st && !isPendingStudent(st) ? '<span class="badge badge-ok">Placed in ' + esc(st.classroomId) + '</span>' : '<span class="badge badge-coral">Pending Admin Classroom Placement</span>'}
                  <span class="badge badge-aurora mono">${esc(st ? st.qrId : "")}</span>
                </div>
                <div style="font-size:18px;font-weight:700">${esc(st ? st.name : "Student")} <span style="font-size:13px;color:var(--text-muted);font-weight:500">· ${esc(st ? st.age : "")}</span></div>
                <div style="font-size:12px;color:var(--text-secondary)">${st && !isPendingStudent(st) ? "Classroom" : "Requested Classroom"}: <strong>${esc(st ? (st.classroomId || st.requestedClassroomId || st.recommendedRoomId) : "C3")}</strong>${st && st.placementReason ? '<div>Reason for placement: ' + esc(st.placementReason) + '</div>' : ''}</div>
              </div>
            </div>

            <div class="enroll-creds-box">
              <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-text)">Generic Parent Portal Login Created</div>
              <div class="enroll-creds-row"><span>Parent Email:</span><strong class="mono">${esc(acct.email || (st && st.parentEmail) || "")}</strong></div>
              <div class="enroll-creds-row"><span>Status:</span><strong>${st && !isPendingStudent(st) ? 'Enrolled in ' + esc(st.classroomId) : 'Pending Director Classroom Placement'}</strong></div>
            </div>

            <div class="enroll-confirm-actions">
              <button type="button" class="btn-sprout" data-confirm-signin-parent="${esc(acct.email || (st && st.parentEmail) || '')}">Sign In as New Parent →</button>
              <button type="button" class="btn btn-secondary" id="btn-confirm-go-admin">Go to Admin Portal →</button>
            </div>
          </div>
        </div>
      `;
    } else if (m.type === "confirm-reset-demo") {
      body = `
        <div class="modal" role="dialog" aria-modal="true" aria-label="Reset Demo Enrollments">
          <div class="panel-head">
            <div>
              <div class="kicker">Demo Prep Helper</div>
              <div class="panel-title">Reset Demo Enrollments?</div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
          </div>
          <p style="font-size:13px;color:var(--text-secondary);line-height:1.5;margin-bottom:16px">
            This clears all newly enrolled demo families, pending placements, and check-in overrides from this browser, restoring the clean 16-student Little Roots demo baseline.
          </p>
          <div style="display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap">
            <button type="button" class="btn btn-secondary" data-close-modal style="min-height:44px">Cancel</button>
            <button type="button" class="btn-coral" id="btn-confirm-reset-demo">Yes, Reset Demo</button>
          </div>
        </div>
      `;
    } else if (m.type === "emergency-broadcast") {
      const tplKey = m.templateKey || "weather";
      const tpl = EMERGENCY_TEMPLATES[tplKey] || EMERGENCY_TEMPLATES.weather;
      const alerts = state.emergencyAlerts || loadEmergencyAlerts();
      const activeEm = alerts.find((a) => a.active);
      const step = m.step || (m.mode === "status" && activeEm ? "tracker" : "compose");
      const titleVal = m.title != null ? m.title : tpl.title;
      const msgVal = m.message != null ? m.message : tpl.message;
      const famCount = new Set(enrolledStudents().map((s) => familyKeyForStudent(s))).size;

      body = `
        <div class="modal modal-wide" role="dialog" aria-modal="true" aria-label="Emergency Parent Broadcast">
          <div class="panel-head">
            <div>
              <div class="kicker">Director Emergency Communication · 1-Tap Broadcast</div>
              <div class="panel-title">${step === 'tracker' ? 'Parent Emergency Acknowledgement Tracker' : step === 'confirm' ? 'Confirm Emergency Broadcast' : 'Notify All Parents'}</div>
              <div class="panel-sub">${step === 'tracker' ? 'Live family-by-family read & acknowledgement status' : 'Choose a template, review message, and confirm before notifying ' + famCount + ' enrolled families'}</div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close" style="min-height:44px;min-width:44px">✕</button>
          </div>

          ${step === "compose" ? `
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px">
              ${Object.keys(EMERGENCY_TEMPLATES).map((k) => `
                <button type="button" class="btn ${tplKey === k ? 'btn-primary' : 'btn-secondary'} btn-sm" data-em-tpl="${k}" style="min-height:42px">${esc(EMERGENCY_TEMPLATES[k].label)}</button>
              `).join("")}
              ${activeEm ? '<button type="button" class="btn btn-ghost btn-sm" data-em-step="tracker" style="min-height:42px;margin-left:auto">View Active Tracker (' + activeEm.acknowledgements.filter((f) => f.acked).length + '/' + activeEm.acknowledgements.length + ')</button>' : ''}
            </div>

            <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px">
              <div>
                <label style="font-size:11.5px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px">Alert Subject</label>
                <input id="em-title-input" class="input" value="${esc(titleVal)}" style="width:100%;min-height:44px" />
              </div>
              <div>
                <label style="font-size:11.5px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px">Parent Message (Parent Portal Banner + SMS/Push Demo)</label>
                <textarea id="em-msg-input" class="input" rows="4" style="width:100%;padding:10px 12px;line-height:1.45">${esc(msgVal)}</textarea>
              </div>
            </div>

            <div style="display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap">
              <button type="button" class="btn btn-secondary" data-close-modal style="min-height:44px">Cancel</button>
              <button type="button" class="btn-coral" id="btn-em-review" style="min-height:44px">Review &amp; Confirm Broadcast →</button>
            </div>
          ` : step === "confirm" ? `
            <div class="overdue-banner" style="margin-bottom:16px">
              <div>
                <div style="font-weight:700;font-size:14px;color:#A8381E">⚠ Confirm Broadcast to All ${famCount} Families</div>
                <div style="font-size:12.5px;color:var(--text-secondary);margin-top:3px">This immediately displays a high-priority banner in every Parent Portal and begins tracking acknowledgements.</div>
              </div>
            </div>
            <div style="padding:14px 16px;border-radius:14px;background:var(--bg-subtle);border:1px solid var(--border);margin-bottom:16px">
              <div class="badge badge-coral" style="margin-bottom:6px">${esc(tpl.label)}</div>
              <div style="font-weight:700;font-size:15px;margin-bottom:4px">${esc(titleVal)}</div>
              <div style="font-size:13px;color:var(--text-secondary);line-height:1.5">${esc(msgVal)}</div>
            </div>
            <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
              <button type="button" class="btn btn-secondary" data-em-step="compose" style="min-height:44px">← Edit Message</button>
              <button type="button" class="btn-coral" id="btn-em-send-confirmed" style="min-height:46px;padding:10px 20px">Confirm &amp; Notify All Parents Now</button>
            </div>
          ` : activeEm ? `
            <div class="overdue-banner" style="margin-bottom:14px">
              <div>
                <div style="font-weight:700;font-size:14px">${esc(activeEm.title)}</div>
                <div style="font-size:12px;color:var(--text-secondary)">Sent ${esc(activeEm.sentAt)} by ${esc(activeEm.sentBy)} · <strong>${activeEm.acknowledgements.filter((f) => f.acked).length} of ${activeEm.acknowledgements.length} families acknowledged</strong></div>
              </div>
              <div style="display:flex;gap:8px">
                <button type="button" class="btn btn-secondary btn-xs" data-em-step="compose" style="min-height:38px">New Alert</button>
                <button type="button" class="btn-sprout" data-clear-emergency="${esc(activeEm.id)}" style="min-height:38px;padding:6px 12px;font-size:12px">Send All-Clear ✓</button>
              </div>
            </div>
            <div class="billing-table-wrap">
              <table class="billing-table">
                <thead><tr><th>Family</th><th>Children</th><th>Status</th><th>Timestamp</th></tr></thead>
                <tbody>
                  ${(activeEm.acknowledgements || []).map((f) => `
                    <tr>
                      <td><strong>${esc(f.familyName)}</strong></td>
                      <td style="color:var(--text-secondary)">${esc((f.childNames || []).join(", "))}</td>
                      <td><span class="badge ${f.acked ? 'badge-sprout' : 'badge-coral'}">${f.acked ? 'Acknowledged ✓' : 'Awaiting Confirmation'}</span></td>
                      <td class="mono" style="font-size:12px">${esc(f.ackedAt || '—')}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          ` : '<div style="font-size:13px;color:var(--text-muted)">No active alert.</div>'}
        </div>
      `;
    } else if (m.type === "emergency-roster") {
      const selRoom = m.roomId || state.emergencyRosterRoom || "C4";
      const rosterKids = enrolledStudents().filter((s) => selRoom === "ALL" || s.classroomId === selRoom);
      const roomObj = getClassroom(selRoom);
      body = `
        <div class="modal modal-wide" role="dialog" aria-modal="true" aria-label="Printable Emergency Contact Roster">
          <div class="panel-head no-print">
            <div>
              <div class="kicker">Offline Continuity Binder · US Letter 8.5×11"</div>
              <div class="panel-title">Printable Emergency Contact Roster</div>
              <div class="panel-sub">Print per classroom for evacuation go-bags when Wi-Fi or power is down</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
              <button type="button" class="btn-sprout" id="btn-trigger-print" style="min-height:42px">🖨 Print / Save PDF</button>
              <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close" style="min-height:42px;min-width:42px">✕</button>
            </div>
          </div>

          <div class="segmented no-print" style="margin-bottom:14px">
            ${state.classrooms.map((c) => '<button type="button" class="seg-btn ' + (selRoom === c.id ? 'active' : '') + '" data-roster-room="' + c.id + '">' + c.id + '</button>').join("")}
            <button type="button" class="seg-btn ${selRoom === 'ALL' ? 'active' : ''}" data-roster-room="ALL">All Rooms</button>
          </div>

          <div class="emergency-roster-sheet">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #252624;padding-bottom:10px;flex-wrap:wrap;gap:8px">
              <div>
                <div style="font-size:11px;font-weight:800;color:#EE7356;text-transform:uppercase;letter-spacing:0.08em">OFFLINE EMERGENCY CONTACT ROSTER · KEEP IN EVACUATION GO-BAG</div>
                <h2 style="font-size:19px;margin:2px 0;color:#252624">${esc(getBrand().name)} — ${selRoom === 'ALL' ? 'All 5 Classrooms' : (selRoom + ' · ' + esc(roomObj ? roomObj.name : ''))}</h2>
                <div style="font-size:12px;color:#5A5D57">White House, TN · Director: Teri Huff, RN · Emergency: 911 · Poison Control: 1-800-222-1222</div>
              </div>
              <div style="text-align:right;font-size:11.5px;color:#5A5D57">
                <div><strong>Printed:</strong> ${esc(formatStamp(new Date()))}</div>
                <div><strong>Students Listed:</strong> ${rosterKids.length}</div>
              </div>
            </div>

            <table class="inspector-table">
              <thead>
                <tr>
                  <th>Child &amp; Room</th>
                  <th>Primary Guardian &amp; Phone</th>
                  <th>Allergies / Medical</th>
                  <th>Authorized Pickups &amp; Custody</th>
                </tr>
              </thead>
              <tbody>
                ${rosterKids.map((s) => {
                  const comp = ensureChildCompliance(s);
                  const pks = comp.authorizedPickups || [];
                  const primary = pks[0] || { name: s.parentName || "Parent on File", phone: "(615) 555-0142" };
                  return `
                    <tr>
                      <td>
                        <strong>${esc(s.name)}</strong><br/>
                        <span style="font-size:11px;color:#5A5D57">${s.classroomId} · ${esc(s.age || '')}</span>
                      </td>
                      <td>
                        <strong>${esc(primary.name)}</strong><br/>
                        <span class="mono" style="font-size:11px">${esc(primary.phone)}</span>
                      </td>
                      <td style="${s.allergy && s.allergy !== 'None' ? 'color:#A8381E;font-weight:700' : 'color:#5A5D57'}">${esc(s.allergy || 'None')}</td>
                      <td style="font-size:11px">
                        ${pks.map((p) => esc(p.name) + ' (' + esc(p.relation) + (p.oneDayOnly ? ' · TODAY ONLY' : '') + ')').join("; ")}
                        ${comp.custodyAlert && comp.custodyAlert.active ? '<div style="color:#DC2626;font-weight:700;margin-top:3px">⚠ CUSTODY ALERT: ' + esc(comp.custodyAlert.note) + '</div>' : ''}
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (m.type === "subsidy-report") {
      const subKids = enrolledStudents().filter((s) => getSubsidyForStudent(s.id).funded);
      const grandHrs = subKids.reduce((sum, s) => sum + (getSubsidyForStudent(s.id).logs || []).reduce((a, l) => a + (Number(l.hours) || 0), 0), 0);
      body = `
        <div class="modal modal-wide" role="dialog" aria-modal="true" aria-label="Monthly Subsidy Attendance Billing Report">
          <div class="panel-head no-print">
            <div>
              <div class="kicker">TN Child Care Certificate · Monthly Attendance Export</div>
              <div class="panel-title">Monthly Subsidy Attendance Billing Report</div>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-secondary btn-sm" id="btn-download-subsidy-csv" style="min-height:42px">⬇ CSV</button>
              <button type="button" class="btn-sprout" id="btn-trigger-print" style="min-height:42px">🖨 Print / Save PDF</button>
              <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close" style="min-height:42px;min-width:42px">✕</button>
            </div>
          </div>
          <div class="inspector-report-sheet">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #252624;padding-bottom:10px;flex-wrap:wrap;gap:8px">
              <div>
                <div style="font-size:11px;font-weight:800;color:#79BC3A;text-transform:uppercase;letter-spacing:0.08em">TN CHILD CARE CERTIFICATE · ATTENDANCE BILLING SUMMARY</div>
                <h2 style="font-size:19px;margin:2px 0;color:#252624">${esc(getBrand().name)} — December 2026</h2>
                <div style="font-size:12px;color:#5A5D57">Exact daily check-in/out hours logged for state certificate billing</div>
              </div>
              <div style="text-align:right;font-size:12px;color:#5A5D57">
                <div><strong>Certificate Children:</strong> ${subKids.length}</div>
                <div><strong>Total Hours Logged:</strong> ${grandHrs.toFixed(1)} hrs</div>
              </div>
            </div>
            <table class="inspector-table">
              <thead><tr><th>Student</th><th>Room</th><th>Certificate ID</th><th>Days Logged</th><th>Exact Hours</th><th>Daily Log Summary</th></tr></thead>
              <tbody>
                ${subKids.map((s) => {
                  const sub = getSubsidyForStudent(s.id);
                  const hrs = (sub.logs || []).reduce((a, l) => a + (Number(l.hours) || 0), 0);
                  return `
                    <tr>
                      <td><strong>${esc(s.name)}</strong></td>
                      <td>${s.classroomId}</td>
                      <td class="mono">${esc(sub.certificateId)}</td>
                      <td class="mono">${(sub.logs || []).length}</td>
                      <td class="mono"><strong>${hrs.toFixed(1)} h</strong></td>
                      <td style="font-size:11px;color:#5A5D57">${(sub.logs || []).map((l) => esc(l.date) + ' (' + esc(l.checkIn) + '–' + esc(l.checkOut) + ', ' + l.hours + 'h)').join(" · ")}</td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (m.type === "edit-license") {
      const lic = state.centerLicense || loadCenterLicense();
      body = `
        <div class="modal" role="dialog" aria-modal="true" aria-label="Update Center License Renewal">
          <div class="panel-head">
            <div>
              <div class="kicker">TN DHS Licensing</div>
              <div class="panel-title">Update Center License Renewal</div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
          </div>
          <form id="form-update-license" style="display:flex;flex-direction:column;gap:10px">
            <div>
              <label style="font-size:11.5px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px">License Number</label>
              <input id="lic-num" class="input" value="${esc(lic.licenseNumber)}" style="width:100%;min-height:42px" required />
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
              <div>
                <label style="font-size:11.5px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px">Expiration Date</label>
                <input id="lic-exp" type="date" class="input" value="${esc(lic.expirationDate)}" style="width:100%;min-height:42px" required />
              </div>
              <div>
                <label style="font-size:11.5px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px">Licensed Capacity</label>
                <input id="lic-cap" type="number" class="input" value="${lic.capacity}" style="width:100%;min-height:42px" required />
              </div>
            </div>
            <div>
              <label style="font-size:11.5px;font-weight:700;color:var(--text-muted);display:block;margin-bottom:4px">Renewal Status</label>
              <select id="lic-status" class="select" style="width:100%;min-height:42px">
                <option value="Active · In Good Standing" ${lic.renewalStatus==='Active · In Good Standing'?'selected':''}>Active · In Good Standing</option>
                <option value="Renewal Packet In Progress" ${lic.renewalStatus==='Renewal Packet In Progress'?'selected':''}>Renewal Packet In Progress</option>
                <option value="Submitted to TN DHS" ${lic.renewalStatus==='Submitted to TN DHS'?'selected':''}>Submitted to TN DHS</option>
                <option value="Renewed &amp; Verified" ${lic.renewalStatus==='Renewed & Verified'?'selected':''}>Renewed &amp; Verified</option>
              </select>
            </div>
            <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px">
              <button type="button" class="btn btn-secondary" data-close-modal style="min-height:42px">Cancel</button>
              <button type="submit" class="btn-sprout" style="min-height:42px">Save License Details</button>
            </div>
          </form>
        </div>
      `;
    } else if (m.type === "b2b") {
      body = `
        <div class="modal modal-wide" role="dialog" aria-modal="true" aria-label="For Childcare Directors">
          <div class="panel-head">
            <div>
              <div class="kicker">White-Label Childcare OS</div>
              <div class="panel-title">Bring Visible Learning Intelligence to Your Academy</div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
          </div>
          <div class="grid-3" style="margin-bottom:16px">
            <div class="roster-card"><strong>Your Brand Front &amp; Center</strong><span style="font-size:12px;color:var(--text-muted)">Custom domain, logo, and palette in under 48 hours.</span></div>
            <div class="roster-card"><strong>Zero Teacher Typing</strong><span style="font-size:12px;color:var(--text-muted)">Reclaim 4+ hrs/week per teacher via 2:30 PM QR batch scanning.</span></div>
            <div class="roster-card"><strong>Retention &amp; Tour Lift</strong><span style="font-size:12px;color:var(--text-muted)">Parents stay when they can literally see weekly growth radars.</span></div>
          </div>
          ${state.b2bSubmitted
            ? '<div class="badge badge-ok" style="padding:10px 14px;font-size:12.5px">✓ Walkthrough request received! Our team will reach out within 1 business day.</div>'
            : '<form id="b2b-form" style="display:flex;gap:8px;flex-wrap:wrap"><input id="b2b-email" class="input" style="flex:1;min-width:200px" type="email" required placeholder="Director email address"/><button type="submit" class="btn btn-primary">Schedule Private Walkthrough</button></form>'}
        </div>
      `;
    }

    root.innerHTML = '<div class="modal-backdrop" data-close-modal><div onclick="event.stopPropagation()">' + body + '</div></div>';
  }

  // ==========================================================================
  // RENDER & EVENT BINDING (INCLUDING INTERACTIVE CHART TOOLTIPS)
  // ==========================================================================

  function currentViewKey() {
    if (!state.signedIn) return "signin";
    return state.role + ":" + (state.role === "admin" ? state.adminTab + ":" + (state.adminRoomView || "") : state.role === "teacher" ? state.teacherTab : state.parentTab);
  }


  // ==========================================================================
  // FROST12 — private pickup keypad, custody, release log and activity feed
  // ==========================================================================
  let hydratePending = false;
  let safetySequence = 0;
  let demoPinFails = {};
  let demoPinLocks = {};

  function beginLiveSafetySession() {
    state.weeklySchedule = loadWeeklySchedule();
    livePickupRows = [];
    livePickupRowsLoaded = false;
    clearCubbySession();
    livePinByChild = {};
    state.releaseLogs = [];
    state.activityPulse = [];
    state.pinLockouts = [];
    state.recentlySignedRn = [];
    if (!state.compliance) state.compliance = loadComplianceStore();
    Object.keys(state.compliance.byChild || {}).forEach((id) => {
      const c = state.compliance.byChild[id];
      c.kioskPin = "";
      c.custodyAlert = { active: false, note: "" };
    });
    saveComplianceStore();
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const value = localStorage.getItem(key) || "";
        if (value.includes("PIN Verified (")) {
          localStorage.setItem(key, value.replace(/PIN Verified (\d{4})/g, "PIN Verified"));
        }
      }
    } catch (_) {}
  }

  function endLiveSafetySession() {
    livePickupRows = [];
    livePickupRowsLoaded = false;
    clearCubbySession();
    safetySequence++;
    hydratePending = false;
    livePinByChild = {};
    state.recentlySignedRn = [];
    state.pinLockouts = [];
    state.releaseLogs = [];
    state.activityPulse = [];
    state.compliance = defaultComplianceState();
    state.modal = null;
  }

  function applyLiveSafetyCustody(rows) {
    if (!state.compliance) state.compliance = loadComplianceStore();
    (state.students || []).forEach((st) => {
      const comp = ensureChildCompliance(st);
      const ca = state.role === "parent" ? null : (rows || []).find((x) => x.child_id === st.id);
      comp.custodyAlert = ca ? { active: !!ca.active, note: ca.note || "" } : { active: false, note: "" };
    });
  }

  async function refreshLiveSafety(rerender) {
    if (!liveOpsActive() || !state.signedIn) return;
    const seq = ++safetySequence;
    const uid = state.currentUser && state.currentUser.id;
    const S = window.LR_STORE;
    const safe = (pr) => pr.then((v) => v, (err) => { console.warn("Safety records refresh failed:", err && err.message ? err.message : err); return null; });
    const [custody, releases, activity, lockouts] = await Promise.all([
      state.role === "parent" ? Promise.resolve([]) : safe(S.loadCustodyAlerts()),
      safe(S.loadReleaseLogs()),
      safe(S.loadActivityFeed()),
      state.role === "admin" ? safe(S.loadPinLockouts()) : Promise.resolve([])
    ]);
    if (!liveOpsActive() || !state.signedIn || (state.currentUser && state.currentUser.id) !== uid || seq !== safetySequence) return;

    if (custody) {
      const before = new Map((state.students || []).map((st) => {
        const c = state.compliance && state.compliance.byChild[st.id];
        return [st.id, !!(c && c.custodyAlert && c.custodyAlert.active)];
      }));
      applyLiveSafetyCustody(custody);
      if (rerender && state.role === "teacher") {
        (state.students || []).forEach((st) => {
          const c = ensureChildCompliance(st);
          if (c.custodyAlert.active && !before.get(st.id)) toast("Custody alert activated for " + st.name);
        });
      }
    }
    if (releases) {
      state.releaseLogs = releases.map((r) => ({
        id: r.id,
        childId: r.child_id,
        time: chicagoStamp(r.created_at),
        child: r.child_name + (r.classroom_id ? " (" + r.classroom_id + ")" : ""),
        childName: r.child_name,
        room: r.classroom_id,
        pickedUpBy: r.picked_up_by,
        releasedBy: r.released_by_name,
        status: r.status
      }));
    }
    if (activity) {
      state.activityPulse = activity.map((a) => ({
        id: a.id,
        childId: a.child_id,
        time: chicagoStamp(a.created_at),
        room: a.classroom_id || "",
        text: a.message,
        actor: a.actor_name,
        kind: a.kind
      }));
    }
    if (lockouts) {
      state.pinLockouts = lockouts;
      if (state.role === "admin" && rerender === false) announceNewLockouts();
      else if (state.role === "admin") announceNewLockouts();
    }
    if (rerender) {
      saveComplianceStore();
      if (modalHasFocus() && state.modal && state.modal.type !== "pickup-verify") return;
      render();
    }
  }

  let announcedLockouts = new Set();
  function announceNewLockouts() {
    (state.pinLockouts || []).forEach((l) => {
      if (announcedLockouts.has(l.id)) return;
      announcedLockouts.add(l.id);
      if (!l.acknowledged_at && new Date(l.locked_until).getTime() > Date.now()) {
        const st = getStudent(l.child_id);
        toast("Security alert: pickup check-out locked for " + (st ? st.name : "a child"));
      }
    });
  }

  function renderDirectorLockouts() {
    if (!state.liveBackend || state.role !== "admin") return "";
    const list = (state.pinLockouts || []).filter((l) => !l.acknowledged_at || new Date(l.locked_until).getTime() > Date.now() && !l.unlocked_at);
    if (!list.length) return "";
    return list.map((l) => {
      const st = getStudent(l.child_id);
      const active = !l.unlocked_at && new Date(l.locked_until).getTime() > Date.now();
      return `
        <section class="safety-notice director-lockout" id="lockout-${esc(l.id)}" role="alert">
          <div class="safety-notice-copy">
            <strong>Pickup PIN lockout · ${esc(st ? st.name : "Child")}</strong>
            <span>5 incorrect attempts · ${esc(l.triggered_by_name)} · ${esc(chicagoStamp(l.created_at))}.
              ${active ? "Locked until " + esc(formatShortTime(l.locked_until)) + ". Do not release the child until the adult's identity is confirmed." : "The lockout has ended."}</span>
          </div>
          <div class="safety-actions">
            ${active ? `<button type="button" class="btn btn-secondary btn-sm" data-resolve-lockout="${esc(l.id)}" data-unlock="1">Unlock Check-Out</button>` : ""}
            ${!l.acknowledged_at ? `<button type="button" class="btn btn-ghost btn-sm" data-resolve-lockout="${esc(l.id)}" data-unlock="0">Acknowledge</button>` : ""}
          </div>
        </section>`;
    }).join("");
  }

  // Acknowledged active lockouts remain visible until they expire so the director can still unlock.
  function renderStaffCustodyNotices() {
    if (state.role !== "teacher") return "";
    const list = (state.students || []).filter((st) => {
      const c = state.compliance && state.compliance.byChild[st.id];
      return c && c.custodyAlert && c.custodyAlert.active;
    });
    return list.map((st) => `
      <section class="safety-notice teacher-custody" role="alert" data-custody-child="${esc(st.id)}">
        <div class="safety-notice-copy">
          <strong>Custody alert · ${esc(st.name)}</strong>
          <span>${esc(ensureChildCompliance(st).custodyAlert.note)}</span>
        </div>
      </section>`).join("");
  }

  async function setCustodyAlert(st, active, note) {
    if (state.role !== "admin") return;
    const comp = ensureChildCompliance(st);
    const finalNote = note || (comp.custodyAlert && comp.custodyAlert.note) ||
      "Custody Restriction on File: Only listed parents may pick up. Verify photo ID and call Director if an unlisted adult arrives.";
    try {
      if (liveOpsActive()) {
        if (!st.dbId) throw new Error("This child is not saved in the live database.");
        await window.LR_STORE.saveCustodyAlert({ childId: st.dbId, active, note: finalNote });
      }
      const current = ensureChildCompliance(getStudent(st.id) || st);
      current.custodyAlert = { active, note: finalNote };
      saveComplianceStore();
      if (state.modal && state.modal.type === "custody-edit") state.modal = null;
      toast(active ? "Custody Alert activated for " + st.name : "Custody Alert cleared for " + st.name);
      render();
    } catch (err) {
      toast("Could not save custody alert: " + (err.message || err));
      render();
    }
  }

  async function toggleCustodyAlert(id, button) {
    const st = getStudent(id);
    if (!st || button.disabled) return;
    const comp = ensureChildCompliance(st);
    const active = !!(comp.custodyAlert && comp.custodyAlert.active);
    if (!active && button.hasAttribute("data-custody-compose")) {
      state.modal = { type: "custody-edit", childId: st.id };
      render();
      return;
    }
    button.disabled = true;
    await setCustodyAlert(st, !active, active ? comp.custodyAlert.note : "");
  }

  function renderDirectorCustody() {
    if (state.role !== "admin") return "";
    const kids = (state.students || []).filter((st) => !isPendingStudent(st));
    return `
      <section class="safety-flow" id="director-custody">
        <div class="safety-flow-head">
          <div>
            <div class="kicker">Staff &amp; Director Only</div>
            <h2>Custody Alerts</h2>
            <p>Active alerts appear immediately for the child's classroom teacher. Families never see these details.</p>
          </div>
        </div>
        <div class="safety-list">
          ${kids.length ? kids.map((st) => {
            const c = ensureChildCompliance(st).custodyAlert || {};
            return `<div class="safety-row">
              <span class="safety-dot ${c.active ? 'coral' : ''}" aria-hidden="true"></span>
              <div class="safety-row-copy">
                <strong>${esc(st.name)} <span class="safety-meta">${esc(st.classroomId || "")}</span></strong>
                <span>${c.active ? esc(c.note) : "No active custody alert"}</span>
              </div>
              <button type="button" class="btn ${c.active ? 'btn-secondary' : 'btn-ghost'} btn-sm" data-toggle-custody="${esc(st.id)}" data-custody-compose style="min-height:44px">
                ${c.active ? "Clear Custody Alert" : "Add Custody Alert"}
              </button>
            </div>`;
          }).join("") : '<p class="safety-empty">No children enrolled yet.</p>'}
        </div>
      </section>`;
  }

  function renderSafetyHistory(child) {
    const parent = state.role === "parent";
    const matches = (entry) => {
      if (!child) {
        if (state.role === "teacher" && entry.room && entry.room !== state.teacherRoomId) return false;
        return true;
      }
      if (entry.childId) return entry.childId === child.id || entry.childId === child.dbId;
      return String(entry.child || "").indexOf(child.name) === 0;
    };
    const releases = (state.releaseLogs || []).filter(matches);
    const activities = (state.activityPulse || []).filter((a) => {
      if (!child) return matches(a);
      if (a.childId) return a.childId === child.id || a.childId === child.dbId;
      return !parent && a.room === child.classroomId;
    });
    return `
      <div class="safety-history">
        <section class="safety-flow" id="release-log">
          <div class="safety-flow-head"><div>
            <div class="kicker">${state.liveBackend ? "Saved pickups" : "Demo Tour"}</div>
            <h2>${parent ? "Pickup History" : "Release Log"}</h2>
          </div></div>
          <div class="safety-list">
            ${releases.length ? releases.slice(0, 8).map((r) => `
              <div class="safety-row">
                <span class="safety-dot" aria-hidden="true"></span>
                <div class="safety-row-copy">
                  <strong>${esc(parent ? (r.childName || (child && child.name) || r.child) : r.child)}</strong>
                  <span>Released to ${esc(r.pickedUpBy)} · by ${esc(r.releasedBy)}</span>
                  <span class="safety-meta">${esc(r.time)} · ${esc(r.status)}</span>
                </div>
              </div>`).join("") : '<p class="safety-empty">Verified pickups will appear here.</p>'}
          </div>
        </section>
        <section class="safety-flow" id="activity-feed">
          <div class="safety-flow-head"><div>
            <div class="kicker">${state.liveBackend ? "Updated live" : "Demo Tour"}</div>
            <h2>${parent ? "Recent Activity" : "Activity Feed"}</h2>
          </div></div>
          <div class="safety-list">
            ${activities.length ? activities.slice(0, 8).map((a) => `
              <div class="safety-row">
                <span class="safety-dot ${a.kind === 'custody' || a.kind === 'pin_lockout' ? 'coral' : ''}" aria-hidden="true"></span>
                <div class="safety-row-copy">
                  <strong class="safety-activity-text">${esc(a.text)}</strong>
                  <span class="safety-meta">${esc(a.time)}${a.actor ? " · " + esc(a.actor) : (a.room ? " · " + esc(a.room) : "")}</span>
                </div>
              </div>`).join("") : '<p class="safety-empty">Check-ins and daily updates will appear here.</p>'}
          </div>
        </section>
      </div>`;
  }

  function isCheckoutLocked(m) {
    if (!m) return false;
    const st = getStudent(m.childId);
    if (!state.liveBackend && st && demoPinLocks[st.id] > Date.now()) return true;
    return !!(m.lockedUntil && m.lockedUntil > Date.now());
  }

  function updateKeypadDisplay(m) {
    const root = document.getElementById("checkout-modal");
    if (!root || !m) return;
    const n = String(m.pinInput || "").length;
    const dots = root.querySelector("#pin-dots");
    if (dots) {
      dots.querySelectorAll(".pin-dot").forEach((d, i) => {
        const filled = i < n;
        d.classList.toggle("filled", filled);
        d.style.setProperty("background", filled ? "#252624" : "transparent", "important");
        d.style.setProperty("border-color", filled ? "#252624" : "#777970", "important");
      });
      dots.setAttribute("aria-label", n + " of 4 digits entered");
    }
    const locked = isCheckoutLocked(m);
    root.querySelectorAll("[data-pin-key]").forEach((b) => { b.disabled = !!(locked || m.busy); });
    const confirm = root.querySelector("#btn-confirm-verified-checkout");
    if (confirm) {
      confirm.disabled = !!(locked || m.busy || n !== 4);
      confirm.textContent = m.busy ? "Verifying…" : "Confirm Check-Out ✓";
    }
  }

  function submitCheckout(m) {
    if (!m || m.type !== "pickup-verify" || m.busy || isCheckoutLocked(m)) return;
    if (liveOpsActive()) completeVerifiedCheckOutLive(m);
    else completeVerifiedCheckOut(m);
  }

  function pressPinKey(k) {
    const m = state.modal;
    if (!m || m.type !== "pickup-verify" || m.busy || isCheckoutLocked(m)) return;
    let v = String(m.pinInput || "");
    if (k === "clear") v = "";
    else if (k === "back") v = v.slice(0, -1);
    else if (/^[0-9]$/.test(k) && v.length < 4) v += k;
    m.pinInput = v;
    if (m.error) {
      m.error = "";
      const err = document.querySelector("#checkout-modal .pin-error");
      if (err) err.remove();
    }
    updateKeypadDisplay(m);
  }

  window.addEventListener("keydown", (e) => {
    const m = state.modal;
    if (!m || m.type !== "pickup-verify" || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[0-9]$/.test(e.key)) { e.preventDefault(); pressPinKey(e.key); }
    else if (e.key === "Backspace") { e.preventDefault(); pressPinKey("back"); }
    else if (e.key === "Delete") { e.preventDefault(); pressPinKey("clear"); }
    else if (e.key === "Enter" && String(m.pinInput || "").length === 4) {
      e.preventDefault();
      submitCheckout(m);
    }
  });

  // frost18 — demo chooser opens above the unchanged sign-in screen
  let demoChooserCleanup = null;

  function closeDemoChooser(restoreFocus) {
    state.showDemoTour = false;
    if (demoChooserCleanup) {
      const cleanup = demoChooserCleanup;
      demoChooserCleanup = null;
      cleanup();
    }
    const trigger = document.getElementById("btn-toggle-demo-tour");
    if (trigger) {
      trigger.setAttribute("aria-expanded", "false");
      trigger.removeAttribute("aria-controls");
      if (restoreFocus) trigger.focus({ preventScroll: true });
    }
  }

  function openDemoChooser() {
    if (state.signedIn || document.getElementById("demo-chooser-overlay")) return;
    const emailEl = document.getElementById("login-email");
    const passEl = document.getElementById("login-pass");
    if (emailEl) state.loginEmail = emailEl.value;
    if (passEl) state.loginPass = passEl.value;
    state.showDemoTour = true;

    const choices = [
      { key: "director", title: "Director", name: "Teri Huff", desc: "See all classrooms and manage your school.", img: "mini-fox.jpg", email: "director@littleroots.demo" },
      { key: "teacher", title: "Teacher", name: "Ms. Claire Vance", desc: "Open Pre-K worksheets and scan student work.", img: "mini-sprout.jpg", email: "ms.claire@littleroots.demo" },
      { key: "parent", title: "Parent", name: "Sarah Chen", desc: "Follow Maya and Noah's days and keepsakes.", img: "mini-bear.jpg", email: "sarah.chen@family.demo" }
    ];
    const overlay = document.createElement("div");
    overlay.id = "demo-chooser-overlay";
    overlay.className = "demo-chooser-overlay";
    overlay.innerHTML = '<div class="demo-chooser" id="signin-demo-roles" role="dialog" aria-modal="true" aria-labelledby="demo-chooser-title" aria-describedby="demo-chooser-desc">' +
      '<div class="demo-chooser-head">' +
        '<span class="demo-chooser-kicker"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21v-9"/><path d="M12 12C12 7 8.5 4 4 4c0 5 3 8 8 8Z"/><path d="M14 15c0-4.5 3.5-7.5 8-7.5 0 4.5-3 7.5-8 7.5Z"/></svg>Interactive demo</span>' +
        '<h2 id="demo-chooser-title">Who would you like to be today?</h2>' +
        '<p id="demo-chooser-desc">Pick a view and step right in. No login needed.</p>' +
      '</div><div class="demo-chooser-options">' +
      choices.map((c) => '<button type="button" class="demo-choice demo-choice-' + c.key + '" data-demo-choice="' + c.email + '">' +
        '<span class="demo-choice-avatar"><img src="./assets/avatars/' + c.img + '" alt=""></span>' +
        '<span class="demo-choice-copy">' +
          '<span class="demo-choice-title">' + c.title + '</span>' +
          '<span class="demo-choice-name">' + c.name + '</span>' +
          '<span class="demo-choice-desc">' + c.desc + '</span>' +
        '</span>' +
        '<span class="demo-choice-foot" aria-hidden="true"><span class="demo-choice-action">Explore as ' + c.title + '</span><span class="demo-choice-arrow"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span>' +
      '</button>').join("") +
      '</div><div class="demo-chooser-footer">' +
        '<button type="button" class="demo-chooser-back" id="btn-demo-back"><span aria-hidden="true">←</span> Back to sign in</button>' +
        '<button type="button" class="demo-chooser-alt" data-demo-choice="david.brooks@family.demo">Another parent: David Brooks (Leo · C3)</button>' +
      '</div></div>';
    document.body.appendChild(overlay);

    const background = ["app", "drawer-root", "modal-root", "tour-root"]
      .map((id) => document.getElementById(id)).filter(Boolean)
      .map((el) => ({ el, inert: el.inert }));
    background.forEach(({ el }) => { el.inert = true; });

    const dialog = overlay.querySelector(".demo-chooser");
    const trigger = document.getElementById("btn-toggle-demo-tour");
    if (trigger) {
      trigger.setAttribute("aria-expanded", "true");
      trigger.setAttribute("aria-controls", "signin-demo-roles");
    }

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay || e.target.closest("#btn-demo-back")) {
        closeDemoChooser(true);
        return;
      }
      const choice = e.target.closest("[data-demo-choice]");
      if (choice) {
        const email = choice.getAttribute("data-demo-choice");
        closeDemoChooser(false);
        signInAs(email);
        if (!state.signedIn) {
          const back = document.getElementById("btn-toggle-demo-tour");
          if (back) back.focus({ preventScroll: true });
        }
      }
    });

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeDemoChooser(true);
      } else if (e.key === "Tab") {
        const items = Array.from(dialog.querySelectorAll("button:not([disabled])"));
        const first = items[0], last = items[items.length - 1];
        if (!dialog.contains(document.activeElement)) {
          e.preventDefault();
          first.focus({ preventScroll: true });
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus({ preventScroll: true });
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus({ preventScroll: true });
        }
      }
    };
    const blockScroll = (e) => {
      if (dialog.scrollHeight <= dialog.clientHeight + 1 || !dialog.contains(e.target)) {
        if (e.cancelable) e.preventDefault();
      }
    };
    document.addEventListener("keydown", onKey, true);
    overlay.addEventListener("wheel", blockScroll, { passive: false });
    overlay.addEventListener("touchmove", blockScroll, { passive: false });
    demoChooserCleanup = () => {
      document.removeEventListener("keydown", onKey, true);
      background.forEach(({ el, inert }) => { el.inert = inert; });
      overlay.remove();
    };
    const first = dialog.querySelector(".demo-choice");
    if (first) first.focus({ preventScroll: true });
  }

  function render() {
    if (state.signedIn && state.showDemoTour) closeDemoChooser(false);
    applyThemeAndBrand();
    const app = document.getElementById("app");
    const scanFocus = document.activeElement && ["cubby-qr-input", "master-qr-input"].includes(document.activeElement.id)
      ? { id: document.activeElement.id, start: document.activeElement.selectionStart, end: document.activeElement.selectionEnd } : null;
    if (!state.signedIn) {
      app.innerHTML = renderSignIn();
    } else {
      const bodyHtml = state.role === "admin" ? renderAdmin() : state.role === "teacher" ? renderTeacher() : renderParent();
      app.innerHTML = `
        <div class="app-shell">
          ${renderSidebar()}
          <div class="shell-main">
            ${renderTopbar()}
            <main class="workspace">${renderDirectorLockouts() + renderStaffCustodyNotices() + bodyHtml}</main>
          </div>
        </div>
      `;
    }
    renderSpotlightDrawer();
    renderRosterDrawer();
    renderModal();
    scrubStaffPinDom();
    if (scanFocus) {
      const restored = document.getElementById(scanFocus.id);
      if (restored) {
        restored.focus({ preventScroll: true });
        try { restored.setSelectionRange(scanFocus.start, scanFocus.end); } catch (_) {}
      }
    }

    const vk = currentViewKey();
    if (vk !== state.lastViewKey) {
      state.lastViewKey = vk;
      window.scrollTo(0, 0);
    }
    bindEvents();
    bindCareLogEvents();
    hydrateWorksheetImages();
    cpAfterRender();
    if (state.showDemoTour && !state.signedIn) {
      const demoDialog = document.getElementById("signin-demo-roles");
      if (demoDialog && !demoDialog.contains(document.activeElement)) {
        const firstDemoChoice = demoDialog.querySelector(".demo-choice");
        if (firstDemoChoice) firstDemoChoice.focus({ preventScroll: true });
      }
    }
  }

  function bindChartTooltips() {
    document.querySelectorAll("[data-chart-stage]").forEach((stage) => {
      const tip = stage.querySelector("[data-chart-tip]");
      if (!tip) return;
      stage.querySelectorAll("[data-tip]").forEach((pt) => {
        const showTip = (e) => {
          tip.textContent = pt.getAttribute("data-tip");
          const rect = stage.getBoundingClientRect();
          const ptRect = pt.getBoundingClientRect();
          const left = Math.min(rect.width - 170, Math.max(8, (ptRect.left - rect.left) - 65));
          const top = Math.max(4, (ptRect.top - rect.top) - 42);
          tip.style.left = left + "px";
          tip.style.top = top + "px";
          tip.classList.add("show");
        };
        const hideTip = () => tip.classList.remove("show");
        pt.addEventListener("mouseenter", showTip);
        pt.addEventListener("focus", showTip);
        pt.addEventListener("mouseleave", hideTip);
        pt.addEventListener("blur", hideTip);
      });
    });
  }

  function bindEvents() {
    bindChartTooltips();
    bindPhotoEvents();

    document.querySelectorAll("[data-theme-set]").forEach((b) => {
      b.onclick = () => { state.theme = b.getAttribute("data-theme-set"); render(); };
    });

    document.querySelectorAll("[data-brand]").forEach((b) => {
      b.onclick = () => {
        state.brandMode = b.getAttribute("data-brand");
        if (state.brandMode === "custom") state.showBrandEditor = true;
        render();
      };
    });
    const exitBrandPreview = document.getElementById("btn-exit-brand-preview");
    if (exitBrandPreview) {
      exitBrandPreview.onclick = () => {
        state.brandMode = savedBrandMode();
        if (state.brandSaved) {
          state.customBrandName = state.savedCustomBrandName;
          state.customBrandAccent = state.savedCustomBrandAccent;
        }
        render();
      };
    }
    const saveBrandBtn = document.getElementById("btn-save-brand");
    if (saveBrandBtn) {
      saveBrandBtn.onclick = () => {
        state.savedBrandMode = state.brandMode;
        state.savedCustomBrandName = state.customBrandName;
        state.savedCustomBrandAccent = state.customBrandAccent;
        state.brandSaved = state.brandMode !== "littleroots";
        savePrefs();
        toast(state.brandSaved ? "Academy brand saved" : "Little Roots is the academy brand");
        render();
      };
    }

    const toggleBrandRibbon = document.getElementById("btn-toggle-brand-ribbon");
    if (toggleBrandRibbon) toggleBrandRibbon.onclick = () => { state.showBrandEditor = !state.showBrandEditor; render(); };

    const closeBrandBar = document.getElementById("btn-close-brand-bar");
    if (closeBrandBar) closeBrandBar.onclick = () => { state.showBrandEditor = false; render(); };

    const brandInput = document.getElementById("custom-brand-input");
    if (brandInput) {
      brandInput.oninput = (e) => {
        state.brandMode = "custom";
        state.customBrandName = e.target.value;
        applyThemeAndBrand();
        document.querySelectorAll(".brand-name").forEach((el) => { el.textContent = getBrand().name; });
        document.querySelectorAll(".brand-mark").forEach((el) => { el.textContent = getBrand().initials; });
      };
    }

    document.querySelectorAll("[data-swatch]").forEach((sw) => {
      sw.onclick = () => { state.brandMode = "custom"; state.customBrandAccent = sw.getAttribute("data-swatch"); render(); };
    });

    // Sign-In
    document.querySelectorAll("[data-demo-login]").forEach((b) => {
      b.onclick = () => signInAs(b.getAttribute("data-demo-login"));
    });
    const toggleDemoBtn = document.getElementById("btn-toggle-demo-tour");
    if (toggleDemoBtn) {
      toggleDemoBtn.onclick = () => openDemoChooser();
    }
    const form = document.getElementById("signin-form");
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        state.loginEmail = document.getElementById("login-email").value.trim();
        state.loginPass = document.getElementById("login-pass").value;
        signInLive(state.loginEmail, state.loginPass);
      };
    }
    document.querySelectorAll("[data-set-photo-consent]").forEach((btn) => {
      btn.onclick = async () => {
        const val = btn.getAttribute("data-set-photo-consent");
        const cid = btn.getAttribute("data-consent-child");
        const st = getStudent(cid);
        if (!st) return;
        st.photoConsent = val;
        if (state.liveBackend && window.LR_STORE) {
          try {
            await window.LR_STORE.updatePhotoConsent(cid, val);
            toast("Photo consent updated to: " + val.replace("_", " "));
          } catch (err) {
            toast("Could not update consent: " + (err.message || err));
          }
        } else {
          toast("Photo consent updated (Demo)");
        }
        render();
      };
    });

    // Navigation & Mobile Drawer
    const mobBtn = document.getElementById("btn-mobile-nav");
    if (mobBtn) mobBtn.onclick = () => { state.mobileNavOpen = !state.mobileNavOpen; render(); };
    document.querySelectorAll("[data-close-nav]").forEach((el) => { el.onclick = () => { state.mobileNavOpen = false; render(); }; });

    document.querySelectorAll("[data-nav-tab]").forEach((b) => {
      b.onclick = () => {
        const t = b.getAttribute("data-nav-tab");
        if (state.role === "admin") { state.adminTab = t; state.adminRoomView = null; }
        else if (state.role === "teacher") { state.teacherTab = t; if (t === "photos") state.photoScrollPending = true; }
        else { state.parentTab = t; state.historyShowAll = false; }
        state.mobileNavOpen = false;
        render();
      };
    });

    document.querySelectorAll("[data-quick-room]").forEach((b) => {
      b.onclick = () => {
        const rm = b.getAttribute("data-quick-room");
        if (state.role === "teacher") { state.teacherRoomId = rm; if (state.teacherTab === "floater") state.teacherTab = "classroom"; }
        else {
          if (!state.adminRoomView) state.adminRoomReturnTab = state.adminTab;
          state.adminRoomView = rm;
        }
        state.mobileNavOpen = false;
        state.spotlightChildId = null;
        render();
      };
    });

    document.querySelectorAll("[data-role]").forEach((b) => {
      b.onclick = () => { state.role = b.getAttribute("data-role"); state.adminRoomView = null; state.mobileNavOpen = false; render(); };
    });

    const signOutBtn = document.getElementById("btn-sign-out") || document.getElementById("btn-sign-out-side");
    const signOutSide = document.getElementById("btn-sign-out-side");
    const doSignOut = async () => {
      const wasLive = state.liveBackend;
      if (state.liveBackend && window.LR_STORE) {
        try { await window.LR_STORE.signOut(); } catch (_) {}
      }
      state.liveBackend = false;
      if (wasLive) endLiveSafetySession();
      liveOpsHydrated = false;
      stopLiveOpsPolling();
      state.signedIn = false;
      state.currentUser = null;
      state.spotlightChildId = null;
      state.mobileNavOpen = false;
      state.adminRoomView = null;
      state.students = D.students.map((s) => ({ ...s, careTimeline: [...(s.careTimeline || [])] }));
      recomputeClassroomCounts();
      render();
    };
    if (signOutBtn) signOutBtn.onclick = doSignOut;
    if (signOutSide && signOutSide !== signOutBtn) signOutSide.onclick = doSignOut;

    // Global Search
    const searchInput = document.getElementById("global-search-input");
    if (searchInput) {
      searchInput.oninput = (e) => {
        state.globalSearch = e.target.value;
        render();
        const fresh = document.getElementById("global-search-input");
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      };
    }

    // frost19 roster redesign bindings
    document.querySelectorAll("[data-roster-open]").forEach((b) => {
      b.onclick = (e) => {
        if (b.__lrLongPressed) { b.__lrLongPressed = false; return; }
        const alertEl = e.target.closest && e.target.closest("[data-roster-alert]");
        if (alertEl) {
          const aid = alertEl.getAttribute("data-roster-alert");
          state.rosterAlertPopId = state.rosterAlertPopId === aid ? null : aid;
          render();
          return;
        }
        state.rosterDrawerId = b.getAttribute("data-roster-open");
        state.rosterAlertPopId = null;
        render();
      };
      let timer = null;
      const start = () => {
        timer = setTimeout(() => {
          timer = null;
          b.__lrLongPressed = true;
          const row = b.closest("[data-roster-row]");
          const id = row && row.getAttribute("data-roster-row");
          if (!id) return;
          state.rosterSelectMode = true;
          const cur = state.careSelectedIds || [];
          if (!cur.includes(id)) state.careSelectedIds = cur.concat([id]);
          render();
        }, 550);
      };
      const cancel = () => { if (timer) { clearTimeout(timer); timer = null; } };
      b.addEventListener("touchstart", start, { passive: true });
      b.addEventListener("touchend", cancel);
      b.addEventListener("touchmove", cancel);
      b.addEventListener("mousedown", start);
      b.addEventListener("mouseup", cancel);
      b.addEventListener("mouseleave", cancel);
    });
    document.querySelectorAll("[data-roster-alert]").forEach((el) => {
      el.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const aid = el.getAttribute("data-roster-alert");
          state.rosterAlertPopId = state.rosterAlertPopId === aid ? null : aid;
          render();
        }
      };
    });
    document.querySelectorAll("[data-roster-close]").forEach((el) => {
      el.onclick = () => { state.rosterDrawerId = null; render(); };
    });
    document.querySelectorAll("[data-roster-select-mode]").forEach((b) => {
      b.onclick = () => {
        state.rosterSelectMode = !state.rosterSelectMode;
        if (!state.rosterSelectMode) state.careSelectedIds = [];
        render();
      };
    });
    document.querySelectorAll("[data-roster-clear]").forEach((b) => {
      b.onclick = () => { state.careSelectedIds = []; render(); };
    });
    // Spotlight Drawer
    document.querySelectorAll("[data-open-spotlight]").forEach((el) => {
      el.onclick = () => { state.spotlightChildId = el.getAttribute("data-open-spotlight"); state.globalSearch = ""; state.historyFilter = "ALL"; state.historyShowAll = false; state.drawerNoteDraft = ""; render(); };
    });
    document.querySelectorAll("[data-close-drawer]").forEach((el) => {
      el.onclick = () => { state.spotlightChildId = null; render(); };
    });
    const drawerForm = document.getElementById("drawer-obs-form");
    if (drawerForm) {
      drawerForm.onsubmit = (e) => {
        e.preventDefault();
        const inp = document.getElementById("drawer-obs-input");
        const txt = inp ? inp.value.trim() : "";
        const catSel = document.getElementById("drawer-obs-cat");
        const cat = catSel ? catSel.value : state.drawerNoteCategory;
        if (!txt) { toast("Type a quick note before logging"); if (inp) inp.focus(); return; }
        const st = getStudent(state.spotlightChildId);
        if (st) {
          const entry = logComment(st.id, cat, txt);
          state.drawerNoteDraft = "";
          state.drawerNoteCategory = "Win / Joy";
          state.historyFilter = "ALL";
          state.drawerScrollToHistory = true;
          toast(cat + " logged for " + st.name.split(" ")[0] + " · " + entry.timestamp, () => { removeComment(st.id, entry.id); render(); });
          render();
        }
      };
    }

    // Back to Director Command
    document.querySelectorAll("[data-back-director]").forEach((b) => {
      b.onclick = () => { state.adminRoomView = null; state.adminTab = state.adminRoomReturnTab || "command"; render(); };
    });

    // Comment & Win History
    document.querySelectorAll("[data-open-history]").forEach((b) => {
      b.onclick = () => {
        state.spotlightChildId = b.getAttribute("data-open-history");
        state.historyFilter = "ALL"; state.historyShowAll = true; state.drawerNoteDraft = "";
        state.drawerScrollToHistory = true;
        render();
      };
    });
    document.querySelectorAll("[data-hist-filter]").forEach((b) => {
      b.onclick = () => { state.historyFilter = b.getAttribute("data-hist-filter"); render(); };
    });
    document.querySelectorAll("[data-hist-toggle]").forEach((b) => {
      b.onclick = () => { state.historyShowAll = !state.historyShowAll; render(); };
    });
    const obsInput = document.getElementById("drawer-obs-input");
    if (obsInput) obsInput.oninput = (e) => { state.drawerNoteDraft = e.target.value; };
    const obsCat = document.getElementById("drawer-obs-cat");
    if (obsCat) obsCat.onchange = (e) => { state.drawerNoteCategory = e.target.value; };
    const pmInput = document.getElementById("parent-msg-input");
    if (pmInput) pmInput.oninput = (e) => { state.parentMsgDraft = e.target.value; };
    if (state.drawerScrollToHistory) {
      state.drawerScrollToHistory = false;
      const hs = document.getElementById("comment-history");
      if (hs) hs.scrollIntoView({ block: "start", behavior: "auto" });
    }

    // Admin Controls
    document.querySelectorAll("[data-kpi-room]").forEach((b) => { b.onclick = () => { state.kpiRoomFilter = b.getAttribute("data-kpi-room"); render(); }; });
    const sortSel = document.getElementById("kpi-sort-select");
    if (sortSel) sortSel.onchange = (e) => { state.kpiSortBy = e.target.value; render(); };
    document.querySelectorAll("[data-print-mode]").forEach((b) => { b.onclick = () => { state.printColorMode = b.getAttribute("data-print-mode"); render(); }; });
    const pSlider = document.getElementById("print-students-slider");
    if (pSlider) pSlider.oninput = (e) => { state.printStudentsCount = parseInt(e.target.value, 10); render(); };
    const rSlider = document.getElementById("roi-slider");
    if (rSlider) rSlider.oninput = (e) => { state.roiStudentsCount = parseInt(e.target.value, 10); render(); };
    document.querySelectorAll("[data-export-mode]").forEach((b) => { b.onclick = () => { state.exportPreviewMode = b.getAttribute("data-export-mode"); render(); }; });
    const licBtn = document.getElementById("btn-export-licensing");
    if (licBtn) licBtn.onclick = () => { state.modal = { type: "licensing-audit", view: "summary" }; render(); };
    const topAuditBtn = document.getElementById("btn-topbar-audit");
    if (topAuditBtn) topAuditBtn.onclick = () => { state.modal = { type: "licensing-audit", view: "summary" }; render(); };
    document.querySelectorAll("[data-open-licensing-audit]").forEach((b) => {
      b.onclick = () => { state.modal = { type: "licensing-audit", view: "summary" }; render(); };
    });
    const dlTnCsv = document.getElementById("btn-download-tn-csv");
    if (dlTnCsv) dlTnCsv.onclick = () => { downloadFile("little-roots-tn-dhs-audit-packet.csv", buildTnAuditCsv(), "text/csv;charset=utf-8"); toast("Downloaded TN DHS Audit CSV"); };
    const dlBatchCsv = document.getElementById("btn-download-batch-csv");
    if (dlBatchCsv) dlBatchCsv.onclick = () => { downloadFile("little-roots-9am-print-batch.csv", buildPrintBatchCsv(), "text/csv;charset=utf-8"); toast("Downloaded 9AM Print Batch CSV"); };
    const dlOutCsv = document.getElementById("btn-download-outcomes-csv");
    if (dlOutCsv) dlOutCsv.onclick = () => { downloadFile("little-roots-outcomes-zero-pii.csv", buildOutcomesCsv(), "text/csv;charset=utf-8"); toast("Downloaded Zero-PII Outcomes CSV"); };
    const dlOutJson = document.getElementById("btn-download-outcomes-json");
    if (dlOutJson) dlOutJson.onclick = () => { downloadFile("little-roots-outcomes-zero-pii.json", JSON.stringify(state.researchEvents, null, 2), "application/json;charset=utf-8"); toast("Downloaded Zero-PII Outcomes JSON"); };

    // Teacher Controls
    const offBtn = document.getElementById("btn-toggle-offline");
    if (offBtn) {
      offBtn.onclick = () => {
        state.offlineMode = !state.offlineMode;
        if (!state.offlineMode && state.offlineQueue.length) {
          const cnt = state.offlineQueue.length;
          state.offlineQueue = [];
          toast("Synced " + cnt + " offline care logs cleanly");
        } else {
          toast(state.offlineMode ? "Offline Mode active — logging locally" : "Back online");
        }
        render();
      };
    }
    const ritBtn = document.getElementById("btn-log-ritual");
    if (ritBtn) {
      ritBtn.onclick = () => {
        const stamp = formatStamp(new Date()).split("·").pop().trim();
        state.ritualLoggedByRoom[state.teacherRoomId] = stamp;
        savePrefs();
        toast("30-second Sensory Ritual logged for " + state.teacherRoomId + " · " + stamp);
        render();
      };
    }

    document.querySelectorAll("[data-care]").forEach((b) => {
      b.onclick = () => {
        const [sid, kind] = b.getAttribute("data-care").split("|");
        const st = getStudent(sid);
        if (!st) return;
        if (kind === "Nap" || kind === "Meal" || kind === "Potty") {
          openCareSheet(kind, [sid]);
          return;
        }
        const prev = st.lastCare;
        const catMap = { Joy: "Win / Joy", Meal: "Care", Nap: "Care", Potty: "Care" };
        const fn = st.name.split(" ")[0];
        const textMap = {
          Joy: fn + " had a joyful win moment celebrated by the teacher.",
          Meal: "Meal logged for " + fn + ".",
          Nap: "Nap / rest logged for " + fn + ".",
          Potty: "Potty / diapering logged for " + fn + "."
        };
        const entry = logComment(sid, catMap[kind] || "Care", textMap[kind] || (kind + " logged."));
        if (state.offlineMode) state.offlineQueue.push({ sid, kind, entryId: entry.id });
        toast(kind + " logged for " + fn + " · " + entry.timestamp, () => {
          removeComment(sid, entry.id);
          st.lastCare = prev;
          state.offlineQueue = state.offlineQueue.filter((q) => q.entryId !== entry.id);
          render();
        });
        render();
      };
    });

    document.querySelectorAll("[data-floater-room]").forEach((b) => { b.onclick = () => { state.floaterRoomFilter = b.getAttribute("data-floater-room"); render(); }; });

    const runScanBtn = document.getElementById("btn-run-batch-scan");
    if (runScanBtn) runScanBtn.onclick = () => { state.batchScanStage = "ready"; const ready = visibleScanEntries().filter((sc) => !state.verifiedScanIds.includes(sc.id) && (getStudent(sc.childId) || state.students.some((s) => s.legacyCode === sc.childId))).length; toast("2:30 PM Batch Tray scanned — " + ready + " sheets ready for 1-tap verification"); render(); };
    bindCubbyScanner();

    document.querySelectorAll("[data-verify-scan]").forEach((b) => {
      b.onclick = () => {
        const id = b.getAttribute("data-verify-scan");
        const cubbyScan = D.pendingBatchScans.find((sc) => sc.id === id && sc.cubby);
        if (cubbyScan) { verifyCubbyScan(cubbyScan); return; }
        if (!state.verifiedScanIds.includes(id)) {
          state.verifiedScanIds.push(id);
          state.researchObsCount += 1;
          toast("Verified & synced to Parent Portfolio (+1 Research Observation)", () => {
            state.verifiedScanIds = state.verifiedScanIds.filter((x) => x !== id);
            state.researchObsCount -= 1;
            render();
          });
          render();
        }
      };
    });

    // Parent Controls
    document.querySelectorAll("[data-parent-child]").forEach((b) => { b.onclick = () => { hideParentPin(); state.parentChildId = b.getAttribute("data-parent-child"); state.historyShowAll = false; state.mobileNavOpen = false; render(); }; });
    document.querySelectorAll("[data-trend-range]").forEach((b) => { b.onclick = () => { state.trendRange = b.getAttribute("data-trend-range"); render(); }; });
    document.querySelectorAll("[data-trend-domain]").forEach((b) => { b.onclick = () => { state.trendDomain = b.getAttribute("data-trend-domain"); render(); }; });
    document.querySelectorAll("[data-mark-home-done]").forEach((b) => {
      b.onclick = () => {
        const cid = b.getAttribute("data-mark-home-done");
        if (state.homeDoneByChild[cid]) {
          delete state.homeDoneByChild[cid];
          savePrefs();
          toast("Tonight at Home unchecked");
        } else {
          const stamp = formatStamp(new Date()).split("·").pop().trim();
          state.homeDoneByChild[cid] = stamp;
          savePrefs();
          toast("Tonight at Home marked complete · " + stamp);
        }
        render();
      };
    });
    document.querySelectorAll("[data-consent]").forEach((b) => {
      b.onclick = () => {
        const k = b.getAttribute("data-consent");
        state.parentConsent[k] = !state.parentConsent[k];
        toast("Privacy preference updated");
        render();
      };
    });
    const pmForm = document.getElementById("parent-msg-form");
    if (pmForm) {
      pmForm.onsubmit = (e) => {
        e.preventDefault();
        const inp = document.getElementById("parent-msg-input");
        const txt = inp ? inp.value.trim() : "";
        if (!txt) { toast("Write a quick note before sending"); if (inp) inp.focus(); return; }
        const child = getStudent(state.parentChildId);
        sendTwoWayMessage(child.id, { senderRole: "parent", text: txt, kind: "note" });
        state.parentMsgDraft = "";
        toast("Message sent to classroom teacher (read receipt enabled)");
        render();
      };
    }

    // Curriculum & Worksheets Hub filters & modals (Teacher + Admin only)

    const comboBtn = document.getElementById("ws-week-combo-btn");
    const comboPop = document.getElementById("ws-week-combo-pop");
    const comboSearch = document.getElementById("ws-week-search");
    const comboList = document.getElementById("ws-week-list");
    function comboOptions() {
      if (!comboList) return [];
      return Array.from(comboList.querySelectorAll(".ws-combo-option")).filter((el) => !el.hidden);
    }
    function setComboOpen(open) {
      if (!comboPop || !comboBtn) return;
      comboPop.hidden = !open;
      comboBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open && comboSearch) {
        comboSearch.value = "";
        comboList.querySelectorAll(".ws-combo-option").forEach((el) => { el.hidden = false; });
        const selected = comboList.querySelector(".ws-combo-option.is-selected") || comboOptions()[0];
        comboOptions().forEach((el) => el.classList.remove("is-active"));
        if (selected) selected.classList.add("is-active");
        setTimeout(() => comboSearch.focus(), 0);
      }
    }
    function moveCombo(delta) {
      const opts = comboOptions();
      if (!opts.length) return;
      let idx = opts.findIndex((el) => el.classList.contains("is-active"));
      if (idx < 0) idx = 0;
      else idx = (idx + delta + opts.length) % opts.length;
      opts.forEach((el) => el.classList.remove("is-active"));
      opts[idx].classList.add("is-active");
      opts[idx].scrollIntoView({ block: "nearest" });
    }
    function chooseCombo(el) {
      if (!el) return;
      const val = el.getAttribute("data-ws-week");
      state.wsWeek = val === "roadmap" ? "roadmap" : Number(val);
      render();
    }
    if (comboBtn && comboPop) {
      comboBtn.onclick = (e) => {
        e.stopPropagation();
        setComboOpen(comboPop.hidden);
      };
      comboBtn.onkeydown = (e) => {
        if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setComboOpen(true);
        }
      };
    }
    if (comboSearch) {
      comboSearch.oninput = () => {
        const q = comboSearch.value.trim().toLowerCase();
        comboList.querySelectorAll(".ws-combo-option").forEach((el) => {
          const hay = (el.getAttribute("data-ws-search") || el.textContent || "").toLowerCase();
          el.hidden = q ? !hay.includes(q) : false;
        });
        const opts = comboOptions();
        opts.forEach((el) => el.classList.remove("is-active"));
        if (opts[0]) opts[0].classList.add("is-active");
      };
      comboSearch.onkeydown = (e) => {
        if (e.key === "ArrowDown") { e.preventDefault(); moveCombo(1); }
        else if (e.key === "ArrowUp") { e.preventDefault(); moveCombo(-1); }
        else if (e.key === "Enter") {
          e.preventDefault();
          const active = comboOptions().find((el) => el.classList.contains("is-active")) || comboOptions()[0];
          chooseCombo(active);
        } else if (e.key === "Escape") {
          e.preventDefault();
          setComboOpen(false);
          comboBtn.focus();
        }
      };
    }
    if (comboList) {
      comboList.querySelectorAll(".ws-combo-option").forEach((el) => {
        el.onclick = () => chooseCombo(el);
      });
    }
    if (!window.__lrWeekComboOutside) {
      window.__lrWeekComboOutside = true;
      document.addEventListener("click", (e) => {
        const pop = document.getElementById("ws-week-combo-pop");
        const combo = document.getElementById("ws-week-combo");
        const btn = document.getElementById("ws-week-combo-btn");
        if (!pop || pop.hidden) return;
        if (combo && !combo.contains(e.target)) {
          pop.hidden = true;
          if (btn) btn.setAttribute("aria-expanded", "false");
        }
      });
    }
    document.querySelectorAll("[data-ws-week-step]").forEach((b) => {
      b.onclick = () => {
        const curData = D.curriculum || {};
        const weeks = (curData.liveWeeks || []).slice().sort((a, c) => a - c);
        if (!weeks.length) return;
        const step = Number(b.getAttribute("data-ws-week-step"));
        let idx = weeks.indexOf(state.wsWeek === "roadmap" ? weeks[weeks.length - 1] : Number(state.wsWeek));
        if (idx < 0) idx = 0;
        idx = Math.max(0, Math.min(weeks.length - 1, idx + step));
        state.wsWeek = weeks[idx];
        render();
      };
    });


    document.querySelectorAll("[data-ws-week]").forEach((b) => {
      b.onclick = () => {
        const val = b.getAttribute("data-ws-week");
        state.wsWeek = val === "roadmap" ? "roadmap" : Number(val);
        render();
      };
    });
    document.querySelectorAll("[data-ws-room]").forEach((b) => {
      b.onclick = () => { state.wsRoom = b.getAttribute("data-ws-room"); render(); };
    });
    document.querySelectorAll("[data-ws-day]").forEach((b) => {
      b.onclick = () => {
        const val = b.getAttribute("data-ws-day");
        state.wsDay = val === "ALL" ? "ALL" : Number(val);
        render();
      };
    });
    document.querySelectorAll("[data-ws-subject]").forEach((b) => {
      b.onclick = () => { state.wsSubject = b.getAttribute("data-ws-subject"); render(); };
    });
    document.querySelectorAll("[data-ws-preview]").forEach((b) => {
      b.onclick = () => {
        const [w, r, d, s] = b.getAttribute("data-ws-preview").split("|");
        state.modal = { type: "ws-preview", week: Number(w), room: r, day: Number(d), subject: s };
        render();
      };
    });
    document.querySelectorAll("[data-ws-compare]").forEach((b) => {
      b.onclick = () => {
        const [w, d, s] = b.getAttribute("data-ws-compare").split("|");
        state.modal = { type: "ws-compare", week: Number(w), day: Number(d), subject: s };
        render();
      };
    });
    const dlSvgBtn = document.getElementById("btn-ws-download-svg");
    if (dlSvgBtn) {
      dlSvgBtn.onclick = async () => {
        const name = dlSvgBtn.getAttribute("data-svg-name") || "worksheet.svg";
        if (worksheetDemoMode()) {
          toast("Demo tour shows watermarked samples only. Sign in as staff to download master sheets.");
          return;
        }
        const path = dlSvgBtn.getAttribute("data-svg-path");
        try {
          if (!window.LR_STORE || typeof window.LR_STORE.downloadMasterSvg !== "function") throw new Error("store unavailable");
          const blob = await window.LR_STORE.downloadMasterSvg(path);
          const svgText = await blob.text();
          if (!svgText.includes("<svg")) throw new Error("not a worksheet");
          downloadFile(name, svgText, "image/svg+xml;charset=utf-8");
          toast("Downloaded " + name);
        } catch (err) {
          toast("Could not download SVG (" + (err && err.message ? err.message : "network") + ")");
        }
      };
    }

    // Modals
    document.querySelectorAll("[data-open-modal]").forEach((b) => { b.onclick = () => { state.modal = { type: b.getAttribute("data-open-modal") }; render(); }; });
    document.querySelectorAll("[data-open-release], [data-open-pickup-verify]").forEach((b) => { b.onclick = () => openPickupVerifyModal(b.getAttribute("data-open-release") || b.getAttribute("data-open-pickup-verify")); });
    document.querySelectorAll("[data-close-modal]").forEach((b) => { b.onclick = () => { state.modal = null; render(); }; });
    document.querySelectorAll("[data-confirm-release]").forEach((b) => {
      b.onclick = () => {
        const [sid] = b.getAttribute("data-confirm-release").split("|");
        openPickupVerifyModal(sid);
      };
    });
    const trigPrint = document.getElementById("btn-trigger-print");
    if (trigPrint) {
      trigPrint.onclick = () => {
        if (trigPrint.getAttribute("data-ws-print") === "1" && worksheetDemoMode()) {
          toast("Demo tour shows watermarked samples only. Sign in as staff to print master sheets.");
          return;
        }
        window.print();
      };
    }
    document.querySelectorAll("[data-ws-retry]").forEach((b) => {
      b.onclick = (e) => {
        e.stopPropagation();
        const frame = b.closest(".ws-sheet-frame");
        const img = frame && frame.querySelector("img[data-ws-sheet]");
        if (!img) return;
        const path = img.getAttribute("data-ws-sheet");
        wsSignedCache.delete(path);
        frame.classList.add("is-loading");
        frame.classList.remove("is-error", "is-ready");
        hydrateWorksheetImages();
      };
    });
    const b2bForm = document.getElementById("b2b-form");
    if (b2bForm) {
      b2bForm.onsubmit = (e) => { e.preventDefault(); state.b2bSubmitted = true; toast("Walkthrough request saved"); render(); };
    }

    // Parent Self-Enrollment, Admin Placement, Live Check-In & Demo Reset
    document.querySelectorAll("[data-open-enroll]").forEach((b) => {
      b.onclick = () => openEnrollModal(b.getAttribute("data-open-enroll"));
    });

    const genEmailBtn = document.getElementById("btn-gen-generic-email");
    if (genEmailBtn) {
      genEmailBtn.onclick = () => {
        const pn = document.getElementById("enroll-parent-name");
        const pe = document.getElementById("enroll-parent-email");
        const nameVal = pn ? pn.value : state.enrollDraft.parentName;
        const email = generateGenericEmail(nameVal);
        state.enrollDraft.parentName = nameVal;
        state.enrollDraft.parentEmail = email;
        if (pe) pe.value = email;
      };
    }

    const syncDraftField = (id, key) => {
      const el = document.getElementById(id);
      if (el) el.oninput = (e) => { state.enrollDraft[key] = e.target.value; };
    };
    syncDraftField("enroll-parent-name", "parentName");
    syncDraftField("enroll-parent-email", "parentEmail");
    syncDraftField("enroll-phone", "phone");
    syncDraftField("enroll-emergency", "emergencyContact");
    syncDraftField("enroll-child-name", "childName");
    syncDraftField("enroll-allergy", "allergy");

    const ageSel = document.getElementById("enroll-child-age");
    if (ageSel) {
      ageSel.onchange = (e) => {
        state.enrollDraft.ageVal = e.target.value;
        if (!state.enrollDraft.classroomManual) state.enrollDraft.classroomId = recommendedRoomForAge(e.target.value);
        state.enrollDraft.capacityConfirm = null;
        updateEnrollmentPicker();
      };
      syncDraftField("enroll-placement-reason", "placementReason");
      bindEnrollmentPicker();
    }

    document.querySelectorAll("[data-pick-avatar]").forEach((b) => {
      b.onclick = () => {
        state.enrollDraft.avatar = b.getAttribute("data-pick-avatar");
        document.querySelectorAll("[data-pick-avatar]").forEach((x) => x.classList.toggle("active", x === b));
      };
    });

    const enrollForm = document.getElementById("enroll-student-form");
    if (enrollForm) {
      enrollForm.onsubmit = async (e) => {
        e.preventDefault();
        const d = state.enrollDraft;
        if (d.submitting) return;
        const getVal = (id) => { const el = document.getElementById(id); return el ? el.value : ""; };
        d.ageVal = getVal("enroll-child-age") || d.ageVal || "3";
        const choice = enrollmentChoice();
        const payload = {
          parentName: getVal("enroll-parent-name"),
          parentEmail: getVal("enroll-parent-email"),
          phone: getVal("enroll-phone"),
          emergencyContact: getVal("enroll-emergency"),
          childName: getVal("enroll-child-name"),
          ageVal: d.ageVal,
          allergy: getVal("enroll-allergy"),
          avatar: d.avatar,
          classroomId: choice.chosen,
          placementReason: choice.override ? getVal("enroll-placement-reason").trim() : ""
        };
        const accepted = d.capacityAccepted === choice.chosen;
        d.capacityAccepted = null;
        const askCapacity = () => {
          const info = enrollRoomInfo(choice.chosen);
          if (!info.full || accepted) return false;
          d.capacityConfirm = choice.chosen;
          d.roomPickerOpen = false;
          updateEnrollmentPicker("enroll-capacity-yes");
          const confirm = document.getElementById("enroll-capacity-confirm");
          if (confirm) confirm.scrollIntoView({ block: "nearest" });
          return true;
        };
        const director = enrollDirector();
        const room = enrollRoomInfo(choice.chosen);
        if (state.liveBackend && window.LR_STORE) {
          const button = document.getElementById("btn-submit-enrollment");
          d.submitting = true;
          if (button) { button.disabled = true; button.textContent = "Saving…"; }
          let liveRes = null;
          try {
            if (director) {
              await refreshEnrollmentCapacity();
              if (!d.liveCapacity) throw new Error("Could not check classroom availability. Please try again.");
            }
            if (askCapacity()) return;
            liveRes = await window.LR_STORE.submitEnrollment({
              parentName: payload.parentName,
              parentEmail: payload.parentEmail,
              parentPhone: payload.phone,
              emergencyContact: payload.emergencyContact,
              childName: payload.childName,
              ageLabel: payload.ageVal + " yrs",
              requestedClassroomId: payload.classroomId,
              notes: payload.placementReason ? "Reason for placement: " + payload.placementReason : "",
              allergies: payload.allergy || "None known",
              photoConsent: "family_only"
            });
            let message = "Live enrollment submitted for " + liveRes.child.full_name + " · Requested " + choice.chosen + " (Pending Admin Placement)";
            if (director) {
              try {
                await window.LR_STORE.placeEnrollment(liveRes.enrollment.id, choice.chosen);
                message = liveRes.child.full_name + " enrolled in " + choice.chosen + " · " + room.short;
                state.adminTab = "enrollments";
                state.adminRoomView = choice.chosen;
                state.role = "admin";
              } catch (placeErr) {
                message = liveRes.child.full_name + " was saved as pending in " + choice.chosen + ". Please approve the placement: " + (placeErr.message || placeErr);
              }
            }
            state.modal = null;
            toast(message);
            await hydrateFromSupabase();
            render();
            return;
          } catch (err) {
            if (liveRes) {
              console.error("Enrollment saved; refresh failed:", err);
              toast("Enrollment saved. Refresh the portal to see the latest roster.");
              state.modal = null;
              render();
              return;
            }
            d.error = (err && err.message) ? err.message : "Live enrollment failed.";
            render();
            return;
          } finally {
            d.submitting = false;
            const current = document.getElementById("btn-submit-enrollment");
            if (current) { current.disabled = false; current.textContent = "Submit Enrollment →"; }
          }
        }
        if (askCapacity()) return;
        const res = submitEnrollment(payload);
        if (res.error) {
          d.error = res.error;
          render();
          return;
        }
        if (director) {
          approveEnrollment(res.student.id, choice.chosen);
          if (res.student.placementReason) {
            res.student.careTimeline[0].note += " Reason for placement: " + res.student.placementReason;
            saveEnrollmentStore();
          }
        }
        state.modal = { type: "enroll-confirm", studentId: res.student.id, account: res.account };
        if (!director) toast("Enrollment submitted for " + res.student.name);
        render();
      };
    }

    document.querySelectorAll("[data-confirm-signin-parent]").forEach((b) => {
      b.onclick = () => {
        const em = b.getAttribute("data-confirm-signin-parent");
        state.modal = null;
        signInAs(em);
      };
    });

    const goAdminBtn = document.getElementById("btn-confirm-go-admin");
    if (goAdminBtn) {
      goAdminBtn.onclick = () => {
        state.modal = null;
        state.adminTab = "command";
        state.adminRoomView = null;
        signInAs("director@littleroots.demo");
      };
    }

    document.querySelectorAll("[data-approve-enroll]").forEach((b) => {
      b.onclick = async () => {
        const sid = b.getAttribute("data-approve-enroll");
        const sel = document.querySelector('[data-place-room="' + sid + '"]');
        const roomId = sel ? sel.value : "C4";
        if (state.liveBackend && window.LR_STORE) {
          const st = getStudent(sid);
          if (st && st.enrollmentId) {
            try {
              await window.LR_STORE.placeEnrollment(st.enrollmentId, roomId);
              toast(st.name + " placed in " + roomId + " (live)");
              await hydrateFromSupabase();
              return;
            } catch (err) {
              toast("Placement failed: " + (err.message || err));
              return;
            }
          }
        }
        approveEnrollment(sid, roomId);
        render();
      };
    });

    document.querySelectorAll("[data-check-in]").forEach((b) => {
      b.onclick = async () => {
        const sid = b.getAttribute("data-check-in");
        if (state.liveBackend && window.LR_STORE) {
          const st = getStudent(sid);
          if (st) {
            try {
              await window.LR_STORE.checkInChild(st.id, st.classroomId || state.teacherRoomId, "Checked in via Teacher Cockpit");
              toast(st.name + " checked in live");
              await hydrateFromSupabase();
              return;
            } catch (err) {
              toast("Check-in failed: " + (err.message || err));
              return;
            }
          }
        }
        checkInStudent(sid);
        render();
      };
    });

    document.querySelectorAll("[data-check-out]").forEach((b) => {
      b.onclick = () => {
        openPickupVerifyModal(b.getAttribute("data-check-out"));
      };
    });

    document.querySelectorAll("[data-undo-checkin]").forEach((b) => {
      b.onclick = () => {
        undoCheckInStudent(b.getAttribute("data-undo-checkin"));
        render();
      };
    });

    const confirmResetBtn = document.getElementById("btn-confirm-reset-demo");
    if (confirmResetBtn) {
      confirmResetBtn.onclick = () => resetDemoEnrollments();
    }

    // === FROST8 COMPLIANCE, RN LOGS, PICKUP PIN & BILLING BINDINGS ===
    document.querySelectorAll("[data-open-rn-modal]").forEach((b) => {
      b.onclick = () => {
        const roomId = b.getAttribute("data-open-rn-modal");
        const firstInRoom = roomId ? enrolledStudents().find((s) => s.classroomId === roomId) : null;
        openRnModal(firstInRoom ? firstInRoom.id : null, "booboo");
      };
    });

    document.querySelectorAll("[data-sign-rn]").forEach((b) => {
      b.onclick = () => {
        const rid = b.getAttribute("data-sign-rn");
        if (liveOpsActive() && window.LR_STORE.isUuid(rid)) signRnReportLive(rid);
        else signRnReport(rid);
      };
    });

    document.querySelectorAll("[data-select-pickup]").forEach((b) => {
      b.onclick = () => {
        if (state.modal && state.modal.type === "pickup-verify" && !state.modal.busy) {
          const st = getStudent(state.modal.childId);
          const chosen = b.getAttribute("data-select-pickup");
          if (st && checkoutPickupsFor(st).some((p) => p.id === chosen)) {
            state.modal.selectedPickupId = chosen;
            state.modal.userSelectedPickup = true;
            state.modal.error = "";
          }
          render();
        }
      };
    });
    document.querySelectorAll("[data-pin-key]").forEach((b) => {
      b.onclick = () => pressPinKey(b.getAttribute("data-pin-key"));
    });
    const lateChk = document.getElementById("chk-simulate-late");
    if (lateChk) {
      lateChk.onchange = (e) => {
        if (state.modal && state.modal.type === "pickup-verify") {
          state.modal.simulateLate = !!e.target.checked;
        }
      };
    }
    const confirmCheckoutBtn = document.getElementById("btn-confirm-verified-checkout");
    if (confirmCheckoutBtn) {
      confirmCheckoutBtn.onclick = () => {
        if (state.modal && state.modal.type === "pickup-verify") {
          if (liveOpsActive()) completeVerifiedCheckOutLive(state.modal);
          else completeVerifiedCheckOut(state.modal);
        }
      };
    }
    document.querySelectorAll("[data-toggle-custody]").forEach((toggleCustodyBtn) => {
      toggleCustodyBtn.onclick = () => toggleCustodyAlert(toggleCustodyBtn.getAttribute("data-toggle-custody"), toggleCustodyBtn);
    });
    document.querySelectorAll("[data-resolve-lockout]").forEach((b) => {
      b.onclick = async () => {
        b.disabled = true;
        try {
          await window.LR_STORE.resolvePinLockout(b.getAttribute("data-resolve-lockout"), b.getAttribute("data-unlock") === "1");
          if (b.getAttribute("data-unlock") === "1") toast("Check-out unlocked");
          await refreshLiveSafety(true);
        } catch (err) {
          b.disabled = false;
          toast("Could not update alert: " + (err.message || err));
        }
      };
    });
    const custodyForm = document.getElementById("custody-note-form");
    if (custodyForm) {
      custodyForm.onsubmit = async (e) => {
        e.preventDefault();
        const st = getStudent(custodyForm.getAttribute("data-child"));
        const note = (document.getElementById("custody-note-input") || {}).value || "";
        if (!st || !note.trim()) return;
        await setCustodyAlert(st, true, note.trim());
      };
    }

    const dlAuditBtn = document.getElementById("btn-download-audit-csv");
    if (dlAuditBtn) {
      dlAuditBtn.onclick = () => {
        const isoDate = localISO(new Date());
        downloadFile("little-roots-tn-dhs-licensing-audit-" + isoDate + ".csv", buildFullLicensingAuditCsv(), "text/csv;charset=utf-8");
        toast("TN DHS Licensing Audit CSV downloaded");
      };
    }
    const openPrintAuditBtn = document.getElementById("btn-open-printable-audit");
    if (openPrintAuditBtn) {
      openPrintAuditBtn.onclick = () => {
        if (state.modal && state.modal.type === "licensing-audit") {
          state.modal.view = "printable";
          render();
        }
      };
    }
    const backAuditBtn = document.getElementById("btn-audit-back");
    if (backAuditBtn) {
      backAuditBtn.onclick = () => {
        if (state.modal && state.modal.type === "licensing-audit") {
          state.modal.view = "summary";
          render();
        }
      };
    }


    // ========================================================================
    // Frost9 Event Bindings: Compliance · Subsidy · Messaging · Staff · Emergency
    // ========================================================================
    document.querySelectorAll("[data-ops-sub]").forEach((b) => {
      b.onclick = () => { state.opsSubTab = b.getAttribute("data-ops-sub"); render(); };
    });

    const editLicBtn = document.getElementById("btn-edit-license");
    if (editLicBtn) {
      editLicBtn.onclick = () => { state.modal = { type: "edit-license" }; render(); };
    }
    const updLicForm = document.getElementById("form-update-license");
    if (updLicForm) {
      updLicForm.onsubmit = (e) => {
        e.preventDefault();
        const lic = Object.assign({}, state.centerLicense || loadCenterLicense(), {
          licenseNumber: (document.getElementById("lic-num") || {}).value || "TN-DHS-74-04182",
          expirationDate: (document.getElementById("lic-exp") || {}).value || "2027-03-01",
          capacity: Number((document.getElementById("lic-cap") || {}).value) || 64,
          renewalStatus: (document.getElementById("lic-status") || {}).value || "Renewal Packet In Progress"
        });
        saveCenterLicense(lic);
        state.modal = null;
        toast("Center license renewal details updated");
        render();
      };
    }

    const drillForm = document.getElementById("form-log-drill");
    if (drillForm) {
      drillForm.onsubmit = (e) => {
        e.preventDefault();
        const rec = {
          id: "dr-" + Date.now(),
          type: (document.getElementById("drill-type") || {}).value || "Tornado",
          date: (document.getElementById("drill-date") || {}).value || todayIsoDate(),
          time: (document.getElementById("drill-time") || {}).value || nowTimeLabel(),
          durationLabel: (document.getElementById("drill-duration") || {}).value || "1m 52s",
          staffCount: Number((document.getElementById("drill-staff") || {}).value) || 9,
          childrenCount: Number((document.getElementById("drill-kids") || {}).value) || 49,
          notes: "Logged by Director; synced to TN DHS Audit Export."
        };
        saveDrills([rec].concat(loadDrills()));
        toast(rec.type + " drill logged (" + rec.durationLabel + ") · Audit Export updated");
        render();
      };
    }

    document.querySelectorAll("[data-renew-cpr]").forEach((b) => {
      b.onclick = () => {
        const id = b.getAttribute("data-renew-cpr");
        const next = loadStaffCredentials().map((c) => c.id === id ? Object.assign({}, c, { cprExp: "2028-12-29" }) : c);
        saveStaffCredentials(next);
        toast("CPR / First Aid credential renewed through 2028-12-29");
        render();
      };
    });
    document.querySelectorAll("[data-add-training]").forEach((b) => {
      b.onclick = () => {
        const id = b.getAttribute("data-add-training");
        const next = loadStaffCredentials().map((c) => c.id === id ? Object.assign({}, c, { trainingHours: (Number(c.trainingHours) || 0) + 2 }) : c);
        saveStaffCredentials(next);
        toast("+2 annual training hours recorded");
        render();
      };
    });

    document.querySelectorAll("[data-meal-adj]").forEach((b) => {
      b.onclick = () => {
        const parts = (b.getAttribute("data-meal-adj") || "").split("|");
        if (parts.length === 2) {
          adjustMealCount(parts[0], Number(parts[1]));
          render();
        }
      };
    });
    const syncMealsBtn = document.getElementById("btn-sync-meals-present");
    if (syncMealsBtn) {
      syncMealsBtn.onclick = () => {
        const present = state.classrooms.reduce((a, c) => a + (Number(c.presentCount) || 0), 0);
        const mc = loadMealCounts();
        ["breakfast", "amSnack", "lunch", "pmSnack"].forEach((k) => {
          const diff = present - (Number(mc.today[k]) || 0);
          mc.today[k] = present;
          mc.monthToDate[k] = Math.max(0, (Number(mc.monthToDate[k]) || 0) + diff);
        });
        saveMealCounts(mc);
        toast("CACFP meal counts synced to " + present + " present children");
        render();
      };
    }

    // Subsidy Billing
    document.querySelectorAll("[data-billing-sub]").forEach((b) => {
      b.onclick = () => { state.billingSubTab = b.getAttribute("data-billing-sub"); render(); };
    });
    document.querySelectorAll("[data-toggle-subsidy]").forEach((b) => {
      b.onclick = () => {
        const sid = b.getAttribute("data-toggle-subsidy");
        const res = toggleSubsidyStudent(sid);
        const st = getStudent(sid);
        toast((st ? st.name : "Student") + (res.funded ? " marked TN Child Care Certificate (" + res.certificateId + ")" : " switched to Private Pay"));
        render();
      };
    });
    const subHrsForm = document.getElementById("form-log-subsidy-hours");
    if (subHrsForm) {
      subHrsForm.onsubmit = (e) => {
        e.preventDefault();
        const sid = (document.getElementById("sub-child-select") || {}).value;
        const dt = (document.getElementById("sub-date") || {}).value || todayIsoDate();
        const tin = (document.getElementById("sub-in") || {}).value || "7:50 AM";
        const tout = (document.getElementById("sub-out") || {}).value || "4:50 PM";
        const hrs = Number((document.getElementById("sub-hours") || {}).value) || 9.0;
        if (sid) {
          logSubsidyHours(sid, dt, tin, tout, hrs);
          const st = getStudent(sid);
          toast("Logged " + hrs.toFixed(1) + " exact attendance hours for " + (st ? st.name : "student"));
          render();
        }
      };
    }
    const dlSubCsv = document.getElementById("btn-download-subsidy-csv");
    if (dlSubCsv) {
      dlSubCsv.onclick = () => {
        downloadFile("little-roots-subsidy-attendance-" + todayIsoDate() + ".csv", buildSubsidyAttendanceCsv(), "text/csv;charset=utf-8");
        toast("Monthly Subsidy Attendance Billing CSV downloaded");
      };
    }
    const printSubBtn = document.getElementById("btn-print-subsidy-report");
    if (printSubBtn) {
      printSubBtn.onclick = () => { state.modal = { type: "subsidy-report" }; render(); };
    }

    // Two-Way Parent Messaging + Quick Actions
    document.querySelectorAll("[data-select-msg-child]").forEach((b) => {
      b.onclick = () => {
        state.activeMsgChildId = b.getAttribute("data-select-msg-child");
        markThreadRead(state.activeMsgChildId, state.role);
        render();
      };
    });
    document.querySelectorAll("[data-msg-room]").forEach((b) => {
      b.onclick = () => { state.msgRoomFilter = b.getAttribute("data-msg-room"); render(); };
    });
    const staffReplyForm = document.getElementById("staff-msg-reply-form");
    if (staffReplyForm) {
      staffReplyForm.onsubmit = (e) => {
        e.preventDefault();
        const inp = document.getElementById("staff-msg-reply-input");
        const txt = inp ? inp.value.trim() : "";
        if (!txt || !state.activeMsgChildId) return;
        sendTwoWayMessage(state.activeMsgChildId, { senderRole: state.role, text: txt, kind: "note" });
        state.msgReplyDraft = "";
        toast("Reply sent to parent with read receipt tracking");
        render();
      };
    }
    document.querySelectorAll("[data-parent-quick]").forEach((b) => {
      b.onclick = () => {
        const val = b.getAttribute("data-parent-quick");
        state.parentQuickAction = (val === "close" || state.parentQuickAction === val) ? null : val;
        render();
      };
    });
    const absForm = document.getElementById("parent-absence-form");
    if (absForm) {
      absForm.onsubmit = (e) => {
        e.preventDefault();
        if (e.submitter && e.submitter.type !== "submit") return false;
        const child = getStudent(state.parentChildId);
        const reason = (document.getElementById("absence-reason") || {}).value || "Sick Day";
        const note = ((document.getElementById("absence-note") || {}).value || "").trim();
        const text = "Reporting absence today (" + reason + ")" + (note ? " — " + note : ".");
        sendTwoWayMessage(child.id, { senderRole: "parent", text, kind: "absence", meta: { reason } });
        state.parentQuickAction = null;
        toast("Absence notice sent to " + child.classroomId + " teacher & Director");
        render();
      };
    }
    const altForm = document.getElementById("parent-alt-pickup-form");
    if (altForm) {
      altForm.onsubmit = (e) => {
        e.preventDefault();
        const child = getStudent(state.parentChildId);
        const pickupName = ((document.getElementById("alt-pickup-name") || {}).value || "").trim();
        const relation = ((document.getElementById("alt-pickup-rel") || {}).value || "Alternate Pickup").trim();
        const phone = ((document.getElementById("alt-pickup-phone") || {}).value || "(615) 555-0199").trim();
        if (!pickupName) return;
        const text = "Today-only alternate pickup approved: " + pickupName + " (" + relation + ", " + phone + "). Please verify photo ID & our 4-digit Kiosk PIN.";
        sendTwoWayMessage(child.id, { senderRole: "parent", text, kind: "alt-pickup", meta: { pickupName, relation, phone } });
        state.parentQuickAction = null;
        toast(pickupName + " added as Today-Only Authorized Pickup for Kiosk PIN check-out");
        render();
      };
    }

    // Staff Clock-In/Out & Weekly Ratio Forecast
    document.querySelectorAll("[data-toggle-staff-clock]").forEach((b) => {
      b.onclick = () => {
        const res = toggleStaffClock(b.getAttribute("data-toggle-staff-clock"));
        if (res) toast(res.name + (res.status === "in" ? " clocked IN at " + res.clockInTime : " clocked OUT at " + res.clockOutTime));
        render();
      };
    });
    document.querySelectorAll("[data-staff-day]").forEach((b) => {
      b.onclick = () => { state.staffDay = b.getAttribute("data-staff-day"); render(); };
    });
    document.querySelectorAll("[data-assign-cover]").forEach((b) => {
      b.onclick = () => {
        const parts = (b.getAttribute("data-assign-cover") || "").split("|");
        if (parts.length === 4) assignScheduleCover(parts[0], parts[1], Number(parts[2]), parts[3]);
      };
    });

    // Emergency Broadcast & Printable Emergency Contact Roster
    document.querySelectorAll("[data-open-emergency-modal]").forEach((b) => {
      b.onclick = () => {
        const mode = b.getAttribute("data-open-emergency-modal") || "weather";
        state.modal = mode === "status"
          ? { type: "emergency-broadcast", mode: "status", step: "tracker" }
          : { type: "emergency-broadcast", templateKey: mode, step: "compose" };
        render();
      };
    });
    document.querySelectorAll("[data-em-tpl]").forEach((b) => {
      b.onclick = () => {
        const k = b.getAttribute("data-em-tpl");
        const t = EMERGENCY_TEMPLATES[k] || EMERGENCY_TEMPLATES.weather;
        state.modal = { type: "emergency-broadcast", templateKey: k, step: "compose", title: t.title, message: t.message };
        render();
      };
    });
    document.querySelectorAll("[data-em-step]").forEach((b) => {
      b.onclick = () => {
        if (state.modal && state.modal.type === "emergency-broadcast") {
          state.modal.step = b.getAttribute("data-em-step");
          render();
        }
      };
    });
    const emReviewBtn = document.getElementById("btn-em-review");
    if (emReviewBtn) {
      emReviewBtn.onclick = () => {
        if (state.modal && state.modal.type === "emergency-broadcast") {
          state.modal.title = (document.getElementById("em-title-input") || {}).value || state.modal.title;
          state.modal.message = (document.getElementById("em-msg-input") || {}).value || state.modal.message;
          state.modal.step = "confirm";
          render();
        }
      };
    }
    const emSendBtn = document.getElementById("btn-em-send-confirmed");
    if (emSendBtn) {
      emSendBtn.onclick = () => {
        if (state.modal && state.modal.type === "emergency-broadcast") {
          createEmergencyBroadcast(state.modal.templateKey || "weather", state.modal.title, state.modal.message);
          state.modal.step = "tracker";
          toast("Emergency alert sent to all enrolled families · Tracking acknowledgements");
          render();
        }
      };
    }
    document.querySelectorAll("[data-clear-emergency]").forEach((b) => {
      b.onclick = () => {
        clearActiveEmergency(b.getAttribute("data-clear-emergency"));
        state.modal = null;
        toast("All-Clear sent · Emergency alert closed");
        render();
      };
    });
    document.querySelectorAll("[data-ack-emergency]").forEach((b) => {
      b.onclick = () => {
        const child = getStudent(state.parentChildId);
        acknowledgeEmergencyAlert(b.getAttribute("data-ack-emergency"), familyKeyForStudent(child));
        toast("Thank you — your acknowledgement has been logged with the Director");
        render();
      };
    });
    document.querySelectorAll("[data-open-emergency-roster]").forEach((b) => {
      b.onclick = () => {
        const rm = b.getAttribute("data-open-emergency-roster") || "C4";
        state.emergencyRosterRoom = rm;
        state.modal = { type: "emergency-roster", roomId: rm };
        render();
      };
    });
    document.querySelectorAll("[data-roster-room]").forEach((b) => {
      b.onclick = () => {
        const rm = b.getAttribute("data-roster-room");
        state.emergencyRosterRoom = rm;
        if (state.modal && state.modal.type === "emergency-roster") {
          state.modal.roomId = rm;
          render();
        }
      };
    });

    document.querySelectorAll("[data-rn-tab]").forEach((b) => {
      b.onclick = () => {
        if (state.modal && state.modal.type === "rn-incident") {
          state.modal.tab = b.getAttribute("data-rn-tab");
          render();
        }
      };
    });
    const rnChildSel = document.getElementById("rn-child-select");
    if (rnChildSel) {
      rnChildSel.onchange = (e) => {
        if (state.modal && state.modal.type === "rn-incident") state.modal.childId = e.target.value;
      };
    }
    document.querySelectorAll("[data-rn-body]").forEach((b) => {
      b.onclick = () => {
        if (state.modal && state.modal.type === "rn-incident") { state.modal.bodyArea = b.getAttribute("data-rn-body"); render(); }
      };
    });
    document.querySelectorAll("[data-rn-type]").forEach((b) => {
      b.onclick = () => {
        if (state.modal && state.modal.type === "rn-incident") { state.modal.incidentType = b.getAttribute("data-rn-type"); render(); }
      };
    });
    document.querySelectorAll("[data-rn-care]").forEach((b) => {
      b.onclick = () => {
        if (state.modal && state.modal.type === "rn-incident") {
          const val = b.getAttribute("data-rn-care");
          const arr = Array.isArray(state.modal.careGiven) ? state.modal.careGiven.slice() : [];
          const i = arr.indexOf(val);
          if (i >= 0) arr.splice(i, 1); else arr.push(val);
          state.modal.careGiven = arr;
          render();
        }
      };
    });
    const rnNoteInp = document.getElementById("rn-note-input");
    if (rnNoteInp) rnNoteInp.oninput = (e) => { if (state.modal && state.modal.type === "rn-incident") state.modal.note = e.target.value; };
    document.querySelectorAll("[data-rn-med-preset]").forEach((b) => {
      b.onclick = () => {
        if (state.modal && state.modal.type === "rn-incident") { state.modal.medName = b.getAttribute("data-rn-med-preset"); render(); }
      };
    });
    const rnMedName = document.getElementById("rn-med-name");
    if (rnMedName) rnMedName.oninput = (e) => { if (state.modal && state.modal.type === "rn-incident") state.modal.medName = e.target.value; };
    const rnMedDosage = document.getElementById("rn-med-dosage");
    if (rnMedDosage) rnMedDosage.oninput = (e) => { if (state.modal && state.modal.type === "rn-incident") state.modal.dosage = e.target.value; };
    const rnMedTime = document.getElementById("rn-med-time");
    if (rnMedTime) rnMedTime.oninput = (e) => { if (state.modal && state.modal.type === "rn-incident") state.modal.timeAdmin = e.target.value; };
    const rnMedInit = document.getElementById("rn-med-initials");
    if (rnMedInit) rnMedInit.oninput = (e) => { if (state.modal && state.modal.type === "rn-incident") state.modal.staffInitials = e.target.value; };
    const rnSubmitBtn = document.getElementById("btn-submit-rn-report");
    if (rnSubmitBtn) {
      rnSubmitBtn.onclick = () => {
        if (state.modal && state.modal.type === "rn-incident") {
          if (liveOpsActive()) submitRnModalLive(state.modal);
          else submitRnModal(state.modal);
        }
      };
    }

    const parentPinButton = document.getElementById("btn-toggle-parent-pin");
    if (!parentPinButton) {
      hideParentPin();
    } else {
      parentPinButton.onclick = () => {
        const pinChild = getStudent(state.parentChildId);
        if (!pinChild || !state.signedIn || state.role !== "parent" || staffPrivacyActive()) return;
        const key = parentPinKey(pinChild);
        const wasRevealed = parentPinReveal && parentPinReveal.key === key;
        hideParentPin();
        if (!wasRevealed) {
          parentPinReveal = {
            key,
            timer: setTimeout(() => { parentPinReveal = null; render(); }, 15000)
          };
        }
        render();
        const next = document.getElementById("btn-toggle-parent-pin");
        if (next) next.focus({ preventScroll: true });
      };
    }
    document.querySelectorAll("[data-reset-kiosk-pin]").forEach((b) => {
      b.onclick = () => resetKioskPinLive(b.getAttribute("data-reset-kiosk-pin"));
    });
    const addPkForm = document.getElementById("parent-add-pickup-form");
    if (addPkForm) {
      addPkForm.onsubmit = (e) => {
        e.preventDefault();
        const nameEl = document.getElementById("parent-pickup-name");
        const relEl = document.getElementById("parent-pickup-rel");
        const phoneEl = document.getElementById("parent-pickup-phone");
        const child = getStudent(state.parentChildId);
        if (!child || !nameEl || !nameEl.value.trim()) return;
        const comp = ensureChildCompliance(child);
        if (liveOpsActive() && child.dbId) {
          const nm = nameEl.value.trim();
          const rl = (relEl && relEl.value.trim()) || "Authorized Adult";
          const ph = (phoneEl && phoneEl.value.trim()) || "";
          window.LR_STORE.addAuthorizedPickup(child.dbId, nm, rl, ph, null).then(() => {
            toast("Authorized pickup added for " + child.name);
            return refreshLiveOps(false);
          }).catch((err) => toast("Could not add pickup: " + (err.message || err)));
          return;
        }
        comp.authorizedPickups.push({
          id: "pk-" + Date.now(),
          name: nameEl.value.trim(),
          relation: (relEl && relEl.value.trim()) || "Authorized Adult",
          phone: (phoneEl && phoneEl.value.trim()) || "(615) 555-0199",
          initials: initialsOf(nameEl.value.trim()),
          verifiedId: true
        });
        saveComplianceStore();
        toast("Authorized pickup added for " + child.name);
        render();
      };
    }

    document.querySelectorAll("[data-toggle-autopay]").forEach((b) => {
      b.onclick = () => {
        const fKey = b.getAttribute("data-toggle-autopay");
        const fam = (state.compliance.billingFamilies || []).find((f) => f.familyKey === fKey);
        if (!fam) return;
        fam.autopayEnabled = !fam.autopayEnabled;
        fam.status = fam.autopayEnabled ? "Autopay Active" : "Manual Invoice";
        saveComplianceStore();
        if (liveOpsActive() && fam.guardianId) {
          window.LR_STORE.updateFamilyAutopay(fam.guardianId, fam.autopayEnabled, null)
            .then(() => refreshLiveRecords())
            .catch((err) => toast("Could not save autopay: " + (err.message || err)));
        }
        toast(fam.autopayEnabled ? "Autopay enabled (" + fam.autopayMethod + ")" : "Autopay paused (Demo)");
        render();
      };
    });
    document.querySelectorAll("[data-set-pay-method]").forEach((b) => {
      b.onclick = () => {
        const [fKey, method] = (b.getAttribute("data-set-pay-method") || "").split("|");
        const fam = (state.compliance.billingFamilies || []).find((f) => f.familyKey === fKey);
        if (!fam || !method) return;
        fam.autopayMethod = method;
        fam.autopayEnabled = true;
        fam.status = "Autopay Active";
        saveComplianceStore();
        if (liveOpsActive() && fam.guardianId) {
          window.LR_STORE.updateFamilyAutopay(fam.guardianId, true, method)
            .then(() => refreshLiveRecords())
            .catch((err) => toast("Could not save autopay: " + (err.message || err)));
        }
        toast("Autopay method updated to " + method);
        render();
      };
    });

    // close roster drawer when a modal action is launched from inside it
    if (state.rosterDrawerId) {
      document.querySelectorAll(".lr-drawer [data-check-out], .lr-drawer [data-open-release], .lr-drawer [data-open-history], .lr-drawer [data-open-spotlight], .lr-drawer [data-care]").forEach((b) => {
        const prev = b.onclick;
        b.onclick = (e) => { state.rosterDrawerId = null; if (prev) prev.call(b, e); };
      });
      document.querySelectorAll(".lr-drawer [data-undo-checkin], .lr-drawer [data-check-in]").forEach((b) => {
        const prev = b.onclick;
        b.onclick = async (e) => { if (prev) await prev.call(b, e); };
      });
    }
  }

  // Close drawer/modal on Escape
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (state.modal) { state.modal = null; render(); }
      else if (state.spotlightChildId) { state.spotlightChildId = null; render(); }
      else if (state.rosterDrawerId) { state.rosterDrawerId = null; render(); }
    }
  });

  applyEnrollmentStore();
  state.compliance = loadComplianceStore();
  applyStoredComments();
  render();

  // Curriculum & Worksheets Hub: live weeks come from worksheets/manifest.json, so newly built
  // weeks (W11-W52) appear automatically with no UI edits. data.js values are only the offline fallback.
  (async function syncCurriculumFromManifest() {
    try {
      const resp = await fetch("../worksheets/manifest.json", { cache: "no-store" });
      if (!resp.ok) return;
      const man = await resp.json();
      if (!man || !Array.isArray(man.weeks) || !man.weeks.length) return;
      if (!D.curriculum) D.curriculum = { classroomsMeta: [], subjects: [], weeks: [] };
      const cur = D.curriculum;
      const idx = {};
      const live = [];
      let total = 0;
      man.weeks.forEach((w) => {
        const sheets = Array.isArray(w.sheets) ? w.sheets : [];
        if (!sheets.length) return;
        live.push(Number(w.week));
        total += sheets.length;
        sheets.forEach((sh) => {
          idx[Number(w.week) + "|" + sh.classroom + "|" + sh.day + "|" + String(sh.subject).toLowerCase()] = sh;
        });
        const meta = (cur.weeks || []).find((x) => x.week === Number(w.week));
        if (meta && w.theme) { meta.theme = w.theme; if (w.monday) meta.monday = w.monday; }
      });
      live.sort((a, b) => a - b);
      cur.liveWeeks = live;
      cur.totalLiveSheets = man.total_sheets || total;
      cur.manifestIndex = idx;
      cur.manifestLoaded = true;
      render();
    } catch (_) { /* file:// or offline: keep data.js fallback */ }
  })();
})();
