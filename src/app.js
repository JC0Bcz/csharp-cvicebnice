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
  // úloha smí obsahovat jen zaškrtnutou (probranou) látku
  const allowed = new Set(sel);
  return { sel, allowed };
}
function matching() {
  const { sel, allowed } = allowedSet();
  if (!sel.length) return [];
  const core = sel.filter(id => !BASICS.includes(id));
  return TASKS.filter(t => availableIn(t, st.mode) && st.diff.has(t.d)
    && t.c.every(c => allowed.has(c)) && okVariants(t, allowed).length > 0
    && (!st.all || core.every(c => t.c.includes(c))));
}
// varianty úlohy, jejichž veškerá látka (včetně doplňkové cx) je zaškrtnutá – výsledek se pamatuje
const okCache = new Map();
function okVariants(t, allowed) {
  const key = t.id + '|' + st.mode + '|' + [...allowed].sort().join(',');
  if (okCache.has(key)) return okCache.get(key);
  const n = Math.min(t.count, 200), out = [];
  for (let v = 0; v < n; v++) if (variantAllowed(t, v, st.mode) && (!t.cx || catsOf(t, params(t, v)).every(c => allowed.has(c)))) out.push(v);
  okCache.set(key, out);
  return out;
}
const score = t => t.c.filter(c => st.sel.has(c) && !BASICS.includes(c)).length;

// vybere variantu, jejíž doplňkové kategorie (cx) jsou povolené
function pickVariant(t, rnd) {
  const { allowed } = allowedSet();
  const ok = okVariants(t, allowed);
  // šablony s víc než 200 variantami bez doplňkové látky: libovolná povolená varianta
  if (!t.cx && t.count > 200) { for (let i = 0; i < 40; i++) { const v = Math.floor(rnd() * t.count); if (variantAllowed(t, v, st.mode)) return v; } }
  return ok.length ? ok[Math.floor(rnd() * ok.length)] : 0;
}

