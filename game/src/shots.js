// Deterministic screenshot scene stager for ?shot=cover|curtain|raking|ledger

export function stageShotScene(shotName, game, ui) {
  const gs = game.state;

  if (shotName === 'cover') {
    // 01: Hour 1 (Canal Bookbinder's Terrace), 3 found (#1, #3, #5), 7 left, active 2.5x Loupe + MIRROR
    game.resetHour(0, 'campaign');
    game.inspectPoint('right', 0.50, 0.42);
    game.inspectPoint('right', 0.22, 0.78);
    game.inspectPoint('right', 0.36, 0.71);
    gs.timeLeft = 128;
    gs.loupeOn = true;
    gs.hoveredPanel = 'right';
    gs.pointer = { x: 0.77, y: 0.70, inside: true }; // Hovering over Heron Wing alteration!
    gs.banner = '2.5× Brass Loupe & Twin MIRROR inspecting Canal Bookbinder Terrace — 7 alterations remain.';
  } else if (shotName === 'curtain') {
    // 02: Hour 4 (Orient Steam Dining Car), Velvet Curtain closed + ★ Gold Seal hits!
    game.resetHour(3, 'campaign');
    game.inspectPoint('right', 0.30, 0.25); // Normal hit #3
    game.inspectPoint('right', 0.63, 0.60); // Normal hit #9
    gs.curtainClosed = true;
    game.inspectPoint('right', 0.36, 0.65); // ★ Gold Seal hit #8 Silver Cloche
    game.inspectPoint('right', 0.79, 0.65); // ★ Gold Seal hit #10 Printed Menu
    gs.timeLeft = 118;
    gs.loupeOn = true;
    gs.hoveredPanel = 'right';
    gs.pointer = { x: 0.49, y: 0.72, inside: true }; // Hovering over Pocket Watch
    gs.banner = '★ GOLD SEAL! #10 Printed Menu (DINNER → EXPRESS) +800 pts (2× Memory Bonus!)';
  } else if (shotName === 'raking') {
    // 03: Hour 7 (Bazaar of Woven Lanterns), active Raking Beam + Lantern Hint + Crimson wax -5s miss!
    game.resetHour(6, 'campaign');
    game.inspectPoint('right', 0.50, 0.27); // #4 Star Lantern
    game.inspectPoint('right', 0.22, 0.47); // #7 Hooded Falcon
    game.inspectPoint('right', 0.64, 0.67); // #11 Ceramic Tagine
    game.inspectPoint('right', 0.50, 0.85); // #13 Persian Carpet
    game.inspectPoint('right', 0.76, 0.30); // Intentional false mark -> -5s wax miss!
    game.triggerRake();
    gs.rakingTimer = 2.6;
    game.triggerHint();
    gs.hintTimer = 4.5;
    gs.timeLeft = 112;
    gs.hoveredPanel = null;
    gs.pointer.inside = false;
  } else if (shotName === 'ledger') {
    // 04: Hour 12 (Midnight Clocktower Belfry), all 16 solved + Split-Panel Watchkeeper Certificate!
    game.resetHour(11, 'campaign');
    const hour = game.currentHour();
    gs.timeLeft = 86;
    for (let i = 0; i < hour.diffs.length; i++) {
      gs.curtainClosed = (i % 3 === 0); // Mix of ★ Gold Seal hits!
      const d = hour.diffs[i];
      game.inspectPoint('right', d.x, d.y);
    }
    gs.curtainClosed = false;
    gs.hoveredPanel = null;
    gs.pointer.inside = false;
  }

  ui.syncUI(true);
}
