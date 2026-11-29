{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('cs-cvic-' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('cs-cvic-' + k, JSON.stringify(v)); } catch (e) {} },
};
TASKS.forEach(prepare);

const DIFF = { 1: 'Lehká', 2: 'Střední', 3: 'Těžká' };
const RUN = {
  top: 'Console App, top-level statements (.NET 6+)',
  main: 'Console App, <code>class Program</code> + <code>Main</code>',
  win: 'Windows Forms App, prvky podle tabulky v řešení',
};

let st = {
  mode: store.get('mode', 'top'),
  sel: new Set(store.get('sel', ['promenne', 'operatory', 'vstup', 'podminky', 'cykly'])),
  diff: new Set(store.get('diff', [1, 2, 3])),
  earlier: store.get('earlier', true),
  all: store.get('all', false),
  done: new Set(store.get('done', [])),
  tab: 'set', set: [], libShown: 30, q: '',
};
const save = () => { store.set('mode', st.mode); store.set('sel', [...st.sel]); store.set('diff', [...st.diff]); store.set('earlier', st.earlier); store.set('all', st.all); };

// ---------- filtrování ----------
function visibleCats() { return CATS.filter(c => st.mode === 'win' || !c.win); }
function allowedSet() {
  const sel = [...st.sel].filter(id => st.mode === 'win' || !CAT[id].win);
  const allowed = new Set(sel.concat(BASICS));
  if (st.earlier && sel.length) {
    const max = Math.max(...sel.map(id => CAT[id].order));
    CATS.forEach(c => { if (CAT[c.id].order < max && (st.mode === 'win' || !c.win)) allowed.add(c.id); });
  }
  return { sel, allowed };
}
function matching() {
  const { sel, allowed } = allowedSet();
  if (!sel.length) return [];
  const core = sel.filter(id => !BASICS.includes(id));
  return TASKS.filter(t => availableIn(t, st.mode) && st.diff.has(t.d)
    && t.c.every(c => allowed.has(c)) && t.c.some(c => st.sel.has(c))
    && (!st.all || core.every(c => t.c.includes(c))));
}
const score = t => t.c.filter(c => st.sel.has(c) && !BASICS.includes(c)).length;

// vybere variantu, jejíž doplňkové kategorie (cx) jsou povolené
function pickVariant(t, rnd) {
  const { allowed } = allowedSet();
  const n = st.mode === 'win' && !t.isWin && t.winVariants.length ? null : t.count;
  let best = null;
  for (let i = 0; i < 40; i++) {
    const v = n === null ? t.winVariants[Math.floor(rnd() * t.winVariants.length)] : Math.floor(rnd() * n);
    if (!variantAllowed(t, v, st.mode)) continue;
    best = best ?? v;
    if (catsOf(t, params(t, v)).every(c => allowed.has(c))) return v;
  }
  return best ?? 0;
}

function generate() {
  const all = matching();
  const fresh = all.filter(t => !st.done.has(t.id));
  const pool = fresh.length ? fresh : all;
  const want = +$('#count').value;
  const r = Math.random;
  // váha: úlohy, které kombinují víc vybraných kategorií, dostanou přednost
  let bag = pool.slice();
  const out = [];
  const diffs = [...st.diff].sort();
  while (out.length < want && pool.length) {
    if (!bag.length) bag = pool.slice();
    const d = diffs[out.length % diffs.length];
    let cand = bag.filter(t => t.d === d); if (!cand.length) cand = bag;
    const weights = cand.map(t => 1 + score(t) * score(t));
    let x = r() * weights.reduce((a, b) => a + b, 0), k = 0;
    while (x > weights[k]) { x -= weights[k]; k++; }
    const t = cand[Math.min(k, cand.length - 1)];
    bag.splice(bag.indexOf(t), 1);
    out.push({ id: t.id, v: pickVariant(t, r) });
  }
  out.sort((a, b) => byId(a.id).d - byId(b.id).d);
  st.set = out; store.set('set', out); store.set('setMode', st.mode);
  st.tab = 'set'; render(true);
}
const byId = id => TASKS.find(t => t.id === id);

