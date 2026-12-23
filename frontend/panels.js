// Line Tracer 1.9.0: every section can be moved into a window of its own and resized.
//
// The section itself is moved, not copied: its buttons, fields and live updates keep working because
// the page's code goes on using the same elements, wherever they are shown. Svelte only ever inserts
// next to its own marker text, never next to a section, so a section can be away without upsetting it.
// If the system refuses a new window, the section floats inside the main window instead.
(() => {
  const STORE = 'line-tracer-layout';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE)) || {}; } catch { /* first run, or no storage */ }
  const layout = { split: saved.split ?? null, heights: saved.heights ?? {}, windows: saved.windows ?? {} };
  const store = () => { try { localStorage.setItem(STORE, JSON.stringify(layout)); } catch { /* not kept */ } };

  /** "4. Stations (12)" and "4. Stations (30)" are the same section. */
  const titleOf = (card) => (card.querySelector(':scope > h2')?.textContent ?? '').replace(/\s*\([^)]*\)\s*$/, '').trim();
  const keyOf = (card) => titleOf(card).replace(/^\d+\.\s*/, '').toLowerCase();
  const el = (doc, tag, cls, text) => { const e = doc.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

  /** key -> { title, card, slot, host, win, doc, float } for every section that is out */
  const out = new Map();
  let cols, left, right;

  // ---------- one section ----------
  function dress(card) {
    if (card.dataset.section !== undefined || !titleOf(card)) return;
    const key = keyOf(card); card.dataset.section = key;
    const b = el(document, 'button', 'pop'); b.type = 'button';
    b.addEventListener('click', (e) => { e.preventDefault(); out.has(key) ? putBack(key) : popOut(card); });
    card.prepend(b); label(card, false);
    for (const s of card.querySelectorAll(':scope > svg')) fit(s);
    if (layout.heights[key]) setHeight(card, layout.heights[key]);
    edgeDrag(card, key);
    const o = out.get(key);   // its window is already open: planning again replaces the section
    if (o && !o.card) place(o, card);
  }
  function label(card, away) {
    const b = card.querySelector(':scope > .pop'); if (!b) return;
    b.textContent = away ? 'Put back' : 'Pop out';
    b.title = away ? 'Move this section back into the main window' : 'Open this section in its own window';
  }
  /** Drawings have a fixed size; let them follow the width of the section. */
  function fit(s) {
    const w = s.getAttribute('width'), h = s.getAttribute('height');
    if (w && h && !s.hasAttribute('viewBox')) s.setAttribute('viewBox', `0 0 ${w} ${h}`);
    s.classList.add('fit');
  }
  const setHeight = (card, h) => { card.classList.toggle('sized', !!h); card.style.height = h ? `${h}px` : ''; };

  /** The bottom edge of a section sets its height; a double click gives it back its own. */
  function edgeDrag(card, key) {
    const onEdge = (e) => !out.has(key) && card.getBoundingClientRect().bottom - e.clientY <= 7;
    let from = null;
    card.addEventListener('pointermove', (e) => {
      if (from) { const h = Math.max(48, from.h + e.clientY - from.y); layout.heights[key] = Math.round(h); setHeight(card, h); return; }
      card.classList.toggle('edge', onEdge(e));
    });
    card.addEventListener('pointerleave', () => { if (!from) card.classList.remove('edge'); });
    card.addEventListener('pointerdown', (e) => {
      if (e.button || !onEdge(e)) return;
      e.preventDefault(); from = { y: e.clientY, h: card.getBoundingClientRect().height }; card.setPointerCapture(e.pointerId);
    });
    const end = () => { if (from) { from = null; card.classList.remove('edge'); store(); } };
    card.addEventListener('pointerup', end); card.addEventListener('pointercancel', end); card.addEventListener('lostpointercapture', end);
    card.addEventListener('dblclick', (e) => { if (onEdge(e)) { delete layout.heights[key]; setHeight(card, 0); store(); } });
  }

  // ---------- out and back ----------
  /** The page can only close its half of a window, so the app does it. */
  async function shell(command, o) {
    try { await window.__TAURI__.core.invoke(command, { title: o.name }); } catch { /* not running in the app */ }
    try { if (command === 'section_close') { if (!o.win.closed) o.win.close(); } else o.win.focus(); } catch { /* already gone */ }
  }
  function popOut(card) {
    const key = card.dataset.section, title = titleOf(card), r = card.getBoundingClientRect(), was = layout.windows[key];
    const w = Math.round(was?.w ?? Math.max(420, r.width + 24)), h = Math.round(was?.h ?? Math.min(900, Math.max(260, r.height + 60)));
    const o = { key, title, card: null, slot: null, host: null, win: null, doc: null, float: null };
    try { o.win = window.open('about:blank', '_blank', `popup=yes,width=${w},height=${h}`); if (o.win && !o.win.document) o.win = null; } catch { o.win = null; }
    out.set(key, o);
    if (o.win) furnish(o); else floatIn(o, w, h);
    place(o, card);
  }
  /** Prepares the window's page. Also used again if the system replaces that page while the window opens. */
  function furnish(o) {
    const d = o.doc = o.win.document;
    d.documentElement.lang = 'en-GB'; d.title = o.name = `${o.title.replace(/^\d+\.\s*/, '')} - Line Tracer`;
    const css = el(d, 'style');
    css.textContent = [...document.styleSheets].map((s) => { try { return [...s.cssRules].map((r) => r.cssText).join('\n'); } catch { return ''; } }).join('\n');
    d.head.append(css); d.body.className = 'popped'; d.body.replaceChildren();
    o.host = el(d, 'div', 'host'); o.empty = el(d, 'p', 'waiting', 'Nothing to show yet. This section comes back here when it is ready.');
    o.note = el(d, 'div', 'note'); d.body.append(o.empty, o.host, o.note);
    o.win.addEventListener('pagehide', () => { if (o.doc === d) setTimeout(() => check(o), 0); });
    o.win.addEventListener('resize', () => { if (o.win.innerWidth > 100) { layout.windows[o.key] = { w: o.win.innerWidth, h: o.win.innerHeight }; store(); } });
  }
  function floatIn(o, w, h) {
    const f = o.float = el(document, 'div', 'float'); const bar = el(document, 'div', 'bar2', o.title.replace(/^\d+\.\s*/, ''));
    const n = [...out.values()].filter((x) => x.float).length;
    Object.assign(f.style, { width: `${Math.min(w, innerWidth - 40)}px`, height: `${Math.min(h, innerHeight - 40)}px`, left: `${20 + n * 24}px`, top: `${20 + n * 24}px` });
    o.host = el(document, 'div', 'host'); o.empty = el(document, 'p', 'waiting', 'Nothing to show yet. This section comes back here when it is ready.');
    let from = null;
    bar.addEventListener('pointerdown', (e) => { from = { x: e.clientX - f.offsetLeft, y: e.clientY - f.offsetTop }; bar.setPointerCapture(e.pointerId); });
    bar.addEventListener('pointermove', (e) => { if (from) { f.style.left = `${Math.max(0, Math.min(innerWidth - 80, e.clientX - from.x))}px`; f.style.top = `${Math.max(0, Math.min(innerHeight - 30, e.clientY - from.y))}px`; } });
    bar.addEventListener('pointerup', () => { from = null; });
    f.append(bar, o.empty, o.host); document.body.append(f);
  }
  /** Moves a section into its window and leaves a marker where it was. */
  function place(o, card) {
    if (card.isConnected && !o.host.contains(card)) {
      o.slot = el(document, 'div', 'slot'); const t = el(document, 'span', '', `${o.title}: in its own window`);
      const show = el(document, 'button', '', 'Show'), back = el(document, 'button', '', 'Put back');
      show.addEventListener('click', () => { if (o.win) shell('section_show', o); else document.body.append(o.float); });
      back.addEventListener('click', () => putBack(o.key));
      o.slot.append(t, show, back); card.before(o.slot);
    }
    o.card = card; card.classList.remove('edge'); setHeight(card, 0); o.host.append(card); o.empty.hidden = true; label(card, true);
    o.gone?.disconnect(); const Watch = (o.win ?? window).MutationObserver ?? MutationObserver;
    o.gone = new Watch(() => { if (o.card && !o.host.contains(o.card)) lost(o); }); o.gone.observe(o.host, { childList: true });
  }
  /** The page removed the section (a new plan is on its way): keep the window for the next one. */
  function lost(o) { o.gone?.disconnect(); o.card = null; o.slot?.remove(); o.slot = null; o.empty.hidden = false; }
  function putBack(key) {
    const o = out.get(key); if (!o) return; out.delete(key); o.gone?.disconnect();
    if (o.card) {
      if (o.slot?.isConnected) o.slot.replaceWith(o.card);
      setHeight(o.card, layout.heights[key]); label(o.card, false);
    }
    o.slot?.remove(); o.float?.remove();
    if (o.win && !o.win.closed) setTimeout(() => shell('section_close', o), 0);   // after the click that asked for it
  }
  /** Closed windows give their section back; a replaced page gets it again. */
  function check(o) {
    if (!o.win || out.get(o.key) !== o) return;
    if (o.win.closed) return putBack(o.key);
    let d = null; try { d = o.win.document; } catch { /* no longer ours */ }
    if (!d) return putBack(o.key);
    if (d !== o.doc && d.body) { const c = o.card; furnish(o); if (c) place(o, c); else o.empty.hidden = false; }
  }
  setInterval(() => {
    const s = right?.querySelector('.progress .ptop, .status')?.textContent?.trim() ?? '';
    for (const o of [...out.values()]) { check(o); if (o.note && o.note.textContent !== s) o.note.textContent = s; }
  }, 300);
  addEventListener('pagehide', () => { for (const o of out.values()) o.win?.close(); });

  // "Copy query" pressed in another window: only the window in front may use the clipboard
  if (navigator.clipboard) {
    const own = navigator.clipboard.writeText.bind(navigator.clipboard);
    navigator.clipboard.writeText = async (text) => {
      const o = [...out.values()].find((x) => x.win && !x.win.closed && x.doc.hasFocus()); if (!o) return own(text);
      try { await o.win.navigator.clipboard.writeText(text); } catch {
        const t = el(o.doc, 'textarea'); t.value = text; o.doc.body.append(t); t.select(); const ok = o.doc.execCommand('copy'); t.remove(); if (!ok) return own(text);
      }
    };
  }

  // ---------- the two columns ----------
  function columns() {
    const bar = el(document, 'div', 'split'); bar.title = 'Drag to resize; double click to reset'; right.before(bar);
    const set = (f) => { left.style.flex = f ? `0 0 calc(${(f * 100).toFixed(2)}% - 4px)` : ''; }; set(layout.split);
    let on = false;
    bar.addEventListener('pointerdown', (e) => { on = true; bar.setPointerCapture(e.pointerId); e.preventDefault(); });
    bar.addEventListener('pointermove', (e) => { if (!on) return; const r = cols.getBoundingClientRect(); layout.split = Math.max(0.15, Math.min(0.85, (e.clientX - r.left) / r.width)); set(layout.split); });
    const end = () => { if (on) { on = false; store(); } }; bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);
    bar.addEventListener('dblclick', () => { layout.split = null; set(null); store(); });
  }
  function start() {
    cols = document.querySelector('.cols'); left = cols?.querySelector(':scope > .left'); right = cols?.querySelector(':scope > .right');
    if (!left || !right) return void setTimeout(start, 50);
    columns();
    const all = () => { for (const c of cols.querySelectorAll('.card')) dress(c); };
    new MutationObserver(all).observe(cols, { childList: true, subtree: true }); all();
  }
  start();
})();