function generate() {
  const all = matching();
  const fresh = all.filter(t => !st.done.has(t.id));
  const pool = fresh.length ? fresh : all;
  const want = +$('#count').value;
  const r = Math.random;
  // váha: úlohy, které kombinují víc vybraných kategorií, dostanou přednost
  let bag = pool.slice();
  const recent = store.get('recent', []);
  const out = [];
  const diffs = [...st.diff].sort();
  while (out.length < want && pool.length) {
    if (!bag.length) bag = pool.slice();
    const d = diffs[out.length % diffs.length];
    let cand = bag.filter(t => t.d === d); if (!cand.length) cand = bag;
    // zhruba 2/3 sady tvoří úlohy z praxe (★), zbytek klasické
    const real = bag.filter(t => t.ne), realD = cand.filter(t => t.ne);
    if (real.length && r() < 0.67) cand = realD.length ? realD : real;
    else if (realD.length < cand.length) cand = cand.filter(t => !t.ne);
    const weights = cand.map(t => (1 + score(t) * score(t)) * (recent.includes(t.id) ? 0.15 : 1));
    let x = r() * weights.reduce((a, b) => a + b, 0), k = 0;
    while (x > weights[k]) { x -= weights[k]; k++; }
    const t = cand[Math.min(k, cand.length - 1)];
    bag.splice(bag.indexOf(t), 1);
    const it = { id: t.id, v: pickVariant(t, r) };
    // asi každé čtvrté zadání je „oprav chybu“ v hotovém kódu
    if (r() < 0.25 && mutate(buildSolution(t, params(t, it.v), st.mode).code, 0)) { it.kind = 'fix'; it.m = (r() * 1e6) | 0; }
    out.push(it);
  }
  store.set('recent', out.map(x => x.id).concat(recent).slice(0, 40));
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
// ---------- „Oprav chybu“: do správného řešení se vloží jedna chyba ----------
const MUT = [
  [/ <= /, ' < ', 'Zkontroluj hranice v podmínkách (< vs. <=).'], [/ < /, ' <= ', 'Zkontroluj hranice v podmínkách (< vs. <=).'],
  [/ >= /, ' > ', 'Zkontroluj porovnání (> vs. >=).'], [/ > /, ' >= ', 'Zkontroluj porovnání (> vs. >=).'],
  [/ == /, ' != ', 'Podívej se na porovnání rovnosti.'], [/ != /, ' == ', 'Podívej se na porovnání rovnosti.'],
  [/ && /, ' || ', 'Zkontroluj logické operátory.'], [/ \|\| /, ' && ', 'Zkontroluj logické operátory.'],
  [/ \+= /, ' -= ', 'Zkontroluj, jak se mění proměnná v cyklu.'], [/\+\+\)/, '--)', 'Zkontroluj krok cyklu.'],
  [/ = 0;/, ' = 1;', 'Zkontroluj počáteční hodnoty proměnných.'], [/ \* /, ' + ', 'Zkontroluj výpočet.'],
];
function mutate(code, seed) {
  const lines = code.split('\n'), cands = [];
  lines.forEach((l, i) => {
    if (/^\s*(\/\/|using |class |public partial|namespace)/.test(l)) return;
    const masked = l.replace(/\$?"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)'/g, m => ' '.repeat(m.length));
    MUT.forEach(([re, to, hint]) => { const m = masked.match(re); if (m) cands.push({ i, at: m.index, len: m[0].length, to, hint }); });
  });
  if (!cands.length) return null;
  const c = cands[seed % cands.length], orig = lines[c.i];
  lines[c.i] = orig.slice(0, c.at) + c.to + orig.slice(c.at + c.len);
  return { code: lines.join('\n'), line: c.i, orig, bad: lines[c.i], hint: c.hint };
}
function card(item, i, lib, si = i) {
  if (item.kind === 'fix') return fixCard(item, i, si);
  const t = byId(item.id); if (!t) return '';
  const p = params(t, item.v);
  const cats = catsOf(t, p);
  const sc = score(t);
  const best = store.get('times', {})[t.id];
  const combo = (t.ws ? '<span class="pill ws">Pracovní list</span>' : '') + (sc >= 2 && !t.ws ? `<span class="pill combo">Kombinace</span>` : '') + (best ? `<span class="pill" title="Tvůj nejlepší čas">⏱ ${fmtTime(best)}</span>` : '');
  const tags = cats.filter(c => !BASICS.includes(c) || t.c.every(x => BASICS.includes(x))).map(c => `<a class="pill c" href="${CAT[c].url}" target="_blank" rel="noopener">${esc(CAT[c].name)}</a>`).join('');
  const ex = t.ex ? val(t.ex, p) : '';
  const isDone = st.done.has(t.id);
  const conv = st.mode === 'win' && !t.isWin;
  const key = `${lib ? 'l' : 's'}${si}`;
  return `<article class="task" tabindex="0" title="Klikni pro detail" data-key="${key}" data-id="${t.id}" data-v="${item.v}">
  <div class="th"><h3>${lib ? '' : (i + 1) + '. '}${esc(val(t.t, p))}${t.ne ? '<span class="star" title="Úloha s konkrétními pravidly z praxe">★</span>' : ''}</h3><span class="num" title="Šablona a číslo varianty">#${item.v + 1}</span></div>
  <div class="meta"><span class="pill"><span class="dot d${t.d}"></span>${DIFF[t.d]}</span>${combo}${tags}</div>
  <div class="z">${val(t.z, p)}</div>
  ${ex ? `<p class="ex"><b>Příklad:</b> ${esc(ex)}</p>` : ''}
  ${t.rz ? `<p class="chal"><b>Rozšíření:</b> ${esc(val(t.rz, p))}</p>` : ''}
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


function fixCard(item, i, si) {
  const t = byId(item.id); if (!t) return '';
  const p = params(t, item.v), mu = mutate(buildSolution(t, p, st.mode).code, item.m);
  if (!mu) return card({ id: item.id, v: item.v }, i, false, si);
  const key = 's' + si;
  return `<article class="task" data-kind="fix" data-key="${key}" data-id="${t.id}" data-v="${item.v}" data-m="${item.m}">
  <div class="th"><h3>${i + 1}. Oprav chybu: ${esc(val(t.t, p))}${t.ne ? '<span class="star" title="Úloha s konkrétními pravidly z praxe">★</span>' : ''}</h3><span class="num">#${item.v + 1}</span></div>
  <div class="meta"><span class="pill"><span class="dot d${t.d}"></span>${DIFF[t.d]}</span><span class="pill fix">Oprav kód</span></div>
  <div class="z"><b>Program má řešit:</b> ${val(t.z, p)}</div>
  <p class="z">Kód se přeloží, ale v jednom řádku je chyba, takže nedělá, co má. Najdi ji, oprav a vysvětli, co by se stalo.</p>
  <div class="codebox"><div class="cbar"><span>${st.mode === 'win' ? 'Form1.cs' : 'Program.cs'} (s chybou)</span><button data-act="copyfix">Kopírovat</button></div><pre><code>${hl(mu.code)}</code></pre></div>
  <p class="fixhint" data-panel="fh" hidden></p>
  <div class="acts" style="margin-top:10px">
    <button class="btn sm" data-act="fhint">Nápověda</button>
    <button class="btn sm" data-act="fshow">Ukázat chybu</button>
    <button class="btn sm" data-act="re">Jiná chyba</button>
    <label class="done-l"><input type="checkbox" data-act="done" ${st.done.has(t.id) ? 'checked' : ''}>Hotovo</label>
  </div>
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
  if (typeof renderPlayer === 'function') renderPlayer();
}

function renderSide() {
  document.querySelectorAll('#mode button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === st.mode));
  $('#runInfo').innerHTML = RUN[st.mode];
  const vc = visibleCats();
  $('#upto').innerHTML = '<option value="">Vše až po kapitolu…</option>' + vc.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('');
  $('#cats').innerHTML = GROUPS.filter(g => st.mode === 'win' || !g.win).map((g, gi) => `<div class="grp"><h3>${esc(g.g)}<button data-grp="${gi}">vše</button></h3><div class="chips">` +
    g.items.map(([id, name]) => `<label class="chip"><input type="checkbox" value="${id}" ${st.sel.has(id) ? 'checked' : ''}>${esc(name)}</label>`).join('') + '</div></div>').join('');
  document.querySelectorAll('#diffs input').forEach(i => i.checked = st.diff.has(+i.value));
  $('#optAll').checked = st.all;
}

function render(fresh) {
  enhance($('#upto')); enhance($('#count'));
  const pool = matching();
  const vars = pool.reduce((a, t) => a + variantsFor(t, st.mode), 0);
  const combos = pool.filter(t => score(t) >= 2).length;
  $('#match').textContent = pool.length ? `${pool.length} úloh · ${vars.toLocaleString('cs-CZ')} různých zadání · ${combos} kombinovaných úloh` : '';
  $('#tabSet').setAttribute('aria-selected', st.tab === 'set'); $('#tabLib').setAttribute('aria-selected', st.tab === 'lib'); $('#tabDone').setAttribute('aria-selected', st.tab === 'done'); $('#tabProj').setAttribute('aria-selected', st.tab === 'proj'); $('#tabSchool').setAttribute('aria-selected', st.tab === 'school');
  $('#search').hidden = st.tab !== 'lib'; $('#genBox').style.visibility = st.tab === 'set' ? 'visible' : 'hidden';
  const dn = TASKS.filter(t => st.done.has(t.id) && availableIn(t, st.mode)).length; $('#doneN').textContent = dn ? dn : '';
  $('#match').hidden = st.tab === 'done' || st.tab === 'proj' || st.tab === 'school';
  const list = $('#list');
  if (st.tab === 'proj') { renderProjects(list); return; }
  if (st.tab === 'school') { renderSchool(list); return; }
  if (st.tab === 'done') {
    const done = TASKS.filter(t => st.done.has(t.id) && availableIn(t, st.mode)).sort((a, b) => a.d - b.d);
    list.innerHTML = done.length ? done.map((t, i) => card({ id: t.id, v: st.mode === 'win' && !t.isWin ? t.winVariants[0] : 0 }, i, true)).join('') : '<div class="empty">Zatím nic. Úlohy označené jako hotové se přesunou sem.</div>';
    return;
  }
  if (!pool.length) {
    list.innerHTML = `<div class="empty">${st.sel.size ? 'Tomuhle výběru zatím nic neodpovídá.' : 'Vyber vlevo aspoň jednu kategorii.'} ${st.all ? 'Zkus vypnout „Jen úlohy, které kombinují všechny vybrané“.' : 'Úloha se ukáže, jen když je probraná všechna její látka – zkus zaškrtnout další kategorii (třeba pole se bez cyklů skoro neobejdou) nebo obtížnost.'}</div>`;
    return;
  }
  if (st.tab === 'set') {
    const ok = st.set.filter(it => { const t = byId(it.id); return t && pool.includes(t) && !st.done.has(t.id); });
    if (!ok.length) { list.innerHTML = `<div class="empty">Klikni na <b>Vygenerovat sadu</b> a dostaneš ${$('#count').value} zadání podle výběru vlevo.</div>`; return; }
    list.innerHTML = ok.map((it, i) => card(it, i, false, st.set.indexOf(it))).join('');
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
$('#optAll').addEventListener('change', e => { st.all = e.target.checked; save(); render(); });
$('#genBtn').addEventListener('click', generate);
$('#jump').addEventListener('click', () => $('#tasks').scrollIntoView({ behavior: 'smooth' }));
$('#tabSet').addEventListener('click', () => { st.tab = 'set'; render(); });
$('#tabLib').addEventListener('click', () => { st.tab = 'lib'; st.libShown = 30; render(); });
$('#tabDone').addEventListener('click', () => { st.tab = 'done'; render(); });
$('#tabProj').addEventListener('click', () => { st.tab = 'proj'; render(); });
$('#tabSchool').addEventListener('click', () => { st.tab = 'school'; render(); });
$('#search').addEventListener('input', e => { st.q = e.target.value; st.libShown = 30; render(); });
// ---------- zadání jako komentář ----------
function taskComment(t, p) {
  const tmp = document.createElement('div');
  tmp.innerHTML = val(t.z, p).replace(/<br\s*\/?>/g, '\n').replace(/<li>/g, '\n- ').replace(/<h4>/g, '\n\n').replace(/<\/h4>/g, ':').replace(/<\/ul>/g, '\n').replace(/<summary>[\s\S]*?<\/summary>/g, '\nUkázka výstupu:\n');
  const text = tmp.textContent;
  const wrap = (line, w = 90) => { const out = []; let cur = ''; for (const word of line.split(' ')) { if ((cur + ' ' + word).trim().length > w) { out.push(cur.trim()); cur = word; } else cur += ' ' + word; } if (cur.trim()) out.push(cur.trim()); return out; };
  const lines = [`${val(t.t, p)} (${DIFF[t.d].toLowerCase()})`, 'Kategorie: ' + catsOf(t, p).filter(c => !BASICS.includes(c) || t.c.every(x => BASICS.includes(x))).map(c => CAT[c].name).join(', '), ''];
  text.split('\n').forEach(l => lines.push(...wrap(l)));
  if (t.ex) { lines.push(''); lines.push(...wrap('Příklad: ' + val(t.ex, p))); }
  if (t.rz) { lines.push(''); lines.push(...wrap('Rozšíření: ' + val(t.rz, p))); }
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
// kroky i diagram se počítají z kódu řešení (alg.js)
function algHtml(t, p) { return algStepsHtml(algFor(t, p)); }

// ---------- detail úlohy ----------
let detailKey = null;
function openDetail(id, v, key) {
  const t = byId(id); if (!t) return;
  const p = params(t, v);
  detailKey = key;
  const ex = t.ex ? val(t.ex, p) : '';
  const cats = catsOf(t, p).filter(c => !BASICS.includes(c) || t.c.every(x => BASICS.includes(x)));
  const conv = st.mode === 'win' && !t.isWin;
  const A = algFor(t, p);
  const d = $('#detail');
  delete d.dataset.proj; delete d.dataset.profile; delete d.dataset.sch;
  d.dataset.id = id; d.dataset.v = v; d.dataset.key = key || '';
  d.querySelector('.dbody').innerHTML = `
    <div class="dhead"><div><h2>${esc(val(t.t, p))}</h2>
      <div class="meta"><span class="pill"><span class="dot d${t.d}"></span>${DIFF[t.d]}</span>${score(t) >= 2 ? '<span class="pill combo">Kombinace</span>' : ''}${cats.map(c => `<a class="pill c" href="${CAT[c].url}" target="_blank" rel="noopener">${esc(CAT[c].name)}</a>`).join('')}</div></div>
      <button class="x" data-act="close" aria-label="Zavřít">✕</button></div>
    <div class="z">${val(t.z, p)}</div>
    ${t.rz ? `<p class="chal"><b>Rozšíření:</b> ${esc(val(t.rz, p))}</p>` : ''}
    ${ex ? `<p class="ex"><b>Příklad:</b> ${esc(ex)}</p>` : ''}
    ${conv ? '<p class="note">Vstupy z TextBoxů, výstup do víceřádkového TextBoxu.</p>' : ''}
    <div class="acts">
      <button class="btn sm" data-act="cz">Kopírovat zadání</button>
      <button class="btn sm" data-act="re">Jiná varianta <kbd>N</kbd></button>
      <button class="btn sm sw${sw.id === id ? ' on' : ''}" data-act="sw" title="Změř si, jak dlouho ti úloha trvá – zastaví se, až zaškrtneš Hotovo">⏱ <span>${sw.id === id ? fmtTime((Date.now() - sw.start) / 1000) : 'Stopky'}</span></button>
      <label class="done-l"><input type="checkbox" data-act="done" ${st.done.has(id) ? 'checked' : ''}>Hotovo</label>
    </div>
    <h3 class="dsec">Algoritmus <kbd>A</kbd></h3>
    ${veil('alg', 'Zobrazit algoritmus', `<div class="algwrap"><div><p class="lbl">Vývojový diagram</p><div class="flow">${algFlowHtml(A)}</div>${LEGEND}</div><div><p class="lbl">Kroky</p>${algStepsHtml(A)}</div></div>`)}
    <h3 class="dsec">Řešení <kbd>R</kbd></h3>
    ${veil('sol', 'Zobrazit řešení', solHtml(t, p))}`;
  if (!d.open) d.showModal();
  d.querySelector('.dbody').scrollTop = 0;
}

// ---------- stopky k úloze ----------
const fmtTime = x => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
const sw = { id: null, start: 0, timer: 0 };
function swTick() { const b = $('#detail .sw span'); if (b && $('#detail').dataset.id === sw.id) b.textContent = fmtTime((Date.now() - sw.start) / 1000); }
function swToggle(id) {
  clearInterval(sw.timer);
  if (sw.id === id) { sw.id = null; const b = $('#detail .sw'); if (b) { b.classList.remove('on'); b.querySelector('span').textContent = 'Stopky'; } return; }
  sw.id = id; sw.start = Date.now(); sw.timer = setInterval(swTick, 500);
  const b = $('#detail .sw'); if (b) { b.classList.add('on'); swTick(); }
}
function swFinish(id) {
  if (sw.id !== id) return;
  const sec = Math.round((Date.now() - sw.start) / 1000); clearInterval(sw.timer); sw.id = null;
  const times = store.get('times', {}); const prev = times[id];
  if (!prev || sec < prev) { times[id] = sec; store.set('times', times); }
  toast(`<small>Hotovo za ${fmtTime(sec)}</small><b>${!prev ? 'První čas zapsán' : sec < prev ? 'Nový osobní rekord!' : 'Rekord je ' + fmtTime(prev)}</b>`, true);
  const b = $('#detail .sw'); if (b) { b.classList.remove('on'); b.querySelector('span').textContent = fmtTime(sec); }
}

// rozmazaný obsah, který se po kliknutí animovaně odkryje
const veil = (k, label, html) => `<div class="veil" data-veil="${k}"><div class="veil-c" aria-hidden="true" inert>${html}</div><button class="veil-b" data-act="unveil"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>${label}</button></div>`;
function unveil(v) {
  if (!v || v.classList.contains('open')) return;
  const c = v.querySelector('.veil-c');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) {
    // diagram se „nakreslí“ shora dolů, kroky a řádky kódu najíždějí postupně
    v.querySelectorAll('.fsvg').forEach(svg => {
      const H = svg.viewBox.baseVal.height || 1;
      svg.querySelectorAll('line, polyline').forEach(el => { const len = el.getTotalLength ? el.getTotalLength() : 100; const y = el.getBBox().y; el.style.setProperty('--len', len); el.style.setProperty('--d', (y / H * 1.1).toFixed(3) + 's'); el.classList.add('dr'); });
      svg.querySelectorAll('rect, polygon, text').forEach(el => { const y = el.getBBox ? el.getBBox().y : 0; el.style.setProperty('--d', (y / H * 1.1).toFixed(3) + 's'); el.classList.add('pop'); });
    });
    v.querySelectorAll('.alg li').forEach((el, i) => { el.style.setProperty('--d', Math.min(i * 0.035, 1.2) + 's'); el.classList.add('slide'); });
    v.querySelectorAll('.codebox code').forEach(code => { code.innerHTML = code.innerHTML.split('\n').map((l, i) => `<span class="cl" style="--d:${Math.min(i * 0.018, 1.1)}s">${l}</span>`).join('\n'); });
  }
  c.removeAttribute('inert'); c.removeAttribute('aria-hidden');
  v.classList.add('open');
}

async function handleAct(btn, root, inDetail) {
  const t = byId(root.dataset.id); const v = +root.dataset.v; const p = params(t, v);
  const act = btn.dataset.act; const key = root.dataset.key;
  if (act === 'close') { $('#detail').close(); return; }
  if (act === 'unveil') { unveil(btn.closest('.veil')); return; }
  if (act === 'sw') { swToggle(root.dataset.id); return; }
  if (act === 'alg' || act === 'sol') {
    const panel = root.querySelector(`[data-panel="${act}"]`);
    const open = panel.hidden;
    if (open && !panel.innerHTML) panel.innerHTML = act === 'alg' ? algHtml(t, p) : solHtml(t, p);
    panel.hidden = !open; btn.setAttribute('aria-expanded', open);
    if (inDetail && act === 'sol') btn.textContent = open ? 'Skrýt řešení' : 'Zobrazit řešení';
  } else if (act === 'fhint' || act === 'fshow' || act === 'copyfix') {
    const mu = mutate(buildSolution(t, p, st.mode).code, +root.dataset.m);
    if (act === 'copyfix') { copyText(mu.code, btn, 'Kopírovat'); return; }
    const el = root.querySelector('[data-panel="fh"]'); el.hidden = false;
    el.innerHTML = act === 'fhint' ? '<b>Nápověda:</b> ' + esc(mu.hint) : `<b>Chyba je na řádku ${mu.line + 1}:</b><br><code>${esc(mu.bad.trim())}</code><br><b>Správně:</b><br><code>${esc(mu.orig.trim())}</code>`;
    if (act === 'fshow') root.querySelectorAll('.codebox code')[0].innerHTML = hl(mu.code).split('\n').map((l, i) => i === mu.line ? `<span class="bad-line">${l}</span>` : l).join('\n');
  } else if (act === 're' && root.dataset.kind === 'fix') {
    const item = { id: t.id, v: pickVariant(t, Math.random), kind: 'fix', m: (Math.random() * 1e6) | 0 };
    st.set[+key.slice(1)] = item; store.set('set', st.set);
    const tmp = document.createElement('div'); tmp.innerHTML = card(item, +key.slice(1), false); const el = tmp.firstElementChild; el.classList.add('fresh'); root.replaceWith(el);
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
  const before = xpTotal();
  checked ? st.done.add(id) : st.done.delete(id); store.set('done', [...st.done]);
  if (checked) swFinish(id);
  if (checked) addActivity('t:' + id);
  gained(before);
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
  if (e.target.closest('a, label, .panel, input, details')) return;
  if (getSelection().toString()) return;
  if (art.dataset.kind === 'fix') return;
  openDetail(art.dataset.id, +art.dataset.v, art.dataset.key);
});
$('#list').addEventListener('change', e => { if (e.target.dataset.act === 'done') setDone(e.target.closest('.task'), e.target.checked); });
$('#list').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('task')) openDetail(e.target.dataset.id, +e.target.dataset.v, e.target.dataset.key); });
$('#detail').addEventListener('click', e => {
  const d = $('#detail');
  if (e.target === d) { d.close(); return; }
  if (d.dataset.profile) { if (e.target.closest('[data-act=close]')) d.close(); return; }
  const btn = e.target.closest('[data-act]');
  if (!btn || btn.tagName === 'INPUT') return;
  if (d.dataset.sch) schoolAct(btn, d.dataset.sch); else if (d.dataset.proj) projAct(btn, d.dataset.proj); else handleAct(btn, d, true);
});
// zkratky v detailu: A = algoritmus, R = řešení, N = jiná varianta
$('#detail').addEventListener('keydown', e => {
  const d = $('#detail'); if (d.dataset.profile || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  const k = e.key.toLowerCase();
  if (k === 'a' || k === 'r') { const v = d.querySelector(`.veil[data-veil="${k === 'a' ? 'alg' : 'sol'}"]`); if (v) { e.preventDefault(); unveil(v); v.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }
  else if (k === 'n' && !d.dataset.proj) { const b = d.querySelector('[data-act="re"]'); if (b) { e.preventDefault(); b.click(); } }
});
$('#detail').addEventListener('change', e => {
  const d = $('#detail');
  if (d.dataset.proj && e.target.dataset.act === 'goal') { toggleGoal(d.dataset.proj, +e.target.dataset.i, e.target.checked); return; }
  if (d.dataset.sch) {
    if (e.target.dataset.act === 'sver') { openSchool(d.dataset.sch, +e.target.value); return; }
    if (e.target.dataset.act === 'sdone') { const before = xpTotal(); e.target.checked ? st.sdone.add(d.dataset.sch) : st.sdone.delete(d.dataset.sch); store.set('sdone', [...st.sdone]); if (e.target.checked) { addActivity('s:' + d.dataset.sch); gained(before); } else renderPlayer(); if (st.tab === 'school') render(); }
    return;
  }
  if (e.target.dataset.act === 'done') setDone(d, e.target.checked);
});

// ---------- projekty ----------
st.proj = store.get('proj', {});
const projFor = mode => PROJECTS.filter(pr => mode === 'win' ? !!pr.wf : !pr.wf);
const projById = id => PROJECTS.find(p => p.id === id);
function projMissing(pr) { const { allowed } = allowedSet(); return pr.c.filter(c => !allowed.has(c)); }
function projDone(pr) { const g = st.proj[pr.id] || []; return pr.goals.filter((_, i) => g[i]).length; }
const PDIFF = { 2: 'Střední projekt', 3: 'Velký projekt' };
function renderProjects(list) {
  const items = projFor(st.mode).map(pr => ({ pr, miss: projMissing(pr) })).sort((a, b) => a.miss.length - b.miss.length || a.pr.d - b.pr.d);
  list.innerHTML = '<p class="match">Větší programy po etapách. Etapy si odškrtávej, řešení je schované v detailu.</p>' + items.map(({ pr, miss }) => {
    const done = projDone(pr), n = pr.goals.length;
    return `<article class="task proj" tabindex="0" data-proj="${pr.id}">
  <div class="th"><h3>${esc(pr.t)}</h3><span class="num">${done}/${n} etap</span></div>
  <div class="meta"><span class="pill"><span class="dot d${pr.d}"></span>${PDIFF[pr.d]}</span>${pr.c.filter(c => !BASICS.includes(c)).map(c => `<span class="pill c${miss.includes(c) ? ' miss' : ''}">${esc(CAT[c].name)}</span>`).join('')}</div>
  <p class="z">${pr.z}</p>
  ${miss.length ? `<p class="note warn">Ještě nemáš probrané: ${miss.map(c => esc(CAT[c].name)).join(', ')}</p>` : ''}
  <div class="pbar"><i style="width:${done / n * 100}%"></i></div>
</article>`;
  }).join('');
}
function projComment(pr) {
  const tmp = document.createElement('div');
  const txt = h => { tmp.innerHTML = h; return tmp.textContent; };
  const wrap = (line, w = 90) => { const out = []; let cur = ''; for (const word of line.split(' ')) { if ((cur + ' ' + word).trim().length > w) { out.push(cur.trim()); cur = word; } else cur += ' ' + word; } if (cur.trim()) out.push(cur.trim()); return out; };
  const lines = [`PROJEKT: ${pr.t} (${PDIFF[pr.d].toLowerCase()})`, ''];
  lines.push(...wrap(txt(pr.z)), '', 'Etapy:');
  pr.goals.forEach((g, i) => wrap(`${i + 1}. ${txt(g)}`, 86).forEach((l, j) => lines.push(j ? '   ' + l : l)));
  lines.push('', 'Bonus:');
  pr.bonus.forEach(b => wrap('- ' + txt(b), 86).forEach((l, j) => lines.push(j ? '  ' + l : l)));
  return '/*\n' + lines.map(l => l ? ' * ' + l : ' *').join('\n') + '\n */\n';
}
function openProject(id) {
  const pr = projById(id); if (!pr) return;
  const d = $('#detail');
  d.dataset.proj = id; delete d.dataset.profile; delete d.dataset.sch;
  const g = st.proj[id] || [];
  const miss = projMissing(pr);
  d.querySelector('.dbody').innerHTML = `
    <div class="dhead"><div><h2>${esc(pr.t)}</h2>
      <div class="meta"><span class="pill"><span class="dot d${pr.d}"></span>${PDIFF[pr.d]}</span>${pr.c.filter(c => !BASICS.includes(c)).map(c => `<a class="pill c${miss.includes(c) ? ' miss' : ''}" href="${CAT[c].url}" target="_blank" rel="noopener">${esc(CAT[c].name)}</a>`).join('')}</div></div>
      <button class="x" data-act="close" aria-label="Zavřít">✕</button></div>
    <p class="z">${pr.z}</p>
    <div class="acts"><button class="btn sm" data-act="pcz">Kopírovat zadání</button></div>
    <h3 class="dsec">Etapy <span class="num">${projDone(pr)}/${pr.goals.length}</span></h3>
    <p class="note">Jdi postupně – každá etapa staví na předchozí a na jejím konci musí program jít spustit a vyzkoušet.</p>
    <ol class="goals">${pr.goals.map((t, i) => `<li><label><input type="checkbox" data-act="goal" data-i="${i}" ${g[i] ? 'checked' : ''}><span>${t}</span></label></li>`).join('')}</ol>
    <h3 class="dsec">Ukázka běhu</h3>
    <pre class="sample">${esc(pr.out)}</pre>
    <h3 class="dsec">Bonus navíc</h3>
    <ul class="bonus">${pr.bonus.map(b => `<li>${b}</li>`).join('')}</ul>
    <h3 class="dsec">Vzorové řešení</h3>
    ${veil('sol', 'Zobrazit řešení', solHtml(pr, pr.p))}`;
  if (!d.open) d.showModal();
  d.querySelector('.dbody').scrollTop = 0;
}
function projAct(btn, id) {
  const pr = projById(id); const act = btn.dataset.act;
  if (act === 'close') $('#detail').close();
  else if (act === 'unveil') unveil(btn.closest('.veil'));
  else if (act === 'pcz') copyText(projComment(pr), btn, btn.textContent);
  else if (act === 'copy') copyText(buildSolution(pr, pr.p, st.mode).code, btn, 'Kopírovat');
  else if (act === 'sol') {
    const panel = $('#detail [data-panel="sol"]'); const open = panel.hidden;
    if (open && !panel.innerHTML) panel.innerHTML = solHtml(pr, pr.p);
    panel.hidden = !open; btn.setAttribute('aria-expanded', open); btn.textContent = open ? 'Skrýt řešení' : 'Zobrazit řešení';
  }
}
function toggleGoal(id, i, on) {
  const before = xpTotal();
  const g = st.proj[id] || []; g[i] = on; st.proj[id] = g; store.set('proj', st.proj);
  if (on) addActivity(`p:${id}:${i}`);
  gained(before);
  const pr = projById(id);
  const h = $('#detail .dsec .num'); if (h) h.textContent = `${projDone(pr)}/${pr.goals.length}`;
  if (st.tab === 'proj') render();
}
$('#list').addEventListener('click', e => { const pa = e.target.closest('.proj'); if (pa && !e.target.closest('a')) openProject(pa.dataset.proj); }, true);
$('#list').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('proj')) openProject(e.target.dataset.proj); });

