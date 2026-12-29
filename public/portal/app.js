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
        brandMode: state.brandMode,
        customBrandName: state.customBrandName,
        customBrandAccent: state.customBrandAccent,
        ritualLoggedByRoom: state.ritualLoggedByRoom,
        homeDoneByChild: state.homeDoneByChild
      }));
    } catch (_) {}
  }

  const saved = loadPrefs();
  const urlParams = new URLSearchParams(window.location.search);
  const urlPresent = urlParams.get("present") === "1" || urlParams.get("demo") === "1";

  function isParentSession() {
    return !!(state.signedIn && state.currentUser && state.currentUser.role === "parent" && !urlPresent);
  }

  const THEME_ORDER = ["frost", "obsidian", "emerald"];
  const THEME_NAMES = {
    obsidian: "Obsidian Aurora",
    frost: "Botanical Frost",
    emerald: "Emerald Noir"
  };

  const state = {
    theme: THEME_ORDER.includes(saved.theme) ? saved.theme : "frost",
    brandMode: saved.brandMode || "littleroots",
    customBrandName: saved.customBrandName || "Willow Creek Academy",
    customBrandAccent: saved.customBrandAccent || "#10B981",
    showBrandEditor: false,
    mobileNavOpen: false,

    // Auth & Navigation
    signedIn: false,
    currentUser: null,
    role: "admin",
    loginEmail: "director@littleroots.demo",
    loginPass: "roots2026",
    loginError: "",
    lastViewKey: "",
    globalSearch: "",

    // Admin (Familiar Brightwheel/Procare navigation)
    adminTab: "home", // home | rooms | students | messaging | learning | billing | reports
    adminRoomBoardId: "C4",
    adminStudentsSub: "roster", // roster | enrollments
    adminLearningSub: "week", // week | library | print
    adminReportsSub: "dhs", // dhs | rn | outcomes
    adminShowInsights: false,
    studentDirView: "cards", // cards | table
    kpiRoomFilter: "ALL",
    kpiSortBy: "mastery", // mastery | velocity | attendance | readiness
    campusMode: "flagship",
    printColorMode: "color",
    printStudentsCount: 54,
    roiStudentsCount: 72,
    exportPreviewMode: "none",

    // Teacher & Floater
    teacherTab: "room", // room | feed | messages | plan | students
    teacherPlanSub: "week", // week | scan | library | floater
    teacherShowInsights: false,
    teacherShowFullLibrary: false,
    teacherSelectedIds: [],
    batchLogType: null, // meal | nap | potty | learning | joy
    batchMealKind: "Lunch",
    batchMealAmt: "Ate All",
    batchNapState: "Fell Asleep",
    batchPottyKind: "Wet",
    batchCustomNote: "",
    teacherFeedFilter: "ALL",
    teacherRoomId: "C4",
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
    parentTab: "feed", // feed | messages | growth | billing | family
    parentFeedFilter: "ALL",
    parentFamilySub: "pickup", // pickup | privacy
    parentChildId: "s-maya",
    trendRange: "6",
    trendDomain: "all",
    parentMsgDraft: "",
    parentMessagesByChild: {
      "s-maya": [
        { time: "8:05 AM", sender: "Sarah Chen (Mom)", fromRole: "parent", text: "Maya slept great last night — excited for garden day!" },
        { time: "8:18 AM", sender: "Ms. Claire Vance", fromRole: "teacher", text: "She walked right in with a huge smile! We're measuring our sprouts after morning snack." }
      ],
      "s-noah": [
        { time: "7:55 AM", sender: "Sarah Chen (Mom)", fromRole: "parent", text: "Noah loved his sprout book last night — can't wait to hear about dauber day!" }
      ],
      "s-liam": [
        { time: "8:12 AM", sender: "Jordan Walker (Dad)", fromRole: "parent", text: "Hi Ms. Claire, Liam's extra sweater is in the front pocket of his backpack today." }
      ],
      "s-zoe": [
        { time: "9:05 AM", sender: "Ms. Claire Vance", fromRole: "teacher", text: "Zoe helped water the windowsill seedlings this morning — she was so proud!" },
        { time: "9:14 AM", sender: "Amara Jackson (Mom)", fromRole: "parent", text: "Aww that makes my whole morning! Thank you Ms. Claire!" }
      ],
      "s-leo": [
        { time: "8:00 AM", sender: "Rachel Brooks (Mom)", fromRole: "parent", text: "Leo practiced his big S at breakfast — excited for letter day!" }
      ]
    },
    unreadByChild: { "s-liam": 1, "s-noah": 1 },
    activeMsgChildId: "s-maya",
    msgDraft: "",
    showAnnouncementComposer: false,
    annTarget: "ALL",
    annTitle: "",
    annBody: "",
    announcements: [
      {
        id: "ann-1",
        time: "8:30 AM",
        target: "ALL",
        author: "Teri Huff · Director",
        title: "Garden Sprout Day · Friday 10:00 AM",
        body: "Please send children in closed-toe shoes and play clothes for Friday's outdoor garden planting morning!"
      }
    ],
    feedEvents: [
      { id: "fe-1", time: "11:45 AM", childId: "s-maya", roomId: "C4", type: "Meal", title: "Lunch · Ate All", detail: "Turkey & cheese roll-up, strawberries, cucumber slices, milk.", author: "Ms. Claire" },
      { id: "fe-2", time: "11:42 AM", childId: "s-liam", roomId: "C4", type: "Meal", title: "Lunch · Ate Most", detail: "Enjoyed strawberries and roll-up; drank full cup of water.", author: "Ms. Claire" },
      { id: "fe-3", time: "11:30 AM", childId: "s-maya", roomId: "C4", type: "Learning", title: "Sprout Measurement · Early Math", detail: "Measured classroom bean sprout with 4 connecting cubes and counted aloud.", author: "Ms. Claire" },
      { id: "fe-4", time: "10:40 AM", childId: "s-zoe", roomId: "C4", type: "Joy", title: "Classroom Helper Win", detail: "Helped water all 5 classroom sprouts and shared the watering can kindly.", author: "Ms. Claire" },
      { id: "fe-5", time: "10:15 AM", childId: "s-maya", roomId: "C4", type: "Potty", title: "Potty · Dry & Independent", detail: "Washed hands thoroughly with soap and sang the sprout song.", author: "Ms. Claire" },
      { id: "fe-6", time: "9:30 AM", childId: "s-noah", roomId: "C1", type: "Nap", title: "Morning Nap · Fell Asleep", detail: "Settled smoothly with bunny lovey after sensory story.", author: "Ms. Hannah" },
      { id: "fe-7", time: "8:12 AM", childId: "s-zoe", roomId: "C4", type: "Check-In", title: "Checked In", detail: "Signed in via Family Kiosk PIN · Classroom C4.", author: "Front Desk Kiosk" },
      { id: "fe-8", time: "7:51 AM", childId: "s-maya", roomId: "C4", type: "Check-In", title: "Checked In", detail: "Signed in via Family Kiosk PIN (4821) · Classroom C4.", author: "Front Desk Kiosk" }
    ],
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
    adminRoomReturnTab: "today",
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

  function toast(msg, undoFn) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    while (root.children.length >= 1) root.removeChild(root.firstChild);
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = "<span>" + esc(msg) + "</span>";
    if (undoFn) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-secondary btn-xs";
      btn.textContent = "Undo";
      btn.style.minHeight = "34px";
      btn.onclick = () => {
        undoFn();
        el.remove();
      };
      el.appendChild(btn);
    }
    root.appendChild(el);
    setTimeout(() => { if (el.parentNode) el.remove(); }, undoFn ? 5000 : 2800);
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
    return D.brandPresets[state.brandMode] || D.brandPresets.littleroots;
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
      document.documentElement.style.setProperty("--grad-primary", "linear-gradient(135deg, " + brand.accent + " 0%, var(--aurora-2) 55%, var(--aurora-3) 100%)");
    } else {
      document.documentElement.style.removeProperty("--aurora-1");
      document.documentElement.style.removeProperty("--accent");
      document.documentElement.style.removeProperty("--accent-fg");
      document.documentElement.style.removeProperty("--grad-primary");
    }
    document.title = brand.name + " — Early Learning Intelligence OS";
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

  function formatTodayLabel() {
    try {
      return new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
    } catch (_) {
      return "Today";
    }
  }

  function greetingPrefix() {
    try {
      const h = new Date().getHours();
      if (h < 12) return "Good morning";
      if (h < 17) return "Good afternoon";
      return "Good evening";
    } catch (_) {
      return "Welcome back";
    }
  }

  function navigateToTab(role, target) {
    if (role === "admin") {
      state.adminRoomView = null;
      if (target === "home" || target === "today" || target === "command") { state.adminTab = "home"; }
      else if (target === "rooms") { state.adminTab = "rooms"; }
      else if (target === "students" || target === "classrooms" || target === "kpis") { state.adminTab = "students"; state.adminStudentsSub = "roster"; }
      else if (target === "enrollments" || target === "families") { state.adminTab = "students"; state.adminStudentsSub = "enrollments"; }
      else if (target === "messaging" || target === "messages") { state.adminTab = "messaging"; }
      else if (target === "learning" || target === "tools") { state.adminTab = "learning"; }
      else if (target === "worksheets" || target === "library") { state.adminTab = "learning"; state.adminLearningSub = "library"; }
      else if (target === "print") { state.adminTab = "learning"; state.adminLearningSub = "print"; }
      else if (target === "billing") { state.adminTab = "billing"; }
      else if (target === "reports" || target === "ops") { state.adminTab = "reports"; state.adminReportsSub = "dhs"; }
      else if (target === "outcomes") { state.adminTab = "reports"; state.adminReportsSub = "outcomes"; }
      else { state.adminTab = "home"; }
    } else if (role === "teacher") {
      if (target === "room" || target === "today" || target === "classroom") { state.teacherTab = "room"; }
      else if (target === "feed" || target === "photos") { state.teacherTab = "feed"; if (target === "photos") state.teacherFeedFilter = "Photo"; }
      else if (target === "messages" || target === "messaging") { state.teacherTab = "messages"; }
      else if (target === "plan" || target === "week" || target === "worksheets") { state.teacherTab = "plan"; state.teacherPlanSub = "week"; }
      else if (target === "scan") { state.teacherTab = "plan"; state.teacherPlanSub = "scan"; }
      else if (target === "floater") { state.teacherTab = "plan"; state.teacherPlanSub = "floater"; }
      else if (target === "students" || target === "kpis") { state.teacherTab = "students"; }
      else { state.teacherTab = "room"; }
    } else {
      state.historyShowAll = false;
      if (target === "feed" || target === "today" || target === "overview" || target === "care") { state.parentTab = "feed"; }
      else if (target === "messages" || target === "messaging") { state.parentTab = "messages"; }
      else if (target === "growth" || target === "keepsakes") { state.parentTab = "growth"; }
      else if (target === "billing" || target === "account") { state.parentTab = "billing"; }
      else if (target === "family" || target === "privacy") { state.parentTab = "family"; if (target === "privacy") state.parentFamilySub = "privacy"; }
      else { state.parentTab = "feed"; }
    }
  }

  function feedMetaFor(type) {
    const t = String(type || "").toLowerCase();
    if (t.includes("check")) return { cls: "t-checkin", icon: "✓", cat: "Care" };
    if (t.includes("meal")) return { cls: "t-meal", icon: "🍎", cat: "Care" };
    if (t.includes("nap")) return { cls: "t-nap", icon: "🌙", cat: "Care" };
    if (t.includes("potty")) return { cls: "t-potty", icon: "💧", cat: "Care" };
    if (t.includes("photo")) return { cls: "t-photo", icon: "📷", cat: "Photo" };
    if (t.includes("learn")) return { cls: "t-learning", icon: "🌱", cat: "Learning" };
    if (t.includes("joy")) return { cls: "t-joy", icon: "★", cat: "Learning" };
    return { cls: "t-incident", icon: "⚕", cat: "Care" };
  }

  function logFeedEvent(childIds, type, title, detail, extra) {
    const ids = Array.isArray(childIds) ? childIds : [childIds];
    const tLabel = nowTimeLabel();
    const who = authorName();
    ids.forEach((cid) => {
      const s = getStudent(cid);
      if (!s) return;
      const ev = {
        id: "fe-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
        time: tLabel,
        childId: s.id,
        roomId: s.classroomId,
        type: type,
        title: title,
        detail: detail || "",
        author: who,
        photoUrl: extra && extra.photoUrl ? extra.photoUrl : null
      };
      state.feedEvents.unshift(ev);
      s.lastCare = type + " · " + tLabel;
      if (!Array.isArray(s.careTimeline)) s.careTimeline = [];
      s.careTimeline.unshift({ time: tLabel, type: type, note: title + (detail ? " — " + detail : "") });
    });
    const firstNames = ids.map((id) => { const st = getStudent(id); return st ? st.name.split(" ")[0] : ""; }).filter(Boolean);
    const summaryWho = firstNames.length > 2 ? firstNames.slice(0, 2).join(", ") + " +" + (firstNames.length - 2) : firstNames.join(" & ");
    state.activityPulse.unshift({ time: tLabel, room: state.role === "teacher" ? state.teacherRoomId : "All", text: who + " logged " + title + " for " + summaryWho });
  }

  function totalUnreadMessages(role) {
    const kids = role === "teacher"
      ? enrolledStudents().filter((s) => s.classroomId === state.teacherRoomId)
      : role === "parent"
      ? allowedParentChildIds().map(getStudent).filter(Boolean)
      : enrolledStudents();
    return kids.reduce((acc, s) => acc + (state.unreadByChild[s.id] || 0), 0);
  }

  function sendThreadMessage(childId, text, roleOverride) {
    const clean = String(text || "").trim();
    const s = getStudent(childId);
    if (!clean || !s) return;
    const fromRole = roleOverride || state.role;
    const senderLabel = fromRole === "parent"
      ? (state.currentUser ? state.currentUser.name : (s.parentName || "Parent"))
      : (state.currentUser ? state.currentUser.name : (fromRole === "admin" ? "Teri Huff · Director" : "Ms. Claire"));
    const thread = parentThreadFor(s);
    thread.push({ time: nowTimeLabel(), sender: senderLabel, fromRole: fromRole, text: clean });
    if (fromRole === "parent") {
      state.unreadByChild[s.id] = (state.unreadByChild[s.id] || 0) + 1;
    } else {
      state.unreadByChild[s.id] = 0;
    }
    state.activityPulse.unshift({ time: nowTimeLabel(), room: s.classroomId, text: senderLabel + " messaged about " + s.name.split(" ")[0] });
  }

  function sendBroadcastAnnouncement(target, title, body) {
    const cleanTitle = String(title || "").trim() || "Classroom Update";
    const cleanBody = String(body || "").trim();
    if (!cleanBody) return 0;
    const who = state.currentUser ? state.currentUser.name + " · " + (state.role === "admin" ? "Director" : "Teacher") : "Little Roots Team";
    const tLabel = nowTimeLabel();
    state.announcements.unshift({
      id: "ann-" + Date.now(),
      time: tLabel,
      target: target,
      author: who,
      title: cleanTitle,
      body: cleanBody
    });
    const recipients = target === "ALL"
      ? enrolledStudents()
      : enrolledStudents().filter((s) => s.classroomId === target);
    recipients.forEach((s) => {
      parentThreadFor(s).push({
        time: tLabel,
        sender: who + " (Announcement)",
        fromRole: state.role,
        text: "📢 " + cleanTitle + ": " + cleanBody
      });
    });
    state.activityPulse.unshift({ time: tLabel, room: target, text: "Announcement sent to " + (target === "ALL" ? "All Families" : target) + ": " + cleanTitle });
    return recipients.length;
  }

  function openKioskModal() {
    state.modal = { type: "kiosk", pin: "", matchedKids: null, error: "" };
    render();
  }

  function renderFeedCard(ev, showChild) {
    const st = getStudent(ev.childId);
    const meta = feedMetaFor(ev.type);
    return `
      <div class="feed-item">
        <span class="feed-icon-badge ${meta.cls}" aria-hidden="true">${meta.icon}</span>
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              ${showChild && st ? '<button type="button" data-open-spotlight="' + st.id + '" style="background:none;border:none;padding:0;font-weight:700;font-size:14px;color:var(--text);cursor:pointer">' + esc(st.name) + '</button>' : ''}
              <span style="font-weight:700;font-size:14px;color:var(--text)">${esc(ev.title)}</span>
              ${showChild && ev.roomId ? '<span class="badge badge-neutral">' + esc(ev.roomId) + '</span>' : ''}
            </div>
            <span class="mono" style="font-size:11.5px;color:var(--text-muted)">${esc(ev.time)}</span>
          </div>
          ${ev.detail ? '<div style="font-size:13px;color:var(--text-secondary);margin-top:4px;line-height:1.45">' + esc(ev.detail) + '</div>' : ''}
          <div style="font-size:11.5px;color:var(--text-muted);margin-top:5px">Logged by ${esc(ev.author)}</div>
        </div>
      </div>
    `;
  }

  function renderMessagingHub(mode) {
    const isParent = mode === "parent";
    const roomFilter = mode === "teacher" ? state.teacherRoomId : null;
    const convKids = isParent
      ? allowedParentChildIds().map(getStudent).filter(Boolean)
      : roomFilter
      ? enrolledStudents().filter((s) => s.classroomId === roomFilter)
      : enrolledStudents();

    if (!convKids.some((k) => k.id === state.activeMsgChildId) && convKids.length) {
      state.activeMsgChildId = convKids[0].id;
    }
    const activeChild = getStudent(state.activeMsgChildId) || convKids[0];
    const activeRoom = activeChild ? getClassroom(activeChild.classroomId) : null;
    const thread = activeChild ? parentThreadFor(activeChild) : [];
    const targetDefault = mode === "teacher" ? state.teacherRoomId : "ALL";

    return `
      <section class="today-hero">
        <div>
          <div class="today-eyebrow">${mode === "admin" ? "Center Messaging" : mode === "teacher" ? state.teacherRoomId + " Family Messages" : "Messages"}</div>
          <h1 class="today-title">${isParent ? "Chat with Teachers &amp; Director" : "2-Way Family Messaging"}</h1>
          <div class="today-sub">${isParent ? "Direct 2-way updates with Ms. Claire and Little Roots leadership." : "Message individual families or send a 1-tap room/center announcement."}</div>
        </div>
        ${!isParent ? `
          <div class="today-actions">
            <button type="button" class="btn btn-primary" id="btn-toggle-ann-composer">${state.showAnnouncementComposer ? "Close Announcement ✕" : "📢 Send Announcement"}</button>
          </div>
        ` : ""}
      </section>

      ${!isParent && state.showAnnouncementComposer ? `
        <form class="announcement-card" id="announcement-form">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
            <div>
              <div class="kicker">Broadcast Announcement</div>
              <div style="font-size:15.5px;font-weight:700;color:var(--text)">Send to Families Instantly</div>
            </div>
            <select class="select" id="ann-target-select" style="height:36px;font-size:12.5px">
              <option value="ALL" ${(state.annTarget || targetDefault)==="ALL"?"selected":""}>All Families (C1–C5)</option>
              ${state.classrooms.map((c) => '<option value="' + c.id + '" ' + ((state.annTarget || targetDefault)===c.id?'selected':'') + '>' + c.id + ' · ' + esc(c.name) + ' Families</option>').join("")}
            </select>
          </div>
          <input id="ann-title-input" class="input" placeholder="Subject (e.g. Picture Day Tomorrow at 9:00 AM)" value="${esc(state.annTitle)}" required />
          <textarea id="ann-body-input" class="input" rows="2" style="min-height:66px;padding:10px 12px" placeholder="Write your message to families..." required>${esc(state.annBody)}</textarea>
          <div style="display:flex;justify-content:flex-end;gap:8px">
            <button type="button" class="btn btn-ghost btn-sm" id="btn-cancel-ann">Cancel</button>
            <button type="submit" class="btn btn-primary btn-sm">Send Broadcast →</button>
          </div>
        </form>
      ` : ""}

      ${state.announcements.length ? `
        <div class="announcement-card" style="padding:13px 18px">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="badge badge-ok">📢 Latest Announcement</span>
              <strong style="font-size:13.5px;color:var(--text)">${esc(state.announcements[0].title)}</strong>
              <span style="font-size:12.5px;color:var(--text-secondary)">— ${esc(state.announcements[0].body)}</span>
            </div>
            <span class="mono" style="font-size:11px;color:var(--text-muted)">${esc(state.announcements[0].time)}</span>
          </div>
        </div>
      ` : ""}

      <div class="msg-shell">
        <div class="msg-list-col">
          <div class="msg-list-head">
            <strong style="font-size:13.5px;color:var(--text)">${isParent ? "Your Children" : "Conversations (" + convKids.length + ")"}</strong>
          </div>
          <div class="msg-list-scroll">
            ${convKids.map((k) => {
              const t = parentThreadFor(k);
              const last = t[t.length - 1];
              const unread = !isParent ? (state.unreadByChild[k.id] || 0) : 0;
              return `
                <button type="button" class="msg-conv-btn ${activeChild && activeChild.id===k.id?'active':''}" data-msg-select="${k.id}">
                  ${miniAvatar(k.avatar, k.name, "sz-44")}
                  <div style="flex:1;min-width:0">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                      <span style="font-weight:700;font-size:13px;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(k.name)}</span>
                      <span style="font-size:10.5px;color:var(--text-muted)">${last ? esc(last.time) : ""}</span>
                    </div>
                    <div style="font-size:11.5px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px">
                      ${last ? esc(last.text) : (k.classroomId + " · Tap to start chatting")}
                    </div>
                  </div>
                  ${unread > 0 ? '<span class="msg-unread-dot" title="' + unread + ' unread"></span>' : ''}
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <div class="msg-thread-col">
          ${activeChild ? `
            <div class="msg-thread-head">
              <div style="display:flex;align-items:center;gap:11px">
                ${miniAvatar(activeChild.avatar, activeChild.name, "sz-44")}
                <div>
                  <div style="font-weight:700;font-size:14.5px;color:var(--text)">${esc(activeChild.name)} · ${esc(activeChild.classroomId)}</div>
                  <div style="font-size:12px;color:var(--text-muted)">${isParent ? ("Lead Teacher: " + esc(activeRoom ? activeRoom.teacher : "Ms. Claire") + " &amp; Teri Huff (Director)") : ("Family: " + esc(activeChild.parentName || "Primary Guardian"))}</div>
                </div>
              </div>
              ${!isParent ? '<button type="button" class="btn btn-ghost btn-xs" data-open-spotlight="' + activeChild.id + '">Child Profile →</button>' : ''}
            </div>

            <div class="msg-thread-body" id="msg-thread-scroll">
              ${thread.length ? thread.map((msg) => {
                const mine = isParent ? (msg.fromRole === "parent" || msg.sender === "You") : (msg.fromRole !== "parent" && msg.sender !== "You");
                return `
                  <div class="msg-bubble ${mine ? 'from-me' : 'from-other'}">
                    <div>${esc(msg.text)}</div>
                    <div class="msg-bubble-meta">${esc(msg.sender)} · ${esc(msg.time)}</div>
                  </div>
                `;
              }).join("") : '<div style="font-size:13px;color:var(--text-muted);text-align:center;margin:auto">No messages yet. Say hello below!</div>'}
            </div>

            <form class="msg-composer" id="hub-msg-form" data-child-id="${activeChild.id}">
              <input id="hub-msg-input" class="input" style="flex:1;min-height:42px" placeholder="${isParent ? 'Message Ms. Claire or Director...' : 'Reply to ' + esc(activeChild.name.split(' ')[0]) + '\'s family...'}" value="${esc(state.msgDraft)}" autocomplete="off" />
              <button type="submit" class="btn btn-primary">Send</button>
            </form>
          ` : ""}
        </div>
      </div>
    `;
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
      localStorage.setItem(COMPLIANCE_KEY, JSON.stringify(state.compliance));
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

  function openPickupVerifyModal(studentId) {
    const st = getStudent(studentId);
    if (!st || isPendingStudent(st)) return;
    const comp = ensureChildCompliance(st);
    const firstPk = comp && comp.authorizedPickups[0] ? comp.authorizedPickups[0].id : "";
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
    render();
  }

  function completeVerifiedCheckOut(modalObj) {
    const st = getStudent(modalObj.childId);
    if (!st) return;
    const comp = ensureChildCompliance(st);
    const pk = (comp.authorizedPickups || []).find((p) => p.id === modalObj.selectedPickupId) || comp.authorizedPickups[0];
    const enteredPin = String(modalObj.pinInput || "").trim();
    if (enteredPin !== String(comp.kioskPin)) {
      modalObj.error = "4-digit Kiosk PIN does not match (expected " + comp.kioskPin + " for this family).";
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
      timelineNote: "Released to " + pkLabel + " · PIN Verified (" + comp.kioskPin + ") · Released by " + by + lateNote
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
    pushRow(["Student", "Room", "Attendance Status", "Check-In", "Check-Out", "Kiosk PIN", "Authorized Pickups", "Custody Alert"]);
    enrolledStudents().forEach((s) => {
      const comp = ensureChildCompliance(s);
      const status = s.checkedIn && !s.checkedOut ? "Checked In" : s.checkedOut ? "Checked Out" : "Not Arrived";
      const pkList = (comp.authorizedPickups || []).map((p) => p.name + " (" + p.relation + ")").join("; ");
      pushRow([s.name, s.classroomId, status, s.checkInTime || "-", s.checkOutTime || "-", comp.kioskPin, pkList, comp.custodyAlert.active ? "ACTIVE: " + comp.custodyAlert.note : "None"]);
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
    if (!childLogs.length) return "";
    const pending = childLogs.filter((r) => !r.signed);
    const itemsToShow = pending.length ? pending : childLogs.slice(0, 1);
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
              ? '<div style="text-align:right"><div style="font-weight:700;font-size:12.5px;color:#2E5A10">Signed by ' + esc(r.signedBy) + '</div><div class="mono" style="font-size:11px;color:var(--text-muted)">' + esc(r.signedAt) + '</div></div>'
              : '<button type="button" class="btn-sprout" data-sign-rn="' + r.id + '" style="min-height:46px;padding:10px 18px">✓ Acknowledge &amp; Sign</button>'}
          </div>
        </div>
      </section>
    `).join("");
  }

  function renderAdminBillingTab(executiveStrip) {
    const fams = state.compliance.billingFamilies || [];
    const totalMrr = fams.reduce((a, f) => a + (Number(f.monthlyAmount) || 0), 0);
    const activeAutopay = fams.filter((f) => f.autopayEnabled).length;
    const allLateFees = fams.reduce((acc, f) => acc.concat((f.lateFees || []).map((lf) => Object.assign({ familyName: f.familyName }, lf))), []);
    const lateFeeTotal = allLateFees.reduce((a, lf) => a + (Number(lf.amount) || 0), 0);
    const dueCount = fams.filter((f) => f.status === "Due" || (f.lateFees && f.lateFees.length > 0)).length;

    return executiveStrip + `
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
    return `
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
      parentName: "",
      parentEmail: "",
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
    render();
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
    return entry;
  }
  function removeComment(studentId, entryId) {
    const st = getStudent(studentId);
    if (!st || !st.comments) return;
    st.comments = st.comments.filter((c) => c.id !== entryId);
    refreshWinState(st);
    saveCommentStore();
  }
  function commentsFor(s, audience) {
    const list = Array.isArray(s.comments) ? s.comments : [];
    return audience === "family" ? list.filter((c) => c.visibility !== "staff" && c.category !== "Coaching") : list;
  }
  function catBadgeClass(cat) {
    return cat === "Win / Joy" ? "badge-ok" : cat === "Sensory" ? "badge-aurora" : cat === "Coaching" ? "badge-warn" : "badge-info";
  }
  function catLabel(cat) { return cat === "Win / Joy" ? "★ Win / Joy" : cat; }

  function renderHistoryList(entries, opts) {
    const o = opts || {};
    if (!entries.length) return '<div class="hist-empty">No entries yet' + (o.filter && o.filter !== "ALL" ? " in this category" : "") + '.</div>';
    return '<ol class="hist-list">' + entries.map((c, i) => `
      <li class="hist-item ${i === 0 ? 'is-latest' : ''}" data-comment-id="${esc(c.id)}" data-comment-cat="${esc(c.category)}">
        <div class="hist-meta">
          <span class="badge ${catBadgeClass(c.category)}">${esc(catLabel(c.category))}</span>
          <time class="mono hist-stamp">${esc(c.timestamp)}</time>
          ${i === 0 ? '<span class="hist-latest">Latest</span>' : ''}
        </div>
        <div class="hist-text">${esc(c.text)}</div>
        <div class="hist-author">${esc(c.author)}${c.offline ? ' · logged offline' : ''}</div>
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

        <div class="hist-scroll">${renderHistoryList(shown, { filter: f })}</div>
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
      state.loginError = "Incorrect password. Demo password is roots2026.";
      render();
      return;
    }
    state.signedIn = true;
    state.currentUser = acct;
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

  function renderSignIn() {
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
              <span class="badge badge-aurora">Rooted Inside &amp; Out · Little Roots Portal</span>
              <span class="badge badge-neutral">TN-ELDS Aligned</span>
              <span class="badge badge-neutral">White-Label Ready</span>
            </div>

            <h1 class="signin-h1">
              More than a daycare.<br/>
              <span class="grad-text">Warm daily care, visible growth.</span>
            </h1>

            <p class="signin-sub">
              A calm, Today-first portal built for modern early learning academies. Check children in, share photo moments, print this week's sheets, and celebrate visible child progress—without teachers typing a single report.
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

          <div class="role-cards-stack">
            <!-- 1. Academy Director -->
            <button type="button" class="role-card" data-demo-login="director@littleroots.demo">
              <div class="role-card-top">
                <div class="role-card-left">
                  <div class="mini-stack">
                    ${miniAvatar("./assets/avatars/mini-fox.jpg", "Teri Huff", "sz-44")}
                    ${miniAvatar("./assets/avatars/mini-bunny.jpg", "Campus", "sz-44")}
                  </div>
                  <div style="min-width:0">
                    <div class="role-card-kicker">1 · Academy Director</div>
                    <div class="role-card-title">Teri Huff</div>
                    <div class="role-card-sub">All 5 Classrooms · Live TN DHS Ratios · School KPIs</div>
                  </div>
                </div>
                <span class="badge badge-aurora">DIRECTOR →</span>
              </div>
              <div class="role-card-meta">
                <span>Command Center · 9AM Print Engine · Zero-PII Outcomes</span>
              </div>
            </button>

            <!-- 2. Lead Teacher (Highlighted!) -->
            <button type="button" class="role-card role-teacher" data-demo-login="ms.claire@littleroots.demo">
              <div class="role-card-top">
                <div class="role-card-left">
                  <div class="mini-stack">
                    ${miniAvatar("./assets/avatars/mini-sprout.jpg", "Ms. Claire Vance", "sz-44")}
                    ${miniAvatar("./assets/avatars/mini-raincoat.jpg", "Classroom 4", "sz-44")}
                  </div>
                  <div style="min-width:0">
                    <div class="role-card-kicker">2 · Lead Teacher Cockpit</div>
                    <div class="role-card-title">Ms. Claire Vance</div>
                    <div class="role-card-sub">C4 Pre-K Cockpit · ${liveTotal} Differentiated Worksheets</div>
                  </div>
                </div>
                <span class="badge badge-ok">TEACHER →</span>
              </div>
              <div class="role-card-meta">
                <span>Live C1→C5 Curriculum Hub · 2:30 PM QR Batch Scan · Floater Mode</span>
              </div>
            </button>

            <!-- 3. Parent Family View -->
            <div class="role-card" style="cursor:default;gap:9px">
              <button type="button" data-demo-login="sarah.chen@family.demo" style="background:none;border:none;padding:0;text-align:left;cursor:pointer;width:100%;color:inherit">
                <div class="role-card-top">
                  <div class="role-card-left">
                    <div class="mini-stack">
                      ${miniAvatar("./assets/avatars/mini-fox.jpg", "Maya Chen", "sz-44")}
                      ${miniAvatar("./assets/avatars/mini-bear.jpg", "Noah Chen", "sz-44")}
                    </div>
                    <div style="min-width:0">
                      <div class="role-card-kicker">3 · Parent Family View</div>
                      <div class="role-card-title">Sarah Chen</div>
                      <div class="role-card-sub">Maya (Age 4, C4) &amp; Noah (Age 2, C1) · Sibling Switcher</div>
                    </div>
                  </div>
                  <span class="badge badge-info">PARENT →</span>
                </div>
              </button>
              <div class="role-card-meta">
                <span>5-Axis Growth Radar · Completed Keepsakes · 2-Min Home Ritual</span>
                <button type="button" class="btn btn-ghost btn-xs" data-demo-login="david.brooks@family.demo" style="padding:3px 8px;height:auto">Or David Brooks (Leo · C3) →</button>
              </div>
            </div>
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

          <form id="signin-form" style="display:flex;flex-direction:column;gap:8px;padding-top:8px;border-top:1px solid var(--border)">
            <div style="font-size:11px;font-weight:600;color:var(--text-muted)">Or sign in with credentials (password: <span class="mono">roots2026</span>)</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <input id="login-email" class="input" type="email" value="${esc(state.loginEmail)}" placeholder="Email" aria-label="Email address"/>
              <input id="login-pass" class="input" type="password" value="${esc(state.loginPass)}" placeholder="Password" aria-label="Password"/>
            </div>
            ${state.loginError ? '<div style="font-size:12px;color:var(--danger);font-weight:600">' + esc(state.loginError) + '</div>' : ''}
            <button type="submit" class="btn btn-primary" style="width:100%;min-height:44px">Sign In to Portal</button>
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
      const pendCnt = pendingEnrollments().length;
      const unreadMsg = totalUnreadMessages("admin");
      navItems = [
        { id: "home",      label: "Home",                   alert: 0 },
        { id: "rooms",     label: "Rooms & Attendance",     alert: 0 },
        { id: "students",  label: "Students & Families",    alert: pendCnt },
        { id: "messaging", label: "Messaging",              alert: unreadMsg },
        { id: "learning",  label: "Learning & Curriculum",  alert: 0 },
        { id: "billing",   label: "Billing",                alert: 0 },
        { id: "reports",   label: "Reports & DHS",          alert: 0 }
      ];
    } else if (state.role === "teacher") {
      const scansLeft = Math.max(0, D.pendingBatchScans.length - state.verifiedScanIds.length);
      const unreadMsg = totalUnreadMessages("teacher");
      navItems = [
        { id: "room",     label: "My Room",             alert: 0 },
        { id: "feed",     label: "Daily Feed",          alert: 0 },
        { id: "messages", label: "Messages",            alert: unreadMsg },
        { id: "plan",     label: "Lesson Plan & Scan",  alert: scansLeft },
        { id: "students", label: "Students",            alert: 0 }
      ];
    } else {
      navItems = [
        { id: "feed",     label: "Feed",              alert: 0 },
        { id: "messages", label: "Messages",          alert: 0 },
        { id: "growth",   label: "Learning & Growth", alert: 0 },
        { id: "billing",  label: "Billing",           alert: 0 },
        { id: "family",   label: "Family & Pickup",   alert: 0 }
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

        <div class="sidebar-section">
          <div class="sidebar-label">${state.role === "admin" ? "Director" : state.role === "teacher" ? "Teacher · " + state.teacherRoomId : "Family Portal"}</div>
          ${navItems.map((it) => `
            <button type="button" class="nav-item ${activeId===it.id?'active':''}" data-nav-tab="${it.id}">
              <span class="nav-item-left"><span class="nav-dot"></span><span>${esc(it.label)}</span></span>
              ${it.alert > 0 ? '<span class="nav-badge-alert" title="' + it.alert + ' unread or needs action">' + it.alert + '</span>' : ''}
            </button>
          `).join("")}
        </div>

        ${state.role !== "parent" ? `
          <div class="sidebar-section">
            <div class="sidebar-label">Quick Room Jump</div>
            <div class="sidebar-rooms">
              ${state.classrooms.map((c) => {
                const isAct = (state.role === "teacher" && state.teacherRoomId === c.id) || (state.role === "admin" && (state.adminRoomView === c.id || (state.adminTab === "rooms" && state.adminRoomBoardId === c.id)));
                return `<button type="button" class="room-chip ${isAct?'active':''}" data-quick-room="${c.id}" title="${esc(c.name)}">${c.id}</button>`;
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
              <div class="sidebar-label" style="padding-left:2px">View As</div>
              <div class="segmented" style="width:100%;display:grid;grid-template-columns:repeat(3,1fr)">
                <button type="button" class="seg-btn ${state.role==='admin'?'active':''}" data-role="admin">Director</button>
                <button type="button" class="seg-btn ${state.role==='teacher'?'active':''}" data-role="teacher">Teacher</button>
                <button type="button" class="seg-btn ${state.role==='parent'?'active':''}" data-role="parent">Parent</button>
              </div>
            </div>
          ` : ""}

          <div class="user-pill">
            <div class="user-avatar-initial">${esc((state.currentUser ? state.currentUser.name : "LR").split(" ").map((w)=>w[0]).join("").slice(0,2))}</div>
            <div style="min-width:0;flex:1">
              <div style="font-size:12px;font-weight:700;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(state.currentUser ? state.currentUser.name : "User")}</div>
              <div style="font-size:10.5px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(state.currentUser ? (state.currentUser.role === "admin" ? "Director" : state.currentUser.role === "teacher" ? "Teacher" : "Family") : "")}</div>
            </div>
            <button type="button" class="btn btn-ghost btn-xs" id="btn-sign-out" title="Sign Out">Exit</button>
          </div>
        </div>
      </aside>
    `;
  }

  function renderTopbar() {
    const isParent = isParentSession();
    const tRoom = getClassroom(state.teacherRoomId);
    const adminLabels = {
      home: "Home",
      rooms: "Rooms & Attendance",
      students: "Students & Families",
      messaging: "Messaging",
      learning: "Learning & Curriculum",
      billing: "Billing",
      reports: "Reports & DHS"
    };
    const teacherLabels = {
      room: "My Room · " + state.teacherRoomId + (tRoom ? " " + tRoom.name : ""),
      feed: "Daily Feed · " + state.teacherRoomId,
      messages: "Messages · " + state.teacherRoomId,
      plan: "Lesson Plan & Scan",
      students: "Students · " + state.teacherRoomId
    };
    const parentLabels = {
      feed: "Daily Feed",
      messages: "Messages",
      growth: "Learning & Growth",
      billing: "Billing",
      family: "Family & Pickup"
    };

    const roleTitle = state.role === "admin"
      ? (state.adminRoomView ? "Room " + state.adminRoomView : (adminLabels[state.adminTab] || "Home"))
      : state.role === "teacher"
      ? (teacherLabels[state.teacherTab] || "My Room")
      : (parentLabels[state.parentTab] || "Feed");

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
          <input id="global-search-input" class="topbar-search" type="search" value="${esc(state.globalSearch)}" placeholder="${isParent ? 'Search your child...' : 'Search students, families, or rooms...'}" aria-label="Search students"/>
          ${hits.length ? `
            <div class="search-dropdown">
              ${hits.map((s) => `
                <button type="button" class="search-hit" data-open-spotlight="${s.id}">
                  ${miniAvatar(s.avatar, s.name, "sz-44")}
                  <div style="flex:1;min-width:0">
                    <div style="font-weight:700;font-size:12.5px">${esc(s.name)}</div>
                    <div style="font-size:11px;color:var(--text-muted)">${s.classroomId} · ${esc(s.age)} · ${esc(s.lastCare)}</div>
                  </div>
                  ${readinessBadge(s.kpi.readiness)}
                </button>
              `).join("")}
            </div>
          ` : ""}
        </div>

        <div class="topbar-right">
          ${state.role === "admin" && !isParent ? `
            <button type="button" class="btn btn-secondary btn-sm" id="btn-open-kiosk">Check-In Kiosk</button>
            <button type="button" class="btn btn-ghost btn-sm" id="btn-topbar-audit">DHS Audit</button>
          ` : ""}
          ${state.role === "teacher" && !isParent ? `
            <button type="button" class="btn-rn-quick" id="btn-topbar-rn" data-open-rn-modal="${state.teacherRoomId}">+ Incident / Med</button>
            <button type="button" class="btn topbar-photo-btn" id="btn-topbar-photo" aria-label="Share Photo">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.6"/></svg>
              <span>Share Photo</span>
            </button>
          ` : ""}
          ${state.role === "parent" ? `
            <button type="button" class="btn-sprout" id="btn-topbar-enroll" data-open-enroll="parent" style="padding:8px 14px;font-size:12.5px">+ Enroll Child</button>
          ` : ""}
          <div class="segmented" role="group" aria-label="Theme Switcher">
            ${THEME_ORDER.map((t) => `
              <button type="button" class="seg-btn ${state.theme===t?'active':''}" data-theme-set="${t}" title="${THEME_NAMES[t]}">${t==="obsidian"?"Dark":t==="frost"?"Light":"Forest"}</button>
            `).join("")}
          </div>
          ${!isParent ? `
            <button type="button" class="btn btn-ghost btn-sm" id="btn-toggle-brand-ribbon" title="Customize school branding">Brand ✎</button>
          ` : ""}
        </div>
      </header>

      ${!isParent && state.showBrandEditor ? `
        <div class="brand-ribbon">
          <span class="kicker">School Branding</span>
          <button type="button" class="btn ${state.brandMode==='littleroots'?'btn-primary':'btn-secondary'} btn-xs" data-brand="littleroots">Little Roots</button>
          <button type="button" class="btn ${state.brandMode==='oakridge'?'btn-primary':'btn-secondary'} btn-xs" data-brand="oakridge">Oakridge</button>
          <button type="button" class="btn ${state.brandMode==='custom'?'btn-primary':'btn-secondary'} btn-xs" data-brand="custom">Custom</button>
          <input id="custom-brand-input" class="input" style="height:32px;width:210px" value="${esc(state.customBrandName)}" placeholder="School name..." aria-label="Custom brand name"/>
          <div style="display:flex;gap:6px">
            ${D.customSwatches.map((sw) => `<button type="button" class="swatch ${state.customBrandAccent===sw.hex?'active':''}" style="background:${sw.hex}" data-swatch="${sw.hex}" aria-label="${sw.name}"></button>`).join("")}
          </div>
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

    const isTable = state.studentDirView === "table";

    return `
      <div class="panel">
        <div class="panel-head">
          <div>
            <div class="kicker">${showRoomFilter ? "Classrooms &amp; Kids" : "My Students"}</div>
            <div class="panel-title">Student Progress Directory (${rows.length})</div>
            <div class="panel-sub">Tap any child to open their full progress profile, notes, and growth radar</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            ${showRoomFilter ? `
              <div class="segmented">
                ${["ALL", "C1", "C2", "C3", "C4", "C5"].map((rm) => `
                  <button type="button" class="seg-btn ${state.kpiRoomFilter===rm?'active':''}" data-kpi-room="${rm}">${rm === "ALL" ? "All Rooms" : rm}</button>
                `).join("")}
              </div>
            ` : ""}
            <select class="select" id="kpi-sort-select" style="height:34px;font-size:12px" aria-label="Sort students">
              <option value="mastery" ${state.kpiSortBy==="mastery"?"selected":""}>Sort: Overall Progress</option>
              <option value="velocity" ${state.kpiSortBy==="velocity"?"selected":""}>Sort: Recent Growth</option>
              <option value="attendance" ${state.kpiSortBy==="attendance"?"selected":""}>Sort: Attendance</option>
              <option value="readiness" ${state.kpiSortBy==="readiness"?"selected":""}>Sort: Readiness</option>
            </select>
            <div class="segmented" role="group" aria-label="Directory view">
              <button type="button" class="seg-btn ${!isTable?'active':''}" data-dir-view="cards">Cards</button>
              <button type="button" class="seg-btn ${isTable?'active':''}" data-dir-view="table">Table</button>
            </div>
          </div>
        </div>

        ${!isTable ? `
          <div class="student-cards-grid">
            ${rows.map((s) => {
              const k = s.kpi;
              return `
                <button type="button" class="student-card" data-open-spotlight="${s.id}">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%">
                    <div style="display:flex;align-items:center;gap:12px;min-width:0">
                      ${miniAvatar(s.avatar, s.name, "sz-52")}
                      <div style="min-width:0">
                        <div style="font-weight:700;font-size:15px;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(s.name)}</div>
                        <div style="font-size:12px;color:var(--text-muted);margin-top:2px">${s.classroomId} · ${esc(s.age)}</div>
                      </div>
                    </div>
                    ${renderKpiRing(k.masteryIndex, 46)}
                  </div>

                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%">
                    ${readinessBadge(k.readiness)}
                    <span style="font-size:12px;font-weight:600;color:var(--ok)">${esc(k.masteryDelta)} this month</span>
                  </div>

                  <div class="student-card-stats" style="width:100%">
                    <div>
                      <div class="student-stat-lbl">Attendance</div>
                      <div class="student-stat-val">${k.attendance}%</div>
                    </div>
                    <div>
                      <div class="student-stat-lbl">Streak</div>
                      <div class="student-stat-val">${k.qrStreak} days</div>
                    </div>
                    <div>
                      <div class="student-stat-lbl">Home Nights</div>
                      <div class="student-stat-val">${k.homeEngagement}/5</div>
                    </div>
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        ` : `
          <div class="table-wrap">
            <table class="data-table kpi-dir-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Overall Progress</th>
                  <th>4 Learning Areas</th>
                  <th>Recent Growth</th>
                  <th>Attendance</th>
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
                          ${renderKpiRing(k.masteryIndex, 42)}
                          <span class="mono" style="font-size:11.5px;font-weight:700;color:var(--ok)">${esc(k.masteryDelta)}</span>
                        </div>
                      </td>
                      <td>
                        <div class="micro-bars">
                          ${[
                            { l: "LIT", v: k.domains.literacy.pct, c: "#059669" },
                            { l: "MTH", v: k.domains.math.pct,     c: "#0D9488" },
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
                          ${renderSparkline(k.velocitySeries, k.readiness === "Targeted Support" ? "#D97706" : "#059669", 68, 22)}
                          <span class="mono" style="font-size:11px;font-weight:600">${esc(k.velocity)}</span>
                        </div>
                      </td>
                      <td class="mono" style="font-weight:700">${k.attendance}%</td>
                      <td>${readinessBadge(k.readiness)}</td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        `}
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
    const totalStaff = state.classrooms.reduce((a, c) => a + c.staffCount, 0);
    const openSeats = Math.max(0, totalCap - totalPresent);
    const activeStudents = enrolledStudents();
    const totalAbsent = Math.max(0, activeStudents.length - activeStudents.filter((s) => s.checkedIn && !s.checkedOut).length);
    const revenueHeadroom = openSeats * D.orgMetrics.monthlyTuitionPerSeat;
    const watchlist = activeStudents.filter((s) => s.kpi.readiness === "Targeted Support");
    const firstName = state.currentUser ? state.currentUser.name.split(" ")[0] : "Director";

    const executiveStrip = `
      <div class="grid-4">
        <div class="kpi-tile" role="button" tabindex="0" data-nav-tab="students" style="cursor:pointer">
          <div class="kpi-top"><span class="kpi-label">Family Retention</span><span class="badge badge-ok">${D.orgMetrics.retentionDelta}</span></div>
          <div class="kpi-val">${D.orgMetrics.retentionHealthPct}%</div>
          <div class="kpi-foot"><span>Healthy · ${D.orgMetrics.retentionWatchlistCount} Check-ins</span>${renderSparkline([88, 90, 91, 93, 95, 96], "#059669", 64, 20)}</div>
        </div>
        <div class="kpi-tile" role="button" tabindex="0" data-nav-tab="reports" style="cursor:pointer">
          <div class="kpi-top"><span class="kpi-label">Open-Seat Headroom</span><span class="badge badge-info">${openSeats} DHS Seats</span></div>
          <div class="kpi-val">$${revenueHeadroom.toLocaleString()}<span style="font-size:13px;color:var(--text-muted);font-weight:500">/mo</span></div>
          <div class="kpi-foot"><span>Live TN DHS capacity headroom</span></div>
        </div>
        <div class="kpi-tile" role="button" tabindex="0" data-nav-tab="print" style="cursor:pointer">
          <div class="kpi-top"><span class="kpi-label">Weekly Rhythm</span><span class="badge badge-ok">${D.orgMetrics.curriculumFidelityDelta}</span></div>
          <div class="kpi-val">${D.orgMetrics.curriculumFidelityPct}%</div>
          <div class="kpi-foot"><span>5/5 rooms on Week 1 pace</span>${renderSparkline([84, 86, 89, 90, 92, 94], "#0D9488", 64, 20)}</div>
        </div>
        <div class="kpi-tile" role="button" tabindex="0" data-nav-tab="outcomes" style="cursor:pointer">
          <div class="kpi-top"><span class="kpi-label">Verified Outcomes</span><span class="badge badge-aurora">Zero PII</span></div>
          <div class="kpi-val">${state.researchObsCount.toLocaleString()}</div>
          <div class="kpi-foot"><span>QR-verified developmental rows</span></div>
        </div>
      </div>
    `;

    function renderAdminPrintTool() {
      const n = state.printStudentsCount;
      const inkAnnual = Math.round(n * 4.9);
      const laserAnnual = Math.round(n * 48.6);
      return `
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


    function renderAdminOpsTool() {
      const roiMonthly = Math.round(state.roiStudentsCount * 38);
      return `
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


    function renderAdminOutcomesTool() {
      return `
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
                      </div>
                    </div>
                  </div>
                  <div class="pending-card-controls">
                    <select class="select" data-place-room="${s.id}" aria-label="Select classroom for ${esc(s.name)}">
                      ${state.classrooms.map((c) => `
                        <option value="${c.id}" ${(s.recommendedRoomId || "C3") === c.id ? "selected" : ""}>${c.id} · ${esc(c.name)} (${esc(c.ageLabel)})</option>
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


    function renderAdminEnrollmentsSub() {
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





    // Tab 2: Rooms & Attendance (Live Attendance Board + Kiosk Check-In)
    if (state.adminTab === "rooms") {
      const rm = getClassroom(state.adminRoomBoardId) || state.classrooms[3];
      const rmKids = activeStudents.filter((s) => s.classroomId === rm.id);
      const cap = (rm.tnRatioMax || rm.maxRatio || 10) * rm.staffCount;
      return `
        <section class="today-hero">
          <div>
            <div class="today-eyebrow">Rooms &amp; Attendance · ${esc(formatTodayLabel())}</div>
            <h1 class="today-title">${rm.id} · ${esc(rm.name)}</h1>
            <div class="today-sub">${rm.presentCount} of ${cap} checked in · ${rm.staffCount} staff on floor · ✓ Within TN DHS ratio</div>
          </div>
          <div class="today-actions">
            <button type="button" class="btn btn-primary" id="btn-rooms-kiosk">📱 Check-In Kiosk</button>
            <button type="button" class="btn btn-secondary" data-quick-room="${rm.id}">Full Room View →</button>
          </div>
        </section>

        <div class="subnav-bar">
          <div class="subnav-pills" role="tablist" aria-label="Select room">
            ${state.classrooms.map((c) => {
              const cCap = (c.tnRatioMax || 10) * c.staffCount;
              return `<button type="button" class="subnav-pill ${c.id===rm.id?'active':''}" data-admin-room-board="${c.id}">${c.id} · ${esc(c.name.split("·").pop().trim())} (${c.presentCount}/${cCap})</button>`;
            }).join("")}
          </div>
          <span class="badge badge-ok">✓ TN DHS Ratio Compliant</span>
        </div>

        <section class="panel">
          <div class="panel-head">
            <div>
              <div class="kicker">Live Attendance Board</div>
              <div class="panel-title">${rm.id} Roster (${rmKids.length} children)</div>
              <div class="panel-sub">Tap Check In / Check Out — updates ratios, Parent Feed, and Daily Reports immediately.</div>
            </div>
          </div>
          <div class="grid-2">
            ${rmKids.map((s) => `
              <div class="roster-card-clean">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
                  <button type="button" data-open-spotlight="${s.id}" style="display:flex;align-items:center;gap:11px;background:none;border:none;padding:0;color:inherit;cursor:pointer;text-align:left">
                    ${miniAvatar(s.avatar, s.name, "sz-44")}
                    <div>
                      <div style="font-weight:700;font-size:14.5px;color:var(--text)">${esc(s.name)}</div>
                      <div style="font-size:11.5px;color:var(--text-muted)">${esc(s.age)} · ${esc(s.parentName || "Family")}</div>
                    </div>
                  </button>
                  ${s.allergy !== "None" ? '<span class="badge badge-danger">⚠ ' + esc(s.allergy) + '</span>' : '<button type="button" class="btn btn-ghost btn-xs" data-open-spotlight="' + s.id + '">Profile →</button>'}
                </div>
                ${renderAttendanceBar(s)}
              </div>
            `).join("")}
          </div>
        </section>
      `;
    }

    // Tab 3: Students & Families (Roster | Enrollments & Waitlist)
    if (state.adminTab === "students") {
      const sub = state.adminStudentsSub || "roster";
      return `
        <div class="subnav-bar">
          <div>
            <h1 class="today-title" style="font-size:23px">Students &amp; Families</h1>
            <div class="today-sub" style="margin-top:3px">Student profiles, allergies, parent contacts, and incoming enrollments.</div>
          </div>
          <div class="subnav-pills" role="tablist">
            <button type="button" class="subnav-pill ${sub==='roster'?'active':''}" data-admin-students-sub="roster">Student Roster (${activeStudents.length})</button>
            <button type="button" class="subnav-pill ${sub==='enrollments'?'active':''}" data-admin-students-sub="enrollments">
              Enrollments &amp; Waitlist ${pendingList.length > 0 ? '<span class="nav-badge-alert">' + pendingList.length + '</span>' : ''}
            </button>
          </div>
        </div>
      ` + (sub === "enrollments" ? renderAdminEnrollmentsSub() : renderTelemetryTable(activeStudents, true));
    }

    // Tab 4: Messaging (2-Way Parent & Staff Messaging + Broadcast Announcements)
    if (state.adminTab === "messaging") {
      return renderMessagingHub("admin");
    }

    // Tab 5: Learning & Curriculum (This Week's Plan | 750-Sheet Library | 9AM Print Batch)
    if (state.adminTab === "learning") {
      const sub = state.adminLearningSub || "week";
      const cur = D.curriculum || { totalLiveSheets: 750, weeks: [] };
      const wkObj = (cur.weeks || []).find((w) => w.week === 1) || { week: 1, theme: "Seeds & Sprouts", emoji: "🌱" };
      const weekPreview = ["C1", "C2", "C3", "C4", "C5"].map((rid) => getWorksheetMeta(1, rid, 1, "literacy"));
      const subBar = `
        <div class="subnav-bar">
          <div>
            <h1 class="today-title" style="font-size:23px">Learning &amp; Curriculum</h1>
            <div class="today-sub" style="margin-top:3px">This week's lesson plan, full 750-sheet library, and morning print batch.</div>
          </div>
          <div class="subnav-pills" role="tablist">
            <button type="button" class="subnav-pill ${sub==='week'?'active':''}" data-admin-learning-sub="week">This Week's Plan</button>
            <button type="button" class="subnav-pill ${sub==='library'?'active':''}" data-admin-learning-sub="library">750-Sheet Library</button>
            <button type="button" class="subnav-pill ${sub==='print'?'active':''}" data-admin-learning-sub="print">9AM Print Batch</button>
          </div>
        </div>
      `;
      if (sub === "library") return subBar + renderWorksheetsHub("admin");
      if (sub === "print") return subBar + renderAdminPrintTool();
      return subBar + `
        <section class="today-hero">
          <div>
            <div class="today-eyebrow">All 5 Classrooms · Week 1 Active</div>
            <h2 class="today-title" style="font-size:22px">${esc(wkObj.emoji || "🌱")} Week 1: ${esc(wkObj.theme)}</h2>
            <div class="today-sub">Every room teaches the same weekly theme, differentiated from Age 2 (C1) to Kindergarten (C5).</div>
          </div>
          <div class="today-actions">
            <button type="button" class="btn btn-primary" data-admin-learning-sub="print">Open 9AM Print Batch →</button>
            <button type="button" class="btn btn-secondary" data-ws-compare="1|1|literacy">Compare C1 → C5</button>
          </div>
        </section>
        <section class="week-pack-grid">
          ${weekPreview.map((card) => `
            <div class="week-pack-card">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span class="room-code-pill">${card.roomId}</span>
                <span class="badge badge-ok">Day 1 · ${esc(card.subjectLabel)}</span>
              </div>
              <div style="font-size:15px;font-weight:700;color:var(--text)">${esc(card.title)}</div>
              <div style="font-size:12px;color:var(--text-muted)">${esc(card.focus || wkObj.theme)}</div>
              <button type="button" class="btn btn-secondary btn-sm" style="margin-top:auto" data-ws-preview="${card.week}|${card.roomId}|${card.day}|${card.subjKey}">Preview &amp; Print</button>
            </div>
          `).join("")}
        </section>
      `;
    }

    // Tab 6: Billing
    if (state.adminTab === "billing") {
      return renderAdminBillingTab();
    }

    // Tab 7: Reports & DHS (TN DHS Compliance | Incident & Med Logs | Outcomes Export)
    if (state.adminTab === "reports") {
      const sub = state.adminReportsSub || "dhs";
      const subBar = `
        <div class="subnav-bar">
          <div>
            <h1 class="today-title" style="font-size:23px">Reports &amp; DHS Compliance</h1>
            <div class="today-sub" style="margin-top:3px">Licensing audit packets, RN health &amp; incident logs, and de-identified outcomes.</div>
          </div>
          <div class="subnav-pills" role="tablist">
            <button type="button" class="subnav-pill ${sub==='dhs'?'active':''}" data-admin-reports-sub="dhs">TN DHS Compliance</button>
            <button type="button" class="subnav-pill ${sub==='rn'?'active':''}" data-admin-reports-sub="rn">Incident &amp; Med Logs</button>
            <button type="button" class="subnav-pill ${sub==='outcomes'?'active':''}" data-admin-reports-sub="outcomes">Outcomes &amp; Export</button>
          </div>
        </div>
      `;
      if (sub === "rn") return subBar + renderRnWellnessPanel("ALL");
      if (sub === "outcomes") return subBar + renderAdminOutcomesTool();
      return subBar + renderAdminOpsTool();
    }

    // Tab 1 (Default): Familiar Director Home
    return `
      <section class="today-hero">
        <div>
          <div class="today-eyebrow">${esc(formatTodayLabel())} · Director Home</div>
          <h1 class="today-title">${greetingPrefix()}, ${esc(firstName)}</h1>
          <div class="today-sub">Live center snapshot across all 5 classrooms · 100% Tennessee DHS ratio compliant</div>
        </div>
        <div class="today-actions">
          <button type="button" class="btn btn-primary" id="btn-home-kiosk">📱 Check-In Kiosk</button>
          <button type="button" class="btn btn-secondary" id="btn-home-announce">📢 Announcement</button>
          <button type="button" class="btn btn-secondary" data-open-enroll="admin">+ Enroll Family</button>
          <button type="button" class="btn btn-ghost" id="btn-toggle-admin-insights">${state.adminShowInsights ? "Hide Insights ▴" : "Insights ▾"}</button>
        </div>
      </section>

      <section class="center-stats-strip" aria-label="Center Snapshot">
        <div class="stat-card-calm">
          <span class="stat-card-label">Checked In Now</span>
          <span class="stat-card-val">${totalPresent}</span>
          <span class="stat-card-sub">of ${totalCap} licensed spots</span>
        </div>
        <div class="stat-card-calm">
          <span class="stat-card-label">Absent / Not Arrived</span>
          <span class="stat-card-val">${totalAbsent}</span>
          <span class="stat-card-sub">across active roster</span>
        </div>
        <div class="stat-card-calm">
          <span class="stat-card-label">Staff On Floor</span>
          <span class="stat-card-val">${totalStaff}</span>
          <span class="stat-card-sub" style="color:var(--ok);font-weight:600">5 / 5 rooms in ratio</span>
        </div>
        <div class="stat-card-calm">
          <span class="stat-card-label">Open Seats</span>
          <span class="stat-card-val">${openSeats}</span>
          <span class="stat-card-sub">$${revenueHeadroom.toLocaleString()}/mo headroom</span>
        </div>
      </section>

      <section>
        <div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:12px;flex-wrap:wrap">
          <div>
            <h2 style="font-size:18px;font-weight:700;color:var(--text);margin:0">Live Classrooms</h2>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px">Tap any classroom to check children in, review care logs, or inspect ratios.</div>
          </div>
          <button type="button" class="btn btn-ghost btn-xs" data-nav-tab="rooms">Open Attendance Board →</button>
        </div>

        <div class="room-cards-grid">
          ${state.classrooms.map((c) => {
            const cap = (c.tnRatioMax || c.maxRatio || 10) * c.staffCount;
            const pct = Math.min(100, Math.round((c.presentCount / Math.max(1, cap)) * 100));
            const headroom = Math.max(0, cap - c.presentCount);
            return `
              <button type="button" class="room-card" data-quick-room="${c.id}">
                <div class="room-card-top">
                  <div>
                    <span class="room-code-pill">${c.id}</span>
                    <div class="room-card-name">${esc(c.name)}</div>
                    <div class="room-card-meta">${esc(c.ageLabel || c.ageBand || "")} · ${esc(c.teacher || c.leadTeacher || "")}</div>
                  </div>
                  <span class="room-card-open">Open →</span>
                </div>
                <div class="room-card-count">
                  <div class="room-card-num">${c.presentCount} <span>/ ${cap}</span></div>
                  <span style="font-size:12px;font-weight:600;color:var(--ok)">${c.staffCount} staff</span>
                </div>
                <div class="room-progress-track"><div class="room-progress-fill" style="width:${pct}%"></div></div>
                <div class="room-card-foot">
                  <span>✓ Within TN ratio</span>
                  <span>${headroom} open</span>
                </div>
              </button>
            `;
          }).join("")}
        </div>
      </section>

      ${state.adminShowInsights ? `
        <section class="insights-drawer" aria-label="Director Insights">
          <div class="insights-header">
            <div>
              <div class="kicker">Director Insights</div>
              <div class="panel-title">Academy Health &amp; Support Check-Ins</div>
            </div>
            <button type="button" class="btn btn-ghost btn-xs" id="btn-hide-admin-insights">Collapse ▴</button>
          </div>
          ${executiveStrip}
        </section>
      ` : ""}

      <section class="panel">
        <div class="panel-head">
          <div>
            <div class="kicker">Live Center Activity</div>
            <div class="panel-title">Today's Feed Across All Rooms</div>
            <div class="panel-sub">Real-time check-ins, meals, naps, potty logs, and learning moments from teachers.</div>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-nav-tab="print">9AM Print Batch</button>
        </div>
        <div class="feed-timeline">
          ${state.feedEvents.slice(0, 6).map((ev) => renderFeedCard(ev, true)).join("")}
        </div>
      </section>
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
    if (post) post.onclick = () => postPhotoDraft();
    document.querySelectorAll("[data-photo-delete]").forEach((b) => {
      b.onclick = (e) => { e.stopPropagation(); removePhoto(b.getAttribute("data-photo-delete")); };
    });
    document.querySelectorAll("[data-photo-open]").forEach((b) => {
      b.onclick = () => { state.modal = { type: "photo-lightbox", id: b.getAttribute("data-photo-open") }; render(); };
    });
    const quick = document.getElementById("btn-topbar-photo");
    if (quick) quick.onclick = () => {
      state.teacherTab = "feed"; state.teacherFeedFilter = "Photo"; state.photoScrollPending = true; state.mobileNavOpen = false; render();
    };
    if (state.photoScrollPending) {
      state.photoScrollPending = false;
      const el = document.getElementById(state.photoDraft.items.length ? "photo-draft" : "photo-studio");
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 30);
    }
  }

  function renderTeacher() {
    const room = getClassroom(state.teacherRoomId) || state.classrooms[3];
    const roomStudents = enrolledStudents().filter((s) => s.classroomId === room.id);
    const tm = D.teacherMetricsByRoom[room.id] || D.teacherMetricsByRoom.C4;
    const quietChild = getStudent(tm.quietChildId) || roomStudents[0];
    const scansLeft = Math.max(0, D.pendingBatchScans.length - state.verifiedScanIds.length);
    const cap = (room.tnRatioMax || room.maxRatio || 10) * room.staffCount;

    // Keep only selected IDs belonging to current room
    const validSelected = state.teacherSelectedIds.filter((id) => roomStudents.some((s) => s.id === id));
    if (validSelected.length !== state.teacherSelectedIds.length) state.teacherSelectedIds = validSelected;

    function renderTeacherFloaterSub() {
      const fKids = state.floaterRoomFilter === "ALL" ? state.students : state.students.filter((s) => s.classroomId === state.floaterRoomFilter);
      return `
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


    function computeCubbyCode(student, roster) {
      if (!student) return "";
      const list = (roster || (typeof allStudents === "function" ? allStudents() : D.students)).filter((s) => s.classroomId === student.classroomId);
      const idx = Math.max(1, list.findIndex((s) => s.id === student.id) + 1);
      const initials = (student.name || "").split(/[^A-Za-z]+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 3).toUpperCase() || "CH";
      return student.classroomId + "-" + initials + String(idx).padStart(2, "0");
    }

    function resolveCubbyStudent(childCode, roomHint) {
      const code = String(childCode || "").trim().toUpperCase();
      if (!code) return null;
      const roster = typeof allStudents === "function" ? allStudents() : D.students;
      const hint = String(roomHint || "").trim().toUpperCase();
      const norm = (v) => String(v || "").trim().toUpperCase();
      // 1. Direct id, cubbyCode, or short id match
      let hit = roster.find((s) => norm(s.id) === code || norm(s.id).replace(/^S-/, "") === code || norm(s.cubbyCode) === code);
      if (hit) return hit;
      // 2. Exact offline-pack cubby code match (e.g. C4-MC01)
      hit = roster.find((s) => computeCubbyCode(s, roster) === code);
      if (hit) return hit;
      // 3. Room + initials fallback (e.g. C4-MC01 -> room C4, initials MC)
      const m = code.match(/^(C[1-5])-([A-Z]{1,3})\d*$/);
      if (m) {
        const rm = m[1], ini = m[2];
        hit = roster.find((s) => norm(s.classroomId) === rm && (s.name || "").split(/[^A-Za-z]+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 3).toUpperCase() === ini);
        if (hit) return hit;
      }
      // 4. First-name fallback (scoped to roomHint when provided)
      const scoped = hint ? roster.filter((s) => norm(s.classroomId) === hint) : roster;
      hit = scoped.find((s) => norm((s.name || "").split(" ")[0]) === code) || roster.find((s) => norm((s.name || "").split(" ")[0]) === code);
      return hit || null;
    }

    function parseQrPayload(raw) {
      const text = String(raw || "").trim();
      if (!text) return null;
      const sep = text.includes("|") ? "|" : ":";
      const parts = text.split(sep).map((p) => p.trim());
      if (parts[0].toUpperCase() !== "LR") return null;
      if ((parts[1] || "").toUpperCase() === "CUBBY") {
        // LR|CUBBY|C4|C4-MC01  or  LR:CUBBY:S-MAYA
        const classroomId = parts.length >= 4 ? parts[2].toUpperCase() : "";
        const childCode = (parts.length >= 4 ? parts[3] : parts[2] || "").toUpperCase();
        const student = resolveCubbyStudent(childCode, classroomId);
        return { kind: "cubby", raw: text, classroomId: classroomId || (student ? student.classroomId : ""), childCode, student };
      }
      // LR|W1|D3|C4|LITERACY|MASTER  or  LR|W1|D3|C4|LIT|MAYA
      if (/^W\d+$/i.test(parts[1] || "") && /^D\d+$/i.test(parts[2] || "")) {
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

    function renderTeacherScanSub() {
      const lastCubby = state.lastCubbyMatch || null;
      return `
        <div class="panel panel-glow">
          <div class="panel-head">
            <div>
              <div class="kicker">2:30 PM Paper-to-Portal Pipeline</div>
              <div class="panel-title">QR Batch Scan &amp; 1-Tap Teacher Verification</div>
              <div class="panel-sub">Verifying a sheet instantly updates the child's Parent Portfolio &amp; increments the Director Research Counter</div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" id="btn-run-batch-scan">${state.batchScanStage === "ready" ? "Re-Scan Tray" : "Run 2:30 PM Batch Scan"}</button>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 12px;margin-bottom:14px;border-radius:12px;background:var(--surface-2, #F4F7F0);border:1px solid var(--border, #E2E8DC)">
            <span class="badge badge-aurora">Cubby Sticker QR</span>
            <input type="text" id="cubby-qr-input" value="${esc(state.cubbyQrDraft || "LR|CUBBY|C4|C4-MC01")}" placeholder="LR|CUBBY|C4|C4-MC01" style="flex:1;min-width:190px;padding:6px 10px;border-radius:8px;border:1px solid var(--border, #D5DFCC);font-family:monospace;font-size:12px;background:#fff" />
            <input type="text" id="master-qr-input" value="${esc(state.masterQrDraft || "LR|W1|D3|C4|LITERACY|MASTER")}" placeholder="LR|W1|D3|C4|LITERACY|MASTER" style="flex:1;min-width:210px;padding:6px 10px;border-radius:8px;border:1px solid var(--border, #D5DFCC);font-family:monospace;font-size:12px;background:#fff" />
            <button type="button" class="btn btn-primary btn-xs" id="btn-scan-cubby">Scan Cubby + Master →</button>
            ${lastCubby ? `<span style="font-size:12px;color:var(--ok, #2D6A4F);font-weight:700">Matched: ${esc(lastCubby.studentName)} (${esc(lastCubby.classroomId)} · ${esc(lastCubby.childCode)}) → auto-sorted to portfolio</span>` : ""}
          </div>

          <div class="grid-3">
            ${D.pendingBatchScans.map((sc) => {
              const st = getStudent(sc.childId);
              const verified = state.verifiedScanIds.includes(sc.id);
              return `
                <div class="roster-card" style="${verified ? 'border-color:rgba(16,245,160,0.45);background:var(--ok-soft)' : ''}">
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
                      : '<button type="button" class="btn btn-primary btn-xs" data-verify-scan="' + sc.id + '">Verify &amp; Sync →</button>'}
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }

    // Default Teacher Classroom Cockpit




    // Tab 2: Daily Feed (Brightwheel-style chronological room activity stream)
    if (state.teacherTab === "feed") {
      const f = state.teacherFeedFilter || "ALL";
      const roomFeed = state.feedEvents.filter((ev) => ev.roomId === room.id);
      const filtered = f === "ALL" ? roomFeed : roomFeed.filter((ev) => String(ev.type || "").toLowerCase().includes(f.toLowerCase()));
      return `
        <section class="today-hero">
          <div>
            <div class="today-eyebrow">${room.id} · ${esc(room.name)}</div>
            <h1 class="today-title">Today's Room Feed</h1>
            <div class="today-sub">Everything logged for ${room.id} today — automatically shared with families in real time.</div>
          </div>
          <div class="today-actions">
            <button type="button" class="btn btn-primary" data-nav-tab="room">+ Log Activity</button>
          </div>
        </section>

        <div class="feed-filter-row" role="group" aria-label="Filter room feed">
          ${["ALL", "Meal", "Nap", "Potty", "Photo", "Learning", "Joy"].map((cat) => `
            <button type="button" class="feed-chip ${f===cat?'active':''}" data-teacher-feed-filter="${cat}">${cat === "ALL" ? "All (" + roomFeed.length + ")" : cat}</button>
          `).join("")}
        </div>

        ${f === "Photo" ? renderTeacherPhotoStudio() : `
          <div class="feed-timeline">
            ${filtered.length ? filtered.map((ev) => renderFeedCard(ev, true)).join("") : '<div class="panel" style="text-align:center;color:var(--text-muted)">No ' + esc(f) + ' entries logged in ' + room.id + ' yet today.</div>'}
          </div>
          ${renderTeacherPhotoStudio()}
        `}
      `;
    }

    // Tab 3: Messages (2-way chat with room parents + Room Announcement)
    if (state.teacherTab === "messages") {
      return renderMessagingHub("teacher");
    }

    // Tab 4: Lesson Plan & Scan (This Week | 2:30 PM QR Scan | Full 750 Library | Floater Mode)
    if (state.teacherTab === "plan") {
      const sub = state.teacherPlanSub || "week";
      const cur = D.curriculum || { totalLiveSheets: 750, weeks: [] };
      const wkObj = (cur.weeks || []).find((w) => w.week === 1) || { week: 1, theme: "Seeds & Sprouts", emoji: "🌱" };
      const todaySheets = [
        getWorksheetMeta(1, room.id, 1, "literacy"),
        getWorksheetMeta(1, room.id, 1, "math"),
        getWorksheetMeta(1, room.id, 1, "discovery"),
        getWorksheetMeta(1, room.id, 2, "literacy"),
        getWorksheetMeta(1, room.id, 2, "math"),
        getWorksheetMeta(1, room.id, 2, "discovery")
      ];
      const subBar = `
        <div class="subnav-bar">
          <div>
            <h1 class="today-title" style="font-size:23px">Lesson Plan &amp; Scan</h1>
            <div class="today-sub" style="margin-top:3px">This week's ready-to-print pack, 2:30 PM QR scan, and full 750-sheet library.</div>
          </div>
          <div class="subnav-pills" role="tablist">
            <button type="button" class="subnav-pill ${sub==='week'?'active':''}" data-teacher-plan-sub="week">This Week</button>
            <button type="button" class="subnav-pill ${sub==='scan'?'active':''}" data-teacher-plan-sub="scan">
              2:30 PM QR Scan ${scansLeft > 0 ? '<span class="nav-badge-alert">' + scansLeft + '</span>' : ''}
            </button>
            <button type="button" class="subnav-pill ${sub==='library'?'active':''}" data-teacher-plan-sub="library">Full 750 Library</button>
            <button type="button" class="subnav-pill ${sub==='floater'?'active':''}" data-teacher-plan-sub="floater">Floater Mode</button>
          </div>
        </div>
      `;
      if (sub === "scan") return subBar + renderTeacherScanSub();
      if (sub === "library") return subBar + renderWorksheetsHub("teacher");
      if (sub === "floater") return subBar + renderTeacherFloaterSub();
      return subBar + `
        <section class="today-hero">
          <div>
            <div class="today-eyebrow">This Week · ${room.id} ${esc(room.name)}</div>
            <h2 class="today-title" style="font-size:22px">${esc(wkObj.emoji || "🌱")} Week ${wkObj.week}: ${esc(wkObj.theme)}</h2>
            <div class="today-sub">Ready-to-print sheets for your room this week — tap any sheet to print.</div>
          </div>
          <div class="today-actions">
            <button type="button" class="btn btn-primary" data-ws-preview="${todaySheets[0].week}|${todaySheets[0].roomId}|${todaySheets[0].day}|${todaySheets[0].subjKey}">Preview Today's Sheet</button>
            <button type="button" class="btn btn-secondary" data-teacher-plan-sub="library">Browse All 750 Sheets →</button>
          </div>
        </section>
        <section class="week-pack-grid">
          ${todaySheets.map((card) => `
            <div class="week-pack-card">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span class="badge badge-ok">Day ${card.day} · ${esc(card.subjectLabel)}</span>
                <span style="font-size:11.5px;color:var(--text-muted)">${room.id}</span>
              </div>
              <div style="font-size:15px;font-weight:700;color:var(--text)">${esc(card.title)}</div>
              <div style="font-size:12px;color:var(--text-muted)">${esc(card.focus || wkObj.theme)}</div>
              <button type="button" class="btn btn-primary btn-sm" style="margin-top:auto" data-ws-preview="${card.week}|${card.roomId}|${card.day}|${card.subjKey}">Open &amp; Print</button>
            </div>
          `).join("")}
        </section>
      `;
    }

    // Tab 5: Students
    if (state.teacherTab === "students") {
      return renderTelemetryTable(roomStudents, false);
    }

    // Tab 1 (Default): Signature Brightwheel/Procare My Room Workspace + Multi-Select Batch Logging Bar
    const selCount = state.teacherSelectedIds.length;
    const bt = state.batchLogType;

    return `
      <section class="today-hero">
        <div>
          <div class="today-eyebrow">${esc(formatTodayLabel())} · My Room</div>
          <h1 class="today-title">${room.id} · ${esc(room.name)}</h1>
          <div class="today-sub">${room.presentCount} of ${cap} present · ${esc(room.ageLabel || room.ageBand || "")} · <strong style="color:var(--ok)">✓ In TN Ratio</strong></div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:10px">
          <div class="room-switch-pills" role="group" aria-label="Switch classroom">
            ${state.classrooms.map((c) => {
              const cCap = (c.tnRatioMax || 10) * c.staffCount;
              return `<button type="button" class="room-pill-btn ${c.id === room.id ? 'active' : ''}" data-quick-room="${c.id}"><span>${c.id}</span><span class="room-pill-count">${c.presentCount}/${cCap}</span></button>`;
            }).join("")}
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <button type="button" class="btn btn-ghost btn-xs" id="btn-toggle-teacher-insights">${state.teacherShowInsights ? "Hide Insights ▴" : "Classroom Insights ▾"}</button>
          </div>
        </div>
      </section>

      <section class="nudge-card" aria-label="Sensory Ritual and Joy Nudge">
        <div class="nudge-pane">
          <div style="min-width:0">
            <div class="kicker">30s Sensory Ritual</div>
            <div style="font-size:14.5px;font-weight:700;color:var(--text);margin-top:2px">Warm Palms &amp; Sprout Stretch</div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px">Quick calm transition before table work.</div>
          </div>
          <button type="button" class="btn ${state.ritualLoggedByRoom[room.id] ? 'btn-secondary' : 'btn-primary'} btn-sm" id="btn-log-ritual" style="white-space:nowrap">
            ${state.ritualLoggedByRoom[room.id] ? '✓ Done ' + esc(state.ritualLoggedByRoom[room.id]) : 'Mark Done'}
          </button>
        </div>

        ${quietChild ? `
          <div class="nudge-pane">
            <div style="display:flex;align-items:center;gap:11px;min-width:0">
              ${miniAvatar(quietChild.avatar, quietChild.name, "sz-44")}
              <div style="min-width:0">
                <div class="kicker" style="color:var(--warn)">Gentle Joy Nudge</div>
                <div style="font-size:14px;font-weight:700;color:var(--text);margin-top:2px">${esc(quietChild.name.split(" ")[0])} hasn't had a Joy note in ${tm.quietChildDays} days</div>
              </div>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-care="${quietChild.id}|Joy" style="white-space:nowrap">Log Joy ★</button>
          </div>
        ` : ""}
      </section>

      ${state.teacherShowInsights ? `
        <section class="insights-drawer" aria-label="Classroom Insights">
          <div class="insights-header">
            <div><div class="kicker">Classroom Insights</div><div class="panel-title">Weekly Pulse &amp; Connection Status</div></div>
            <button type="button" class="btn btn-ghost btn-xs" id="btn-hide-teacher-insights">Collapse ▴</button>
          </div>
          <div class="grid-3">
            <div class="kpi-tile"><div class="kpi-top"><span class="kpi-label">14-Day Rebound</span><span class="badge badge-ok">Support Wins</span></div><div class="kpi-val">${tm.interventionClosurePct}%</div></div>
            <div class="kpi-tile"><div class="kpi-top"><span class="kpi-label">Time Saved Weekly</span><span class="badge badge-aurora">QR Scan</span></div><div class="kpi-val">${tm.adminHoursReclaimed} hrs</div></div>
            <div class="kpi-tile">
              <div class="kpi-top"><span class="kpi-label">Offline Resilience</span><span class="badge ${state.offlineMode?'badge-warn':'badge-ok'}">${state.offlineMode?'Offline':'Online'}</span></div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px">
                <span style="font-size:12px;color:var(--text-muted)">${state.offlineMode ? state.offlineQueue.length + ' queued' : 'Live family sync'}</span>
                <button type="button" class="btn btn-secondary btn-xs" id="btn-toggle-offline">${state.offlineMode ? "Reconnect" : "Test Offline"}</button>
              </div>
            </div>
          </div>
        </section>
      ` : ""}

      <section class="panel" id="teacher-roster-section">
        <div class="roster-select-toolbar">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <strong style="font-size:14px;color:var(--text)">Batch Activity Logging</strong>
            <span style="font-size:12.5px;color:var(--text-muted)">Tap children below to log Meals, Naps, Potty, Photos, or Learning in 1 tap.</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-secondary btn-xs" id="btn-select-all-present">Select All Present (${roomStudents.filter((s) => s.checkedIn && !s.checkedOut).length})</button>
            ${selCount > 0 ? '<button type="button" class="btn btn-ghost btn-xs" id="btn-clear-selected">Clear (' + selCount + ')</button>' : ''}
          </div>
        </div>

        <div class="grid-2">
          ${roomStudents.map((s) => {
            const isSel = state.teacherSelectedIds.includes(s.id);
            const all = commentsFor(s, "staff");
            return `
              <div class="roster-card-clean ${isSel ? 'is-selected' : ''}">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
                  <div style="display:flex;align-items:center;gap:10px;min-width:0">
                    <button type="button" class="roster-check-btn ${isSel ? 'checked' : ''}" data-toggle-select="${s.id}" aria-label="Select ${esc(s.name)}" aria-pressed="${isSel}">${isSel ? '✓' : ''}</button>
                    <button type="button" data-open-spotlight="${s.id}" style="display:flex;align-items:center;gap:10px;background:none;border:none;padding:0;color:inherit;cursor:pointer;text-align:left;min-width:0">
                      ${miniAvatar(s.avatar, s.name, "sz-44")}
                      <div style="min-width:0">
                        <div style="font-weight:700;font-size:14.5px;color:var(--text)">${esc(s.name)}</div>
                        <div style="font-size:11.5px;color:var(--text-muted);margin-top:1px">${esc(s.age)} · ${esc(s.lastCare)}</div>
                      </div>
                    </button>
                  </div>
                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
                    ${s.allergy !== "None" ? '<span class="badge badge-danger">⚠ ' + esc(s.allergy) + '</span>' : ''}
                    <button type="button" class="btn btn-ghost btn-xs" data-open-spotlight="${s.id}">Profile →</button>
                  </div>
                </div>

                ${renderAttendanceBar(s)}

                <div class="roster-card-actions">
                  <button type="button" class="btn btn-secondary btn-xs" data-quick-batch="${s.id}|meal">🍎 Meal</button>
                  <button type="button" class="btn btn-secondary btn-xs" data-quick-batch="${s.id}|nap">🌙 Nap</button>
                  <button type="button" class="btn btn-secondary btn-xs" data-quick-batch="${s.id}|potty">💧 Potty</button>
                  <button type="button" class="btn btn-secondary btn-xs" data-care="${s.id}|Joy">★ Joy</button>
                  <button type="button" class="btn btn-ghost btn-xs" data-open-release="${s.id}">Release</button>
                  <button type="button" class="btn btn-ghost btn-xs" data-open-history="${s.id}" style="margin-left:auto">Notes (${all.length})</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </section>

      ${selCount > 0 ? `
        <div class="batch-bar-wrap" id="batch-log-bar">
          <div class="batch-bar">
            <div class="batch-bar-top">
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                <span class="batch-count-pill">✓ ${selCount} ${selCount === 1 ? "Child" : "Children"} Selected</span>
                <div class="batch-actions-row">
                  <button type="button" class="batch-act-btn" data-batch-instant="checkin">✓ Check In</button>
                  <button type="button" class="batch-act-btn ${bt==='meal'?'active':''}" data-batch-mode="meal">🍎 Meal</button>
                  <button type="button" class="batch-act-btn ${bt==='nap'?'active':''}" data-batch-mode="nap">🌙 Nap</button>
                  <button type="button" class="batch-act-btn ${bt==='potty'?'active':''}" data-batch-mode="potty">💧 Potty</button>
                  <button type="button" class="batch-act-btn ${bt==='learning'?'active':''}" data-batch-mode="learning">🌱 Learning</button>
                  <button type="button" class="batch-act-btn ${bt==='joy'?'active':''}" data-batch-mode="joy">★ Joy</button>
                  <button type="button" class="batch-act-btn" data-nav-tab="photos">📷 Photo</button>
                  <button type="button" class="batch-act-btn" data-open-rn-modal="${room.id}">⚕ Incident</button>
                </div>
              </div>
              <button type="button" class="batch-act-btn" id="btn-batch-close" style="padding:6px 10px">✕</button>
            </div>

            ${bt === "meal" ? `
              <div class="batch-detail-drawer">
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                  <span style="font-size:11.5px;color:#94A3B8;margin-right:4px">Meal:</span>
                  ${["Breakfast", "AM Snack", "Lunch", "PM Snack"].map((mk) => `<button type="button" class="batch-chip ${state.batchMealKind===mk?'active':''}" data-batch-meal-kind="${mk}">${mk}</button>`).join("")}
                  <span style="font-size:11.5px;color:#94A3B8;margin:0 4px 0 10px">Amount:</span>
                  ${["Ate All", "Ate Most", "Ate Some", "None"].map((ma) => `<button type="button" class="batch-chip ${state.batchMealAmt===ma?'active':''}" data-batch-meal-amt="${ma}">${ma}</button>`).join("")}
                </div>
                <button type="button" class="btn btn-primary btn-sm" id="btn-submit-batch">Log ${esc(state.batchMealKind)} for ${selCount} →</button>
              </div>
            ` : bt === "nap" ? `
              <div class="batch-detail-drawer">
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                  <span style="font-size:11.5px;color:#94A3B8;margin-right:4px">Nap Status:</span>
                  ${["Fell Asleep", "Woke Up", "Resting Quietly"].map((ns) => `<button type="button" class="batch-chip ${state.batchNapState===ns?'active':''}" data-batch-nap-state="${ns}">${ns}</button>`).join("")}
                </div>
                <button type="button" class="btn btn-primary btn-sm" id="btn-submit-batch">Log Nap for ${selCount} →</button>
              </div>
            ` : bt === "potty" ? `
              <div class="batch-detail-drawer">
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
                  <span style="font-size:11.5px;color:#94A3B8;margin-right:4px">Potty / Diaper:</span>
                  ${["Wet", "BM", "Dry", "Potty Attempt"].map((pk) => `<button type="button" class="batch-chip ${state.batchPottyKind===pk?'active':''}" data-batch-potty-kind="${pk}">${pk}</button>`).join("")}
                </div>
                <button type="button" class="btn btn-primary btn-sm" id="btn-submit-batch">Log Potty for ${selCount} →</button>
              </div>
            ` : (bt === "learning" || bt === "joy") ? `
              <div class="batch-detail-drawer">
                <input id="batch-note-input" class="input" style="flex:1;min-width:220px;height:36px;background:rgba(255,255,255,0.1);color:#FFF;border-color:rgba(255,255,255,0.22)" placeholder="${bt==='learning' ? 'Describe learning moment (e.g. Counted 5 sprout cubes)...' : 'Share a quick joy note with families...'}" value="${esc(state.batchCustomNote)}" />
                <button type="button" class="btn btn-primary btn-sm" id="btn-submit-batch">Save ${bt==='learning'?'Learning':'Joy'} for ${selCount} →</button>
              </div>
            ` : ""}
          </div>
        </div>
      ` : ""}

      ${renderRnWellnessPanel(room.id)}
    `;
  }

  // ==========================================================================
  // PARENT VIEW (OURA / APPLE HEALTH / GROK PERSONAL INTELLIGENCE — STRICT ISOLATION)
  // ==========================================================================

  // ==========================================================================
  // CURRICULUM & WORKSHEETS HUB (TEACHER + ADMIN ONLY · 100% BLOCKED FOR PARENTS)
  // ==========================================================================

  function getWorksheetMeta(weekNum, roomId, dayNum, subjId) {
    const cur = D.curriculum || {};
    const weekObj = (cur.weeks || []).find((w) => w.week === weekNum) || { week: weekNum, theme: "Week " + weekNum, emoji: "🌱", verse: "", focus: [] };
    const roomObj = (cur.classroomsMeta || []).find((c) => c.id === roomId) || { id: "C4", num: 4, name: "Oaks", age: "Age 4 · Pre-K", skill: "" };
    const subjObj = (cur.subjects || []).find((s) => s.id === subjId) || { id: "literacy", label: "Literacy", qrCode: "LITERACY", accent: "#059669" };
    const dayTopic = (weekObj.focus && weekObj.focus[dayNum - 1]) || ("Day " + dayNum + " Activity");
    const tnElds = (cur.tnEldsMap && cur.tnEldsMap[roomObj.id + "|" + subjObj.id]) || "TN-ELDS";
    const mEntry = cur.manifestIndex && cur.manifestIndex[weekNum + "|" + roomObj.num + "|" + dayNum + "|" + subjObj.id];
    const file = mEntry ? "../worksheets/" + mEntry.file : "../worksheets/w" + weekNum + "/c" + roomObj.num + "-d" + dayNum + "-" + subjObj.id + ".svg";
    const qr = mEntry ? mEntry.qr : "LR|W" + weekNum + "|D" + dayNum + "|" + roomObj.id + "|" + subjObj.qrCode + "|MASTER";
    return { weekObj, roomObj, subjObj, dayTopic, tnElds, file, qr, weekNum, dayNum };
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
          ${!isRoadmap && activeWeekObj.focus && activeWeekObj.focus.length ? `
            <div class="ws-focus-pills">
              ${activeWeekObj.focus.map((f, idx) => `
                <button type="button" class="ws-focus-pill ${state.wsDay === (idx + 1) ? 'active' : ''}" data-ws-day="${idx + 1}" style="cursor:pointer">
                  Day ${idx + 1}: ${esc(f)}
                </button>
              `).join("")}
            </div>
          ` : ""}
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          <button type="button" class="btn btn-primary" data-ws-compare="${activeWeekNum}|${compareDay}|${compareSubj}">
            Compare C1 → C5 Differentiation
          </button>
          <span style="font-size:11px;color:var(--text-muted)">See Age 2 → Kindergarten side-by-side for the exact same lesson</span>
        </div>
      </div>

      <div class="ws-filters-panel">
        <div class="ws-filter-row">
          <span class="ws-filter-label">Week</span>
          <div class="ws-pill-group">
            ${liveWeeks.map((w) => {
              const wk = (cur.weeks || []).find((x) => x.week === w);
              return `<button type="button" class="ws-pill ${!isRoadmap && activeWeekNum === w ? 'active' : ''}" data-ws-week="${w}" title="${wk ? esc(wk.theme) : 'Week ' + w}">W${w}${wk ? ' · ' + esc(wk.theme.split(' ')[0].replace(/,$/, '')) : ''}</button>`;
            }).join("")}
            <button type="button" class="ws-pill ws-pill-gold ${isRoadmap ? 'active' : ''}" data-ws-week="roadmap">W${maxLiveWeek + 1}–52 Roadmap (${roadmapWeeks.length})</button>
          </div>
        </div>

        ${!isRoadmap ? `
          <div class="ws-filter-row">
            <span class="ws-filter-label">Classroom</span>
            <div class="ws-pill-group">
              ${(cur.classroomsMeta || []).map((c) => `
                <button type="button" class="ws-pill ${activeRoom.id === c.id ? 'active' : ''}" data-ws-room="${c.id}">
                  ${c.id} · ${esc(c.age)}
                </button>
              `).join("")}
            </div>
          </div>

          <div class="ws-filter-row">
            <span class="ws-filter-label">Day &amp; Subject</span>
            <div class="ws-pill-group">
              ${[1, 2, 3, 4, 5].map((d) => `
                <button type="button" class="ws-pill ${state.wsDay === d ? 'active' : ''}" data-ws-day="${d}">Day ${d}</button>
              `).join("")}
              <button type="button" class="ws-pill ${state.wsDay === 'ALL' ? 'active' : ''}" data-ws-day="ALL">All 5 Days</button>
              <span style="width:1px;background:var(--border);margin:0 4px"></span>
              <button type="button" class="ws-pill ws-pill-gold ${state.wsSubject === 'ALL' ? 'active' : ''}" data-ws-subject="ALL">All Subjects</button>
              ${(cur.subjects || []).map((s) => `
                <button type="button" class="ws-pill ws-pill-gold ${state.wsSubject === s.id ? 'active' : ''}" data-ws-subject="${s.id}">${esc(s.label)}</button>
              `).join("")}
            </div>
          </div>
        ` : ""}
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
                  <img src="${m.file}" alt="Week ${m.weekNum} ${m.roomObj.id} Day ${m.dayNum} ${esc(m.subjObj.label)} Worksheet" loading="lazy" />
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



    function renderParentPrivacySub() {
      return `
        <div class="panel">
          <div class="panel-head">
            <div>
              <div class="kicker">Family Controls</div>
              <div class="panel-title">Privacy &amp; Sharing Preferences</div>
              <div class="panel-sub">You control what appears in your private family timeline at any time</div>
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





    // Tab 2: Messages (2-Way Chat with Ms. Claire & Director)
    if (state.parentTab === "messages") {
      return renderMessagingHub("parent");
    }

    // Tab 4: Billing
    if (state.parentTab === "billing") {
      return hero + renderParentBillingTab(child);
    }

    // Tab 5: Family & Pickup (Kiosk PIN + Authorized Pickups + Privacy & Consent)
    if (state.parentTab === "family") {
      const sub = state.parentFamilySub || "pickup";
      const comp = ensureChildCompliance(child);
      return hero + `
        <div class="subnav-bar">
          <div>
            <h2 style="font-size:21px;font-weight:700;color:var(--text);margin:0">Family &amp; Pickup</h2>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px">4-digit Kiosk Check-In PIN, authorized pickup adults, and sharing preferences.</div>
          </div>
          <div class="subnav-pills" role="tablist">
            <button type="button" class="subnav-pill ${sub==='pickup'?'active':''}" data-parent-family-sub="pickup">Kiosk PIN &amp; Pickups</button>
            <button type="button" class="subnav-pill ${sub==='privacy'?'active':''}" data-parent-family-sub="privacy">Privacy &amp; Consent</button>
          </div>
        </div>
      ` + (sub === "privacy" ? renderParentPrivacySub() : `
                  <section class="panel" >
          <div class="panel-head">
            <div>
              <div class="kicker">Authorized Pickup &amp; Family Kiosk Security</div>
              <div class="panel-title">Pickup Roster &amp; 4-Digit Kiosk PIN</div>
              <div class="panel-sub">Share your 4-digit PIN only with approved pickup adults</div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
              <span class="badge badge-sprout mono" style="font-size:13px;padding:7px 12px">Kiosk PIN: ${esc(comp.kioskPin)}</span>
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
                <span class="badge badge-sprout">ID Verified</span>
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
        

      `);
    }

    // Tab 3: Learning & Growth (Progress Highlights + 5-Axis Radar + Trajectory + Then vs. Now)
    if (state.parentTab === "growth") {
      return hero + `
        <section class="parent-growth-strip" aria-label="Progress Highlights">
          <div class="growth-pill-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
              <div>
                <div class="kicker">Overall Progress</div>
                <div style="font-family:var(--font-serif);font-size:28px;font-weight:600;color:var(--text);margin-top:4px">${k.masteryIndex}%</div>
                <div style="font-size:12px;color:var(--ok);font-weight:600;margin-top:2px">${esc(k.masteryDelta)} over 30 days</div>
              </div>
              ${renderKpiRing(k.masteryIndex, 56)}
            </div>
          </div>
          <div class="growth-pill-card">
            <div class="kicker">Learning Streak</div>
            <div style="font-family:var(--font-serif);font-size:28px;font-weight:600;color:var(--text);margin-top:4px">${k.qrStreak} days</div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px">${k.attendance}% on-time · ${k.qrCompletion}% sheets complete</div>
          </div>
          <div class="growth-pill-card">
            <div class="kicker">Home Nights This Week</div>
            <div style="font-family:var(--font-serif);font-size:28px;font-weight:600;color:var(--text);margin-top:4px">${Math.min(5, k.homeEngagement + (state.homeDoneByChild[child.id] ? 1 : 0))} / 5</div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px">${esc(k.homeSchoolLift)} faster progress on active weeks</div>
          </div>
        </section>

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
      
        <div class="panel">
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
      `;
    }

    // Tab 1 (Default): Brightwheel/Procare Chronological Parent Feed
    const pf = state.parentFeedFilter || "ALL";
    const childFeed = state.feedEvents.filter((ev) => ev.childId === child.id);
    const filteredFeed = pf === "ALL" ? childFeed : childFeed.filter((ev) => feedMetaFor(ev.type).cat === pf);
    const mealCount = childFeed.filter((ev) => ev.type === "Meal").length;
    const napCount = childFeed.filter((ev) => ev.type === "Nap").length;
    const pottyCount = childFeed.filter((ev) => ev.type === "Potty").length;
    const photoCount = photosForChild(child).length;
    const msgs = parentThreadFor(child);

    return hero + `
      <section class="at-a-glance-pills" aria-label="Today at a Glance">
        <div class="glance-pill"><span class="feed-icon-badge t-meal">🍎</span><div><div class="glance-lbl">Meals Today</div><div class="glance-val">${mealCount} logged</div></div></div>
        <div class="glance-pill"><span class="feed-icon-badge t-nap">🌙</span><div><div class="glance-lbl">Nap</div><div class="glance-val">${napCount ? napCount + " update" : "Afternoon"}</div></div></div>
        <div class="glance-pill"><span class="feed-icon-badge t-potty">💧</span><div><div class="glance-lbl">Potty / Care</div><div class="glance-val">${pottyCount} logged</div></div></div>
        <div class="glance-pill"><span class="feed-icon-badge t-photo">📷</span><div><div class="glance-lbl">Photos</div><div class="glance-val">${photoCount} shared</div></div></div>
      </section>

      <div class="parent-today-grid">
        <div class="parent-stream-col">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
            <h2 style="font-size:18px;font-weight:700;color:var(--text);margin:0">Today's Timeline</h2>
            <div class="feed-filter-row" role="group" aria-label="Filter timeline">
              ${["ALL", "Photo", "Care", "Learning"].map((cat) => `
                <button type="button" class="feed-chip ${pf===cat?'active':''}" data-parent-feed-filter="${cat}">${cat === "ALL" ? "All" : cat}</button>
              `).join("")}
            </div>
          </div>

          ${pf === "ALL" || pf === "Photo" ? renderParentMoments(child) : ""}

          ${pf !== "Photo" ? `
            <div class="feed-timeline">
              ${filteredFeed.length ? filteredFeed.map((ev) => renderFeedCard(ev, false)).join("") : '<div class="panel" style="text-align:center;color:var(--text-muted)">No ' + esc(pf.toLowerCase()) + ' updates yet today.</div>'}
            </div>
          ` : ""}
        </div>

        <div class="parent-rail-col">
          <div class="panel">
            <div class="panel-head">
              <div>
                <div class="kicker">Direct Line</div>
                <div class="panel-title">Message ${esc(room ? (room.teacher || room.leadTeacher || 'Lead Teacher') : 'Lead Teacher')}</div>
              </div>
              <button type="button" class="btn btn-ghost btn-xs" data-nav-tab="messages">Full Inbox →</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;max-height:190px;overflow-y:auto;margin-bottom:10px">
              ${msgs.slice(-3).map((m) => `
                <div style="padding:9px 12px;border-radius:12px;background:var(--bg-subtle);border:1px solid var(--border);font-size:12.5px">
                  <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--text-muted);margin-bottom:2px">
                    <strong>${esc(m.sender)}</strong><span>${esc(m.time)}</span>
                  </div>
                  <div style="color:var(--text)">${esc(m.text)}</div>
                </div>
              `).join("")}
            </div>
            <form id="parent-msg-form" style="display:flex;gap:8px">
              <input id="parent-msg-input" class="input" style="flex:1;min-height:40px" placeholder="Write a quick note for ${esc(child.name.split(' ')[0])}'s teacher..." value="${esc(state.parentMsgDraft)}" />
              <button type="submit" class="btn btn-primary btn-sm">Send</button>
            </form>
          </div>

                    <div class="panel">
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
      </div>
    `;
  }

  // ==========================================================================
  // INDIVIDUAL CHILD PROGRESS SPOTLIGHT DRAWER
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
    let body = "";

    if (m.type === "kiosk") {
      const pin = String(m.pin || "");
      const matched = m.matchedKids;
      body = `
        <div class="modal" style="max-width:460px" role="dialog" aria-modal="true" aria-label="Lobby Check-In Kiosk">
          <div class="panel-head">
            <div>
              <div class="kicker">Lobby iPad Kiosk · PIN Verified</div>
              <div class="panel-title">Family Check-In / Check-Out</div>
              <div class="panel-sub">Enter your 4-digit Family PIN to sign children in or out.</div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
          </div>

          <div class="kiosk-shell">
            ${!matched ? `
              <div class="kiosk-pin-dots" aria-label="Entered PIN">
                ${[0, 1, 2, 3].map((i) => `<div class="kiosk-dot ${pin.length > i ? 'filled' : ''}">${pin.length > i ? '•' : ''}</div>`).join("")}
              </div>

              ${m.error ? '<div style="font-size:12.5px;color:var(--danger);font-weight:600">' + esc(m.error) + '</div>' : ''}

              <div class="kiosk-keypad">
                ${["1","2","3","4","5","6","7","8","9","Clear","0","⌫"].map((k) => `
                  <button type="button" class="kiosk-key" data-kiosk-key="${k}">${k}</button>
                `).join("")}
              </div>

              <div style="display:flex;flex-direction:column;align-items:center;gap:6px;margin-top:4px">
                <span style="font-size:11.5px;color:var(--text-muted)">Try a demo family PIN:</span>
                <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center">
                  <button type="button" class="btn btn-secondary btn-xs" data-kiosk-demo-pin="4821">Chen Family (4821)</button>
                  <button type="button" class="btn btn-secondary btn-xs" data-kiosk-demo-pin="7390">Brooks Family (7390)</button>
                </div>
              </div>
            ` : `
              <div style="width:100%;display:flex;flex-direction:column;gap:10px">
                <div style="display:flex;align-items:center;justify-content:space-between">
                  <span class="badge badge-ok">✓ PIN ${esc(pin)} Verified</span>
                  <button type="button" class="btn btn-ghost btn-xs" id="btn-kiosk-reset">Switch Family</button>
                </div>
                ${matched.map((kid) => {
                  const isIn = kid.checkedIn && !kid.checkedOut;
                  return `
                    <div class="switch-row" style="padding:12px 14px">
                      <div style="display:flex;align-items:center;gap:10px">
                        ${miniAvatar(kid.avatar, kid.name, "sz-44")}
                        <div>
                          <div style="font-weight:700;font-size:14px;color:var(--text)">${esc(kid.name)}</div>
                          <div style="font-size:11.5px;color:var(--text-muted)">${kid.classroomId} · ${isIn ? 'Checked In ' + esc(kid.checkInTime || '') : kid.checkedOut ? 'Checked Out ' + esc(kid.checkOutTime || '') : 'Not arrived yet'}</div>
                        </div>
                      </div>
                      <button type="button" class="btn ${isIn ? 'btn-secondary' : 'btn-primary'} btn-sm" data-kiosk-toggle="${kid.id}">
                        ${isIn ? 'Check Out' : 'Check In'}
                      </button>
                    </div>
                  `;
                }).join("")}
              </div>
            `}
          </div>
        </div>
      `;
    }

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
              <button type="button" class="btn btn-secondary btn-sm" id="btn-ws-download-svg" data-svg-url="${meta.file}" data-svg-name="LR-W${meta.weekNum}-${meta.roomObj.id}-D${meta.dayNum}-${meta.subjObj.id}.svg">Download SVG</button>
              <button type="button" class="btn btn-primary btn-sm" id="btn-trigger-print">Print Master Sheet</button>
              <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
            </div>
          </div>
          <div class="ws-preview-layout">
            <div class="ws-preview-stage">
              <img src="${meta.file}" alt="Full-size worksheet preview" />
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
                  <img src="${col.file}" alt="${col.roomObj.id} ${esc(col.subjObj.label)} preview" />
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
      const pkList = comp.authorizedPickups || [];
      body = `
        <div class="modal" role="dialog" aria-modal="true" aria-label="Authorized Pickup Verification">
          <div class="panel-head">
            <div style="display:flex;align-items:center;gap:11px">
              ${miniAvatar(st.avatar, st.name, "sz-44")}
              <div>
                <div class="panel-title">Pickup Verification · ${esc(st.name)}</div>
                <div class="panel-sub">${esc(st.classroomId)} · Select authorized adult &amp; verify 4-digit Kiosk PIN</div>
              </div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close" style="min-height:44px;min-width:44px">✕</button>
          </div>

          ${comp.custodyAlert && comp.custodyAlert.active ? `
            <div class="custody-alert-banner" role="alert">
              <span class="custody-alert-badge">CUSTODY ALERT</span>
              <div style="font-size:12.5px;line-height:1.45;font-weight:600">${esc(comp.custodyAlert.note)}</div>
            </div>
          ` : ""}

          <div style="display:flex;flex-direction:column;gap:8px">
            ${pkList.map((pk) => `
              <button type="button" class="pickup-card ${m.selectedPickupId === pk.id ? 'selected' : ''}" data-select-pickup="${esc(pk.id)}">
                <div style="display:flex;align-items:center;gap:11px;min-width:0">
                  <div class="pickup-avatar">${esc(pk.initials)}</div>
                  <div style="min-width:0">
                    <div style="font-weight:700;font-size:13.5px;color:var(--text)">${esc(pk.name)}</div>
                    <div style="font-size:11.5px;color:var(--text-muted)">${esc(pk.relation)} · ${esc(pk.phone)}</div>
                  </div>
                </div>
                <span class="badge badge-sprout">${pk.verifiedId ? 'ID Verified ✓' : 'Check ID'}</span>
              </button>
            `).join("")}
          </div>

          <div class="pin-verify-box">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
              <strong style="font-size:13px">4-Digit Family Kiosk PIN</strong>
              <span class="mono" style="font-size:11.5px;color:var(--text-muted)">Family PIN on file: ${esc(comp.kioskPin)}</span>
            </div>
            <div class="pin-input-row">
              <input id="pickup-pin-input" class="pin-input" type="text" inputmode="numeric" maxlength="4" value="${esc(m.pinInput || '')}" placeholder="••••" aria-label="4-digit Family Kiosk PIN" />
              <button type="button" class="btn btn-secondary btn-sm" id="btn-tap-verify-pin" data-fill-pin="${esc(comp.kioskPin)}" style="min-height:46px">1-Tap Verify PIN (${esc(comp.kioskPin)})</button>
            </div>
            ${m.error ? '<div style="font-size:12px;font-weight:700;color:#DC2626">' + esc(m.error) + '</div>' : ''}

            <label class="late-pickup-toggle">
              <div>
                <div style="font-weight:700;font-size:13px;color:#A8381E">Simulate Late Pickup (6:12 PM)</div>
                <div style="font-size:11.5px;color:var(--text-secondary)">Default cutoff 6:00 PM · Auto-logs 12 min · $12 late fee to Tuition Ledger</div>
              </div>
              <input type="checkbox" id="chk-simulate-late" ${m.simulateLate ? 'checked' : ''} />
            </label>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:16px;flex-wrap:wrap">
            ${state.role === "admin" ? `
              <button type="button" class="btn btn-ghost btn-xs" id="btn-toggle-custody-demo" data-toggle-custody="${st.id}" style="min-height:44px">
                ${comp.custodyAlert && comp.custodyAlert.active ? 'Clear Custody Alert' : '⚠ Add Demo Custody Alert'}
              </button>
            ` : '<span></span>'}
            <div style="display:flex;gap:8px">
              <button type="button" class="btn btn-secondary" data-close-modal style="min-height:46px">Cancel</button>
              <button type="button" class="btn-sprout" id="btn-confirm-verified-checkout" style="min-height:46px;padding:10px 18px">Confirm Check-Out ✓</button>
            </div>
          </div>
        </div>
      `;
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
              Includes timestamped <strong>Live Classroom Ratios</strong>, <strong>Daily Sign-In/Out &amp; Authorized Pickup PIN Verification</strong>, <strong>Allergy &amp; Medical Roster</strong>, <strong>Immunization Due Dates</strong>, and <strong>Signed RN Incident/Med Logs</strong>.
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
      const recRoom = recommendedRoomForAge(d.ageVal || "3");
      const recRoomObj = getClassroom(recRoom);
      body = `
        <div class="modal enroll-modal" role="dialog" aria-modal="true" aria-label="Enroll a Student">
          <div class="panel-head">
            <div>
              <div class="kicker">Little Roots Self-Enrollment</div>
              <div class="panel-title panel-title-serif">Enroll a New Student</div>
              <div class="panel-sub">Creates a working Parent Portal login and queues your child for Admin classroom placement</div>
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

              <div class="enroll-field full">
                <label for="enroll-child-age">Child Age &amp; Recommended Classroom *</label>
                <div class="enroll-age-row">
                  <select id="enroll-child-age" class="select">
                    ${Object.keys(AGE_OPTIONS).map((k) => `<option value="${k}" ${String(d.ageVal || "3") === k ? "selected" : ""}>${esc(AGE_OPTIONS[k].label)}</option>`).join("")}
                  </select>
                  <span class="enroll-room-rec" id="enroll-room-rec-pill">Recommended: ${recRoom} · ${esc(recRoomObj ? recRoomObj.name : recRoom)}</span>
                </div>
              </div>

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
                  <span class="badge badge-coral">Pending Admin Classroom Placement</span>
                  <span class="badge badge-aurora mono">${esc(st ? st.qrId : "")}</span>
                </div>
                <div style="font-size:18px;font-weight:700">${esc(st ? st.name : "Student")} <span style="font-size:13px;color:var(--text-muted);font-weight:500">· ${esc(st ? st.age : "")}</span></div>
                <div style="font-size:12px;color:var(--text-secondary)">Recommended Classroom: <strong>${esc(st ? st.recommendedRoomId : "C3")}</strong></div>
              </div>
            </div>

            <div class="enroll-creds-box">
              <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--accent-text)">Generic Parent Portal Login Created</div>
              <div class="enroll-creds-row"><span>Parent Email:</span><strong class="mono">${esc(acct.email || (st && st.parentEmail) || "")}</strong></div>
              <div class="enroll-creds-row"><span>Demo Password:</span><strong class="mono">roots2026</strong></div>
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
    if (state.role === "admin") return "admin:" + state.adminTab + ":" + state.adminStudentsSub + ":" + state.adminLearningSub + ":" + state.adminReportsSub + ":" + (state.adminRoomView || "");
    if (state.role === "teacher") return "teacher:" + state.teacherTab + ":" + state.teacherPlanSub + ":" + state.teacherRoomId;
    return "parent:" + state.parentTab + ":" + state.parentFamilySub + ":" + state.parentChildId;
  }

  function render() {
    applyThemeAndBrand();
    const app = document.getElementById("app");
    if (!state.signedIn) {
      app.innerHTML = renderSignIn();
    } else {
      const bodyHtml = state.role === "admin" ? renderAdmin() : state.role === "teacher" ? renderTeacher() : renderParent();
      app.innerHTML = `
        <div class="app-shell">
          ${renderSidebar()}
          <div class="shell-main">
            ${renderTopbar()}
            <main class="workspace">${bodyHtml}</main>
          </div>
        </div>
      `;
    }
    renderSpotlightDrawer();
    renderModal();

    const vk = currentViewKey();
    if (vk !== state.lastViewKey) {
      state.lastViewKey = vk;
      window.scrollTo(0, 0);
    }
    bindEvents();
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
    const form = document.getElementById("signin-form");
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        state.loginEmail = document.getElementById("login-email").value.trim();
        state.loginPass = document.getElementById("login-pass").value;
        signInAs(state.loginEmail, false, state.loginPass);
      };
    }

    // Navigation & Mobile Drawer
    const mobBtn = document.getElementById("btn-mobile-nav");
    if (mobBtn) mobBtn.onclick = () => { state.mobileNavOpen = !state.mobileNavOpen; render(); };
    document.querySelectorAll("[data-close-nav]").forEach((el) => { el.onclick = () => { state.mobileNavOpen = false; render(); }; });

    document.querySelectorAll("[data-nav-tab]").forEach((b) => {
      b.onclick = () => {
        const t = b.getAttribute("data-nav-tab");
        navigateToTab(state.role, t);
        state.mobileNavOpen = false;
        render();
      };
    });

    document.querySelectorAll("[data-admin-families-sub]").forEach((b) => {
      b.onclick = () => { state.adminFamiliesSub = b.getAttribute("data-admin-families-sub"); render(); };
    });
    document.querySelectorAll("[data-admin-tools-sub]").forEach((b) => {
      b.onclick = () => { state.adminToolsSub = b.getAttribute("data-admin-tools-sub"); render(); };
    });
    document.querySelectorAll("[data-teacher-more-sub]").forEach((b) => {
      b.onclick = () => { state.teacherMoreSub = b.getAttribute("data-teacher-more-sub"); render(); };
    });
    document.querySelectorAll("[data-parent-account-sub]").forEach((b) => {
      b.onclick = () => { state.parentAccountSub = b.getAttribute("data-parent-account-sub"); render(); };
    });
    document.querySelectorAll("[data-dir-view]").forEach((b) => {
      b.onclick = () => { state.studentDirView = b.getAttribute("data-dir-view"); render(); };
    });
    const toggleAdminIns = document.getElementById("btn-toggle-admin-insights");
    if (toggleAdminIns) toggleAdminIns.onclick = () => { state.adminShowInsights = !state.adminShowInsights; render(); };
    const hideAdminIns = document.getElementById("btn-hide-admin-insights");
    if (hideAdminIns) hideAdminIns.onclick = () => { state.adminShowInsights = false; render(); };
    const toggleTeacherIns = document.getElementById("btn-toggle-teacher-insights");
    if (toggleTeacherIns) toggleTeacherIns.onclick = () => { state.teacherShowInsights = !state.teacherShowInsights; render(); };
    const hideTeacherIns = document.getElementById("btn-hide-teacher-insights");
    if (hideTeacherIns) hideTeacherIns.onclick = () => { state.teacherShowInsights = false; render(); };
    const toggleFullLib = document.getElementById("btn-toggle-full-library");
    if (toggleFullLib) toggleFullLib.onclick = () => { state.teacherShowFullLibrary = !state.teacherShowFullLibrary; render(); };
    const scrollRoster = document.getElementById("btn-scroll-roster");
    if (scrollRoster) scrollRoster.onclick = () => {
      const el = document.getElementById("teacher-roster-section");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    // Admin sub-tabs & Room Attendance board
    document.querySelectorAll("[data-admin-room-board]").forEach((b) => {
      b.onclick = () => { state.adminRoomBoardId = b.getAttribute("data-admin-room-board"); render(); };
    });
    document.querySelectorAll("[data-admin-students-sub]").forEach((b) => {
      b.onclick = () => { state.adminStudentsSub = b.getAttribute("data-admin-students-sub"); render(); };
    });
    document.querySelectorAll("[data-admin-learning-sub]").forEach((b) => {
      b.onclick = () => { state.adminLearningSub = b.getAttribute("data-admin-learning-sub"); render(); };
    });
    document.querySelectorAll("[data-admin-reports-sub]").forEach((b) => {
      b.onclick = () => { state.adminReportsSub = b.getAttribute("data-admin-reports-sub"); render(); };
    });
    document.querySelectorAll("[data-teacher-plan-sub]").forEach((b) => {
      b.onclick = () => { state.teacherPlanSub = b.getAttribute("data-teacher-plan-sub"); render(); };
    });
    document.querySelectorAll("[data-parent-family-sub]").forEach((b) => {
      b.onclick = () => { state.parentFamilySub = b.getAttribute("data-parent-family-sub"); render(); };
    });

    // Kiosk Check-In Modal triggers & keypad
    ["btn-open-kiosk", "btn-home-kiosk", "btn-rooms-kiosk"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.onclick = () => openKioskModal();
    });
    const homeAnnBtn = document.getElementById("btn-home-announce");
    if (homeAnnBtn) homeAnnBtn.onclick = () => { state.adminTab = "messaging"; state.showAnnouncementComposer = true; render(); };

    function verifyKioskPin(pinStr) {
      const matches = enrolledStudents().filter((s) => String(ensureChildCompliance(s).kioskPin) === String(pinStr));
      if (matches.length) {
        state.modal.pin = pinStr;
        state.modal.matchedKids = matches;
        state.modal.error = "";
      } else {
        state.modal.pin = "";
        state.modal.matchedKids = null;
        state.modal.error = "PIN not recognized. Try 4821 (Chen) or 7390 (Brooks).";
      }
      render();
    }

    document.querySelectorAll("[data-kiosk-key]").forEach((b) => {
      b.onclick = () => {
        if (!state.modal || state.modal.type !== "kiosk") return;
        const k = b.getAttribute("data-kiosk-key");
        if (k === "Clear") { state.modal.pin = ""; state.modal.error = ""; render(); return; }
        if (k === "⌫") { state.modal.pin = (state.modal.pin || "").slice(0, -1); render(); return; }
        const next = ((state.modal.pin || "") + k).slice(0, 4);
        state.modal.pin = next;
        state.modal.error = "";
        if (next.length === 4) { verifyKioskPin(next); } else { render(); }
      };
    });
    document.querySelectorAll("[data-kiosk-demo-pin]").forEach((b) => {
      b.onclick = () => { if (state.modal && state.modal.type === "kiosk") verifyKioskPin(b.getAttribute("data-kiosk-demo-pin")); };
    });
    const kioskReset = document.getElementById("btn-kiosk-reset");
    if (kioskReset) kioskReset.onclick = () => { if (state.modal) { state.modal.pin = ""; state.modal.matchedKids = null; state.modal.error = ""; render(); } };
    document.querySelectorAll("[data-kiosk-toggle]").forEach((b) => {
      b.onclick = () => {
        const cid = b.getAttribute("data-kiosk-toggle");
        const st = getStudent(cid);
        if (!st) return;
        const isIn = st.checkedIn && !st.checkedOut;
        if (isIn) {
          checkOutStudent(cid);
          logFeedEvent([cid], "Check-In", "Checked Out via Kiosk", "Signed out with verified 4-digit Family PIN.");
          toast(st.name.split(" ")[0] + " checked out via Kiosk");
        } else {
          checkInStudent(cid);
          logFeedEvent([cid], "Check-In", "Checked In via Kiosk", "Signed in with verified 4-digit Family PIN.");
          toast(st.name.split(" ")[0] + " checked in via Kiosk");
        }
        render();
      };
    });

    // Teacher Multi-Select & Batch Activity Logging Bar
    document.querySelectorAll("[data-toggle-select]").forEach((b) => {
      b.onclick = () => {
        const id = b.getAttribute("data-toggle-select");
        if (state.teacherSelectedIds.includes(id)) {
          state.teacherSelectedIds = state.teacherSelectedIds.filter((x) => x !== id);
        } else {
          state.teacherSelectedIds = state.teacherSelectedIds.concat([id]);
        }
        render();
      };
    });
    document.querySelectorAll("[data-quick-batch]").forEach((b) => {
      b.onclick = () => {
        const parts = b.getAttribute("data-quick-batch").split("|");
        if (!state.teacherSelectedIds.includes(parts[0])) state.teacherSelectedIds = [parts[0]];
        state.batchLogType = parts[1];
        render();
      };
    });
    const selAllBtn = document.getElementById("btn-select-all-present");
    if (selAllBtn) selAllBtn.onclick = () => {
      const presentIds = enrolledStudents().filter((s) => s.classroomId === state.teacherRoomId && s.checkedIn && !s.checkedOut).map((s) => s.id);
      state.teacherSelectedIds = presentIds.length ? presentIds : enrolledStudents().filter((s) => s.classroomId === state.teacherRoomId).map((s) => s.id);
      render();
    };
    ["btn-clear-selected", "btn-batch-close"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.onclick = () => { state.teacherSelectedIds = []; state.batchLogType = null; render(); };
    });
    document.querySelectorAll("[data-batch-instant]").forEach((b) => {
      b.onclick = () => {
        const ids = state.teacherSelectedIds.slice();
        if (!ids.length) return;
        ids.forEach((cid) => checkInStudent(cid));
        logFeedEvent(ids, "Check-In", "Checked In", "Batch check-in by lead teacher.");
        toast("Checked in " + ids.length + " children");
        state.teacherSelectedIds = [];
        state.batchLogType = null;
        render();
      };
    });
    document.querySelectorAll("[data-batch-mode]").forEach((b) => {
      b.onclick = () => {
        const m = b.getAttribute("data-batch-mode");
        state.batchLogType = state.batchLogType === m ? null : m;
        render();
      };
    });
    document.querySelectorAll("[data-batch-meal-kind]").forEach((b) => { b.onclick = () => { state.batchMealKind = b.getAttribute("data-batch-meal-kind"); render(); }; });
    document.querySelectorAll("[data-batch-meal-amt]").forEach((b) => { b.onclick = () => { state.batchMealAmt = b.getAttribute("data-batch-meal-amt"); render(); }; });
    document.querySelectorAll("[data-batch-nap-state]").forEach((b) => { b.onclick = () => { state.batchNapState = b.getAttribute("data-batch-nap-state"); render(); }; });
    document.querySelectorAll("[data-batch-potty-kind]").forEach((b) => { b.onclick = () => { state.batchPottyKind = b.getAttribute("data-batch-potty-kind"); render(); }; });
    const batchNoteInp = document.getElementById("batch-note-input");
    if (batchNoteInp) batchNoteInp.oninput = (e) => { state.batchCustomNote = e.target.value; };
    const submitBatchBtn = document.getElementById("btn-submit-batch");
    if (submitBatchBtn) submitBatchBtn.onclick = () => {
      const ids = state.teacherSelectedIds.slice();
      if (!ids.length) return;
      const bt = state.batchLogType;
      if (bt === "meal") {
        logFeedEvent(ids, "Meal", state.batchMealKind + " · " + state.batchMealAmt, "Logged for " + ids.length + " " + (ids.length === 1 ? "child" : "children") + " in " + state.teacherRoomId + ".");
        toast("Logged " + state.batchMealKind + " (" + state.batchMealAmt + ") for " + ids.length + " children");
      } else if (bt === "nap") {
        logFeedEvent(ids, "Nap", "Nap · " + state.batchNapState, "Rest time update from " + state.teacherRoomId + ".");
        toast("Logged Nap (" + state.batchNapState + ") for " + ids.length + " children");
      } else if (bt === "potty") {
        logFeedEvent(ids, "Potty", "Potty · " + state.batchPottyKind, "Care log recorded in " + state.teacherRoomId + ".");
        toast("Logged Potty (" + state.batchPottyKind + ") for " + ids.length + " children");
      } else if (bt === "learning" || bt === "joy") {
        const txt = (state.batchCustomNote || "").trim() || (bt === "learning" ? "Hands-on classroom discovery activity" : "Wonderful classroom joy moment!");
        logFeedEvent(ids, bt === "learning" ? "Learning" : "Joy", bt === "learning" ? "Learning Moment" : "Joy Note", txt);
        ids.forEach((cid) => logComment(cid, bt === "learning" ? "Progress" : "Win / Joy", txt));
        toast("Shared " + (bt === "learning" ? "Learning Moment" : "Joy Note") + " for " + ids.length + " children");
      }
      state.batchCustomNote = "";
      state.batchLogType = null;
      state.teacherSelectedIds = [];
      render();
    };

    // Feed filter chips
    document.querySelectorAll("[data-teacher-feed-filter]").forEach((b) => {
      b.onclick = () => { state.teacherFeedFilter = b.getAttribute("data-teacher-feed-filter"); render(); };
    });
    document.querySelectorAll("[data-parent-feed-filter]").forEach((b) => {
      b.onclick = () => { state.parentFeedFilter = b.getAttribute("data-parent-feed-filter"); render(); };
    });

    // 2-Way Messaging Hub & Broadcast Announcements
    document.querySelectorAll("[data-msg-select]").forEach((b) => {
      b.onclick = () => {
        const cid = b.getAttribute("data-msg-select");
        state.activeMsgChildId = cid;
        state.unreadByChild[cid] = 0;
        render();
      };
    });
    const hubInp = document.getElementById("hub-msg-input");
    if (hubInp) hubInp.oninput = (e) => { state.msgDraft = e.target.value; };
    const hubForm = document.getElementById("hub-msg-form");
    if (hubForm) {
      hubForm.onsubmit = (e) => {
        e.preventDefault();
        const cid = hubForm.getAttribute("data-child-id");
        const inp = document.getElementById("hub-msg-input");
        const txt = inp ? inp.value.trim() : state.msgDraft.trim();
        if (!txt) return;
        sendThreadMessage(cid, txt, state.role);
        state.msgDraft = "";
        toast("Message sent");
        render();
      };
    }
    const toggleAnn = document.getElementById("btn-toggle-ann-composer");
    if (toggleAnn) toggleAnn.onclick = () => { state.showAnnouncementComposer = !state.showAnnouncementComposer; render(); };
    const cancelAnn = document.getElementById("btn-cancel-ann");
    if (cancelAnn) cancelAnn.onclick = () => { state.showAnnouncementComposer = false; render(); };
    const annTarget = document.getElementById("ann-target-select");
    if (annTarget) annTarget.onchange = (e) => { state.annTarget = e.target.value; };
    const annTitle = document.getElementById("ann-title-input");
    if (annTitle) annTitle.oninput = (e) => { state.annTitle = e.target.value; };
    const annBody = document.getElementById("ann-body-input");
    if (annBody) annBody.oninput = (e) => { state.annBody = e.target.value; };
    const annForm = document.getElementById("announcement-form");
    if (annForm) {
      annForm.onsubmit = (e) => {
        e.preventDefault();
        const tgt = (document.getElementById("ann-target-select") || {}).value || "ALL";
        const ttl = (document.getElementById("ann-title-input") || {}).value || "";
        const bdy = (document.getElementById("ann-body-input") || {}).value || "";
        const count = sendBroadcastAnnouncement(tgt, ttl, bdy);
        if (count > 0) {
          state.annTitle = "";
          state.annBody = "";
          state.showAnnouncementComposer = false;
          toast("Announcement sent to " + count + " families");
          render();
        }
      };
    }


    document.querySelectorAll("[data-quick-room]").forEach((b) => {
      b.onclick = () => {
        const rm = b.getAttribute("data-quick-room");
        if (state.role === "teacher") { state.teacherRoomId = rm; if (state.teacherTab === "more" && state.teacherMoreSub === "floater") state.teacherTab = "today"; }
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

    const signOutBtn = document.getElementById("btn-sign-out");
    if (signOutBtn) signOutBtn.onclick = () => { state.signedIn = false; state.currentUser = null; state.spotlightChildId = null; render(); };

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
      b.onclick = () => { state.adminRoomView = null; state.adminTab = state.adminRoomReturnTab || "today"; render(); };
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
    if (runScanBtn) runScanBtn.onclick = () => { state.batchScanStage = "ready"; toast("2:30 PM Batch Tray scanned — " + D.pendingBatchScans.length + " sheets ready for 1-tap verification"); render(); };

    const scanCubbyBtn = document.getElementById("btn-scan-cubby");
    if (scanCubbyBtn) scanCubbyBtn.onclick = () => {
      const cubbyVal = (document.getElementById("cubby-qr-input")?.value || "").trim();
      const masterVal = (document.getElementById("master-qr-input")?.value || "").trim();
      state.cubbyQrDraft = cubbyVal;
      state.masterQrDraft = masterVal;
      const cubby = parseQrPayload(cubbyVal);
      const sheet = parseQrPayload(masterVal);
      if (!cubby || cubby.kind !== "cubby" || !cubby.student) {
        toast("Unrecognized cubby sticker QR — expected LR|CUBBY|C4|C4-MC01");
        return;
      }
      const st = cubby.student;
      const subjLabel = sheet && sheet.subject ? sheet.subject : "LITERACY";
      const scanId = "scan-cubby-" + st.id + "-" + (sheet ? "w" + sheet.week + "d" + sheet.day : "w1d1");
      if (!D.pendingBatchScans.some((x) => x.id === scanId)) {
        D.pendingBatchScans.unshift({
          id: scanId,
          childId: st.id,
          classroomId: st.classroomId,
          qrCode: cubby.raw,
          subject: (sheet ? "W" + sheet.week + " D" + sheet.day + " · " : "") + subjLabel + " (Cubby Sticker)",
          aiConfidence: 0.99,
          defaultSupport: "Independent",
          suggestedNote: "Routed via cubby sticker " + cubby.childCode + (sheet ? " + Master sheet " + sheet.raw : "") + "."
        });
      }
      state.lastCubbyMatch = { studentName: st.name, classroomId: st.classroomId, childCode: cubby.childCode };
      state.batchScanStage = "ready";
      toast("Cubby QR " + cubby.childCode + " matched " + st.name + " (" + st.classroomId + ") — ready to verify");
      render();
    };

    document.querySelectorAll("[data-verify-scan]").forEach((b) => {
      b.onclick = () => {
        const id = b.getAttribute("data-verify-scan");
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
    document.querySelectorAll("[data-parent-child]").forEach((b) => { b.onclick = () => { state.parentChildId = b.getAttribute("data-parent-child"); state.historyShowAll = false; state.mobileNavOpen = false; render(); }; });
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
        parentThreadFor(child).push({ time: formatStamp(new Date()), sender: "You", text: txt });
        state.parentMsgDraft = "";
        toast("Message sent to classroom teacher");
        render();
      };
    }

    // Curriculum & Worksheets Hub filters & modals (Teacher + Admin only)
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
        const url = dlSvgBtn.getAttribute("data-svg-url");
        const name = dlSvgBtn.getAttribute("data-svg-name") || "worksheet.svg";
        try {
          const resp = await fetch(url);
          if (!resp.ok) throw new Error("HTTP " + resp.status);
          const svgText = await resp.text();
          downloadFile(name, svgText, "image/svg+xml;charset=utf-8");
          toast("Downloaded " + name);
        } catch (err) {
          toast("Could not download SVG (" + (err && err.message ? err.message : "network") + ")");
        }
      };
    }

    // Modals
    document.querySelectorAll("[data-open-modal]").forEach((b) => { b.onclick = () => { state.modal = { type: b.getAttribute("data-open-modal") }; render(); }; });
    document.querySelectorAll("[data-open-release]").forEach((b) => { b.onclick = () => openPickupVerifyModal(b.getAttribute("data-open-release")); });
    document.querySelectorAll("[data-close-modal]").forEach((b) => { b.onclick = () => { state.modal = null; render(); }; });
    document.querySelectorAll("[data-confirm-release]").forEach((b) => {
      b.onclick = () => {
        const [sid, who] = b.getAttribute("data-confirm-release").split("|");
        const st = getStudent(sid);
        state.modal = null;
        toast("Safe Release verified for " + (st ? st.name : "child") + " to " + who);
        render();
      };
    });
    const trigPrint = document.getElementById("btn-trigger-print");
    if (trigPrint) trigPrint.onclick = () => window.print();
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
        const rec = recommendedRoomForAge(e.target.value);
        const recObj = getClassroom(rec);
        const pill = document.getElementById("enroll-room-rec-pill");
        if (pill) pill.textContent = "Recommended: " + rec + " · " + (recObj ? recObj.name : rec);
      };
    }

    document.querySelectorAll("[data-pick-avatar]").forEach((b) => {
      b.onclick = () => {
        state.enrollDraft.avatar = b.getAttribute("data-pick-avatar");
        document.querySelectorAll("[data-pick-avatar]").forEach((x) => x.classList.toggle("active", x === b));
      };
    });

    const enrollForm = document.getElementById("enroll-student-form");
    if (enrollForm) {
      enrollForm.onsubmit = (e) => {
        e.preventDefault();
        const getVal = (id) => { const el = document.getElementById(id); return el ? el.value : ""; };
        const res = submitEnrollment({
          parentName: getVal("enroll-parent-name"),
          parentEmail: getVal("enroll-parent-email"),
          phone: getVal("enroll-phone"),
          emergencyContact: getVal("enroll-emergency"),
          childName: getVal("enroll-child-name"),
          ageVal: getVal("enroll-child-age"),
          allergy: getVal("enroll-allergy"),
          avatar: state.enrollDraft.avatar
        });
        if (res.error) {
          state.enrollDraft.error = res.error;
          render();
          return;
        }
        state.modal = { type: "enroll-confirm", studentId: res.student.id, account: res.account };
        toast("Enrollment submitted for " + res.student.name);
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
        state.adminTab = "today";
        state.adminRoomView = null;
        signInAs("director@littleroots.demo");
      };
    }

    document.querySelectorAll("[data-approve-enroll]").forEach((b) => {
      b.onclick = () => {
        const sid = b.getAttribute("data-approve-enroll");
        const sel = document.querySelector('[data-place-room="' + sid + '"]');
        const roomId = sel ? sel.value : "C3";
        approveEnrollment(sid, roomId);
        render();
      };
    });

    document.querySelectorAll("[data-check-in]").forEach((b) => {
      b.onclick = () => {
        checkInStudent(b.getAttribute("data-check-in"));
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
      b.onclick = () => signRnReport(b.getAttribute("data-sign-rn"));
    });

    document.querySelectorAll("[data-select-pickup]").forEach((b) => {
      b.onclick = () => {
        if (state.modal && state.modal.type === "pickup-verify") {
          state.modal.selectedPickupId = b.getAttribute("data-select-pickup");
          render();
        }
      };
    });
    const pinInput = document.getElementById("pickup-pin-input");
    if (pinInput) {
      pinInput.oninput = (e) => {
        if (state.modal && state.modal.type === "pickup-verify") {
          state.modal.pinInput = e.target.value.replace(/[^0-9]/g, "").slice(0, 4);
          state.modal.error = "";
        }
      };
    }
    const tapPinBtn = document.getElementById("btn-tap-verify-pin");
    if (tapPinBtn) {
      tapPinBtn.onclick = () => {
        if (state.modal && state.modal.type === "pickup-verify") {
          state.modal.pinInput = tapPinBtn.getAttribute("data-fill-pin") || "";
          state.modal.error = "";
          render();
        }
      };
    }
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
          completeVerifiedCheckOut(state.modal);
        }
      };
    }
    const toggleCustodyBtn = document.getElementById("btn-toggle-custody-demo");
    if (toggleCustodyBtn) {
      toggleCustodyBtn.onclick = () => {
        const st = getStudent(toggleCustodyBtn.getAttribute("data-toggle-custody"));
        if (!st) return;
        const comp = ensureChildCompliance(st);
        comp.custodyAlert.active = !comp.custodyAlert.active;
        if (comp.custodyAlert.active && !comp.custodyAlert.note) {
          comp.custodyAlert.note = "Custody Restriction on File: Only listed parents may pick up. Verify photo ID and call Director if an unlisted adult arrives.";
        }
        saveComplianceStore();
        toast(comp.custodyAlert.active ? "Custody Alert activated for " + st.name : "Custody Alert cleared for " + st.name);
        render();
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
        if (state.modal && state.modal.type === "rn-incident") submitRnModal(state.modal);
      };
    }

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
        toast("Autopay method updated to " + method);
        render();
      };
    });

  }

  // Close drawer/modal on Escape
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (state.modal) { state.modal = null; render(); }
      else if (state.spotlightChildId) { state.spotlightChildId = null; render(); }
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
