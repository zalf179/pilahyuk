const MUTE_KEY = "pilahyuk-rush-muted";
const VOICE_LIMIT = 8;

function readMuted() {
  try { return localStorage.getItem(MUTE_KEY) === "true"; } catch { return false; }
}

export function createGameAudio() {
  let context = null;
  let master = null;
  let sfxBus = null;
  let musicBus = null;
  let musicFilter = null;
  let noiseBuffer = null;
  let schedulerId = 0;
  let nextMusicTime = 0;
  let musicStep = 0;
  let musicMode = "menu";
  let muted = readMuted();
  let disposed = false;
  const voices = new Set();
  const musicVoices = new Set();
  const melody = [0, 4, 2, 7, 4, 0, 2, 9, 7, 4, 2, 0, 4, 7, 9, 7];
  const pentatonic = [0, 2, 4, 7, 9];
  const bassPattern = [36, 43, 41, 43];

  function safeSet(param, value, time, constant = 0.04) {
    if (!param || !context) return;
    const now = context.currentTime;
    try {
      param.cancelScheduledValues(now);
      param.setTargetAtTime(value, now, constant);
    } catch { /* Browser is shutting the audio context down. */ }
  }

  function ensureContext() {
    if (disposed || context) return context;
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) return null;
    try {
      context = new AudioContextCtor({ latencyHint: "interactive" });
      master = context.createGain();
      sfxBus = context.createGain();
      musicFilter = context.createBiquadFilter();
      musicBus = context.createGain();
      master.gain.value = muted ? 0 : 0.6;
      sfxBus.gain.value = 0.72;
      musicFilter.type = "lowpass";
      musicFilter.frequency.value = 12000;
      musicBus.gain.value = 0;
      sfxBus.connect(master);
      musicBus.connect(musicFilter);
      musicFilter.connect(master);
      master.connect(context.destination);

      noiseBuffer = context.createBuffer(1, Math.ceil(context.sampleRate * 0.24), context.sampleRate);
      const samples = noiseBuffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
      nextMusicTime = context.currentTime + 0.06;
      schedulerId = window.setInterval(scheduleMusic, 25);
      setMusicMode(musicMode);
      if (!document.hidden) void resume();
    } catch {
      context = null;
      master = sfxBus = musicBus = musicFilter = noiseBuffer = null;
    }
    return context;
  }

  function unlock() {
    const ctx = ensureContext();
    if (!ctx || disposed) return Promise.resolve(false);
    return resume();
  }

  function resume() {
    if (!context || disposed || document.hidden || context.state === "running") return Promise.resolve(true);
    try {
      return context.resume().then(() => true).catch(() => false);
    } catch { return Promise.resolve(false); }
  }

  function suspend() {
    if (!context || disposed || context.state !== "running") return;
    try { void context.suspend().catch(() => {}); } catch { /* Ignore browser shutdown races. */ }
  }

  function onVisibilityChange() {
    if (document.hidden) suspend();
    else void resume();
  }
  document.addEventListener("visibilitychange", onVisibilityChange);

  function setMuted(value) {
    muted = Boolean(value);
    try { localStorage.setItem(MUTE_KEY, String(muted)); } catch { /* Storage can be disabled. */ }
    if (context) safeSet(master?.gain, muted ? 0 : 0.6, context.currentTime);
    return muted;
  }

  function getMuted() { return muted; }

  function setMusicMode(mode) {
    musicMode = mode;
    if (!context) return;
    const levels = { menu: 0.035, playing: 0.065, paused: 0.008, gameover: 0, stopped: 0 };
    safeSet(musicBus?.gain, levels[mode] ?? 0, context.currentTime, mode === "gameover" ? 0.18 : 0.12);
    safeSet(musicFilter?.frequency, mode === "paused" ? 720 : 12000, context.currentTime, 0.12);
  }

  function addVoice(node, stopAt) {
    voices.add(node);
    node.onended = () => {
      voices.delete(node);
      try { node.disconnect(); } catch { /* Already disconnected. */ }
    };
    try { node.start(); node.stop(stopAt); } catch {
      voices.delete(node);
      try { node.disconnect(); } catch { /* Ignore partial start. */ }
    }
  }

  function tone(frequency, start, duration, options = {}) {
    if (!context || !sfxBus || voices.size >= VOICE_LIMIT) return;
    const {
      volume = 0.08, wave = "sine", endFrequency = frequency,
      attack = 0.012, release = 0.055, detune = (Math.random() - 0.5) * 18,
    } = options;
    const osc = context.createOscillator();
    const envelope = context.createGain();
    const end = start + duration;
    const stopAt = end + release + 0.015;
    osc.type = wave;
    osc.detune.value = detune;
    osc.frequency.setValueAtTime(frequency, start);
    osc.frequency.linearRampToValueAtTime(endFrequency, end);
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(volume, start + Math.min(attack, duration * 0.4));
    envelope.gain.setValueAtTime(volume, Math.max(start + attack, end - release));
    envelope.gain.linearRampToValueAtTime(0, stopAt);
    osc.connect(envelope);
    envelope.connect(sfxBus);
    addVoice(osc, stopAt);
    osc.onended = () => {
      voices.delete(osc);
      try { osc.disconnect(); envelope.disconnect(); } catch { /* Ignore partial cleanup. */ }
    };
  }

  function noiseWhoosh() {
    if (!context || !sfxBus || !noiseBuffer || voices.size >= VOICE_LIMIT) return;
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const envelope = context.createGain();
    const start = context.currentTime;
    const stopAt = start + 0.23;
    source.buffer = noiseBuffer;
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1500 + Math.random() * 300, start);
    filter.frequency.exponentialRampToValueAtTime(180, stopAt);
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(0.075, start + 0.018);
    envelope.gain.exponentialRampToValueAtTime(0.001, stopAt);
    source.connect(filter);
    filter.connect(envelope);
    envelope.connect(sfxBus);
    addVoice(source, stopAt);
    source.onended = () => {
      voices.delete(source);
      try { source.disconnect(); filter.disconnect(); envelope.disconnect(); } catch { /* Ignore partial cleanup. */ }
    };
  }

  function note(freq, time, length, volume = 0.012, bus = musicFilter) {
    if (!context || !bus) return;
    const osc = context.createOscillator();
    const gain = context.createGain();
    const end = time + length;
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, time);
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(volume, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    osc.connect(gain);
    gain.connect(bus);
    musicVoices.add(osc);
    osc.onended = () => {
      musicVoices.delete(osc);
      try { osc.disconnect(); gain.disconnect(); } catch { /* Ignore ended nodes. */ }
    };
    try { osc.start(time); osc.stop(end + 0.01); } catch { /* Ignore suspension races. */ }
  }

  function midiToHz(midi) { return 440 * 2 ** ((midi - 69) / 12); }

  function scheduleMusic() {
    if (!context || disposed || context.state !== "running" || (musicMode !== "menu" && musicMode !== "playing" && musicMode !== "paused")) return;
    const horizon = context.currentTime + 0.14;
    const stepLength = 60 / 96 / 2;
    while (nextMusicTime < horizon) {
      const index = musicStep % melody.length;
      if (melody[index] !== 0) {
        const degree = pentatonic[(melody[index] - 1) % pentatonic.length];
        note(midiToHz(60 + degree), nextMusicTime, 0.19, 0.009);
      }
      if (musicStep % 4 === 0) {
        const bass = bassPattern[Math.floor(musicStep / 4) % bassPattern.length];
        note(midiToHz(bass), nextMusicTime, 0.34, 0.014);
      }
      musicStep++;
      nextMusicTime += stepLength;
    }
  }

  function sequence(notes, options = {}) {
    if (!context) return;
    const start = context.currentTime + 0.015;
    notes.forEach((item) => tone(item[0], start + item[1], item[2] ?? 0.12, {
      volume: options.volume ?? 0.075,
      wave: options.wave ?? "sine",
      endFrequency: item[3] ?? item[0],
      attack: 0.012,
      release: 0.045,
      detune: (Math.random() - 0.5) * 14,
    }));
  }

  function play(name, data = {}) {
    if (!context || disposed || muted || context.state !== "running") return;
    const t = context.currentTime + 0.004;
    const pitch = 1 + (Math.random() - 0.5) * 0.035;
    switch (name) {
      case "ui": tone(620 * pitch, t, 0.045, { volume: 0.035, endFrequency: 560 * pitch, release: 0.035 }); break;
      case "pickup": tone(340 * pitch, t, 0.13, { volume: 0.07, endFrequency: 680 * pitch, release: 0.045 }); break;
      case "throw": noiseWhoosh(); break;
      case "correct": {
        const shift = Math.min(3, Math.max(1, data.multiplier ?? 1)) - 1;
        const factor = 2 ** (shift * 1.8 / 12);
        sequence([[523.25 * factor, 0, 0.11], [659.25 * factor, 0.105, 0.16]], { volume: 0.072 });
        break;
      }
      case "wrong": sequence([[230 * pitch, 0, 0.13, 190 * pitch], [190 * pitch, 0.11, 0.16, 150 * pitch]], { volume: 0.055, wave: "triangle" }); break;
      case "life": tone(118 * pitch, t, 0.19, { volume: 0.09, endFrequency: 62 * pitch, wave: "sine", release: 0.075 }); break;
      case "bonus": sequence([[880 * pitch, 0, 0.10], [1175 * pitch, 0.09, 0.16]], { volume: 0.06 }); break;
      case "countdown": tone((data === 3 ? 440 : data === 2 ? 466 : 494) * pitch, t, 0.095, { volume: 0.055, release: 0.04 }); break;
      case "countdown-start": tone(740 * pitch, t, 0.22, { volume: 0.075, endFrequency: 880 * pitch, release: 0.07 }); break;
      case "tick": tone(880 * pitch, t, 0.035, { volume: 0.028, release: 0.025 }); break;
      case "gameover": {
        const good = (data.accuracy ?? 0) >= 75;
        const notes = good
          ? [[523.25, 0, 0.15], [659.25, 0.14, 0.15], [783.99, 0.28, 0.22]]
          : [[523.25, 0, 0.15], [440, 0.14, 0.15], [349.23, 0.28, 0.22]];
        sequence(notes, { volume: 0.065 });
        if (data.record) sequence([[783.99, 0.02, 0.12], [987.77, 0.13, 0.12], [1174.66, 0.24, 0.24]], { volume: 0.052 });
        break;
      }
      default: break;
    }
  }

  function destroy() {
    if (disposed) return;
    disposed = true;
    document.removeEventListener("visibilitychange", onVisibilityChange);
    if (schedulerId) window.clearInterval(schedulerId);
    schedulerId = 0;
    for (const voice of voices) {
      try { voice.stop(); } catch { /* Voice may already have ended. */ }
      try { voice.disconnect(); } catch { /* Ignore teardown races. */ }
    }
    voices.clear();
    for (const voice of musicVoices) {
      try { voice.stop(); } catch { /* Voice may already have ended. */ }
      try { voice.disconnect(); } catch { /* Ignore teardown races. */ }
    }
    musicVoices.clear();
    if (context) {
      try { master?.disconnect(); sfxBus?.disconnect(); musicBus?.disconnect(); musicFilter?.disconnect(); } catch { /* Ignore teardown races. */ }
      try { void context.close().catch(() => {}); } catch { /* Ignore browser shutdown races. */ }
    }
    context = master = sfxBus = musicBus = musicFilter = noiseBuffer = null;
  }

  return { unlock, resume, suspend, play, setMuted, getMuted, setMusicMode, destroy };
}
