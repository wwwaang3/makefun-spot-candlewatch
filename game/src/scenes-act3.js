// Act III — Grand Palaces (3 Full-Bleed Oil Paintings, 14 Diffs each = 42 Semantic Alterations)
import {
  CANVAS_W, CANVAS_H, X, Y, circ, ell, poly, box, line, txt,
  fillRectGrad, glowHalo, lightShaft, softShadow,
  paintMoon, paintWoodBeam, paintStoneMasonry, paintWater,
  paintFoliage, paintLantern, paintCandle, paintBook, finishOilPlate,
} from './paint-kit.js';

function drawWovenBazaar(ctx, alt) {
  fillRectGrad(ctx, 0, 0, CANVAS_W, Y(0.55), [[0, '#121a3a'], [0.6, '#21305e'], [1, '#47436b']]);
  for (let i = 0; i < 20; i++) circ(ctx, ((i * 89 + 41) % 520 + 120) / CANVAS_W, ((i * 37 + 19) % 160 + 20) / CANVAS_H, 1.5, 'rgba(255,244,210,0.72)');
  paintMoon(ctx, alt(1) ? X(0.54) : X(0.46), Y(0.115), 16, 'rgba(255,232,168,0.52)', 'crescent');
  if (alt(1)) txt(ctx, '✦', .45, .13, '#fff5cf', '15px Georgia, serif');

  ctx.save(); ctx.fillStyle = '#6f4c35'; ctx.beginPath(); ctx.rect(0, 0, CANVAS_W, Y(0.66));
  ctx.moveTo(X(0.24), Y(0.66)); ctx.lineTo(X(0.24), Y(0.36));
  ctx.arc(X(0.50), Y(0.34), X(0.27), Math.PI * 0.9, Math.PI * 0.1, false);
  ctx.lineTo(X(0.76), Y(0.66)); ctx.closePath(); ctx.fill('evenodd'); ctx.restore();
  ctx.strokeStyle = '#d4a34a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(X(0.50), Y(0.34), X(0.27), Math.PI * 0.9, Math.PI * 0.1, false); ctx.stroke();

  circ(ctx, .32, .15, 18, alt(2) ? '#3bd6c2' : '#3560b8', '#f2cc6c', 2.5);
  fillRectGrad(ctx, X(0.61), Y(0.105), 100, 48, [[0, '#23446c'], [1, '#18304d']]);
  box(ctx, .615, .11, .128, .068, null, alt(3) ? '#4ad48f' : '#e6bd5c', 3);
  txt(ctx, '✦ BAZAAR ✦', .68, .152, '#f6e8c8', 'bold 11px Georgia, serif');

  line(ctx, .50, .08, .50, .22, '#5e401d', 2);
  paintLantern(ctx, X(0.50), Y(0.27), 28, 38, alt(4) ? '#f05468' : '#ffbe4e', '#8e6224', true);
  paintLantern(ctx, X(0.36), Y(0.29), 18, 24, '#ffd276', '#7d561e', true);
  paintLantern(ctx, X(0.64), Y(0.29), 18, 24, '#ffd276', '#7d561e', true);

  fillRectGrad(ctx, X(0.06), Y(0.14), 84, 130, [[0, '#8e242e'], [1, '#58151d']]);
  box(ctx, .068, .15, .095, .20, null, '#e5bd60', 2);
  for (let d = 0; d < 3; d++) {
    const dy = .20 + d * .055;
    poly(ctx, [[.12,dy-.016],[.145,dy],[.12,dy+.016],[.095,dy]], alt(5) ? '#f2c754' : '#e65a48');
  }

  box(ctx, .83, .33, .04, .014, '#c89b44');
  if (!alt(6)) paintCandle(ctx, X(0.85), Y(0.295), 9, 24);
  else { paintCandle(ctx, X(0.835), Y(0.295), 8, 22); paintCandle(ctx, X(0.865), Y(0.295), 8, 22); }

  paintStoneMasonry(ctx, 0, Y(0.56), CANVAS_W, Y(0.44), 5, 8, '#987256', '#7c5c45');
  fillRectGrad(ctx, X(0.40), Y(0.45), X(0.20), Y(0.10), [[0, '#d9c6a4'], [1, '#8c765a']]);
  paintWater(ctx, X(0.42), Y(0.46), X(0.16), Y(0.06), '#2a7992', '#1d5669', '#8ce4f0', 6);
  if (alt(9)) for (let p = 0; p < 6; p++) circ(ctx, .44 + p * .024, .48 + (p % 2) * .015, 4, '#f27294');

  paintWoodBeam(ctx, X(0.205), Y(0.505), 9, 76, '#3a2214', '#633c23', '#7f4e2e', true);
  box(ctx, .185, .50, .052, .01, '#cfa048');
  poly(ctx, [[.204,.505],[.176,.538],[.198,.538]], '#594436');
  ell(ctx, .22, .485, 13, 18, '#7f624d', 0.25);
  ell(ctx, .212, .49, 8, 12, '#a8876d', 0.25);
  circ(ctx, .225, .445, 9.5, alt(7) ? '#2db57d' : '#b82834');
  poly(ctx, [[.233,.443],[.252,.45],[.235,.456]], '#e6be60');
  if (alt(7)) line(ctx, .222, .43, .206, .398, '#f5d26a', 2.6);

  softShadow(ctx, X(0.78), Y(0.56), 24, 7, 0.32);
  ell(ctx, .78, .51, 22, 26, '#e2a34c');
  line(ctx, .805, .51, .828, .48, '#d49a40', 3.5);
  box(ctx, .735, .55, .09, .012, '#cfa048');
  if (alt(8)) paintFoliage(ctx, X(0.78), Y(0.45), 14, 10, ['#48b874', '#72d896', '#2c824e'], 2);
  else circ(ctx, .78, .455, 5, '#f2ca6b');

  fillRectGrad(ctx, X(0.28), Y(0.74), X(0.44), Y(0.23), [[0, '#8f1f2b'], [1, '#58111a']]);
  box(ctx, .30, .755, .40, .19, null, '#e4bc62', 3);
  for (let f = 0; f < 10; f++) line(ctx, .265, .75 + f * .022, .28, .75 + f * .022, '#e6cf9c', 2);
  for (let f = 0; f < 10; f++) line(ctx, .72, .75 + f * .022, .735, .75 + f * .022, '#e6cf9c', 2);
  poly(ctx, [[.50,.78],[.58,.85],[.50,.92],[.42,.85]], alt(13) ? '#e0a238' : '#efe3c6');

  for (const [bx, col] of [[.30, alt(10) ? '#c83434' : '#e8ad2e'], [.38, alt(10) ? '#e8ad2e' : '#c83434']]) {
    ctx.fillStyle = '#cfa149'; ctx.beginPath(); ctx.arc(X(bx), Y(0.69), 24, 0, Math.PI); ctx.fill();
    poly(ctx, [[bx-.029,.69],[bx,.635],[bx+.029,.69]], col);
  }

  const tc = alt(11) ? '#349c76' : '#2f60a8';
  ell(ctx, .64, .70, 30, 10, tc); poly(ctx, [[.605,.695],[.64,.615],[.675,.695]], tc); circ(ctx, .64, .615, 5, '#f2cc6c');

  fillRectGrad(ctx, X(0.08), Y(0.70), 96, 54, alt(12) ? [[0, '#2c9496'], [1, '#195458']] : [[0, '#78346e'], [1, '#461b40']]);
  box(ctx, .09, .71, .105, .07, null, '#ecc56c', 2);
  paintLantern(ctx, X(0.85), Y(0.80), 26, 36, alt(14) ? '#54d0f5' : '#ffaa44', '#7e5620', true);
  finishOilPlate(ctx, 0.34);
}

