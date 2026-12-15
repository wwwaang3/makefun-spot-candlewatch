// Painterly oil-on-linen Canvas 2D primitives for CANDLEWATCH (warm umber/sepia/indigo tones only).

export const CANVAS_W = 700;
export const CANVAS_H = 644;

let cachedLinen = null;

export function getLinenPattern(ctx) {
  if (!cachedLinen) {
    const t = document.createElement('canvas');
    t.width = t.height = 84;
    const g = t.getContext('2d');
    for (let y = 0; y < 84; y += 3) {
      for (let x = 0; x < 84; x += 3) {
        const h = (x * 29 + y * 53) % 11;
        g.fillStyle = h > 6 ? 'rgba(248,232,202,0.024)' : h < 3 ? 'rgba(46,28,16,0.026)' : 'rgba(180,140,96,0.012)';
        g.fillRect(x, y, 2, 1);
      }
    }
    cachedLinen = t;
  }
  return ctx.createPattern(cachedLinen, 'repeat');
}

export const X = (n) => n * CANVAS_W;
export const Y = (n) => n * CANVAS_H;

export function circ(ctx, nx, ny, r, fill, stroke, lw = 2) {
  ctx.beginPath(); ctx.arc(X(nx), Y(ny), r, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

export function ell(ctx, nx, ny, rx, ry, fill, rot = 0, stroke, lw = 2) {
  ctx.beginPath(); ctx.ellipse(X(nx), Y(ny), rx, ry, rot, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

export function poly(ctx, pts, fill, stroke, lw = 2) {
  ctx.beginPath();
  pts.forEach(([px, py], i) => (i ? ctx.lineTo(X(px), Y(py)) : ctx.moveTo(X(px), Y(py))));
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

export function box(ctx, nx, ny, nw, nh, fill, stroke, lw = 2, rad = 0) {
  const x = X(nx), y = Y(ny), w = X(nw), h = Y(nh);
  ctx.beginPath();
  if (rad) ctx.roundRect(x, y, w, h, rad); else ctx.rect(x, y, w, h);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

export function line(ctx, x1, y1, x2, y2, col, lw = 2) {
  ctx.strokeStyle = col; ctx.lineWidth = lw;
  ctx.beginPath(); ctx.moveTo(X(x1), Y(y1)); ctx.lineTo(X(x2), Y(y2)); ctx.stroke();
}

export function txt(ctx, str, nx, ny, col, font = 'bold 12px Georgia, serif', align = 'center') {
  ctx.fillStyle = col; ctx.font = font; ctx.textAlign = align;
  ctx.fillText(str, X(nx), Y(ny));
}

export function fillRectGrad(ctx, x, y, w, h, stops, horiz = false) {
  const g = horiz ? ctx.createLinearGradient(x, y, x + w, y) : ctx.createLinearGradient(x, y, x, y + h);
  for (const [pos, col] of stops) g.addColorStop(pos, col);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

export function glowHalo(ctx, cx, cy, r, inner, mid, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha;
  const g = ctx.createRadialGradient(cx, cy, r * 0.04, cx, cy, r);
  g.addColorStop(0, inner); g.addColorStop(0.45, mid); g.addColorStop(1, 'rgba(34,21,14,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function lightShaft(ctx, x1, y1, x2, y2, wT, wB, col, alpha = 0.16) {
  ctx.save(); ctx.globalAlpha = alpha;
  const g = ctx.createLinearGradient(x1, y1, x2, y2);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(245,212,146,0)');
  ctx.fillStyle = g; ctx.beginPath();
  ctx.moveTo(x1 - wT * 0.5, y1); ctx.lineTo(x1 + wT * 0.5, y1);
  ctx.lineTo(x2 + wB * 0.5, y2); ctx.lineTo(x2 - wB * 0.5, y2);
  ctx.closePath(); ctx.fill(); ctx.restore();
}

export function smoothBlob(ctx, pts, fill) {
  if (pts.length < 3) return;
  ctx.save(); ctx.beginPath();
  const l = pts[pts.length - 1], f = pts[0];
  ctx.moveTo((l[0] + f[0]) * 0.5, (l[1] + f[1]) * 0.5);
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i], n = pts[(i + 1) % pts.length];
    ctx.quadraticCurveTo(p[0], p[1], (p[0] + n[0]) * 0.5, (p[1] + n[1]) * 0.5);
  }
  ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.restore();
}

export function softShadow(ctx, cx, cy, rx, ry, alpha = 0.28) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = 'rgba(28,17,11,1)';
  ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
}

export function paintCloudBank(ctx, cx, cy, w, h, lit, shad) {
  for (const [dx, dy, sr] of [[-0.3, 0.14, 0.24], [-0.1, -0.08, 0.3], [0.12, -0.1, 0.32], [0.32, 0.08, 0.24]]) {
    const px = cx + dx * w, py = cy + dy * h;
    const g = ctx.createRadialGradient(px - sr * w * 0.12, py - sr * w * 0.14, 2, px, py, sr * w);
    g.addColorStop(0, lit); g.addColorStop(1, shad);
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(px, py, sr * w, sr * h * 1.15, 0, 0, Math.PI * 2); ctx.fill();
  }
}

export function paintMoon(ctx, cx, cy, r, glow, phase = 'full') {
  glowHalo(ctx, cx, cy, r * 3.8, glow, 'rgba(225,210,175,0.2)', 0.72);
  ctx.fillStyle = '#f8efd4'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  if (phase === 'crescent') {
    ctx.fillStyle = '#1b2640'; ctx.beginPath(); ctx.arc(cx + r * 0.42, cy - r * 0.12, r * 0.88, 0, Math.PI * 2); ctx.fill();
  }
}

export function paintWoodBeam(ctx, x, y, w, h, dark, mid, light, vert = false) {
  fillRectGrad(ctx, x, y, w, h, [[0, light], [0.45, mid], [1, dark]], vert);
  ctx.save(); ctx.strokeStyle = 'rgba(40,22,12,0.26)'; ctx.lineWidth = 1;
  const n = vert ? Math.max(2, Math.floor(w / 9)) : Math.max(2, Math.floor(h / 9));
  for (let i = 1; i < n; i++) {
    ctx.beginPath();
    if (vert) { const gx = x + (w * i) / n; ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); }
    else { const gy = y + (h * i) / n; ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); }
    ctx.stroke();
  }
  ctx.restore();
}

export function paintStoneMasonry(ctx, x, y, w, h, rows, cols, tA, tB, mortar = 'rgba(42,30,22,0.42)') {
  const bw = w / cols, bh = h / rows;
  ctx.save();
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (bw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const bx = x + c * bw + off, by = y + r * bh;
      const sx = Math.max(x, bx), ex = Math.min(x + w, bx + bw);
      if (ex <= sx + 1) continue;
      ctx.fillStyle = ((r * 7 + c * 13) % 2) ? tA : tB;
      ctx.fillRect(sx + 0.8, by + 0.8, ex - sx - 1.6, bh - 1.6);
      ctx.strokeStyle = mortar; ctx.lineWidth = 1;
      ctx.strokeRect(sx + 0.5, by + 0.5, ex - sx - 1, bh - 1);
    }
  }
  ctx.restore();
}

export function paintWater(ctx, x, y, w, h, topCol, botCol, glint, lines = 14) {
  fillRectGrad(ctx, x, y, w, h, [[0, topCol], [0.55, botCol], [1, '#121e2b']]);
  ctx.save();
  for (let i = 0; i < lines; i++) {
    const t = i / lines, ry = y + 6 + t * (h - 10);
    const rw = 26 + ((i * 37) % 62), rx = x + ((i * 97 + 40) % Math.max(30, w - rw));
    ctx.strokeStyle = glint; ctx.globalAlpha = 0.28 - t * 0.12; ctx.lineWidth = 1.4 + t * 1.3;
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.quadraticCurveTo(rx + rw * 0.5, ry + ((i % 2) ? 2.5 : -2.5), rx + rw, ry); ctx.stroke();
  }
  ctx.restore();
}

export function paintFoliage(ctx, cx, cy, rx, ry, cols, seed = 1) {
  ctx.save();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + seed, rad = (i % 3 === 0) ? 0.25 : 0.65;
    const lx = cx + Math.cos(a) * rx * rad, ly = cy + Math.sin(a) * ry * rad;
    const lr = (rx * 0.34) * (0.75 + (i % 3) * 0.18);
    const g = ctx.createRadialGradient(lx - lr * 0.2, ly - lr * 0.25, 1, lx, ly, lr);
    g.addColorStop(0, cols[i % cols.length]); g.addColorStop(1, 'rgba(24,38,22,0.85)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(lx, ly, lr, lr * (ry / rx), 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function paintLantern(ctx, cx, cy, w, h, glass, frame = '#6b491c', lit = true) {
  ctx.save();
  if (lit) glowHalo(ctx, cx, cy, Math.max(w, h) * 2.2, glass, 'rgba(244,174,72,0.25)', 0.72);
  ctx.strokeStyle = frame; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(cx, cy - h * 0.75); ctx.lineTo(cx, cy - h * 0.45); ctx.stroke();
  ctx.fillStyle = frame;
  ctx.beginPath(); ctx.moveTo(cx - w * 0.6, cy - h * 0.35); ctx.lineTo(cx, cy - h * 0.56); ctx.lineTo(cx + w * 0.6, cy - h * 0.35); ctx.closePath(); ctx.fill();
  const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, h * 0.55);
  g.addColorStop(0, lit ? '#fff8da' : '#65727b'); g.addColorStop(0.55, lit ? glass : '#434d55'); g.addColorStop(1, frame);
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(cx - w * 0.45, cy - h * 0.36, w * 0.9, h * 0.72, 4); ctx.fill();
  ctx.strokeStyle = frame; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.fillStyle = frame; ctx.fillRect(cx - w * 0.38, cy + h * 0.35, w * 0.76, h * 0.12);
  ctx.restore();
}

export function paintBrassGear(ctx, cx, cy, r, teeth, hi, dark, rot = 0) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
  const g = ctx.createRadialGradient(-r * 0.25, -r * 0.25, r * 0.1, 0, 0, r);
  g.addColorStop(0, hi); g.addColorStop(1, dark); ctx.fillStyle = g;
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2, a1 = ((i + 0.35) / teeth) * Math.PI * 2;
    const a2 = ((i + 0.5) / teeth) * Math.PI * 2, a3 = ((i + 0.85) / teeth) * Math.PI * 2;
    if (i === 0) ctx.moveTo(Math.cos(a0) * r * 0.88, Math.sin(a0) * r * 0.88);
    ctx.lineTo(Math.cos(a1) * r * 1.12, Math.sin(a1) * r * 1.12);
    ctx.lineTo(Math.cos(a2) * r * 1.12, Math.sin(a2) * r * 1.12);
    ctx.lineTo(Math.cos(a3) * r * 0.88, Math.sin(a3) * r * 0.88);
  }
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(54,34,12,0.55)'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = 'rgba(34,22,14,0.55)';
  for (let s = 0; s < 4; s++) {
    const sa = (s / 4) * Math.PI * 2 + 0.3;
    ctx.beginPath(); ctx.arc(0, 0, r * 0.62, sa, sa + 0.9); ctx.arc(0, 0, r * 0.25, sa + 0.9, sa, true); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = hi; ctx.beginPath(); ctx.arc(0, 0, r * 0.14, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function paintBook(ctx, x, y, w, h, cover, band = '#e6c572', tilt = 0) {
  ctx.save(); ctx.translate(x + w * 0.5, y + h * 0.5); ctx.rotate(tilt);
  ctx.fillStyle = cover; ctx.beginPath(); ctx.roundRect(-w * 0.5, -h * 0.5, w, h, 2); ctx.fill();
  ctx.fillStyle = band; ctx.fillRect(-w * 0.45, -h * 0.34, w * 0.9, Math.max(2, h * 0.09));
  ctx.fillRect(-w * 0.45, h * 0.25, w * 0.9, Math.max(2, h * 0.09));
  ctx.restore();
}

export function paintCandle(ctx, cx, cy, w, h, flame = '#ffd66b', wax = '#efe1be') {
  ctx.save();
  glowHalo(ctx, cx, cy - h * 0.62, h * 1.4, '#ffeab0', 'rgba(238,146,52,0.28)', 0.75);
  ctx.fillStyle = wax; ctx.beginPath(); ctx.roundRect(cx - w * 0.5, cy - h * 0.5, w, h, 3); ctx.fill();
  ctx.fillStyle = flame;
  ctx.beginPath(); ctx.moveTo(cx, cy - h * 0.5 - 15);
  ctx.quadraticCurveTo(cx + 7, cy - h * 0.5 - 6, cx, cy - h * 0.5 - 2);
  ctx.quadraticCurveTo(cx - 7, cy - h * 0.5 - 6, cx, cy - h * 0.5 - 15); ctx.fill();
  ctx.fillStyle = '#fff9e8'; ctx.beginPath(); ctx.ellipse(cx, cy - h * 0.5 - 6, 2.2, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function paintHeron(ctx, cx, cy, scale, wingUp = false, facing = 1) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(facing * scale, scale);
  ctx.strokeStyle = '#6b5340'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-2, 10); ctx.lineTo(-4, 34); ctx.moveTo(5, 10); ctx.lineTo(7, 34); ctx.stroke();
  ctx.fillStyle = '#efe7d6'; ctx.beginPath(); ctx.ellipse(0, 2, 17, 10, -0.15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d4cab6'; ctx.beginPath(); ctx.ellipse(-4, 4, 11, 5, -0.1, 0, Math.PI * 2); ctx.fill();
  if (wingUp) {
    ctx.fillStyle = '#f5efe2';
    ctx.beginPath(); ctx.moveTo(-6, 0); ctx.quadraticCurveTo(-24, -24, -4, -26); ctx.quadraticCurveTo(8, -14, 4, 0); ctx.fill();
    ctx.strokeStyle = '#c2b69e'; ctx.lineWidth = 1.4; ctx.stroke();
  }
  ctx.strokeStyle = '#f2eadc'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(10, -2); ctx.bezierCurveTo(18, -14, 8, -24, 15, -30); ctx.stroke();
  ctx.fillStyle = '#f4ede0'; ctx.beginPath(); ctx.ellipse(16, -31, 6, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#382a20'; ctx.beginPath(); ctx.arc(17.5, -31.5, 1.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d48d3b'; ctx.beginPath(); ctx.moveTo(21, -32); ctx.lineTo(34, -29); ctx.lineTo(21, -28); ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function finishOilPlate(ctx, vig = 0.24) {
  const pat = getLinenPattern(ctx);
  if (pat) { ctx.save(); ctx.fillStyle = pat; ctx.fillRect(0, 0, CANVAS_W, CANVAS_H); ctx.restore(); }
  ctx.save();
  const vg = ctx.createRadialGradient(CANVAS_W * 0.5, CANVAS_H * 0.48, CANVAS_W * 0.34, CANVAS_W * 0.5, CANVAS_H * 0.5, CANVAS_W * 0.74);
  vg.addColorStop(0, 'rgba(28,17,11,0)'); vg.addColorStop(1, `rgba(24,14,9,${Math.min(0.24, vig)})`);
  ctx.fillStyle = vg; ctx.fillRect(0, 0, CANVAS_W, CANVAS_H); ctx.restore();
}