// ---------- zvýraznění C# ----------
const KW = 'abstract as base bool break byte case catch char class const continue default delegate do double else enum event false finally float for foreach get if in int interface internal is long new null object out override private protected public readonly ref return sealed set short static string struct switch this throw true try typeof uint ulong using var virtual void where while nameof'.split(' ');
const KWRE = new RegExp('(\\/\\/[^\\n]*)|(\\$?"(?:[^"\\\\\\n]|\\\\.)*")|(\'(?:[^\'\\\\\\n]|\\\\.)\')|\\b(\\d+(?:\\.\\d+)?[fFdDmM]?)\\b|\\b(' + KW.join('|') + ')\\b|\\b([A-Z][A-Za-z0-9_]*)(?=[\\s<.(\\[]|$)', 'g');
function hl(code) {
  let out = '', last = 0;
  code.replace(KWRE, (m, cm, s, ch, n, k, ty, i) => {
    out += esc(code.slice(last, i)); last = i + m.length;
    const cls = cm ? 'cm' : s || ch ? 's' : n ? 'n' : k ? 'k' : 'ty';
    out += `<span class="${cls}">${esc(m)}</span>`; return m;
  });
  return out + esc(code.slice(last));
}

// ---------- vykreslení ----------
function card(item, i, lib) {
  const t = byId(item.id); if (!t) return '';
  const p = params(t, item.v);
  const cats = catsOf(t, p);
  const sc = score(t);
  const combo = sc >= 2 ? `<span class="pill combo">Kombinace</span>` : '';
  const tags = cats.filter(c => !BASICS.includes(c) || t.c.every(x => BASICS.includes(x))).map(c => `<a class="pill c" href="${CAT[c].url}" target="_blank" rel="noopener">${esc(CAT[c].name)}</a>`).join('');
  const ex = t.ex ? val(t.ex, p) : '';
  const isDone = st.done.has(t.id);
  const conv = st.mode === 'win' && !t.isWin;
  const key = `${lib ? 'l' : 's'}${i}`;
  return `<article class="task" tabindex="0" title="Klikni pro detail" data-key="${key}" data-id="${t.id}" data-v="${item.v}">
  <div class="th"><h3>${lib ? '' : (i + 1) + '. '}${esc(val(t.t, p))}</h3><span class="num" title="Šablona a číslo varianty">#${item.v + 1}</span></div>
  <div class="meta"><span class="pill"><span class="dot d${t.d}"></span>${DIFF[t.d]}</span>${combo}${tags}</div>
  <p class="z">${val(t.z, p)}</p>
  ${ex ? `<p class="ex"><b>Příklad:</b> ${esc(ex)}</p>` : ''}
  ${conv ? '<p class="note">Vstupy z TextBoxů, výstup do víceřádkového TextBoxu.</p>' : ''}
  <div class="acts">
    <button class="btn sm" data-act="alg" aria-expanded="false">Algoritmus</button>
    <button class="btn sm" data-act="sol" aria-expanded="false">Řešení</button>
    <button class="btn sm" data-act="re" title="Stejná úloha s jinými čísly nebo tématem">Jiná varianta</button>
    <button class="btn sm" data-act="cz" title="Zkopíruje zadání jako komentář do kódu">Kopírovat zadání</button>
    <label class="done-l"><input type="checkbox" data-act="done" ${isDone ? 'checked' : ''}>Hotovo</label>
  </div>
  <div class="panel" data-panel="alg" hidden></div>
  <div class="panel" data-panel="sol" hidden></div>
</article>`;
}


function solHtml(t, p) {
  const sol = buildSolution(t, p, st.mode);
  let h = '';
  if (sol.controls) {
    h += '<table class="ctl stack"><thead><tr><th>Prvek</th><th>Name</th><th>Nastavení</th></tr></thead><tbody>' + sol.controls.map(c => `<tr><td>${esc(c[0])}</td><td>${esc(c[1])}</td><td>${esc(c[2])}</td></tr>`).join('') + '</tbody></table>';
  }
  const label = { top: 'Program.cs', main: 'Program.cs', win: 'Form1.cs' }[st.mode];
  h += `<div class="codebox"><div class="cbar"><span>${label}</span><button data-act="copy">Kopírovat</button></div><pre><code>${hl(sol.code)}</code></pre></div>`;
  return h;
}

function renderStats() {
  const tot = TASKS.filter(t => availableIn(t, st.mode));
  const vars = tot.reduce((a, t) => a + variantsFor(t, st.mode), 0);
  const doneN = tot.filter(t => st.done.has(t.id)).length;
  $('#progBar').style.width = (doneN / tot.length * 100) + '%';
  $('#progTxt').textContent = `Hotovo ${doneN} z ${tot.length} úloh`;
}