function drawOperaRoyalBox(ctx, alt) {
  fillRectGrad(ctx, 0, 0, CANVAS_W, Y(0.64), [[0, '#1c1118'], [0.55, '#2b1926'], [1, '#191321']]);
  fillRectGrad(ctx, X(0.24), Y(0.14), X(0.52), Y(0.42), [[0, '#182448'], [0.6, '#2b3e6c'], [1, '#4d5d82']]);
  lightShaft(ctx, X(0.29), Y(0.14), X(0.39), Y(0.52), 44, 150, alt(2) ? '#ffd26a' : '#8ac6ff', 0.24);

  box(ctx, .45, .36, .16, .19, '#252942'); box(ctx, .51, .29, .06, .14, '#252942');
  poly(ctx, [[.505,.29],[.54,.24],[.575,.29]], '#252942');
  line(ctx, .54, .24, .54, .20, '#cfa048', 2);
  poly(ctx, [[.54,.20],[.585,.215],[.54,.23]], alt(3) ? '#f0c44d' : '#c82e3b');

  for (let f = 0; f < (alt(14) ? 4 : 3); f++) {
    const fx = alt(14) ? .39 + f * .072 : .42 + f * .08;
    glowHalo(ctx, X(fx), Y(0.48), 22, '#ffd878', 'rgba(240,160,54,0.2)', 0.8);
    ctx.fillStyle = '#e8ba58'; ctx.beginPath(); ctx.arc(X(fx), Y(0.48), 7, Math.PI, 0); ctx.fill();
  }

  fillRectGrad(ctx, X(0.65), Y(0.14), X(0.11), Y(0.42), [[0, '#8c1a28'], [1, '#4b0b14']]);
  if (alt(4)) circ(ctx, .68, .26, 12, '#e5bc5e');
  else { ctx.strokeStyle = '#e5bc5e'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(X(0.65), Y(0.20)); ctx.quadraticCurveTo(X(0.70), Y(0.28), X(0.76), Y(0.24)); ctx.stroke(); }

  const chc = alt(1) ? '#7ad2ff' : '#ffe28c';
  glowHalo(ctx, X(0.50), Y(0.10), 68, chc, 'rgba(244,194,96,0.16)', 0.72);
  line(ctx, .50, 0, .50, .06, '#d9ac4c', 2.5);
  for (const [cw, cy] of [[42,.065],[68,.10],[34,.135]]) {
    ell(ctx, .50, cy, cw, 8, null, 0, '#e6c268', 2);
    for (let k = -2; k <= 2; k++) circ(ctx, .50 + (k * cw * 0.42) / CANVAS_W, cy - .007, 3.6, chc);
  }

  fillRectGrad(ctx, 0, 0, X(0.22), Y(0.64), [[0, '#6b1421'], [1, '#3b0911']]);
  fillRectGrad(ctx, X(0.78), 0, X(0.22), Y(0.64), [[0, '#6b1421'], [1, '#3b0911']]);
  box(ctx, .11, .30, .053, .012, '#cfa048');
  for (const sx of (alt(5) ? [.116,.138,.160] : [.122,.152])) paintCandle(ctx, X(sx), Y(0.27), 7, 19);

  ell(ctx, .87, .29, 20, 26, '#d9ac4c'); ell(ctx, .87, .29, 15, 21, alt(6) ? '#2e8867' : '#3a222b'); circ(ctx, .87, .28, 7, '#f5ead3');
  if (!alt(7)) { circ(ctx, .13, .49, 9, '#e6bd5e'); box(ctx, .121, .505, .018, .06, '#e6bd5e'); }
  else { circ(ctx, .115, .49, 6, '#e6bd5e'); circ(ctx, .145, .49, 6, '#e6bd5e'); box(ctx, .109, .50, .012, .052, '#e6bd5e'); box(ctx, .139, .50, .012, .052, '#e6bd5e'); }

  line(ctx, .87, .40, .87, .64, '#e4b756', 4);
  ctx.strokeStyle = '#e4b756'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(X(0.79), Y(0.64)); ctx.quadraticCurveTo(X(0.82), Y(0.43), X(0.87), Y(0.40)); ctx.stroke();
  for (let s = 1; s <= 5; s++) line(ctx, .80 + s * .011, .63, .80 + s * .011, .48 - s * .01, 'rgba(248,236,196,0.7)', 1);
  if (alt(8)) line(ctx, .865, .44, .875, .56, '#d93244', 4);

  fillRectGrad(ctx, 0, Y(0.55), CANVAS_W, Y(0.45), [[0, '#5a131d'], [0.25, '#3b0b12'], [1, '#24070b']]);
  fillRectGrad(ctx, 0, Y(0.54), CANVAS_W, 24, [[0, '#a61c2e'], [1, '#68101c']]);
  box(ctx, .005, .54, .99, .042, null, '#e2b65a', 3);

  circ(ctx, .50, .59, 22, '#e8bd5e'); circ(ctx, .50, .59, 15, '#4e1018');
  txt(ctx, alt(9) ? '♫' : '☀', .50, .605, '#f6d67a', 'bold 18px Georgia, serif');

  fillRectGrad(ctx, X(0.24), Y(0.66), 88, 72, [[0, '#f7ecd3'], [1, '#d8c39b']]);
  txt(ctx, alt(10) ? 'ACT III' : 'ACT I', .30, .72, '#7c1a25', 'bold 14px Georgia, serif');
  txt(ctx, 'ROYAL OPERA', .30, .755, '#5c422c', '9px Georgia, serif');

  const ogH = alt(11) ? .077 : .046;
  box(ctx, .45, .73, .031, ogH, '#f2ead8'); box(ctx, .495, .73, .031, ogH, '#f2ead8');
  box(ctx, .448, .725, .034, .014, '#cfa048'); box(ctx, .493, .725, .034, .014, '#cfa048');

  ctx.fillStyle = alt(12) ? '#eb7488' : '#40a8a2';
  ctx.beginPath(); ctx.moveTo(X(0.68), Y(0.80)); ctx.arc(X(0.68), Y(0.80), 42, Math.PI * 1.15, Math.PI * 1.85); ctx.closePath(); ctx.fill();
  for (let r = -2; r <= 2; r++) line(ctx, .68, .80, .68 + Math.sin(r * 0.35) * .05, .80 - Math.cos(r * 0.35) * .066, '#f2cc6c', 1.6);

  fillRectGrad(ctx, X(0.06), Y(0.75), 118, 92, alt(13) ? [[0, '#2a785c'], [1, '#184736']] : [[0, '#9e1c2e'], [1, '#580e18']]);
  box(ctx, .07, .765, .134, .13, null, '#e5bd5e', 2.5);
  finishOilPlate(ctx, 0.34);
}

