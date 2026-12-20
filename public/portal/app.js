// ============================================================================
// Little Roots OS — Full-Functioning White-Label Childcare OS Application
// ============================================================================

(function () {
  const D = window.LR_DATA;

  // Deep-clone mutable collections so interactive edits live in session state
  const state = {
    theme: "botanical", // botanical | midnight | nordic
    brandMode: "littleroots", // littleroots | oakridge | custom
    customBrandName: "Willow Creek Academy",
    customBrandAccent: "#2D6A4F",
    showBrandPopover: false,

    // Auth & View
    signedIn: false,
    currentUser: null,
    role: "admin", // admin | teacher | parent
    loginEmail: "director@littleroots.demo",
    loginPass: "roots2026",
    loginError: "",

    // Admin State
    adminTab: "command", // command | print | operations | outcomes
    campusMode: "flagship", // flagship | enterprise
    printColorMode: "color", // color | bw
    printStudentsCount: 54,
    roiStudentsCount: 72,
    exportPreviewMode: "none", // none | table | json
    allergyFilter: "",

    // Teacher State
    teacherRoomId: "C4",
    floaterMode: false,
    offlineMode: false,
    offlineQueue: [],
    batchScanStage: "idle", // idle | scanning | ready
    verifiedScanIds: [],
    scanSupportOverrides: {}, // scanId -> "Independent" | "Light Prompt" | "Hand-over-Hand"
    videoWeekIdx: 0,

    // Parent State
    parentChildId: "s-maya",
    trendRange: "6", // "6" | "12"
    trendDomain: "all", // all | literacy | math | motor | sensory
    activeMilestoneIdx: 0,
    parentMsgDraft: "",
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

    // Modal & Guided Tour
    modal: null, // null | { type: ... }
    tourStep: -1 // -1 = closed, 0..5 = active step
  };

  const TOUR_STEPS = [
    {
      title: "1. White-Label & Live Themes",
      body: "Flip between Botanical, Midnight, and Nordic themes—or click Custom ✎ to re-skin the entire OS with any prospect school's name and accent color live on a sales call.",
      action: () => {}
    },
    {
      title: "2. Admin Command & TN DHS Ratios",
      body: "Directors monitor all 5 classrooms against real Tennessee DHS ratios (1:7 up to 1:16), dispatch floaters in 1 tap, and export an instant TN Licensing Packet.",
      action: () => { signInAs("director@littleroots.demo", true); state.adminTab = "command"; }
    },
    {
      title: "3. Teacher Classroom Focus & Offline Mode",
      body: "Teachers see only the Top 3 whole-classroom takeaways plus a calm Outlier Watch (±1.5 SD), 1-tap care logging, Floater privacy mode, and an Offline Wi-Fi queue.",
      action: () => { signInAs("ms.claire@littleroots.demo", true); state.floaterMode = false; }
    },
    {
      title: "4. Live 2:30 PM Batch Scan → Verify",
      body: "Run the batch scan, pick Independent / Light Prompt / Hand-over-Hand in 1 tap, and click Verify & Sync. That sheet publishes live to the Parent view AND increments Admin's research count!",
      action: () => { signInAs("ms.claire@littleroots.demo", true); state.floaterMode = false; state.batchScanStage = "ready"; }
    },
    {
      title: "5. Parent Growth Trends & Then vs. Now",
      body: "Parents see warm 6/12-week trajectory curves, side-by-side Then vs. Now physical work, printable 2-minute Tonight at Home sheets, and granular privacy toggles—zero blank classroom masters.",
      action: () => { signInAs("sarah.chen@family.demo", true); }
    },
    {
      title: "6. Publishable Science Backend",
      body: "Under Outcomes & Coaching, directors view supportive (never ranked) teacher coaching cues and preview a zero-PII, salted SHA-256 de-identified research export.",
      action: () => { signInAs("director@littleroots.demo", true); state.adminTab = "outcomes"; state.exportPreviewMode = "table"; }
    }
  ];

  // ==========================================================================
  // Helpers
  // ==========================================================================
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toast(msg) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    root.innerHTML = "";
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function getBrand() {
    if (state.brandMode === "custom") {
      const words = (state.customBrandName || "Custom Academy").trim().split(/s+/);
      const initials = ((words[0] || "C")[0] + (words[1] ? words[1][0] : (words[0][1] || "A"))).toUpperCase();
      return {
        name: state.customBrandName || "Custom Academy",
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
    if (state.brandMode === "custom" || state.brandMode === "oakridge") {
      document.documentElement.style.setProperty("--accent", brand.accent);
      document.documentElement.style.setProperty("--accent-hover", brand.accent);
      document.documentElement.style.setProperty("--accent-text", state.theme === "midnight" ? "#E2E8F0" : brand.accent);
      document.documentElement.style.setProperty("--accent-soft", state.theme === "midnight" ? "rgba(255,255,255,0.12)" : brand.accent + "18");
    } else {
      document.documentElement.style.removeProperty("--accent");
      document.documentElement.style.removeProperty("--accent-hover");
      document.documentElement.style.removeProperty("--accent-text");
      document.documentElement.style.removeProperty("--accent-soft");
    }
    document.title = brand.name + " — Early Learning OS";
  }

  function getStudent(id) {
    return state.students.find((s) => s.id === id);
  }

  function getClassroom(id) {
    return state.classrooms.find((c) => c.id === id);
  }

  function stageLabel(n) {
    if (n >= 4) return "Ready for Next";
    if (n >= 3) return "Steady";
    if (n >= 2) return "Practicing";
    return "Exploring";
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
    if (acct.classroomId) state.teacherRoomId = acct.classroomId;
    if (acct.childId) state.parentChildId = acct.childId;
    if (!silent) toast("Signed in as " + acct.name + " (" + acct.title + ")");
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
    return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block;overflow:visible">
      <path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="${last[0]}" cy="${last[1]}" r="2.8" fill="${color}" />
    </svg>`;
  }

  function renderQrSvg(code, size = 54) {
    // Crisp deterministic visual QR matrix SVG for worksheet preview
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
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="background:#fff;padding:2px;border:1px solid #d4d0c5;border-radius:4px">${cells.join("")}</svg>`;
  }

  function renderMiniWorksheetSvg(kind) {
    if (kind === "then") {
      return `<svg viewBox="0 0 180 112" style="width:100%;height:auto;display:block;background:#FCFBF8;border:1px solid #E2DDD0;border-radius:6px">
        <line x1="14" y1="30" x2="166" y2="30" stroke="#CBD5E1" stroke-dasharray="3 3" stroke-width="1"/>
        <line x1="14" y1="54" x2="166" y2="54" stroke="#94A3B8" stroke-width="1"/>
        <line x1="14" y1="84" x2="166" y2="84" stroke="#CBD5E1" stroke-dasharray="3 3" stroke-width="1"/>
        <text x="14" y="18" font-size="8" fill="#64748B" font-family="Inter,sans-serif" font-weight="600">WEEK 1 · SEED CURVES &amp; S</text>
        <path d="M26,48 C22,36 44,34 40,46 C36,56 54,60 44,68" fill="none" stroke="#64748B" stroke-width="3.2" stroke-linecap="round" opacity="0.75"/>
        <path d="M74,34 C64,40 88,48 76,58 C66,64 90,62 84,54" fill="none" stroke="#64748B" stroke-width="3.4" stroke-linecap="round" opacity="0.75"/>
        <path d="M114,52 C122,38 134,64 148,44" fill="none" stroke="#64748B" stroke-width="3.2" stroke-linecap="round" opacity="0.75"/>
        <text x="14" y="102" font-size="7.5" fill="#94A3B8" font-family="Inter,sans-serif">Heavy grip · drifted off guide line</text>
      </svg>`;
    }
    return `<svg viewBox="0 0 180 112" style="width:100%;height:auto;display:block;background:#FFFFFF;border:1px solid #B7E4C7;border-radius:6px">
      <line x1="14" y1="30" x2="166" y2="30" stroke="#CBD5E1" stroke-dasharray="3 3" stroke-width="1"/>
      <line x1="14" y1="54" x2="166" y2="54" stroke="#94A3B8" stroke-width="1"/>
      <line x1="14" y1="84" x2="166" y2="84" stroke="#CBD5E1" stroke-dasharray="3 3" stroke-width="1"/>
      <text x="14" y="18" font-size="8" fill="#2D6A4F" font-family="Inter,sans-serif" font-weight="700">WEEK 6 · INDEPENDENT CONTROL</text>
      <circle cx="34" cy="30" r="2.2" fill="#2D6A4F"/>
      <path d="M34,30 C22,30 22,42 33,42 C44,42 44,54 30,54" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="72" cy="30" r="2.2" fill="#2D6A4F"/>
      <path d="M72,30 L72,54 M72,30 L82,44 L92,30 L92,54" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="114" y="34" width="46" height="20" rx="2" fill="none" stroke="#94A3B8" stroke-width="1"/>
      <circle cx="121" cy="40" r="3" fill="#2D6A4F"/><circle cx="130" cy="40" r="3" fill="#2D6A4F"/><circle cx="139" cy="40" r="3" fill="#2D6A4F"/><circle cx="148" cy="40" r="3" fill="#2D6A4F"/><circle cx="155" cy="40" r="3" fill="#2D6A4F"/>
      <circle cx="121" cy="49" r="3" fill="#2D6A4F"/><circle cx="130" cy="49" r="3" fill="#2D6A4F"/><circle cx="139" cy="49" r="3" fill="#2D6A4F"/>
      <text x="14" y="102" font-size="7.5" fill="#2D6A4F" font-family="Inter,sans-serif" font-weight="600">Top-down starts · crisp baseline · 8/10</text>
    </svg>`;
  }

  // ==========================================================================
  // Top Bar Renderer
  // ==========================================================================
  function renderTopbar() {
    const brand = getBrand();
    return `
      <header class="topbar">
        <div class="topbar-left">
          <div class="brand-mark">
            <div class="brand-icon">${esc(brand.initials)}</div>
            <div>
              <div class="brand-name">${esc(brand.name)}</div>
              <span class="brand-sub hide-sm">${esc(brand.tagline)}</span>
            </div>
          </div>

          <div class="segmented" title="White-Label Brand Presets">
            <button class="seg-btn ${state.brandMode === "littleroots" ? "active" : ""}" data-brand="littleroots">Little Roots</button>
            <button class="seg-btn ${state.brandMode === "oakridge" ? "active" : ""}" data-brand="oakridge">Oakridge</button>
            <button class="seg-btn ${state.brandMode === "custom" ? "active" : ""}" data-brand="custom">Custom ✎</button>
          </div>
        </div>

        ${state.signedIn ? `
        <div class="topbar-center">
          <div class="segmented" role="tablist" aria-label="Workspace Role">
            <button class="seg-btn ${state.role === "admin" ? "active" : ""}" data-role="admin">Admin</button>
            <button class="seg-btn ${state.role === "teacher" ? "active" : ""}" data-role="teacher">Teacher</button>
            <button class="seg-btn ${state.role === "parent" ? "active" : ""}" data-role="parent">Parent</button>
          </div>
        </div>
        ` : ""}

        <div class="topbar-right">
          <div class="segmented" title="Visual Style Theme">
            <button class="seg-btn ${state.theme === "botanical" ? "active" : ""}" data-theme-set="botanical">Botanical</button>
            <button class="seg-btn ${state.theme === "midnight" ? "active" : ""}" data-theme-set="midnight">Midnight</button>
            <button class="seg-btn ${state.theme === "nordic" ? "active" : ""}" data-theme-set="nordic">Nordic</button>
          </div>
          <button class="btn btn-soft btn-sm" id="btn-start-tour">Tour</button>
          ${state.signedIn ? `
            <button class="btn btn-secondary btn-sm" id="btn-sign-out" title="Switch Demo Account">
              <span class="hide-sm">${esc(state.currentUser.name.split(" ")[0])} ·</span> Switch
            </button>
          ` : ""}
        </div>
      </header>
      ${state.brandMode === "custom" && state.showBrandPopover ? `
        <div style="background:var(--surface);border-bottom:1px solid var(--border);padding:8px 16px;display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <span class="card-kicker">White-Label Live Skin</span>
          <input id="custom-brand-input" class="input" style="max-width:240px;padding:5px 9px" value="${esc(state.customBrandName)}" placeholder="Enter prospect school name..." />
          <div style="display:flex;align-items:center;gap:6px">
            ${D.customSwatches.map((sw) => `
              <button class="swatch ${state.customBrandAccent === sw.hex ? "active" : ""}" style="background:${sw.hex}" title="${sw.name}" data-swatch="${sw.hex}"></button>
            `).join("")}
          </div>
          <button class="btn btn-ghost btn-xs" id="btn-close-brand-bar">Done</button>
        </div>
      ` : ""}
    `;
  }

  // ==========================================================================
  // Sign-In & Modern Launcher View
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
                <span class="badge badge-ok">Interactive Live Demo</span>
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
                    <img src="./assets/avatars/${f}" alt="Mini avatar" class="avatar avatar-sm" style="margin-left:${i===0?0:-8}px;border-color:var(--surface)"/>
                  `).join("")}
                </div>
                <span style="font-size:12px;color:var(--text-secondary)"><strong>16 demo students</strong> across 5 age-differentiated rooms</span>
              </div>
              <button class="btn btn-secondary btn-sm" id="btn-open-b2b">For Directors · White-Label ROI →</button>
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
              <button type="submit" class="btn btn-primary" style="width:100%;padding:9px">Sign In</button>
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
                      <span>${esc(a.role === "admin" ? "Admin · Director" : a.role === "teacher" ? "Teacher · C4" : a.childId === "s-maya" ? "Parent · Maya (C4)" : "Parent · Leo (C3)")}</span>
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
          <span>Running a childcare academy? <button class="btn-ghost" id="btn-footer-b2b" style="color:var(--accent-text);font-weight:700;text-decoration:underline">Request a private white-label walkthrough</button></span>
          <span>Zero Netlify credits · Hosted on GitHub Pages · Example demo data</span>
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

    return `
      <main class="shell">
        <div class="page-header">
          <div>
            <h1 class="page-title">Director Command Center</h1>
            <p class="page-sub">${esc(campus.label)} · Real-time TN DHS ratios, print economics, operations &amp; publishable outcomes</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="segmented" title="Multi-Campus Switcher">
              <button class="seg-btn ${state.campusMode === "flagship" ? "active" : ""}" data-campus="flagship">White House Flagship</button>
              <button class="seg-btn ${state.campusMode === "enterprise" ? "active" : ""}" data-campus="enterprise">All 3 Campuses Rollup</button>
            </div>
            <button class="btn btn-secondary btn-sm" id="btn-tn-packet">Export TN Licensing Packet</button>
            <button class="btn btn-primary btn-sm" id="btn-open-b2b">B2B ROI Calculator</button>
          </div>
        </div>

        <nav class="subtabs" role="tablist">
          <button class="subtab ${state.adminTab === "command" ? "active" : ""}" data-admin-tab="command">Command</button>
          <button class="subtab ${state.adminTab === "print" ? "active" : ""}" data-admin-tab="print">Print &amp; QR Studio</button>
          <button class="subtab ${state.adminTab === "operations" ? "active" : ""}" data-admin-tab="operations">Operations</button>
          <button class="subtab ${state.adminTab === "outcomes" ? "active" : ""}" data-admin-tab="outcomes">Outcomes &amp; Coaching <span class="badge badge-accent" style="margin-left:4px">${state.researchObsCount.toLocaleString()}</span></button>
        </nav>

        ${state.adminTab === "command" ? renderAdminCommand(totalPresent, totalEnrolled, totalStaff, compliantRooms, m) : ""}
        ${state.adminTab === "print" ? renderAdminPrint() : ""}
        ${state.adminTab === "operations" ? renderAdminOps() : ""}
        ${state.adminTab === "outcomes" ? renderAdminOutcomes() : ""}

        <footer class="footer-strip">
          <span>Running a childcare academy? <button class="btn-ghost" id="btn-footer-b2b" style="color:var(--accent-text);font-weight:700;text-decoration:underline">Request a private white-label walkthrough</button></span>
          <span>TN DHS Ratio Benchmarks · Example Demo Data</span>
        </footer>
      </main>
    `;
  }

  function renderAdminCommand(totalPresent, totalEnrolled, totalStaff, compliantRooms, m) {
    return `
      <div class="bento bento-4" style="margin-bottom:12px">
        <div class="card card-tight">
          <div class="card-kicker">Attendance Live</div>
          <div class="kpi-val tnum" style="margin-top:4px">${totalPresent} <span style="font-size:14px;color:var(--text-muted);font-weight:600">/ ${totalEnrolled}</span></div>
          <div class="kpi-label">${Math.round((totalPresent / totalEnrolled) * 100)}% checked in today</div>
        </div>
        <div class="card card-tight">
          <div class="card-kicker">TN DHS Ratio Status</div>
          <div class="kpi-val tnum" style="margin-top:4px;color:var(--ok)">${compliantRooms * m} / ${5 * m}</div>
          <div class="kpi-label">Rooms in state compliance · ${totalStaff} staff on floor</div>
        </div>
        <div class="card card-tight">
          <div class="card-kicker">Sensory Ritual Fidelity</div>
          <div class="kpi-val tnum" style="margin-top:4px">${Math.round((state.classrooms.filter((c) => c.ritualCompleted).length / state.classrooms.length) * 100)}%</div>
          <div class="kpi-label">${state.classrooms.filter((c) => c.ritualCompleted).length} of 5 rooms logged today</div>
        </div>
        <div class="card card-tight">
          <div class="card-kicker">Observations Verified</div>
          <div class="kpi-val tnum" style="margin-top:4px">${(state.researchObsCount * m).toLocaleString()}</div>
          <div class="kpi-label">91% AI–Teacher agreement (κ 0.82)</div>
        </div>
      </div>

      <div class="bento bento-12">
        <div class="card span-8">
          <div class="card-head">
            <div>
              <div class="card-title">Live 5-Classroom TN DHS Ratio &amp; Attendance Monitor</div>
              <div style="font-size:11.5px;color:var(--text-muted)">Official Tennessee DHS thresholds · 1-click floater dispatch</div>
            </div>
            <span class="badge badge-ok">All Rooms Audited</span>
          </div>
          <div class="table-wrap">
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
                  const nearLimit = ratio >= c.tnRatioMax;
                  const statusClass = nearLimit ? "badge-warn" : "badge-ok";
                  const statusText = nearLimit ? "At Cap" : "Compliant";
                  return `
                    <tr>
                      <td><strong>${esc(c.id)}</strong> · ${esc(c.ageLabel)}</td>
                      <td>${esc(c.teacher)} ${c.staffCount > 1 ? `<span class="badge badge-info">+${c.staffCount - 1} Floater</span>` : ""}</td>
                      <td class="tnum"><strong>${c.presentCount}</strong> / ${c.enrolledCount}</td>
                      <td class="tnum mono">1:${ratio.toFixed(1).replace(/\.0$/, "")}</td>
                      <td class="mono" style="color:var(--text-secondary)">${esc(c.tnRatioLabel)}</td>
                      <td><span class="badge ${statusClass}">${statusText}</span></td>
                      <td>
                        <button class="btn btn-secondary btn-xs" data-dispatch-floater="${c.id}">
                          ${c.staffCount > 1 ? "Recall Floater" : "Dispatch Floater"}
                        </button>
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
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
            <span class="badge badge-neutral">Staff Only · Never Shared</span>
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
    const sheetsPerYr = n * 2 * 240; // 2 sheets/day * 240 school days
    const laserCost = Math.round(sheetsPerYr * 0.081); // ~$2,100 for 54 students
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

          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
            <span class="field-label">Print Output Mode</span>
            <div class="segmented">
              <button class="seg-btn ${state.printColorMode === "color" ? "active" : ""}" data-print-mode="color">Color Keepsake</button>
              <button class="seg-btn ${state.printColorMode === "bw" ? "active" : ""}" data-print-mode="bw">B&amp;W Toner-Saver</button>
            </div>
          </div>

          <div style="padding:11px;border:1px solid var(--border);border-radius:10px;background:var(--bg-subtle);margin-bottom:12px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <span class="field-label">Enrolled Students: <strong class="tnum">${n}</strong></span>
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

          <button class="btn btn-primary" style="width:100%;padding:9px" id="btn-batch-print-modal">
            Launch 9:00 AM Batch Print Preview (${n} Sheets)
          </button>
        </div>

        <div class="card span-7">
          <div class="card-head">
            <div class="card-title">Live Personalized Sheet Preview · Maya Chen (C4)</div>
            <span class="mono badge badge-neutral">LR|W1|D3|C4|LIT|MAYA</span>
          </div>
          <div class="paper-sheet ${state.printColorMode === "bw" ? "bw" : ""}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:1.5px solid #E5E2D9;padding-bottom:10px;margin-bottom:10px">
              <div style="display:flex;align-items:center;gap:10px">
                <img src="./assets/avatars/mini-fox.jpg" alt="Maya Mini" style="width:46px;height:46px;border-radius:10px;object-fit:cover;border:1.5px solid #2D6A4F"/>
                <div>
                  <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#2D6A4F">${esc(getBrand().name)} · Week 1 · Day 3</div>
                  <div style="font-size:16px;font-weight:800;font-family:var(--font-display)">Maya Chen — Seeds &amp; Sprouts Literacy</div>
                  <div style="font-size:11px;color:#526058">Classroom 4 (Age 4 · Pre-K) · <span class="mono">TN-ELDS.PK.FL.PC.1</span></div>
                </div>
              </div>
              <div style="text-align:center">
                ${renderQrSvg("LR|W1|D3|C4|LIT|MAYA", 56)}
                <div class="mono" style="font-size:8px;color:#64748B;margin-top:2px">AUTO-SORT QR</div>
              </div>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px">
              <div style="border:1px dashed #CBD5E1;border-radius:8px;padding:10px">
                <div style="font-size:11px;font-weight:700;margin-bottom:6px;color:#1E293B">1. Trace &amp; Start at the Green Dot</div>
                <svg viewBox="0 0 180 54" style="width:100%;height:auto">
                  <line x1="6" y1="14" x2="174" y2="14" stroke="#CBD5E1" stroke-dasharray="3 3"/>
                  <line x1="6" y1="42" x2="174" y2="42" stroke="#94A3B8"/>
                  <circle cx="24" cy="14" r="3" fill="#2D6A4F"/>
                  <text x="16" y="40" font-size="32" fill="none" stroke="#94A3B8" stroke-dasharray="3 2" font-family="Plus Jakarta Sans,sans-serif" font-weight="700">S  s  M  m</text>
                </svg>
              </div>
              <div style="border:1px dashed #CBD5E1;border-radius:8px;padding:10px">
                <div style="font-size:11px;font-weight:700;margin-bottom:6px;color:#1E293B">2. Circle Pictures Starting With /s/</div>
                <div style="display:flex;justify-content:space-around;font-size:12px;font-weight:600;padding-top:8px;color:#334155">
                  <span>🌱 Sprout</span><span>☀️ Sun</span><span>🍎 Apple</span><span>🌰 Seed</span>
                </div>
              </div>
            </div>

            <div style="background:#F3F8F5;border:1px solid #D1E7DC;border-radius:7px;padding:8px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px">
              <div style="font-size:11px;color:#1D4A36">
                <strong>Tonight at Home (2 Min):</strong> Spot 3 things on the dinner table starting with /s/ and stretch the first sound together!
              </div>
              <span class="mono" style="font-size:9.5px;color:#2D6A4F;white-space:nowrap">Rooted Progress™</span>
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
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 9px;border:1px solid var(--border);border-radius:8px;background:var(--bg-subtle)">
                <div style="display:flex;align-items:center;gap:8px">
                  <img src="${s.avatar}" alt="${esc(s.name)}" class="avatar avatar-sm"/>
                  <div>
                    <div style="font-weight:700;font-size:12.5px">${esc(s.name)} <span class="mono" style="color:var(--text-muted)">${s.classroomId}</span></div>
                    <div style="font-size:11px;color:var(--text-secondary)">${s.checkedIn ? "Checked in · " + s.checkInTime : "Not checked in"}</div>
                  </div>
                </div>
                <div style="display:flex;gap:5px">
                  ${s.checkedIn
                    ? `<button class="btn btn-secondary btn-xs" data-open-release="${s.id}">Safe-Release</button>`
                    : `<button class="btn btn-primary btn-xs" data-toggle-checkin="${s.id}">Check In</button>`
                  }
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="card span-6">
          <div class="card-head">
            <div class="card-title">Emergency &amp; Allergy Quick-Roster</div>
            <input id="allergy-search" class="input" style="max-width:170px;padding:4px 8px;font-size:12px" placeholder="Filter allergy or room..." value="${esc(state.allergyFilter)}" />
          </div>
          <div style="display:flex;flex-direction:column;gap:7px">
            ${allergyStudents.map((s) => `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border:1px solid color-mix(in srgb, var(--danger) 30%, var(--border));border-radius:8px;background:var(--danger-soft)">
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
          <div class="table-wrap">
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
          <div class="table-wrap">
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
      <div class="bento bento-4" style="margin-bottom:12px">
        <div class="card card-tight">
          <div class="card-kicker">Observations Logged</div>
          <div class="kpi-val tnum" style="margin-top:4px;color:var(--accent-text)" id="admin-obs-counter">${state.researchObsCount.toLocaleString()}</div>
          <div class="kpi-label">Increments live on Teacher verify</div>
        </div>
        <div class="card card-tight">
          <div class="card-kicker">AI–Teacher Agreement</div>
          <div class="kpi-val tnum" style="margin-top:4px">κ 0.82 <span style="font-size:13px;color:var(--ok)">(91%)</span></div>
          <div class="kpi-label">Human-in-the-loop verified</div>
        </div>
        <div class="card card-tight">
          <div class="card-kicker">TN-ELDS Mapped</div>
          <div class="kpi-val tnum" style="margin-top:4px">42 <span style="font-size:13px;color:var(--text-muted)">codes</span></div>
          <div class="kpi-label">Across Literacy, Math, Motor, SEL</div>
        </div>
        <div class="card card-tight">
          <div class="card-kicker">Longitudinal Cohort</div>
          <div class="kpi-val tnum" style="margin-top:4px">18 <span style="font-size:13px;color:var(--text-muted)">weeks</span></div>
          <div class="kpi-label">IRB-ready de-identified schema</div>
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
        <div class="table-wrap">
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
            <button class="seg-btn ${state.exportPreviewMode === "none" ? "active" : ""}" data-export-mode="none">Hidden</button>
            <button class="seg-btn ${state.exportPreviewMode === "table" ? "active" : ""}" data-export-mode="table">Preview Table</button>
            <button class="seg-btn ${state.exportPreviewMode === "json" ? "active" : ""}" data-export-mode="json">Preview JSON</button>
          </div>
        </div>

        ${state.exportPreviewMode === "table" ? `
          <div class="table-wrap">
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
          <div class="json-box">${esc(JSON.stringify(exportObj, null, 2))}</div>
        ` : `
          <p style="margin:0;font-size:12.5px;color:var(--text-secondary)">
            Click <strong>Preview Table</strong> or <strong>Preview JSON</strong> to inspect the publication-ready <span class="mono">research-schema.json</span> export. Every child and educator ID is replaced by a per-cohort salted SHA-256 hash before leaving the academy.
          </p>
        `}
      </div>
    `;
  }

  // ==========================================================================
  // TEACHER COCKPIT (My Classroom + Floater Mode + Offline Wi-Fi Mode)
  // ==========================================================================
  function renderTeacher() {
    const room = getClassroom(state.teacherRoomId) || state.classrooms[3];
    const roomStudents = state.students.filter((s) => s.classroomId === room.id);
    const video = D.videoTieins[state.videoWeekIdx] || D.videoTieins[0];

    return `
      <main class="shell">
        <div class="page-header">
          <div>
            <h1 class="page-title">${state.floaterMode ? "Floater All-Rooms Safety View" : esc(room.name)}</h1>
            <p class="page-sub">
              ${state.floaterMode
                ? "Privacy-locked all-room coverage · Live TN ratios, allergies & authorized pickups only"
                : esc(room.teacher) + " · " + esc(room.ageLabel) + " · " + esc(room.tnRatioLabel)}
            </p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            ${!state.floaterMode ? `
              <div class="segmented" title="Switch Classroom">
                ${state.classrooms.map((c) => `
                  <button class="seg-btn ${state.teacherRoomId === c.id ? "active" : ""}" data-teacher-room="${c.id}">${c.id}</button>
                `).join("")}
              </div>
            ` : ""}
            <button class="btn ${state.floaterMode ? "btn-primary" : "btn-secondary"} btn-sm" id="btn-toggle-floater">
              ${state.floaterMode ? "Exit Floater Mode" : "Floater Mode"}
            </button>
            <button class="btn ${state.offlineMode ? "btn-warn" : "btn-secondary"} btn-sm" id="btn-toggle-offline">
              ${state.offlineMode ? "Reconnect Wi-Fi" : "Simulate Offline Wi-Fi"}
            </button>
          </div>
        </div>

        ${state.offlineMode ? `
          <div class="banner banner-warn" id="offline-banner">
            <div>
              <strong>Offline Mode</strong> — ${state.offlineQueue.length} ${state.offlineQueue.length === 1 ? "log" : "logs"} queued locally on device, auto-syncs on reconnect.
            </div>
            <button class="btn btn-secondary btn-xs" id="btn-reconnect-now">Reconnect &amp; Sync Now</button>
          </div>
        ` : ""}

        ${state.floaterMode ? renderFloaterView() : renderTeacherClassroom(room, roomStudents, video)}
      </main>
    `;
  }

  function renderFloaterView() {
    return `
      <div class="banner banner-info">
        <div><strong>Floater Privacy Lock Active:</strong> Tuition, family billing, HR files, and teacher coaching notes are strictly hidden.</div>
        <span class="badge badge-info">Safety &amp; Ratios Only</span>
      </div>

      <div class="bento bento-3">
        ${state.classrooms.map((c) => {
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
              <div style="display:flex;flex-direction:column;gap:6px">
                ${kids.map((k) => `
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:6px 8px;border:1px solid var(--border);border-radius:8px;background:var(--bg-subtle)">
                    <div style="display:flex;align-items:center;gap:7px;min-width:0">
                      <img src="${k.avatar}" alt="${esc(k.name)}" class="avatar avatar-sm"/>
                      <div style="min-width:0">
                        <div style="font-weight:700;font-size:12px">${esc(k.name)}</div>
                        ${k.allergy !== "None"
                          ? `<span class="badge badge-danger" style="font-size:10px">${esc(k.allergy)}</span>`
                          : `<span style="font-size:11px;color:var(--text-muted)">No allergies</span>`
                        }
                      </div>
                    </div>
                    <button class="btn btn-secondary btn-xs" data-open-release="${k.id}">Release</button>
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
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;margin-bottom:5px">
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
        <div class="span-4" style="display:flex;flex-direction:column;gap:12px">
          <div class="card">
            <div class="card-head">
              <div class="card-title">30-Second Sensory Ritual</div>
              <span class="badge ${room.ritualCompleted ? "badge-ok" : "badge-accent"}">${room.ritualCompleted ? "Completed" : "Rooted Inside & Out"}</span>
            </div>
            <div style="font-weight:700;font-size:13px;margin-bottom:4px">${esc(room.ritualTitle)}</div>
            <p style="margin:0 0 6px;font-size:12px;color:var(--text-secondary)">${esc(room.ritualSteps)}</p>
            <div style="font-size:11px;color:var(--text-muted);margin-bottom:10px">${esc(room.ritualBenefit)}</div>
            <button class="btn ${room.ritualCompleted ? "btn-secondary" : "btn-primary"} btn-sm" style="width:100%" id="btn-complete-ritual">
              ${room.ritualCompleted ? "✓ Ritual Logged (Synced to Admin)" : "Mark Ritual Complete"}
            </button>
          </div>

          <div class="card card-tight">
            <div class="card-head" style="margin-bottom:6px">
              <div class="card-title">All-Ages Video Tie-In</div>
              <select id="video-week-select" class="input" style="width:auto;padding:2px 6px;font-size:11px">
                ${D.videoTieins.map((v, i) => `<option value="${i}" ${i === state.videoWeekIdx ? "selected" : ""}>W${i + 1}: ${esc(v.theme)}</option>`).join("")}
              </select>
            </div>
            <div style="font-weight:700;font-size:12.5px">${esc(video.video_title)}</div>
            <div style="font-size:11px;color:var(--accent-text);font-weight:600;margin:2px 0 4px">${esc(video.duration_label)}</div>
            <p style="margin:0;font-size:11.5px;color:var(--text-secondary)">${esc(video.all_ages_hook)}</p>
          </div>
        </div>

        <!-- 1-Tap Care Micro-Logger Roster -->
        <div class="card span-5">
          <div class="card-head">
            <div>
              <div class="card-title">1-Tap Check-In &amp; Care Micro-Logger</div>
              <div style="font-size:11.5px;color:var(--text-muted)">Zero typing · under 3 seconds per child</div>
            </div>
            <span class="badge badge-neutral tnum">${roomStudents.filter((s) => s.checkedIn).length}/${roomStudents.length} In</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${roomStudents.map((s) => `
              <div style="padding:8px 9px;border:1px solid var(--border);border-radius:9px;background:var(--bg-subtle)">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px">
                  <div style="display:flex;align-items:center;gap:8px">
                    <img src="${s.avatar}" alt="${esc(s.name)}" class="avatar avatar-sm"/>
                    <div>
                      <div style="font-weight:700;font-size:12.5px">${esc(s.name)} <span style="font-weight:500;color:var(--text-muted)">${esc(s.age)}</span></div>
                      <div style="font-size:11px;color:var(--text-secondary)">${esc(s.lastCare)} ${s.allergy !== "None" ? `· <span style="color:var(--danger);font-weight:600">${esc(s.allergy)}</span>` : ""}</div>
                    </div>
                  </div>
                  <span class="badge ${s.checkedIn ? "badge-ok" : "badge-neutral"}">${s.checkedIn ? "In" : "Out"}</span>
                </div>
                <div style="display:flex;gap:4px;flex-wrap:wrap">
                  <button class="btn btn-secondary btn-xs" data-care="${s.id}|In">${s.checkedIn ? "✓ In" : "Check In"}</button>
                  <button class="btn btn-secondary btn-xs" data-care="${s.id}|Meal">Meal</button>
                  <button class="btn btn-secondary btn-xs" data-care="${s.id}|Nap">Nap</button>
                  <button class="btn btn-secondary btn-xs" data-care="${s.id}|Potty">Potty</button>
                  <button class="btn btn-soft btn-xs" data-care="${s.id}|Joy">Joy</button>
                  <button class="btn btn-secondary btn-xs" data-open-release="${s.id}" style="margin-left:auto">Release</button>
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
              <button class="btn btn-primary btn-sm" id="btn-run-batch-scan">Run 2:30 PM Batch Scan</button>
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
              <button class="btn btn-primary" id="btn-run-batch-scan-2">Run 2:30 PM Batch Scan</button>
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
                          <button class="seg-btn ${chosenSupport === lvl ? "active" : ""}" data-scan-support="${sc.id}|${lvl}" ${isVerified ? "disabled" : ""}>${lvl}</button>
                        `).join("")}
                      </div>
                      ${isVerified
                        ? `<span style="font-size:11.5px;font-weight:700;color:var(--ok)">Published to ${esc(st.name.split(" ")[0])}'s Parent Portal</span>`
                        : `<button class="btn btn-primary btn-sm" data-verify-scan="${sc.id}">Verify &amp; Sync to Parent</button>`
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
  // PARENT EXPERIENCE ("More Than a Daycare" · Rooted Progress™)
  // ==========================================================================
  function renderParentTrajectoryChart(child) {
    const data = state.trendRange === "12" ? child.trends12 : child.trends6;
    const labels = data.labels;
    const W = 520, H = 196;
    const padL = 78, padR = 16, padT = 16, padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const domains = [
      { key: "literacy", label: "Literacy", color: "#2D6A4F" },
      { key: "math", label: "Early Math", color: "#3B5BDB" },
      { key: "motor", label: "Fine Motor", color: "#C26D4A" },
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
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">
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
              <path d="${d}" fill="none" stroke="${dom.color}" stroke-width="2.6" stroke-linecap="round" opacity="0.92"/>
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
          <div style="display:flex;gap:4px">
            ${milestones.map((m, idx) => `
              <button class="btn ${idx === state.activeMilestoneIdx ? "btn-primary" : "btn-secondary"} btn-xs" data-ms-idx="${idx}">${esc(m.wk)}</button>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderParent() {
    const child = getStudent(state.parentChildId) || getStudent("s-maya");
    const room = getClassroom(child.classroomId);
    const video = D.videoTieins[0]; // Week 1 Seeds & Sprouts

    const domainCards = [
      { key: "literacy", name: "Literacy & Sounds", val: child.stages.literacy },
      { key: "math", name: "Early Math", val: child.stages.math },
      { key: "motor", name: "Fine Motor", val: child.stages.motor },
      { key: "sensory", name: "Sensory & Inner Calm", val: child.stages.sensory }
    ];

    return `
      <main class="shell">
        <!-- Child Header -->
        <div class="page-header">
          <div style="display:flex;align-items:center;gap:12px">
            <img src="${child.avatar}" alt="${esc(child.name)}" class="avatar avatar-lg"/>
            <div>
              <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap">
                <h1 class="page-title">${esc(child.name)}'s Rooted Progress™</h1>
                <span class="badge badge-ok">Checked In · ${esc(child.checkInTime)}</span>
              </div>
              <p class="page-sub">${esc(room.name)} (${esc(child.age)}) · ${esc(room.teacher)} · Completed work &amp; family milestones</p>
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="segmented" title="Demo Child Switcher">
              <button class="seg-btn ${state.parentChildId === "s-maya" ? "active" : ""}" data-parent-child="s-maya">Maya Chen (Age 4 · C4)</button>
              <button class="seg-btn ${state.parentChildId === "s-leo" ? "active" : ""}" data-parent-child="s-leo">Leo Brooks (Age 3 · C3)</button>
            </div>
            <button class="btn btn-primary btn-sm" id="btn-print-home">Print Tonight at Home</button>
          </div>
        </div>

        <!-- 4-Domain Growth Stage Pips -->
        <div class="bento bento-4" style="margin-bottom:12px">
          ${domainCards.map((d) => `
            <div class="card card-tight">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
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

        <!-- Visual Growth Trajectory + Side-by-Side Then vs. Now -->
        <div class="bento bento-12" style="margin-bottom:12px">
          <div class="card span-7">
            <div class="card-head" style="flex-wrap:wrap">
              <div>
                <div class="card-title">Visible Growth Trajectory</div>
                <div style="font-size:11.5px;color:var(--text-muted)">Warm developmental momentum across all 4 domains — zero letter grades</div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap">
                <div class="segmented">
                  <button class="seg-btn ${state.trendRange === "6" ? "active" : ""}" data-trend-range="6">6 Weeks</button>
                  <button class="seg-btn ${state.trendRange === "12" ? "active" : ""}" data-trend-range="12">12 Weeks</button>
                </div>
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
                <button class="btn ${state.trendDomain === f.k ? "btn-primary" : "btn-secondary"} btn-xs" data-trend-domain="${f.k}">${f.l}</button>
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
            <div class="bento bento-2">
              <div>
                <div class="card-kicker" style="margin-bottom:4px">${esc(child.thenNow.thenLabel)}</div>
                ${renderMiniWorksheetSvg("then")}
                <p style="margin:6px 0 0;font-size:11.5px;color:var(--text-secondary)">${esc(child.thenNow.thenCaption)}</p>
              </div>
              <div>
                <div class="card-kicker" style="margin-bottom:4px;color:var(--accent-text)">${esc(child.thenNow.nowLabel)}</div>
                ${renderMiniWorksheetSvg("now")}
                <p style="margin:6px 0 0;font-size:11.5px;color:var(--text)">${esc(child.thenNow.nowCaption)}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Today's Completed Work + Tonight at Home & Video Tie-In -->
        <div class="bento bento-12" style="margin-bottom:12px">
          <div class="card span-7">
            <div class="card-head">
              <div>
                <div class="card-title">Today's Completed Work &amp; Observed Skills</div>
                <div style="font-size:11.5px;color:var(--text-muted)">Teacher-verified completed work · Blank classroom masters remain protected</div>
              </div>
              <span class="badge badge-accent tnum">${child.completedWork.length} ${child.completedWork.length === 1 ? "Sheet" : "Sheets"}</span>
            </div>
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
                    <span class="mono">${esc(w.tnCode)}</span>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="span-5" style="display:flex;flex-direction:column;gap:12px">
            <div class="card">
              <div class="card-head">
                <div class="card-title">Tonight at Home · 2 Min</div>
                <button class="btn btn-soft btn-xs" id="btn-print-home-2">Print Sheet</button>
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

        <!-- Care Timeline, Teacher Message, Authorized Pickups & Privacy Center -->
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

          <div class="card span-4">
            <div class="card-head">
              <div class="card-title">Message ${esc(room.teacher)} &amp; Family Info</div>
              <span class="badge badge-ok">${esc(child.tuitionStatus)}</span>
            </div>
            <div style="display:flex;gap:6px;margin-bottom:10px">
              <input id="parent-msg-input" class="input" placeholder="Quick note for pickup or bedtime..." value="${esc(state.parentMsgDraft)}" />
              <button class="btn btn-primary btn-sm" id="btn-send-parent-msg">Send</button>
            </div>
            <div class="card-kicker" style="margin-bottom:5px">Authorized Pickup List</div>
            <div style="display:flex;gap:5px;flex-wrap:wrap">
              ${child.pickups.map((p) => `<span class="badge badge-neutral">✓ ${esc(p)}</span>`).join("")}
            </div>
          </div>

          <div class="card span-4">
            <div class="card-head">
              <div class="card-title">Consent &amp; Privacy Center</div>
              <span class="badge badge-ok">Parent Controlled</span>
            </div>
            <div class="switch-row">
              <div>
                <div style="font-weight:600;font-size:12px">Classroom Photos</div>
                <div style="font-size:11px;color:var(--text-muted)">Private family feed only</div>
              </div>
              <button class="switch ${state.parentConsent.photos ? "on" : ""}" data-consent="photos" aria-label="Toggle Classroom Photos"></button>
            </div>
            <div class="switch-row">
              <div>
                <div style="font-weight:600;font-size:12px">Completed Work in Portal</div>
                <div style="font-size:11px;color:var(--text-muted)">Show verified sheets &amp; Then vs. Now</div>
              </div>
              <button class="switch ${state.parentConsent.completedWork ? "on" : ""}" data-consent="completedWork" aria-label="Toggle Completed Work"></button>
            </div>
            <div class="switch-row">
              <div>
                <div style="font-weight:600;font-size:12px">Opt-In De-Identified Research</div>
                <div style="font-size:11px;color:var(--text-muted)">Zero PII · helps improve early learning</div>
              </div>
              <button class="switch ${state.parentConsent.research ? "on" : ""}" data-consent="research" aria-label="Toggle Research Opt-In"></button>
            </div>
            <p style="margin:8px 0 0;font-size:11px;color:var(--accent-text);font-weight:600">
              Your child's work is never sold and never used to train public AI.
            </p>
          </div>
        </div>
      </main>
    `;
  }

  // ==========================================================================
  // Modals (Safe-Release, Print At-Home, TN Licensing Packet, B2B ROI)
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
        <div class="modal">
          <div class="card-head">
            <div>
              <div class="card-title">Authorized Pickup &amp; Safe-Release · ${esc(st.name)}</div>
              <div style="font-size:11.5px;color:var(--text-muted)">Only approved contacts may sign out a child without Director override</div>
            </div>
            <button class="btn btn-ghost btn-sm" data-close-modal>✕</button>
          </div>

          <div class="card-kicker" style="margin-bottom:6px">Approved Pickup Contacts</div>
          <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:12px">
            ${st.pickups.map((p) => `
              <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 10px;border:1px solid var(--border);border-radius:8px;background:var(--bg-subtle)">
                <strong style="font-size:12.5px">${esc(p)}</strong>
                <button class="btn btn-primary btn-xs" data-confirm-release="${st.id}|${esc(p)}">Verify ID &amp; Release</button>
              </div>
            `).join("")}
          </div>

          <div style="padding:10px;border:1px solid color-mix(in srgb, var(--danger) 35%, var(--border));border-radius:8px;background:var(--danger-soft)">
            <div style="font-weight:700;font-size:12px;color:var(--danger);margin-bottom:5px">Unlisted Person Attempt?</div>
            <div style="display:flex;gap:6px">
              <input id="unlisted-pickup-name" class="input" placeholder="Enter unlisted name to test block..." />
              <button class="btn btn-danger-soft btn-sm" id="btn-test-unlisted">Check Authorization</button>
            </div>
            <div id="unlisted-msg" style="font-size:11.5px;margin-top:6px;color:var(--danger);font-weight:600"></div>
          </div>
        </div>
      `;
    } else if (m.type === "print-home") {
      const child = getStudent(state.parentChildId) || getStudent("s-maya");
      content = `
        <div class="modal modal-wide print-area">
          <div class="card-head no-print">
            <div class="card-title">Printable "Tonight at Home" Sheet · ${esc(child.name)}</div>
            <div style="display:flex;gap:6px">
              <button class="btn btn-primary btn-sm" id="btn-trigger-print">Print / Save PDF</button>
              <button class="btn btn-ghost btn-sm" data-close-modal>✕</button>
            </div>
          </div>
          <div class="paper-sheet" style="padding:20px">
            <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid #2D6A4F;padding-bottom:12px;margin-bottom:14px">
              <div style="display:flex;align-items:center;gap:12px">
                <img src="${child.avatar}" alt="${esc(child.name)}" style="width:56px;height:56px;border-radius:12px;object-fit:cover;border:2px solid #2D6A4F"/>
                <div>
                  <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:#2D6A4F">${esc(getBrand().name)} · Rooted Progress™ Family Keepsake</div>
                  <h2 style="font-size:20px;margin:2px 0;color:#161B18">${esc(child.name)} — Tonight at Home (2 Min)</h2>
                  <div style="font-size:12px;color:#4D5851">Screen-free kitchen-table connection · Week 1: Seeds &amp; Sprouts</div>
                </div>
              </div>
              <span class="badge badge-ok">Family Edition</span>
            </div>
            <div style="padding:14px;background:#F3F8F5;border:1px solid #C8E6D6;border-radius:10px;margin-bottom:12px">
              <div style="font-weight:800;font-size:14px;color:#1D4A36;margin-bottom:4px">${esc(child.tonightAtHome.title)}</div>
              <p style="margin:0;font-size:13px;color:#161B18;line-height:1.5">${esc(child.tonightAtHome.prompt)}</p>
            </div>
            <div style="padding:14px;background:#FAF9F6;border:1px solid #E5E2D9;border-radius:10px">
              <div style="font-weight:800;font-size:13px;color:#2D6A4F;margin-bottom:4px">Rooted Inside &amp; Out · Bedtime Calm</div>
              <p style="margin:0;font-size:12.5px;color:#4D5851">${esc(child.tonightAtHome.rootedMoment)}</p>
            </div>
          </div>
        </div>
      `;
    } else if (m.type === "tn-packet") {
      content = `
        <div class="modal modal-wide print-area">
          <div class="card-head no-print">
            <div>
              <div class="card-title">Tennessee DHS Licensing &amp; Ratio Audit Packet</div>
              <div style="font-size:11.5px;color:var(--text-muted)">Ready for unannounced state inspection · Generated live</div>
            </div>
            <div style="display:flex;gap:6px">
              <button class="btn btn-primary btn-sm" id="btn-trigger-print">Print / Export PDF</button>
              <button class="btn btn-ghost btn-sm" data-close-modal>✕</button>
            </div>
          </div>
          <div class="paper-sheet" style="padding:16px">
            <div style="display:flex;justify-content:space-between;border-bottom:1.5px solid #161B18;padding-bottom:8px;margin-bottom:10px">
              <div>
                <strong style="font-size:15px">${esc(getBrand().name)} — Daily TN DHS Compliance Packet</strong>
                <div style="font-size:11px;color:#475569">Robertson County / White House, TN · Illustrative Demo Audit</div>
              </div>
              <span class="badge badge-ok">100% Ratio Compliant</span>
            </div>
            <div style="font-weight:700;font-size:12px;margin-bottom:5px">1. Classroom Ratio Snapshot</div>
            <table style="margin-bottom:12px">
              <thead><tr><th>Room</th><th>Age</th><th>Present</th><th>Staff</th><th>Live Ratio</th><th>TN Max</th></tr></thead>
              <tbody>
                ${state.classrooms.map((c) => `
                  <tr><td>${c.id}</td><td>${esc(c.ageLabel)}</td><td>${c.presentCount}</td><td>${c.staffCount}</td><td>1:${(c.presentCount/c.staffCount).toFixed(1).replace(/\.0$/,"")}</td><td>${esc(c.tnRatioLabel)}</td></tr>
                `).join("")}
              </tbody>
            </table>
            <div style="font-weight:700;font-size:12px;margin-bottom:5px">2. Verified Safe-Release &amp; Sign-Out Log</div>
            <table style="margin-bottom:12px">
              <thead><tr><th>Time</th><th>Child</th><th>Picked Up By</th><th>Released By</th></tr></thead>
              <tbody>
                ${state.releaseLogs.map((r) => `<tr><td>${esc(r.time)}</td><td>${esc(r.child)}</td><td>${esc(r.pickedUpBy)}</td><td>${esc(r.releasedBy)}</td></tr>`).join("")}
              </tbody>
            </table>
            <div style="font-weight:700;font-size:12px;margin-bottom:5px">3. Same-Day Incident Log</div>
            <table>
              <thead><tr><th>Time</th><th>Room</th><th>Child</th><th>Type</th><th>Action Taken</th></tr></thead>
              <tbody>
                ${D.tnIncidentLog.map((i) => `<tr><td>${esc(i.time)}</td><td>${esc(i.room)}</td><td>${esc(i.child)}</td><td>${esc(i.type)}</td><td>${esc(i.action)}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (m.type === "b2b") {
      const kids = state.roiStudentsCount;
      const rooms = Math.max(3, Math.round(kids / 11));
      const hrsSavedWk = Math.round(rooms * 3.8);
      const printSaveYr = Math.round(kids * 2 * 240 * 0.074);
      content = `
        <div class="modal modal-wide">
          <div class="card-head">
            <div>
              <div class="card-title">White-Label Childcare OS · B2B Director Pitch &amp; ROI</div>
              <div style="font-size:11.5px;color:var(--text-muted)">Why modern academies switch from generic daycare log apps</div>
            </div>
            <button class="btn btn-ghost btn-sm" data-close-modal>✕</button>
          </div>

          <div class="bento bento-3" style="margin-bottom:14px">
            ${D.marketing.b2bHooks.map((h) => `
              <div style="padding:11px;border:1px solid var(--border);border-radius:9px;background:var(--bg-subtle)">
                <div style="font-weight:700;font-size:12.5px;margin-bottom:4px">${esc(h.title)}</div>
                <p style="margin:0;font-size:11.5px;color:var(--text-secondary)">${esc(h.desc)}</p>
              </div>
            `).join("")}
          </div>

          <div style="padding:14px;border:1px solid var(--border);border-radius:10px;background:var(--bg-subtle)">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <span class="field-label">Your Center Size: <strong class="tnum">${kids} students</strong> (~${rooms} classrooms)</span>
              <span class="badge badge-neutral">Illustrative Estimates</span>
            </div>
            <input type="range" id="roi-slider" min="30" max="200" step="6" value="${kids}" style="width:100%;accent-color:var(--accent)" />
            <div class="bento bento-3" style="margin-top:10px">
              <div class="card card-tight">
                <div class="card-kicker">Teacher Time Saved</div>
                <div class="kpi-val tnum" style="font-size:20px;color:var(--accent-text)">${hrsSavedWk} hrs/wk</div>
                <div class="kpi-label">Less admin, more rug time</div>
              </div>
              <div class="card card-tight">
                <div class="card-kicker">Print-Hybrid Savings</div>
                <div class="kpi-val tnum" style="font-size:20px;color:var(--ok)">$${printSaveYr.toLocaleString()}/yr</div>
                <div class="kpi-label">vs. standard color laser</div>
              </div>
              <div class="card card-tight">
                <div class="card-kicker">Brand Launch</div>
                <div class="kpi-val tnum" style="font-size:20px">&lt; 48 hrs</div>
                <div class="kpi-label">Your logo, colors &amp; domain</div>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (m.type === "batch-print") {
      content = `
        <div class="modal print-area">
          <div class="card-head no-print">
            <div class="card-title">9:00 AM Batch Print Queue Ready (${state.printStudentsCount} Sheets)</div>
            <button class="btn btn-ghost btn-sm" data-close-modal>✕</button>
          </div>
          <p style="font-size:12.5px;color:var(--text-secondary);margin:0 0 12px">
            Mode: <strong>${state.printColorMode === "color" ? "Color Keepsake (Ink-Tank Hybrid)" : "B&W Toner-Saver"}</strong> · Sorted by Classroom C1 → C5 with personalized 3D Mini avatars and auto-sort QR codes.
          </p>
          <div style="display:flex;gap:8px;justify-content:flex-end" class="no-print">
            <button class="btn btn-secondary btn-sm" data-close-modal>Close</button>
            <button class="btn btn-primary btn-sm" id="btn-trigger-print">Send to Printer</button>
          </div>
        </div>
      `;
    }

    root.innerHTML = `<div class="modal-backdrop" id="modal-backdrop">${content}</div>`;
  }

  // ==========================================================================
  // Guided Workflow Tour Overlay
  // ==========================================================================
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
          <button class="btn btn-ghost btn-xs" id="btn-tour-close">✕</button>
        </div>
        <div style="font-weight:800;font-size:13.5px;margin-bottom:4px">${esc(step.title)}</div>
        <p style="margin:0 0 10px;font-size:12px;color:var(--text-secondary);line-height:1.45">${esc(step.body)}</p>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <button class="btn btn-secondary btn-xs" id="btn-tour-prev" ${state.tourStep === 0 ? "disabled" : ""}>← Back</button>
          <button class="btn btn-primary btn-xs" id="btn-tour-next">
            ${state.tourStep === TOUR_STEPS.length - 1 ? "Finish Tour" : "Next Step →"}
          </button>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // Master Render & Event Wiring
  // ==========================================================================
  function render() {
    applyThemeAndBrand();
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
  }

  function bindEvents() {
    // Theme Switcher
    document.querySelectorAll("[data-theme-set]").forEach((btn) => {
      btn.onclick = () => {
        state.theme = btn.getAttribute("data-theme-set");
        render();
      };
    });

    // Brand Switcher
    document.querySelectorAll("[data-brand]").forEach((btn) => {
      btn.onclick = () => {
        const b = btn.getAttribute("data-brand");
        state.brandMode = b;
        state.showBrandPopover = b === "custom";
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
      sw.onclick = () => {
        state.customBrandAccent = sw.getAttribute("data-swatch");
        render();
      };
    });

    const closeBrandBar = document.getElementById("btn-close-brand-bar");
    if (closeBrandBar) closeBrandBar.onclick = () => { state.showBrandPopover = false; render(); };

    // Role Switcher
    document.querySelectorAll("[data-role]").forEach((btn) => {
      btn.onclick = () => {
        state.role = btn.getAttribute("data-role");
        render();
      };
    });

    // Sign Out / Switch
    const signOutBtn = document.getElementById("btn-sign-out");
    if (signOutBtn) {
      signOutBtn.onclick = () => {
        state.signedIn = false;
        state.currentUser = null;
        render();
      };
    }

    // Sign-In Form & 1-Click Demo Logins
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

    // Admin Tabs & Actions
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
    if (printSlider) {
      printSlider.oninput = (e) => { state.printStudentsCount = Number(e.target.value); render(); };
    }
    const batchPrintBtn = document.getElementById("btn-batch-print-modal");
    if (batchPrintBtn) batchPrintBtn.onclick = () => { state.modal = { type: "batch-print" }; render(); };

    const allergySearch = document.getElementById("allergy-search");
    if (allergySearch) {
      allergySearch.oninput = (e) => { state.allergyFilter = e.target.value; render(); };
    }

    document.querySelectorAll("[data-toggle-checkin]").forEach((btn) => {
      btn.onclick = () => {
        const st = getStudent(btn.getAttribute("data-toggle-checkin"));
        if (!st) return;
        st.checkedIn = true;
        st.checkInTime = "Just now";
        toast(st.name + " checked in");
        render();
      };
    });

    document.querySelectorAll("[data-export-mode]").forEach((btn) => {
      btn.onclick = () => { state.exportPreviewMode = btn.getAttribute("data-export-mode"); render(); };
    });

    // Teacher Actions
    document.querySelectorAll("[data-teacher-room]").forEach((btn) => {
      btn.onclick = () => { state.teacherRoomId = btn.getAttribute("data-teacher-room"); render(); };
    });

    const floaterBtn = document.getElementById("btn-toggle-floater");
    if (floaterBtn) floaterBtn.onclick = () => { state.floaterMode = !state.floaterMode; render(); };

    const toggleOffline = () => {
      if (state.offlineMode) {
        const flushed = state.offlineQueue.length;
        state.offlineMode = false;
        state.offlineQueue = [];
        toast(flushed > 0 ? `Reconnected · Synced ${flushed} queued classroom ${flushed === 1 ? "log" : "logs"}` : "Wi-Fi reconnected · All logs up to date");
      } else {
        state.offlineMode = true;
        toast("Offline Mode enabled · Care logs will queue locally");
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
        state.activityPulse.unshift({
          time: "Just now",
          room: room.id,
          text: room.teacher + " completed 30s " + room.ritualTitle
        });
        toast("Sensory ritual logged · Admin fidelity updated!");
        render();
      };
    }

    const vidSelect = document.getElementById("video-week-select");
    if (vidSelect) {
      vidSelect.onchange = (e) => { state.videoWeekIdx = Number(e.target.value); render(); };
    }

    document.querySelectorAll("[data-care]").forEach((btn) => {
      btn.onclick = () => {
        const [sid, action] = btn.getAttribute("data-care").split("|");
        const st = getStudent(sid);
        if (!st) return;
        if (action === "In") { st.checkedIn = true; st.checkInTime = "Just now"; }
        st.lastCare = action + " · Just now";
        if (st.careTimeline) {
          st.careTimeline.unshift({ time: "Just now", type: action, note: "Logged via 1-tap classroom micro-logger." });
        }
        if (state.offlineMode) {
          state.offlineQueue.push({ child: st.name, action });
          toast(`Queued offline: ${st.name} (${action})`);
        } else {
          toast(`Logged ${action} for ${st.name}`);
        }
        render();
      };
    });

    // Live Batch Scan & Verify
    const startScan = () => {
      state.batchScanStage = "scanning";
      render();
      setTimeout(() => {
        state.batchScanStage = "ready";
        toast("3 completed sheets auto-sorted to Maya, Liam & Zoe");
        render();
      }, 650);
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

        // Publish live to Parent completed work if student has completedWork array
        if (st && st.completedWork) {
          st.completedWork.unshift({
            id: "cw-live-" + scanId,
            date: "Just now · Verified by Ms. Claire",
            subject: sc.subject,
            title: sc.title,
            tnCode: sc.tnCode,
            support,
            skills: sc.observedSkills,
            teacherNote: sc.suggestedNote
          });
        }

        // Append de-identified research record (Zero PII)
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

        toast(`Verified & synced ${st.name}'s sheet to Parent + Research (#${state.researchObsCount})`);
        render();
      };
    });

    // Parent Actions
    document.querySelectorAll("[data-parent-child]").forEach((btn) => {
      btn.onclick = () => {
        state.parentChildId = btn.getAttribute("data-parent-child");
        state.activeMilestoneIdx = 0;
        render();
      };
    });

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
        if (!state.parentMsgDraft.trim()) { toast("Type a quick message first"); return; }
        toast("Message sent directly to classroom teacher");
        state.parentMsgDraft = "";
        render();
      };
    }

    document.querySelectorAll("[data-consent]").forEach((btn) => {
      btn.onclick = () => {
        const key = btn.getAttribute("data-consent");
        state.parentConsent[key] = !state.parentConsent[key];
        toast("Privacy preference saved");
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
        const val = (document.getElementById("unlisted-pickup-name").value || "Unlisted Person").trim();
        const msg = document.getElementById("unlisted-msg");
        if (msg) msg.textContent = `BLOCKED: "${val}" is not on the authorized pickup list. Director PIN + parent verbal verification required.`;
      };
    }

    const printHome1 = document.getElementById("btn-print-home");
    const printHome2 = document.getElementById("btn-print-home-2");
    if (printHome1) printHome1.onclick = () => { state.modal = { type: "print-home" }; render(); };
    if (printHome2) printHome2.onclick = () => { state.modal = { type: "print-home" }; render(); };

    const tnPacketBtn = document.getElementById("btn-tn-packet");
    if (tnPacketBtn) tnPacketBtn.onclick = () => { state.modal = { type: "tn-packet" }; render(); };

    const openB2b = document.getElementById("btn-open-b2b");
    const footerB2b = document.getElementById("btn-footer-b2b");
    if (openB2b) openB2b.onclick = () => { state.modal = { type: "b2b" }; render(); };
    if (footerB2b) footerB2b.onclick = () => { state.modal = { type: "b2b" }; render(); };

    const roiSlider = document.getElementById("roi-slider");
    if (roiSlider) roiSlider.oninput = (e) => { state.roiStudentsCount = Number(e.target.value); render(); };

    const triggerPrint = document.getElementById("btn-trigger-print");
    if (triggerPrint) triggerPrint.onclick = () => window.print();

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.onclick = () => { state.modal = null; render(); };
    });
    const backdrop = document.getElementById("modal-backdrop");
    if (backdrop) {
      backdrop.onclick = (e) => { if (e.target === backdrop) { state.modal = null; render(); } };
    }

    // Guided Tour
    const startTourBtn = document.getElementById("btn-start-tour");
    if (startTourBtn) {
      startTourBtn.onclick = () => {
        state.tourStep = 0;
        TOUR_STEPS[0].action();
        render();
      };
    }
    const tourClose = document.getElementById("btn-tour-close");
    if (tourClose) tourClose.onclick = () => { state.tourStep = -1; render(); };
    const tourPrev = document.getElementById("btn-tour-prev");
    if (tourPrev) {
      tourPrev.onclick = () => {
        if (state.tourStep > 0) {
          state.tourStep -= 1;
          TOUR_STEPS[state.tourStep].action();
          render();
        }
      };
    }
    const tourNext = document.getElementById("btn-tour-next");
    if (tourNext) {
      tourNext.onclick = () => {
        if (state.tourStep < TOUR_STEPS.length - 1) {
          state.tourStep += 1;
          TOUR_STEPS[state.tourStep].action();
        } else {
          state.tourStep = -1;
          toast("Guided workflow tour complete!");
        }
        render();
      };
    }
  }

  // Initial Mount
  render();
})();
