// Game rules, 4 play modes, Memory Seal [E], Raking Light [V], Hints [H], Scoring & Persistence
import { HOURS_CATALOG } from './hours-catalog.js';

export const MODES = {
  campaign: { id: 'campaign', label: 'CAMPAIGN', hints: 3, rakes: 2 },
  daily: { id: 'daily', label: 'DAILY WATCH', hints: 3, rakes: 2 },
  blitz: { id: 'blitz', label: 'BLITZ 90S', fixedTime: 90, hints: 2, rakes: 2 },
  zen: { id: 'zen', label: 'ZEN GALLERY', untimed: true, hints: 99, rakes: 99 },
};
const STORAGE_KEY = 'candlewatch_progress_v1';

export function dailyHourIndex(seedHint = null) {
  if (Number.isInteger(seedHint) && seedHint > 0) return seedHint % HOURS_CATALOG.length;
  const d = new Date();
  return (d.getUTCFullYear() * 400 + (d.getUTCMonth() + 1) * 32 + d.getUTCDate()) % HOURS_CATALOG.length;
}

export function loadProgress() {
  try { return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null') || { stars: {}, bestScores: {} }; }
  catch { return { stars: {}, bestScores: {} }; }
}

export function saveHourResult(hourId, stars, score) {
  try {
    const p = loadProgress();
    p.stars[hourId] = Math.max(p.stars[hourId] || 0, stars);
    p.bestScores[hourId] = Math.max(p.bestScores[hourId] || 0, score);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch { /* private storage */ }
}

export function createGameState(initialHour = 0, initialMode = 'campaign') {
  const state = {
    hourIndex: 0, mode: 'campaign', found: [], seals: [], foundOrder: [], misses: [],
    missCount: 0, score: 0, streak: 0, maxStreak: 0, timeLeft: 150, maxTime: 150,
    curtainClosed: false, loupeOn: true, rakingCharges: 2, rakingTimer: 0,
    hintCharges: 3, hintTarget: -1, hintTimer: 0, paused: false, completed: false,
    failed: false, muted: false, hoveredPanel: null, pointer: { x: 0.5, y: 0.5, inside: false },
    elapsed: 0, banner: '', starsEarned: 0,
  };
  const currentHour = () => HOURS_CATALOG[state.hourIndex];
  const foundCount = () => state.found.filter(Boolean).length;
  const sealsCount = () => state.seals.filter(Boolean).length;
  const totalClicks = () => foundCount() + state.missCount;

  function resetHour(hourIdx = state.hourIndex, modeId = state.mode) {
    state.hourIndex = Math.max(0, Math.min(HOURS_CATALOG.length - 1, hourIdx));
    state.mode = MODES[modeId] ? modeId : 'campaign';
    const hour = currentHour(), m = MODES[state.mode], n = hour.diffs.length;
    state.found = new Array(n).fill(false); state.seals = new Array(n).fill(false);
    state.foundOrder = []; state.misses = []; state.missCount = 0;
    state.score = 0; state.streak = 0; state.maxStreak = 0;
    state.maxTime = m.untimed ? 999 : (m.fixedTime ?? hour.timeBudget);
    state.timeLeft = state.maxTime; state.curtainClosed = false;
    state.rakingCharges = m.rakes; state.rakingTimer = 0;
    state.hintCharges = m.hints; state.hintTarget = -1; state.hintTimer = 0;
    state.paused = false; state.completed = false; state.failed = false; state.starsEarned = 0;
    state.banner = `Inspect both plates for ${n} differences. Drop Velvet Curtain [E] for 2× Gold Seal bonus.`;
  }

  function warmthStage() {
    if (MODES[state.mode].untimed) return { label: 'AMBER', warmTint: 0.08, coolTint: 0 };
    const ratio = state.maxTime > 0 ? state.timeLeft / state.maxTime : 1;
    if (ratio > 0.62) return { label: 'DUSK', warmTint: 0.03, coolTint: 0.03 };
    if (ratio > 0.28) return { label: 'AMBER', warmTint: 0.09, coolTint: 0 };
    return { label: 'MIDNIGHT', warmTint: 0.02, coolTint: 0.11 };
  }

  function computeStars() {
    if (state.failed) return 0;
    const acc = totalClicks() > 0 ? foundCount() / totalClicks() : 1;
    const ratio = MODES[state.mode].untimed ? 1 : (state.timeLeft / state.maxTime);
    if (acc >= 0.80 && (ratio >= 0.22 || sealsCount() >= 2)) return 3;
    return acc >= 0.60 ? 2 : 1;
  }

  function tick(dt) {
    state.elapsed += dt;
    if (state.rakingTimer > 0) state.rakingTimer = Math.max(0, state.rakingTimer - dt);
    if (state.hintTimer > 0) {
      state.hintTimer = Math.max(0, state.hintTimer - dt);
      if (state.hintTimer === 0) state.hintTarget = -1;
    }
    for (let i = state.misses.length - 1; i >= 0; i--) {
      state.misses[i].age += dt;
      if (state.misses[i].age > 3.2) state.misses.splice(i, 1);
    }
    if (!state.paused && !state.completed && !state.failed && !MODES[state.mode].untimed) {
      state.timeLeft = Math.max(0, state.timeLeft - dt);
      if (state.timeLeft <= 0) { state.failed = true; state.banner = 'Candle extinguished! Press [R] to replay.'; }
    }
  }

  function inspectPoint(panel, nx, ny) {
    if (state.paused || state.completed || state.failed) return { kind: 'blocked' };
    if (panel === 'left' && state.curtainClosed) {
      state.curtainClosed = false;
      state.banner = 'Velvet Curtain lifted. Drop [E] anytime for 2× Memory Seal bonus.';
      return { kind: 'curtain_lifted' };
    }
    const hour = currentHour();
    let bestIdx = -1, bestDist = Infinity;
    for (let i = 0; i < hour.diffs.length; i++) {
      if (state.found[i]) continue;
      const d = hour.diffs[i], dist = Math.hypot(nx - d.x, ny - d.y);
      if (dist <= d.r && dist < bestDist) { bestDist = dist; bestIdx = i; }
    }
    if (bestIdx >= 0) {
      state.found[bestIdx] = true;
      const sealed = state.curtainClosed && panel === 'right';
      state.seals[bestIdx] = sealed;
      state.foundOrder.push(bestIdx);
      state.streak += 1;
      state.maxStreak = Math.max(state.maxStreak, state.streak);
      const mult = Math.min(6, state.streak), pts = 100 * mult * (sealed ? 2 : 1);
      state.score += pts;
      if (state.hintTarget === bestIdx) { state.hintTarget = -1; state.hintTimer = 0; }
      const diff = hour.diffs[bestIdx];
      state.banner = sealed
        ? `★ GOLD SEAL! #${diff.id} ${diff.label} (${diff.note}) +${pts} pts (2× Bonus!)`
        : `Authenticated #${diff.id} ${diff.label} (${diff.note}) · +${pts} pts (×${mult})`;
      if (foundCount() === hour.diffs.length) {
        state.score += MODES[state.mode].untimed ? 250 : Math.round(state.timeLeft * 8);
        state.completed = true; state.curtainClosed = false; state.starsEarned = computeStars();
        saveHourResult(hour.id, state.starsEarned, state.score);
        state.banner = `Hour ${hour.id + 1} Authenticated! ${state.starsEarned}★ Watchkeeper · ${state.score.toLocaleString()} pts`;
        return { kind: 'completed', index: bestIdx, sealed, pts, streak: state.streak };
      }
      return { kind: 'hit', index: bestIdx, sealed, pts, streak: state.streak };
    }
    state.missCount += 1; state.streak = 0;
    state.misses.push({ x: nx, y: ny, panel, age: 0 });
    if (!MODES[state.mode].untimed) {
      state.timeLeft = Math.max(0, state.timeLeft - 5);
      if (state.timeLeft <= 0) state.failed = true;
    }
    state.banner = MODES[state.mode].untimed ? 'No alteration there — try the 2.5× Loupe [M].' : 'False mark! -5s wax burned & streak reset.';
    return { kind: 'miss' };
  }

  function triggerRake() {
    if (state.paused || state.completed || state.failed) return false;
    if (state.rakingCharges <= 0) { state.banner = 'No Raking-Light charges left in this Hour.'; return false; }
    if (!MODES[state.mode].untimed) state.rakingCharges -= 1;
    state.rakingTimer = 4.5;
    state.banner = 'Raking-Light Beam active — oblique glare highlights surface alterations!';
    return true;
  }

  function triggerHint() {
    if (state.paused || state.completed || state.failed) return -1;
    if (state.hintCharges <= 0) { state.banner = 'No Lantern Hint charges left in this Hour.'; return -1; }
    const hour = currentHour(), pick = hour.diffs.findIndex((_, i) => !state.found[i]);
    if (pick < 0) return -1;
    if (!MODES[state.mode].untimed) state.hintCharges -= 1;
    state.hintTarget = pick; state.hintTimer = 6.0;
    state.banner = `Lantern Clue (#${hour.diffs[pick].id}): ${hour.diffs[pick].hint}`;
    return pick;
  }

  resetHour(initialHour, initialMode);
  return { state, currentHour, resetHour, warmthStage, foundCount, sealsCount, totalClicks, tick, inspectPoint, triggerRake, triggerHint };
}
