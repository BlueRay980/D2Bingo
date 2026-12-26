// D2 Raid Bingo — app logic. Squares live in squares.js.
(() => {
  'use strict';

  const CATS = window.BINGO_CATEGORIES.map(c => ({ ...c, c: c.color }));
  const ITEMS = [];
  CATS.forEach(cat => cat.items.forEach((x, i) => {
    const [t, g] = Array.isArray(x) ? x : [x, null];
    ITEMS.push({ id: cat.id + i, t, g, cat });
  }));
  const byId = Object.fromEntries(ITEMS.map(i => [i.id, i]));

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const STORAGE_KEY = 'd2bingo.v1';

  let S = {
    on: CATS.map(c => c.id), size: 5, free: true, balanced: true, noconf: true,
    sort: 'random', look: 'light', card: [], marked: [],
  };
  let editing = false;

  // ---------- helpers ----------
  const shuf = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pool = () => ITEMS.filter(i => S.on.includes(i.cat.id));
  const hasFree = () => S.free && S.size % 2 === 1;
  const centerIdx = () => (S.size * S.size - 1) / 2;
  const slots = () => S.size * S.size - (hasFree() ? 1 : 0);

  // Pick n square ids, skipping any in `exclude` and (optionally) contradictions.
  function draw(n, exclude = []) {
    const used = new Set(exclude);
    const groups = new Set(exclude.map(id => byId[id]?.g).filter(Boolean));
    const ok = i => !used.has(i.id) && !(S.noconf && i.g && groups.has(i.g));
    const take = i => { used.add(i.id); if (i.g) groups.add(i.g); return i.id; };
    const out = [];

    if (S.balanced) {
      // Round-robin across enabled categories so big categories don't dominate.
      const lists = shuf(CATS.filter(c => S.on.includes(c.id)))
        .map(c => shuf(ITEMS.filter(i => i.cat === c)));
      let progress = true;
      while (out.length < n && progress) {
        progress = false;
        for (const list of lists) {
          if (out.length >= n) break;
          while (list.length) {
            const i = list.shift();
            if (ok(i)) { out.push(take(i)); progress = true; break; }
          }
        }
      }
    } else {
      for (const i of shuf(pool())) {
        if (out.length >= n) break;
        if (ok(i)) out.push(take(i));
      }
    }
    return out;
  }

  function shuffle() {
    let ids = draw(slots());
    if (S.sort === 'cat') {
      const order = CATS.map(c => c.id);
      ids.sort((a, b) => order.indexOf(byId[a].cat.id) - order.indexOf(byId[b].cat.id));
    } else {
      ids = shuf(ids);
    }
    if (hasFree()) ids.splice(centerIdx(), 0, 'FREE');
    S.card = ids;
    S.marked = hasFree() ? [centerIdx()] : [];
    render();
  }

  function lines() {
    const n = S.size, L = [], r = [...Array(n).keys()];
    for (const row of r) L.push(r.map(c => row * n + c));
    for (const col of r) L.push(r.map(row => row * n + col));
    L.push(r.map(i => i * n + i));
    L.push(r.map(i => i * n + n - 1 - i));
    return L;
  }

  // ---------- rendering ----------
  function render() {
    const n = S.size, m = new Set(S.marked), card = $('card');
    card.style.gridTemplateColumns = `repeat(${n},minmax(0,1fr))`;
    card.style.gridTemplateRows = `repeat(${n},minmax(0,1fr))`;
    card.classList.toggle('editing', editing);
    card.classList.toggle('dark', S.look === 'dark');

    const wins = S.card.length === n * n ? lines().filter(l => l.every(i => m.has(i))) : [];
    const winSet = new Set(wins.flat());

    card.innerHTML = S.card.map((id, i) => {
      const win = winSet.has(i) ? ' win' : '';
      if (id === 'FREE') return `<div class="sq free${win ? ' on' + win : ''}" data-i="${i}"><span class="t">Free!</span></div>`;
      const it = byId[id];
      if (!it) return `<div class="sq" data-i="${i}"><span class="t">—</span></div>`;
      const on = m.has(i);
      return `<div class="sq${on ? ' on' : ''}${win}" role="button" tabindex="0" aria-pressed="${on}" aria-label="${esc(it.t)} (${esc(it.cat.name)})" data-i="${i}"><span class="t">${esc(it.t)}</span></div>`;
    }).join('');
    fit();

    const st = $('status');
    st.classList.toggle('on', wins.length > 0);
    st.textContent = wins.length > 1 ? `BINGO ×${wins.length}` : 'BINGO';
    renderSide();
    save();
  }

  // Grow each square's text as large as it can go without overflowing.
  function fit() {
    for (const sq of document.querySelectorAll('#card .sq')) {
      const t = sq.firstElementChild, cs = getComputedStyle(sq);
      const w = sq.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const h = sq.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      if (w <= 0 || h <= 0) continue;
      let lo = 6, hi = Math.max(8, h * 0.55);
      for (let k = 0; k < 12; k++) {
        const mid = (lo + hi) / 2;
        t.style.fontSize = mid + 'px';
        if (t.scrollWidth <= t.clientWidth + 0.5 && t.offsetWidth <= w + 1 && t.offsetHeight <= h + 0.5) lo = mid;
        else hi = mid;
      }
      t.style.fontSize = lo + 'px';
    }
  }

  function renderSide() {
    $('cats').innerHTML = CATS.map(c =>
      `<label class="cat" style="--c:${c.c}"><input type="checkbox" data-c="${c.id}" ${S.on.includes(c.id) ? 'checked' : ''}><span class="dot"></span><b>${esc(c.name)}</b><small>${c.items.length}</small></label>`
    ).join('');

    const p = pool().length, need = slots(), pe = $('pool');
    pe.textContent = `${p} squares in pool · ${need} needed` + (p < need ? ' — not enough, cards will have blanks' : '');
    pe.className = p < need ? 'bad' : '';

    $('groups').innerHTML = CATS.map(c =>
      `<div class="grp${S.on.includes(c.id) ? '' : ' off'}" style="--c:${c.c}"><h3>${esc(c.name)}<span>${c.items.length}</span></h3><ul>${ITEMS.filter(i => i.cat === c).map(i => `<li>${esc(i.t)}</li>`).join('')}</ul></div>`
    ).join('');

    $('look').value = S.look; $('size').value = S.size; $('free').checked = S.free;
    $('balanced').checked = S.balanced; $('noconf').checked = S.noconf; $('sort').value = S.sort;
  }

  function tap(i) {
    if (S.card[i] === 'FREE') return;
    if (editing) {
      const rest = S.card.filter((x, j) => j !== i && x !== 'FREE');
      const [nid] = draw(1, rest);
      if (nid) { S.card[i] = nid; S.marked = S.marked.filter(x => x !== i); }
    } else {
      S.marked = S.marked.includes(i) ? S.marked.filter(x => x !== i) : [...S.marked, i];
    }
    render();
  }

  function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(S)); } catch (e) { /* storage off */ } }

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (saved && Array.isArray(saved.card) && saved.card.length && saved.card.every(id => id === 'FREE' || byId[id])) {
        S = { ...S, ...saved };
        S.on = S.on.filter(id => CATS.some(c => c.id === id));
        return true;
      }
    } catch (e) { /* ignore */ }
    return false;
  }

  // ---------- events ----------
  $('card').addEventListener('click', e => { const s = e.target.closest('.sq'); if (s) tap(+s.dataset.i); });
  $('card').addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.sq')) { e.preventDefault(); tap(+e.target.dataset.i); }
  });
  $('cats').addEventListener('change', e => {
    const c = e.target.dataset.c; if (!c) return;
    S.on = e.target.checked ? [...new Set([...S.on, c])] : S.on.filter(x => x !== c);
    shuffle();
  });
  $('all').onclick = () => { S.on = CATS.map(c => c.id); shuffle(); };
  $('none').onclick = () => { S.on = []; shuffle(); };
  $('shuffle').onclick = shuffle;
  $('clear').onclick = () => { S.marked = hasFree() ? [centerIdx()] : []; render(); };
  $('edit').onclick = () => {
    editing = !editing;
    $('edit').setAttribute('aria-pressed', editing);
    $('edit').textContent = editing ? 'Done rerolling' : 'Reroll squares';
    render();
  };
  $('copy').onclick = async () => {
    const n = S.size, rows = [];
    for (let r = 0; r < n; r++) rows.push(S.card.slice(r * n, r * n + n).map(id => id === 'FREE' ? 'FREE' : (byId[id]?.t || '—')).join(' | '));
    try { await navigator.clipboard.writeText('D2 raid bingo\n' + rows.join('\n')); $('copy').textContent = 'Copied'; }
    catch (e) { $('copy').textContent = 'Copy blocked'; }
    setTimeout(() => { $('copy').textContent = 'Copy card'; }, 1500);
  };
  $('look').onchange = e => { S.look = e.target.value; render(); };
  $('size').onchange = e => { S.size = +e.target.value; shuffle(); };
  $('free').onchange = e => { S.free = e.target.checked; shuffle(); };
  $('balanced').onchange = e => { S.balanced = e.target.checked; shuffle(); };
  $('noconf').onchange = e => { S.noconf = e.target.checked; shuffle(); };
  $('sort').onchange = e => { S.sort = e.target.value; shuffle(); };

  new ResizeObserver(() => fit()).observe($('card'));
  document.fonts?.ready?.then(fit);

  if (load()) render(); else shuffle();
})();
