// DOM HUD, keyboard/pointer controller, Evidence strip, Certificate ledger & 12-Hour Gallery
import { CANVAS_W, CANVAS_H } from './paint-kit.js';
import { HOURS_CATALOG } from './hours-catalog.js';
import { MODES, dailyHourIndex, loadProgress } from './game-state.js';

export function createUIController(game, renderer, audio) {
  const el = (id) => document.getElementById(id);
  const canvasL = el('canvasLeft'), canvasR = el('canvasRight'), evidenceGrid = el('evidenceGrid');
  const velvetCurtain = el('velvetCurtain'), pauseOverlay = el('pauseOverlay'), certPanel = el('certificatePanel');
  const galleryModal = el('galleryModal'), statusEl = el('status');
  let lastSig = '';

  const announce = (msg) => { if (statusEl) statusEl.textContent = msg; };

  function pointerToNorm(canvas, clientX, clientY) {
    const r = canvas.getBoundingClientRect(), ca = CANVAS_W / CANVAS_H, ra = r.width / Math.max(1, r.height);
    const dw = ra > ca ? r.height * ca : r.width, dh = ra > ca ? r.height : r.width / ca;
    const ox = (r.width - dw) * 0.5, oy = (r.height - dh) * 0.5;
    const nx = (clientX - r.left - ox) / Math.max(1, dw), ny = (clientY - r.top - oy) / Math.max(1, dh);
    return { nx: Math.max(0, Math.min(1, nx)), ny: Math.max(0, Math.min(1, ny)), inside: nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1 };
  }

  const fmtTime = (sec, untimed) => untimed ? 'ZEN' : `${String(Math.floor(Math.max(0, Math.ceil(sec)) / 60)).padStart(2, '0')}:${String(Math.max(0, Math.ceil(sec)) % 60).padStart(2, '0')}`;

  function buildCertificate() {
    const gs = game.state, hour = game.currentHour(), total = hour.diffs.length, found = game.foundCount();
    const acc = game.totalClicks() > 0 ? Math.round((found / game.totalClicks()) * 100) : 100;
    el('certRankTag').textContent = `AUTHENTICATED · ${gs.starsEarned}-STAR WATCHKEEPER`;
    el('certStars').textContent = '★'.repeat(gs.starsEarned) + '☆'.repeat(3 - gs.starsEarned);
    el('certHourTitle').textContent = `${hour.act.split(' · ')[0]} · Hour ${hour.id + 1} — ${hour.title}`;
    const stats = [['SCORE', gs.score.toLocaleString()], ['ACCURACY', `${acc}%`], ['TIME LEFT', fmtTime(gs.timeLeft, MODES[gs.mode].untimed)], ['SEALS ★', `${game.sealsCount()}/${total}`], ['MAX STREAK', `×${Math.min(6, gs.maxStreak)} (${gs.maxStreak} HITS)`]];
    el('certStats').innerHTML = stats.map(([k, v]) => `<div class="cert-stat"><span class="cert-stat-k">${k}</span><span class="cert-stat-v">${v}</span></div>`).join('');
    el('certLedger').innerHTML = hour.diffs.map((d, i) => `<div class="ledger-row ${gs.seals[i] ? 'sealed' : ''}"><span class="ledger-num">#${d.id}${gs.seals[i] ? '★' : ''}</span><span class="ledger-note">${d.label} · ${d.note}</span></div>`).join('');
  }

  function buildGallery() {
    const prog = loadProgress(), gs = game.state;
    document.querySelectorAll('#modeStrip .mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.mode === gs.mode));
    el('hoursGrid').innerHTML = HOURS_CATALOG.map((h) => {
      const st = prog.stars[h.id] || 0, best = prog.bestScores[h.id] || 0;
      return `<button type="button" class="hour-card ${h.id === gs.hourIndex ? 'current' : ''}" data-hour="${h.id}"><div class="hc-act">${h.act}</div><div class="hc-title">${h.id + 1}. ${h.title}</div><div class="hc-meta"><span>${h.diffs.length} diffs</span><span>${'★'.repeat(st) + '☆'.repeat(3 - st)}${best ? ` · ${best}` : ''}</span></div></button>`;
    }).join('');
  }

  function syncUI(forceEv = false) {
    const gs = game.state, hour = game.currentHour(), total = hour.diffs.length, found = game.foundCount();
    const modeInfo = MODES[gs.mode], warmth = game.warmthStage(), actShort = hour.act.split(' · ')[0];
    el('hourBadge').textContent = `${actShort} · ${hour.id + 1}/12 · ${hour.title}`;
    el('modePill').textContent = modeInfo.label;
    el('warmthLabel').textContent = warmth.label;
    el('fuseFill').style.width = `${Math.round((modeInfo.untimed ? 1 : Math.max(0, Math.min(1, gs.timeLeft / gs.maxTime))) * 100)}%`;
    el('timerDisplay').textContent = fmtTime(gs.timeLeft, modeInfo.untimed);
    el('remainPill').textContent = `${total - found} LEFT · ${found}/${total}`;
    el('scorePill').textContent = `${gs.score.toLocaleString()} PTS · ×${Math.min(6, Math.max(1, gs.streak))}`;
    el('sealPill').textContent = `★ ${game.sealsCount()}`;
    el('leftSubTag').textContent = gs.curtainClosed ? 'VELVET SEALED · 2× ACTIVE' : 'OIL ON LINEN · PLATE A';
    el('rightSubTag').textContent = gs.curtainClosed ? '2× GOLD SEAL BONUS' : (gs.rakingTimer > 0 ? 'RAKING BEAM ACTIVE' : 'INSPECT & MARK · PLATE B');
    el('mirrorBadge').textContent = gs.curtainClosed ? 'SEALED' : 'MIRROR';

    const btnC = el('btnCurtain');
    btnC.classList.toggle('curtain-on', gs.curtainClosed);
    btnC.textContent = gs.curtainClosed ? '[E] Lift Seal' : '[E] Curtain';
    el('btnLoupe').classList.toggle('active', gs.loupeOn);
    el('btnRake').textContent = modeInfo.untimed ? '[V] Rake' : `[V] Rake(${gs.rakingCharges})`;
    el('btnRake').disabled = !modeInfo.untimed && gs.rakingCharges <= 0;
    el('btnHint').textContent = modeInfo.untimed ? '[H] Hint' : `[H] Hint(${gs.hintCharges})`;
    el('btnHint').disabled = !modeInfo.untimed && gs.hintCharges <= 0;
    el('btnSound').textContent = gs.muted ? '[S] Off' : '[S] ♪';

    velvetCurtain.classList.toggle('hidden', !gs.curtainClosed || gs.completed);
    if (gs.completed) {
      pauseOverlay.classList.add('hidden');
      if (certPanel.classList.contains('hidden')) { buildCertificate(); certPanel.classList.remove('hidden'); }
    } else if (gs.failed || gs.paused) {
      certPanel.classList.add('hidden');
      pauseOverlay.querySelector('.pause-title').textContent = gs.failed ? 'CANDLE EXTINGUISHED' : 'WATCH PAUSED';
      pauseOverlay.querySelector('.pause-note').textContent = gs.failed ? `Found ${found}/${total} differences before midnight.` : 'Archive plates veiled while candle burns low.';
      el('btnResume').textContent = gs.failed ? 'REPLAY HOUR [R]' : 'RESUME WATCH [P]';
      pauseOverlay.classList.remove('hidden');
    } else {
      certPanel.classList.add('hidden'); pauseOverlay.classList.add('hidden');
    }

    el('bannerMsg').textContent = gs.banner;
    evidenceGrid.dataset.cols = total <= 10 ? '5' : total <= 12 ? '6' : total <= 14 ? '7' : '8';
    const sig = `${hour.id}|${gs.found.map((f, i) => (f ? (gs.seals[i] ? 'S' : 'F') : (gs.hintTarget === i ? 'H' : 'U'))).join('')}`;
    if (forceEv || sig !== lastSig) {
      lastSig = sig;
      evidenceGrid.innerHTML = hour.diffs.map((d, i) => {
        const f = gs.found[i], s = gs.seals[i], h = !f && gs.hintTarget === i;
        const cls = s ? 'ev-chip found sealed' : f ? 'ev-chip found' : h ? 'ev-chip hinted' : 'ev-chip';
        return `<div class="${cls}" title="${f ? `${d.label}: ${d.note}` : 'Unfound'}"><span class="ev-idx">${s ? `#${d.id}★` : `#${d.id}`}</span><span class="ev-name">${f ? d.label : (h ? 'HINT' : '?')}</span></div>`;
      }).join('');
    }
  }

  function onMove(panel, canvas, e) {
    const p = pointerToNorm(canvas, e.clientX, e.clientY);
    game.state.hoveredPanel = p.inside ? panel : null;
    game.state.pointer = { x: p.nx, y: p.ny, inside: p.inside };
  }

  function onClick(panel, canvas, e) {
    const p = pointerToNorm(canvas, e.clientX, e.clientY);
    if (!p.inside) return;
    const res = game.inspectPoint(panel, p.nx, p.ny);
    if (res.kind === 'hit') audio.playFind(res.streak, res.sealed, game.state.muted);
    else if (res.kind === 'completed') audio.playVictory(game.state.muted);
    else if (res.kind === 'miss') audio.playMiss(game.state.muted);
    else if (res.kind === 'curtain_lifted') audio.playCurtain(false, game.state.muted);
    announce(game.state.banner); syncUI(true); renderer.render(game);
  }

  const toggleCurtain = () => {
    if (game.state.completed || game.state.paused || game.state.failed) return;
    game.state.curtainClosed = !game.state.curtainClosed;
    game.state.banner = game.state.curtainClosed ? 'Memory Seal Curtain closed! Spot on Right Plate for 2× Gold Seal bonus.' : 'Velvet Curtain lifted.';
    audio.playCurtain(game.state.curtainClosed, game.state.muted);
    announce(game.state.banner); syncUI(); renderer.render(game);
  };

  const toggleLoupe = () => {
    game.state.loupeOn = !game.state.loupeOn;
    game.state.banner = game.state.loupeOn ? '2.5× Optical Brass Loupe engaged.' : 'Brass Loupe stowed.';
    audio.playTool(game.state.muted); syncUI(); renderer.render(game);
  };

  const triggerRake = () => { if (game.triggerRake()) audio.playTool(game.state.muted); announce(game.state.banner); syncUI(); renderer.render(game); };
  const triggerHint = () => { if (game.triggerHint() >= 0) audio.playHint(game.state.muted); announce(game.state.banner); syncUI(true); renderer.render(game); };
  const replayHour = () => { game.resetHour(game.state.hourIndex, game.state.mode); certPanel.classList.add('hidden'); syncUI(true); renderer.render(game); };
  const nextHour = () => { game.resetHour((game.state.hourIndex + 1) % HOURS_CATALOG.length, game.state.mode); certPanel.classList.add('hidden'); syncUI(true); renderer.render(game); };
  const togglePauseOrRetry = () => {
    if (game.state.failed) { replayHour(); return; }
    if (game.state.completed) return;
    game.state.paused = !game.state.paused;
    game.state.banner = game.state.paused ? 'Watch paused.' : 'Watch resumed.'; syncUI();
  };
  const toggleGallery = (force) => {
    const show = typeof force === 'boolean' ? force : galleryModal.classList.contains('hidden');
    if (show) buildGallery();
    galleryModal.classList.toggle('hidden', !show);
  };

  function bindEvents() {
    canvasL.addEventListener('mousemove', (e) => onMove('left', canvasL, e));
    canvasR.addEventListener('mousemove', (e) => onMove('right', canvasR, e));
    canvasL.addEventListener('mouseleave', () => { game.state.pointer.inside = false; game.state.hoveredPanel = null; });
    canvasR.addEventListener('mouseleave', () => { game.state.pointer.inside = false; game.state.hoveredPanel = null; });
    canvasL.addEventListener('click', (e) => onClick('left', canvasL, e));
    canvasR.addEventListener('click', (e) => onClick('right', canvasR, e));
    velvetCurtain.addEventListener('click', toggleCurtain);
    el('btnCurtain').addEventListener('click', toggleCurtain);
    el('btnLoupe').addEventListener('click', toggleLoupe);
    el('btnRake').addEventListener('click', triggerRake);
    el('btnHint').addEventListener('click', triggerHint);
    el('btnPause').addEventListener('click', togglePauseOrRetry);
    el('btnResume').addEventListener('click', togglePauseOrRetry);
    el('btnReset').addEventListener('click', replayHour);
    el('btnSound').addEventListener('click', () => { game.state.muted = !game.state.muted; syncUI(); });
    el('btnGallery').addEventListener('click', () => toggleGallery());
    el('btnCloseGallery').addEventListener('click', () => toggleGallery(false));
    el('btnCertNext').addEventListener('click', nextHour);
    el('btnCertReplay').addEventListener('click', replayHour);
    el('btnCertGallery').addEventListener('click', () => toggleGallery(true));

    el('modeStrip').addEventListener('click', (e) => {
      const b = e.target.closest('.mode-btn'); if (!b) return;
      game.resetHour(b.dataset.mode === 'daily' ? dailyHourIndex() : game.state.hourIndex, b.dataset.mode);
      toggleGallery(false); syncUI(true); renderer.render(game);
    });
    el('hoursGrid').addEventListener('click', (e) => {
      const c = e.target.closest('.hour-card'); if (!c) return;
      game.resetHour(Number.parseInt(c.dataset.hour, 10), game.state.mode);
      toggleGallery(false); syncUI(true); renderer.render(game);
    });
    window.addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'escape' && !galleryModal.classList.contains('hidden')) { e.preventDefault(); toggleGallery(false); return; }
      if (k === 'c') { e.preventDefault(); toggleGallery(); return; }
      if (!galleryModal.classList.contains('hidden')) return;
      const map = { e: toggleCurtain, m: toggleLoupe, v: triggerRake, h: triggerHint, p: togglePauseOrRetry, ' ': togglePauseOrRetry, r: replayHour, n: nextHour, s: () => { game.state.muted = !game.state.muted; syncUI(); } };
      if (map[k]) { e.preventDefault(); map[k](); }
    });
  }

  return { bindEvents, syncUI, buildCertificate, toggleCurtain, toggleLoupe, triggerRake, triggerHint, replayHour, nextHour };
}
