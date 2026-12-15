// Act II — Voyages & Gardens (3 Full-Bleed Oil Paintings, 12 Diffs each = 36 Semantic Alterations)
import {
  CANVAS_W, CANVAS_H, X, Y, circ, ell, poly, box, line, txt,
  fillRectGrad, glowHalo, lightShaft, softShadow,
  paintCloudBank, paintMoon, paintWoodBeam, paintStoneMasonry,
  paintWater, paintFoliage, paintLantern, finishOilPlate,
} from './paint-kit.js';

function drawOrientExpress(ctx, alt) {
  fillRectGrad(ctx, 0, 0, CANVAS_W, Y(0.56), [[0, '#131b33'], [0.6, '#233258'], [1, '#4c5f82']]);
  for (let i = 0; i < 18; i++) circ(ctx, ((i * 97 + 29) % 720 + 20) / CANVAS_W, ((i * 43 + 21) % 190 + 40) / CANVAS_H, 1.4, 'rgba(242,246,255,0.65)');
  poly(ctx, [[.05,.54],[.18,.30],[.31,.45],[.43,.28],[.56,.54],[.68,.27],[.81,.43],[.95,.32],[.95,.54]], '#2d3f61');
  for (const [px, py] of [[.18,.30],[.43,.28],[.68,.27],[.92,.34]]) poly(ctx, [[px,py],[px-.04,py+.07],[px,py+.055],[px+.04,py+.07]], '#dce6f5');
  for (let p = 0; p < 18; p++) {
    const tx = .07 + p * .05;
    poly(ctx, [[tx,.53],[tx+.018,.44+(p%3)*.022],[tx+.036,.53]], p % 2 ? '#1c2b3c' : '#24374a');
    poly(ctx, [[tx+.01,.47+(p%3)*.022],[tx+.018,.44+(p%3)*.022],[tx+.026,.47+(p%3)*.022]], 'rgba(220,232,248,0.6)');
  }
  paintMoon(ctx, X(0.30), Y(0.25), 16, 'rgba(220,236,255,0.48)', alt(3) ? 'full' : 'crescent');

  box(ctx, .70, .34, .042, .038, '#2b201b'); poly(ctx, [[.695,.34],[.72,.305],[.75,.34]], '#2b201b');
  if (!alt(4)) { glowHalo(ctx, X(0.72), Y(0.35), 24, '#ffd478', 'rgba(240,160,60,0.2)', 0.9); box(ctx, .715, .345, .013, .017, '#ffe28e'); }
  else { box(ctx, .715, .345, .013, .017, '#2d3b54'); txt(ctx, '✦', .72, .26, '#fff5cf', '15px Georgia, serif'); }

  ctx.save(); ctx.fillStyle = '#472517'; ctx.beginPath(); ctx.rect(0, 0, CANVAS_W, Y(0.60));
  for (const sx of [0.08, 0.55]) {
    ctx.moveTo(X(sx), Y(0.52)); ctx.lineTo(X(sx), Y(0.24));
    ctx.quadraticCurveTo(X(sx), Y(0.14), X(sx + .185), Y(0.14));
    ctx.quadraticCurveTo(X(sx + .37), Y(0.14), X(sx + .37), Y(0.24));
    ctx.lineTo(X(sx + .37), Y(0.52)); ctx.closePath();
  }
  ctx.fill('evenodd'); ctx.restore();

  paintWoodBeam(ctx, 0, 0, CANVAS_W, Y(0.11), '#2c160e', '#522c1b', '#754229');
  for (const sx of [0.08, 0.55]) {
    box(ctx, sx, .15, .37, .37, null, '#c89b44', 3.2);
    ctx.strokeStyle = '#e5bc5e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(X(sx), Y(0.24)); ctx.quadraticCurveTo(X(sx + .185), Y(0.13), X(sx + .37), Y(0.24)); ctx.stroke();
    line(ctx, sx, .25, sx + .37, .25, '#8c5a24', 2);
  }
  for (const dx of [.08, .41, .55, .88]) {
    fillRectGrad(ctx, X(dx), Y(0.15), X(0.04), Y(0.37), [[0, '#781825'], [0.5, '#961f2f'], [1, '#440c14']], true);
    box(ctx, dx, .36, .04, .012, '#d9ac4c');
  }

  const gc = alt(1) ? '#5ed49b' : '#ffedc2';
  glowHalo(ctx, X(0.50), Y(0.08), 54, gc, 'rgba(244,190,94,0.2)', 0.8);
  box(ctx, .48, 0, .04, .045, '#c89b44'); circ(ctx, .50, .075, 16, gc);

  line(ctx, .05, .16, .28, .16, '#d4a64a', 2.5);
  fillRectGrad(ctx, X(0.10), Y(0.09), 58, 36, [[0, '#c8ab7e'], [1, '#8c6e46']]);
  ctx.fillStyle = alt(2) ? '#2db5a8' : '#b82e38'; ctx.fillRect(X(0.135), Y(0.09), 10, 36);

  if (alt(6)) { circ(ctx, .93, .24, 12, '#c89b44'); circ(ctx, .93, .24, 5.5, '#472517'); }
  else poly(ctx, [[.93,.21],[.946,.24],[.93,.27],[.914,.24]], '#c89b44');

  paintWoodBeam(ctx, X(0.475), Y(0.13), X(0.05), Y(0.44), '#31190f', '#5c311e', '#7c462d', true);
  const tc = alt(5) ? '#c92e42' : '#e6bc5e';
  circ(ctx, .50, .28, 8, tc); poly(ctx, [[.49,.295],[.51,.295],[.518,.39],[.482,.39]], tc);

  fillRectGrad(ctx, 0, Y(0.52), CANVAS_W, Y(0.48), [[0, '#361b12'], [1, '#1d0f0a']]);
  fillRectGrad(ctx, 0, Y(0.54), X(0.14), Y(0.46), [[0, '#781d2b'], [1, '#420d16']]);
  fillRectGrad(ctx, X(0.86), Y(0.54), X(0.14), Y(0.46), [[0, '#781d2b'], [1, '#420d16']]);
  box(ctx, 0, .54, .14, .46, null, '#63371e', 3);
  box(ctx, .025, .67, .09, .18, '#f0e4ca', '#c89b44', 1.4, 6);
  txt(ctx, alt(12) ? '❖' : '⚜', .07, .78, alt(12) ? '#88a2bc' : '#cfa048', 'bold 22px Georgia, serif');

  for (const [tx, tw] of [[.12, .34], [.54, .34]]) {
    softShadow(ctx, X(tx + tw * 0.5), Y(0.92), X(tw * 0.48), 16, 0.45);
    fillRectGrad(ctx, X(tx), Y(0.57), X(tw), Y(0.34), [[0, '#f7f0e2'], [0.65, '#e8dcc4'], [1, '#b8a58a']]);
    for (let f = 0; f < 5; f++) fillRectGrad(ctx, X(tx + .02 + f * .068), Y(0.79), X(0.032), Y(0.12), [[0, 'rgba(130,108,82,0.12)'], [1, 'rgba(72,54,36,0.28)']], true);
    fillRectGrad(ctx, X(tx), Y(0.57), X(tw), Y(0.045), [[0, '#8e1c2b'], [1, '#63111c']]);
    line(ctx, tx, .615, tx + tw, .615, '#e5bd5e', 1.8);
  }
  for (const px of [.25, .71]) {
    circ(ctx, px, .74, 24, '#dce2e8', '#98a2ae', 1.8);
    circ(ctx, px, .74, 15, '#f6efe0', '#cfa048', 1.2);
    line(ctx, px - .042, .715, px - .042, .765, '#c8d0da', 2.2);
    line(ctx, px + .042, .715, px + .042, .765, '#c8d0da', 2.2);
    poly(ctx, [[px-.015,.79],[px+.015,.79],[px,.83]], '#ebe2cc', '#c8b48e', 1);
  }

  glowHalo(ctx, X(0.24), Y(0.60), 96, 'rgba(255,212,126,0.34)', 'rgba(232,140,56,0.08)', 0.9);
  box(ctx, .205, .54, .01, .07, '#c89b44'); box(ctx, .19, .61, .036, .012, '#c89b44');
  poly(ctx, [[.176,.55],[.195,.49],[.225,.49],[.244,.55]], alt(7) ? '#f0b854' : '#d86c7a', '#e6bd5e', 1.5);
  for (let r = -1; r <= 1; r++) line(ctx, .21 + r * .008, .493, .21 + r * .014, .548, 'rgba(92,34,26,0.3)', 1.2);
  line(ctx, .176, .553, .244, .553, '#f3cc6c', 2.2);

  softShadow(ctx, X(0.36), Y(0.69), 34, 9, 0.3); ell(ctx, .36, .68, 32, 9, '#cfd6de');
  if (alt(8)) { ell(ctx, .36, .675, 18, 7, '#e29e3b'); ctx.fillStyle = '#dce2ea'; ctx.beginPath(); ctx.arc(X(0.36), Y(0.615), 24, Math.PI, 0); ctx.fill(); }
  else { ctx.fillStyle = '#dce2ea'; ctx.beginPath(); ctx.arc(X(0.36), Y(0.68), 26, Math.PI, 0); ctx.fill(); circ(ctx, .36, .635, 4, '#f2f6fa'); }

  const wc = alt(9) ? '#e8c456' : '#8e1c2b';
  for (const gx of [.60, .66]) {
    line(ctx, gx, .60, gx, .65, '#d4e2ec', 2); box(ctx, gx - .01, .65, .021, .006, '#d4e2ec');
    ctx.fillStyle = 'rgba(220,238,248,0.45)'; ctx.beginPath(); ctx.arc(X(gx), Y(0.585), 11, 0, Math.PI); ctx.fill();
    ctx.fillStyle = wc; ctx.beginPath(); ctx.arc(X(gx), Y(0.588), 9, 0.1, Math.PI - 0.1); ctx.fill();
  }

  fillRectGrad(ctx, X(0.745), Y(0.59), 64, 72, [[0, '#f7ecd3'], [1, '#decba3']]);
  box(ctx, .752, .602, .074, .026, alt(10) ? '#264470' : '#9c262e');
  txt(ctx, alt(10) ? 'EXPRESS' : 'DINNER', .789, .621, '#fff5df', 'bold 8.5px Georgia, serif');
  for (let ln = 0; ln < 3; ln++) line(ctx, .756, .648 + ln * .014, .822, .648 + ln * .014, 'rgba(92,66,44,0.45)', 1.3);

  softShadow(ctx, X(0.49), Y(0.73), 22, 8, 0.38);
  ctx.strokeStyle = '#e4b756'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(0.46), Y(0.74)); ctx.quadraticCurveTo(X(0.49), Y(0.785), X(0.52), Y(0.74)); ctx.stroke();
  circ(ctx, .49, .685, 4, null, '#e5bc5e', 1.8); box(ctx, .486, .69, .008, .008, '#cfa048');
  circ(ctx, .49, .718, 16, '#dfb04e', '#7d5418', 1.6);
  if (alt(11)) {
    circ(ctx, .49, .718, 12, '#faf2df', '#b88c38', 1);
    for (let t = 0; t < 12; t++) { const a = (t / 12) * Math.PI * 2; line(ctx, .49 + Math.cos(a) * .011, .718 + Math.sin(a) * .012, .49 + Math.cos(a) * .014, .718 + Math.sin(a) * .015, '#422c18', 1); }
    line(ctx, .49, .718, .498, .707, '#2c1e14', 1.8); line(ctx, .49, .718, .484, .715, '#2c1e14', 2);
  } else {
    circ(ctx, .49, .718, 11, null, '#9c7224', 1.2);
    txt(ctx, '★', .49, .723, '#7d561a', '10px Georgia, serif');
  }
  finishOilPlate(ctx, 0.32);
}

