import * as THREE from "three";
import { createScene } from "./scene.js";
import { createPlayer, updatePlayerAnimation, faceDirection, movePlayer } from "./player.js";
import { createControls } from "./controls.js";
import { createCamera } from "./camera.js";
import { createBins, updateBins } from "./bins.js";
import { createSpawner } from "./spawner.js";
import { createEffects } from "./effects.js";
import { createGameUI } from "./ui.js";
import { createInteraction } from "./interaction.js";
import { createGameManager } from "./game.js";
import { createGameAudio } from "./audio.js";
import { disposeItemModelCache } from "./items.js";
import { enterFullscreen, exitFullscreen, isFullscreen, isFullscreenSupported } from "../utils/fullscreen.js";

/**
 * Mount game ke container.
 * Mengembalikan fungsi cleanup untuk unmount.
 */
export function mountGame({ container, canvas, joystickEl, knobEl, lookAreaEl }) {
  // --- Renderer ---
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
  });
  const isMobile = window.matchMedia("(max-width: 767px)").matches;
  let quality = "high";
  let automaticQuality = true;
  try {
    const savedQuality = localStorage.getItem("pilahyuk-rush-quality");
    if (savedQuality === "high" || savedQuality === "low") { quality = savedQuality; automaticQuality = false; }
  } catch { /* Storage may be unavailable. */ }
  const audio = createGameAudio();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  // --- Scene ---
  const { scene, colliders, bounds, setQuality: setSceneQuality, updateWorld } = createScene();

  // --- Bins (tong sampah) ---
  const { bins } = createBins(scene, colliders);

  // --- Pemain ---
  const player = createPlayer();
  scene.add(player.group);
  const playerStart = player.group.position.clone();

  // --- Kamera ---
  const cameraRig = createCamera();

  // --- Kontrol ---
  const controls = createControls({
    canvas,
    joystickEl,
    knobEl,
    lookAreaEl,
  });

  // --- UI, efek, spawner, interaksi ---
  const ui = createGameUI(container);
  const effects = createEffects(scene);
  const spawner = createSpawner(scene, bounds, colliders, bins, effects);
  // awal: tampilkan beberapa sampah sebagai background menu (tidak perlu spawn dinamis)
  spawner.spawnInitial(player.group.position);
  spawner.stop();
  container.querySelector(".game-loading")?.classList.add("is-ready");

  const game = createGameManager({
    onStateChange: handleStateChange,
    onHudChange: (snap) => ui.updateHud(snap),
    onGameOver: (snap) => {
      ui.showGameOver(snap);
      audio.play("gameover", { accuracy: snap.accuracy, record: snap.isNewHighScore });
      audio.setMusicMode("gameover");
    },
  });

  const interaction = createInteraction({
    player,
    bins,
    spawner,
    effects,
    ui,
    game,
    audio,
    cameraRig,
  });

  // --- Resize ---
  function getSize() {
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    return { width, height };
  }

  function handleResize() {
    const { width, height } = getSize();
    const cap = isMobile ? (quality === "low" ? 1 : 1.5) : (quality === "low" ? 1.25 : 2);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap));
    renderer.setSize(width, height, false);
    cameraRig.resize(width, height);
  }

  function applyQuality(nextQuality, automatic = false) {
    quality = nextQuality;
    automaticQuality = automatic;
    const cap = isMobile ? (quality === "low" ? 1 : 1.5) : (quality === "low" ? 1.25 : 2);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap));
    renderer.shadowMap.enabled = true;
    setSceneQuality?.(quality);
    effects.setQuality(quality);
    spawner.setQuality(quality);
    ui.setQuality(quality, automaticQuality);
    try { if (!automatic) localStorage.setItem("pilahyuk-rush-quality", quality); } catch { /* Storage may be unavailable. */ }
  }
  applyQuality(quality, automaticQuality);

  window.addEventListener("resize", handleResize);
  window.addEventListener("orientationchange", handleResize);
  const resizeObserver = new ResizeObserver(() => handleResize());
  resizeObserver.observe(container);
  const hudTop = ui.root.querySelector(".game-hud-top");
  const hudResizeObserver = new ResizeObserver(([entry]) => {
    if (entry) container.style.setProperty("--game-hud-height", `${entry.contentRect.height}px`);
  });
  if (hudTop) hudResizeObserver.observe(hudTop);
  handleResize();

  ui.setFullscreenSupported(isFullscreenSupported());
  ui.setFullscreen(isFullscreen());

  function onFullscreenChange() {
    const active = isFullscreen();
    ui.setFullscreen(active);
    handleResize();
    if (active) {
      if (/Android/i.test(navigator.userAgent) && screen.orientation?.lock) {
        try {
          const orientationLock = screen.orientation.lock("landscape");
          void orientationLock?.catch(() => {});
        } catch {}
      }
    } else {
      try { screen.orientation?.unlock?.(); } catch {}
      if (game.getState() === "playing") game.pause("auto");
    }
  }
  document.addEventListener("fullscreenchange", onFullscreenChange);
  document.addEventListener("webkitfullscreenchange", onFullscreenChange);

  // --- Konstanta gerak ---
  const MOVE_SPEED = 5.2; // unit per detik

  // --- State/Helpers ---
  function setMobileControlsVisible(visible) {
    controls.setEnabled(visible);
    const show = !!visible && controls.isTouchDevice;
    ui.setActionVisible(show);
    joystickEl.classList.toggle("visible", show);
    lookAreaEl.classList.toggle("visible", show);
    // tombol aksi diatur oleh interaction/ui; paksa sembunyi saat tidak playing
    if (!visible) ui.setAction(null);
  }

  function resetPlayer() {
    player.group.position.copy(playerStart);
    player.group.rotation.set(0, 0, 0);
    player.state.mode = "locomotion";
    player.state.carryBlend = 0;
    player.state.pick = null;
    player.state.throw = null;
    player.state.walkTime = 0;
    if (player.parts?.armR) player.parts.armR.rotation.set(0, 0, 0);
    if (player.parts?.armL) player.parts.armL.rotation.set(0, 0, 0);
    if (player.parts?.legL) player.parts.legL.rotation.set(0, 0, 0);
    if (player.parts?.legR) player.parts.legR.rotation.set(0, 0, 0);
    if (player.parts?.pivot) { player.parts.pivot.position.y = 0; player.parts.pivot.rotation.set(0, 0, 0); }
    if (player.parts?.head) player.parts.head.rotation.set(0, 0, 0);
  }

  function fullResetToMenu({ keepMenu = true } = {}) {
    interaction.reset();
    spawner.reset(player.group.position);
    spawner.spawnInitial(player.group.position); // background menu
    spawner.stop();
    effects.clear();
    resetPlayer();
    ui.setCarried(null);
    ui.setPrompt("");
    ui.setAction(null);
    ui.setScoreInstant(0);
    ui.hidePause();
    ui.hideCountdown();
    ui.hideGameOver();
    if (keepMenu) ui.showMenu(game.snapshot());
  }

  function startRun() {
    interaction.reset();
    spawner.reset(player.group.position);
    effects.clear();
    resetPlayer();
    ui.hideMenu();
    ui.hidePause();
    ui.hideGameOver();
    ui.setScoreInstant(0);
    game.startCountdown();
  }

  function restartRun() {
    ui.hidePause();
    startRun();
  }

  function goMenu() {
    game.toMenu();
    fullResetToMenu({ keepMenu: true });
  }

  function handleStateChange(snap) {
    const state = snap.state;
    audio.setMusicMode(state === "paused" ? "paused" : state === "playing" ? "playing" : state === "gameover" ? "gameover" : "menu");
    if (state === "countdown") audio.setMusicMode("paused");
    ui.updateHud(snap);

    if (state === "menu") {
      ui.showMenu(snap);
      ui.hidePause();
      ui.hideCountdown();
      ui.hideGameOver();
      ui.setHudVisible(true);
      setMobileControlsVisible(false);
    } else if (state === "countdown") {
      ui.hideMenu();
      ui.hidePause();
      ui.hideGameOver();
      ui.showCountdown(snap.countdown > 1 ? String(Math.ceil(snap.countdown - 0.2)) : "Mulai!");
      setMobileControlsVisible(false);
    } else if (state === "playing") {
      ui.hideMenu();
      ui.hidePause();
      ui.hideGameOver();
      ui.hideCountdown();
      ui.setHudVisible(true);
      setMobileControlsVisible(true);
      spawner.start(player.group.position);
    } else if (state === "paused") {
      ui.showPause();
      ui.hideCountdown();
      setMobileControlsVisible(false);
    } else if (state === "gameover") {
      ui.setHudVisible(false);
      ui.hidePause();
      ui.hideCountdown();
      setMobileControlsVisible(false);
      spawner.stop();
      // overlay gameover dipanggil via onGameOver callback
    }
  }

  // --- UI actions ---
  ui.on("start", () => {
    void audio.unlock();
    if (!isFullscreen()) void enterFullscreen();
    startRun();
  });
  ui.on("howto", () => ui.showHowTo());
  ui.on("close-howto", () => ui.hideHowTo());
  ui.on("resume", () => game.resume());
  ui.on("restart", () => restartRun());
  ui.on("quit", () => goMenu());
  ui.on("fullscreen", () => {
    if (isFullscreen()) void exitFullscreen();
    else void enterFullscreen();
  });
  ui.on("mute", () => ui.setMuted(audio.setMuted(!audio.getMuted())));
  ui.on("quality", () => applyQuality(quality === "high" ? "low" : "high", false));
  ui.setMuted(audio.getMuted());
  ui.setQuality(quality, automaticQuality);
  ui.root.addEventListener("click", onUiGesture, true);
  function onUiGesture() { void audio.unlock(); audio.play("ui"); }

  // pause button
  const pauseBtn = container.querySelector(".game-pause-btn");
  const onPauseBtn = (e) => { e.preventDefault(); e.stopPropagation(); game.togglePause(); };
  pauseBtn?.addEventListener("click", onPauseBtn);

  // --- Keyboard pause/menu ---
  function onKeyDown(e) {
    if (e.code === "Escape") {
      if (!isFullscreen() && game.getState() === "playing") { e.preventDefault(); game.pause("manual"); }
      else if (game.getState() === "paused") { e.preventDefault(); game.resume(); }
      return;
    }
    if (e.code === "KeyP") {
      if (game.getState() === "playing" || game.getState() === "paused") {
        e.preventDefault(); game.togglePause();
      }
      return;
    }
    // Enter untuk mulai dari menu / lanjut dari pause / main lagi
    if (e.code === "Enter" || e.code === "Space") {
      const st = game.getState();
      if (st === "menu") {
        // jangan ganggu kalau sedang fokus link/button overlay; biarkan default
        const tag = document.activeElement?.tagName?.toLowerCase();
        if (tag === "a" || tag === "button") return;
        e.preventDefault(); void audio.unlock(); audio.play("ui"); startRun();
      } else if (st === "paused") {
        const tag = document.activeElement?.tagName?.toLowerCase();
        if (tag === "a" || tag === "button") return;
        e.preventDefault(); void audio.unlock(); audio.play("ui"); game.resume();
      } else if (st === "gameover") {
        const tag = document.activeElement?.tagName?.toLowerCase();
        if (tag === "a" || tag === "button") return;
        e.preventDefault(); void audio.unlock(); audio.play("ui"); restartRun();
      }
    }
  }
  window.addEventListener("keydown", onKeyDown);

  // --- Pause otomatis ---
  function onVisibility() {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
      if (game.getState() === "playing") game.pause("auto");
    } else if (!disposed) {
      lastTime = performance.now();
      rafId = requestAnimationFrame(animate);
    }
  }
  function onBlur() {
    if (game.getState() === "playing") game.pause("auto");
  }
  document.addEventListener("visibilitychange", onVisibility);
  window.addEventListener("blur", onBlur);

  // --- Loop utama ---
  let lastTime = performance.now();
  let rafId = 0;
  let disposed = false;
  const perfStart = performance.now();
  let perfFrames = 0;
  let autoQualityChecked = false;
  let countdownCue = null;
  let lastTimerSecond = null;
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  // set initial state
  ui.setScoreInstant(0);
  ui.updateHud(game.snapshot());
  ui.showMenu(game.snapshot());
  ui.setHudVisible(true);
  setMobileControlsVisible(false);

  function animate(now) {
    if (disposed) return;
    if (!document.hidden) rafId = requestAnimationFrame(animate);

    try {
      // Delta time dibatasi agar tidak loncat saat tab tidak aktif
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      const state = game.getState();
      if (automaticQuality && !autoQualityChecked && now - perfStart >= 4000) {
        autoQualityChecked = true;
        const averageFps = perfFrames / ((now - perfStart) / 1000);
        if (averageFps < 40) applyQuality("low", true);
      }

      // update countdown display
      if (state === "countdown") {
        const snap = game.snapshot();
        const n = Math.ceil(snap.countdown - 0.2);
        const cue = n > 0 ? String(n) : "Mulai!";
        ui.showCountdown(cue);
        if (cue !== countdownCue) audio.play(cue === "Mulai!" ? "countdown-start" : "countdown", Number(cue));
        countdownCue = cue;
      }

      // game logic timer/countdown (hanya saat countdown/playing)
      game.update(dt);
      if (game.getState() === "playing") {
        const second = Math.ceil(game.getTimer());
        if (second <= 10 && second > 0 && second !== lastTimerSecond) audio.play("tick");
        lastTimerSecond = second;
      }

      const playing = game.getState() === "playing";
      const pendingGameOver = game.isPendingGameOver?.() ?? false;
      // izinkan animasi throw yang sudah jalan diselesaikan meski pending gameover
      const allowGameplayAnim = playing || interaction.hasActiveThrow();

      // jika gameover tertunda tapi tidak ada throw aktif, selesaikan segera
      if (pendingGameOver && !interaction.hasActiveThrow()) {
        game.notifyThrowAnimationDone();
      }

      // 1) Baca input
      const yawDelta = controls.consumeCameraYawDelta();
      cameraRig.addYaw(yawDelta);

      // auto-rotate camera pelan di menu
      if (game.getState() === "menu") {
        cameraRig.addYaw(dt * 0.08);
      }

      const allowInput = playing && !pendingGameOver && !game.isPendingGameOver?.();
      if (allowInput) {
        if (controls.consumeAction()) {
          interaction.queueAction();
        }
      } else {
        // buang aksi saat tidak playing / pending gameover
        controls.consumeAction();
      }

      // Kunci gerak saat animasi pickup/throw, pending gameover, atau bukan playing
      const locked = !allowInput || (interaction.isLocked ? interaction.isLocked() : false);

      // 2) Gerak pemain
      const input = controls.getMoveInput();
      const isMoving = !locked && allowInput && (Math.abs(input.x) > 0.01 || Math.abs(input.z) > 0.01);
      if (isMoving) {
        const yaw = cameraRig.getYaw();
        const forwardX = -Math.sin(yaw);
        const forwardZ = -Math.cos(yaw);
        const rightX = Math.cos(yaw);
        const rightZ = -Math.sin(yaw);

        const moveX = rightX * input.x + forwardX * -input.z;
        const moveZ = rightZ * input.x + forwardZ * -input.z;
        const len = Math.hypot(moveX, moveZ);
        const dirX = len > 0 ? moveX / len : 0;
        const dirZ = len > 0 ? moveZ / len : 0;

        movePlayer(player, dirX * MOVE_SPEED * dt, dirZ * MOVE_SPEED * dt, colliders, bounds);
        const targetAngle = Math.atan2(dirX, dirZ);
        faceDirection(player, targetAngle, dt);
      }

      // 3) Update gameplay
      // spawner animasi tetap halus; spawn hanya saat playing (bukan pending gameover)
      const canSpawn = playing && !pendingGameOver;
      const diff = game.getDifficulty();
      if (playing || game.getState() === "menu") {
        spawner.update(dt, player.group.position, { canSpawn, difficulty: diff });
      }
      // interaction update: jalan saat playing atau saat ada throw aktif yang harus diselesaikan
      if (playing || allowGameplayAnim) {
        interaction.update(dt, { isTouchDevice: controls.isTouchDevice, allowInput: allowInput });
      } else {
        // pastikan prompt/action bersih saat menu/pause
        interaction.update(0, { isTouchDevice: controls.isTouchDevice, allowInput: false });
      }
      effects.update(dt);
      const carriedItem = interaction.getCarriedItem();
      const targetBin = playing && carriedItem ? interaction.getNearestBin?.(player.group.position) : null;
      updateBins(bins, dt, targetBin);
      effects.dust?.(isMoving ? player.group.position : null, dt);

      // 4) Update animasi karakter
      const carrying = !!interaction.getCarriedItem();
      const busy = interaction.isBusy ? interaction.isBusy() : false;
      updatePlayerAnimation(player, dt, isMoving, { carrying, busy });

      // 5) Kamera mengikuti pemain
      cameraRig.update(player.group.position, dt);
      updateWorld?.(dt, player.group.position, reducedMotionQuery.matches);

      // 6) Render
      renderer.render(scene, cameraRig.camera);
      perfFrames++;
    } catch (err) {
      // Jangan matikan game loop; log error agar tetap terlihat di console
      console.error("[PilahYukRush] Error di game loop:", err);
    }
  }

  rafId = requestAnimationFrame(animate);

  // --- Cleanup ---
  function destroy() {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", handleResize);
    window.removeEventListener("orientationchange", handleResize);
    window.removeEventListener("keydown", onKeyDown);
    document.removeEventListener("visibilitychange", onVisibility);
    document.removeEventListener("fullscreenchange", onFullscreenChange);
    document.removeEventListener("webkitfullscreenchange", onFullscreenChange);
    window.removeEventListener("blur", onBlur);
    try { screen.orientation?.unlock?.(); } catch {}
    resizeObserver.disconnect();
    hudResizeObserver.disconnect();
    container.style.removeProperty("--game-hud-height");
    pauseBtn?.removeEventListener("click", onPauseBtn);
    controls.destroy();
    interaction.destroy();
    ui.root.removeEventListener("click", onUiGesture, true);
    audio.destroy();
    spawner.dispose();
    effects.dispose();
    disposeItemModelCache();
    ui.destroy();

    // Dispose semua geometry/material di scene
    const geometries = new Set();
    const materials = new Set();
    scene.traverse((obj) => {
      if (obj.geometry) geometries.add(obj.geometry);
      if (obj.material) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => materials.add(m));
        } else {
          materials.add(obj.material);
        }
      }
    });
    geometries.forEach((geometry) => geometry.dispose());
    materials.forEach(disposeMaterial);

    renderer.dispose();
    // Lepaskan konteks WebGL
    renderer.forceContextLoss?.();
  }

  function disposeMaterial(material) {
    // Lepaskan texture jika ada (saat ini tidak ada, tapi aman untuk masa depan)
    for (const key of Object.keys(material)) {
      const value = material[key];
      if (value && typeof value === "object" && "minFilter" in value) {
        value.dispose?.();
      }
    }
    material.dispose?.();
  }

  return destroy;
}