function renderSide() {
  document.querySelectorAll('#mode button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === st.mode));
  $('#runInfo').innerHTML = RUN[st.mode];
  const vc = visibleCats();
  $('#upto').innerHTML = '<option value="">Vše až po kapitolu…</option>' + vc.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('');
  $('#cats').innerHTML = GROUPS.filter(g => st.mode === 'win' || !g.win).map((g, gi) => `<div class="grp"><h3>${esc(g.g)}<button data-grp="${gi}">vše</button></h3><div class="chips">` +
    g.items.map(([id, name]) => `<label class="chip"><input type="checkbox" value="${id}" ${st.sel.has(id) ? 'checked' : ''}>${esc(name)}</label>`).join('') + '</div></div>').join('');
  document.querySelectorAll('#diffs input').forEach(i => i.checked = st.diff.has(+i.value));
  $('#optEarlier').checked = st.earlier; $('#optAll').checked = st.all;
}

function render(fresh) {
  enhance($('#upto')); enhance($('#count'));
  const pool = matching();
  const vars = pool.reduce((a, t) => a + variantsFor(t, st.mode), 0);
  const combos = pool.filter(t => score(t) >= 2).length;
  $('#match').textContent = pool.length ? `${pool.length} úloh · ${vars.toLocaleString('cs-CZ')} různých zadání · ${combos} kombinovaných úloh` : '';
  $('#tabSet').setAttribute('aria-selected', st.tab === 'set'); $('#tabLib').setAttribute('aria-selected', st.tab === 'lib'); $('#tabDone').setAttribute('aria-selected', st.tab === 'done');
  $('#search').hidden = st.tab !== 'lib'; $('#genBox').style.visibility = st.tab === 'set' ? 'visible' : 'hidden';
  const dn = TASKS.filter(t => st.done.has(t.id) && availableIn(t, st.mode)).length; $('#doneN').textContent = dn ? dn : '';
  $('#match').hidden = st.tab === 'done';
  const list = $('#list');
  if (st.tab === 'done') {
    const done = TASKS.filter(t => st.done.has(t.id) && availableIn(t, st.mode)).sort((a, b) => a.d - b.d);
    list.innerHTML = done.length ? done.map((t, i) => card({ id: t.id, v: st.mode === 'win' && !t.isWin ? t.winVariants[0] : 0 }, i, true)).join('') : '<div class="empty">Zatím nic. Úlohy označené jako hotové se přesunou sem.</div>';
    return;
  }
  if (!pool.length) {
    list.innerHTML = `<div class="empty">${st.sel.size ? 'Tomuhle výběru zatím nic neodpovídá.' : 'Vyber vlevo aspoň jednu kategorii.'} ${st.all ? 'Zkus vypnout „Jen úlohy, které kombinují všechny vybrané“.' : !st.earlier ? 'Zkus zapnout „látku z dřívějších kapitol“ – třeba pole se bez cyklů skoro neobejdou.' : 'Zkus přidat další kategorii nebo obtížnost.'}</div>`;
    return;
  }
  if (st.tab === 'set') {
    const ok = st.set.filter(it => { const t = byId(it.id); return t && pool.includes(t) && !st.done.has(t.id); });
    if (!ok.length) { list.innerHTML = `<div class="empty">Klikni na <b>Vygenerovat sadu</b> a dostaneš ${$('#count').value} zadání podle výběru vlevo.</div>`; return; }
    list.innerHTML = ok.map((it, i) => card(it, i, false)).join('');
  } else {
    const q = st.q.trim().toLowerCase();
    const items = pool.filter(t => !st.done.has(t.id)).sort((a, b) => a.d - b.d || score(b) - score(a))
      .map(t => {
        const base = st.mode === 'win' && !t.isWin ? t.winVariants[0] : 0;
        if (!q) return { id: t.id, v: base };
        // hledej i v dalších variantách (jiná témata mají jiné texty)
        const cand = st.mode === 'win' && !t.isWin ? t.winVariants.slice(0, 80) : Array.from({ length: Math.min(t.count, 80) }, (_, i) => i);
        for (const v of cand) { const p = params(t, v); if ((val(t.t, p) + ' ' + val(t.z, p) + ' ' + t.id).toLowerCase().includes(q)) return { id: t.id, v }; }
        return null;
      }).filter(Boolean);
    list.innerHTML = items.slice(0, st.libShown).map((it, i) => card(it, i, true)).join('') +
      (items.length > st.libShown ? `<button class="btn more" id="more">Zobrazit další (${items.length - st.libShown})</button>` : '') +
      (!items.length ? '<div class="empty">Nic nenalezeno.</div>' : '');
  }
  if (fresh) list.querySelectorAll('.task').forEach(el => el.classList.add('fresh'));
}

// ---------- vlastní select ----------
function enhance(sel) {
  let w = sel.nextElementSibling;
  if (!w || !w.classList.contains('dd')) { w = document.createElement('div'); w.className = 'dd'; sel.after(w); sel.hidden = true; }
  const cur = sel.options[sel.selectedIndex];
  w.innerHTML = `<button type="button" class="dd-b" aria-haspopup="listbox" aria-expanded="false">${esc(cur ? cur.text : '')}</button><ul class="dd-l" role="listbox" hidden>` +
    [...sel.options].map((o, i) => `<li role="option" tabindex="-1" data-i="${i}" aria-selected="${o.selected}">${esc(o.text)}</li>`).join('') + '</ul>';
}
function closeDd(except) { document.querySelectorAll('.dd').forEach(w => { if (w === except) return; w.querySelector('.dd-l').hidden = true; w.querySelector('.dd-b').setAttribute('aria-expanded', 'false'); }); }
function pickDd(li) {
  const w = li.closest('.dd'), sel = w.previousElementSibling;
  sel.selectedIndex = +li.dataset.i; sel.dispatchEvent(new Event('change', { bubbles: true }));
  enhance(sel); w.querySelector('.dd-b').focus();
}
document.addEventListener('click', e => {
  const b = e.target.closest('.dd-b'), li = e.target.closest('.dd-l li');
  if (li) { pickDd(li); return; }
  if (b) {
    const w = b.closest('.dd'), l = w.querySelector('.dd-l'), open = l.hidden;
    closeDd(w); l.hidden = !open; b.setAttribute('aria-expanded', open);
    if (open) (l.querySelector('[aria-selected=true]') || l.firstElementChild).focus();
    return;
  }
  closeDd();
});
document.addEventListener('keydown', e => {
  const li = e.target.closest && e.target.closest('.dd-l li'); if (!li) return;
  if (e.key === 'ArrowDown') { e.preventDefault(); (li.nextElementSibling || li).focus(); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); (li.previousElementSibling || li).focus(); }
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pickDd(li); }
  else if (e.key === 'Escape' || e.key === 'Tab') { const w = li.closest('.dd'); closeDd(); w.querySelector('.dd-b').focus(); }
});

