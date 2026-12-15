// Act I — Twilight Harbor (3 Full-Bleed Oil Paintings, 10 Diffs each = 30 Semantic Alterations)
import {
  CANVAS_W, CANVAS_H, X, Y, circ, ell, poly, box, line, txt,
  fillRectGrad, glowHalo, lightShaft, smoothBlob, softShadow,
  paintCloudBank, paintMoon, paintWoodBeam, paintStoneMasonry,
  paintWater, paintFoliage, paintLantern, paintBrassGear,
  paintBook, paintCandle, paintHeron, finishOilPlate,
} from './paint-kit.js';

function drawVenetianCanal(ctx, alt) {
  fillRectGrad(ctx, 0, 0, CANVAS_W, Y(0.58), [[0, '#18213d'], [0.35, '#2b3158'], [0.7, '#68455c'], [1, '#cf8856']]);
  for (let i = 0; i < 18; i++) circ(ctx, ((i * 113 + 37) % 690 + 35) / CANVAS_W, ((i * 59 + 19) % 140 + 18) / CANVAS_H, i % 3 ? 1.1 : 1.8, 'rgba(255,244,210,0.72)');
  paintCloudBank(ctx, X(0.26), Y(0.18), 160, 44, 'rgba(182,126,130,0.55)', 'rgba(54,48,84,0.45)');
  paintCloudBank(ctx, X(0.72), Y(0.14), 180, 46, 'rgba(196,136,124,0.52)', 'rgba(54,48,84,0.42)');
  paintMoon(ctx, X(0.42), Y(0.14), 19, 'rgba(252,232,182,0.55)', alt(10) ? 'full' : 'crescent');
  poly(ctx, [[.32,.56],[.32,.34],[.37,.30],[.42,.34],[.42,.42],[.58,.42],[.58,.28],[.61,.19],[.64,.28],[.64,.56]], '#2b2439');
  paintWater(ctx, 0, Y(0.54), CANVAS_W, Y(0.46), '#29485e', '#1c3246', '#f2be72', 18);
  glowHalo(ctx, X(0.46), Y(0.68), 115, 'rgba(246,184,96,0.22)', 'rgba(70,120,136,0.1)', 0.9);
  paintStoneMasonry(ctx, 0, Y(0.12), X(0.31), Y(0.62), 9, 4, '#5a4339', '#49352d');
  paintStoneMasonry(ctx, X(0.70), Y(0.08), X(0.30), Y(0.66), 10, 4, '#664a3b', '#523b2f');
  fillRectGrad(ctx, 0, Y(0.06), X(0.33), Y(0.08), [[0, '#5a2b22'], [1, '#3d1c16']]);
  fillRectGrad(ctx, X(0.68), Y(0.02), X(0.32), Y(0.08), [[0, '#5e2c22'], [1, '#3e1c16']]);

  box(ctx, .08, .17, .09, .14, '#251a16', null, 1, 20);
  glowHalo(ctx, X(0.125), Y(0.24), 48, 'rgba(255,204,118,0.45)', 'rgba(218,128,54,0.12)');
  fillRectGrad(ctx, X(0.09), Y(0.18), X(0.07), Y(0.12), [[0, '#f5c76b'], [1, '#b8682d']]);
  if (alt(6)) {
    paintWoodBeam(ctx, X(0.085), Y(0.18), X(0.04), Y(0.12), '#284534', '#396149', '#4c7b5e', true);
    paintWoodBeam(ctx, X(0.128), Y(0.18), X(0.04), Y(0.12), '#284534', '#396149', '#4c7b5e', true);
  } else {
    paintWoodBeam(ctx, X(0.05), Y(0.18), X(0.03), Y(0.12), '#284534', '#396149', '#4c7b5e', true);
    paintWoodBeam(ctx, X(0.175), Y(0.18), X(0.03), Y(0.12), '#284534', '#396149', '#4c7b5e', true);
  }

  box(ctx, .79, .19, .10, .15, '#31231c', null, 1, 24);
  if (!alt(7)) {
    glowHalo(ctx, X(0.84), Y(0.26), 54, 'rgba(255,212,126,0.5)', 'rgba(232,140,56,0.14)');
    fillRectGrad(ctx, X(0.80), Y(0.20), X(0.08), Y(0.13), [[0, '#ffe399'], [1, '#c87734']]);
  } else fillRectGrad(ctx, X(0.80), Y(0.20), X(0.08), Y(0.13), [[0, '#2a3c58'], [1, '#1a2538']]);
  box(ctx, .80, .20, .08, .13, null, '#3c2a21', 2); line(ctx, .84, .20, .84, .33, '#3c2a21', 2);

  const bg = ctx.createLinearGradient(0, Y(0.45), 0, Y(0.68));
  bg.addColorStop(0, '#a68c72'); bg.addColorStop(0.5, '#7e6754'); bg.addColorStop(1, '#4f3f34');
  ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(X(0.24), Y(0.62)); ctx.quadraticCurveTo(X(0.50), Y(0.44), X(0.76), Y(0.62));
  ctx.lineTo(X(0.76), Y(0.69)); ctx.quadraticCurveTo(X(0.50), Y(0.52), X(0.24), Y(0.69)); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#bfa689'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(X(0.25), Y(0.55));
  ctx.quadraticCurveTo(X(0.50), Y(0.39), X(0.75), Y(0.55)); ctx.stroke();
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    ctx.fillStyle = '#977e67'; ctx.fillRect(X(0.26 + t * 0.48) - 3, Y(0.55 - Math.sin(t * Math.PI) * 0.08), 6, Y(0.06));
  }

  line(ctx, .50, .47, .50, .38, '#4e3722', 2.5);
  paintLantern(ctx, X(0.50), Y(0.42), 20, 26, alt(1) ? '#4fe39d' : '#ffbf54', '#5b3f1e', true);

  line(ctx, .66, .56, .66, .28, '#3f3026', 4);
  if (!alt(8)) {
    line(ctx, .635, .30, .685, .30, '#3f3026', 3);
    paintLantern(ctx, X(0.635), Y(0.30), 14, 18, '#ffd27a', '#4a3623', true);
    paintLantern(ctx, X(0.685), Y(0.30), 14, 18, '#ffd27a', '#4a3623', true);
  } else paintLantern(ctx, X(0.66), Y(0.28), 17, 24, '#ffd27a', '#4a3623', true);

  paintFoliage(ctx, X(0.22), Y(0.34), 48, 28, ['#37623a', '#4d7c47', '#264428'], 2);
  for (let s = 0; s < 6; s++) {
    const ax = 0.02 + s * 0.045;
    const col = s % 2 === 0 ? '#94282e' : ((s === 2 || s === 3) && alt(4) ? '#e0a93e' : '#efe1c4');
    poly(ctx, [[ax,.39],[ax+.045,.39],[ax+.052,.47],[ax-.005,.47]], col);
  }
  fillRectGrad(ctx, X(0.03), Y(0.48), X(0.24), Y(0.18), [[0, '#ffd478'], [1, '#b8622a']]);
  for (let r = 0; r < 2; r++) {
    line(ctx, .03, .54 + r * .06, .27, .54 + r * .06, '#5c341a', 3);
    for (let b = 0; b < 7; b++) box(ctx, .04 + b * .031, .492 + r * .06, .019, .045, ['#7e282e','#345a78','#8e6828','#3a684a'][b % 4]);
  }
  box(ctx, .03, .48, .24, .18, null, '#4a2b18', 3);
  line(ctx, .15, .48, .15, .66, '#4a2b18', 3);
  lightShaft(ctx, X(0.14), Y(0.56), X(0.18), Y(0.76), 90, 175, '#ffcb6b', 0.2);

  paintStoneMasonry(ctx, 0, Y(0.66), X(0.44), Y(0.34), 4, 5, '#6e5848', '#594538');
  paintStoneMasonry(ctx, X(0.56), Y(0.60), X(0.44), Y(0.40), 4, 5, '#765f4d', '#5d4a3c');
  box(ctx, 0, .655, .44, .016, '#8f7760'); box(ctx, .56, .595, .44, .016, '#977f66');
  box(ctx, .41, .56, .016, .24, '#8d242e'); box(ctx, .41, .60, .016, .04, '#f2e6cc');
  fillRectGrad(ctx, X(0.585), Y(0.575), X(0.05), Y(0.055), [[0, '#c2ad92'], [1, '#7c6956']]);
  paintFoliage(ctx, X(0.61), Y(0.558), 21, 14, alt(9) ? ['#d44d5c', '#ef7985', '#426a3b'] : ['#3a6a3d', '#588c4f', '#2a4e2c'], 4);

  softShadow(ctx, X(0.36), Y(0.75), 38, 12, 0.32);
  paintBook(ctx, X(0.31), Y(0.70), 58, 14, '#7a2525', '#e4bf6a', -0.03);
  paintBook(ctx, X(0.32), Y(0.675), 52, 13, '#2d4d5c', '#e4bf6a', 0.04);
  paintBook(ctx, X(0.325), Y(0.65), 46, 12, '#69492a', '#e4bf6a', -0.02);
  poly(ctx, [[.36,.68],[.372,.68],[.374,.765],[.366,.745],[.358,.765]], alt(5) ? '#32c8b0' : '#d63a3e');

  softShadow(ctx, X(0.22), Y(0.84), 85, 16, 0.38);
  ctx.fillStyle = '#241c1d'; ctx.beginPath(); ctx.moveTo(X(0.05), Y(0.80));
  ctx.quadraticCurveTo(X(0.22), Y(0.92), X(0.41), Y(0.79)); ctx.quadraticCurveTo(X(0.24), Y(0.84), X(0.05), Y(0.80)); ctx.fill();
  line(ctx, .39, .80, .41, .73, '#d4a348', 2.5);
  paintLantern(ctx, X(0.22), Y(0.77), 16, 22, alt(3) ? '#4fa7f7' : '#e64c45', '#5c411d', true);

  softShadow(ctx, X(0.78), Y(0.775), 24, 7, 0.3);
  paintHeron(ctx, X(0.78), Y(0.72), 1.08, alt(2), -1);
  finishOilPlate(ctx, 0.34);
}