function drawKoiConservatory(ctx, alt) {
  fillRectGrad(ctx, 0, 0, CANVAS_W, Y(0.60), [[0, '#13223b'], [0.55, '#254261'], [1, '#4c758a']]);
  paintMoon(ctx, X(0.34), Y(0.16), 20, 'rgba(210,232,255,0.48)', 'full');
  paintCloudBank(ctx, X(0.66), Y(0.16), 170, 42, 'rgba(148,180,206,0.35)', 'rgba(34,54,82,0.35)');
  ctx.strokeStyle = '#2d4745'; ctx.lineWidth = 4;
  for (const r of [.22, .36, .50]) { ctx.beginPath(); ctx.ellipse(X(0.50), Y(0.54), X(r), Y(0.48), 0, Math.PI, 0); ctx.stroke(); }

  const mA = alt(1) ? '#4ad48f' : '#f2be52', mB = alt(1) ? '#e86882' : '#4a8fe0';
  glowHalo(ctx, X(0.50), Y(0.11), 46, mA, 'rgba(255,228,170,0.16)', 0.7);
  for (let p = 0; p < 6; p++) { const a = (p / 6) * Math.PI * 2; circ(ctx, .50 + Math.cos(a) * .018, .11 + Math.sin(a) * .024, 9, p % 2 ? mB : mA); }
  circ(ctx, .50, .11, 6, '#f8efd6');
  circ(ctx, .88, .34, 13, alt(4) ? '#d63e52' : '#d9ad4e', '#f2d488', 2);

  paintFoliage(ctx, X(0.14), Y(0.32), 90, 56, ['#27523a', '#376b48', '#1d3c2b'], 1);
  paintFoliage(ctx, X(0.84), Y(0.46), 100, 62, ['#265139', '#3d744d', '#1b3928'], 4);
  ctx.strokeStyle = '#3f6c47'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(X(0.26), Y(0.24)); ctx.quadraticCurveTo(X(0.35), Y(0.30), X(0.39), Y(0.42)); ctx.stroke();
  if (!alt(6)) { ell(ctx, .36, .34, 11, 7, '#5394df', -0.2); poly(ctx, [[.375,.335],[.388,.34],[.375,.345]], '#e8b658'); }
  else paintFoliage(ctx, X(0.36), Y(0.35), 16, 12, ['#eb7382', '#f7b2ba', '#3e6e44'], 2);

  line(ctx, .21, .10, .21, .19, '#4f3b26', 2);
  ctx.fillStyle = '#6c4928'; ctx.beginPath(); ctx.arc(X(0.21), Y(0.20), 16, 0, Math.PI); ctx.fill();
  paintFoliage(ctx, X(0.21), Y(0.23), 26, 16, alt(2) ? ['#f7f0dc', '#d8d0ba', '#3e6c45'] : ['#d94d96', '#f282be', '#3e6c45'], 3);

  const mc = alt(3) ? '#f0c454' : '#7ae8b8';
  glowHalo(ctx, X(0.74), Y(0.22), 28, mc, 'rgba(200,255,230,0.1)', 0.55);
  ell(ctx, .73, .215, 12, 7, mc, -0.5); ell(ctx, .752, .215, 12, 7, mc, 0.5);

  const brG = ctx.createLinearGradient(0, Y(0.42), 0, Y(0.56));
  brG.addColorStop(0, '#ebe3d5'); brG.addColorStop(1, '#9f968a');
  ctx.fillStyle = brG; ctx.beginPath(); ctx.moveTo(X(0.28), Y(0.54)); ctx.quadraticCurveTo(X(0.55), Y(0.40), X(0.78), Y(0.54));
  ctx.lineTo(X(0.78), Y(0.59)); ctx.quadraticCurveTo(X(0.55), Y(0.46), X(0.28), Y(0.59)); ctx.closePath(); ctx.fill();
  circ(ctx, .55, .45, alt(7) ? 10 : 8, alt(7) ? '#e88ea8' : '#e2b554');
  paintFoliage(ctx, X(0.76), Y(0.52), 26, 20, alt(8) ? ['#8b54c8', '#b886eb', '#2d5c3b'] : ['#ee9b38', '#f5cb56', '#2d5c3b'], 6);

  paintWater(ctx, 0, Y(0.55), CANVAS_W, Y(0.45), '#1e4858', '#142f3e', '#8cd4d8', 18);
  fillRectGrad(ctx, X(0.10), Y(0.43), 44, 72, [[0, '#8d887e'], [1, '#58544d']]);
  poly(ctx, [[.085,.44],[.13,.39],[.175,.44]], '#6c6860');
  const pc = alt(5) ? '#63e89f' : '#ffbf58';
  glowHalo(ctx, X(0.13), Y(0.47), 34, pc, 'rgba(255,220,140,0.14)', 0.8); box(ctx, .12, .455, .021, .028, pc);

  glowHalo(ctx, X(0.33), Y(0.72), 44, 'rgba(255,160,96,0.2)', 'rgba(30,72,88,0.1)', 0.7);
  ell(ctx, .33, .72, 28, 10, alt(9) ? '#f2c146' : '#eb5e34', -0.15);
  poly(ctx, [[.295,.725],[.275,.708],[.278,.742]], alt(9) ? '#f2c146' : '#eb5e34');
  if (!alt(9)) ell(ctx, .325, .718, 9, 6, '#f5efe4');

  for (const [lx, ly, lr] of [[.54,.73,22],[.62,.77,25],[.68,.71,20]]) {
    ctx.fillStyle = '#2d6846'; ctx.beginPath(); ctx.arc(X(lx), Y(ly), lr, 0.3, Math.PI * 2 - 0.15); ctx.lineTo(X(lx), Y(ly)); ctx.closePath(); ctx.fill();
  }
  for (const [fx, fy] of (alt(10) ? [[.54,.72],[.62,.76],[.68,.70]] : [[.54,.72],[.62,.76]])) {
    circ(ctx, fx, fy, 9, alt(10) ? '#f6f2e8' : '#eb7398'); circ(ctx, fx, fy, 3.2, '#f5ce58');
  }

  paintStoneMasonry(ctx, 0, Y(0.81), CANVAS_W, Y(0.19), 2, 7, '#757168', '#5c5850');
  circ(ctx, .14, .86, 16, alt(12) ? '#558764' : '#b89f6b');
  ell(ctx, .84, .79, 20, 15, '#687965'); circ(ctx, .835, .765, 11, '#687965');
  if (alt(11)) poly(ctx, [[.825,.748],[.83,.73],[.836,.743],[.844,.73],[.848,.748]], '#f2c34f');
  else circ(ctx, .81, .80, 6, '#f2c34f');
  finishOilPlate(ctx, 0.34);
}