function drawAlchemistTower(ctx, alt) {
  paintStoneMasonry(ctx, 0, 0, CANVAS_W, Y(0.72), 8, 7, '#433834', '#332a27');
  glowHalo(ctx, X(0.50), Y(0.16), 92, alt(1) ? '#78b4ff' : '#ffd26a', 'rgba(130,180,255,0.16)', 0.65);
  circ(ctx, .50, .16, 62, '#252e4a', '#cfa048', 3);
  for (let p = 0; p < 8; p++) { const a = (p / 8) * Math.PI * 2; circ(ctx, .50 + Math.cos(a) * .05, .16 + Math.sin(a) * .066, 14, p % 2 ? '#b84b68' : '#3e72b8'); }
  circ(ctx, .50, .16, 19, alt(1) ? '#5ca8ff' : '#f5c656');

  fillRectGrad(ctx, X(0.11), Y(0.12), 54, 96, [[0, '#172342'], [1, '#283d68']]);
  box(ctx, .11, .12, .071, .168, null, '#736558', 4);
  paintMoon(ctx, X(0.145), Y(0.19), 13, 'rgba(218,236,255,0.45)', alt(2) ? 'crescent' : 'full');

  fillRectGrad(ctx, X(0.77), Y(0.13), 98, 96, [[0, '#ead8b2'], [1, '#c4ad82']]);
  box(ctx, .785, .15, .10, .13, '#233659');
  for (let s = 0; s < (alt(3) ? 7 : 5); s++) circ(ctx, .795 + (s % 4) * .019, .17 + Math.floor(s / 4) * .045 + (s % 2) * .015, 2.8, '#ffe9a6');

  ell(ctx, .31, .29, 18, 22, '#7e7366');
  const oc = alt(4) ? '#44e098' : '#e03e4c';
  circ(ctx, .302, .275, 3.6, oc); circ(ctx, .318, .275, 3.6, oc);

  paintFoliage(ctx, X(0.68), Y(0.31), 24, 22, alt(5) ? ['#c83838', '#e65a44', '#4e6838'] : ['#527a4c', '#74a16a', '#355432'], 3);
  for (let k = 0; k < (alt(6) ? 3 : 2); k++) {
    const kx = .08 + k * .025, kc = alt(6) ? '#e5b854' : '#8b949e';
    circ(ctx, kx, .41, 5.5, null, kc, 2.6); line(ctx, kx, .42, kx, .48, kc, 2.6);
  }

  paintWoodBeam(ctx, X(0.06), Y(0.62), X(0.88), 22, '#3a2214', '#633c23', '#7f4e2e');
  paintStoneMasonry(ctx, 0, Y(0.72), CANVAS_W, Y(0.28), 3, 6, '#393230', '#2b2523');

  const ac = alt(7) ? '#a654ec' : '#3ee096';
  glowHalo(ctx, X(0.50), Y(0.47), 62, ac, 'rgba(130,240,200,0.16)', 0.72);
  circ(ctx, .50, .47, 28, null, '#9ac8da', 3);
  ctx.fillStyle = ac; ctx.beginPath(); ctx.arc(X(0.50), Y(0.48), 22, 0.1, Math.PI - 0.1); ctx.fill();
  ctx.strokeStyle = '#d48b48'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(X(0.50), Y(0.39), 12, 0, Math.PI * 1.5); ctx.stroke();

  const pc = alt(8) ? ['#48d4e8', '#f0a838', '#d93848'] : ['#d93848', '#f0c648', '#447ae0'];
  for (let p = 0; p < 3; p++) { box(ctx, .81 + p * .032, .44, .021, .067, pc[p]); box(ctx, .814 + p * .032, .425, .01, .014, '#c89b44'); }

  line(ctx, .25, .50, .25, .61, '#e0b352', 2.4);
  const dy = alt(9) ? .017 : 0;
  line(ctx, .21, .53 - dy, .29, .53 + dy, '#e0b352', 2.4);
  ctx.fillStyle = '#d4a348';
  ctx.beginPath(); ctx.arc(X(0.21), Y(0.57 - dy), 10, 0, Math.PI); ctx.fill();
  ctx.beginPath(); ctx.arc(X(0.29), Y(0.57 + dy), 10, 0, Math.PI); ctx.fill();

  paintBook(ctx, X(0.62), Y(0.53), 76, 52, '#5c1824', '#e5bd60', -0.04);
  circ(ctx, .69, .58, 8, alt(10) ? '#df3646' : '#f2c85c');

  paintWoodBeam(ctx, X(0.06), Y(0.68), 146, 86, '#341e12', '#58341f', '#724529');
  box(ctx, .10, .745, .121, .038, '#e6bd5e');
  txt(ctx, alt(11) ? 'MANDRAKE' : 'BELLADONNA', .16, .772, '#2d1a0f', 'bold 10px Georgia, serif');

  const cXs = alt(12) ? [.325, .348, .371, .394] : [.335, .36, .385];
  for (let c = 0; c < cXs.length; c++) paintCandle(ctx, X(cXs[c]), Y(0.715), 8, 22 + (c % 2) * 8);

  ell(ctx, .53, .84, 48, 26, null, 0, '#e4ba56', 2.6);
  const sides = alt(13) ? 3 : 6, pts = [];
  for (let s = 0; s < sides; s++) { const a = (s / sides) * Math.PI * 2 - Math.PI / 2; pts.push([.53 + Math.cos(a) * .05, .84 + Math.sin(a) * .035]); }
  poly(ctx, pts, null, '#e4ba56', 2.4);

  paintWoodBeam(ctx, X(0.74), Y(0.73), 108, 78, '#3b2415', '#684127', '#845433');
  txt(ctx, alt(14) ? 'VII' : 'XII', .81, .81, '#f2e2be', 'bold 20px Georgia, serif');
  finishOilPlate(ctx, 0.34);
}

