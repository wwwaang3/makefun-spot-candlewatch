// Entry bootstrap for CANDLEWATCH — initializes dual renderer, game loop, shot staging & diagnostics.
import { HOURS_CATALOG, verifyAllHours } from './hours-catalog.js';
import { createGameState, dailyHourIndex } from './game-state.js';
import { createAudioSynth } from './audio-synth.js';
import { createDualRenderer } from './renderer.js';
import { createUIController } from './ui-controller.js';
import { stageShotScene } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const hourParam = Number.parseInt(params.get('hour') ?? '', 10);
const modeParam = params.get('mode') ?? 'campaign';
const seedParam = Number.parseInt(params.get('seed') ?? '1', 10);

const startHour = Number.isInteger(hourParam) && hourParam >= 0 && hourParam < HOURS_CATALOG.length
  ? hourParam
  : (modeParam === 'daily' ? dailyHourIndex(seedParam) : 0);

const canvasL = document.getElementById('canvasLeft');
const canvasR = document.getElementById('canvasRight');

const game = createGameState(startHour, modeParam);
const audio = createAudioSynth();
const renderer = createDualRenderer(canvasL, canvasR);
const ui = createUIController(game, renderer, audio);

ui.bindEvents();

// Expose clean diagnostics & verification hooks for headless testing
window.__candlewatch = {
  verifyAllHours,
  getState: () => ({
    hourIndex: game.state.hourIndex,
    hourTitle: game.currentHour().title,
    mode: game.state.mode,
    foundCount: game.foundCount(),
    totalDiffs: game.currentHour().diffs.length,
    sealsCount: game.sealsCount(),
    score: game.state.score,
    streak: game.state.streak,
    timeLeft: game.state.timeLeft,
    curtainClosed: game.state.curtainClosed,
    loupeOn: game.state.loupeOn,
    completed: game.state.completed,
    rakingCharges: game.state.rakingCharges,
    hintCharges: game.state.hintCharges,
  }),
  measurePixels: (idx) => renderer.measureAllDiffPixels(HOURS_CATALOG[idx ?? game.state.hourIndex]),
  selectHour: (idx, m) => { game.resetHour(idx, m ?? game.state.mode); ui.syncUI(true); renderer.render(game); },
  spotDiff: (diffIdx, panel = 'right') => {
    const d = game.currentHour().diffs[diffIdx];
    const res = game.inspectPoint(panel, d.x, d.y);
    ui.syncUI(true);
    renderer.render(game);
    return res;
  },
  missAt: (nx = 0.5, ny = 0.96, panel = 'right') => {
    const res = game.inspectPoint(panel, nx, ny);
    ui.syncUI(true);
    renderer.render(game);
    return res;
  },
  toggleCurtain: () => ui.toggleCurtain(),
  toggleLoupe: () => ui.toggleLoupe(),
  triggerRake: () => ui.triggerRake(),
  triggerHint: () => ui.triggerHint(),
};

if (shot) {
  stageShotScene(shot, game, ui);
  let frames = 0;
  function paintShot() {
    renderer.render(game);
    frames += 1;
    if (frames < 2) requestAnimationFrame(paintShot);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paintShot);
} else {
  ui.syncUI(true);
  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    game.tick(dt);
    ui.syncUI(false);
    renderer.render(game);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}
