const HS_KEY = "pilahyuk-rush-highscore";

export function loadHighScore() {
  try {
    const raw = localStorage.getItem(HS_KEY);
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
  } catch {
    return 0;
  }
}

export function saveHighScore(score) {
  try {
    localStorage.setItem(HS_KEY, String(Math.max(0, Math.floor(score))));
  } catch {
    // localStorage tidak tersedia; abaikan
  }
}

export function createSessionStats() {
  return {
    score: 0,
    correct: 0,
    wrong: 0,
    total: 0,
    combo: 0,
    bestCombo: 0,
    mistakes: [], // { nama, kategoriBenar, kategoriDipilih, tips, count }
  };
}

export function recordCorrect(stats, points, combo) {
  stats.correct += 1;
  stats.total += 1;
  stats.score += points;
  stats.combo = combo;
  if (combo > stats.bestCombo) stats.bestCombo = combo;
}

export function recordWrong(stats, { nama, kategoriBenar, kategoriDipilih, tips }) {
  stats.wrong += 1;
  stats.total += 1;
  stats.combo = 0;
  const existing = stats.mistakes.find(
    (m) => m.nama === nama && m.kategoriBenar === kategoriBenar && m.kategoriDipilih === kategoriDipilih
  );
  if (existing) {
    existing.count = (existing.count || 1) + 1;
  } else {
    stats.mistakes.push({ nama, kategoriBenar, kategoriDipilih, tips, count: 1 });
  }
}

export function getAccuracy(stats) {
  if (stats.total <= 0) return 0;
  return Math.round((stats.correct / stats.total) * 100);
}

export function getTitle(accuracy) {
  if (accuracy >= 80) return "Jago banget!";
  if (accuracy >= 50) return "Lumayan!";
  return "Yuk belajar lagi!";
}