function drawApothecaryWindow(ctx, alt) {
  fillRectGrad(ctx, 0, 0, CANVAS_W, CANVAS_H, [[0, '#1f1713'], [0.55, '#2b1e16'], [1, '#1c2432']]);
  fillRectGrad(ctx, X(0.14), Y(0.14), X(0.74), Y(0.56), [[0, '#4a2915'], [0.45, '#7c451e'], [1, '#3b2111']]);
  glowHalo(ctx, X(0.52), Y(0.36), 230, 'rgba(255,198,108,0.34)', 'rgba(184,98,36,0.12)');
  paintWoodBeam(ctx, X(0.14), Y(0.31), X(0.74), 12, '#3d2212', '#613920', '#84522f');
  paintWoodBeam(ctx, X(0.14), Y(0.49), X(0.74), 12, '#3d2212', '#613920', '#84522f');

  for (const [bx, by, bw, bh, c] of [[.24,.24,15,34,'#3ea87c'],[.39,.24,16,36,'#d99838'],[.64,.24,14,34,'#735bc4'],[.78,.24,15,35,'#4c99b8'],[.29,.42,16,36,'#398a68'],[.56,.42,15,34,'#d17b36'],[.72,.42,16,36,'#874f9e']]) {
    glowHalo(ctx, X(bx), Y(by), 26, c, 'rgba(255,220,160,0.08)', 0.45);
    fillRectGrad(ctx, X(bx) - bw * 0.5, Y(by) - bh * 0.5, bw, bh, [[0, '#fff2d8'], [0.35, c], [1, '#261812']], true);
    ctx.fillStyle = '#c89b46'; ctx.fillRect(X(bx) - 4, Y(by) - bh * 0.5 - 6, 8, 6);
  }

  const fc = alt(3) ? '#3c7ff0' : '#df3c4c';
  glowHalo(ctx, X(0.54), Y(0.25), 38, fc, 'rgba(255,210,160,0.1)', 0.72);
  circ(ctx, .54, .26, 17, fc); ell(ctx, .533, .252, 4, 7, 'rgba(255,248,228,0.6)', -0.3);
  ctx.fillStyle = '#d4aa54'; ctx.fillRect(X(0.54) - 5, Y(0.21), 10, 8);

  line(ctx, .33, .14, .33, .20, '#8b683b', 2);
  for (let i = -2; i <= 2; i++) ell(ctx, .33 + i * 0.006, .25 + Math.abs(i) * 0.003, 4, 14, alt(2) ? '#e6ba4c' : '#9668c4', i * 0.12);

  line(ctx, .72, .32, .72, .38, '#d9b159', 2.2);
  const tilt = alt(4) ? -0.26 : 0, dx = Math.cos(tilt) * 24 / CANVAS_W, dy = Math.sin(tilt) * 24 / CANVAS_H;
  line(ctx, .72 - dx, .37 - dy, .72 + dx, .37 + dy, '#d9b159', 2.2);
  ctx.fillStyle = '#e5bc64';
  ctx.beginPath(); ctx.arc(X(0.72 - dx), Y(0.41 - dy), 8, 0, Math.PI); ctx.fill();
  ctx.beginPath(); ctx.arc(X(0.72 + dx), Y(0.41 + dy), 8, 0, Math.PI); ctx.fill();
  if (alt(4)) circ(ctx, .72 - dx, .40 - dy, 4.5, '#5ee09e');

  fillRectGrad(ctx, X(0.39), Y(0.38), X(0.06), Y(0.10), [[0, '#ebd7ad'], [1, '#9e8355']], true);
  box(ctx, .396, .41, .048, .045, '#f5ebd2');
  circ(ctx, .42, .452, 5, alt(5) ? '#2e9e6d' : '#c63638');
  txt(ctx, alt(5) ? 'TONIC' : 'ELIXIR', .42, .43, '#382516', 'bold 8px Georgia, serif');

  if (!alt(6)) paintCandle(ctx, X(0.855), Y(0.46), 10, 26);
  else { paintCandle(ctx, X(0.84), Y(0.46), 8, 22); paintCandle(ctx, X(0.875), Y(0.46), 8, 22); }

  fillRectGrad(ctx, X(0.19), Y(0.54), X(0.06), Y(0.06), [[0, '#f0c66c'], [1, '#7c5319']], true);
  ctx.lineCap = 'round';
  line(ctx, alt(8) ? .21 : .23, .55, alt(8) ? .19 : .25, .50, '#d4a34a', 5);

  paintWoodBeam(ctx, 0, 0, CANVAS_W, Y(0.13), '#2b1b11', '#462c1c', '#5e3c26');
  paintWoodBeam(ctx, 0, Y(0.13), X(0.14), Y(0.62), '#2b1b11', '#462c1c', '#5e3c26', true);
  paintWoodBeam(ctx, X(0.88), Y(0.13), X(0.12), Y(0.62), '#2b1b11', '#462c1c', '#5e3c26', true);
  paintWoodBeam(ctx, X(0.48), Y(0.13), 10, Y(0.56), '#352215', '#523420', '#6d472c', true);
  paintWoodBeam(ctx, X(0.14), Y(0.66), X(0.74), Y(0.07), '#3d2618', '#5e3b24', '#7e5234');

  line(ctx, .04, .16, .19, .16, '#4e3c2c', 3);
  box(ctx, .105, .175, .064, .074, '#32221a', '#cfa048', 2);
  if (alt(1)) { circ(ctx, .137, .21, 10, '#f4cd6d'); circ(ctx, .143, .206, 8, '#33241c'); }
  else txt(ctx, '★', .137, .222, '#f4cd6d', 'bold 20px Georgia, serif');

  softShadow(ctx, X(0.58), Y(0.66), 44, 11, 0.35);
  ell(ctx, .58, .64, 34, 18, '#e3873b'); circ(ctx, .54, .62, 14, '#eb9548');
  poly(ctx, [[.525,.605],[.522,.58],[.54,.598]], '#e3873b'); poly(ctx, [[.548,.598],[.556,.578],[.562,.605]], '#e3873b');
  ctx.strokeStyle = alt(7) ? '#d9323e' : '#32b3a4'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(X(0.545), Y(0.635), 11, 0.2, 2.2); ctx.stroke();

  paintStoneMasonry(ctx, 0, Y(0.73), CANVAS_W, Y(0.27), 4, 8, '#363b47', '#272c36', 'rgba(24,20,18,0.5)');
  paintWoodBeam(ctx, X(0.25), Y(0.77), X(0.22), Y(0.11), '#492b18', '#683f24', '#865331');
  paintFoliage(ctx, X(0.36), Y(0.75), 72, 18, ['#366239', '#4d7c47', '#29492a'], 3);
  for (let b = 0; b < 5; b++) {
    circ(ctx, .29 + b * .035, .74 + (b % 2) * .02, 6.5, alt(9) ? '#f0675c' : '#5e96f0');
    circ(ctx, .29 + b * .035, .74 + (b % 2) * .02, 2.2, '#ffe285');
  }

  glowHalo(ctx, X(0.78), Y(0.84), 76, 'rgba(240,174,78,0.28)', 'rgba(68,94,128,0.18)');
  ell(ctx, .78, .84, 64, 22, 'rgba(54,78,108,0.55)');
  if (alt(10)) ell(ctx, .78, .84, 9, 6, '#f2c75a', 0.2);
  else smoothBlob(ctx, [[X(.77),Y(.835)],[X(.785),Y(.822)],[X(.796),Y(.84)],[X(.778),Y(.855)]], '#cc5232');

  ctx.strokeStyle = 'rgba(186,208,236,0.15)'; ctx.lineWidth = 1;
  for (let r = 0; r < 20; r++) { const rx = ((r * 83 + 17) % 740) + 10, ry = ((r * 137 + 29) % 520) + 10; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 12, ry + 34); ctx.stroke(); }
  finishOilPlate(ctx, 0.36);
}

