// Procedural Web Audio API synthesizer for CANDLEWATCH (zero external audio files)

export function createAudioSynth() {
  let ctx = null;

  function ensureCtx(muted) {
    if (muted) return null;
    if (!ctx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, dur, type = 'sine', gain = 0.08, delay = 0, muted = false) {
    const ac = ensureCtx(muted);
    if (!ac) return;
    const t0 = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  return {
    playFind(streak, sealed, muted) {
      const base = 440 * Math.pow(1.06, Math.min(streak, 8));
      tone(base, 0.24, 'triangle', 0.09, 0, muted);
      tone(base * 1.5, 0.32, 'sine', 0.06, 0.05, muted);
      if (sealed) tone(base * 2, 0.42, 'sine', 0.07, 0.1, muted);
    },
    playMiss(muted) {
      tone(155, 0.22, 'sawtooth', 0.05, 0, muted);
      tone(124, 0.26, 'triangle', 0.06, 0.06, muted);
    },
    playCurtain(closed, muted) {
      tone(closed ? 240 : 320, 0.18, 'sine', 0.06, 0, muted);
      tone(closed ? 180 : 410, 0.22, 'triangle', 0.05, 0.05, muted);
    },
    playTool(muted) {
      tone(587, 0.14, 'triangle', 0.06, 0, muted);
    },
    playHint(muted) {
      tone(660, 0.22, 'sine', 0.07, 0, muted);
      tone(880, 0.34, 'sine', 0.06, 0.08, muted);
    },
    playVictory(muted) {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((f, idx) => tone(f, 0.45, 'triangle', 0.075, idx * 0.09, muted));
    },
  };
}