function drawSunkenObservatory(ctx, alt) {
  fillRectGrad(ctx, 0, 0, CANVAS_W, Y(0.72), [[0, '#0c233a'], [0.55, '#123d59'], [1, '#185468']]);
  lightShaft(ctx, X(0.45), 0, X(0.36), Y(0.72), 120, 260, 'rgba(116,222,240,0.34)', 0.16);
  lightShaft(ctx, X(0.68), 0, X(0.72), Y(0.72), 80, 190, 'rgba(116,222,240,0.28)', 0.14);
  poly(ctx, [[0,.64],[.35,.55],[.65,.60],[1,.54],[1,.74],[0,.74]], '#153447');

  poly(ctx, [[.48,.32],[.64,.30],[.61,.38],[.50,.38]], '#17344a');
  line(ctx, .56, .31, .56, .16, '#1c4059', 3); line(ctx, .52, .24, .60, .24, '#1c4059', 3);
  if (!alt(2)) poly(ctx, [[.56,.16],[.61,.18],[.56,.20]], '#336b88');

  const jc = alt(1) ? '#f29f54' : '#6ce8f2';
  glowHalo(ctx, X(0.26), Y(0.17), 44, jc, 'rgba(130,220,255,0.14)', 0.72);
  ctx.fillStyle = jc; ctx.beginPath(); ctx.arc(X(0.26), Y(0.17), 19, Math.PI, 0); ctx.fill();
  for (let t = -2; t <= 2; t++) line(ctx, .26 + t * .006, .17, .26 + t * .005, .24, jc, 1.8);

  const fc = alt(4) ? '#f4c156' : '#58c7f2';
  for (let f = 0; f < (alt(4) ? 5 : 4); f++) {
    const fx = .66 + (f % 3) * .045, fy = .32 + Math.floor(f / 3) * .04 + (f % 2) * .02;
    ell(ctx, fx, fy, 9, 4.5, fc); poly(ctx, [[fx-.01,fy],[fx-.018,fy-.007],[fx-.018,fy+.007]], fc);
  }

  for (const dx of [-.02, -.008, .008, .02]) line(ctx, .42, .47, .42 + dx, .35, alt(5) ? '#3bd6b8' : '#e05262', 3);
  ell(ctx, .62, .58, 26, 12, '#5c4d66');
  if (!alt(7)) { glowHalo(ctx, X(0.62), Y(0.555), 26, '#fff7dc', 'rgba(130,240,255,0.2)', 0.9); circ(ctx, .62, .555, 8, '#fff9eb'); }
  else txt(ctx, '★', .62, .57, '#f2a444', 'bold 20px Georgia, serif');

  ctx.strokeStyle = '#9c7134'; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(X(0.50), Y(0.64), X(0.44), Y(0.56), 0, Math.PI, 0); ctx.stroke();
  fillRectGrad(ctx, 0, 0, X(0.14), Y(0.66), [[0, '#3e2c1c'], [1, '#684a28']], true);
  fillRectGrad(ctx, X(0.84), 0, X(0.16), Y(0.66), [[0, '#684a28'], [1, '#3e2c1c']], true);

  circ(ctx, .90, .18, 24, '#cfa048'); circ(ctx, .90, .18, 19, '#f4ebd4');
  line(ctx, .90, .18, alt(3) ? .918 : .90, alt(3) ? .18 : .155, '#c43a34', 3);

  circ(ctx, .08, .44, 22, '#c89b44'); circ(ctx, .08, .44, 17, alt(6) ? '#f2c8c4' : '#d2eedd');
  line(ctx, .08, .44, alt(6) ? .096 : .067, .426, alt(6) ? '#c82e2e' : '#2a6f47', 2.6);

  circ(ctx, .90, .54, 20, '#c4953d');
  ctx.lineCap = 'round'; line(ctx, .90, .54, alt(8) ? .86 : .93, .49, '#f2d388', 5);

  fillRectGrad(ctx, 0, Y(0.64), CANVAS_W, Y(0.36), [[0, '#3a2a1e'], [1, '#1e1510']]);
  softShadow(ctx, X(0.18), Y(0.78), 34, 10, 0.4);
  circ(ctx, .18, .72, 28, '#d4a348'); circ(ctx, .18, .72, 11, alt(9) ? '#55c6ff' : '#3a291c');

  fillRectGrad(ctx, X(0.36), Y(0.68), 120, 82, [[0, '#ead8b2'], [1, '#bca378']]);
  box(ctx, .37, .69, .137, .12, null, '#6c5234', 2);
  if (alt(10)) txt(ctx, '✶', .44, .77, '#cf9e3e', 'bold 26px Georgia, serif');
  else { line(ctx, .42, .73, .46, .78, '#c43634', 3); line(ctx, .46, .73, .42, .78, '#c43634', 3); }

  fillRectGrad(ctx, X(0.69), Y(0.74), 76, 48, [[0, '#6e4524'], [1, '#3d2412']]);
  box(ctx, .69, .74, .10, .084, null, '#cfa048', 3);
  if (alt(11)) for (let c = 0; c < 6; c++) circ(ctx, .705 + c * .015, .745, 6, '#f5cb54');
  else box(ctx, .732, .76, .018, .028, '#e4b756');

  paintLantern(ctx, X(0.29), Y(0.87), 18, 24, alt(12) ? '#54e8a4' : '#ffbf54', '#5c401c', true);
  finishOilPlate(ctx, 0.34);
}