function drawClockmakersAttic(ctx, alt) {
  fillRectGrad(ctx, 0, 0, CANVAS_W, CANVAS_H, [[0, '#2a1d15'], [0.55, '#3b281c'], [1, '#241710']]);
  poly(ctx, [[0,0],[.32,0],[0,.36]], '#312015'); poly(ctx, [[1,0],[.68,0],[1,.36]], '#312015');
  fillRectGrad(ctx, X(0.34), Y(0.03), X(0.32), Y(0.24), [[0, '#131d38'], [1, '#293e68']]);
  lightShaft(ctx, X(0.50), Y(0.26), X(0.50), Y(0.88), 190, 390, 'rgba(176,204,248,0.45)', 0.14);
  paintMoon(ctx, X(0.56), Y(0.11), 16, 'rgba(188,214,255,0.45)', 'full');
  if (alt(1)) { line(ctx, .41, .17, .48, .10, '#ffefc4', 2.4); circ(ctx, .48, .10, 4, '#fff5cf'); }
  else txt(ctx, '✦', .44, .14, '#e8dec0', '16px Georgia, serif');
  box(ctx, .34, .03, .32, .24, null, '#5e3d25', 6); line(ctx, .50, .03, .50, .27, '#5e3d25', 6);

  paintWoodBeam(ctx, 0, Y(0.25), CANVAS_W, 18, '#362114', '#583721', '#774d30');
  softShadow(ctx, X(0.74), Y(0.25), 22, 6, 0.35);
  ell(ctx, .74, .21, 14, 21, '#e8dcc7'); ell(ctx, .74, .21, 9, 14, '#bfa689', 0.2);
  circ(ctx, alt(2) ? .752 : .74, .175, 11, '#f5ede0');
  if (!alt(2)) { circ(ctx, .733, .174, 2.5, '#d98c2b'); circ(ctx, .747, .174, 2.5, '#d98c2b'); }
  else { circ(ctx, .758, .174, 2.5, '#d98c2b'); poly(ctx, [[.764,.175],[.778,.18],[.764,.184]], '#d98c2b'); }

  circ(ctx, .20, .26, 44, '#5c3c22'); circ(ctx, .20, .26, 36, '#f2e4c4', '#472e19', 2.5);
  if (alt(3)) { line(ctx, .20, .26, .229, .26, '#2d1c10', 3); line(ctx, .20, .26, .218, .29, '#2d1c10', 3); }
  else { line(ctx, .20, .26, .176, .235, '#2d1c10', 3); line(ctx, .20, .26, .229, .235, '#2d1c10', 3); }

  paintWoodBeam(ctx, X(0.81), Y(0.32), X(0.10), Y(0.14), '#3d2415', '#683f24', '#865332');
  poly(ctx, [[.795,.33],[.86,.27],[.925,.33]], '#4f301a'); circ(ctx, .86, .38, 16, '#ebd7b0');
  if (alt(4)) circ(ctx, .86, .33, 7, '#f2c14b');
  const px = alt(4) ? .878 : .854;
  line(ctx, .86, .45, px, .55, '#c89b44', 2.4); circ(ctx, px, .55, 8, '#e4b85e');

  paintBrassGear(ctx, X(0.45), Y(0.42), 38, 12, '#eac26c', '#7e5519', 0.2);
  paintBrassGear(ctx, X(0.36), Y(0.47), 56, alt(5) ? 10 : 14, '#f3ce77', '#895c1c', alt(5) ? 0.35 : 0);
  if (alt(5)) circ(ctx, .36, .47, 11, '#d83644');

  paintWoodBeam(ctx, X(0.06), Y(0.48), X(0.13), 8, '#3d2415', '#694025', '#875433');
  for (let k = 0; k < (alt(6) ? 4 : 3); k++) {
    const kx = .08 + k * .026;
    circ(ctx, kx, .52, 5, null, '#e4b85a', 2.4); line(ctx, kx, .53, kx, .59, '#e4b85a', 2.4);
    box(ctx, kx, .575, .008, .007, '#e4b85a');
  }
  if (alt(6)) box(ctx, .15, .52, .012, .025, '#44b87d');

  paintWoodBeam(ctx, 0, Y(0.64), CANVAS_W, Y(0.36), '#342014', '#593621', '#784a2d');
  softShadow(ctx, X(0.60), Y(0.66), 28, 8, 0.35);
  ell(ctx, .60, .65, 24, 8, '#eee7d6');
  ctx.fillStyle = '#3b649e'; ctx.beginPath(); ctx.ellipse(X(0.60), Y(0.635), 14, 11, 0, 0, Math.PI); ctx.fill();
  if (alt(7)) { circ(ctx, .64, .635, 8, null, '#e0b352', 3); line(ctx, .646, .644, .66, .665, '#e0b352', 3); }
  else line(ctx, .60, .63, .625, .60, '#d4d8df', 2.2);

  softShadow(ctx, X(0.24), Y(0.84), 38, 9, 0.35);
  circ(ctx, .24, .77, 34, null, '#dfae4f', 3);
  ell(ctx, .24, .77, 34, 12, null, alt(8) ? 0.55 : -0.45, '#dfae4f', 3);
  circ(ctx, .24, .77, 9, alt(8) ? '#3db687' : '#c69338');

  fillRectGrad(ctx, X(0.39), Y(0.75), X(0.22), Y(0.17), [[0, '#23426e'], [1, '#1b3154']]);
  box(ctx, .405, .765, .19, .14, null, 'rgba(218,234,255,0.75)', 1.5);
  if (alt(9)) { poly(ctx, [[.50,.78],[.54,.87],[.46,.87]], null, 'rgba(218,234,255,0.8)', 1.6); circ(ctx, .56, .88, 7, '#cf373b'); }
  else { circ(ctx, .50, .835, 22, null, 'rgba(218,234,255,0.8)', 1.6); circ(ctx, .50, .835, 9, null, 'rgba(218,234,255,0.8)', 1.6); }

  paintLantern(ctx, X(0.80), Y(0.78), 28, 42, alt(10) ? '#5ae2a4' : '#ffbf58', '#7d5622', true);
  finishOilPlate(ctx, 0.34);
}

