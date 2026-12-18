import { createSessionStats, recordCorrect, recordWrong, getAccuracy, getTitle, loadHighScore, saveHighScore } from "./stats.js";

export const GAME_DURATION = 90;
export const MAX_LIVES = 3;

export function getMultiplier(combo) {
  if (combo >= 10) return 4;
  if (combo >= 6) return 3;
  if (combo >= 3) return 2;
  return 1;
}

/**
 * State machine + aturan game.
 */
export function createGameManager({ onStateChange, onHudChange, onGameOver }) {
  let state = "menu"; // menu | countdown | playing | paused | gameover
  let prevState = "menu";
  let stats = createSessionStats();
  let lives = MAX_LIVES;
  let timer = GAME_DURATION;
  let elapsed = 0; // waktu bermain (untuk kesulitan)
  let highScore = loadHighScore();
  let countdown = 0;
  let pendingGameOver = false;
  let gameOverDelay = 0;
  let pauseReason = null; // 'manual' | 'auto'

  function emitState() { onStateChange?.(snapshot()); }
  function emitHud() { onHudChange?.(snapshot()); }

  function snapshot() {
    return {
      state,
      prevState,
      stats: { ...stats, mistakes: stats.mistakes.map((m) => ({ ...m })) },
      lives,
      timer,
      elapsed,
      highScore,
      countdown,
      multiplier: getMultiplier(stats.combo),
      combo: stats.combo,
      accuracy: getAccuracy(stats),
      title: getTitle(getAccuracy(stats)),
      isNewHighScore: stats.score > 0 && stats.score >= highScore && stats.score === Math.max(stats.score, highScore),
    };
  }

  function setState(next) {
    prevState = state;
    state = next;
    emitState();
    emitHud();
  }

  function canPlay() { return state === "playing"; }
  function isMenu() { return state === "menu"; }
  function isPaused() { return state === "paused"; }
  function isGameOver() { return state === "gameover"; }
  function isCountdown() { return state === "countdown"; }

  function startCountdown() {
    resetRun();
    countdown = 3.2; // 3..2..1..Mulai
    pendingGameOver = false;
    gameOverDelay = 0;
    pauseReason = null;
    setState("countdown");
  }

  function resetRun() {
    stats = createSessionStats();
    lives = MAX_LIVES;
    timer = GAME_DURATION;
    elapsed = 0;
    countdown = 0;
    pendingGameOver = false;
    gameOverDelay = 0;
  }

  function toMenu() {
    resetRun();
    pauseReason = null;
    setState("menu");
  }

  function pause(reason = "manual") {
    if (state !== "playing") return;
    pauseReason = reason;
    setState("paused");
  }

  function resume() {
    if (state !== "paused") return;
    pauseReason = null;
    setState("playing");
  }

  function togglePause() {
    if (state === "playing") pause("manual");
    else if (state === "paused") resume();
  }

  function finishGame() {
    if (state === "gameover") return;
    // simpan high score
    const wasNew = stats.score > highScore;
    if (stats.score > highScore) {
      highScore = stats.score;
      saveHighScore(highScore);
    }
    pendingGameOver = false;
    gameOverDelay = 0;
    setState("gameover");
    onGameOver?.({ ...snapshot(), isNewHighScore: wasNew });
  }

  function triggerGameOver({ defer = false } = {}) {
    if (state === "gameover" || state === "menu") return;
    if (defer) {
      pendingGameOver = true;
      gameOverDelay = 1.0; // max 1 detik menunggu animasi lempar
    } else {
      finishGame();
    }
  }

  function update(dt) {
    if (state === "countdown") {
      countdown -= dt;
      if (countdown <= 0) {
        countdown = 0;
        setState("playing");
      } else {
        emitHud(); // update angka countdown
      }
      return;
    }

    if (state !== "playing") return;

    // kalau game over tertunda (menunggu animasi lempar selesai)
    if (pendingGameOver) {
      gameOverDelay -= dt;
      if (gameOverDelay <= 0) {
        finishGame();
        return;
      }
      // tetap update hud agar timer tampil 0
      emitHud();
      return;
    }

    elapsed += dt;
    timer -= dt;
    if (timer <= 0) {
      timer = 0;
      emitHud();
      // tunda sebentar; main akan menyelesaikan lebih cepat jika tidak ada throw aktif
      triggerGameOver({ defer: true });
      return;
    }

    emitHud();
  }

  function onCorrectThrow({ nama, kategori }) {
    if (state !== "playing" || pendingGameOver) return null;
    const combo = stats.combo + 1;
    const multiplier = getMultiplier(combo);
    const points = 100 * multiplier;
    recordCorrect(stats, points, combo);

    let bonusTime = 0;
    if (combo > 0 && combo % 5 === 0) {
      const before = timer;
      timer = Math.min(GAME_DURATION, timer + 3);
      bonusTime = +(timer - before).toFixed(2);
    }

    emitHud();
    return { points, combo, multiplier, bonusTime, lives, timer, score: stats.score };
  }

  function onWrongThrow({ nama, kategoriBenar, kategoriDipilih, tips }) {
    if (state !== "playing" || pendingGameOver) return null;
    recordWrong(stats, { nama, kategoriBenar, kategoriDipilih, tips });
    lives -= 1;
    if (lives < 0) lives = 0;
    emitHud();

    const result = { lives, combo: 0, score: stats.score, gameOver: lives <= 0 };
    if (lives <= 0) {
      // game over bisa ditunda kalau animasi lempar masih jalan
      triggerGameOver({ defer: true });
    }
    return result;
  }

  function notifyThrowAnimationDone() {
    if (pendingGameOver) {
      finishGame();
    }
  }

  function getDifficulty() {
    // 0..1 berdasarkan elapsed (maks 90 detik)
    const t = Math.max(0, Math.min(1, elapsed / GAME_DURATION));
    return {
      t,
      maxActive: Math.round(4 + (7 - 4) * t), // 4 -> 7
      spawnInterval: 3 - (3 - 1.5) * t, // 3s -> 1.5s
      trapWeight: 0.25 + (0.55 - 0.25) * t, // 25% -> 55% (aproksimasi di spawner)
    };
  }

  function isInputAllowed() {
    return state === "playing" && !pendingGameOver;
  }

  function shouldSpawn() {
    return state === "playing" && !pendingGameOver;
  }

  function isPendingGameOver() { return pendingGameOver; }

  function getState() { return state; }

  return {
    snapshot,
    getState,
    canPlay,
    isMenu,
    isPaused,
    isGameOver,
    isCountdown,
    isInputAllowed,
    shouldSpawn,
    isPendingGameOver,
    startCountdown,
    toMenu,
    pause,
    resume,
    togglePause,
    update,
    onCorrectThrow,
    onWrongThrow,
    notifyThrowAnimationDone,
    triggerGameOver,
    getDifficulty,
    getHighScore: () => highScore,
    getTimer: () => timer,
  };
}