// ---------- události ----------
$('#mode').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; st.mode = b.dataset.m; save(); renderSide(); renderStats(); if (store.get('setMode') !== st.mode) generate(); else render(); });
$('#cats').addEventListener('change', e => { if (e.target.type !== 'checkbox') return; e.target.checked ? st.sel.add(e.target.value) : st.sel.delete(e.target.value); save(); $('#upto').value = ''; render(); });
$('#cats').addEventListener('click', e => { const b = e.target.closest('button[data-grp]'); if (!b) return; const g = GROUPS.filter(g => st.mode === 'win' || !g.win)[+b.dataset.grp]; const all = g.items.every(([id]) => st.sel.has(id)); g.items.forEach(([id]) => all ? st.sel.delete(id) : st.sel.add(id)); save(); renderSide(); render(); });
$('#upto').addEventListener('change', e => { const id = e.target.value; if (!id) return; const o = CAT[id].order; st.sel = new Set(visibleCats().filter(c => CAT[c.id].order <= o).map(c => c.id)); save(); renderSide(); $('#upto').value = id; render(); });
$('#diffs').addEventListener('change', e => { const v = +e.target.value; e.target.checked ? st.diff.add(v) : st.diff.delete(v); save(); render(); });
$('#optEarlier').addEventListener('change', e => { st.earlier = e.target.checked; save(); render(); });
$('#optAll').addEventListener('change', e => { st.all = e.target.checked; save(); render(); });
$('#genBtn').addEventListener('click', generate);
$('#jump').addEventListener('click', () => $('#tasks').scrollIntoView({ behavior: 'smooth' }));
$('#tabSet').addEventListener('click', () => { st.tab = 'set'; render(); });
$('#tabLib').addEventListener('click', () => { st.tab = 'lib'; st.libShown = 30; render(); });
$('#tabDone').addEventListener('click', () => { st.tab = 'done'; render(); });
$('#search').addEventListener('input', e => { st.q = e.target.value; st.libShown = 30; render(); });
// ---------- zadání jako komentář ----------
function taskComment(t, p) {
  const tmp = document.createElement('div');
  tmp.innerHTML = val(t.z, p).replace(/<br\s*\/?>/g, '\n');
  const text = tmp.textContent;
  const wrap = (line, w = 90) => { const out = []; let cur = ''; for (const word of line.split(' ')) { if ((cur + ' ' + word).trim().length > w) { out.push(cur.trim()); cur = word; } else cur += ' ' + word; } if (cur.trim()) out.push(cur.trim()); return out; };
  const lines = [`${val(t.t, p)} (${DIFF[t.d].toLowerCase()})`, 'Kategorie: ' + catsOf(t, p).filter(c => !BASICS.includes(c) || t.c.every(x => BASICS.includes(x))).map(c => CAT[c].name).join(', '), ''];
  text.split('\n').forEach(l => lines.push(...wrap(l)));
  if (t.ex) { lines.push(''); lines.push(...wrap('Příklad: ' + val(t.ex, p))); }
  return '/*\n' + lines.map(l => l ? ' * ' + l : ' *').join('\n') + '\n */\n';
}
async function copyText(text, btn, label) {
  let ok = true;
  try { await navigator.clipboard.writeText(text); }
  catch (err) { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { ok = document.execCommand('copy'); } catch (e2) { ok = false; } ta.remove(); }
  btn.textContent = ok ? 'Zkopírováno' : 'Nepovedlo se';
  setTimeout(() => btn.textContent = label, 1600);
}