export const ACT1_HOURS = [
  {
    id: 0, act: 'ACT I · TWILIGHT HARBOR', title: "Canal Bookbinder's Terrace",
    subtitle: 'Venetian Canal & Stone Bridge at Dusk', timeBudget: 150,
    ambient: { candles: [{ x: 0.50, y: 0.42, s: 1.0 }, { x: 0.22, y: 0.77, s: 0.8 }], waterY: 0.55, motes: 14 },
    diffs: [
      { id: 1, x: 0.50, y: 0.42, r: 0.05, label: 'Bridge Lantern', note: 'Amber → Jade glow', hint: 'Check hanging lantern under the bridge arch.' },
      { id: 2, x: 0.78, y: 0.72, r: 0.055, label: 'Heron Wing', note: 'Folded → Raised wing', hint: 'Observe white heron perched on right stone quay.' },
      { id: 3, x: 0.22, y: 0.78, r: 0.052, label: 'Gondola Lantern', note: 'Crimson → Sapphire', hint: 'Look at the moored gondola lantern foreground.' },
      { id: 4, x: 0.16, y: 0.43, r: 0.05, label: 'Awning Stripe', note: 'Cream → Gold scallop', hint: 'Examine center stripe of striped bookshop awning.' },
      { id: 5, x: 0.36, y: 0.71, r: 0.05, label: 'Folio Ribbon', note: 'Red → Teal bookmark', hint: 'Check stacked leather books on left quay.' },
      { id: 6, x: 0.12, y: 0.24, r: 0.052, label: 'Upper Shutter', note: 'Open → Closed shutters', hint: 'Inspect upper wooden shutters above awning.' },
      { id: 7, x: 0.84, y: 0.26, r: 0.052, label: 'Palazzo Window', note: 'Lit → Dark night glass', hint: 'Look at arched window on right Venetian palazzo.' },
      { id: 8, x: 0.66, y: 0.30, r: 0.052, label: 'Streetlamp Top', note: 'Twin globes → Spire', hint: 'Check tall iron lamp beside right bridge steps.' },
      { id: 9, x: 0.61, y: 0.57, r: 0.048, label: 'Balustrade Urn', note: 'Ivy → Blooming roses', hint: 'Look at carved stone urn atop right quay rail.' },
      { id: 10, x: 0.42, y: 0.14, r: 0.05, label: 'Twilight Moon', note: 'Crescent → Full pearl', hint: 'Glance up at twilight sky above campanile.' },
    ],
    draw: drawVenetianCanal,
  },
  {
    id: 1, act: 'ACT I · TWILIGHT HARBOR', title: 'Lantern Apothecary Window',
    subtitle: 'Rain-Streaked Mullioned Timber Shopfront', timeBudget: 150,
    ambient: { candles: [{ x: 0.855, y: 0.43, s: 0.9 }], waterY: 0.83, motes: 12 },
    diffs: [
      { id: 1, x: 0.14, y: 0.20, r: 0.05, label: 'Iron Mortar Sign', note: 'Star → Crescent crest', hint: 'Inspect hanging wrought-iron sign upper left.' },
      { id: 2, x: 0.33, y: 0.24, r: 0.05, label: 'Herb Bundle', note: 'Lavender → Golden wheat', hint: 'Look at dried herb bundle hanging top shelf.' },
      { id: 3, x: 0.54, y: 0.26, r: 0.05, label: 'Top Elixir Flask', note: 'Ruby → Cobalt sapphire', hint: 'Compare round glass flask on top shelf center.' },
      { id: 4, x: 0.72, y: 0.38, r: 0.052, label: 'Brass Scales', note: 'Level → Tilted w/ gem', hint: 'Check brass balance scales hanging middle shelf.' },
      { id: 5, x: 0.42, y: 0.43, r: 0.05, label: 'Jar Seal Label', note: 'ELIXIR Red → TONIC Jade', hint: 'Read gilded ceramic jar on middle shelf.' },
      { id: 6, x: 0.86, y: 0.45, r: 0.05, label: 'Shop Candle', note: 'Single → Twin candelabra', hint: 'Look at candle holder on far right shelf.' },
      { id: 7, x: 0.56, y: 0.63, r: 0.055, label: 'Ginger Tabby', note: 'Teal → Crimson ribbon', hint: 'Examine sleeping ginger tabby cat inside sill.' },
      { id: 8, x: 0.22, y: 0.54, r: 0.052, label: 'Brass Mortar', note: 'Pestle right → Pestle left', hint: 'Notice pestle tilt in lower-left brass mortar.' },
      { id: 9, x: 0.36, y: 0.77, r: 0.052, label: 'Sill Blossoms', note: 'Blue → Coral poppies', hint: 'Compare flower box blooms beneath mullions.' },
      { id: 10, x: 0.78, y: 0.84, r: 0.052, label: 'Puddle Glint', note: 'Maple leaf → Brass coin', hint: 'Look inside rain puddle lower-right cobbles.' },
    ],
    draw: drawApothecaryWindow,
  },
  {
    id: 2, act: 'ACT I · TWILIGHT HARBOR', title: "Clockmaker's Skylight Attic",
    subtitle: 'Oak Rafters, Brass Gears & Moonlit Glass', timeBudget: 150,
    ambient: { candles: [{ x: 0.80, y: 0.78, s: 1.0 }], waterY: null, motes: 18 },
    diffs: [
      { id: 1, x: 0.45, y: 0.14, r: 0.05, label: 'Skylight Pane', note: 'Star charm → Comet streak', hint: 'Check left glass pane of moonlit attic skylight.' },
      { id: 2, x: 0.75, y: 0.20, r: 0.052, label: 'Barn Owl', note: 'Front eyes → Right profile', hint: 'Look at white barn owl on right oak tie-beam.' },
      { id: 3, x: 0.20, y: 0.26, r: 0.052, label: 'Gable Clock', note: '10:10 → 3:15 hands', hint: 'Read hands of round Roman clock on left wall.' },
      { id: 4, x: 0.86, y: 0.44, r: 0.052, label: 'Cuckoo Clock', note: 'Closed → Bird & shifted bob', hint: 'Examine carved cuckoo clock and pendulum right.' },
      { id: 5, x: 0.36, y: 0.47, r: 0.055, label: 'Escapement Gear', note: 'Brass → Ruby jewel hub', hint: 'Look at large interlocking brass gear center.' },
      { id: 6, x: 0.12, y: 0.54, r: 0.052, label: 'Hanging Keys', note: '3 Keys → 4 Keys + Jade tag', hint: 'Count hanging skeleton keys far-left rack.' },
      { id: 7, x: 0.62, y: 0.64, r: 0.052, label: 'Delft Teacup', note: 'Silver spoon → Brass loupe', hint: 'Inspect porcelain teacup resting on oak bench.' },
      { id: 8, x: 0.24, y: 0.77, r: 0.052, label: 'Brass Astrolabe', note: 'Brass → Emerald core', hint: 'Examine armillary astrolabe rings lower left.' },
      { id: 9, x: 0.50, y: 0.84, r: 0.055, label: 'Blueprint Scroll', note: 'Gear plan → Triangle + Seal', hint: 'Compare drawing on unrolled blue schematic.' },
      { id: 10, x: 0.80, y: 0.78, r: 0.052, label: 'Hurricane Lamp', note: 'Amber → Sea-green flame', hint: 'Check flame tint inside brass hurricane lamp.' },
    ],
    draw: drawClockmakersAttic,
  },
];
