// Deterministic screenshot scene stager for ?shot=cover|curtain|raking|ledger

export function stageShotScene(shotName, game, ui) {
  const gs = game.state;
  if (shotName === 'cover') {
    game.resetHour(0, 'campaign');
    game.inspectPoint('right', 0.50, 0.42); game.inspectPoint('right', 0.22, 0.78); game.inspectPoint('right', 0.36, 0.71);
    Object.assign(gs, { timeLeft: 128, loupeOn: true, hoveredPanel: 'right', pointer: { x: 0.77, y: 0.70, inside: true } });
    gs.banner = '2.5× Brass Loupe & Twin MIRROR inspecting Canal Bookbinder Terrace — 7 alterations remain.';
  } else if (shotName === 'curtain') {
    game.resetHour(3, 'campaign');
    game.inspectPoint('right', 0.30, 0.25); game.inspectPoint('right', 0.63, 0.60);
    gs.curtainClosed = true;
    game.inspectPoint('right', 0.36, 0.65); game.inspectPoint('right', 0.79, 0.65);
    Object.assign(gs, { timeLeft: 118, loupeOn: true, hoveredPanel: 'right', pointer: { x: 0.49, y: 0.72, inside: true } });
    gs.banner = '★ GOLD SEAL! #10 Printed Menu (DINNER → EXPRESS) +800 pts (2× Memory Bonus!)';
  } else if (shotName === 'raking') {
    game.resetHour(6, 'campaign');
    game.inspectPoint('right', 0.50, 0.27); game.inspectPoint('right', 0.22, 0.47);
    game.inspectPoint('right', 0.64, 0.67); game.inspectPoint('right', 0.50, 0.85);
    game.inspectPoint('right', 0.76, 0.30);
    game.triggerRake(); gs.rakingTimer = 2.6; game.triggerHint(); gs.hintTimer = 4.5;
    Object.assign(gs, { timeLeft: 112, hoveredPanel: null, pointer: { x: 0.5, y: 0.5, inside: false } });
  } else if (shotName === 'ledger') {
    game.resetHour(11, 'campaign');
    const hour = game.currentHour(); gs.timeLeft = 86;
    for (let i = 0; i < hour.diffs.length; i++) { gs.curtainClosed = (i % 3 === 0); game.inspectPoint('right', hour.diffs[i].x, hour.diffs[i].y); }
    Object.assign(gs, { curtainClosed: false, hoveredPanel: null, pointer: { x: 0.5, y: 0.5, inside: false } });
  }
  ui.syncUI(true);
}
