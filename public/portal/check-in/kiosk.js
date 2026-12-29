(function () {
  const ENROLL_KEY = "lr_os_enrollments_v1";
  const COMPLIANCE_KEY = "lr_compliance_v1";
  const IDLE_MS = 10000;
  const PIN_SEED = {
    "s-maya": "4821",
    "s-noah": "4821",
    "s-leo": "7390",
    "s-elijah": "7390"
  };

  const root = document.getElementById("kiosk-root");
  const clockEl = document.getElementById("kiosk-clock");
  let students = [];
  let view = "roster";
  let selectedId = null;
  let pin = "";
  let pinError = "";
  let confirmText = "";
  let idleTimer = null;

  function nowLabel() {
    return new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }

  function displayName(full) {
    const parts = String(full || "").trim().split(/\s+/);
    const first = parts[0] || "Child";
    const last = parts.length > 1 ? parts[parts.length - 1] : "";
    return last ? first + " " + last.charAt(0).toUpperCase() + "." : first;
  }

  function isPending(s) {
    return !!(s && s.enrollmentStatus === "Pending Placement");
  }

  function loadEnrollmentStore() {
    try {
      const raw = localStorage.getItem(ENROLL_KEY);
      if (!raw) return { students: [], attendance: {} };
      const parsed = JSON.parse(raw);
      return {
        students: Array.isArray(parsed.students) ? parsed.students : [],
        attendance: parsed.attendance && typeof parsed.attendance === "object" ? parsed.attendance : {}
      };
    } catch (_) {
      return { students: [], attendance: {} };
    }
  }

  function saveAttendance(student) {
    const store = loadEnrollmentStore();
    const prev = store.attendance[student.id] || { timelineExtra: [] };
    store.attendance[student.id] = {
      checkedIn: !!student.checkedIn,
      checkedOut: !!student.checkedOut,
      checkInTime: student.checkInTime || null,
      checkOutTime: student.checkOutTime || null,
      lastCare: student.lastCare || "",
      timelineExtra: Array.isArray(prev.timelineExtra) ? prev.timelineExtra.slice(0, 12) : []
    };
    try {
      const raw = localStorage.getItem(ENROLL_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      localStorage.setItem(ENROLL_KEY, JSON.stringify({
        accounts: Array.isArray(parsed.accounts) ? parsed.accounts : [],
        students: Array.isArray(parsed.students) ? parsed.students : store.students,
        attendance: store.attendance
      }));
    } catch (_) {}
  }

  function loadCompliancePins() {
    const pins = {};
    try {
      const raw = localStorage.getItem(COMPLIANCE_KEY);
      if (!raw) return pins;
      const parsed = JSON.parse(raw);
      const byChild = parsed && parsed.byChild ? parsed.byChild : {};
      Object.keys(byChild).forEach((id) => {
        if (byChild[id] && /^[0-9]{4}$/.test(String(byChild[id].kioskPin || ""))) pins[id] = String(byChild[id].kioskPin);
      });
    } catch (_) {}
    return pins;
  }

  function pinFor(student, index) {
    const stored = loadCompliancePins();
    if (stored[student.id]) return stored[student.id];
    if (PIN_SEED[student.id]) return PIN_SEED[student.id];
    return String(2100 + ((index * 317) % 7800)).padStart(4, "0");
  }

  function loadRoster() {
    const data = window.LR_DATA && Array.isArray(window.LR_DATA.students) ? window.LR_DATA.students : [];
    const store = loadEnrollmentStore();
    const list = data.map((s) => Object.assign({}, s));
    store.students.forEach((cs) => {
      if (!list.some((s) => s.id === cs.id)) list.push(Object.assign({}, cs));
    });
    list.forEach((s) => {
      const ov = store.attendance[s.id];
      if (!ov) return;
      s.checkedIn = !!ov.checkedIn;
      s.checkedOut = !!ov.checkedOut;
      s.checkInTime = ov.checkInTime || s.checkInTime;
      s.checkOutTime = ov.checkOutTime || s.checkOutTime;
    });
    students = list.filter((s) => !isPending(s));
  }

  function selected() {
    return students.find((s) => s.id === selectedId) || null;
  }

  function isHere(s) {
    return !!(s && s.checkedIn && !s.checkedOut);
  }

  function bumpIdle() {
    clearTimeout(idleTimer);
    if (view === "roster") return;
    idleTimer = setTimeout(goRoster, IDLE_MS);
  }

  function goRoster() {
    view = "roster";
    selectedId = null;
    pin = "";
    pinError = "";
    confirmText = "";
    clearTimeout(idleTimer);
    loadRoster();
    render();
  }

  function applyLocal(student, goingIn) {
    const stamp = nowLabel();
    student.checkedIn = goingIn;
    student.checkedOut = !goingIn;
    if (goingIn) {
      student.checkInTime = stamp;
      student.checkOutTime = null;
      student.lastCare = "Checked In · " + stamp;
    } else {
      student.checkOutTime = stamp;
      student.lastCare = "Checked Out · " + stamp;
    }
    saveAttendance(student);
  }

  async function applyLive(student, goingIn, enteredPin) {
    if (!window.LR_STORE) return false;
    try {
      const sess = await window.LR_STORE.getSession();
      if (!sess) return false;
      const kids = await window.LR_STORE.loadChildren();
      const live = (kids || []).find((c) => c.legacy_code === student.id || c.full_name === student.name);
      if (!live) return false;
      if (goingIn) {
        await window.LR_STORE.checkInChild(live.id, student.classroomId, "Checked in via LR Check-In kiosk");
        return true;
      }
      const res = await window.LR_STORE.checkoutWithKioskPin(live.id, enteredPin, "Family kiosk", false);
      return !!(res && res.verified);
    } catch (_) {
      return false;
    }
  }

  async function complete(goingIn) {
    const student = selected();
    if (!student) return goRoster();
    const idx = students.findIndex((s) => s.id === student.id);
    if (pin !== pinFor(student, idx < 0 ? 0 : idx)) {
      pin = "";
      pinError = "That PIN did not match. Please try again.";
      render();
      bumpIdle();
      return;
    }
    const liveOk = await applyLive(student, goingIn, pin);
    if (!liveOk) applyLocal(student, goingIn);
    else applyLocal(student, goingIn);
    const name = displayName(student.name);
    confirmText = goingIn
      ? name + " is checked in. Have a wonderful day!"
      : name + " is checked out. See you next time!";
    view = "confirm";
    pin = "";
    pinError = "";
    render();
    bumpIdle();
  }

  function onKey(digit) {
    if (view !== "pin") return;
    if (digit === "clear") pin = "";
    else if (digit === "back") pin = pin.slice(0, -1);
    else if (pin.length < 4) pin += digit;
    pinError = "";
    render();
    bumpIdle();
    if (pin.length === 4) {
      const student = selected();
      view = "choose";
      render();
    }
  }

  function renderRoster() {
    return `
      <p class="kiosk-hint">Tap your child’s picture, then enter your family PIN.</p>
      <div class="kiosk-grid">
        ${students.map((s) => `
          <button type="button" class="kid-card" data-kid="${s.id}">
            <img src="${s.avatar}" alt="" />
            <strong>${displayName(s.name)}</strong>
            <span class="kid-status ${isHere(s) ? "" : "is-out"}">${isHere(s) ? "Here today" : "Not checked in"}</span>
          </button>
        `).join("")}
      </div>
    `;
  }

  function renderPin() {
    const s = selected();
    if (!s) return renderRoster();
    const dots = [0, 1, 2, 3].map((i) => `<span class="pin-dot ${pin.length > i ? "filled" : ""}"></span>`).join("");
    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "back"];
    return `
      <div class="pin-screen">
        <div class="pin-child">
          <img src="${s.avatar}" alt="" />
          <h2>${displayName(s.name)}</h2>
          <p>Enter the 4-digit family PIN</p>
        </div>
        <div class="pin-dots" aria-label="PIN entry">${dots}</div>
        <div class="pin-error" role="alert">${pinError}</div>
        <div class="keypad">
          ${keys.map((k) => `<button type="button" data-key="${k}">${k === "clear" ? "C" : k === "back" ? "⌫" : k}</button>`).join("")}
        </div>
        <button type="button" class="ghost-btn" data-back-roster>Back to roster</button>
      </div>
    `;
  }

  function renderChoose() {
    const s = selected();
    if (!s) return renderRoster();
    const idx = students.findIndex((x) => x.id === s.id);
    if (pin !== pinFor(s, idx < 0 ? 0 : idx)) {
      pin = "";
      pinError = "That PIN did not match. Please try again.";
      view = "pin";
      return renderPin();
    }
    return `
      <div class="pin-screen">
        <div class="pin-child">
          <img src="${s.avatar}" alt="" />
          <h2>${displayName(s.name)}</h2>
          <p>${isHere(s) ? "Ready to check out?" : "Ready to check in?"}</p>
        </div>
        <div class="action-row">
          ${isHere(s)
            ? '<button type="button" class="action-btn secondary" data-action="out">Check Out</button>'
            : '<button type="button" class="action-btn" data-action="in">Check In</button>'}
        </div>
        <button type="button" class="ghost-btn" data-back-roster>Back to roster</button>
      </div>
    `;
  }

  function renderConfirm() {
    return `
      <div class="confirm-screen">
        <div class="confirm-mark">✓</div>
        <h2>All set</h2>
        <p>${confirmText}</p>
      </div>
    `;
  }

  function render() {
    if (clockEl) clockEl.textContent = nowLabel();
    if (view === "pin") root.innerHTML = renderPin();
    else if (view === "choose") root.innerHTML = renderChoose();
    else if (view === "confirm") root.innerHTML = renderConfirm();
    else root.innerHTML = renderRoster();
    bind();
  }

  function bind() {
    root.querySelectorAll("[data-kid]").forEach((btn) => {
      btn.onclick = () => {
        selectedId = btn.getAttribute("data-kid");
        pin = "";
        pinError = "";
        view = "pin";
        render();
        bumpIdle();
      };
    });
    root.querySelectorAll("[data-key]").forEach((btn) => {
      btn.onclick = () => onKey(btn.getAttribute("data-key"));
    });
    root.querySelectorAll("[data-back-roster]").forEach((btn) => {
      btn.onclick = goRoster;
    });
    root.querySelectorAll("[data-action]").forEach((btn) => {
      btn.onclick = () => complete(btn.getAttribute("data-action") === "in");
    });
  }

  ["pointerdown", "keydown", "touchstart"].forEach((evt) => {
    window.addEventListener(evt, () => { if (view !== "roster") bumpIdle(); }, { passive: true });
  });

  loadRoster();
  render();
  setInterval(() => { if (clockEl) clockEl.textContent = nowLabel(); }, 30000);

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register(new URL("./sw.js", window.location.href).pathname, {
      scope: new URL("./", window.location.href).pathname
    }).catch(function () {});
  }
})();