// ---------- úlohy ze školy (repozitář Hradebního programování) ----------
// Data (zadání + původní kód ze cvičení) se načtou až při otevření záložky ze souboru school.json.
const SCH = { data: null, loading: null, year: store.get('schYear', ''), cls: store.get('schCls', ''), kind: store.get('schKind', ''), q: '' };
st.sdone = new Set(store.get('sdone', []));
const XP_SCHOOL = 20;
const yLabel = y => y.replace('-', '/');
function schoolLoad() {
  if (SCH.data) return Promise.resolve(SCH.data);
  if (!SCH.loading) SCH.loading = fetch('school.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(d => (SCH.data = d));
  return SCH.loading;
}
function renderSchool(list) {
  if (!SCH.data) {
    list.innerHTML = '<p class="match">Načítám úlohy ze školy…</p>';
    schoolLoad().then(() => { if (st.tab === 'school') render(); }).catch(() => { list.innerHTML = '<div class="empty">Úlohy ze školy se nepodařilo načíst (soubor school.json).</div>'; });
    return;
  }
  const years = [...new Set(SCH.data.flatMap(g => g.e.map(e => e.y)))].sort().reverse();
  const classes = [...new Set(SCH.data.flatMap(g => g.e.filter(e => !SCH.year || e.y === SCH.year).map(e => e.cl)))].sort();
  if (SCH.cls && !classes.includes(SCH.cls)) SCH.cls = '';
  const q = SCH.q.trim().toLowerCase();
  const items = SCH.data.filter(g => (!SCH.kind || g.k === SCH.kind) && g.e.some(e => (!SCH.year || e.y === SCH.year) && (!SCH.cls || e.cl === SCH.cls))
    && (!q || (g.t + ' ' + g.z).toLowerCase().includes(q)));
  const opt = (v, cur, label) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(label)}</option>`;
  list.innerHTML = `<p class="match">Cvičení, která dostaly třídy na Hradební během let. Zadání je sepsané podle hotového řešení a řešení je původní kód ze školního repozitáře. Hotovo za ${XP_SCHOOL} XP.</p>
<div class="sfilter">
  <select id="schYear">${opt('', SCH.year, 'Všechny roky')}${years.map(y => opt(y, SCH.year, 'Školní rok ' + yLabel(y))).join('')}</select>
  <select id="schCls">${opt('', SCH.cls, 'Všechny třídy')}${classes.map(c => opt(c, SCH.cls, c)).join('')}</select>
  <select id="schKind">${opt('', SCH.kind, 'Konzole i WinForms')}${opt('Konzole', SCH.kind, 'Jen konzole')}${opt('WinForms', SCH.kind, 'Jen WinForms')}</select>
  <input id="schQ" type="search" placeholder="Hledat…" value="${esc(SCH.q)}">
</div>
<p class="match">${items.length} úloh</p>` + items.map(g => {
    const yrs = [...new Set(g.e.map(e => yLabel(e.y)))];
    return `<article class="task school${st.sdone.has(g.id) ? ' isdone' : ''}" tabindex="0" data-sch="${esc(g.id)}">
  <div class="th"><h3>${esc(g.t)}</h3><span class="num">${st.sdone.has(g.id) ? '✓ hotovo' : ''}</span></div>
  <div class="meta"><span class="pill">${g.k}</span>${yrs.map(y => `<span class="pill">${y}</span>`).join('')}<span class="pill">${g.e.length} ${g.e.length === 1 ? 'třída' : g.e.length < 5 ? 'třídy' : 'tříd'}</span></div>
  <div class="z">${esc(g.z)}</div>
</article>`;
  }).join('');
}
function schoolVersion(g) {
  // vybere verzi podle filtru (rok, třída), jinak tu nejnovější
  const ok = g.e.filter(e => (!SCH.year || e.y === SCH.year) && (!SCH.cls || e.cl === SCH.cls));
  return (ok.length ? ok : g.e)[ok.length ? ok.length - 1 : g.e.length - 1];
}
function openSchool(id, vi) {
  const g = SCH.data && SCH.data.find(x => x.id === id); if (!g) return;
  const ent = vi === undefined ? schoolVersion(g) : g.e[vi];
  const idx = g.e.indexOf(ent);
  const d = $('#detail');
  d.dataset.sch = id; delete d.dataset.proj; delete d.dataset.profile; d.dataset.id = '';
  const ctl = ent.ctl.length ? '<h3 class="dsec">Komponenty ve formuláři</h3><table class="ctl stack"><thead><tr><th>Prvek</th><th>Name</th><th>Text</th></tr></thead><tbody>' + ent.ctl.map(c => `<tr><td>${esc(c[0])}</td><td>${esc(c[1])}</td><td>${esc(c[2])}</td></tr>`).join('') + '</tbody></table>' : '';
  const files = ent.f.map((f, i) => `<div class="codebox"${i ? ' hidden' : ''} data-file="${i}"><div class="cbar"><span>${esc(f.n)}</span><button data-act="scopy">Kopírovat</button></div><pre><code>${hl(f.c)}</code></pre></div>`).join('');
  const tabs = ent.f.length > 1 ? `<div class="ftabs">${ent.f.map((f, i) => `<button class="btn sm${i ? '' : ' on'}" data-act="sfile" data-i="${i}">${esc(f.n.split('/').pop())}</button>`).join('')}</div>` : '';
  d.querySelector('.dbody').innerHTML = `
    <div class="dhead"><h2>${esc(g.t)}</h2><button class="btn sm close" data-act="close" aria-label="Zavřít">✕</button></div>
    <div class="meta"><span class="pill">${ent.k}</span><span class="pill">Ze školy</span></div>
    <div class="z">${esc(g.z)}</div>
    <p class="note">Verze: ${g.e.length > 1 ? `<select class="sver" data-act="sver">${g.e.map((e, i) => `<option value="${i}"${i === idx ? ' selected' : ''}>${yLabel(e.y)} – ${esc(e.cl)}</option>`).join('')}</select>` : `${yLabel(ent.y)} – ${esc(ent.cl)}`} · zdroj: <a href="https://github.com/dawissl/hradebni-pgm/tree/master/${encodeURIComponent(ent.y)}/${encodeURIComponent(ent.cl)}" target="_blank" rel="noopener">repozitář dawissl/hradebni-pgm</a></p>
    <div class="acts">
      <button class="btn sm" data-act="scz">Kopírovat zadání</button>
      <label class="done-l"><input type="checkbox" data-act="sdone" ${st.sdone.has(g.id) ? 'checked' : ''}>Hotovo</label>
    </div>
    ${ctl}
    <h3 class="dsec">Řešení ze školy <kbd>R</kbd></h3>
    ${veil('sol', 'Zobrazit řešení', tabs + files)}`;
  if (!d.open) d.showModal();
}
function schoolAct(btn, id) {
  const g = SCH.data.find(x => x.id === id); const d = $('#detail');
  const act = btn.dataset.act;
  if (act === 'close') d.close();
  else if (act === 'unveil') unveil(btn.closest('.veil'));
  else if (act === 'sfile') { d.querySelectorAll('[data-file]').forEach(el => el.hidden = el.dataset.file !== btn.dataset.i); d.querySelectorAll('[data-act=sfile]').forEach(b => b.classList.toggle('on', b === btn)); }
  else if (act === 'scopy') copyText(btn.closest('.codebox').querySelector('code').textContent, btn, 'Kopírovat');
  else if (act === 'scz') { const ent = g.e[+(d.querySelector('.sver') || { value: g.e.length - 1 }).value]; copyText(`/*\n * ${g.t} (ze školy, ${yLabel(ent.y)} ${ent.cl})\n *\n * ${g.z}\n */\n`, btn, 'Kopírovat zadání'); }
}
$('#list').addEventListener('click', e => { const sa = e.target.closest('.school'); if (sa && !e.target.closest('a')) { e.stopPropagation(); openSchool(sa.dataset.sch); } }, true);
$('#list').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('school')) openSchool(e.target.dataset.sch); });
$('#list').addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'schYear') { SCH.year = t.value; store.set('schYear', SCH.year); render(); }
  else if (t.id === 'schCls') { SCH.cls = t.value; store.set('schCls', SCH.cls); render(); }
  else if (t.id === 'schKind') { SCH.kind = t.value; store.set('schKind', SCH.kind); render(); }
});
$('#list').addEventListener('input', e => { if (e.target.id === 'schQ') { SCH.q = e.target.value; const pos = e.target.selectionStart; render(); const q = $('#schQ'); q.focus(); q.setSelectionRange(pos, pos); } });

// ---------- XP, levely, denní série ----------
const XP_TASK = { 1: 10, 2: 20, 3: 35 }, XP_GOAL = 25, XP_PROJECT = 100, DAILY_GOAL = 3;
const LEVELS = [
  [0, 'Hello World'], [40, 'Klávesový nováček'], [100, 'Lovec bugů'], [180, 'Pán proměnných'], [280, 'Krotitel podmínek'],
  [400, 'Cyklista'], [550, 'Správce polí'], [730, 'Mistr řetězců'], [950, 'Metodik'], [1200, 'Rekurzivní mág'],
  [1500, 'Objektový architekt'], [1850, 'Junior developer'], [2250, 'Senior developer'], [2700, 'Code ninja'], [3200, 'Hradební legenda'], [3800, 'Velmistr C#'],
];
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
st.days = store.get('days', {});
function addActivity(what) {
  const k = dayKey(); const seen = store.get('seen', {}); const list = seen[k] || [];
  if (list.includes(what)) return; // odškrtnout a znovu zaškrtnout se nepočítá dvakrát
  store.set('seen', { [k]: list.concat(what) });
  st.days[k] = (st.days[k] || 0) + 1; store.set('days', st.days); const s = streak(); if (s > store.get('best', 0)) store.set('best', s); }
function streak() {
  const d = new Date(); let n = 0;
  if (!st.days[dayKey(d)]) d.setDate(d.getDate() - 1); // dnes ještě nic → série trvá, pokud byl aktivní včera
  while (st.days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function xpTotal() {
  let xp = 0;
  st.done.forEach(id => { const t = byId(id); if (t) xp += XP_TASK[t.d]; });
  PROJECTS.forEach(pr => { const n = projDone(pr); xp += n * XP_GOAL + (n === pr.goals.length ? XP_PROJECT : 0); });
  xp += store.get('thxp', 0);
  xp += st.sdone.size * XP_SCHOOL;
  return xp;
}
function levelOf(xp) {
  let i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++;
  const cur = LEVELS[i][0], next = LEVELS[i + 1] ? LEVELS[i + 1][0] : null;
  return { n: i + 1, name: LEVELS[i][1], cur, next, pct: next ? (xp - cur) / (next - cur) * 100 : 100 };
}
const FLAME = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3-1-3 0-6.5 1-9.5z" fill="currentColor"/></svg>';
function badges() {
  const done = [...st.done].map(byId).filter(Boolean);
  const cats = new Set(); done.forEach(t => t.c.forEach(c => cats.add(c)));
  const projDoneN = PROJECTS.filter(pr => projDone(pr) === pr.goals.length).length;
  const best = Math.max(store.get('best', 0), streak());
  const dyn = projById('pr-dynamo');
  return [
    ['První krok', 'Vyřeš první úlohu', done.length >= 1],
    ['Rozjezd', 'Vyřeš 10 úloh', done.length >= 10],
    ['Padesátka', 'Vyřeš 50 úloh', done.length >= 50],
    ['Stovkař', 'Vyřeš 100 úloh', done.length >= 100],
    ['Těžká váha', 'Vyřeš 5 těžkých úloh', done.filter(t => t.d === 3).length >= 5],
    ['Všestranný', 'Úlohy z 10 různých kategorií', cats.size >= 10],
    ['Denní cíl', `Vyřeš ${DAILY_GOAL} věci za jeden den`, Object.values(st.days).some(n => n >= DAILY_GOAL)],
    ['Série 3', '3 dny v řadě', best >= 3],
    ['Týden v kuse', '7 dní v řadě', best >= 7],
    ['Měsíc v kuse', '30 dní v řadě', best >= 30],
    ['WinFormista', 'Vyřeš úlohu ve WinForms', done.some(t => t.isWin)],
    ['Stavitel', 'Dokonči první projekt', projDoneN >= 1],
    ['Architekt', 'Dokonči 5 projektů', projDoneN >= 5],
    ['Srdcař', 'Dokonči projekt Statistiky Dynama', dyn && projDone(dyn) === dyn.goals.length],
    ['Teoretik', '100 správných odpovědí v teorii', (store.get('thstats', {}).correct || 0) >= 100],
    ['Bez chyby', 'Kolo teorie 10/10', (store.get('thstats', {}).perfect || 0) >= 1],
    ['Blesk', 'Rychlokolo s 20 správnými', (store.get('thstats', {}).bestRush || 0) >= 20],
  ];
}
function renderPlayer() {
  const xp = xpTotal(), L = levelOf(xp), s = streak(), today = st.days[dayKey()] || 0;
  const html = `<button class="pl plBtn" aria-label="Profil a odznaky">
    <span class="lvl">${L.n}</span>
    <span class="plmain"><b>${esc(L.name)}</b><span class="xpbar"><i style="width:${L.pct}%"></i></span><span class="xptxt">${xp} XP${L.next ? ` · další level za ${L.next - xp} XP` : ' · maximální level'}</span></span>
  </button>
  <div class="plrow"><span class="streak${today ? ' on' : ''}">${FLAME}<b>${s}</b> ${s === 1 ? 'den' : s >= 2 && s <= 4 ? 'dny' : 'dní'} v řadě</span>
  <span class="daily">Dnes ${Math.min(today, DAILY_GOAL)}/${DAILY_GOAL}<span class="dots">${Array.from({ length: DAILY_GOAL }, (_, i) => `<i class="${i < today ? 'f' : ''}"></i>`).join('')}</span></span></div>
  ${!today && s ? '<p class="hint warn-t">Dnes jsi ještě nic nevyřešil – udrž sérii!</p>' : ''}`;
  document.querySelectorAll('.player-slot').forEach(el => el.innerHTML = html);
}
function toast(html, big) {
  const t = document.createElement('div'); t.className = 'toast' + (big ? ' big' : ''); t.innerHTML = html;
  const d = $('#detail'); let box = $('#toasts');
  if (d.open) { box = d.querySelector('.tbox'); if (!box) { box = document.createElement('div'); box.className = 'tbox'; d.appendChild(box); } }
  box.appendChild(t); setTimeout(() => t.classList.add('out'), big ? 3200 : 1600); setTimeout(() => t.remove(), big ? 3700 : 2100);
}
function gained(before) {
  const after = xpTotal(); renderPlayer();
  if (after > before) toast(`+${after - before} XP`);
  const a = levelOf(before), b = levelOf(after);
  if (b.n > a.n) toast(`<small>Nový level ${b.n}</small><b>${esc(b.name)}</b>`, true);
  if ((st.days[dayKey()] || 0) === DAILY_GOAL && after > before) toast('<small>Denní cíl splněn</small><b>Série pokračuje</b>', true);
}
function openProfile() {
  const d = $('#detail'); d.dataset.profile = '1'; delete d.dataset.proj; delete d.dataset.sch;
  const xp = xpTotal(), L = levelOf(xp), best = Math.max(store.get('best', 0), streak());
  const cal = []; const day = new Date(); day.setDate(day.getDate() - 34);
  for (let i = 0; i < 35; i++) { const k = dayKey(day); const n = st.days[k] || 0; cal.push(`<i class="c${Math.min(n, 4)}" title="${day.getDate()}. ${day.getMonth() + 1}.: ${n}"></i>`); day.setDate(day.getDate() + 1); }
  d.querySelector('.dbody').innerHTML = `
    <div class="dhead"><div><h2>Level ${L.n}: ${esc(L.name)}</h2><p class="hint" style="margin-top:4px">${xp} XP · série ${streak()} · nejdelší série ${best} · vyřešeno ${st.done.size} úloh</p></div>
    <button class="x" data-act="close" aria-label="Zavřít">✕</button></div>
    <p class="hint">Lehká úloha ${XP_TASK[1]} XP, střední ${XP_TASK[2]} XP, těžká ${XP_TASK[3]} XP, etapa projektu ${XP_GOAL} XP, dokončený projekt +${XP_PROJECT} XP, správná odpověď v teorii 3 XP. Sérii držíš, když každý den něco vyřešíš.</p>
    <h3 class="dsec">Posledních 5 týdnů</h3><div class="cal">${cal.join('')}</div>
    <h3 class="dsec">Odznaky</h3>
    <div class="badges">${badges().map(([n, d2, ok]) => `<div class="bdg${ok ? ' ok' : ''}"><b>${esc(n)}</b><span>${esc(d2)}</span></div>`).join('')}</div>
    <h3 class="dsec">Levely</h3>
    <ol class="ladder">${LEVELS.map(([x, n], i) => `<li class="${i + 1 < L.n ? 'past' : i + 1 === L.n ? 'now' : ''}"><span>${i + 1}</span><b>${esc(n)}</b><em>${x} XP</em></li>`).join('')}</ol>`;
  if (!d.open) d.showModal();
  d.querySelector('.dbody').scrollTop = 0;
}
document.addEventListener('click', e => { if (e.target.closest('.plBtn')) openProfile(); });

// THEORY

// start
if (!['top', 'main', 'win'].includes(st.mode)) st.mode = 'top';
st.set = store.get('setMode') === st.mode ? store.get('set', []) : [];
renderSide(); renderStats();
if (!st.set.length) generate(); else render();
if (store.get('view') === 'theory') setMode(true); else { $('#switchBtn').style.backgroundImage = `url(${pixelCanvas('#2563eb', '#16a34a')})`; }
}
