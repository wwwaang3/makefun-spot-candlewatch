// Dual-plate renderer: 2x oversampled backing buffers for razor-sharp 2.5x Loupe,
// synced ambient flicker/motes, soft multi-stop Raking Beam, Golden Markers & Wax Misses.
import { CANVAS_W, CANVAS_H, X, Y, glowHalo, lightShaft } from './paint-kit.js';

const HI = 2;

export function createDualRenderer(canvasLeft, canvasRight) {
  canvasLeft.width = canvasRight.width = CANVAS_W;
  canvasLeft.height = canvasRight.height = CANVAS_H;
  const ctxL = canvasLeft.getContext('2d'), ctxR = canvasRight.getContext('2d');
  const mkBuf = (s = 1) => { const c = document.createElement('canvas'); c.width = CANVAS_W * s; c.height = CANVAS_H * s; return c; };
  const cacheL = mkBuf(HI), cacheR = mkBuf(HI), scratch = mkBuf(HI);
  const cctxL = cacheL.getContext('2d'), cctxR = cacheR.getContext('2d'), sctx = scratch.getContext('2d');
  let cachedHourId = -1;

  function ensureHourBaked(hour) {
    if (cachedHourId === hour.id) return;
    cachedHourId = hour.id;
    for (const [ctx, isAlt] of [[cctxL, false], [cctxR, true]]) {
      ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, CANVAS_W * HI, CANVAS_H * HI);
      ctx.scale(HI, HI); hour.draw(ctx, () => isAlt); ctx.restore();
    }
  }

  function drawAmbientLayer(ctx, hour, t, warmth) {
    const amb = hour.ambient;
    if (warmth.warmTint > 0 || warmth.coolTint > 0) {
      ctx.save();
      ctx.fillStyle = warmth.warmTint > 0 ? `rgba(235,148,52,${warmth.warmTint})` : `rgba(38,66,128,${warmth.coolTint})`;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H); ctx.restore();
    }
    if (amb.candles) {
      const pulse = 0.88 + Math.sin(t * 4.3) * 0.08 + Math.cos(t * 7.1) * 0.04;
      for (const c of amb.candles) glowHalo(ctx, X(c.x), Y(c.y), 46 * c.s * pulse, 'rgba(255,224,142,0.24)', 'rgba(244,152,54,0.08)', 0.9);
    }
    if (amb.waterY !== null && amb.waterY !== undefined) {
      ctx.save(); ctx.strokeStyle = 'rgba(244,226,178,0.22)'; ctx.lineWidth = 1.4;
      for (let i = 0; i < 6; i++) {
        const wy = Y(amb.waterY + i * 0.06), wx = X(0.14 + ((i * 19) % 58) * 0.01) + Math.sin(t * 1.4 + i) * 10;
        ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + 22, wy + 2, wx + 44, wy); ctx.stroke();
      }
      ctx.restore();
    }
    ctx.save();
    for (let m = 0; m < (amb.motes || 12); m++) {
      const mx = ((m * 97 + t * 8 + Math.sin(t + m) * 14) % (CANVAS_W - 40)) + 20;
      const my = ((m * 61 + 40 - t * 6) % (CANVAS_H - 60) + (CANVAS_H - 60)) % (CANVAS_H - 60) + 20;
      ctx.fillStyle = 'rgba(255,236,184,0.26)'; ctx.beginPath(); ctx.arc(mx, my, 1.3 + (m % 2) * 0.7, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawRakingBeam(ctx, timer) {
    if (timer <= 0) return;
    const sweepX = X(0.14 + ((4.5 - timer) / 4.5) * 0.72);
    lightShaft(ctx, sweepX - 75, 0, sweepX + 135, CANVAS_H, 165, 290, 'rgba(255,212,118,0.42)', 0.16);
    lightShaft(ctx, sweepX - 42, 0, sweepX + 108, CANVAS_H, 76, 155, 'rgba(255,236,166,0.58)', 0.22);
    ctx.save();
    for (let i = 0; i < 12; i++) {
      const p = (i + 0.5) / 12, mx = sweepX - 45 + p * 155 + ((i * 23) % 34) - 17, my = p * (CANVAS_H - 40) + 20;
      ctx.fillStyle = 'rgba(255,244,200,0.42)';
      ctx.beginPath(); ctx.arc(mx, my, 1.2 + (i % 3) * 0.7, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawMarkers(ctx, hour, gs, panelName) {
    const t = gs.elapsed;
    for (let i = 0; i < hour.diffs.length; i++) {
      if (!gs.found[i]) continue;
      const d = hour.diffs[i], cx = X(d.x), cy = Y(d.y), rad = Math.max(21, d.r * CANVAS_W * 0.65), sealed = gs.seals[i];
      ctx.save();
      glowHalo(ctx, cx, cy, rad * 1.45, sealed ? 'rgba(255,214,92,0.45)' : 'rgba(245,206,114,0.28)', 'rgba(200,140,40,0)', 0.9);
      ctx.strokeStyle = sealed ? '#ffde78' : '#f2c65e'; ctx.lineWidth = sealed ? 3.2 : 2.6;
      ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(42,24,12,0.75)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(cx, cy, rad + 2.2, 0, Math.PI * 2); ctx.stroke();

      const bx = cx + rad * 0.72, by = cy - rad * 0.72, label = sealed ? `#${d.id}★` : `#${d.id}`;
      ctx.font = 'bold 11px ui-sans-serif, system-ui, sans-serif';
      const tw = ctx.measureText(label).width + 10;
      ctx.fillStyle = sealed ? '#8e1c2c' : '#2a1c12'; ctx.strokeStyle = '#f5d278'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(bx - tw * 0.5, by - 9, tw, 18, 9); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff3cf'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(label, bx, by + 0.5);
      ctx.restore();
    }

    if (gs.hintTarget >= 0 && gs.hintTimer > 0) {
      const d = hour.diffs[gs.hintTarget];
      if (d) {
        const cx = X(d.x), cy = Y(d.y), hr = 44 * (1 + Math.sin(t * 6) * 0.14);
        ctx.save();
        glowHalo(ctx, cx, cy, hr * 1.8, 'rgba(130,242,184,0.42)', 'rgba(84,212,146,0.08)', 0.9);
        ctx.strokeStyle = '#8ef5bd'; ctx.setLineDash([6, 4]); ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(cx, cy, hr, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#204231'; ctx.strokeStyle = '#8ef5bd'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(cx - 28, cy - hr - 20, 56, 17, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#e5ffef'; ctx.font = 'bold 10px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`HINT #${d.id}`, cx, cy - hr - 11.5);
        ctx.restore();
      }
    }

    for (const m of gs.misses) {
      if (m.panel !== panelName) continue;
      const mx = X(m.x), my = Y(m.y);
      ctx.save(); ctx.globalAlpha = Math.max(0, 1 - m.age / 3.2);
      ctx.fillStyle = 'rgba(138,22,34,0.9)'; ctx.strokeStyle = '#ff9a8e'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(mx, my, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#fff0ec'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(mx - 6, my - 6); ctx.lineTo(mx + 6, my + 6); ctx.moveTo(mx + 6, my - 6); ctx.lineTo(mx - 6, my + 6); ctx.stroke();
      ctx.fillStyle = '#4e121a'; ctx.strokeStyle = '#ff9a8e'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(mx - 15, my - 33, 30, 14, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffd5cf'; ctx.font = 'bold 9.5px ui-sans-serif, system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('-5s', mx, my - 25.5); ctx.restore();
    }
  }

  function drawLoupeAndMirror(ctx, hiSrc, gs, isHovered) {
    if (!gs.pointer.inside) return;
    const lx = X(gs.pointer.x), ly = Y(gs.pointer.y);
    if (isHovered && gs.loupeOn) {
      const r = 56, sw = (r * 2) / 2.5;
      const sx = Math.max(0, Math.min(CANVAS_W - sw, lx - sw * 0.5)), sy = Math.max(0, Math.min(CANVAS_H - sw, ly - sw * 0.5));
      ctx.save();
      ctx.fillStyle = 'rgba(24,15,10,0.45)'; ctx.beginPath(); ctx.arc(lx + 4, ly + 6, r + 6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(lx, ly, r, 0, Math.PI * 2); ctx.clip();
      ctx.drawImage(hiSrc, sx * HI, sy * HI, sw * HI, sw * HI, lx - r, ly - r, r * 2, r * 2);
      const lg = ctx.createRadialGradient(lx - r * 0.35, ly - r * 0.35, 4, lx, ly, r);
      lg.addColorStop(0, 'rgba(255,248,224,0.20)'); lg.addColorStop(0.55, 'rgba(255,240,200,0.03)'); lg.addColorStop(1, 'rgba(42,28,16,0.24)');
      ctx.fillStyle = lg; ctx.fillRect(lx - r, ly - r, r * 2, r * 2);
      ctx.strokeStyle = 'rgba(245,214,134,0.65)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(lx - 12, ly); ctx.lineTo(lx + 12, ly); ctx.moveTo(lx, ly - 12); ctx.lineTo(lx, ly + 12); ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = '#8b5a22'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(lx + r * 0.74, ly + r * 0.74); ctx.lineTo(lx + r * 1.12, ly + r * 1.12); ctx.stroke();
      ctx.strokeStyle = '#e7be62'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(lx + r * 0.74, ly + r * 0.74); ctx.lineTo(lx + r * 1.08, ly + r * 1.08); ctx.stroke();
      const rim = ctx.createLinearGradient(lx - r, ly - r, lx + r, ly + r);
      rim.addColorStop(0, '#f8dc96'); rim.addColorStop(0.5, '#b6832f'); rim.addColorStop(1, '#f3d07c');
      ctx.strokeStyle = rim; ctx.lineWidth = 5.5; ctx.beginPath(); ctx.arc(lx, ly, r + 2, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#5c3d15'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(lx, ly, r + 5, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#2b1b11'; ctx.strokeStyle = '#f2cc72'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(lx - 21, ly + r - 8, 42, 16, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffefc8'; ctx.font = 'bold 9.5px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('2.5×', lx, ly + r + 0.5); ctx.restore();
    } else if (!isHovered) {
      ctx.save();
      ctx.strokeStyle = '#f5d47a'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.arc(lx, ly, 24, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(lx - 32, ly); ctx.lineTo(lx - 10, ly); ctx.moveTo(lx + 10, ly); ctx.lineTo(lx + 32, ly);
      ctx.moveTo(lx, ly - 32); ctx.lineTo(lx, ly - 10); ctx.moveTo(lx, ly + 10); ctx.lineTo(lx, ly + 32); ctx.stroke();
      ctx.fillStyle = '#291a10'; ctx.strokeStyle = '#f5d47a'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(lx - 24, ly + 28, 48, 15, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff0cb'; ctx.font = 'bold 8.5px ui-sans-serif, system-ui, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('MIRROR', lx, ly + 35.5); ctx.restore();
    }
  }

  function renderPanel(ctx, baseCanvas, hour, game, panelName, isHovered) {
    const gs = game.state;
    sctx.save(); sctx.setTransform(1, 0, 0, 1, 0, 0);
    sctx.clearRect(0, 0, CANVAS_W * HI, CANVAS_H * HI);
    sctx.drawImage(baseCanvas, 0, 0);
    sctx.scale(HI, HI);
    drawAmbientLayer(sctx, hour, gs.elapsed, game.warmthStage());
    drawRakingBeam(sctx, gs.rakingTimer); drawMarkers(sctx, hour, gs, panelName);
    sctx.restore();

    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.drawImage(scratch, 0, 0, CANVAS_W * HI, CANVAS_H * HI, 0, 0, CANVAS_W, CANVAS_H);
    if (isHovered && gs.loupeOn && gs.pointer.inside) drawLoupeAndMirror(ctx, scratch, gs, true);
    else if (!isHovered && gs.pointer.inside && !(panelName === 'left' && gs.curtainClosed)) drawLoupeAndMirror(ctx, scratch, gs, false);
  }

  function render(game) {
    const hour = game.currentHour(), gs = game.state;
    ensureHourBaked(hour);
    renderPanel(ctxL, cacheL, hour, game, 'left', gs.hoveredPanel === 'left' && !gs.curtainClosed);
    renderPanel(ctxR, cacheR, hour, game, 'right', gs.hoveredPanel === 'right' && !gs.completed);
  }

  function measureAllDiffPixels(hour) {
    const cA = mkBuf(1), cB = mkBuf(1), gA = cA.getContext('2d'), gB = cB.getContext('2d');
    hour.draw(gA, () => false); hour.draw(gB, () => true);
    const dA = gA.getImageData(0, 0, CANVAS_W, CANVAS_H).data, dB = gB.getImageData(0, 0, CANVAS_W, CANVAS_H).data;
    return hour.diffs.map((d) => {
      const cx = Math.round(d.x * CANVAS_W), cy = Math.round(d.y * CANVAS_H), rad = Math.round(d.r * CANVAS_W);
      let changed = 0;
      for (let y = Math.max(0, cy - rad); y <= Math.min(CANVAS_H - 1, cy + rad); y++) {
        for (let x = Math.max(0, cx - rad); x <= Math.min(CANVAS_W - 1, cx + rad); x++) {
          if (Math.hypot(x - cx, y - cy) > rad) continue;
          const idx = (y * CANVAS_W + x) * 4;
          if (Math.abs(dA[idx] - dB[idx]) + Math.abs(dA[idx + 1] - dB[idx + 1]) + Math.abs(dA[idx + 2] - dB[idx + 2]) > 24) changed++;
        }
      }
      return { id: d.id, label: d.label, changedPixels: changed };
    });
  }

  return { render, measureAllDiffPixels };
}