export const ACT2_HOURS = [
  {
    id: 3, act: 'ACT II · VOYAGES & GARDENS', title: 'Orient Steam Dining Car',
    subtitle: 'Mahogany Pullman Racing Past Alpine Peaks', timeBudget: 165,
    ambient: { candles: [{ x: 0.21, y: 0.52, s: 0.9 }], waterY: null, motes: 14 },
    diffs: [
      { id: 1, x: 0.50, y: 0.08, r: 0.048, label: 'Ceiling Globe', note: 'Pearl light → Jade glass', hint: 'Check illuminated glass globe top center.' },
      { id: 2, x: 0.14, y: 0.13, r: 0.05, label: 'Luggage Hatbox', note: 'Crimson → Teal ribbon', hint: 'Inspect hatbox on upper-left luggage rack.' },
      { id: 3, x: 0.30, y: 0.25, r: 0.048, label: 'Alpine Moon', note: 'Crescent → Full moon', hint: 'Look out left arched window above peaks.' },
      { id: 4, x: 0.72, y: 0.31, r: 0.05, label: 'Chalet Window', note: 'Lit lodge → Dark + Star', hint: 'Check alpine chalet through right window.' },
      { id: 5, x: 0.50, y: 0.34, r: 0.048, label: 'Curtain Tassel', note: 'Gold → Ruby bullion', hint: 'Examine tassel on central mahogany pillar.' },
      { id: 6, x: 0.93, y: 0.24, r: 0.046, label: 'Pillar Crest', note: 'Diamond → Sunburst ring', hint: 'Inspect brass marquetry on far-right pillar.' },
      { id: 7, x: 0.21, y: 0.52, r: 0.05, label: 'Table Lamp', note: 'Rose silk → Amber shade', hint: 'Compare pleated shade of left table lamp.' },
      { id: 8, x: 0.36, y: 0.65, r: 0.052, label: 'Silver Cloche', note: 'Closed dome → Lifted lid', hint: 'Look at domed silver cloche on left table.' },
      { id: 9, x: 0.63, y: 0.60, r: 0.05, label: 'Wine Goblets', note: 'Claret red → Gold vintage', hint: 'Check crystal wine glasses on right table.' },
      { id: 10, x: 0.79, y: 0.65, r: 0.05, label: 'Printed Menu', note: 'DINNER → EXPRESS header', hint: 'Read printed menu card on right table.' },
      { id: 11, x: 0.49, y: 0.72, r: 0.048, label: 'Pocket Watch', note: 'Closed case → Open dial', hint: 'Inspect gold pocket watch between tables.' },
      { id: 12, x: 0.08, y: 0.78, r: 0.052, label: 'Seat Crest', note: 'Gold fleur → Silver crest', hint: 'Look at crest on left burgundy velvet seat.' },
    ],
    draw: drawOrientExpress,
  },
  {
    id: 4, act: 'ACT II · VOYAGES & GARDENS', title: 'Moonlit Koi Conservatory',
    subtitle: 'Victorian Glass Dome & Lotus Pond', timeBudget: 165,
    ambient: { candles: [{ x: 0.13, y: 0.47, s: 0.95 }], waterY: 0.58, motes: 16 },
    diffs: [
      { id: 1, x: 0.50, y: 0.11, r: 0.048, label: 'Dome Oculus', note: 'Amber/Blue → Emerald/Rose', hint: 'Check stained-glass rosette top of dome.' },
      { id: 2, x: 0.21, y: 0.22, r: 0.05, label: 'Orchid Basket', note: 'Magenta → Ivory orchids', hint: 'Look at hanging orchid basket upper left.' },
      { id: 3, x: 0.74, y: 0.22, r: 0.048, label: 'Luna Moth', note: 'Seafoam → Golden moth', hint: 'Spot glowing moth upper-right glass pane.' },
      { id: 4, x: 0.88, y: 0.34, r: 0.048, label: 'Iron Boss', note: 'Brass rosette → Ruby glass', hint: 'Inspect circular ornament far-right rib.' },
      { id: 5, x: 0.13, y: 0.46, r: 0.05, label: 'Pagoda Lantern', note: 'Amber flame → Jade glow', hint: 'Check glowing light inside stone pagoda.' },
      { id: 6, x: 0.36, y: 0.35, r: 0.05, label: 'Willow Perch', note: 'Bluebird → Coral blossoms', hint: 'Look along arching willow branch above pond.' },
      { id: 7, x: 0.55, y: 0.46, r: 0.05, label: 'Bridge Finial', note: 'Brass orb → Pink lotus', hint: 'Examine ornament atop curved marble bridge.' },
      { id: 8, x: 0.76, y: 0.52, r: 0.05, label: 'Palm Bloom', note: 'Gold paradise → Purple iris', hint: 'Check exotic bloom cluster on right bank.' },
      { id: 9, x: 0.33, y: 0.72, r: 0.052, label: 'Darting Koi', note: 'Kohaku koi → Golden carp', hint: 'Observe swimming koi fish left pond.' },
      { id: 10, x: 0.61, y: 0.73, r: 0.052, label: 'Lotus Blooms', note: '2 Pink → 3 White lilies', hint: 'Count blossoms on right lily pads.' },
      { id: 11, x: 0.84, y: 0.78, r: 0.05, label: 'Stone Frog', note: 'Gold pebble → Tiny crown', hint: 'Inspect mossy stone frog lower-right parapet.' },
      { id: 12, x: 0.14, y: 0.86, r: 0.05, label: 'Parapet Crest', note: 'Gold seal → Mossy acanthus', hint: 'Look at medallion on lower-left pond wall.' },
    ],
    draw: drawKoiConservatory,
  },
  {
    id: 5, act: 'ACT II · VOYAGES & GARDENS', title: 'Sunken Coral Observatory',
    subtitle: 'Bronze Bathysphere Dome & Bioluminescent Reef', timeBudget: 165,
    ambient: { candles: [{ x: 0.29, y: 0.87, s: 0.85 }], waterY: null, motes: 18 },
    diffs: [
      { id: 1, x: 0.26, y: 0.17, r: 0.05, label: 'Jellyfish Glow', note: 'Cyan-violet → Coral-gold', hint: 'Watch drifting jellyfish upper-left dome.' },
      { id: 2, x: 0.56, y: 0.20, r: 0.052, label: 'Galleon Mast', note: 'Pennant → Bare topmast', hint: 'Inspect sunken galleon silhouette deep sea.' },
      { id: 3, x: 0.90, y: 0.18, r: 0.048, label: 'Wall Compass', note: 'North needle → East needle', hint: 'Read brass compass on upper-right hull.' },
      { id: 4, x: 0.71, y: 0.35, r: 0.05, label: 'Lanternfish', note: '4 Azure → 5 Amber fish', hint: 'Count glowing reef fish right of center.' },
      { id: 5, x: 0.42, y: 0.40, r: 0.05, label: 'Coral Fan', note: 'Crimson lace → Turquoise', hint: 'Check branching sea fan outside center dome.' },
      { id: 6, x: 0.08, y: 0.44, r: 0.048, label: 'Depth Gauge', note: 'Green safe → Red warning', hint: 'Look at pressure dial bolted left hull.' },
      { id: 7, x: 0.62, y: 0.56, r: 0.05, label: 'Seabed Clam', note: 'Open pearl → Gold starfish', hint: 'Inspect giant reef clam beyond lower rim.' },
      { id: 8, x: 0.89, y: 0.52, r: 0.05, label: 'Telegraph Arm', note: 'Ahead → Stop lever', hint: 'Check angle of brass telegraph handle right.' },
      { id: 9, x: 0.18, y: 0.72, r: 0.052, label: 'Diving Helmet', note: 'Dark grille → Sapphire glow', hint: 'Look at faceplate of copper diving helmet.' },
      { id: 10, x: 0.44, y: 0.75, r: 0.052, label: 'Nautical Chart', note: 'Red X → Gold compass rose', hint: 'Read parchment sea chart on center table.' },
      { id: 11, x: 0.74, y: 0.77, r: 0.052, label: 'Treasure Chest', note: 'Padlock → Spilling coins', hint: 'Check lid of barnacled chest lower right.' },
      { id: 12, x: 0.29, y: 0.87, r: 0.048, label: 'Floor Beacon', note: 'Amber → Emerald lantern', hint: 'Compare deck lantern near bottom center.' },
    ],
    draw: drawSunkenObservatory,
  },
];