// ---------- vývojový diagram z kroků algoritmu ----------
const LEGEND = '<p class="legend">' +
  '<span><svg width="26" height="14"><rect x="1" y="1" width="24" height="12" rx="6" class="fs"/></svg>start / konec</span>' +
  '<span><svg width="26" height="14"><rect x="1" y="1" width="24" height="12" class="fs"/></svg>operace</span>' +
  '<span><svg width="26" height="14"><polygon points="6,1 25,1 20,13 1,13" class="fs"/></svg>vstup / výstup</span>' +
  '<span><svg width="26" height="16"><polygon points="13,1 25,8 13,15 1,8" class="fs"/></svg>podmínka (cyklus = podmínka + šipka zpět)</span></p>';
function algHtml(t, p) {
  const steps = val(t.a, p).concat(['Konec']);
  const groups = [];
  steps.forEach(s => { if (/^\s+/.test(s) && groups.length) groups[groups.length - 1].kids.push(s.trim()); else groups.push({ s, kids: [] }); });
  return '<ol class="alg">' + groups.map(g => `<li>${esc(g.s)}${g.kids.length ? '<ul>' + g.kids.map(k => `<li>${esc(k)}</li>`).join('') + '</ul>' : ''}</li>`).join('') + '</ol>';
}

// ---------- detail úlohy ----------
let detailKey = null;
function openDetail(id, v, key) {
  const t = byId(id); if (!t) return;
  const p = params(t, v);
  detailKey = key;
  const ex = t.ex ? val(t.ex, p) : '';
  const cats = catsOf(t, p).filter(c => !BASICS.includes(c) || t.c.every(x => BASICS.includes(x)));
  const conv = st.mode === 'win' && !t.isWin;
  const steps = val(t.a, p).concat(['Konec']);
  const d = $('#detail');
  d.dataset.id = id; d.dataset.v = v; d.dataset.key = key || '';
  d.querySelector('.dbody').innerHTML = `
    <div class="dhead"><div><h2>${esc(val(t.t, p))}</h2>
      <div class="meta"><span class="pill"><span class="dot d${t.d}"></span>${DIFF[t.d]}</span>${score(t) >= 2 ? '<span class="pill combo">Kombinace</span>' : ''}${cats.map(c => `<a class="pill c" href="${CAT[c].url}" target="_blank" rel="noopener">${esc(CAT[c].name)}</a>`).join('')}</div></div>
      <button class="x" data-act="close" aria-label="Zavřít">✕</button></div>
    <p class="z">${val(t.z, p)}</p>
    ${ex ? `<p class="ex"><b>Příklad:</b> ${esc(ex)}</p>` : ''}
    ${conv ? '<p class="note">Vstupy z TextBoxů, výstup do víceřádkového TextBoxu.</p>' : ''}
    <div class="acts">
      <button class="btn sm" data-act="cz">Kopírovat zadání</button>
      <button class="btn sm" data-act="re">Jiná varianta</button>
      <label class="done-l"><input type="checkbox" data-act="done" ${st.done.has(id) ? 'checked' : ''}>Hotovo</label>
    </div>
    <h3 class="dsec">Algoritmus</h3>
    <div class="algwrap"><div><p class="lbl">Vývojový diagram</p><div class="flow">${flowSvg(steps)}</div>${LEGEND}</div><div><p class="lbl">Kroky</p>${algHtml(t, p)}</div></div>
    <h3 class="dsec">Řešení</h3>
    <button class="btn sm" data-act="sol" aria-expanded="false">Zobrazit řešení</button>
    <div class="panel" data-panel="sol" hidden></div>`;
  if (!d.open) d.showModal();
  d.querySelector('.dbody').scrollTop = 0;
}