export const ACT3_HOURS = [
  {
    id: 6, act: 'ACT III · GRAND PALACES', title: 'Bazaar of Woven Lanterns',
    subtitle: 'Moroccan Horseshoe Archway & Spice Courtyard', timeBudget: 180,
    ambient: { candles: [{ x: 0.50, y: 0.27, s: 1.05 }, { x: 0.85, y: 0.295, s: 0.8 }, { x: 0.85, y: 0.80, s: 0.9 }], waterY: 0.48, motes: 18 },
    diffs: [
      { id: 1, x: 0.50, y: 0.12, r: 0.048, label: 'Crescent Sky', note: 'Moon left → Right + star', hint: 'Look through top of arch at starry night sky.' },
      { id: 2, x: 0.32, y: 0.15, r: 0.046, label: 'Cedar Spandrel', note: 'Sapphire → Turquoise tile', hint: 'Check round inlay mosaic left of arch peak.' },
      { id: 3, x: 0.68, y: 0.15, r: 0.048, label: 'Tile Plaque', note: 'Gold frame → Emerald', hint: 'Inspect glazed calligraphy plaque upper right.' },
      { id: 4, x: 0.50, y: 0.27, r: 0.05, label: 'Star Lantern', note: 'Amber glow → Ruby', hint: 'Compare large pierced lantern center arch.' },
      { id: 5, x: 0.12, y: 0.25, r: 0.048, label: 'Woven Tapestry', note: 'Coral pattern → Gold', hint: 'Examine woven rug hanging upper-left pillar.' },
      { id: 6, x: 0.85, y: 0.30, r: 0.048, label: 'Wall Sconce', note: 'Single → Twin candles', hint: 'Count flames on brass sconce upper right.' },
      { id: 7, x: 0.22, y: 0.47, r: 0.05, label: 'Hooded Falcon', note: 'Crimson → Emerald hood', hint: 'Check falcon perched on cedar stand left.' },
      { id: 8, x: 0.78, y: 0.49, r: 0.05, label: 'Brass Tea Urn', note: 'Gold knob → Mint sprig', hint: 'Inspect top of hammered copper tea urn right.' },
      { id: 9, x: 0.50, y: 0.48, r: 0.05, label: 'Fountain Basin', note: 'Clear water → Petals', hint: 'Look inside tiled courtyard fountain basin.' },
      { id: 10, x: 0.34, y: 0.67, r: 0.052, label: 'Spice Bowls', note: 'Saffron & Sumac swapped', hint: 'Compare conical spice bowls lower left.' },
      { id: 11, x: 0.64, y: 0.67, r: 0.05, label: 'Ceramic Tagine', note: 'Cobalt blue → Jade green', hint: 'Look at glazed Moroccan tagine pot lower right.' },
      { id: 12, x: 0.14, y: 0.75, r: 0.05, label: 'Silk Cushion', note: 'Plum velvet → Teal silk', hint: 'Check embroidered floor pillow lower left.' },
      { id: 13, x: 0.50, y: 0.85, r: 0.052, label: 'Persian Carpet', note: 'Ivory center → Ochre', hint: 'Inspect central diamond motif of floor rug.' },
      { id: 14, x: 0.85, y: 0.80, r: 0.048, label: 'Floor Lantern', note: 'Orange glow → Sea-blue', hint: 'Check standing pierced lantern lower right.' },
    ],
    draw: drawWovenBazaar,
  },
  {
    id: 7, act: 'ACT III · GRAND PALACES', title: 'Grand Opera Royal Box',
    subtitle: 'Crimson Velvet Balcony & Crystal Chandelier', timeBudget: 180,
    ambient: { candles: [{ x: 0.14, y: 0.27, s: 0.8 }, { x: 0.50, y: 0.13, s: 1.0 }], waterY: null, motes: 16 },
    diffs: [
      { id: 1, x: 0.50, y: 0.10, r: 0.052, label: 'Chandelier', note: 'Warm gold → Sapphire glow', hint: 'Look at crystal chandelier top center.' },
      { id: 2, x: 0.33, y: 0.22, r: 0.048, label: 'Stage Spotlight', note: 'Blue beam → Amber spot', hint: 'Compare diagonal stage beam upper left.' },
      { id: 3, x: 0.55, y: 0.22, r: 0.048, label: 'Tower Banner', note: 'Crimson flag → Gold pennant', hint: 'Inspect tiny flag atop painted castle turret.' },
      { id: 4, x: 0.68, y: 0.25, r: 0.048, label: 'Stage Drape', note: 'Gold swag → Rosette clasp', hint: 'Look at gold trim tying right stage curtain.' },
      { id: 5, x: 0.14, y: 0.27, r: 0.048, label: 'Box Sconce', note: '2 Candles → 3 Candles', hint: 'Count glowing tapers on left box sconce.' },
      { id: 6, x: 0.87, y: 0.29, r: 0.048, label: 'Cameo Brooch', note: 'Plum oval → Emerald oval', hint: 'Check oval cameo portrait on right box wall.' },
      { id: 7, x: 0.13, y: 0.51, r: 0.048, label: 'Curtain Tassel', note: 'Single cord → Twin braids', hint: 'Examine bullion gold tassel on left drape.' },
      { id: 8, x: 0.84, y: 0.52, r: 0.052, label: 'Concert Harp', note: 'Brass pillar → Ribbon', hint: 'Inspect tall golden concert harp right rail.' },
      { id: 9, x: 0.50, y: 0.59, r: 0.05, label: 'Box Rail Crest', note: 'Sunburst → Lyre emblem', hint: 'Read central gilded crest on balcony rail.' },
      { id: 10, x: 0.30, y: 0.72, r: 0.05, label: 'Opera Playbill', note: 'ACT I → ACT III print', hint: 'Read cream printed program on left ledge.' },
      { id: 11, x: 0.49, y: 0.77, r: 0.05, label: 'Opera Glasses', note: 'Folded → Extended barrels', hint: 'Compare mother-of-pearl opera glasses front.' },
      { id: 12, x: 0.68, y: 0.75, r: 0.05, label: 'Silk Lace Fan', note: 'Teal lace → Coral-rose', hint: 'Look at pleated silk hand fan right ledge.' },
      { id: 13, x: 0.14, y: 0.82, r: 0.052, label: 'Velvet Chair', note: 'Crimson → Emerald velvet', hint: 'Check upholstered armchair lower left.' },
      { id: 14, x: 0.50, y: 0.47, r: 0.048, label: 'Stage Footlights', note: '3 Shells → 4 Footlights', hint: 'Count glowing footlight shells across stage.' },
    ],
    draw: drawOperaRoyalBox,
  },
  {
    id: 8, act: 'ACT III · GRAND PALACES', title: "Alchemist's Starlit Tower",
    subtitle: 'Zodiac Rose Oculus & Emerald Alembic', timeBudget: 180,
    ambient: { candles: [{ x: 0.36, y: 0.71, s: 0.9 }], waterY: null, motes: 18 },
    diffs: [
      { id: 1, x: 0.50, y: 0.16, r: 0.052, label: 'Zodiac Oculus', note: 'Gold sun → Cobalt moon', hint: 'Inspect center of stained-glass rose window.' },
      { id: 2, x: 0.15, y: 0.19, r: 0.048, label: 'Lancet Window', note: 'Full moon → Crescent', hint: 'Look through narrow left window into night.' },
      { id: 3, x: 0.83, y: 0.21, r: 0.05, label: 'Star Chart', note: '5 Stars → 7 Pleiades', hint: 'Count bright stars on hanging parchment chart.' },
      { id: 4, x: 0.31, y: 0.28, r: 0.048, label: 'Owl Gem Eyes', note: 'Ruby eyes → Emerald eyes', hint: 'Check carved stone owl corbel upper left.' },
      { id: 5, x: 0.68, y: 0.31, r: 0.048, label: 'Dried Herbs', note: 'Sage green → Crimson', hint: 'Compare hanging botanical bundle right hook.' },
      { id: 6, x: 0.11, y: 0.44, r: 0.048, label: 'Tower Keys', note: '2 Iron → 3 Brass keys', hint: 'Count hanging skeleton keys mid-left wall.' },
      { id: 7, x: 0.50, y: 0.47, r: 0.052, label: 'Glass Alembic', note: 'Emerald → Violet elixir', hint: 'Look at glowing liquid in distillation coil.' },
      { id: 8, x: 0.85, y: 0.47, r: 0.05, label: 'Reagent Phials', note: 'Red/Gold/Blue → Cyan', hint: 'Compare three glass reagent vials mid-right.' },
      { id: 9, x: 0.25, y: 0.55, r: 0.05, label: 'Balance Scale', note: 'Level → Right pan dipped', hint: 'Check brass balance scales on left bench.' },
      { id: 10, x: 0.68, y: 0.57, r: 0.05, label: 'Grimoire Clasp', note: 'Gold padlock → Ruby seal', hint: 'Inspect clasp on velvet grimoire right.' },
      { id: 11, x: 0.16, y: 0.76, r: 0.05, label: 'Drawer Plaque', note: 'BELLADONNA → MANDRAKE', hint: 'Read brass herb plaque lower-left cabinet.' },
      { id: 12, x: 0.36, y: 0.71, r: 0.048, label: 'Wax Tapers', note: '3 Candles → 4 Tapers', hint: 'Count burning tapers left of floor sigil.' },
      { id: 13, x: 0.53, y: 0.84, r: 0.052, label: 'Floor Sigil', note: 'Hexagon → Triangle inlay', hint: 'Trace golden geometric inlay in floor circle.' },
      { id: 14, x: 0.81, y: 0.80, r: 0.05, label: 'Roman Crate', note: 'Crate XII → Crate VII', hint: 'Read painted Roman numeral on oak chest.' },
    ],
    draw: drawAlchemistTower,
  },
];
