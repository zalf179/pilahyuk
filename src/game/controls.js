/**
 * Input kontrol: keyboard (desktop), joystick virtual (mobile),
 * dan drag/swipe untuk memutar kamera.
 * Mengembalikan destroy() untuk melepas semua event listener.
 */
export function createControls({ canvas, joystickEl, knobEl, lookAreaEl }) {
  const keys = new Set();
  let actionQueued = false;
  let enabled = false;

  // State joystick
  const joystick = {
    active: false,
    pointerId: null,
    centerX: 0,
    centerY: 0,
    radius: 46, // jarak maksimum knob dari tengah
    x: 0, // -1..1
    y: 0, // -1..1 (negatif = atas/maju)
  };

  // State putar kamera
  const look = {
    active: false,
    pointerId: null,
    lastX: 0,
    startX: 0,
    startY: 0,
    startTime: 0,
    moved: false,
    yawDelta: 0,
    sensitivity: 0.0055, // radian per pixel
  };

  // Deteksi perangkat sentuh untuk menampilkan joystick
  const isTouchDevice =
    window.matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;

  if (isTouchDevice) {
    joystickEl.classList.add("visible");
    lookAreaEl.classList.add("visible");
  }

  // --- Keyboard ---
  function onKeyDown(e) {
    const target = e.target;
    const isInteractive = target instanceof Element && target.closest("button, a, input, textarea, select, [contenteditable='true']");
    if (!enabled) return;
    keys.add(e.code);
    // Cegah scroll halaman dengan panah/spasi saat main
    if (!isInteractive && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
      e.preventDefault();
    }
    // Tombol aksi (E)
    if (e.code === "KeyE") {
      actionQueued = true;
    }
  }
  function onKeyUp(e) {
    keys.delete(e.code);
  }
  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("keyup", onKeyUp);

  // --- Joystick (pointer events) ---
  function onJoystickDown(e) {
    if (!enabled) return;
    e.preventDefault();
    const rect = joystickEl.getBoundingClientRect();
    joystick.active = true;
    joystick.pointerId = e.pointerId;
    joystick.centerX = rect.left + rect.width / 2;
    joystick.centerY = rect.top + rect.height / 2;
    joystickEl.setPointerCapture(e.pointerId);
    knobEl.classList.add("active");
    updateJoystick(e.clientX, e.clientY);
  }

  function onJoystickMove(e) {
    if (!joystick.active || e.pointerId !== joystick.pointerId) return;
    e.preventDefault();
    updateJoystick(e.clientX, e.clientY);
  }

  function endJoystick(e) {
    if (e.pointerId !== joystick.pointerId) return;
    joystick.active = false;
    joystick.pointerId = null;
    joystick.x = 0;
    joystick.y = 0;
    knobEl.style.transform = "translate(0px, 0px)";
    knobEl.classList.remove("active");
  }

  joystickEl.addEventListener("pointerdown", onJoystickDown);
  joystickEl.addEventListener("pointermove", onJoystickMove);
  joystickEl.addEventListener("pointerup", endJoystick);
  joystickEl.addEventListener("pointercancel", endJoystick);

  function updateJoystick(clientX, clientY) {
    const dx = clientX - joystick.centerX;
    const dy = clientY - joystick.centerY;
    const dist = Math.hypot(dx, dy);
    const clampedDist = Math.min(dist, joystick.radius);
    const nx = dist > 0 ? dx / dist : 0;
    const ny = dist > 0 ? dy / dist : 0;

    const knobX = nx * clampedDist;
    const knobY = ny * clampedDist;
    knobEl.style.transform = `translate(${knobX}px, ${knobY}px)`;

    // Normalisasi ke -1..1
    joystick.x = knobX / joystick.radius;
    joystick.y = knobY / joystick.radius;
  }

  // --- Putar kamera: mouse drag di desktop (canvas) ---
  function onCanvasPointerDown(e) {
    if (!enabled) return;
    // Hanya mouse kiri untuk drag kamera di desktop
    if (e.pointerType !== "mouse") return;
    if (e.button !== 0) return;
    look.active = true;
    look.pointerId = e.pointerId;
    look.lastX = e.clientX;
    look.startX = e.clientX;
    look.startY = e.clientY;
    look.startTime = performance.now();
    look.moved = false;
    canvas.setPointerCapture(e.pointerId);
  }

  function onCanvasPointerMove(e) {
    if (!look.active || e.pointerId !== look.pointerId) return;
    if (e.pointerType !== "mouse") return;
    const dxTotal = e.clientX - look.startX;
    const dyTotal = e.clientY - look.startY;
    if (Math.hypot(dxTotal, dyTotal) > 6) look.moved = true;
    const dx = e.clientX - look.lastX;
    look.lastX = e.clientX;
    look.yawDelta -= dx * look.sensitivity;
  }

  function endMouseLook(e) {
    if (e.pointerId !== look.pointerId) return;
    if (e.pointerType !== "mouse") return;
    // Klik kiri singkat = aksi (ambil/buang), drag = putar kamera
    const elapsed = performance.now() - look.startTime;
    if (!look.moved && elapsed < 350) {
      actionQueued = true;
    }
    look.active = false;
    look.pointerId = null;
  }

  canvas.addEventListener("pointerdown", onCanvasPointerDown);
  canvas.addEventListener("pointermove", onCanvasPointerMove);
  canvas.addEventListener("pointerup", endMouseLook);
  canvas.addEventListener("pointercancel", endMouseLook);

  // --- Putar kamera: swipe di sisi kanan (mobile) ---
  function onLookDown(e) {
    if (!enabled) return;
    if (e.pointerType === "mouse") return;
    e.preventDefault();
    look.active = true;
    look.pointerId = e.pointerId;
    look.lastX = e.clientX;
    lookAreaEl.setPointerCapture(e.pointerId);
  }

  function onLookMove(e) {
    if (!look.active || e.pointerId !== look.pointerId) return;
    if (e.pointerType === "mouse") return;
    e.preventDefault();
    const dx = e.clientX - look.lastX;
    look.lastX = e.clientX;
    look.yawDelta -= dx * look.sensitivity;
  }

  function endTouchLook(e) {
    if (e.pointerId !== look.pointerId) return;
    if (e.pointerType === "mouse") return;
    look.active = false;
    look.pointerId = null;
  }

  lookAreaEl.addEventListener("pointerdown", onLookDown);
  lookAreaEl.addEventListener("pointermove", onLookMove);
  lookAreaEl.addEventListener("pointerup", endTouchLook);
  lookAreaEl.addEventListener("pointercancel", endTouchLook);

  /**
   * Ambil input gerak dalam ruang lokal (kamera-relative nanti di main).
   * x: -1 (kiri) sampai 1 (kanan)
   * z: -1 (maju) sampai 1 (mundur)
   */
  function getMoveInput() {
    let x = 0;
    let z = 0;

    // Keyboard
    if (keys.has("KeyA") || keys.has("ArrowLeft")) x -= 1;
    if (keys.has("KeyD") || keys.has("ArrowRight")) x += 1;
    if (keys.has("KeyW") || keys.has("ArrowUp")) z -= 1;
    if (keys.has("KeyS") || keys.has("ArrowDown")) z += 1;

    // Joystick (y negatif = maju)
    x += joystick.x;
    z += joystick.y;

    // Clamp agar diagonal joystick+keyboard tidak berlebih
    const len = Math.hypot(x, z);
    if (len > 1) {
      x /= len;
      z /= len;
    }

    return { x, z };
  }

  /**
   * Ambil delta yaw kamera sejak frame terakhir, lalu reset.
   */
  function consumeCameraYawDelta() {
    const d = look.yawDelta;
    look.yawDelta = 0;
    return d;
  }

  function isMoving() {
    const m = getMoveInput();
    return Math.abs(m.x) > 0.01 || Math.abs(m.z) > 0.01;
  }

  function consumeAction() {
    if (!actionQueued) return false;
    actionQueued = false;
    return true;
  }

  function destroy() {
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("keyup", onKeyUp);

    joystickEl.removeEventListener("pointerdown", onJoystickDown);
    joystickEl.removeEventListener("pointermove", onJoystickMove);
    joystickEl.removeEventListener("pointerup", endJoystick);
    joystickEl.removeEventListener("pointercancel", endJoystick);

    canvas.removeEventListener("pointerdown", onCanvasPointerDown);
    canvas.removeEventListener("pointermove", onCanvasPointerMove);
    canvas.removeEventListener("pointerup", endMouseLook);
    canvas.removeEventListener("pointercancel", endMouseLook);

    lookAreaEl.removeEventListener("pointerdown", onLookDown);
    lookAreaEl.removeEventListener("pointermove", onLookMove);
    lookAreaEl.removeEventListener("pointerup", endTouchLook);
    lookAreaEl.removeEventListener("pointercancel", endTouchLook);

    // Reset state visual
    knobEl.style.transform = "translate(0px, 0px)";
    knobEl.classList.remove("active");
    joystickEl.classList.remove("visible");
    lookAreaEl.classList.remove("visible");
    keys.clear();
  }

  return {
    setEnabled(value) {
      enabled = !!value;
      if (!enabled) {
        keys.clear();
        joystick.active = false;
        joystick.pointerId = null;
        joystick.x = 0;
        joystick.y = 0;
        look.active = false;
        look.pointerId = null;
        knobEl.style.transform = "translate(0px, 0px)";
        knobEl.classList.remove("active");
      }
    },
    getMoveInput,
    consumeCameraYawDelta,
    consumeAction,
    isMoving,
    isTouchDevice,
    destroy,
  };
}
