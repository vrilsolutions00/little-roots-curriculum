// ============================================================================
// Little Roots OS — Full-Functioning White-Label Childcare OS (Pass #2)
// ============================================================================

(function () {
  const D = window.LR_DATA;
  const PREFS_KEY = "lr_os_prefs_v2";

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
        customBrandAccent: state.customBrandAccent
      }));
    } catch (_) {}
  }

  const saved = loadPrefs();
  const urlParams = new URLSearchParams(window.location.search);
  const urlDemo = urlParams.get("demo") === "1";
  const urlPresent = urlParams.get("present") === "1";

  // Parents only get presenter controls when the presenter explicitly opens ?present=1.
  function isParentSession() {
    return !!(state.signedIn && state.currentUser && state.currentUser.role === "parent" && !urlPresent);
  }

  const THEME_ORDER = ["botanical", "midnight", "nordic"];
  const THEME_NAMES = { botanical: "Botanical", midnight: "Midnight", nordic: "Nordic" };

  const state = {
    theme: saved.theme || "botanical",
    brandMode: saved.brandMode || "littleroots",
    customBrandName: saved.customBrandName || "Willow Creek Academy",
    customBrandAccent: saved.customBrandAccent || "#2D6A4F",
    showPresenter: urlDemo,
    showBrandEditor: false,

    // Auth & View
    signedIn: false,
    currentUser: null,
    role: "admin",
    loginEmail: "director@littleroots.demo",
    loginPass: "roots2026",
    loginError: "",
    lastViewKey: "",

    // Admin
    adminTab: "command",
    campusMode: "flagship",
    printColorMode: "color",
    printStudentsCount: 54,
    roiStudentsCount: 72,
    exportPreviewMode: "none",
    allergyFilter: "",

    // Teacher & Floater
    teacherRoomId: "C4",
    floaterMode: false,
    floaterRoomFilter: "ALL",
    offlineMode: false,
    offlineQueue: [],
    batchScanStage: "idle",
    verifiedScanIds: [],
    scanSupportOverrides: {},
    videoWeekIdx: 0,

    // Parent
    parentChildId: "s-maya",
    trendRange: "6",
    trendDomain: "all",
    activeMilestoneIdx: 0,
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

    // Live Data Clones
    classrooms: JSON.parse(JSON.stringify(D.classrooms)),
    students: JSON.parse(JSON.stringify(D.students)),
    researchObsCount: 1842,
    researchEvents: JSON.parse(JSON.stringify(D.researchSampleEvents)),
    activityPulse: [
      { time: "2:12 PM", room: "C3", text: "Ms. Rachel verified 9 literacy sheets · Synced to families" },
      { time: "1:40 PM", room: "C2", text: "Ms. Brianna completed 30s Raindrop Finger Tap ritual" },
      { time: "11:55 AM", room: "C4", text: "12/12 lunch logs recorded in under 18 seconds" },
      { time: "9:02 AM", room: "All", text: "54 personalized 9:00 AM daily sheets printed (Ink-Tank Hybrid)" }
    ],
    releaseLogs: [
      { time: "12:15 PM", child: "Elijah Brooks (C4)", pickedUpBy: "Rachel Brooks (Mom)", releasedBy: "Ms. Claire", status: "Authorized" }
    ],

    // Modals & Tour
    modal: null,
    b2bShowForm: false,
    b2bSubmitted: false,
    tourStep: -1
  };

  const TOUR_STEPS = [
    {
      title: "1. White-Label & Live Themes",
      body: "Flip between Botanical, Midnight, and Nordic themes—or click Custom ✎ to re-skin the entire OS with any prospect school's name and accent color live.",
      action: () => { state.showPresenter = true; }
    },
    {
      title: "2. Admin Command & TN DHS Ratios",
      body: "Directors monitor all 5 classrooms against real Tennessee DHS ratios (1:7 up to 1:16), dispatch floaters in 1 tap, and export an instant TN Licensing Packet.",
      action: () => { signInAs("director@littleroots.demo", true); state.showPresenter = true; state.adminTab = "command"; }
    },
    {
      title: "3. Teacher Classroom Focus & Offline Mode",
      body: "Teachers see 1-tap care logging with Undo, Top 3 classroom takeaways plus calm Outlier Watch (±1.5 SD), Floater coverage, and an Offline Mode queue.",
      action: () => { signInAs("ms.claire@littleroots.demo", true); state.showPresenter = true; state.floaterMode = false; }
    },
    {
      title: "4. Live 2:30 PM Batch Scan → Verify",
      body: "Run the batch scan, pick Independent / Light Prompt / Hand-over-Hand in 1 tap, and click Verify & Sync. That sheet publishes live to the Parent view AND increments Admin's research count!",
      action: () => { signInAs("ms.claire@littleroots.demo", true); state.showPresenter = true; state.floaterMode = false; state.batchScanStage = "ready"; }
    },
    {
      title: "5. Parent Growth Trends & Then vs. Now",
      body: "Parents see warm 6/12-week trajectory curves, side-by-side Then vs. Now physical work, printable 2-minute Tonight at Home sheets, and working privacy switches—scoped strictly to their own children.",
      action: () => { signInAs("sarah.chen@family.demo", true); state.showPresenter = urlPresent; }
    },
    {
      title: "6. Publishable Science Backend",
      body: "Under Outcomes & Coaching, directors view supportive (never ranked) teacher coaching cues and preview a zero-PII, salted SHA-256 de-identified research export.",
      action: () => { signInAs("director@littleroots.demo", true); state.showPresenter = true; state.adminTab = "outcomes"; state.exportPreviewMode = "table"; }
    }
  ];

  // ==========================================================================
  // Helpers & WCAG Luminance Contrast Engine
  // ==========================================================================
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function hexToRgb(hex) {
    const clean = (hex || "#2D6A4F").replace("#", "");
    const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
    const n = parseInt(full, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function relLuminance(hex) {
    const [r, g, b] = hexToRgb(hex).map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function contrastRatio(hex1, hex2) {
    const l1 = relLuminance(hex1);
    const l2 = relLuminance(hex2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function contrastTextFor(bgHex) {
    return contrastRatio(bgHex, "#FFFFFF") >= 4.5 ? "#FFFFFF" : "#052014";
  }

  let toastTimer = null;
  function toast(msg, undoFn) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    if (toastTimer) clearTimeout(toastTimer);
    root.innerHTML = "";
    const el = document.createElement("div");
    el.className = "toast";
    const span = document.createElement("span");
    span.textContent = msg;
    el.appendChild(span);
    if (typeof undoFn === "function") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "toast-undo";
      btn.textContent = "Undo";
      btn.onclick = () => {
        if (toastTimer) clearTimeout(toastTimer);
        root.innerHTML = "";
        undoFn();
      };
      el.appendChild(btn);
    }
    root.appendChild(el);
    toastTimer = setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.2s ease";
      setTimeout(() => { if (el.parentNode) el.remove(); }, 220);
    }, undoFn ? 5000 : 2800);
  }

  function getBrand() {
    if (state.brandMode === "custom") {
      const stop = new Set(["the", "of", "and", "&", "for", "at", "in"]);
      const words = (state.customBrandName || "Custom Academy")
        .trim()
        .split(/\s+/)
        .filter((w) => w && !stop.has(w.toLowerCase()));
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
    const isCustomBrand = state.brandMode === "custom" || state.brandMode === "oakridge";
    if (isCustomBrand) {
      const fg = contrastTextFor(brand.accent);
      document.documentElement.style.setProperty("--accent", brand.accent);
      document.documentElement.style.setProperty("--accent-hover", brand.accent);
      document.documentElement.style.setProperty("--accent-fg", fg);
      document.documentElement.style.setProperty("--accent-text", state.theme === "midnight" ? "#E2E8F0" : brand.accent);
      document.documentElement.style.setProperty("--accent-soft", state.theme === "midnight" ? "rgba(255,255,255,0.13)" : brand.accent + "1A");
    } else {
      document.documentElement.style.removeProperty("--accent");
      document.documentElement.style.removeProperty("--accent-hover");
      document.documentElement.style.removeProperty("--accent-fg");
      document.documentElement.style.removeProperty("--accent-text");
      document.documentElement.style.removeProperty("--accent-soft");
    }
    document.title = brand.name + " — Early Learning OS";
    savePrefs();
  }

  function getStudent(id) { return state.students.find((s) => s.id === id); }
  function parentThreadFor(child) {
    if (!state.parentMessagesByChild[child.id]) state.parentMessagesByChild[child.id] = [];
    return state.parentMessagesByChild[child.id];
  }
  function getClassroom(id) { return state.classrooms.find((c) => c.id === id); }

  function stageLabel(n) {
    if (n >= 4) return "Ready for Next";
    if (n >= 3) return "Steady";
    if (n >= 2) return "Practicing";
    return "Exploring";
  }

  function allowedParentChildIds() {
    if (state.currentUser && state.currentUser.role === "parent" && Array.isArray(state.currentUser.childIds)) {
      return state.currentUser.childIds;
    }
    return ["s-maya", "s-noah"];
  }

  function signInAs(email, silent) {
    const acct = D.demoAccounts.find((a) => a.email.toLowerCase() === email.toLowerCase());
    if (!acct) {
      state.loginError = "Demo account not found. Use one of the 1-click demo logins below.";
      render();
      return;
    }
    state.signedIn = true;
    state.currentUser = acct;
    state.role = acct.role;
    state.loginError = "";
    state.showPresenter = urlDemo || urlPresent;
    state.showBrandEditor = false;
    if (acct.classroomId) state.teacherRoomId = acct.classroomId;
    if (acct.childId) state.parentChildId = acct.childId;
    if (!silent) toast("Signed in as " + acct.name);
    render();
  }

  function renderSparkline(pts, color, w = 88, h = 24) {
    const min = Math.min(...pts) - 4;
    const max = Math.max(...pts) + 4;
    const coords = pts.map((v, i) => {
      const x = (i / Math.max(1, pts.length - 1)) * (w - 6) + 3;
      const y = h - 3 - ((v - min) / Math.max(1, max - min)) * (h - 6);
      return [x.toFixed(1), y.toFixed(1)];
    });
    const d = coords.map((p, i) => (i === 0 ? "M" : "L") + p[0] + "," + p[1]).join(" ");
    const last = coords[coords.length - 1];
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;overflow:visible" aria-hidden="true">
      <path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="${last[0]}" cy="${last[1]}" r="2.8" fill="${color}" />
    </svg>`;
  }

  function renderQrSvg(code, size = 54) {
    let hash = 0;
    for (let i = 0; i < code.length; i++) hash = ((hash << 5) - hash + code.charCodeAt(i)) | 0;
    const cells = [];
    const n = 11;
    const s = size / n;
    const finder = (ox, oy) => {
      cells.push(`<rect x="${ox*s}" y="${oy*s}" width="${3*s}" height="${3*s}" fill="#161B18"/>`);
      cells.push(`<rect x="${(ox+0.6)*s}" y="${(oy+0.6)*s}" width="${1.8*s}" height="${1.8*s}" fill="#FFF"/>`);
      cells.push(`<rect x="${(ox+1)*s}" y="${(oy+1)*s}" width="${s}" height="${s}" fill="#161B18"/>`);
    };
    finder(0, 0); finder(n - 3, 0); finder(0, n - 3);
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const inFinder = (x < 4 && y < 4) || (x >= n - 4 && y < 4) || (x < 4 && y >= n - 4);
        if (inFinder) continue;
        const bit = ((hash ^ (x * 37 + y * 91)) >>> ((x + y) % 7)) & 1;
        if (bit) cells.push(`<rect x="${(x*s).toFixed(1)}" y="${(y*s).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" fill="#161B18"/>`);
      }
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="background:#fff;padding:2px;border:1px solid #d4d0c5;border-radius:4px" aria-hidden="true">${cells.join("")}</svg>`;
  }

  // Age-2 toddler: big-grip dot-dauber inside big sprout circles
  function renderToddlerDauberSvg(kind) {
    const circles = [[40, 60], [90, 60], [140, 60]];
    const ring = circles.map(([x, y]) => `
      <circle cx="${x}" cy="${y}" r="19" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="3 2"/>
      <path d="M${x} ${y + 19} C${x - 3} ${y + 25} ${x + 3} ${y + 28} ${x} ${y + 31}" fill="none" stroke="#7BAE8C" stroke-width="1.6" stroke-linecap="round"/>
    `).join("");
    if (kind === "then") {
      const dots = [[22, 36], [58, 88], [72, 30], [104, 86], [126, 34], [160, 86], [18, 80], [166, 44], [66, 64], [112, 52]];
      return `<svg viewBox="0 0 180 112" style="width:100%;height:auto;display:block;background:#FAF9F6;border:1px solid #D5CFC2;border-radius:6px" role="img" aria-label="Week 1 toddler dot-dauber work: wide-arm dots scattered around the sprout circles">
        <text x="14" y="18" font-size="8" fill="#334155" font-family="Inter,sans-serif" font-weight="700">WEEK 1 · BIG-GRIP DOT DAUBER</text>
        ${ring}
        ${dots.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${4 + (i % 3)}" fill="#5C9A72" opacity="0.72"/>`).join("")}
        <text x="14" y="102" font-size="7.5" fill="#475569" font-family="Inter,sans-serif" font-weight="600">Wide-arm taps · dots scattered around circles</text>
      </svg>`;
    }
    const inside = [[34, 56], [41, 53], [46, 58], [38, 64], [45, 65], [84, 55], [91, 53], [96, 58], [88, 64], [95, 65],
                    [134, 55], [141, 53], [146, 58], [138, 64], [145, 65]];
    return `<svg viewBox="0 0 180 112" style="width:100%;height:auto;display:block;background:#FFFFFF;border:1px solid #95D5B2;border-radius:6px" role="img" aria-label="Week 6 toddler dot-dauber work: steady green dots landing inside the sprout circles">
      <text x="14" y="18" font-size="8" fill="#1B4733" font-family="Inter,sans-serif" font-weight="700">WEEK 6 · STEADY DOTS INSIDE</text>
      ${ring}
      ${inside.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#2D6A4F"/>`).join("")}
      <text x="14" y="102" font-size="7.5" fill="#1B4733" font-family="Inter,sans-serif" font-weight="700">Steady two-hand hold · dots land inside circles</text>
    </svg>`;
  }

  // Age-3: big uppercase letter tracing (S, R) with top-start dots and guide lines
  function renderAge3LetterSvg(kind) {
    const guides = `
      <line x1="14" y1="34" x2="166" y2="34" stroke="#94A3B8" stroke-dasharray="3 3" stroke-width="1"/>
      <line x1="14" y1="62" x2="166" y2="62" stroke="#64748B" stroke-width="1"/>
      <line x1="14" y1="88" x2="166" y2="88" stroke="#94A3B8" stroke-dasharray="3 3" stroke-width="1"/>`;
    if (kind === "then") {
      return `<svg viewBox="0 0 180 112" style="width:100%;height:auto;display:block;background:#FAF9F6;border:1px solid #D5CFC2;border-radius:6px" role="img" aria-label="Week 1 age-3 uppercase tracing: wobbly S and R">
        <text x="14" y="18" font-size="8" fill="#334155" font-family="Inter,sans-serif" font-weight="700">WEEK 1 · TRACE BIG UPPERCASE S &amp; R</text>
        ${guides}
        <path d="M60 40 C46 32 34 46 48 58 C64 70 52 92 36 82" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
        <path d="M104 86 C106 62 100 44 112 38 C132 32 138 54 116 62 C128 70 136 78 142 90" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
        <text x="14" y="104" font-size="7.5" fill="#475569" font-family="Inter,sans-serif" font-weight="600">Wobbly strokes · started from the bottom</text>
      </svg>`;
    }
    return `<svg viewBox="0 0 180 112" style="width:100%;height:auto;display:block;background:#FFFFFF;border:1px solid #95D5B2;border-radius:6px" role="img" aria-label="Week 6 age-3 uppercase tracing: clean top-start S and R">
      <text x="14" y="18" font-size="8" fill="#1B4733" font-family="Inter,sans-serif" font-weight="700">WEEK 6 · CLEAN TOP-START S &amp; R</text>
      ${guides}
      <circle cx="58" cy="34" r="2.4" fill="#1B4733"/>
      <path d="M58 34 C44 34 40 46 50 48 C62 50 64 62 48 62" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="104" cy="34" r="2.4" fill="#1B4733"/>
      <path d="M104 34 L104 62 M104 34 C122 34 122 48 104 48 M110 48 L122 62" fill="none" stroke="#0F172A" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="14" y="104" font-size="7.5" fill="#1B4733" font-family="Inter,sans-serif" font-weight="700">Top-start · steady lines · on baseline</text>
    </svg>`;
  }

  function renderChildWorksheetSvg(child, kind) {
    if (child && child.classroomId === "C1") return renderToddlerDauberSvg(kind);
    if (child && (child.classroomId === "C2" || child.classroomId === "C3")) return renderAge3LetterSvg(kind);
    return renderMiniWorksheetSvg(kind);
  }

  // Fixed high-contrast paper ink colors so Midnight theme stays > 10:1 readable!
  function renderMiniWorksheetSvg(kind) {
    if (kind === "then") {
      return `<svg viewBox="0 0 180 112" style="width:100%;height:auto;display:block;background:#FAF9F6;border:1px solid #D5CFC2;border-radius:6px" role="img" aria-label="Week 1 sample tracing work">
        <line x1="14" y1="30" x2="166" y2="30" stroke="#94A3B8" stroke-dasharray="3 3" stroke-width="1"/>
        <line x1="14" y1="54" x2="166" y2="54" stroke="#64748B" stroke-width="1"/>
        <line x1="14" y1="84" x2="166" y2="84" stroke="#94A3B8" stroke-dasharray="3 3" stroke-width="1"/>
        <text x="14" y="18" font-size="8" fill="#334155" font-family="Inter,sans-serif" font-weight="700">WEEK 1 · SEED CURVES &amp; S</text>
        <path d="M26,48 C22,36 44,34 40,46 C36,56 54,60 44,68" fill="none" stroke="#475569" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M74,34 C64,40 88,48 76,58 C66,64 90,62 84,54" fill="none" stroke="#475569" stroke-width="3.4" stroke-linecap="round"/>
        <path d="M114,52 C122,38 134,64 148,44" fill="none" stroke="#475569" stroke-width="3.2" stroke-linecap="round"/>
        <text x="14" y="102" font-size="7.5" fill="#475569" font-family="Inter,sans-serif" font-weight="600">Heavy grip · drifted off guide line</text>
      </svg>`;
    }
    return `<svg viewBox="0 0 180 112" style="width:100%;height:auto;display:block;background:#FFFFFF;border:1px solid #95D5B2;border-radius:6px" role="img" aria-label="Week 6 sample independent tracing work">
      <line x1="14" y1="30" x2="166" y2="30" stroke="#94A3B8" stroke-dasharray="3 3" stroke-width="1"/>
      <line x1="14" y1="54" x2="166" y2="54" stroke="#64748B" stroke-width="1"/>
      <line x1="14" y1="84" x2="166" y2="84" stroke="#94A3B8" stroke-dasharray="3 3" stroke-width="1"/>
      <text x="14" y="18" font-size="8" fill="#1B4733" font-family="Inter,sans-serif" font-weight="700">WEEK 6 · INDEPENDENT CONTROL</text>
      <circle cx="34" cy="30" r="2.2" fill="#1B4733"/>
      <path d="M34,30 C22,30 22,42 33,42 C44,42 44,54 30,54" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="72" cy="30" r="2.2" fill="#1B4733"/>
      <path d="M72,30 L72,54 M72,30 L82,44 L92,30 L92,54" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="114" y="34" width="46" height="20" rx="2" fill="none" stroke="#64748B" stroke-width="1"/>
      <circle cx="121" cy="40" r="3" fill="#1B4733"/><circle cx="130" cy="40" r="3" fill="#1B4733"/><circle cx="139" cy="40" r="3" fill="#1B4733"/><circle cx="148" cy="40" r="3" fill="#1B4733"/><circle cx="155" cy="40" r="3" fill="#1B4733"/>
      <circle cx="121" cy="49" r="3" fill="#1B4733"/><circle cx="130" cy="49" r="3" fill="#1B4733"/><circle cx="139" cy="49" r="3" fill="#1B4733"/>
      <text x="14" y="102" font-size="7.5" fill="#1B4733" font-family="Inter,sans-serif" font-weight="700">Top-down starts · crisp baseline · 8/10</text>
    </svg>`;
  }

  // ==========================================================================
  // Crisp Single-Row Top Bar + Collapsible Presenter / Demo Bar
  // ==========================================================================
  function renderTopbar() {
    const brand = getBrand();
    const parentSession = isParentSession();
    const showBar = !parentSession && (state.showPresenter || !state.signedIn);
    return `
      <header class="topbar">
        <div class="topbar-left">
          <div class="brand-mark">
            <div class="brand-icon">${esc(brand.initials)}</div>
            <div style="min-width:0">
              <div class="brand-name">${esc(brand.name)}</div>
              <span class="brand-sub hide-sm">${esc(brand.tagline)}</span>
            </div>
          </div>
        </div>

        <div class="topbar-right">
          ${parentSession ? `
            <button type="button" class="btn btn-ghost btn-sm" id="btn-parent-theme" aria-label="Theme: ${THEME_NAMES[state.theme]}. Switch theme">
              <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 1.5 A6.5 6.5 0 0 1 8 14.5 Z" fill="currentColor"/></svg>
              <span class="hide-sm">${THEME_NAMES[state.theme]}</span>
            </button>
          ` : `
            <button type="button" class="btn ${state.showPresenter ? "btn-soft" : "btn-ghost"} btn-sm" id="btn-toggle-presenter" aria-expanded="${state.showPresenter}">
              ${state.showPresenter ? "Hide Demo" : "Demo Controls"}
            </button>
          `}
          ${state.signedIn ? `
            <button type="button" class="btn btn-secondary btn-sm" id="btn-sign-out">
              <span class="hide-sm">${esc(state.currentUser.name.split(" ")[0])} ·</span> Sign Out
            </button>
          ` : ""}
        </div>
      </header>

      ${showBar ? `
        <div class="presenter-bar" aria-label="Presenter and theme controls">
          <div class="presenter-group">
            <span class="card-kicker hide-sm">Brand</span>
            <div class="segmented">
              <button type="button" class="seg-btn ${state.brandMode === "littleroots" ? "active" : ""}" data-brand="littleroots" aria-pressed="${state.brandMode === "littleroots"}">Little Roots</button>
              <button type="button" class="seg-btn ${state.brandMode === "oakridge" ? "active" : ""}" data-brand="oakridge" aria-pressed="${state.brandMode === "oakridge"}">Oakridge</button>
              <button type="button" class="seg-btn ${state.brandMode === "custom" ? "active" : ""}" data-brand="custom" aria-pressed="${state.brandMode === "custom"}">Custom ✎</button>
            </div>
          </div>

          ${state.signedIn && state.showPresenter ? `
            <div class="presenter-group">
              <span class="card-kicker hide-sm">Demo Role</span>
              <div class="segmented">
                <button type="button" class="seg-btn ${state.role === "admin" ? "active" : ""}" data-role="admin" aria-pressed="${state.role === "admin"}">Admin</button>
                <button type="button" class="seg-btn ${state.role === "teacher" ? "active" : ""}" data-role="teacher" aria-pressed="${state.role === "teacher"}">Teacher</button>
                <button type="button" class="seg-btn ${state.role === "parent" ? "active" : ""}" data-role="parent" aria-pressed="${state.role === "parent"}">Parent</button>
              </div>
            </div>
          ` : ""}

          <div class="presenter-group">
            <div class="segmented">
              <button type="button" class="seg-btn ${state.theme === "botanical" ? "active" : ""}" data-theme-set="botanical" aria-pressed="${state.theme === "botanical"}">Botanical</button>
              <button type="button" class="seg-btn ${state.theme === "midnight" ? "active" : ""}" data-theme-set="midnight" aria-pressed="${state.theme === "midnight"}">Midnight</button>
              <button type="button" class="seg-btn ${state.theme === "nordic" ? "active" : ""}" data-theme-set="nordic" aria-pressed="${state.theme === "nordic"}">Nordic</button>
            </div>
            <button type="button" class="btn btn-soft btn-sm" id="btn-start-tour">Tour</button>
          </div>
        </div>
      ` : ""}

      ${state.brandMode === "custom" && state.showBrandEditor ? `
        <div style="background:var(--surface);border-bottom:1px solid var(--border);padding:8px 16px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <label for="custom-brand-input" class="card-kicker">Your School Name</label>
          <input id="custom-brand-input" class="input" style="max-width:250px;padding:6px 10px" value="${esc(state.customBrandName)}" placeholder="Enter school name..." />
          <div style="display:flex;align-items:center;gap:2px">
            ${D.customSwatches.map((sw) => `
              <button type="button" class="swatch-btn ${state.customBrandAccent === sw.hex ? "active" : ""}" title="${sw.name}" aria-label="Accent color ${sw.name}" data-swatch="${sw.hex}">
                <span class="swatch-dot" style="background:${sw.hex}"></span>
              </button>
            `).join("")}
          </div>
          <button type="button" class="btn btn-secondary btn-xs" id="btn-close-brand-bar">Done</button>
        </div>
      ` : ""}
    `;
  }

  // ==========================================================================
  // Sign-In & Modern Launcher (Auth Card First on Mobile!)
  // ==========================================================================
  function renderSignIn() {
    const brand = getBrand();
    return `
      <main class="signin-wrap">
        <div class="signin-grid">
          <section class="hero-panel">
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="badge badge-accent">Rooted Progress™</span>
                <span class="badge badge-neutral">TN-ELDS Aligned</span>
                <span class="badge badge-ok">Interactive Demo</span>
              </div>
              <h1 class="hero-h1">${esc(D.marketing.headline)}</h1>
              <p class="hero-sub">${esc(D.marketing.subheadline)}</p>
            </div>

            <div class="pillar-grid">
              ${D.marketing.pillars.map((p) => `
                <div class="pillar-item">
                  <h4>${esc(p.title)}</h4>
                  <p>${esc(p.desc)}</p>
                </div>
              `).join("")}
            </div>

            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:10px;border-top:1px solid var(--border);flex-wrap:wrap">
              <div style="display:flex;align-items:center;gap:8px">
                <div style="display:flex">
                  ${["mini-fox.jpg","mini-bunny.jpg","mini-bear.jpg","mini-sprout.jpg","mini-raincoat.jpg"].map((f, i) => `
                    <img src="./assets/avatars/${f}" alt="" class="avatar avatar-sm" style="margin-left:${i===0?0:-8}px;border-color:var(--surface)"/>
                  `).join("")}
                </div>
                <span style="font-size:12px;color:var(--text-secondary)"><strong>16 demo students</strong> across 5 age-differentiated rooms</span>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="btn-open-b2b">For Directors · White-Label Pitch →</button>
            </div>
          </section>

          <section class="auth-panel">
            <div>
              <span class="card-kicker">${esc(brand.name)} Portal</span>
              <h2 style="font-size:20px;font-weight:800;margin-top:2px">Sign in to your workspace</h2>
              <p style="margin:3px 0 0;font-size:12.5px;color:var(--text-secondary)">Enter credentials or launch any role in 1 click.</p>
            </div>

            <form id="signin-form" style="display:flex;flex-direction:column;gap:9px">
              <div class="field-row">
                <label class="field-label" for="login-email">Email</label>
                <input id="login-email" class="input" type="email" value="${esc(state.loginEmail)}" required />
              </div>
              <div class="field-row">
                <label class="field-label" for="login-pass">Password</label>
                <input id="login-pass" class="input" type="password" value="${esc(state.loginPass)}" required />
              </div>
              ${state.loginError ? `<div class="badge badge-danger" style="padding:6px 9px;border-radius:6px">${esc(state.loginError)}</div>` : ""}
              <button type="submit" class="btn btn-primary" style="width:100%;padding:10px">Sign In</button>
            </form>

            <div style="border-top:1px solid var(--border);padding-top:12px">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
                <span class="card-kicker">1-Click Demo Accounts</span>
                <span class="mono" style="font-size:11px;color:var(--text-muted)">pass: roots2026</span>
              </div>
              <div class="demo-cred-grid">
                ${D.demoAccounts.map((a) => `
                  <button type="button" class="demo-cred-card" data-demo-login="${esc(a.email)}">
                    <div class="demo-cred-title">
                      <span>${esc(a.role === "admin" ? "Admin · Director" : a.role === "teacher" ? "Teacher · C4" : a.childId === "s-maya" ? "Parent · Chen Family" : "Parent · Brooks Family")}</span>
                      <span style="color:var(--accent-text)">→</span>
                    </div>
                    <div class="demo-cred-meta mono">${esc(a.email)}</div>
                    <div class="demo-cred-meta">${esc(a.badge)}</div>
                  </button>
                `).join("")}
              </div>
            </div>
          </section>
        </div>

        <footer class="footer-strip">
          <span>Running a childcare academy? <button type="button" class="btn-ghost" id="btn-footer-b2b" style="color:var(--accent-text);font-weight:700;text-decoration:underline;padding:4px 6px">Book a private white-label walkthrough</button></span>
          <span>White House, TN · Illustrative Demo Data</span>
        </footer>
      </main>
    `;
  }

  // ==========================================================================
  // ADMIN / DIRECTOR COMMAND CENTER
  // ==========================================================================
  function renderAdmin() {
    const campus = D.campuses[state.campusMode];
    const m = campus.multiplier;
    const totalPresent = state.classrooms.reduce((a, c) => a + c.presentCount, 0) * m;
    const totalEnrolled = state.classrooms.reduce((a, c) => a + c.enrolledCount, 0) * m;
    const totalStaff = state.classrooms.reduce((a, c) => a + c.staffCount, 0) * m;
    const compliantRooms = state.classrooms.filter((c) => (c.presentCount / c.staffCount) <= c.tnRatioMax).length;
    const atLimitRooms = state.classrooms.filter((c) => (c.presentCount / c.staffCount) >= c.tnRatioMax).length;

    return `
      <main class="shell">
        <div class="page-header">
          <div>
            <h1 class="page-title">Director Command Center</h1>
            <p class="page-sub">${esc(campus.label)} · Live TN DHS ratios, print economics, operations &amp; publishable outcomes</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="segmented">
              <button type="button" class="seg-btn ${state.campusMode === "flagship" ? "active" : ""}" data-campus="flagship" aria-pressed="${state.campusMode === "flagship"}">White House</button>
              <button type="button" class="seg-btn ${state.campusMode === "enterprise" ? "active" : ""}" data-campus="enterprise" aria-pressed="${state.campusMode === "enterprise"}">All 3 Campuses</button>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-tn-packet">Export TN Packet</button>
            <button type="button" class="btn btn-primary btn-sm" id="btn-open-b2b">White-Label ROI</button>
          </div>
        </div>

        <nav class="subtabs" role="tablist" aria-label="Director sections">
          <button type="button" role="tab" aria-selected="${state.adminTab === "command"}" class="subtab ${state.adminTab === "command" ? "active" : ""}" data-admin-tab="command">Command</button>
          <button type="button" role="tab" aria-selected="${state.adminTab === "print"}" class="subtab ${state.adminTab === "print" ? "active" : ""}" data-admin-tab="print">Print &amp; QR</button>
          <button type="button" role="tab" aria-selected="${state.adminTab === "operations"}" class="subtab ${state.adminTab === "operations" ? "active" : ""}" data-admin-tab="operations">Operations</button>
          <button type="button" role="tab" aria-selected="${state.adminTab === "outcomes"}" class="subtab ${state.adminTab === "outcomes" ? "active" : ""}" data-admin-tab="outcomes">Outcomes &amp; Coaching <span class="badge badge-accent" style="margin-left:4px">${state.researchObsCount.toLocaleString()}</span></button>
        </nav>

        ${state.adminTab === "command" ? renderAdminCommand(totalPresent, totalEnrolled, totalStaff, compliantRooms, atLimitRooms, m) : ""}
        ${state.adminTab === "print" ? renderAdminPrint() : ""}
        ${state.adminTab === "operations" ? renderAdminOps() : ""}
        ${state.adminTab === "outcomes" ? renderAdminOutcomes() : ""}

        <footer class="footer-strip">
          <span>Running a childcare academy? <button type="button" class="btn-ghost" id="btn-footer-b2b" style="color:var(--accent-text);font-weight:700;text-decoration:underline;padding:4px 6px">Book a private white-label walkthrough</button></span>
          <span>TN DHS Ratio Benchmarks · Example Demo Data</span>
        </footer>
      </main>
    `;
  }

  function renderAdminCommand(totalPresent, totalEnrolled, totalStaff, compliantRooms, atLimitRooms, m) {
    return `
      <div class="kpi-grid" style="margin-bottom:12px">
        <div class="card card-tight">
          <div class="card-kicker">Attendance Live</div>
          <div class="kpi-val tnum" style="margin-top:4px">${totalPresent} <span style="font-size:13px;color:var(--text-muted);font-weight:600">/ ${totalEnrolled}</span></div>
          <div class="kpi-label">${Math.round((totalPresent / totalEnrolled) * 100)}% checked in today</div>
        </div>
        <div class="card card-tight">
          <div class="card-kicker">TN DHS Ratios</div>
          <div class="kpi-val tnum" style="margin-top:4px;color:var(--ok)">${compliantRooms * m} / ${5 * m}</div>
          <div class="kpi-label">Within TN limits · ${atLimitRooms * m} at limit</div>
        </div>
        <div class="card card-tight">
          <div class="card-kicker">Sensory Rituals</div>
          <div class="kpi-val tnum" style="margin-top:4px">${Math.round((state.classrooms.filter((c) => c.ritualCompleted).length / state.classrooms.length) * 100)}%</div>
          <div class="kpi-label">${state.classrooms.filter((c) => c.ritualCompleted).length} of 5 rooms logged</div>
        </div>
        <div class="card card-tight">
          <div class="card-kicker">Verified Scans</div>
          <div class="kpi-val tnum" style="margin-top:4px">${(state.researchObsCount * m).toLocaleString()}</div>
          <div class="kpi-label">91% AI–Teacher agreement</div>
        </div>
      </div>

      <div class="bento bento-12">
        <div class="card span-8">
          <div class="card-head">
            <div>
              <div class="card-title">Live 5-Classroom TN DHS Ratio Monitor</div>
              <div style="font-size:11.5px;color:var(--text-muted)">Official Tennessee DHS thresholds · 1-tap floater dispatch</div>
            </div>
            <span class="badge badge-ok">${totalStaff} Staff On Floor</span>
          </div>

          <!-- Desktop Table -->
          <div class="table-wrap ratio-table-desktop" tabindex="0">
            <table>
              <thead>
                <tr>
                  <th>Classroom</th>
                  <th>Lead</th>
                  <th>Present</th>
                  <th>Live Ratio</th>
                  <th>TN DHS Max</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${state.classrooms.map((c) => {
                  const ratio = c.presentCount / c.staffCount;
                  const atLimit = ratio >= c.tnRatioMax;
                  return `
                    <tr>
                      <td><strong>${esc(c.id)}</strong> · ${esc(c.ageLabel)}</td>
                      <td>${esc(c.teacher)} ${c.staffCount > 1 ? `<span class="badge badge-info">+${c.staffCount - 1} Floater</span>` : ""}</td>
                      <td class="tnum"><strong>${c.presentCount}</strong> / ${c.enrolledCount}</td>
                      <td class="tnum mono">1:${ratio.toFixed(1).replace(/\.0$/, "")}</td>
                      <td class="mono" style="color:var(--text-secondary)">${esc(c.tnRatioLabel)}</td>
                      <td><span class="badge ${atLimit ? "badge-warn" : "badge-ok"}">${atLimit ? "At limit" : "Compliant"}</span></td>
                      <td>
                        <button type="button" class="btn btn-secondary btn-xs" data-dispatch-floater="${c.id}">
                          ${c.staffCount > 1 ? "Recall Floater" : "Dispatch Floater"}
                        </button>
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>

          <!-- Mobile Compact Classroom Cards (Zero Horizontal Overflow!) -->
          <div class="ratio-cards-mobile">
            ${state.classrooms.map((c) => {
              const ratio = c.presentCount / c.staffCount;
              const atLimit = ratio >= c.tnRatioMax;
              return `
                <div style="padding:10px;border:1px solid var(--border);border-radius:10px;background:var(--bg-subtle)">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px">
                    <strong style="font-size:13px">${esc(c.id)} · ${esc(c.ageLabel)}</strong>
                    <span class="badge ${atLimit ? "badge-warn" : "badge-ok"}">${atLimit ? "At limit" : "Compliant"}</span>
                  </div>
                  <div style="font-size:12px;color:var(--text-secondary);margin-bottom:8px">
                    ${esc(c.teacher)}${c.staffCount > 1 ? " (+1 Floater)" : ""} · <strong class="tnum">${c.presentCount}/${c.enrolledCount}</strong> · Ratio <span class="mono">1:${ratio.toFixed(1).replace(/\.0$/, "")}</span> (max ${esc(c.tnRatioLabel.split(" ")[0])})
                  </div>
                  <button type="button" class="btn btn-secondary" style="width:100%" data-dispatch-floater="${c.id}">
                    ${c.staffCount > 1 ? "Recall Floater from " + c.id : "Dispatch Floater to " + c.id}
                  </button>
                </div>
              `;
            }).join("")}
          </div>
        </div>

        <div class="card span-4">
          <div class="card-head">
            <div class="card-title">Live Activity Pulse</div>
            <span class="badge badge-accent">Real-Time</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${state.activityPulse.slice(0, 6).map((ev) => `
              <div style="padding:7px 9px;background:var(--bg-subtle);border:1px solid var(--border);border-radius:8px">
                <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-bottom:2px">
                  <span class="mono">${esc(ev.room)}</span>
                  <span class="tnum">${esc(ev.time)}</span>
                </div>
                <div style="font-size:12px;color:var(--text)">${esc(ev.text)}</div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="card span-7">
          <div class="card-head">
            <div class="card-title">4-Week Domain Trend Rollup</div>
            <span class="badge badge-neutral">Across C1–C5</span>
          </div>
          <div class="bento bento-2">
            ${D.adminDomainTrends.map((t) => `
              <div style="padding:10px;border:1px solid var(--border);border-radius:9px;background:var(--bg-subtle);display:flex;align-items:center;justify-content:space-between;gap:8px">
                <div>
                  <div style="font-size:12px;font-weight:700">${esc(t.name)}</div>
                  <div style="display:flex;align-items:baseline;gap:6px;margin-top:3px">
                    <span class="kpi-val tnum" style="font-size:19px">${t.pct}%</span>
                    <span class="badge badge-ok">${t.delta}</span>
                  </div>
                </div>
                ${renderSparkline(t.pts, t.color)}
              </div>
            `).join("")}
          </div>
        </div>

        <div class="card span-5">
          <div class="card-head">
            <div class="card-title">Early-Support Watch</div>
            <span class="badge badge-neutral">Staff Only</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:7px">
            ${[
              { child: "Liam Walker (C4)", avatar: "./assets/avatars/mini-raincoat.jpg", tag: "Math · -1.7 SD", cue: "Wooden line-up tray for 1:1 counting past 6 (5-day micro-check)." },
              { child: "Caleb Foster (C3)", avatar: "./assets/avatars/mini-raincoat.jpg", tag: "Motor · -1.7 SD", cue: "90-second rainbow chalk warm-up before curved letter strokes." },
              { child: "Ezra Kim (C1)", avatar: "./assets/avatars/mini-sprout.jpg", tag: "Motor · -1.6 SD", cue: "Pre-lift sticker corners for 1 week to encourage independent starts." }
            ].map((w) => `
              <div style="display:flex;align-items:flex-start;gap:9px;padding:8px;border:1px solid var(--border);border-radius:8px;background:var(--bg-subtle)">
                <img src="${w.avatar}" alt="${esc(w.child)}" class="avatar avatar-sm"/>
                <div style="min-width:0">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <strong style="font-size:12px">${esc(w.child)}</strong>
                    <span class="badge badge-warn mono">${esc(w.tag)}</span>
                  </div>
                  <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px">${esc(w.cue)}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderAdminPrint() {
    const n = state.printStudentsCount;
    const sheetsPerYr = n * 2 * 240;
    const laserCost = Math.round(sheetsPerYr * 0.081);
    const hybridCost = Math.round(sheetsPerYr * (state.printColorMode === "color" ? 0.0072 : 0.0038));
    const savings = laserCost - hybridCost;

    return `
      <div class="bento bento-12">
        <div class="card span-5">
          <div class="card-head">
            <div class="card-title">9:00 AM Personalized Batch Print Studio</div>
            <span class="badge badge-accent">US Letter · 8.5×11"</span>
          </div>
          <p style="font-size:12.5px;color:var(--text-secondary);margin:0 0 12px">
            Generates child-specific daily sheets with 3D Mini avatars and auto-sort QR headers so end-of-day batch scanning routes every sheet in seconds.
          </p>

          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:8px;flex-wrap:wrap">
            <span class="field-label">Print Output Mode</span>
            <div class="segmented">
              <button type="button" class="seg-btn ${state.printColorMode === "color" ? "active" : ""}" data-print-mode="color" aria-pressed="${state.printColorMode === "color"}">Color Keepsake</button>
              <button type="button" class="seg-btn ${state.printColorMode === "bw" ? "active" : ""}" data-print-mode="bw" aria-pressed="${state.printColorMode === "bw"}">B&amp;W Toner-Saver</button>
            </div>
          </div>

          <div style="padding:11px;border:1px solid var(--border);border-radius:10px;background:var(--bg-subtle);margin-bottom:12px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <label for="print-students-slider" class="field-label">Enrolled Students: <strong class="tnum">${n}</strong></label>
              <span class="mono" style="font-size:11px;color:var(--text-muted)">${sheetsPerYr.toLocaleString()} sheets/yr</span>
            </div>
            <input type="range" id="print-students-slider" min="20" max="150" step="2" value="${n}" style="width:100%;accent-color:var(--accent)" />
            <div class="bento bento-3" style="margin-top:10px">
              <div>
                <div class="card-kicker">Color Laser</div>
                <div class="kpi-val tnum" style="font-size:17px;color:var(--text-secondary)">$${laserCost.toLocaleString()}/yr</div>
              </div>
              <div>
                <div class="card-kicker">Ink-Tank Hybrid</div>
                <div class="kpi-val tnum" style="font-size:17px;color:var(--accent-text)">$${hybridCost.toLocaleString()}/yr</div>
              </div>
              <div>
                <div class="card-kicker">Annual Savings</div>
                <div class="kpi-val tnum" style="font-size:17px;color:var(--ok)">$${savings.toLocaleString()}</div>
              </div>
            </div>
          </div>

          <button type="button" class="btn btn-primary" style="width:100%;padding:10px" id="btn-batch-print-modal">
            Launch 9:00 AM Batch Print Preview (${n} Sheets)
          </button>
        </div>

        <div class="card span-7">
          <div class="card-head">
            <div class="card-title">Live Personalized Sheet Preview · Maya Chen (C4)</div>
            <span class="mono badge badge-neutral">LR|W1|D3|C4|LIT|MAYA</span>
          </div>
          <div class="paper-sheet ${state.printColorMode === "bw" ? "bw" : ""}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1.5px solid #E5E2D9;padding-bottom:10px;margin-bottom:10px;flex-wrap:wrap">
              <div style="display:flex;align-items:center;gap:10px">
                <img src="./assets/avatars/mini-fox.jpg" alt="Maya Mini" style="width:46px;height:46px;border-radius:10px;object-fit:cover;border:1.5px solid #2D6A4F"/>
                <div>
                  <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#1B4733">${esc(getBrand().name)} · Week 1 · Day 3</div>
                  <div style="font-size:16px;font-weight:800;font-family:var(--font-display);color:#161B18">Maya Chen — Seeds &amp; Sprouts Literacy</div>
                  <div style="font-size:11px;color:#434E47">Classroom 4 (Age 4 · Pre-K) · <span class="mono">TN-ELDS.PK.FL.PC.1</span></div>
                </div>
              </div>
              <div style="text-align:center">
                ${renderQrSvg("LR|W1|D3|C4|LIT|MAYA", 56)}
                <div class="mono" style="font-size:8px;color:#475569;margin-top:2px">AUTO-SORT QR</div>
              </div>
            </div>

            <div class="bento bento-2" style="margin-bottom:10px">
              <div style="border:1px dashed #94A3B8;border-radius:8px;padding:10px">
                <div style="font-size:11px;font-weight:700;margin-bottom:6px;color:#1E293B">1. Trace &amp; Start at the Green Dot</div>
                <svg viewBox="0 0 180 54" style="width:100%;height:auto" aria-hidden="true">
                  <line x1="6" y1="14" x2="174" y2="14" stroke="#94A3B8" stroke-dasharray="3 3"/>
                  <line x1="6" y1="42" x2="174" y2="42" stroke="#64748B"/>
                  <circle cx="24" cy="14" r="3" fill="#1B4733"/>
                  <text x="16" y="40" font-size="32" fill="none" stroke="#64748B" stroke-dasharray="3 2" font-family="Plus Jakarta Sans,sans-serif" font-weight="700">S  s  M  m</text>
                </svg>
              </div>
              <div style="border:1px dashed #94A3B8;border-radius:8px;padding:10px">
                <div style="font-size:11px;font-weight:700;margin-bottom:6px;color:#1E293B">2. Circle Pictures Starting With /s/</div>
                <div style="display:flex;justify-content:space-around;font-size:12px;font-weight:600;padding-top:8px;color:#334155;flex-wrap:wrap;gap:4px">
                  <span>🌱 Sprout</span><span>☀️ Sun</span><span>🍎 Apple</span><span>🌰 Seed</span>
                </div>
              </div>
            </div>

            <div style="background:#F3F8F5;border:1px solid #C8E6D6;border-radius:7px;padding:8px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
              <div style="font-size:11px;color:#1B4733">
                <strong>Tonight at Home (2 Min):</strong> Spot 3 things on the dinner table starting with /s/ and stretch the first sound together!
              </div>
              <span class="mono" style="font-size:9.5px;color:#1B4733;white-space:nowrap">Rooted Progress™</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderAdminOps() {
    const allergyStudents = state.students.filter((s) =>
      s.allergy !== "None" &&
      (s.name.toLowerCase().includes(state.allergyFilter.toLowerCase()) ||
       s.allergy.toLowerCase().includes(state.allergyFilter.toLowerCase()) ||
       s.classroomId.toLowerCase().includes(state.allergyFilter.toLowerCase()))
    );

    return `
      <div class="bento bento-12">
        <div class="card span-6">
          <div class="card-head">
            <div class="card-title">1-Tap Kiosk Check-In &amp; Safe-Release</div>
            <span class="badge badge-accent">Authorized Pickup Enforced</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:7px">
            ${state.students.slice(0, 6).map((s) => `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 9px;border:1px solid var(--border);border-radius:8px;background:var(--bg-subtle)">
                <div style="display:flex;align-items:center;gap:8px">
                  <img src="${s.avatar}" alt="${esc(s.name)}" class="avatar avatar-sm"/>
                  <div>
                    <div style="font-weight:700;font-size:12.5px">${esc(s.name)} <span class="mono" style="color:var(--text-muted)">${s.classroomId}</span></div>
                    <div style="font-size:11px;color:var(--text-secondary)">${s.checkedIn ? "Checked in · " + s.checkInTime : "Not checked in"}</div>
                  </div>
                </div>
                <div>
                  ${s.checkedIn
                    ? `<button type="button" class="btn btn-secondary btn-xs" data-open-release="${s.id}">Safe-Release</button>`
                    : `<button type="button" class="btn btn-primary btn-xs" data-toggle-checkin="${s.id}">Check In</button>`
                  }
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="card span-6">
          <div class="card-head">
            <label for="allergy-search" class="card-title">Emergency &amp; Allergy Quick-Roster</label>
            <input id="allergy-search" class="input" style="max-width:175px;padding:5px 8px;font-size:12px" placeholder="Filter allergy or room..." value="${esc(state.allergyFilter)}" />
          </div>
          <div style="display:flex;flex-direction:column;gap:7px">
            ${allergyStudents.map((s) => `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border:1px solid color-mix(in srgb, var(--danger) 30%, var(--border));border-radius:8px;background:var(--danger-soft);flex-wrap:wrap">
                <div style="display:flex;align-items:center;gap:8px">
                  <img src="${s.avatar}" alt="${esc(s.name)}" class="avatar avatar-sm"/>
                  <div>
                    <div style="font-weight:700;font-size:12.5px;color:var(--text)">${esc(s.name)} · <span class="mono">${s.classroomId}</span></div>
                    <div style="font-size:11.5px;color:var(--danger);font-weight:600">${esc(s.allergy)}</div>
                  </div>
                </div>
                <span class="badge badge-neutral">Action Plan On File</span>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="card span-6">
          <div class="card-head">
            <div class="card-title">Tuition &amp; Auto-Pay Ledger</div>
            <span class="badge badge-ok">96% Auto-Pay Enrolled</span>
          </div>
          <div class="table-wrap" tabindex="0">
            <table>
              <thead><tr><th>Family</th><th>Plan</th><th>Rate</th><th>Status</th></tr></thead>
              <tbody>
                ${D.tuitionLedger.map((r) => `
                  <tr>
                    <td><strong>${esc(r.family)}</strong></td>
                    <td>${esc(r.plan)}</td>
                    <td class="tnum">${esc(r.amount)}</td>
                    <td><span class="badge ${r.status === "Paid" ? "badge-ok" : "badge-warn"}">${esc(r.status)}</span></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card span-6">
          <div class="card-head">
            <div class="card-title">Tour &amp; B2B Enrollment Pipeline</div>
            <span class="badge badge-accent">2 Family · 2 B2B Demos</span>
          </div>
          <div class="table-wrap" tabindex="0">
            <table>
              <thead><tr><th>Lead</th><th>Track</th><th>Slot</th><th>Status</th></tr></thead>
              <tbody>
                ${D.tourPipeline.map((p) => `
                  <tr>
                    <td><strong>${esc(p.name)}</strong><div style="font-size:11px;color:var(--text-muted)">${esc(p.room)}</div></td>
                    <td><span class="badge ${p.type.includes("B2B") ? "badge-info" : "badge-neutral"}">${esc(p.type)}</span></td>
                    <td>${esc(p.slot)}</td>
                    <td><span class="badge ${p.status === "Hot Lead" ? "badge-accent" : "badge-ok"}">${esc(p.status)}</span></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderAdminOutcomes() {
    const exportObj = {
      dataset_manifest: {
        schema_version: "1.0.0",
        cohort_id: "LR_2026_27",
        deidentification: {
          method: "salted_sha256",
          salt_rotation: "per_cohort",
          pii_fields_present: false,
          min_cell_size: 5
        },
        research_consent_scope: "opt_in_only",
        demo_notice: "Illustrative example dataset for live portal demonstration"
      },
      observation_events: state.researchEvents
    };

    return `
      <div class="kpi-grid" style="margin-bottom:12px">
        <div class="card card-tight">
          <div class="card-kicker">Observations Logged</div>
          <div class="kpi-val tnum" style="margin-top:4px;color:var(--accent-text)" id="admin-obs-counter">${state.researchObsCount.toLocaleString()}</div>
          <div class="kpi-label">Increments live on verify</div>
        </div>
        <div class="card card-tight">
          <div class="card-kicker">AI–Teacher Agreement</div>
          <div class="kpi-val tnum" style="margin-top:4px">κ 0.82 <span style="font-size:12px;color:var(--ok)">(91%)</span></div>
          <div class="kpi-label">Human-in-the-loop verified</div>
        </div>
        <div class="card card-tight">
          <div class="card-kicker">TN-ELDS Mapped</div>
          <div class="kpi-val tnum" style="margin-top:4px">42 <span style="font-size:12px;color:var(--text-muted)">codes</span></div>
          <div class="kpi-label">Literacy, Math, Motor, SEL</div>
        </div>
        <div class="card card-tight">
          <div class="card-kicker">Longitudinal Cohort</div>
          <div class="kpi-val tnum" style="margin-top:4px">18 <span style="font-size:12px;color:var(--text-muted)">wks</span></div>
          <div class="kpi-label">IRB-ready schema</div>
        </div>
      </div>

      <div class="card" style="margin-bottom:12px">
        <div class="card-head">
          <div>
            <div class="card-title">Teacher Progression &amp; Classroom Coaching</div>
            <div style="font-size:11.5px;color:var(--text-muted)">Tracks scaffolding growth (Hand-over-Hand → Independent) and classroom ritual rhythm</div>
          </div>
          <span class="badge badge-ok">Supportive · Never Ranked</span>
        </div>
        <div class="scroll-hint" aria-hidden="true">Swipe table →</div>
        <div class="table-wrap coaching-table-desktop" tabindex="0" aria-label="Teacher progression and classroom coaching table">
          <table>
            <thead>
              <tr>
                <th>Classroom &amp; Educator</th>
                <th>Scan &amp; Ritual Fidelity</th>
                <th>6-Wk Scaffolding Shift</th>
                <th>Verify Rhythm</th>
                <th>Cohort Velocity</th>
                <th>Director Coaching Cue</th>
              </tr>
            </thead>
            <tbody>
              ${state.classrooms.map((c) => {
                const fid = Math.min(100, c.coaching.fidelity + (c.ritualCompleted ? 2 : 0));
                return `
                  <tr>
                    <td><strong>${esc(c.id)}</strong> · ${esc(c.teacher)}<div style="font-size:11px;color:var(--text-muted)">${esc(c.ageLabel)}</div></td>
                    <td class="tnum"><span class="badge badge-ok">${fid}%</span></td>
                    <td>
                      <div style="display:flex;align-items:center;gap:8px">
                        ${renderSparkline(c.coaching.scaffoldingTrend, "#2D6A4F", 66, 20)}
                        <span class="tnum" style="font-size:11.5px;font-weight:700;color:var(--ok)">${esc(c.coaching.scaffoldingDelta)}</span>
                      </div>
                    </td>
                    <td class="tnum">${esc(c.coaching.verifyLatency)}</td>
                    <td><span class="badge badge-accent tnum">${esc(c.coaching.cohortVelocity)}</span></td>
                    <td style="font-size:12px;color:var(--text-secondary);max-width:290px">${esc(c.coaching.cue)}</td>
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
        <div class="coaching-cards-mobile">
          ${state.classrooms.map((c) => {
            const fid = Math.min(100, c.coaching.fidelity + (c.ritualCompleted ? 2 : 0));
            return `
              <div class="coaching-card">
                <div class="coaching-card-head">
                  <strong>${esc(c.id)} · ${esc(c.teacher)}</strong>
                  <span class="badge badge-neutral">${esc(c.ageLabel)}</span>
                </div>
                <div class="coaching-metrics">
                  <div><span class="card-kicker">Fidelity</span><span class="badge badge-ok tnum">${fid}%</span></div>
                  <div><span class="card-kicker">6-Wk Shift</span><span class="coaching-spark">${renderSparkline(c.coaching.scaffoldingTrend, "#2D6A4F", 52, 18)} <strong class="tnum" style="color:var(--ok)">${esc(c.coaching.scaffoldingDelta)}</strong></span></div>
                  <div><span class="card-kicker">Verify</span><span class="tnum">${esc(c.coaching.verifyLatency)}</span></div>
                  <div><span class="card-kicker">Velocity</span><span class="badge badge-accent tnum">${esc(c.coaching.cohortVelocity)}</span></div>
                </div>
                <div class="coaching-cue">${esc(c.coaching.cue)}</div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <div>
            <div class="card-title">Publishable Science &amp; De-Identified Research Engine</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px">
              <span class="badge badge-neutral mono">Zero PII</span>
              <span class="badge badge-neutral mono">Salted SHA-256</span>
              <span class="badge badge-neutral mono">Opt-In Consent</span>
              <span class="badge badge-neutral mono">n ≥ 5 Suppression</span>
              <span class="badge badge-warn">Illustrative Demo Data</span>
            </div>
          </div>
          <div class="segmented">
            <button type="button" class="seg-btn ${state.exportPreviewMode === "none" ? "active" : ""}" data-export-mode="none" aria-pressed="${state.exportPreviewMode === "none"}">Hidden</button>
            <button type="button" class="seg-btn ${state.exportPreviewMode === "table" ? "active" : ""}" data-export-mode="table" aria-pressed="${state.exportPreviewMode === "table"}">Preview Table</button>
            <button type="button" class="seg-btn ${state.exportPreviewMode === "json" ? "active" : ""}" data-export-mode="json" aria-pressed="${state.exportPreviewMode === "json"}">Preview JSON</button>
          </div>
        </div>

        ${state.exportPreviewMode === "table" ? `
          <div class="table-wrap" tabindex="0">
            <table>
              <thead>
                <tr>
                  <th>Event ID</th>
                  <th>child_hash (SHA-256)</th>
                  <th>Room</th>
                  <th>Age Band</th>
                  <th>TN-ELDS</th>
                  <th>Stage</th>
                  <th>Support</th>
                  <th>Verified</th>
                </tr>
              </thead>
              <tbody>
                ${state.researchEvents.map((e) => `
                  <tr>
                    <td class="mono">${esc(e.event_id)}</td>
                    <td class="mono">${esc(e.child_hash.slice(0, 14))}…</td>
                    <td class="mono">${esc(e.classroom_id)}</td>
                    <td class="tnum">${esc(e.age_band_months)}m</td>
                    <td class="mono">${esc(e.tn_elds_standard_code)}</td>
                    <td class="tnum">${e.rubric_stage}/4</td>
                    <td><span class="badge badge-neutral">${esc(e.support_level)}</span></td>
                    <td><span class="badge badge-ok">Yes</span></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        ` : state.exportPreviewMode === "json" ? `
          <div class="json-box" tabindex="0">${esc(JSON.stringify(exportObj, null, 2))}</div>
        ` : `
          <p style="margin:0;font-size:12.5px;color:var(--text-secondary)">
            Click <strong>Preview Table</strong> or <strong>Preview JSON</strong> to inspect the publication-ready <span class="mono">research-schema.json</span> export. Every child and educator ID is replaced by a per-cohort salted SHA-256 hash before leaving the academy.
          </p>
        `}
      </div>
    `;
  }

  // ==========================================================================
  // TEACHER COCKPIT (Mobile Roster-First + Floater Filter & Care + Undo)
  // ==========================================================================
  function renderTeacher() {
    const room = getClassroom(state.teacherRoomId) || state.classrooms[3];
    const roomStudents = state.students.filter((s) => s.classroomId === room.id);
    const video = D.videoTieins[state.videoWeekIdx] || D.videoTieins[0];

    return `
      <main class="shell">
        <div class="page-header">
          <div>
            <h1 class="page-title">${state.floaterMode ? "Floater Coverage View" : esc(room.name)}</h1>
            <p class="page-sub">
              ${state.floaterMode
                ? "All-rooms safety & care · Live TN ratios, allergies, 1-tap care & authorized pickups"
                : esc(room.teacher) + " · " + esc(room.ageLabel) + " · " + esc(room.tnRatioLabel)}
            </p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            ${!state.floaterMode ? `
              <div class="segmented">
                ${state.classrooms.map((c) => `
                  <button type="button" class="seg-btn ${state.teacherRoomId === c.id ? "active" : ""}" data-teacher-room="${c.id}" aria-pressed="${state.teacherRoomId === c.id}">${c.id}</button>
                `).join("")}
              </div>
            ` : ""}
            <button type="button" class="btn ${state.floaterMode ? "btn-primary" : "btn-secondary"} btn-sm" id="btn-toggle-floater">
              ${state.floaterMode ? "Exit Floater Mode" : "Floater Mode"}
            </button>
            <button type="button" class="btn ${state.offlineMode ? "btn-warn" : "btn-secondary"} btn-sm" id="btn-toggle-offline">
              ${state.offlineMode ? "Reconnect Wi-Fi" : "Offline mode"}
            </button>
          </div>
        </div>

        ${state.offlineMode ? `
          <div class="banner banner-warn" id="offline-banner">
            <div>
              <strong>Offline Mode</strong> — ${state.offlineQueue.length} ${state.offlineQueue.length === 1 ? "log" : "logs"} queued locally on device, auto-syncs on reconnect.
            </div>
            <button type="button" class="btn btn-secondary btn-xs" id="btn-reconnect-now">Reconnect &amp; Sync</button>
          </div>
        ` : ""}

        ${state.floaterMode ? renderFloaterView() : renderTeacherClassroom(room, roomStudents, video)}
      </main>
    `;
  }

  function renderFloaterView() {
    const rooms = state.floaterRoomFilter === "ALL"
      ? state.classrooms
      : state.classrooms.filter((c) => c.id === state.floaterRoomFilter);

    return `
      <div class="banner banner-info">
        <div><strong>Floater Privacy Lock Active:</strong> Billing, HR files, and private coaching notes are hidden.</div>
        <span class="badge badge-info">Safety &amp; Care Only</span>
      </div>

      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">
        ${["ALL", "C1", "C2", "C3", "C4", "C5"].map((id) => `
          <button type="button" class="btn ${state.floaterRoomFilter === id ? "btn-primary" : "btn-secondary"} btn-sm chip-room" data-floater-filter="${id}">
            ${id === "ALL" ? "All Rooms" : "Covering " + id}
          </button>
        `).join("")}
      </div>

      <div class="bento bento-3">
        ${rooms.map((c) => {
          const kids = state.students.filter((s) => s.classroomId === c.id);
          const ratio = c.presentCount / c.staffCount;
          return `
            <div class="card">
              <div class="card-head">
                <div>
                  <div class="card-title">${esc(c.id)} · ${esc(c.ageLabel)}</div>
                  <div style="font-size:11.5px;color:var(--text-muted)">${esc(c.teacher)} · TN Max ${esc(c.tnRatioLabel)}</div>
                </div>
                <span class="badge ${ratio >= c.tnRatioMax ? "badge-warn" : "badge-ok"} tnum">1:${ratio.toFixed(1).replace(/\.0$/, "")}</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:8px">
                ${kids.map((k) => `
                  <div style="padding:8px;border:1px solid var(--border);border-radius:8px;background:var(--bg-subtle)">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px">
                      <div style="display:flex;align-items:center;gap:7px;min-width:0">
                        <img src="${k.avatar}" alt="${esc(k.name)}" class="avatar avatar-sm"/>
                        <div style="min-width:0">
                          <div style="font-weight:700;font-size:12.5px">${esc(k.name)}</div>
                          ${k.allergy !== "None"
                            ? `<span class="badge badge-danger" style="font-size:10px">${esc(k.allergy)}</span>`
                            : `<span style="font-size:11px;color:var(--text-muted)">${esc(k.lastCare)}</span>`
                          }
                        </div>
                      </div>
                    </div>
                    <div class="care-btn-row">
                      <button type="button" class="btn btn-secondary btn-xs" data-care="${k.id}|Meal">Meal</button>
                      <button type="button" class="btn btn-secondary btn-xs" data-care="${k.id}|Nap">Nap</button>
                      <button type="button" class="btn btn-secondary btn-xs" data-care="${k.id}|Potty">Potty</button>
                      <button type="button" class="btn btn-secondary btn-xs" data-open-release="${k.id}">Release</button>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderTeacherClassroom(room, roomStudents, video) {
    const scans = D.pendingBatchScans;
    return `
      <div class="bento bento-12">
        <!-- Classroom Focus: Top 3 Takeaways + Outlier Watch -->
        <div class="card span-8">
          <div class="card-head">
            <div>
              <div class="card-title">This Week's Classroom Focus · Top 3 Takeaways</div>
              <div style="font-size:11.5px;color:var(--text-muted)">Whole-room leverage first so you never juggle 14 separate lesson plans</div>
            </div>
            <span class="badge badge-accent">${esc(room.id)} · Week 1</span>
          </div>

          <div class="bento bento-3" style="margin-bottom:10px">
            ${room.takeaways.map((t, idx) => `
              <div style="padding:10px;border:1px solid var(--border);border-radius:9px;background:var(--bg-subtle);display:flex;flex-direction:column;justify-content:space-between;gap:6px">
                <div>
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;margin-bottom:5px;flex-wrap:wrap">
                    <span class="badge badge-accent">#${idx + 1} · ${esc(t.domain)}</span>
                    <span class="tnum" style="font-size:11px;font-weight:700;color:var(--text-secondary)">${esc(t.affected)}</span>
                  </div>
                  <div style="font-weight:700;font-size:12.5px;line-height:1.3">${esc(t.title)}</div>
                  <div style="font-size:11.5px;color:var(--text-secondary);margin-top:4px">${esc(t.action)}</div>
                </div>
                <div class="mono" style="font-size:10px;color:var(--text-muted)">${esc(t.code)}</div>
              </div>
            `).join("")}
          </div>

          <div style="padding:9px 11px;border:1px solid var(--border);border-radius:9px;background:var(--surface-elevated)">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
              <span class="card-kicker">Outlier Watch (Only When Needed · ±1.5 SD)</span>
              <span style="font-size:11px;color:var(--text-muted)">${room.outliers.length} flagged in ${room.id}</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px">
              ${room.outliers.map((o) => {
                const st = getStudent(o.childId);
                if (!st) return "";
                const isSupport = o.kind === "support";
                return `
                  <div style="display:flex;align-items:center;gap:9px;flex-wrap:wrap">
                    <img src="${st.avatar}" alt="${esc(st.name)}" class="avatar avatar-sm"/>
                    <strong style="font-size:12px">${esc(st.name)}</strong>
                    <span class="badge ${isSupport ? "badge-warn" : "badge-ok"} mono">${isSupport ? "Gentle Support" : "Ready to Stretch"} ${esc(o.zScore)}</span>
                    <span style="font-size:12px;color:var(--text-secondary)">${esc(o.note)}</span>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </div>

        <!-- 30-Second Sensory Ritual + Video Tie-In -->
        <div class="span-4 teacher-ritual-col" style="display:flex;flex-direction:column;gap:12px">
          <div class="card">
            <div class="card-head">
              <div class="card-title">30-Second Sensory Ritual</div>
              <span class="badge ${room.ritualCompleted ? "badge-ok" : "badge-accent"}">${room.ritualCompleted ? "Completed" : "Rooted Inside & Out"}</span>
            </div>
            <div style="font-weight:700;font-size:13px;margin-bottom:4px">${esc(room.ritualTitle)}</div>
            <p style="margin:0 0 6px;font-size:12px;color:var(--text-secondary)">${esc(room.ritualSteps)}</p>
            <div style="font-size:11px;color:var(--text-muted);margin-bottom:10px">${esc(room.ritualBenefit)}</div>
            <button type="button" class="btn ${room.ritualCompleted ? "btn-secondary" : "btn-primary"} btn-sm" style="width:100%" id="btn-complete-ritual">
              ${room.ritualCompleted ? "✓ Ritual Logged (Synced to Admin)" : "Mark Ritual Complete"}
            </button>
          </div>

          <div class="card card-tight">
            <div class="card-head" style="margin-bottom:6px">
              <div class="card-title">All-Ages Video Tie-In</div>
              <select id="video-week-select" aria-label="Choose week video" class="input" style="width:auto;padding:4px 8px;font-size:11.5px">
                ${D.videoTieins.map((v, i) => `<option value="${i}" ${i === state.videoWeekIdx ? "selected" : ""}>W${i + 1}: ${esc(v.theme)}</option>`).join("")}
              </select>
            </div>
            <div style="font-weight:700;font-size:12.5px">${esc(video.video_title)}</div>
            <div style="font-size:11px;color:var(--accent-text);font-weight:600;margin:2px 0 4px">${esc(video.duration_label)}</div>
            <p style="margin:0;font-size:11.5px;color:var(--text-secondary)">${esc(video.all_ages_hook)}</p>
          </div>
        </div>

        <!-- 1-Tap Care Micro-Logger Roster (Ordered FIRST on Mobile!) -->
        <div class="card span-5 teacher-roster-card">
          <div class="card-head">
            <div>
              <div class="card-title">1-Tap Check-In &amp; Care Micro-Logger</div>
              <div style="font-size:11.5px;color:var(--text-muted)">Zero typing · 1-tap Undo on every log</div>
            </div>
            <span class="badge badge-neutral tnum">${roomStudents.filter((s) => s.checkedIn).length}/${roomStudents.length} In</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${roomStudents.map((s) => `
              <div style="padding:9px;border:1px solid var(--border);border-radius:9px;background:var(--bg-subtle)">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:7px">
                  <div style="display:flex;align-items:center;gap:8px">
                    <img src="${s.avatar}" alt="${esc(s.name)}" class="avatar avatar-sm"/>
                    <div>
                      <div style="font-weight:700;font-size:12.5px">
                        ${esc(s.name)} <span style="font-weight:500;color:var(--text-muted)">${esc(s.age)}</span>
                        ${s.joyCount ? `<span class="badge badge-accent" style="margin-left:4px">★ ${s.joyCount} Joy</span>` : ""}
                      </div>
                      <div style="font-size:11px;color:var(--text-secondary)">${esc(s.lastCare)} ${s.allergy !== "None" ? `· <span style="color:var(--danger);font-weight:600">${esc(s.allergy)}</span>` : ""}</div>
                    </div>
                  </div>
                  <span class="badge ${s.checkedIn ? "badge-ok" : "badge-neutral"}">${s.checkedIn ? "In" : "Out"}</span>
                </div>
                <div class="care-btn-row">
                  <button type="button" class="btn btn-secondary btn-xs" data-care="${s.id}|In">${s.checkedIn ? "✓ In" : "Check In"}</button>
                  <button type="button" class="btn btn-secondary btn-xs" data-care="${s.id}|Meal">Meal</button>
                  <button type="button" class="btn btn-secondary btn-xs" data-care="${s.id}|Nap">Nap</button>
                  <button type="button" class="btn btn-secondary btn-xs" data-care="${s.id}|Potty">Potty</button>
                  <button type="button" class="btn btn-soft btn-xs" data-care="${s.id}|Joy">★ Joy</button>
                  <button type="button" class="btn btn-secondary btn-xs" data-open-release="${s.id}">Release</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <!-- LIVE Interactive QR Batch Scan & 1-Tap Verification -->
        <div class="card span-7">
          <div class="card-head">
            <div>
              <div class="card-title">2:30 PM Batch Scan &amp; 1-Tap Verification</div>
              <div style="font-size:11.5px;color:var(--text-muted)">Auto-sorts completed sheets · Verify publishes live to Parent &amp; Research</div>
            </div>
            ${state.batchScanStage === "idle" ? `
              <button type="button" class="btn btn-primary btn-sm" id="btn-run-batch-scan">Run 2:30 PM Batch Scan</button>
            ` : state.batchScanStage === "scanning" ? `
              <span class="badge badge-accent">Scanning &amp; Auto-Sorting…</span>
            ` : `
              <span class="badge badge-ok">${state.verifiedScanIds.length}/${scans.length} Verified</span>
            `}
          </div>

          ${state.batchScanStage === "idle" ? `
            <div style="padding:20px 14px;text-align:center;border:1px dashed var(--border-strong);border-radius:10px;background:var(--bg-subtle)">
              <div style="font-weight:700;font-size:13.5px;margin-bottom:4px">Ready to scan afternoon stack (${scans.length} completed sheets)</div>
              <p style="margin:0 0 12px;font-size:12px;color:var(--text-secondary)">Drop the classroom stack in the feeder. Each sheet auto-routes to the child's portfolio with observed skills ready for your 1-tap verification.</p>
              <button type="button" class="btn btn-primary" id="btn-run-batch-scan-2">Run 2:30 PM Batch Scan</button>
            </div>
          ` : state.batchScanStage === "scanning" ? `
            <div style="padding:24px 14px;text-align:center;border:1px solid var(--border);border-radius:10px;background:var(--bg-subtle)">
              <div style="font-weight:700;font-size:14px;color:var(--accent-text);margin-bottom:6px">Auto-sorting sheets to Maya, Liam &amp; Zoe…</div>
              <div style="height:6px;background:var(--border);border-radius:99px;overflow:hidden;max-width:320px;margin:0 auto">
                <div style="width:78%;height:100%;background:var(--accent);border-radius:99px"></div>
              </div>
            </div>
          ` : `
            <div style="display:flex;flex-direction:column;gap:9px">
              ${scans.map((sc) => {
                const st = getStudent(sc.childId);
                const isVerified = state.verifiedScanIds.includes(sc.id);
                const chosenSupport = state.scanSupportOverrides[sc.id] || sc.defaultSupport;
                return `
                  <div style="padding:10px 11px;border:1px solid ${isVerified ? "var(--ok)" : "var(--border)"};border-radius:10px;background:var(--bg-subtle)">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px">
                      <div style="display:flex;align-items:center;gap:8px">
                        <img src="${st.avatar}" alt="${esc(st.name)}" class="avatar avatar-sm"/>
                        <div>
                          <div style="font-weight:700;font-size:12.5px">${esc(st.name)} · ${esc(sc.subject)}</div>
                          <div style="font-size:11px;color:var(--text-muted)">${esc(sc.title)} · <span class="mono">${esc(sc.tnCode)}</span></div>
                        </div>
                      </div>
                      <span class="badge ${isVerified ? "badge-ok" : "badge-neutral"}">${isVerified ? "✓ Synced to Parent & Research" : "Awaiting 1-Tap Verify"}</span>
                    </div>
                    <ul style="margin:0 0 8px;padding-left:16px;font-size:11.5px;color:var(--text-secondary)">
                      ${sc.observedSkills.map((sk) => `<li>${esc(sk)}</li>`).join("")}
                    </ul>
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                      <div class="segmented">
                        ${["Independent", "Light Prompt", "Hand-over-Hand"].map((lvl) => `
                          <button type="button" class="seg-btn ${chosenSupport === lvl ? "active" : ""}" data-scan-support="${sc.id}|${lvl}" ${isVerified ? "disabled" : ""}>${lvl}</button>
                        `).join("")}
                      </div>
                      ${isVerified
                        ? `<button type="button" class="btn btn-secondary btn-xs" data-undo-scan="${sc.id}">Undo Publish</button>`
                        : `<button type="button" class="btn btn-primary btn-sm" data-verify-scan="${sc.id}">Verify &amp; Sync to Parent</button>`
                      }
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          `}
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // PARENT EXPERIENCE (Warm, Jargon-Free, Family-Scoped, Real Privacy Switch)
  // ==========================================================================
  function renderParentTrajectoryChart(child) {
    const data = state.trendRange === "12" ? child.trends12 : child.trends6;
    const labels = data.labels;
    const W = 520, H = 196;
    const padL = 82, padR = 16, padT = 16, padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const domains = [
      { key: "literacy", label: "Literacy", color: "#2D6A4F" },
      { key: "math", label: "Early Math", color: "#3B5BDB" },
      { key: "motor", label: "Fine Motor", color: "#B4533C" },
      { key: "sensory", label: "Sensory & Calm", color: "#0F766E" }
    ];

    const visibleDomains = state.trendDomain === "all"
      ? domains
      : domains.filter((d) => d.key === state.trendDomain);

    const xFor = (i) => padL + (i / Math.max(1, labels.length - 1)) * plotW;
    const yFor = (val) => padT + plotH - ((val - 1) / 3) * plotH;

    const smoothPath = (vals) => {
      const pts = vals.map((v, i) => [xFor(i), yFor(v)]);
      let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
      for (let i = 0; i < pts.length - 1; i++) {
        const [x0, y0] = pts[i];
        const [x1, y1] = pts[i + 1];
        const cx = ((x0 + x1) / 2).toFixed(1);
        d += ` C ${cx} ${y0.toFixed(1)}, ${cx} ${y1.toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}`;
      }
      return { d, pts };
    };

    const yStages = [
      { val: 4, label: "Ready for Next" },
      { val: 3, label: "Steady" },
      { val: 2, label: "Practicing" },
      { val: 1, label: "Exploring" }
    ];

    const milestones = child.trends6.milestones || [];
    const activeMs = milestones[state.activeMilestoneIdx] || milestones[0];

    return `
      <div class="chart-box">
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img" aria-label="Child growth trajectory chart">
          ${yStages.map((ys) => {
            const y = yFor(ys.val);
            return `
              <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-dasharray="3 3" stroke-width="1"/>
              <text x="${padL - 8}" y="${(y + 3).toFixed(1)}" text-anchor="end" font-size="9.5" fill="var(--text-muted)" font-family="Inter,sans-serif" font-weight="600">${ys.label}</text>
            `;
          }).join("")}

          ${labels.map((lb, i) => `
            <text x="${xFor(i).toFixed(1)}" y="${H - 6}" text-anchor="middle" font-size="9.5" fill="var(--text-muted)" font-family="Inter,sans-serif">${lb}</text>
          `).join("")}

          ${visibleDomains.map((dom) => {
            const vals = data[dom.key];
            const { d, pts } = smoothPath(vals);
            return `
              <path d="${d}" fill="none" stroke="${dom.color}" stroke-width="2.6" stroke-linecap="round" opacity="0.95"/>
              ${pts.map(([x, y], idx) => `
                <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${idx === pts.length - 1 ? 4.2 : 2.8}" fill="${dom.color}" stroke="var(--surface)" stroke-width="1.5"/>
              `).join("")}
            `;
          }).join("")}
        </svg>

        <div class="chart-tooltip">
          <div>
            <span class="badge badge-accent" style="margin-right:6px">${esc(activeMs.wk)} · ${esc(activeMs.domain)}</span>
            <span style="color:var(--text)">${esc(activeMs.text)}</span>
          </div>
          <div style="display:flex;gap:4px;flex-wrap:wrap">
            ${milestones.map((m, idx) => `
              <button type="button" class="btn ${idx === state.activeMilestoneIdx ? "btn-primary" : "btn-secondary"} btn-xs" data-ms-idx="${idx}">${esc(m.wk)}</button>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderParent() {
    const allowedIds = allowedParentChildIds();
    if (!allowedIds.includes(state.parentChildId)) {
      state.parentChildId = allowedIds[0];
    }
    const familyKids = allowedIds.map((id) => getStudent(id)).filter(Boolean);
    const child = getStudent(state.parentChildId) || familyKids[0];
    const room = getClassroom(child.classroomId);
    const video = D.videoTieins[0];

    const domainCards = [
      { key: "literacy", name: "Literacy & Sounds", val: child.stages.literacy },
      { key: "math", name: "Early Math", val: child.stages.math },
      { key: "motor", name: "Fine Motor", val: child.stages.motor },
      { key: "sensory", name: "Sensory & Inner Calm", val: child.stages.sensory }
    ];

    return `
      <main class="shell">
        <!-- Child Header with Quick Message Shortcut (No Scrolling Needed on Mobile!) -->
        <div class="page-header">
          <div style="display:flex;align-items:center;gap:12px">
            <img src="${child.avatar}" alt="${esc(child.name)}" class="avatar avatar-lg"/>
            <div>
              <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap">
                <h1 class="page-title">${esc(child.name)}'s Rooted Progress™</h1>
                <span class="badge badge-ok">Checked In · ${esc(child.checkInTime)}</span>
              </div>
              <p class="page-sub">${esc(room.name)} (${esc(child.age)}) · ${esc(room.teacher)}</p>
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            ${familyKids.length > 1 ? `
              <div class="segmented" aria-label="Your children">
                ${familyKids.map((fk) => `
                  <button type="button" class="seg-btn ${state.parentChildId === fk.id ? "active" : ""}" data-parent-child="${fk.id}" aria-pressed="${state.parentChildId === fk.id}">
                    ${esc(fk.name.split(" ")[0])} (${esc(fk.classroomId)})
                  </button>
                `).join("")}
              </div>
            ` : ""}
            <button type="button" class="btn btn-secondary btn-sm" id="btn-jump-message">Message ${esc(room.teacher)}</button>
            <button type="button" class="btn btn-primary btn-sm" id="btn-print-home">Print Tonight at Home</button>
          </div>
        </div>

        <!-- 4-Domain Growth Stage Pips -->
        <div class="kpi-grid" style="margin-bottom:12px">
          ${domainCards.map((d) => `
            <div class="card card-tight">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;margin-bottom:6px;flex-wrap:wrap">
                <span style="font-size:12px;font-weight:700">${esc(d.name)}</span>
                <span class="badge badge-accent">${stageLabel(d.val)}</span>
              </div>
              <div class="pips">
                ${[1, 2, 3, 4].map((p) => `<div class="pip ${p <= d.val ? "filled" : ""}"></div>`).join("")}
              </div>
              <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--text-muted);margin-top:4px">
                <span>Exploring</span><span>Ready</span>
              </div>
            </div>
          `).join("")}
        </div>

        <!-- Visible Growth Trajectory + Side-by-Side Then vs. Now -->
        <div class="bento bento-12" style="margin-bottom:12px">
          <div class="card span-7">
            <div class="card-head">
              <div>
                <div class="card-title">Visible Growth Trajectory</div>
                <div style="font-size:11.5px;color:var(--text-muted)">Warm developmental momentum across all 4 domains — zero letter grades</div>
              </div>
              <div class="segmented">
                <button type="button" class="seg-btn ${state.trendRange === "6" ? "active" : ""}" data-trend-range="6" aria-pressed="${state.trendRange === "6"}">6 Weeks</button>
                <button type="button" class="seg-btn ${state.trendRange === "12" ? "active" : ""}" data-trend-range="12" aria-pressed="${state.trendRange === "12"}">12 Weeks</button>
              </div>
            </div>

            <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px">
              ${[
                { k: "all", l: "All 4 Domains" },
                { k: "literacy", l: "Literacy" },
                { k: "math", l: "Early Math" },
                { k: "motor", l: "Fine Motor" },
                { k: "sensory", l: "Sensory & Calm" }
              ].map((f) => `
                <button type="button" class="btn ${state.trendDomain === f.k ? "btn-primary" : "btn-secondary"} btn-xs" data-trend-domain="${f.k}">${f.l}</button>
              `).join("")}
            </div>

            ${renderParentTrajectoryChart(child)}
          </div>

          <div class="card span-5">
            <div class="card-head">
              <div>
                <div class="card-title">6-Week "Then vs. Now" Keepsake</div>
                <div style="font-size:11.5px;color:var(--text-muted)">Real completed classroom work side by side</div>
              </div>
              <span class="badge badge-ok">Visible Progress</span>
            </div>
            ${state.parentConsent.completedWork ? `
              <div class="bento bento-2">
                <div>
                  <div class="card-kicker" style="margin-bottom:4px">${esc(child.thenNow.thenLabel)}</div>
                  ${renderChildWorksheetSvg(child, "then")}
                  <p style="margin:6px 0 0;font-size:11.5px;color:var(--text-secondary)">${esc(child.thenNow.thenCaption)}</p>
                </div>
                <div>
                  <div class="card-kicker" style="margin-bottom:4px;color:var(--accent-text)">${esc(child.thenNow.nowLabel)}</div>
                  ${renderChildWorksheetSvg(child, "now")}
                  <p style="margin:6px 0 0;font-size:11.5px;color:var(--text)">${esc(child.thenNow.nowCaption)}</p>
                </div>
              </div>
            ` : `
              <div style="padding:18px;border:1px dashed var(--border-strong);border-radius:10px;background:var(--bg-subtle);text-align:center">
                <div style="font-weight:700;font-size:13px;margin-bottom:4px">Completed work is hidden by your privacy setting</div>
                <p style="margin:0;font-size:12px;color:var(--text-secondary)">Turn <strong>Completed Work in Portal</strong> back on in Privacy Settings below whenever you'd like to view keepsakes.</p>
              </div>
            `}
          </div>
        </div>

        <!-- Today's Completed Work + Tonight at Home & Video Tie-In -->
        <div class="bento bento-12" style="margin-bottom:12px">
          <div class="card span-7">
            <div class="card-head">
              <div>
                <div class="card-title">Today's Completed Work &amp; Observed Skills</div>
                <div style="font-size:11.5px;color:var(--text-muted)">Checked by ${esc(room.teacher)}</div>
              </div>
              ${state.parentConsent.completedWork ? `<span class="badge badge-accent tnum">${child.completedWork.length} ${child.completedWork.length === 1 ? "Sheet" : "Sheets"}</span>` : `<span class="badge badge-neutral">Hidden</span>`}
            </div>
            ${state.parentConsent.completedWork ? `
              <div style="display:flex;flex-direction:column;gap:9px">
                ${child.completedWork.map((w) => `
                  <div style="padding:11px;border:1px solid var(--border);border-radius:10px;background:var(--bg-subtle)">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:5px">
                      <div>
                        <span class="badge badge-accent">${esc(w.subject)}</span>
                        <strong style="font-size:13px;margin-left:6px">${esc(w.title)}</strong>
                      </div>
                      <span class="badge badge-ok">${esc(w.support)}</span>
                    </div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:6px">
                      ${w.skills.map((sk) => `<span class="badge badge-neutral">✓ ${esc(sk)}</span>`).join("")}
                    </div>
                    <p style="margin:0;font-size:12px;color:var(--text);font-style:italic">"${esc(w.teacherNote)}"</p>
                    <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:11px;color:var(--text-muted)">
                      <span>${esc(w.date)}</span>
                      <span>Tennessee Early Learning Goal</span>
                    </div>
                  </div>
                `).join("")}
              </div>
            ` : `
              <div style="padding:18px;border:1px dashed var(--border-strong);border-radius:10px;background:var(--bg-subtle);text-align:center">
                <div style="font-weight:700;font-size:13px;margin-bottom:4px">Completed work is hidden by your privacy setting</div>
                <p style="margin:0;font-size:12px;color:var(--text-secondary)">Turn <strong>Completed Work in Portal</strong> back on below to view daily teacher-checked sheets.</p>
              </div>
            `}
          </div>

          <div class="span-5" style="display:flex;flex-direction:column;gap:12px">
            <div class="card">
              <div class="card-head">
                <div class="card-title">Tonight at Home · 2 Min</div>
                <button type="button" class="btn btn-soft btn-xs" id="btn-print-home-2">Print Sheet</button>
              </div>
              <div style="font-weight:700;font-size:13px;margin-bottom:4px">${esc(child.tonightAtHome.title)}</div>
              <p style="margin:0 0 8px;font-size:12px;color:var(--text-secondary)">${esc(child.tonightAtHome.prompt)}</p>
              <div style="padding:8px 10px;border-radius:8px;background:var(--accent-soft);color:var(--accent-text);font-size:12px">
                <strong>Rooted Moment:</strong> ${esc(child.tonightAtHome.rootedMoment)}
              </div>
            </div>

            <div class="card card-tight">
              <div class="card-head" style="margin-bottom:5px">
                <div class="card-title">This Week's Family Video Tie-In</div>
                <span class="badge badge-neutral">${esc(video.duration_label)}</span>
              </div>
              <div style="font-weight:700;font-size:12.5px">${esc(video.video_title)}</div>
              <p style="margin:4px 0 6px;font-size:11.5px;color:var(--text-secondary)">${esc(video.tonight_at_home_bridge)}</p>
              <div style="font-size:11px;color:var(--accent-text);font-weight:600">${esc(video.scripture_or_value)}</div>
            </div>
          </div>
        </div>

        <!-- Care Timeline, Teacher Message (with Sent Thread!), & Privacy Settings -->
        <div class="bento bento-12">
          <div class="card span-4">
            <div class="card-head">
              <div class="card-title">Today's Care Timeline</div>
              <span class="badge badge-ok">Updated Live</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:7px">
              ${child.careTimeline.map((ev) => `
                <div style="display:flex;gap:8px;align-items:flex-start;font-size:12px">
                  <span class="mono tnum" style="color:var(--text-muted);min-width:60px;font-size:11px">${esc(ev.time)}</span>
                  <div><strong>${esc(ev.type)}:</strong> <span style="color:var(--text-secondary)">${esc(ev.note)}</span></div>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="card span-4" id="parent-message-card">
            <div class="card-head">
              <div class="card-title">Message ${esc(room.teacher)}</div>
              <span class="badge badge-accent">Direct Note</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:8px;max-height:110px;overflow-y:auto">
              ${parentThreadFor(child).map((pm) => `
                <div style="padding:6px 9px;border-radius:8px;background:var(--bg-subtle);border:1px solid var(--border);font-size:12px">
                  <div style="font-size:10.5px;color:var(--text-muted);margin-bottom:1px"><strong>${esc(pm.sender)}</strong> · ${esc(pm.time)}</div>
                  <div>${esc(pm.text)}</div>
                </div>
              `).join("")}
            </div>
            <div style="display:flex;gap:6px;margin-bottom:10px">
              <label for="parent-msg-input" class="hide-sm" style="position:absolute;width:1px;height:1px;overflow:hidden">Message to teacher</label>
              <input id="parent-msg-input" class="input" placeholder="Quick note about ${esc(child.name.split(" ")[0])} for pickup or bedtime..." value="${esc(state.parentMsgDraft)}" />
              <button type="button" class="btn btn-primary btn-sm" id="btn-send-parent-msg">Send</button>
            </div>
            <div class="card-kicker" style="margin-bottom:5px">Authorized Pickup List</div>
            <div style="display:flex;gap:5px;flex-wrap:wrap">
              ${child.pickups.map((p) => `<span class="badge badge-neutral">✓ ${esc(p)}</span>`).join("")}
            </div>
          </div>

          <div class="card span-4">
            <div class="card-head">
              <div class="card-title">Family Privacy Settings</div>
              <span class="badge badge-ok">Parent Controlled</span>
            </div>
            <div class="switch-row">
              <div>
                <div style="font-weight:600;font-size:12px">Classroom Photos</div>
                <div style="font-size:11px;color:var(--text-muted)">Private family feed only</div>
              </div>
              <button type="button" class="switch-hit" data-consent="photos" role="switch" aria-checked="${state.parentConsent.photos}" aria-label="Classroom Photos">
                <span class="switch ${state.parentConsent.photos ? "on" : ""}"></span>
              </button>
            </div>
            <div class="switch-row">
              <div>
                <div style="font-weight:600;font-size:12px">Completed Work in Portal</div>
                <div style="font-size:11px;color:var(--text-muted)">Show teacher-checked sheets &amp; Then vs. Now</div>
              </div>
              <button type="button" class="switch-hit" data-consent="completedWork" role="switch" aria-checked="${state.parentConsent.completedWork}" aria-label="Completed Work in Portal">
                <span class="switch ${state.parentConsent.completedWork ? "on" : ""}"></span>
              </button>
            </div>
            <div class="switch-row">
              <div>
                <div style="font-weight:600;font-size:12px">Help Improve Early Learning</div>
                <div style="font-size:11px;color:var(--text-muted)">Shared without your child's name, only if you say yes</div>
              </div>
              <button type="button" class="switch-hit" data-consent="research" role="switch" aria-checked="${state.parentConsent.research}" aria-label="Help Improve Early Learning">
                <span class="switch ${state.parentConsent.research ? "on" : ""}"></span>
              </button>
            </div>
            <p style="margin:8px 0 0;font-size:11.5px;color:var(--accent-text);font-weight:600">
              Your child's work is never sold or shared outside our school.
            </p>
          </div>
        </div>
      </main>
    `;
  }

  // ==========================================================================
  // Modals (Safe-Release, Print At-Home, TN Packet, Complete B2B Pitch + Form)
  // ==========================================================================
  function renderModal() {
    const root = document.getElementById("modal-root");
    if (!root) return;
    if (!state.modal) { root.innerHTML = ""; return; }

    let content = "";
    const m = state.modal;

    if (m.type === "release") {
      const st = getStudent(m.childId);
      content = `
        <div class="modal" role="dialog" aria-modal="true" aria-label="Safe Release">
          <div class="card-head">
            <div>
              <div class="card-title">Authorized Pickup &amp; Safe-Release · ${esc(st.name)}</div>
              <div style="font-size:11.5px;color:var(--text-muted)">Only approved contacts may sign out a child without Director override</div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
          </div>

          <div class="card-kicker" style="margin-bottom:6px">Approved Pickup Contacts</div>
          <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px">
            ${st.pickups.map((p) => `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg-subtle);flex-wrap:wrap">
                <strong style="font-size:12.5px">${esc(p)}</strong>
                <button type="button" class="btn btn-primary btn-xs" data-confirm-release="${st.id}|${esc(p)}">Verify Photo ID &amp; Release</button>
              </div>
            `).join("")}
          </div>

          <div style="padding:11px;border:1px solid color-mix(in srgb, var(--danger) 35%, var(--border));border-radius:8px;background:var(--danger-soft)">
            <label for="unlisted-pickup-name" style="font-weight:700;font-size:12px;color:var(--danger);display:block;margin-bottom:6px">Someone not on the list?</label>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <input id="unlisted-pickup-name" class="input" style="flex:1;min-width:180px" placeholder="Name of person picking up" />
              <button type="button" class="btn btn-danger-soft btn-sm" id="btn-test-unlisted">Verify Photo ID &amp; Request Director Override</button>
            </div>
            <div id="unlisted-msg" style="font-size:11.5px;margin-top:6px;color:var(--danger);font-weight:600"></div>
          </div>
        </div>
      `;
    } else if (m.type === "print-home") {
      const child = getStudent(state.parentChildId) || getStudent("s-maya");
      content = `
        <div class="modal modal-wide print-area" role="dialog" aria-modal="true" aria-label="Printable Tonight at Home Sheet">
          <div class="card-head no-print">
            <div class="card-title">Printable "Tonight at Home" Sheet · ${esc(child.name)}</div>
            <div style="display:flex;gap:6px">
              <button type="button" class="btn btn-primary btn-sm" id="btn-trigger-print">Print / Save PDF</button>
              <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
            </div>
          </div>
          <div class="paper-sheet" style="padding:20px">
            <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid #2D6A4F;padding-bottom:12px;margin-bottom:14px;flex-wrap:wrap;gap:10px">
              <div style="display:flex;align-items:center;gap:12px">
                <img src="${child.avatar}" alt="${esc(child.name)}" style="width:56px;height:56px;border-radius:12px;object-fit:cover;border:2px solid #2D6A4F"/>
                <div>
                  <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:#1B4733">${esc(getBrand().name)} · Rooted Progress™ Family Keepsake</div>
                  <h2 style="font-size:20px;margin:2px 0;color:#161B18">${esc(child.name)} — Tonight at Home (2 Min)</h2>
                  <div style="font-size:12px;color:#434E47">Screen-free kitchen-table connection · Week 1: Seeds &amp; Sprouts</div>
                </div>
              </div>
              <span class="badge badge-ok">Family Edition</span>
            </div>
            <div style="padding:14px;background:#F3F8F5;border:1px solid #C8E6D6;border-radius:10px;margin-bottom:12px">
              <div style="font-weight:800;font-size:14px;color:#1B4733;margin-bottom:4px">${esc(child.tonightAtHome.title)}</div>
              <p style="margin:0;font-size:13px;color:#161B18;line-height:1.5">${esc(child.tonightAtHome.prompt)}</p>
            </div>
            <div style="padding:14px;background:#FAF9F6;border:1px solid #E5E2D9;border-radius:10px">
              <div style="font-weight:800;font-size:13px;color:#1B4733;margin-bottom:4px">Rooted Inside &amp; Out · Bedtime Calm</div>
              <p style="margin:0;font-size:12.5px;color:#434E47">${esc(child.tonightAtHome.rootedMoment)}</p>
            </div>
          </div>
        </div>
      `;
    } else if (m.type === "tn-packet") {
      content = `
        <div class="modal modal-wide print-area" role="dialog" aria-modal="true" aria-label="Tennessee DHS Licensing Packet">
          <div class="card-head no-print">
            <div>
              <div class="card-title">Tennessee DHS Licensing &amp; Ratio Audit Packet</div>
              <div style="font-size:11.5px;color:var(--text-muted)">Ready for state inspection · Generated live</div>
            </div>
            <div style="display:flex;gap:6px">
              <button type="button" class="btn btn-primary btn-sm" id="btn-trigger-print">Print / Export PDF</button>
              <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
            </div>
          </div>
          <div class="paper-sheet" style="padding:16px">
            <div style="display:flex;justify-content:space-between;border-bottom:1.5px solid #161B18;padding-bottom:8px;margin-bottom:10px;flex-wrap:wrap;gap:6px">
              <div>
                <strong style="font-size:15px">${esc(getBrand().name)} — Daily TN DHS Compliance Packet</strong>
                <div style="font-size:11px;color:#475569">Robertson County / White House, TN · Illustrative Demo Audit</div>
              </div>
              <span class="badge badge-ok">100% Within TN Limits</span>
            </div>
            <div style="font-weight:700;font-size:12px;margin-bottom:5px">1. Classroom Ratio Snapshot</div>
            <div class="table-wrap" tabindex="0">
              <table style="margin-bottom:12px">
                <thead><tr><th>Room</th><th>Age</th><th>Present</th><th>Staff</th><th>Live Ratio</th><th>TN Max</th></tr></thead>
                <tbody>
                  ${state.classrooms.map((c) => `
                    <tr><td>${c.id}</td><td>${esc(c.ageLabel)}</td><td>${c.presentCount}</td><td>${c.staffCount}</td><td>1:${(c.presentCount/c.staffCount).toFixed(1).replace(/\.0$/,"")}</td><td>${esc(c.tnRatioLabel)}</td></tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
            <div style="font-weight:700;font-size:12px;margin-bottom:5px">2. Verified Safe-Release &amp; Sign-Out Log</div>
            <div class="table-wrap" tabindex="0">
              <table style="margin-bottom:12px">
                <thead><tr><th>Time</th><th>Child</th><th>Picked Up By</th><th>Released By</th></tr></thead>
                <tbody>
                  ${state.releaseLogs.map((r) => `<tr><td>${esc(r.time)}</td><td>${esc(r.child)}</td><td>${esc(r.pickedUpBy)}</td><td>${esc(r.releasedBy)}</td></tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    } else if (m.type === "b2b") {
      const kids = state.roiStudentsCount;
      const rooms = Math.max(3, Math.round(kids / 11));
      const hrsSavedWk = Math.round(rooms * 3.8);
      const printSaveYr = Math.round(kids * 2 * 240 * 0.074);
      content = `
        <div class="modal modal-wide" role="dialog" aria-modal="true" aria-label="White-Label Childcare OS Pitch">
          <div class="card-head">
            <div>
              <div class="card-title">White-Label Childcare OS · For Directors</div>
              <div style="font-size:11.5px;color:var(--text-muted)">White-Label Early Learning OS · Launch under your school's brand in under 48 hours</div>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
          </div>

          <div class="bento bento-3" style="margin-bottom:14px">
            ${D.marketing.b2bHooks.map((h) => `
              <div style="padding:11px;border:1px solid var(--border);border-radius:9px;background:var(--bg-subtle)">
                <div style="font-weight:700;font-size:12.5px;margin-bottom:4px">${esc(h.title)}</div>
                <p style="margin:0;font-size:11.5px;color:var(--text-secondary)">${esc(h.desc)}</p>
              </div>
            `).join("")}
          </div>

          <div style="padding:14px;border:1px solid var(--border);border-radius:10px;background:var(--bg-subtle);margin-bottom:14px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;flex-wrap:wrap;gap:6px">
              <label for="roi-slider" class="field-label">Your Center Size: <strong class="tnum">${kids} students</strong> (~${rooms} classrooms)</label>
              <span class="badge badge-neutral">Illustrative estimates</span>
            </div>
            <input type="range" id="roi-slider" min="30" max="200" step="6" value="${kids}" style="width:100%;accent-color:var(--accent)" />
            <div class="bento bento-3" style="margin-top:10px">
              <div class="card card-tight">
                <div class="card-kicker">Teacher Time Saved</div>
                <div class="kpi-val tnum" style="font-size:19px;color:var(--accent-text)">${hrsSavedWk} hrs/wk</div>
                <div class="kpi-label">Illustrative estimate</div>
              </div>
              <div class="card card-tight">
                <div class="card-kicker">Print-Hybrid Savings</div>
                <div class="kpi-val tnum" style="font-size:19px;color:var(--ok)">$${printSaveYr.toLocaleString()}/yr</div>
                <div class="kpi-label">vs. standard color laser</div>
              </div>
              <div class="card card-tight">
                <div class="card-kicker">Brand Launch</div>
                <div class="kpi-val tnum" style="font-size:19px">&lt; 48 hrs</div>
                <div class="kpi-label">Your logo, colors &amp; domain</div>
              </div>
            </div>
          </div>

          ${state.b2bShowForm ? (state.b2bSubmitted ? `
            <div class="banner banner-info" style="margin-bottom:0">
              <div><strong>Walkthrough requested!</strong> We'll follow up with a private 15-minute live walkthrough tailored to your center.</div>
            </div>
          ` : `
            <form id="b2b-walkthrough-form" style="padding:12px;border:1px solid var(--border);border-radius:10px;background:var(--bg-subtle);display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <div class="field-row">
                <label class="field-label" for="b2b-name">Your Name</label>
                <input id="b2b-name" class="input" required placeholder="Director name" />
              </div>
              <div class="field-row">
                <label class="field-label" for="b2b-school">School Name</label>
                <input id="b2b-school" class="input" required placeholder="Academy name" />
              </div>
              <div class="field-row">
                <label class="field-label" for="b2b-email">Work Email</label>
                <input id="b2b-email" type="email" class="input" required placeholder="director@yourschool.org" />
              </div>
              <div class="field-row" style="justify-content:flex-end">
                <button type="submit" class="btn btn-primary" style="width:100%">Request 15-Min Walkthrough</button>
              </div>
            </form>
          `) : `
            <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end">
              <button type="button" class="btn btn-secondary" id="btn-b2b-book">Schedule a 15-Min White-Label Demo</button>
              <button type="button" class="btn btn-primary" id="btn-b2b-customize">Try it with my school's name →</button>
            </div>
          `}
        </div>
      `;
    } else if (m.type === "batch-print") {
      content = `
        <div class="modal print-area" role="dialog" aria-modal="true" aria-label="Batch Print Queue">
          <div class="card-head no-print">
            <div class="card-title">9:00 AM Batch Print Queue Ready (${state.printStudentsCount} Sheets)</div>
            <button type="button" class="btn btn-ghost btn-sm" data-close-modal aria-label="Close">✕</button>
          </div>
          <p style="font-size:12.5px;color:var(--text-secondary);margin:0 0 12px">
            Mode: <strong>${state.printColorMode === "color" ? "Color Keepsake (Ink-Tank Hybrid)" : "B&W Toner-Saver"}</strong> · Sorted by Classroom C1 → C5 with personalized 3D Mini avatars and auto-sort QR codes.
          </p>
          <div style="display:flex;gap:8px;justify-content:flex-end" class="no-print">
            <button type="button" class="btn btn-secondary btn-sm" data-close-modal>Close</button>
            <button type="button" class="btn btn-primary btn-sm" id="btn-trigger-print">Send to Printer</button>
          </div>
        </div>
      `;
    }

    root.innerHTML = `<div class="modal-backdrop" id="modal-backdrop">${content}</div>`;
  }

  function renderTour() {
    const root = document.getElementById("tour-root");
    if (!root) return;
    if (state.tourStep < 0 || state.tourStep >= TOUR_STEPS.length) {
      root.innerHTML = "";
      return;
    }
    const step = TOUR_STEPS[state.tourStep];
    root.innerHTML = `
      <div class="tour-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px">
          <span class="badge badge-accent">Guided Workflow Tour · ${state.tourStep + 1}/${TOUR_STEPS.length}</span>
          <button type="button" class="btn btn-ghost btn-xs" id="btn-tour-close" aria-label="Close tour">✕</button>
        </div>
        <div style="font-weight:800;font-size:13.5px;margin-bottom:4px">${esc(step.title)}</div>
        <p style="margin:0 0 10px;font-size:12px;color:var(--text-secondary);line-height:1.45">${esc(step.body)}</p>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <button type="button" class="btn btn-secondary btn-xs" id="btn-tour-prev" ${state.tourStep === 0 ? "disabled" : ""}>← Back</button>
          <button type="button" class="btn btn-primary btn-xs" id="btn-tour-next">
            ${state.tourStep === TOUR_STEPS.length - 1 ? "Finish Tour" : "Next Step →"}
          </button>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // Master Render (with ViewKey Scroll Reset & Role Enforcement)
  // ==========================================================================
  function currentViewKey() {
    return [
      state.signedIn ? "in" : "out",
      state.role,
      state.adminTab,
      state.teacherRoomId,
      state.floaterMode ? "flt" : "cls",
      state.parentChildId
    ].join("|");
  }

  function render() {
    applyThemeAndBrand();
    // Enforce role isolation when Presenter controls are not open (always for parent sessions)
    if (state.signedIn && state.currentUser && (!state.showPresenter || isParentSession())) {
      state.role = state.currentUser.role;
    }

    const app = document.getElementById("app");
    let body = "";
    if (!state.signedIn) {
      body = renderSignIn();
    } else if (state.role === "admin") {
      body = renderAdmin();
    } else if (state.role === "teacher") {
      body = renderTeacher();
    } else {
      body = renderParent();
    }
    app.innerHTML = renderTopbar() + body;
    renderModal();
    renderTour();
    bindEvents();

    const vk = currentViewKey();
    if (vk !== state.lastViewKey) {
      state.lastViewKey = vk;
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }

  // Escape key closes any open modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.modal) {
      state.modal = null;
      state.b2bShowForm = false;
      render();
    }
  });

  function undoVerifyScan(scanId) {
    const idx = state.verifiedScanIds.indexOf(scanId);
    if (idx === -1) return;
    state.verifiedScanIds.splice(idx, 1);
    state.researchObsCount = Math.max(1842, state.researchObsCount - 1);
    const sc = D.pendingBatchScans.find((x) => x.id === scanId);
    if (sc) {
      const st = getStudent(sc.childId);
      if (st && st.completedWork) {
        st.completedWork = st.completedWork.filter((w) => w.id !== "cw-live-" + scanId);
      }
    }
    state.researchEvents.shift();
    toast("Verification undone · Removed from Parent & Research");
    render();
  }

  function bindEvents() {
    const parentThemeBtn = document.getElementById("btn-parent-theme");
    if (parentThemeBtn) {
      parentThemeBtn.onclick = () => {
        const i = THEME_ORDER.indexOf(state.theme);
        state.theme = THEME_ORDER[(i + 1) % THEME_ORDER.length];
        render();
      };
    }

    const presenterBtn = document.getElementById("btn-toggle-presenter");
    if (presenterBtn) {
      presenterBtn.onclick = () => {
        state.showPresenter = !state.showPresenter;
        if (!state.showPresenter) state.showBrandEditor = false;
        render();
      };
    }

    document.querySelectorAll("[data-theme-set]").forEach((btn) => {
      btn.onclick = () => { state.theme = btn.getAttribute("data-theme-set"); render(); };
    });

    document.querySelectorAll("[data-brand]").forEach((btn) => {
      btn.onclick = () => {
        const b = btn.getAttribute("data-brand");
        state.brandMode = b;
        state.showBrandEditor = b === "custom";
        render();
      };
    });

    const brandInput = document.getElementById("custom-brand-input");
    if (brandInput) {
      brandInput.oninput = (e) => {
        state.customBrandName = e.target.value;
        applyThemeAndBrand();
        const bn = document.querySelector(".brand-name");
        const bi = document.querySelector(".brand-icon");
        if (bn) bn.textContent = getBrand().name;
        if (bi) bi.textContent = getBrand().initials;
      };
    }

    document.querySelectorAll("[data-swatch]").forEach((sw) => {
      sw.onclick = () => { state.customBrandAccent = sw.getAttribute("data-swatch"); render(); };
    });

    const closeBrandBar = document.getElementById("btn-close-brand-bar");
    if (closeBrandBar) closeBrandBar.onclick = () => { state.showBrandEditor = false; render(); };

    document.querySelectorAll("[data-role]").forEach((btn) => {
      btn.onclick = () => { state.role = btn.getAttribute("data-role"); render(); };
    });

    const signOutBtn = document.getElementById("btn-sign-out");
    if (signOutBtn) {
      signOutBtn.onclick = () => {
        state.signedIn = false;
        state.currentUser = null;
        state.showPresenter = false;
        render();
      };
    }

    const form = document.getElementById("signin-form");
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        state.loginEmail = document.getElementById("login-email").value.trim();
        state.loginPass = document.getElementById("login-pass").value;
        signInAs(state.loginEmail);
      };
    }
    document.querySelectorAll("[data-demo-login]").forEach((btn) => {
      btn.onclick = () => signInAs(btn.getAttribute("data-demo-login"));
    });

    // Admin
    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.onclick = () => { state.adminTab = btn.getAttribute("data-admin-tab"); render(); };
    });
    document.querySelectorAll("[data-campus]").forEach((btn) => {
      btn.onclick = () => { state.campusMode = btn.getAttribute("data-campus"); render(); };
    });
    document.querySelectorAll("[data-dispatch-floater]").forEach((btn) => {
      btn.onclick = () => {
        const c = getClassroom(btn.getAttribute("data-dispatch-floater"));
        if (!c) return;
        c.staffCount = c.staffCount > 1 ? 1 : 2;
        state.activityPulse.unshift({
          time: "Just now",
          room: c.id,
          text: c.staffCount > 1 ? "Director dispatched Floater to " + c.id : "Floater recalled from " + c.id
        });
        toast(c.staffCount > 1 ? "Floater dispatched to " + c.id : "Floater recalled from " + c.id);
        render();
      };
    });

    document.querySelectorAll("[data-print-mode]").forEach((btn) => {
      btn.onclick = () => { state.printColorMode = btn.getAttribute("data-print-mode"); render(); };
    });
    const printSlider = document.getElementById("print-students-slider");
    if (printSlider) printSlider.oninput = (e) => { state.printStudentsCount = Number(e.target.value); render(); };
    const batchPrintBtn = document.getElementById("btn-batch-print-modal");
    if (batchPrintBtn) batchPrintBtn.onclick = () => { state.modal = { type: "batch-print" }; render(); };

    const allergySearch = document.getElementById("allergy-search");
    if (allergySearch) allergySearch.oninput = (e) => { state.allergyFilter = e.target.value; render(); };

    document.querySelectorAll("[data-toggle-checkin]").forEach((btn) => {
      btn.onclick = () => {
        const st = getStudent(btn.getAttribute("data-toggle-checkin"));
        if (!st) return;
        st.checkedIn = true;
        st.checkInTime = "Just now";
        toast("Checked in: " + st.name);
        render();
      };
    });

    document.querySelectorAll("[data-export-mode]").forEach((btn) => {
      btn.onclick = () => { state.exportPreviewMode = btn.getAttribute("data-export-mode"); render(); };
    });

    // Teacher & Floater
    document.querySelectorAll("[data-teacher-room]").forEach((btn) => {
      btn.onclick = () => { state.teacherRoomId = btn.getAttribute("data-teacher-room"); render(); };
    });
    document.querySelectorAll("[data-floater-filter]").forEach((btn) => {
      btn.onclick = () => { state.floaterRoomFilter = btn.getAttribute("data-floater-filter"); render(); };
    });

    const floaterBtn = document.getElementById("btn-toggle-floater");
    if (floaterBtn) floaterBtn.onclick = () => { state.floaterMode = !state.floaterMode; render(); };

    const toggleOffline = () => {
      if (state.offlineMode) {
        const flushed = state.offlineQueue.length;
        state.offlineMode = false;
        state.offlineQueue = [];
        toast(flushed > 0 ? `Reconnected · Synced ${flushed} queued ${flushed === 1 ? "log" : "logs"}` : "Wi-Fi reconnected · All logs up to date");
      } else {
        state.offlineMode = true;
        toast("Offline mode enabled · Care logs will queue locally");
      }
      render();
    };
    const offlineBtn = document.getElementById("btn-toggle-offline");
    if (offlineBtn) offlineBtn.onclick = toggleOffline;
    const reconnectBtn = document.getElementById("btn-reconnect-now");
    if (reconnectBtn) reconnectBtn.onclick = toggleOffline;

    const ritualBtn = document.getElementById("btn-complete-ritual");
    if (ritualBtn) {
      ritualBtn.onclick = () => {
        const room = getClassroom(state.teacherRoomId);
        if (!room) return;
        room.ritualCompleted = true;
        state.activityPulse.unshift({ time: "Just now", room: room.id, text: room.teacher + " completed 30s " + room.ritualTitle });
        toast("Sensory ritual logged · Admin fidelity updated");
        render();
      };
    }

    const vidSelect = document.getElementById("video-week-select");
    if (vidSelect) vidSelect.onchange = (e) => { state.videoWeekIdx = Number(e.target.value); render(); };

    document.querySelectorAll("[data-care]").forEach((btn) => {
      btn.onclick = () => {
        const [sid, action] = btn.getAttribute("data-care").split("|");
        const st = getStudent(sid);
        if (!st) return;

        const prevCheckedIn = st.checkedIn;
        const prevCheckInTime = st.checkInTime;
        const prevLastCare = st.lastCare;
        const prevJoy = st.joyCount || 0;

        if (action === "In") {
          st.checkedIn = true;
          st.checkInTime = "Just now";
        } else if (action === "Joy") {
          st.joyCount = prevJoy + 1; // Never overwrites Meal/Nap/Potty lastCare!
        } else {
          st.lastCare = action + " · Just now";
        }

        if (st.careTimeline) {
          st.careTimeline.unshift({ time: "Just now", type: action === "In" ? "Check-In" : action, note: "Logged by classroom teacher." });
        }

        const undoCare = () => {
          st.checkedIn = prevCheckedIn;
          st.checkInTime = prevCheckInTime;
          st.lastCare = prevLastCare;
          st.joyCount = prevJoy;
          if (st.careTimeline) st.careTimeline.shift();
          toast("Undid " + (action === "In" ? "check-in" : action) + " for " + st.name);
          render();
        };

        if (state.offlineMode) {
          state.offlineQueue.push({ child: st.name, action });
          toast(`Queued offline: ${st.name} (${action})`, undoCare);
        } else if (action === "In") {
          toast(`Checked in: ${st.name}`, undoCare);
        } else if (action === "Joy") {
          toast(`Joyful moment added for ${st.name}`, undoCare);
        } else {
          toast(`Logged ${action} for ${st.name}`, undoCare);
        }
        render();
      };
    });

    // Live Batch Scan & Verify with Undo
    const startScan = () => {
      state.batchScanStage = "scanning";
      render();
      setTimeout(() => {
        state.batchScanStage = "ready";
        toast("3 completed sheets auto-sorted to Maya, Liam & Zoe");
        render();
      }, 600);
    };
    const scanBtn1 = document.getElementById("btn-run-batch-scan");
    const scanBtn2 = document.getElementById("btn-run-batch-scan-2");
    if (scanBtn1) scanBtn1.onclick = startScan;
    if (scanBtn2) scanBtn2.onclick = startScan;

    document.querySelectorAll("[data-scan-support]").forEach((btn) => {
      btn.onclick = () => {
        const [scanId, lvl] = btn.getAttribute("data-scan-support").split("|");
        state.scanSupportOverrides[scanId] = lvl;
        render();
      };
    });

    document.querySelectorAll("[data-verify-scan]").forEach((btn) => {
      btn.onclick = () => {
        const scanId = btn.getAttribute("data-verify-scan");
        const sc = D.pendingBatchScans.find((x) => x.id === scanId);
        if (!sc || state.verifiedScanIds.includes(scanId)) return;
        const support = state.scanSupportOverrides[scanId] || sc.defaultSupport;
        const st = getStudent(sc.childId);

        state.verifiedScanIds.push(scanId);
        state.researchObsCount += 1;

        if (st && st.completedWork) {
          st.completedWork.unshift({
            id: "cw-live-" + scanId,
            date: "Just now · Checked by Ms. Claire",
            subject: sc.subject,
            title: sc.title,
            tnCode: sc.tnCode,
            support,
            skills: sc.observedSkills,
            teacherNote: sc.suggestedNote
          });
        }

        state.researchEvents.unshift({
          event_id: "evt_" + String(state.researchObsCount).padStart(6, "0"),
          cohort_id: "LR_2026_27",
          child_hash: "e4d909c290d0fb1ca068ffaddf22cbd088c8053bde8ee87d1e6949696d857651",
          age_band_months: "48-60",
          classroom_id: sc.classroomId,
          teacher_hash: "3b71e9012cf490d81ab64c3e2098765f4321fedcba09876543210abcdef98765",
          week_number: 6,
          subject: sc.subject.toUpperCase(),
          tn_elds_standard_code: sc.tnCode,
          domain: sc.subject.toLowerCase(),
          rubric_stage: support === "Independent" ? 4 : support === "Light Prompt" ? 3 : 2,
          support_level: support.toLowerCase().replace(/\s+/g, "_"),
          ai_confidence: sc.aiConfidence,
          teacher_verified: true,
          teacher_override_flag: support !== sc.defaultSupport,
          verification_latency_minutes: 2,
          sensory_ritual_completed: true,
          research_consent: true
        });

        state.activityPulse.unshift({
          time: "Just now",
          room: sc.classroomId,
          text: `Verified ${st.name}'s ${sc.subject} (${support}) → Synced to Parent & Research (#${state.researchObsCount})`
        });

        toast(`Published ${st.name}'s sheet to Parent & Research (#${state.researchObsCount})`, () => undoVerifyScan(scanId));
        render();
      };
    });

    document.querySelectorAll("[data-undo-scan]").forEach((btn) => {
      btn.onclick = () => undoVerifyScan(btn.getAttribute("data-undo-scan"));
    });

    // Parent Actions
    document.querySelectorAll("[data-parent-child]").forEach((btn) => {
      btn.onclick = () => { state.parentChildId = btn.getAttribute("data-parent-child"); state.activeMilestoneIdx = 0; render(); };
    });

    const jumpMsgBtn = document.getElementById("btn-jump-message");
    if (jumpMsgBtn) {
      jumpMsgBtn.onclick = () => {
        const el = document.getElementById("parent-message-card");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        const inp = document.getElementById("parent-msg-input");
        if (inp) setTimeout(() => inp.focus(), 350);
      };
    }

    document.querySelectorAll("[data-trend-range]").forEach((btn) => {
      btn.onclick = () => { state.trendRange = btn.getAttribute("data-trend-range"); render(); };
    });
    document.querySelectorAll("[data-trend-domain]").forEach((btn) => {
      btn.onclick = () => { state.trendDomain = btn.getAttribute("data-trend-domain"); render(); };
    });
    document.querySelectorAll("[data-ms-idx]").forEach((btn) => {
      btn.onclick = () => { state.activeMilestoneIdx = Number(btn.getAttribute("data-ms-idx")); render(); };
    });

    const msgInput = document.getElementById("parent-msg-input");
    if (msgInput) msgInput.oninput = (e) => { state.parentMsgDraft = e.target.value; };
    const sendMsgBtn = document.getElementById("btn-send-parent-msg");
    if (sendMsgBtn) {
      sendMsgBtn.onclick = () => {
        const txt = state.parentMsgDraft.trim();
        if (!txt) { toast("Type a quick message first"); return; }
        parentThreadFor(getStudent(state.parentChildId)).push({ time: "Just now", sender: "You", text: txt });
        state.parentMsgDraft = "";
        toast("Note sent to classroom teacher");
        render();
      };
    }

    document.querySelectorAll("[data-consent]").forEach((btn) => {
      btn.onclick = () => {
        const key = btn.getAttribute("data-consent");
        state.parentConsent[key] = !state.parentConsent[key];
        toast("Privacy setting updated");
        render();
      };
    });

    // Modals
    document.querySelectorAll("[data-open-release]").forEach((btn) => {
      btn.onclick = () => { state.modal = { type: "release", childId: btn.getAttribute("data-open-release") }; render(); };
    });
    document.querySelectorAll("[data-confirm-release]").forEach((btn) => {
      btn.onclick = () => {
        const [sid, person] = btn.getAttribute("data-confirm-release").split("|");
        const st = getStudent(sid);
        if (st) {
          st.checkedIn = false;
          state.releaseLogs.unshift({
            time: "Just now",
            child: st.name + " (" + st.classroomId + ")",
            pickedUpBy: person,
            releasedBy: state.currentUser ? state.currentUser.name : "Staff",
            status: "Authorized"
          });
          toast(`${st.name} safely released to ${person}`);
        }
        state.modal = null;
        render();
      };
    });
    const testUnlisted = document.getElementById("btn-test-unlisted");
    if (testUnlisted) {
      testUnlisted.onclick = () => {
        const val = (document.getElementById("unlisted-pickup-name").value || "Unlisted person").trim();
        const msg = document.getElementById("unlisted-msg");
        if (msg) msg.textContent = `Hold release: "${val}" is not on the authorized pickup list. Photo ID check and Director approval required.`;
      };
    }

    const printHome1 = document.getElementById("btn-print-home");
    const printHome2 = document.getElementById("btn-print-home-2");
    if (printHome1) printHome1.onclick = () => { state.modal = { type: "print-home" }; render(); };
    if (printHome2) printHome2.onclick = () => { state.modal = { type: "print-home" }; render(); };

    const tnPacketBtn = document.getElementById("btn-tn-packet");
    if (tnPacketBtn) tnPacketBtn.onclick = () => { state.modal = { type: "tn-packet" }; render(); };

    const openB2bModal = (startWithForm) => {
      state.b2bShowForm = !!startWithForm;
      state.b2bSubmitted = false;
      state.modal = { type: "b2b" };
      render();
    };
    const openB2b = document.getElementById("btn-open-b2b");
    const footerB2b = document.getElementById("btn-footer-b2b");
    if (openB2b) openB2b.onclick = () => openB2bModal(false);
    if (footerB2b) footerB2b.onclick = () => { openB2bModal(true); revealB2bForm(); };

    const revealB2bForm = () => {
      const form = document.getElementById("b2b-walkthrough-form");
      if (form) form.scrollIntoView({ behavior: "smooth", block: "start" });
      const first = document.getElementById("b2b-name");
      if (first) setTimeout(() => first.focus({ preventScroll: true }), 320);
    };
    const b2bBook = document.getElementById("btn-b2b-book");
    if (b2bBook) b2bBook.onclick = () => { state.b2bShowForm = true; render(); revealB2bForm(); };

    const b2bCustomize = document.getElementById("btn-b2b-customize");
    if (b2bCustomize) {
      b2bCustomize.onclick = () => {
        state.modal = null;
        state.showPresenter = true;
        state.brandMode = "custom";
        state.showBrandEditor = true;
        render();
        setTimeout(() => {
          const inp = document.getElementById("custom-brand-input");
          if (inp) { inp.focus(); inp.select(); }
        }, 60);
      };
    }

    const b2bForm = document.getElementById("b2b-walkthrough-form");
    if (b2bForm) {
      b2bForm.onsubmit = (e) => {
        e.preventDefault();
        state.b2bSubmitted = true;
        toast("Walkthrough request received!");
        render();
      };
    }

    const roiSlider = document.getElementById("roi-slider");
    if (roiSlider) roiSlider.oninput = (e) => { state.roiStudentsCount = Number(e.target.value); render(); };

    const triggerPrint = document.getElementById("btn-trigger-print");
    if (triggerPrint) triggerPrint.onclick = () => window.print();

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.onclick = () => { state.modal = null; state.b2bShowForm = false; render(); };
    });
    const backdrop = document.getElementById("modal-backdrop");
    if (backdrop) backdrop.onclick = (e) => { if (e.target === backdrop) { state.modal = null; state.b2bShowForm = false; render(); } };

    // Guided Tour
    const startTourBtn = document.getElementById("btn-start-tour");
    if (startTourBtn) {
      startTourBtn.onclick = () => { state.tourStep = 0; TOUR_STEPS[0].action(); render(); };
    }
    const tourClose = document.getElementById("btn-tour-close");
    if (tourClose) tourClose.onclick = () => { state.tourStep = -1; render(); };
    const tourPrev = document.getElementById("btn-tour-prev");
    if (tourPrev) {
      tourPrev.onclick = () => {
        if (state.tourStep > 0) { state.tourStep -= 1; TOUR_STEPS[state.tourStep].action(); render(); }
      };
    }
    const tourNext = document.getElementById("btn-tour-next");
    if (tourNext) {
      tourNext.onclick = () => {
        if (state.tourStep < TOUR_STEPS.length - 1) {
          state.tourStep += 1; TOUR_STEPS[state.tourStep].action();
        } else {
          state.tourStep = -1; toast("Guided workflow tour complete!");
        }
        render();
      };
    }
  }

  render();
})();
