/**
 * HUD DOM + overlay menu/pause/gameover.
 */
export function createGameUI(container) {
  const root = document.createElement("div");
  root.className = "game-ui";
  root.innerHTML = `
    <div class="game-hud-top" aria-live="polite">
      <div class="game-hud-left">
        <div class="game-pill game-score-pill">
          <span class="game-pill-label">Skor</span>
          <span class="game-score-value">0</span>
        </div>
        <div class="game-pill game-combo-pill">
          <span class="game-combo-text">Combo x1</span>
          <span class="game-mult-badge">x1</span>
        </div>
      </div>
      <div class="game-hud-right">
        <div class="game-pill game-timer-pill">
          <span class="game-pill-label">Waktu</span>
          <span class="game-timer-value">1:30</span>
        </div>
        <div class="game-pill game-lives-pill" aria-label="Nyawa">
          <span class="game-heart"></span>
          <span class="game-heart"></span>
          <span class="game-heart"></span>
        </div>
        <button class="game-mute-btn" type="button" data-action="mute" aria-label="Matikan suara" title="Matikan suara"></button>
        <button class="game-pause-btn" type="button" aria-label="Pause">⏸</button>
        <button class="game-fullscreen-btn" type="button" aria-label="Masuk layar penuh" title="Layar penuh" hidden></button>
      </div>
    </div>

    <div class="game-toast-wrap">
      <div class="game-toast" aria-live="polite"></div>
    </div>

    <div class="game-float-layer" aria-hidden="true"></div>

    <div class="game-bottom-ui">
      <div class="game-carried" aria-live="polite"></div>
      <div class="game-prompt"></div>
    </div>
    <button class="game-action-btn" type="button" aria-label="Aksi"></button>

    <!-- Overlay menu -->
    <div class="game-overlay game-overlay-menu show">
      <div class="game-panel game-panel-menu">
        <p class="game-panel-kicker">Mini Game PilahYuk</p>
        <h1 class="game-title">Pilah Yuk <span class="game-title-accent">Rush</span></h1>
        <p class="game-panel-desc">Ambil sampah, buang ke tong yang benar, dan jaga nyawamu!</p>
        <div class="game-menu-highscore">High score: <strong class="game-menu-hs-value">0</strong></div>
        <div class="game-panel-actions">
          <button type="button" class="game-btn game-btn-primary" data-action="start">Mulai Main</button>
          <button type="button" class="game-btn game-btn-secondary game-fullscreen-menu-btn" data-action="fullscreen" hidden>Layar penuh</button>
          <button type="button" class="game-btn game-btn-secondary" data-action="howto">Cara Main</button>
        </div>
        <div class="game-menu-options" aria-label="Pengaturan game">
          <button type="button" class="game-menu-option game-menu-mute" data-action="mute" aria-label="Matikan suara" title="Matikan suara"></button>
          <button type="button" class="game-menu-option game-menu-quality" data-action="quality">Kualitas: Tinggi</button>
        </div>
        <a class="game-link" href="/">← Kembali ke PilahYuk</a>
      </div>
    </div>

    <!-- How to play modal -->
    <div class="game-overlay game-overlay-howto">
      <div class="game-panel game-panel-howto">
        <p class="game-panel-kicker">Cara Main</p>
        <h2 class="game-panel-title">Siap pilah sampah?</h2>
        <div class="game-howto-list">
          <div class="game-howto-item"><span class="game-howto-icon">🕹️</span><div><strong>Gerak</strong><p>Desktop: WASD / panah. Mobile: joystick kiri + geser kanan untuk lihat.</p></div></div>
          <div class="game-howto-item"><span class="game-howto-icon">🤲</span><div><strong>Ambil & buang</strong><p>Dekati sampah lalu tekan <b>E</b> / klik / tombol Aksi. Dekati tong yang benar lalu buang.</p></div></div>
          <div class="game-howto-item"><span class="game-howto-icon">🗑️</span><div><strong>4 warna tong</strong><p><span class="game-chip chip-organik">Organik</span> <span class="game-chip chip-anorganik">Anorganik</span> <span class="game-chip chip-b3">B3</span> <span class="game-chip chip-residu">Residu</span></p></div></div>
          <div class="game-howto-item"><span class="game-howto-icon">❤️</span><div><strong>Nyawa, waktu, combo</strong><p>Kamu punya 3 nyawa dan 90 detik. Salah buang -1 nyawa. Benar berturut-turut naikkan combo & skor!</p></div></div>
        </div>
        <div class="game-panel-actions">
          <button type="button" class="game-btn game-btn-primary" data-action="close-howto">Siap!</button>
        </div>
      </div>
    </div>

    <!-- Countdown -->
    <div class="game-overlay game-overlay-countdown">
      <div class="game-countdown-num">3</div>
    </div>

    <!-- Pause -->
    <div class="game-overlay game-overlay-pause">
      <div class="game-panel game-panel-pause">
        <p class="game-panel-kicker">Jeda</p>
        <h2 class="game-panel-title">Game dijeda</h2>
        <p class="game-panel-desc">Tarik napas dulu, sampahnya nggak ke mana kok.</p>
        <div class="game-panel-actions">
          <button type="button" class="game-btn game-btn-primary" data-action="resume">Lanjut</button>
          <button type="button" class="game-btn game-btn-secondary" data-action="restart">Ulangi</button>
          <button type="button" class="game-btn game-btn-ghost" data-action="quit">Keluar</button>
        </div>
      </div>
    </div>

    <!-- Game over -->
    <div class="game-overlay game-overlay-gameover">
      <div class="game-panel game-panel-result">
        <header class="game-result-header">
          <p class="game-panel-kicker">Hasil</p>
          <h2 class="game-result-title">Yuk belajar lagi!</h2>
        </header>
        <div class="game-result-body">
          <section class="game-result-summary" aria-label="Ringkasan hasil">
            <div class="game-result-score-wrap">
              <div class="game-result-score-label">Skor</div>
              <div class="game-result-score">0</div>
              <div class="game-result-highscore">High score <strong class="game-result-hs-value">0</strong> <span class="game-new-record"></span></div>
            </div>
            <div class="game-result-stats">
              <div class="game-stat"><span class="game-stat-label">Akurasi</span><strong class="game-stat-value game-stat-acc">0%</strong></div>
              <div class="game-stat"><span class="game-stat-label">Combo terbaik</span><strong class="game-stat-value game-stat-combo">0</strong></div>
              <div class="game-stat"><span class="game-stat-label">Benar</span><strong class="game-stat-value game-stat-correct">0</strong></div>
              <div class="game-stat"><span class="game-stat-label">Salah</span><strong class="game-stat-value game-stat-wrong">0</strong></div>
            </div>
          </section>
          <section class="game-result-learning" aria-labelledby="game-mistakes-title">
            <div class="game-mistakes-heading">
              <h3 id="game-mistakes-title" class="game-mistakes-title">Yang masih salah</h3>
              <span class="game-mistakes-count" aria-live="polite">0 kesalahan</span>
            </div>
            <div class="game-mistakes-list-wrap">
              <div class="game-mistakes-list"></div>
              <div class="game-mistakes-fade" aria-hidden="true"></div>
            </div>
          </section>
        </div>
        <div class="game-panel-actions game-result-actions">
          <button type="button" class="game-btn game-btn-primary" data-action="restart">Main Lagi</button>
          <a class="game-btn game-btn-secondary" href="/panduan">Lihat Panduan</a>
          <a class="game-btn game-btn-ghost" href="/cari">Cari sampah</a>
        </div>
      </div>
    </div>
  `;
  container.appendChild(root);

  const q = (s) => root.querySelector(s);
  const toastEl = q(".game-toast");
  const carriedEl = q(".game-carried");
  const promptEl = q(".game-prompt");
  const actionBtn = q(".game-action-btn");
  const floatLayer = q(".game-float-layer");

  const scoreValue = q(".game-score-value");
  const comboText = q(".game-combo-text");
  const multBadge = q(".game-mult-badge");
  const comboPill = q(".game-combo-pill");
  const timerValue = q(".game-timer-value");
  const timerPill = q(".game-timer-pill");
  const livesPill = q(".game-lives-pill");
  const fullscreenBtn = q(".game-fullscreen-btn");
  const fullscreenMenuBtn = q(".game-fullscreen-menu-btn");
  const muteButtons = root.querySelectorAll(".game-mute-btn, .game-menu-mute");
  const qualityButton = q(".game-menu-quality");

  const menuOverlay = q(".game-overlay-menu");
  const howtoOverlay = q(".game-overlay-howto");
  const countdownOverlay = q(".game-overlay-countdown");
  const countdownNum = q(".game-countdown-num");
  const pauseOverlay = q(".game-overlay-pause");
  const gameoverOverlay = q(".game-overlay-gameover");

  let toastTimer = null;
  let actionHandler = null;
  const handlers = {};
  let displayScore = 0;
  let scoreRaf = 0;
  let lastHudScore = 0;

  actionBtn.addEventListener("pointerdown", (e) => { e.preventDefault(); e.stopPropagation(); });
  actionBtn.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); if (actionHandler) actionHandler(); });

  // Delegasi tombol overlay
  root.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-action");
    handlers[action]?.(action);
  });
  fullscreenBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    handlers.fullscreen?.();
  });

  function on(action, fn) { handlers[action] = fn; }

  function showToast({ type = "ok", title = "", text = "" }) {
    toastEl.className = `game-toast show ${type === "ok" ? "is-ok" : "is-bad"}`;
    toastEl.innerHTML = `<div class="game-toast-title">${escapeHtml(title)}</div>${text ? `<div class="game-toast-text">${escapeHtml(text)}</div>` : ""}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.classList.remove("show"); }, 2500);
  }

  function setCarried(name) {
    if (!name) { carriedEl.classList.remove("show"); carriedEl.textContent = ""; return; }
    carriedEl.classList.add("show");
    carriedEl.textContent = `Sedang dibawa: ${name}`;
  }

  function setPrompt(text) {
    if (!text) { promptEl.classList.remove("show"); promptEl.textContent = ""; return; }
    promptEl.classList.add("show");
    promptEl.textContent = text;
  }

  function setAction(label, enabled = Boolean(label)) {
    if (!label) { actionBtn.classList.remove("show"); actionBtn.textContent = ""; actionBtn.disabled = true; return; }
    actionBtn.classList.add("show");
    actionBtn.textContent = label;
    actionBtn.disabled = !enabled;
    actionBtn.setAttribute("aria-label", enabled ? label : `${label}, belum tersedia`);
  }

  function setActionVisible(visible) {
    actionBtn.classList.toggle("mobile-visible", Boolean(visible));
    if (!visible) {
      actionBtn.classList.remove("show");
      actionBtn.disabled = true;
    } else if (!actionBtn.textContent) {
      actionBtn.textContent = "Ambil";
      actionBtn.setAttribute("aria-label", "Ambil, belum tersedia");
      actionBtn.disabled = true;
    }
  }

  function onAction(fn) { actionHandler = fn; }

  function showFloatingText(text, kind = "good") {
    const el = document.createElement("div");
    el.className = `game-float ${kind === "bad" ? "is-bad" : "is-good"}`;
    el.textContent = text;
    floatLayer.appendChild(el);
    // hapus setelah animasi
    setTimeout(() => el.remove(), 1100);
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.ceil(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, "0")}`;
  }

  function animateScore(target) {
    lastHudScore = target;
    const start = displayScore;
    const diff = target - start;
    if (diff === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setScoreInstant(target);
      return;
    }
    const dur = 350;
    const t0 = performance.now();
    cancelAnimationFrame(scoreRaf);
    const step = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      displayScore = Math.round(start + diff * eased);
      scoreValue.textContent = String(displayScore);
      if (t < 1) scoreRaf = requestAnimationFrame(step);
      else { displayScore = target; scoreValue.textContent = String(target); }
    };
    scoreRaf = requestAnimationFrame(step);
  }

  function setScoreInstant(value) {
    cancelAnimationFrame(scoreRaf);
    displayScore = value;
    lastHudScore = value;
    scoreValue.textContent = String(value);
  }

  function updateHud(snap) {
    if (snap.stats.score !== lastHudScore) animateScore(snap.stats.score);
    timerValue.textContent = formatTime(snap.timer);
    timerPill.classList.toggle("danger", snap.timer <= 10 && snap.state === "playing");

    // hearts
    const hearts = livesPill.querySelectorAll(".game-heart");
    hearts.forEach((h, i) => {
      const alive = i < snap.lives;
      if (h.classList.contains("is-lost") !== !alive) {
        if (!alive && !h.classList.contains("is-lost")) h.classList.add("pop");
        h.classList.toggle("is-lost", !alive);
        if (!alive) setTimeout(() => h.classList.remove("pop"), 250);
      }
    });

    // combo
    const mult = snap.multiplier || 1;
    comboText.textContent = `Combo ${snap.combo || 0}`;
    multBadge.textContent = `x${mult}`;
    comboPill.classList.toggle("active", (snap.combo || 0) >= 2);
    multBadge.classList.toggle("show", mult > 1);

    // high score menu
    q(".game-menu-hs-value").textContent = String(snap.highScore || 0);
  }

  function showMenu(snap) {
    menuOverlay.classList.add("show");
    howtoOverlay.classList.remove("show");
    countdownOverlay.classList.remove("show");
    pauseOverlay.classList.remove("show");
    gameoverOverlay.classList.remove("show");
    q(".game-menu-hs-value").textContent = String(snap?.highScore ?? 0);
  }
  function showHowTo() { howtoOverlay.classList.add("show"); }
  function hideHowTo() { howtoOverlay.classList.remove("show"); }
  function showCountdown(n) {
    menuOverlay.classList.remove("show");
    howtoOverlay.classList.remove("show");
    pauseOverlay.classList.remove("show");
    gameoverOverlay.classList.remove("show");
    countdownOverlay.classList.add("show");
    countdownNum.textContent = n;
  }
  function hideCountdown() { countdownOverlay.classList.remove("show"); }
  function showPause() { pauseOverlay.classList.add("show"); }
  function hidePause() { pauseOverlay.classList.remove("show"); }
  function hideMenu() { menuOverlay.classList.remove("show"); }

  function showGameOver(snap) {
    pauseOverlay.classList.remove("show");
    countdownOverlay.classList.remove("show");
    howtoOverlay.classList.remove("show");
    gameoverOverlay.classList.add("show");
    q(".game-result-title").textContent = snap.title || "Yuk belajar lagi!";
    q(".game-result-score").textContent = String(snap.stats.score || 0);
    q(".game-result-hs-value").textContent = String(snap.highScore || 0);
    q(".game-new-record").textContent = snap.isNewHighScore ? "🏆 Rekor baru!" : "";
    q(".game-new-record").classList.toggle("show", !!snap.isNewHighScore);
    q(".game-stat-acc").textContent = `${snap.accuracy || 0}%`;
    q(".game-stat-combo").textContent = String(snap.stats.bestCombo || 0);
    q(".game-stat-correct").textContent = String(snap.stats.correct || 0);
    q(".game-stat-wrong").textContent = String(snap.stats.wrong || 0);

    const list = q(".game-mistakes-list");
    list.innerHTML = "";
    const mistakes = snap.stats.mistakes || [];
    const mistakeTotal = mistakes.reduce((total, mistake) => total + Math.max(1, Number(mistake.count) || 1), 0);
    q(".game-mistakes-count").textContent = `${mistakeTotal} kesalahan`;
    q(".game-result-learning").classList.toggle("has-many", mistakes.length > 5);
    if (mistakes.length === 0) {
      list.innerHTML = `<div class="game-mistake-empty"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4 29 18l15 1-11 9 4 15-13-8-13 8 4-15-11-9 15-1z"/></svg><strong>Sempurna, nggak ada yang salah!</strong></div>`;
    } else {
      for (const m of mistakes) {
        const item = document.createElement("div");
        item.className = "game-mistake-item";
        item.innerHTML = `
          <div class="game-mistake-head">
            <strong>${escapeHtml(m.nama)}${m.count > 1 ? ` <span class="game-mistake-count">x${m.count}</span>` : ""}</strong>
          </div>
          <div class="game-mistake-row">
            <span class="game-chip is-wrong ${chipClass(m.kategoriDipilih)}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8m0-8-8 8"/></svg>Dipilih: ${escapeHtml(labelKat(m.kategoriDipilih))}</span>
            <span class="game-mistake-arrow" aria-hidden="true">→</span>
            <span class="game-chip is-correct ${chipClass(m.kategoriBenar)}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8 3.2 3.2L13 4.5"/></svg>Benar: ${escapeHtml(labelKat(m.kategoriBenar))}</span>
          </div>
          <p class="game-mistake-tip">${escapeHtml(m.tips || "")}</p>
        `;
        list.appendChild(item);
      }
    }
  }

  function hideGameOver() { gameoverOverlay.classList.remove("show"); }

  function setHudVisible(visible) {
    q(".game-hud-top").style.display = visible ? "" : "none";
  }

  function setFullscreenSupported(supported) {
    fullscreenBtn.hidden = !supported;
    fullscreenMenuBtn.hidden = !supported;
  }

  function setFullscreen(active) {
    fullscreenBtn.setAttribute("aria-label", active ? "Keluar layar penuh" : "Masuk layar penuh");
    fullscreenBtn.title = active ? "Keluar layar penuh" : "Layar penuh";
    fullscreenBtn.innerHTML = active
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3v5H3M16 3v5h5M3 16h5v5m13-5h-5v5"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/></svg>';
    fullscreenMenuBtn.textContent = active ? "Keluar layar penuh" : "Layar penuh";
  }

  function setMuted(muted) {
    muteButtons.forEach((button) => {
      button.setAttribute("aria-label", muted ? "Nyalakan suara" : "Matikan suara");
      button.setAttribute("title", muted ? "Nyalakan suara" : "Matikan suara");
      button.setAttribute("aria-pressed", String(muted));
      button.innerHTML = muted
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4m12 1 5 5m0-5-5 5"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4m9-1a5 5 0 0 1 0 8m2-11a9 9 0 0 1 0 14"/></svg>';
    });
  }

  function setQuality(quality, automatic = false) {
    const label = quality === "low" ? "Rendah" : "Tinggi";
    qualityButton.textContent = `Kualitas: ${label}${automatic ? " · Otomatis" : ""}`;
    qualityButton.setAttribute("aria-label", `Kualitas ${label}${automatic ? ", otomatis" : ""}. Klik untuk mengganti`);
  }

  function destroy() {
    clearTimeout(toastTimer);
    cancelAnimationFrame(scoreRaf);
    actionHandler = null;
    root.remove();
  }

  return {
    showToast, setCarried, setPrompt, setAction, setActionVisible, onAction,
    showFloatingText, updateHud, setScoreInstant,
    showMenu, hideMenu, showHowTo, hideHowTo,
    showCountdown, hideCountdown,
    showPause, hidePause,
    showGameOver, hideGameOver,
    setHudVisible,
    setFullscreenSupported,
    setFullscreen,
    setMuted,
    setQuality,
    on,
    destroy,
    root,
  };
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
function labelKat(k) {
  return ({ organik: "Organik", anorganik: "Anorganik", b3: "B3", residu: "Residu" })[k] || k;
}
function chipClass(k) {
  return ({ organik: "chip-organik", anorganik: "chip-anorganik", b3: "chip-b3", residu: "chip-residu" })[k] || "";
}