async function handleAct(btn, root, inDetail) {
  const t = byId(root.dataset.id); const v = +root.dataset.v; const p = params(t, v);
  const act = btn.dataset.act; const key = root.dataset.key;
  if (act === 'close') { $('#detail').close(); return; }
  if (act === 'alg' || act === 'sol') {
    const panel = root.querySelector(`[data-panel="${act}"]`);
    const open = panel.hidden;
    if (open && !panel.innerHTML) panel.innerHTML = act === 'alg' ? algHtml(t, p) : solHtml(t, p);
    panel.hidden = !open; btn.setAttribute('aria-expanded', open);
    if (inDetail && act === 'sol') btn.textContent = open ? 'Skrýt řešení' : 'Zobrazit řešení';
  } else if (act === 're') {
    const nv = pickVariant(t, Math.random);
    if (key && key[0] === 's') { st.set[+key.slice(1)] = { id: t.id, v: nv }; store.set('set', st.set); }
    const art = $(`#list .task[data-key="${key}"]`);
    if (art) { const tmp = document.createElement('div'); tmp.innerHTML = card({ id: t.id, v: nv }, +key.slice(1), key[0] === 'l'); const el = tmp.firstElementChild; el.classList.add('fresh'); art.replaceWith(el); }
    if (inDetail) openDetail(t.id, nv, key);
  } else if (act === 'copy') {
    copyText(buildSolution(t, p, st.mode).code, btn, 'Kopírovat');
  } else if (act === 'cz') {
    copyText(taskComment(t, p), btn, btn.textContent);
  }
}
function setDone(root, checked) {
  const id = root.dataset.id;
  checked ? st.done.add(id) : st.done.delete(id); store.set('done', [...st.done]);
  renderStats();
  const art = $(`#list .task[data-id="${id}"]`);
  if (art) art.classList.add('gone');
  setTimeout(() => render(), 250);
}

$('#list').addEventListener('click', e => {
  if (e.target.id === 'more') { st.libShown += 30; render(); return; }
  const art = e.target.closest('.task'); if (!art) return;
  const btn = e.target.closest('[data-act]');
  if (btn) { if (btn.tagName !== 'INPUT') handleAct(btn, art, false); return; }
  if (e.target.closest('a, label, .panel, input')) return;
  if (getSelection().toString()) return;
  openDetail(art.dataset.id, +art.dataset.v, art.dataset.key);
});
$('#list').addEventListener('change', e => { if (e.target.dataset.act === 'done') setDone(e.target.closest('.task'), e.target.checked); });
$('#list').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('task')) openDetail(e.target.dataset.id, +e.target.dataset.v, e.target.dataset.key); });
$('#detail').addEventListener('click', e => {
  const d = $('#detail');
  if (e.target === d) { d.close(); return; }
  const btn = e.target.closest('[data-act]');
  if (btn && btn.tagName !== 'INPUT') handleAct(btn, d, true);
});
$('#detail').addEventListener('change', e => { if (e.target.dataset.act === 'done') setDone($('#detail'), e.target.checked); });

// start
if (!['top', 'main', 'win'].includes(st.mode)) st.mode = 'top';
st.set = store.get('setMode') === st.mode ? store.get('set', []) : [];
renderSide(); renderStats();
if (!st.set.length) generate(); else render();
}
