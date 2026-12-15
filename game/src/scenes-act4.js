// Act IV — Master Finale (3 Full-Bleed Oil Paintings, 16 Diffs each = 48 Semantic Alterations)
import {
  CANVAS_W, CANVAS_H, X, Y, circ, ell, poly, box, line, txt,
  fillRectGrad, glowHalo, lightShaft, softShadow,
  paintCloudBank, paintMoon, paintWoodBeam, paintStoneMasonry,
  paintWater, paintFoliage, paintLantern, paintBrassGear,
  paintBook, paintHeron, finishOilPlate,
} from './paint-kit.js';

function drawGalleonCabin(ctx, alt) {
  fillRectGrad(ctx, 0, 0, CANVAS_W, Y(0.40), [[0, '#101c36'], [0.65, '#20375c'], [1, '#3c5475']]);
  paintCloudBank(ctx, X(0.32), Y(0.18), 140, 34, 'rgba(176,196,226,0.45)', 'rgba(34,54,84,0.35)');
  paintMoon(ctx, X(0.28), Y(0.23), 16, 'rgba(235,244,255,0.52)', alt(2) ? 'crescent' : 'full');
  paintWater(ctx, X(0.16), Y(0.34), X(0.68), Y(0.18), '#1c3e58', '#11253a', '#d8e6f8', 12);

  if (!alt(3)) poly(ctx, [[.70,.34],[.73,.21],[.75,.34]], '#b8343a');
  else { glowHalo(ctx, X(0.72), Y(0.24), 28, '#ffe288', 'rgba(244,186,88,0.2)', 0.9); poly(ctx, [[.71,.34],[.72,.24],[.73,.34]], '#ede8dc'); }

  ctx.save(); ctx.fillStyle = '#472716'; ctx.beginPath(); ctx.rect(0, 0, CANVAS_W, Y(0.54));
  ctx.moveTo(X(0.20), Y(0.46)); ctx.lineTo(X(0.20), Y(0.21));
  ctx.quadraticCurveTo(X(0.50), Y(0.11), X(0.80), Y(0.21));
  ctx.lineTo(X(0.80), Y(0.46)); ctx.closePath(); ctx.fill('evenodd'); ctx.restore();
  for (const mx of [.35, .50, .65]) line(ctx, mx, .16, mx, .46, '#694022', 4);
  line(ctx, .20, .33, .80, .33, '#694022', 4);

  txt(ctx, alt(1) ? 'Ψ' : '♛', .50, .125, '#e5b856', 'bold 24px Georgia, serif');
  line(ctx, .50, .16, .50, .24, '#d4a348', 2.4);
  paintLantern(ctx, X(0.50), Y(0.28), 22, 30, alt(4) ? '#50e09c' : '#ffc254', '#7e5520', true);

  circ(ctx, .12, .37, 22, null, '#cfa048', 3);
  ell(ctx, .12, .36, 11, 18, '#d9343e', 0.2);
  ell(ctx, .112, .39, 7, 13, alt(5) ? '#44b868' : '#3a7ce0', 0.3);
  if (alt(5)) circ(ctx, .122, .315, 5, '#f5cb54');

  ctx.save(); ctx.translate(X(0.88), Y(0.38)); if (alt(6)) ctx.rotate(0.38);
  ctx.strokeStyle = '#8b562b'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.stroke();
  for (let s = 0; s < 8; s++) { const a = (s / 8) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 42, Math.sin(a) * 42); ctx.stroke(); }
  ctx.fillStyle = alt(6) ? '#dc3646' : '#e5b856'; ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  paintWoodBeam(ctx, 0, Y(0.46), CANVAS_W, 18, '#321b0f', '#58321c', '#744427');
  fillRectGrad(ctx, 0, Y(0.48), CANVAS_W, Y(0.52), [[0, '#361f13'], [1, '#1d100a']]);
  paintWoodBeam(ctx, X(0.22), Y(0.60), X(0.68), Y(0.32), '#3b2113', '#613922', '#7e4c2e');

  line(ctx, .08, .61, .18, .51, '#bcc6d0', 3.2); line(ctx, .18, .61, .08, .51, '#bcc6d0', 3.2);
  circ(ctx, .13, .56, 7, alt(7) ? '#3cd68e' : '#e0b352');

  circ(ctx, .36, .49, 20, '#e5bd60'); circ(ctx, .36, .49, 15, '#332015');
  for (let p = 0; p < (alt(8) ? 8 : 4); p++) {
    const a = (p / (alt(8) ? 8 : 4)) * Math.PI * 2;
    poly(ctx, [[.36,.49],[.36+Math.cos(a)*.018,.49+Math.sin(a)*.024],[.36+Math.cos(a+.25)*.007,.49+Math.sin(a+.25)*.009]], '#f5d47a');
  }

  box(ctx, .625, .45, .031, .009, '#cfa048'); box(ctx, .625, .53, .031, .009, '#cfa048');
  const sc = alt(9) ? '#4ba2eb' : '#f0c65a';
  poly(ctx, [[.628,.456],[.653,.456],[.64,.49]], sc); poly(ctx, [[.628,.528],[.653,.528],[.64,.492]], sc);

  fillRectGrad(ctx, X(0.27), Y(0.66), alt(10) ? 74 : 46, 13, [[0, '#f3ca6a'], [1, '#8c5e1a']]);

  box(ctx, .44, .61, .12, .074, null, 'rgba(206,232,248,0.65)', 2.5, 16);
  box(ctx, .46, .655, .07, .017, '#5c3820');
  poly(ctx, [[.475,.652],[.49,.62],[.505,.652]], alt(11) ? '#323a4a' : '#f2ead8');
  box(ctx, .49, .616, .013, .008, alt(11) ? '#3ad6b8' : '#d9363e');

  paintBook(ctx, X(0.64), Y(0.62), 78, 54, '#6a261e', '#e5bd60', 0.04);
  circ(ctx, .70, .675, 7, alt(12) ? '#3c7ae0' : '#d9323a');
  if (alt(12)) line(ctx, .67, .67, .72, .61, '#f5f0e2', 3);

  circ(ctx, .86, .68, 18, alt(13) ? '#e89d3c' : '#9c1c2c');
  circ(ctx, .86, .635, alt(13) ? 8 : 5, '#e2eef6');

  fillRectGrad(ctx, X(0.06), Y(0.74), 124, 96, alt(14) ? [[0, '#2a8486'], [1, '#184b4d']] : [[0, '#8f1b2b'], [1, '#520c16']]);
  box(ctx, .07, .755, .14, .135, null, '#e4ba58', 2.5);

  fillRectGrad(ctx, X(0.32), Y(0.78), 160, 84, [[0, '#efe1be'], [1, '#cbb283']]);
  if (alt(15)) for (let g = 1; g <= 3; g++) line(ctx, .33, .78 + g * .032, .52, .78 + g * .032, '#b48236', 1.4);
  else { ctx.strokeStyle = '#3a6672'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(X(0.36), Y(0.85)); ctx.bezierCurveTo(X(0.40), Y(0.80), X(0.45), Y(0.89), X(0.49), Y(0.83)); ctx.stroke(); }

  paintLantern(ctx, X(0.76), Y(0.85), 24, 34, alt(16) ? '#50e4a0' : '#ffbd52', '#7d551e', true);
  finishOilPlate(ctx, 0.34);
}

function drawBotanicalGlasshouse(ctx, alt) {
  fillRectGrad(ctx, 0, 0, CANVAS_W, Y(0.62), [[0, '#4e6c94'], [0.45, '#9d8ca0'], [0.85, '#eba68a'], [1, '#f4cf9c']]);
  ctx.strokeStyle = '#3a544a'; ctx.lineWidth = 4;
  for (const r of [.24, .40, .56]) { ctx.beginPath(); ctx.ellipse(X(0.50), Y(0.56), X(r), Y(0.50), 0, Math.PI, 0); ctx.stroke(); }
  lightShaft(ctx, X(0.50), Y(0.14), X(0.50), Y(0.76), 110, 260, 'rgba(255,228,168,0.45)', 0.16);

  circ(ctx, .50, .12, 42, '#2d4440');
  for (let s = 0; s < 8; s++) {
    const a = (s / 8) * Math.PI * 2;
    circ(ctx, .50 + Math.cos(a) * .031, .12 + Math.sin(a) * .042, 9, alt(1) ? (s % 2 ? '#b85094' : '#e87358') : (s % 2 ? '#f5cf5e' : '#f09c44'));
  }

  line(ctx, .22, .22, .22, .11, '#4f625c', 3);
  if (alt(2)) circ(ctx, .22, .12, 10, '#f2c34f');
  else poly(ctx, [[.19,.12],[.26,.12],[.24,.14]], '#6da68e');
  circ(ctx, .78, .16, 12, alt(3) ? '#42cc86' : '#dfb352');

  paintFoliage(ctx, X(0.12), Y(0.45), 86, 68, ['#285c3d', '#3e7d52', '#1c422b'], 2);
  paintFoliage(ctx, X(0.86), Y(0.45), 92, 72, ['#285c3d', '#3e7d52', '#1c422b'], 5);
  line(ctx, .14, .18, .14, .30, '#5c4228', 2);
  paintFoliage(ctx, X(0.14), Y(0.34), 32, 22, alt(4) ? ['#5894eb', '#84b8ff', '#2d5c3b'] : ['#eb5c8c', '#f598b8', '#2d5c3b'], 1);

  box(ctx, .32, .24, .074, .11, null, '#e5bc5e', 2, 24);
  line(ctx, .36, .24, .36, .35, '#e5bc5e', 2);
  ell(ctx, .36, .31, 10, 7, alt(5) ? '#4498eb' : '#f5d24e', -0.2);

  paintFoliage(ctx, X(0.65), Y(0.31), 38, 28, alt(6) ? ['#f2cb4e', '#ffe484', '#2e633f'] : ['#eb4e58', '#f5888e', '#2e633f'], 4);
  fillRectGrad(ctx, X(0.83), Y(0.28), 72, 76, [[0, '#5a3a20'], [1, '#3b2412']]);
  box(ctx, .84, .295, .074, .10, '#f2e8d2');
  ell(ctx, .868, .345, 11, 8, alt(7) ? '#eb7e2e' : '#3a8ae8', -0.4);
  ell(ctx, .888, .345, 11, 8, alt(7) ? '#eb7e2e' : '#3a8ae8', 0.4);

  fillRectGrad(ctx, 0, Y(0.60), CANVAS_W, Y(0.40), [[0, '#d8ccb4'], [1, '#9c8f78']]);
  ell(ctx, .50, .60, 120, 30, '#b9ae98');
  paintWater(ctx, X(0.36), Y(0.57), X(0.28), Y(0.06), '#3d8ea6', '#286478', '#b8f0f6', 6);
  paintHeron(ctx, X(0.50), Y(0.49), 1.15, alt(8), 1);
  if (alt(8)) {
    ctx.strokeStyle = '#bceefc'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(X(0.50), Y(0.46)); ctx.quadraticCurveTo(X(0.46), Y(0.42), X(0.43), Y(0.58)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(X(0.50), Y(0.46)); ctx.quadraticCurveTo(X(0.54), Y(0.42), X(0.57), Y(0.58)); ctx.stroke();
  }

  fillRectGrad(ctx, X(0.11), Y(0.57), 44, 54, [[0, '#eee9dc'], [1, '#4c78b4']]);
  paintFoliage(ctx, X(0.14), Y(0.53), 24, 16, alt(9) ? ['#f7f3e6', '#ded9ca', '#396b45'] : ['#df4452', '#f2828a', '#396b45'], 2);
  paintWoodBeam(ctx, X(0.79), Y(0.57), 58, 54, '#3a2214', '#5c3822', '#7a4b2d');
  paintFoliage(ctx, X(0.83), Y(0.53), 30, 22, alt(10) ? ['#d43652', '#f06e84', '#2e633f'] : ['#8c54d4', '#b88cf0', '#2e633f'], 6);

  fillRectGrad(ctx, X(0.25), Y(0.64), 62, 40, [[0, '#e8dfd0'], [1, '#aba192']]);
  txt(ctx, alt(11) ? 'VI' : 'IV', .29, .685, '#4b4032', 'bold 16px Georgia, serif');
  fillRectGrad(ctx, X(0.63), Y(0.65), 76, 34, [[0, '#ebbf5e'], [1, '#9e7424']]);
  txt(ctx, alt(12) ? 'ROSA' : 'FLORA', .68, .688, '#2d1c0e', 'bold 12px Georgia, serif');

  box(ctx, .12, .81, .06, .066, alt(13) ? '#c86a3a' : '#dcae4c', null, 1, 6);
  line(ctx, .18, .84, .22, .78, alt(13) ? '#c86a3a' : '#dcae4c', 4);
  if (alt(13)) box(ctx, .12, .835, .06, .014, '#3ad68a');

  poly(ctx, [[.39,.80],[.43,.85],[.39,.90],[.35,.85]], alt(14) ? '#c83446' : '#2e986e');
  box(ctx, .56, .88, .08, .02, '#6c4926');
  box(ctx, .57, .79, .058, .09, null, 'rgba(220,242,255,0.65)', 2, 20);
  ell(ctx, .60, .855, 9, 13, alt(15) ? '#3ce092' : '#f2c44c');

  paintWoodBeam(ctx, X(0.76), Y(0.84), 120, 44, '#362216', '#5e3d28', '#7d5237');
  box(ctx, .775, .805, .134, .038, alt(16) ? '#8e1c2e' : '#5f8c6e');
  finishOilPlate(ctx, 0.30);
}

function drawMidnightBelfry(ctx, alt) {
  paintStoneMasonry(ctx, 0, 0, CANVAS_W, Y(0.74), 8, 7, '#342c2a', '#26201f');
  fillRectGrad(ctx, X(0.36), Y(0.04), X(0.28), Y(0.16), [[0, '#101830'], [1, '#24355a']]);
  lightShaft(ctx, X(0.50), Y(0.16), X(0.34), Y(0.76), 140, 290, 'rgba(154,188,244,0.34)', 0.16);
  paintMoon(ctx, alt(2) ? X(0.45) : X(0.55), Y(0.105), 14, 'rgba(220,236,255,0.45)', alt(2) ? 'crescent' : 'full');

  fillRectGrad(ctx, X(0.75), Y(0.09), 96, 108, [[0, '#121d38'], [1, '#25395c']]);
  lightShaft(ctx, X(0.82), Y(0.22), X(0.64), Y(0.75), 95, 210, 'rgba(154,188,244,0.28)', 0.14);
  const bc = alt(3) ? '#4ee8a2' : '#ffd264';
  glowHalo(ctx, X(0.82), Y(0.17), 34, bc, 'rgba(244,196,96,0.16)', 0.85);
  box(ctx, .81, .18, .018, .08, '#4e5466'); circ(ctx, .82, .17, 7, bc);

  ell(ctx, .17, .14, 16, 22, '#6c492a');
  const ec = alt(1) ? '#55b4ff' : '#f2b846';
  circ(ctx, .162, .125, 3.4, ec); circ(ctx, .178, .125, 3.4, ec);

  ctx.save(); ctx.translate(X(0.29), Y(0.24)); if (alt(4)) ctx.rotate(-0.28);
  const bGr = ctx.createLinearGradient(-24, 0, 24, 0);
  bGr.addColorStop(0, '#785426'); bGr.addColorStop(0.4, '#e6b85e'); bGr.addColorStop(1, '#583c19');
  ctx.fillStyle = bGr; ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(16, 0); ctx.lineTo(26, 44); ctx.lineTo(-26, 44); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a2614'; ctx.beginPath(); ctx.arc(0, 46, 6, 0, Math.PI * 2); ctx.fill(); ctx.restore();

  poly(ctx, [[.73,.25],[.77,.25],[.79,.35],[.71,.35]], '#a87d36');
  line(ctx, .67, .35, alt(5) ? .72 : .68, alt(5) ? .31 : .25, '#e5bd60', 4);
  circ(ctx, alt(5) ? .72 : .68, alt(5) ? .31 : .25, 7, '#f2cc6c');

  glowHalo(ctx, X(0.50), Y(0.44), 156, 'rgba(255,228,154,0.42)', 'rgba(218,162,76,0.12)', 0.9);
  circ(ctx, .50, .44, 98, '#f6ebd0', '#6c4920', 7);
  circ(ctx, .50, .44, 72, null, 'rgba(130,96,42,0.45)', 1.5);
  for (let h = 0; h < 12; h++) {
    const a = (h / 12) * Math.PI * 2 - Math.PI / 2;
    line(ctx, .50 + Math.cos(a) * .10, .44 + Math.sin(a) * .115, .50 + Math.cos(a) * .118, .44 + Math.sin(a) * .134, '#3b2614', 3);
  }
  txt(ctx, 'XII', .50, .358, '#4b3019', 'bold 11px Georgia, serif');
  txt(ctx, 'VI', .50, .534, '#4b3019', 'bold 11px Georgia, serif');
  txt(ctx, 'IX', .412, .446, '#4b3019', 'bold 11px Georgia, serif');
  txt(ctx, 'III', .588, .446, '#4b3019', 'bold 11px Georgia, serif');
  ctx.lineCap = 'round';
  if (alt(6)) { line(ctx, .50, .44, .50, .324, '#2d1c10', 5); line(ctx, .50, .44, .50, .359, '#2d1c10', 5); }
  else { line(ctx, .50, .44, .468, .331, '#2d1c10', 5); line(ctx, .50, .44, .489, .355, '#2d1c10', 5); }

  line(ctx, .12, .24, .12, .43, '#c8aa78', 5);
  poly(ctx, [[.106,.42],[.134,.42],[.14,.48],[.10,.48]], alt(7) ? '#3a7ce0' : '#c6323e');

  paintBrassGear(ctx, X(0.86), Y(0.48), 44, 12, '#f0c76e', '#7e5519', 0.25);
  if (alt(8)) { circ(ctx, .86, .48, 10, '#da3444'); paintBrassGear(ctx, X(0.81), Y(0.54), 18, 8, '#f5d47a', '#8c5e1c', 0.4); }

  box(ctx, .07, .61, .084, .024, '#5a636e');
  box(ctx, alt(9) ? .115 : .08, .60, .028, .035, '#cfd6de');

  ell(ctx, .87, .68, 22, 16, '#73695e');
  circ(ctx, .855, .69, 7, alt(10) ? '#e03444' : '#e5b854');

  paintWoodBeam(ctx, 0, Y(0.73), CANVAS_W, Y(0.27), '#2d1a0f', '#4e2e1b', '#6d4328');
  paintBrassGear(ctx, X(0.28), Y(0.66), 24, 10, '#e5b85a', '#7c5319', 0.1);
  paintBrassGear(ctx, X(0.30), Y(0.64), 18, 8, '#f0ca6c', '#84591c', 0.5);
  if (alt(11)) paintBrassGear(ctx, X(0.26), Y(0.62), 14, 8, '#f7d882', '#946622', 0.2);

  glowHalo(ctx, X(0.70), Y(0.69), 92, 'rgba(255,204,104,0.32)', 'rgba(232,140,48,0.08)', 0.9);
  paintLantern(ctx, X(0.70), Y(0.66), 26, 36, alt(12) ? '#84d8ff' : '#ffbe4e', '#69471c', true);
  circ(ctx, .18, .84, 17, '#c8683a'); line(ctx, .18, .825, alt(13) ? .13 : .23, .79, '#df8a54', 4);
  paintBook(ctx, X(0.36), Y(0.78), 86, 56, '#efe2c4', '#b89448', -0.02);
  circ(ctx, .43, .84, 8, alt(14) ? '#e5b546' : '#c82e38');

  line(ctx, .58, .75, .58, .80, '#d4a348', 2);
  circ(ctx, .58, .82, 16, alt(15) ? '#e5b854' : '#ced6e0'); circ(ctx, .58, .82, 4, '#2d1c10');

  fillRectGrad(ctx, X(0.71), Y(0.81), 108, 38, [[0, '#ebbf5e'], [1, '#9a7022']]);
  txt(ctx, alt(16) ? 'MIDNIGHT' : 'XII · BELFRY', .78, .855, '#2a190d', 'bold 12px Georgia, serif');
  finishOilPlate(ctx, 0.34);
}

export const ACT4_HOURS = [
  {
    id: 9, act: 'ACT IV · MASTER FINALE', title: "Captain's Galleon Stern Cabin",
    subtitle: 'Leaded Transom Windows & Moonlit Sea', timeBudget: 195,
    ambient: { candles: [{ x: 0.50, y: 0.28, s: 1.0 }, { x: 0.76, y: 0.85, s: 0.9 }], waterY: 0.42, motes: 18 },
    diffs: [
      { id: 1, x: 0.50, y: 0.11, r: 0.045, label: 'Stern Arch Crest', note: 'Gold crown → Trident', hint: 'Check carved emblem centered above transom.' },
      { id: 2, x: 0.28, y: 0.23, r: 0.045, label: 'Transom Moon', note: 'Full moon → Crescent', hint: 'Look through left leaded window above waves.' },
      { id: 3, x: 0.72, y: 0.25, r: 0.045, label: 'Ocean Horizon', note: 'Red sail → Beacon light', hint: 'Peer through right leaded window at horizon.' },
      { id: 4, x: 0.50, y: 0.28, r: 0.046, label: 'Gimbal Lamp', note: 'Amber → Emerald chimney', hint: 'Inspect hanging brass gimbal lamp center.' },
      { id: 5, x: 0.12, y: 0.36, r: 0.048, label: 'Cabin Parrot', note: 'Blue tail → Gold crest', hint: 'Examine scarlet macaw on left brass perch.' },
      { id: 6, x: 0.88, y: 0.38, r: 0.05, label: "Ship's Wheel", note: 'Brass hub → Ruby + turn', hint: 'Check oak-and-brass helm wheel right wall.' },
      { id: 7, x: 0.13, y: 0.56, r: 0.046, label: 'Crossed Cutlass', note: 'Brass guard → Emerald', hint: 'Look at crossed naval cutlasses left wall.' },
      { id: 8, x: 0.36, y: 0.49, r: 0.046, label: 'Compass Rose', note: '4-Point → 8-Point star', hint: 'Count points on brass compass rose on sill.' },
      { id: 9, x: 0.64, y: 0.49, r: 0.046, label: 'Sandglass Bulb', note: 'Gold sand → Cobalt sand', hint: 'Compare sand inside brass hourglass right.' },
      { id: 10, x: 0.31, y: 0.67, r: 0.046, label: 'Brass Spyglass', note: 'Retracted → Extended', hint: 'Measure length of brass telescope left.' },
      { id: 11, x: 0.50, y: 0.65, r: 0.046, label: 'Ship-in-Bottle', note: 'Red flag → Teal + dark', hint: 'Look inside glass bottle centered on table.' },
      { id: 12, x: 0.69, y: 0.66, r: 0.046, label: 'Captain Logbook', note: 'Red seal → Blue + Quill', hint: 'Inspect wax seal on leather logbook right.' },
      { id: 13, x: 0.86, y: 0.67, r: 0.046, label: 'Wine Decanter', note: 'Ruby wine → Amber rum', hint: 'Check crystal decanter near right edge.' },
      { id: 14, x: 0.14, y: 0.82, r: 0.05, label: "Captain's Chair", note: 'Burgundy → Teal velvet', hint: 'Observe upholstered chair lower left.' },
      { id: 15, x: 0.43, y: 0.84, r: 0.048, label: 'Rolled Sea Map', note: 'Sea serpent → Gold grid', hint: 'Examine unrolled chart lower center edge.' },
      { id: 16, x: 0.76, y: 0.85, r: 0.046, label: 'Deck Lantern', note: 'Amber → Emerald glow', hint: 'Check heavy brass floor lantern lower right.' },
    ],
    draw: drawGalleonCabin,
  },
  {
    id: 10, act: 'ACT IV · MASTER FINALE', title: 'Royal Botanical Glasshouse',
    subtitle: 'Vaulted Crystal Atrium & Bronze Crane Fountain', timeBudget: 195,
    ambient: { candles: [], waterY: 0.59, motes: 20 },
    diffs: [
      { id: 1, x: 0.50, y: 0.12, r: 0.048, label: 'Sunwheel Oculus', note: 'Gold rays → Dawn violet', hint: 'Look up at stained-glass circular oculus.' },
      { id: 2, x: 0.22, y: 0.14, r: 0.046, label: 'Dome Spire', note: 'Weathervane → Golden orb', hint: 'Spot spire beyond upper-left glass panes.' },
      { id: 3, x: 0.78, y: 0.16, r: 0.046, label: 'Iron Arch Boss', note: 'Brass boss → Emerald', hint: 'Inspect circular ornament upper-right rib.' },
      { id: 4, x: 0.14, y: 0.34, r: 0.048, label: 'Hanging Fern', note: 'Pink fuchsia → Blue bells', hint: 'Check flowers in left hanging fern basket.' },
      { id: 5, x: 0.36, y: 0.30, r: 0.048, label: 'Songbird Cage', note: 'Canary yellow → Bluebird', hint: 'Look inside gilded hanging birdcage mid-left.' },
      { id: 6, x: 0.65, y: 0.31, r: 0.048, label: 'Hibiscus Hedge', note: 'Coral blooms → Gold', hint: 'Compare tropical blossoms mid-right.' },
      { id: 7, x: 0.88, y: 0.34, r: 0.048, label: 'Butterfly Frame', note: 'Morpho blue → Monarch', hint: 'Inspect framed butterfly on right pillar.' },
      { id: 8, x: 0.50, y: 0.49, r: 0.05, label: 'Bronze Crane', note: 'Still wing → Spraying', hint: 'Watch bronze crane sculpture in fountain.' },
      { id: 9, x: 0.14, y: 0.55, r: 0.048, label: 'Delft Urn', note: 'Red tulips → White lilies', hint: 'Examine porcelain urn flowers mid-left.' },
      { id: 10, x: 0.83, y: 0.55, r: 0.048, label: 'Orchid Stand', note: 'Violet → Crimson orchids', hint: 'Compare potted orchid blossoms right stand.' },
      { id: 11, x: 0.29, y: 0.67, r: 0.046, label: 'Marble Plinth', note: 'Numeral IV → Numeral VI', hint: 'Read Roman numeral on left marble plinth.' },
      { id: 12, x: 0.68, y: 0.68, r: 0.046, label: 'Latin Plaque', note: 'FLORA → ROSA plaque', hint: 'Read brass botanical plaque right of pool.' },
      { id: 13, x: 0.16, y: 0.83, r: 0.048, label: 'Watering Can', note: 'Brass → Copper + Ribbon', hint: 'Inspect long-spout watering can lower left.' },
      { id: 14, x: 0.39, y: 0.85, r: 0.048, label: 'Mosaic Border', note: 'Emerald → Ruby diamond', hint: 'Look at inlaid diamond tile foreground floor.' },
      { id: 15, x: 0.60, y: 0.85, r: 0.048, label: 'Cloche Beetle', note: 'Gold scarab → Jade', hint: 'Check inside glass specimen dome lower right.' },
      { id: 16, x: 0.84, y: 0.83, r: 0.048, label: 'Bench Cushion', note: 'Sage green → Burgundy', hint: 'Compare cushion on far-right garden bench.' },
    ],
    draw: drawBotanicalGlasshouse,
  },
  {
    id: 11, act: 'ACT IV · MASTER FINALE', title: 'Midnight Clocktower Belfry',
    subtitle: 'Luminous Belfry Clockface & Bronze Bells', timeBudget: 195,
    ambient: { candles: [{ x: 0.70, y: 0.66, s: 1.0 }], waterY: null, motes: 22 },
    diffs: [
      { id: 1, x: 0.17, y: 0.14, r: 0.046, label: 'Owl Finial', note: 'Amber eyes → Sapphire', hint: 'Inspect carved oak owl corbel high left.' },
      { id: 2, x: 0.50, y: 0.11, r: 0.046, label: 'Belfry Moon', note: 'Full right → Crescent left', hint: 'Glance through upper stone louver opening.' },
      { id: 3, x: 0.82, y: 0.17, r: 0.046, label: 'Harbor Beacon', note: 'Gold beam → Emerald', hint: 'Look through right louver at harbor beacon.' },
      { id: 4, x: 0.29, y: 0.28, r: 0.048, label: 'Bronze Bell', note: 'Still bell → Swung tilt', hint: 'Observe suspended bronze bell upper left.' },
      { id: 5, x: 0.72, y: 0.30, r: 0.048, label: 'Chime Hammer', note: 'Poised up → Striking rim', hint: 'Check brass striking hammer next to bell.' },
      { id: 6, x: 0.50, y: 0.44, r: 0.056, label: 'Belfry Dial', note: '11:55 → 12:00 Midnight', hint: 'Read giant hands of frosted clockface.' },
      { id: 7, x: 0.12, y: 0.44, r: 0.048, label: 'Bell Rope Tassel', note: 'Crimson → Blue tassel', hint: 'Examine braided hemp bell-pull on left.' },
      { id: 8, x: 0.86, y: 0.48, r: 0.05, label: 'Drive Gears', note: 'Brass → Ruby + Pinion', hint: 'Inspect interlocking brass gears mid-right.' },
      { id: 9, x: 0.12, y: 0.63, r: 0.046, label: 'Iron Latch Bolt', note: 'Unlatched → Locked', hint: 'Check heavy iron shutter bolt lower left.' },
      { id: 10, x: 0.87, y: 0.68, r: 0.046, label: 'Gargoyle Sill', note: 'Brass ring → Ruby orb', hint: 'Look at stone gargoyle item on right sill.' },
      { id: 11, x: 0.28, y: 0.65, r: 0.048, label: 'Spare Cogwheels', note: '2 Cogs → 3 Stacked cogs', hint: 'Count bronze cogwheels leaning left.' },
      { id: 12, x: 0.70, y: 0.66, r: 0.048, label: 'Watchman Lamp', note: 'Amber → Blue oil glow', hint: 'Compare flame inside watchman brass lantern.' },
      { id: 13, x: 0.18, y: 0.83, r: 0.048, label: 'Copper Oil Can', note: 'Spout right → Spout left', hint: 'Notice copper oiler spout angle lower left.' },
      { id: 14, x: 0.42, y: 0.83, r: 0.048, label: 'Watch Ledger', note: 'Red seal → Gold stamp', hint: 'Examine open belfry logbook on beam.' },
      { id: 15, x: 0.58, y: 0.82, r: 0.048, label: 'Pocket Watch', note: 'Silver → Brass hunter', hint: 'Inspect pocket watch hanging lower center.' },
      { id: 16, x: 0.78, y: 0.85, r: 0.048, label: 'Belfry Plaque', note: 'XII · BELFRY → MIDNIGHT', hint: 'Read engraved brass plaque lower right.' },
    ],
    draw: drawMidnightBelfry,
  },
];
