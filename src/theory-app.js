// ===================== TEORIE: UI (vkládá se do app.js) =====================
const TH = {
  sel: new Set(store.get('thsel', ['alg', 'promenne', 'operatory', 'vstup', 'podminky', 'cykly'])),
  mode: store.get('thmode', 'round'),
  wrong: new Set(store.get('thwrong', [])),
  stats: store.get('thstats', { answered: 0, correct: 0, bestRound: 0, bestRush: 0, perfect: 0 }),
  run: null,
};
QS.forEach((q, i) => q.key = 'q' + i);
const TYPE_LABEL = { abc: 'Vyber správnou odpověď', tf: 'Pravda, nebo lež?', wr: 'Doplň odpověď', bug: 'Najdi řádek s chybou', ord: 'Seřaď ve správném pořadí', mat: 'Spoj dvojice' };
const THMODES = { round: ['Kolo', '10 otázek'], rush: ['Rychlokolo', '60 sekund'], fix: ['Opravna', 'otázky, které jsi pokazil'] };
const XP_Q = 3;
const saveTh = () => { store.set('thsel', [...TH.sel]); store.set('thmode', TH.mode); store.set('thwrong', [...TH.wrong]); store.set('thstats', TH.stats); };
const normAns = s => String(s).toLowerCase().trim().replace(/\s*,\s*/g, ', ').replace(/\s+/g, ' ').replace(/;$/, '').replace(/\(\)$/, '');

// vytvoří konkrétní otázku (u generovaných nová čísla, u ABC zamíchané možnosti)
function instQ(src) {
  const rnd = makeRng((Math.random() * 1e9) | 0);
  let q = src.t === 'gen' ? Object.assign({}, src.f(rnd)) : Object.assign({}, src);
  q.c = src.c; q.key = src.key;
  if (q.t === 'abc') {
    const correct = q.ans !== undefined ? q.ans : q.o[q.a];
    const opts = rnd.shuffle(q.o);
    q.o = opts; q.a = opts.indexOf(correct);
  }
  if (q.t === 'tf') q.o = ['Pravda', 'Lež'];
  if (q.t === 'ord') { q.shuffled = rnd.shuffle(q.items.map((x, i) => i)); if (q.shuffled.every((v, i) => v === i)) q.shuffled.reverse(); }
  if (q.t === 'mat') q.right = rnd.shuffle(q.pairs.map((_, i) => i));
  return q;
}
// méně viděné a pokažené otázky dostanou přednost, typy se střídají
function thOrder(pool) {
  const seen = store.get('thseen', {});
  const w = q => Math.random() * (TH.wrong.has(q.key) ? 3 : 1) * (q.t === 'gen' ? 1.5 : 1) / (1 + (seen[q.key] || 0));
  const sorted = pool.map(q => [w(q), q]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
  const typeOf = q => q.t === 'gen' ? 'gen' : q.code && q.t === 'abc' ? 'code' : q.t;
  const out = [];
  while (sorted.length) {
    const last = out.length ? typeOf(out[out.length - 1]) : null;
    const i = sorted.findIndex(q => typeOf(q) !== last);
    out.push(sorted.splice(i < 0 ? 0 : i, 1)[0]);
  }
  return out;
}
function thPool() {
  if (TH.mode === 'fix') return QS.filter(q => TH.wrong.has(q.key));
  return QS.filter(q => TH.sel.has(q.c));
}

// ---------- kostičkovaný přechod ----------
function pixelCanvas(from, to, w = 240, h = 48, cell = 6) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  for (let y = 0; y < h; y += cell) for (let x = 0; x < w; x += cell) {
    const p = x / w + (Math.random() - 0.5) * 0.45;
    g.fillStyle = p < 0.5 ? from : to; g.fillRect(x, y, cell, cell);
  }
  return c.toDataURL();
}
function pixelWipe(toTheory, done) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return; }
  const size = 56, cols = Math.ceil(innerWidth / size), rows = Math.ceil(innerHeight / size);
  const o = document.createElement('div'); o.className = 'pxwipe'; o.style.gridTemplateColumns = `repeat(${cols}, ${size}px)`;
  const color = toTheory ? '#16a34a' : '#2563eb';
  let max = 0, html = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const d = (c + r) * 0.018 + Math.random() * 0.18; max = Math.max(max, d);
    html += `<i style="--d:${d.toFixed(3)}s;background:${Math.random() < 0.15 ? (toTheory ? '#22c55e' : '#3b82f6') : color}"></i>`;
  }
  o.innerHTML = html; document.body.appendChild(o);
  requestAnimationFrame(() => o.classList.add('in'));
  setTimeout(() => { done(); o.classList.add('out'); }, (max + 0.25) * 1000);
  setTimeout(() => o.remove(), (2 * max + 0.6) * 1000);
}
function setMode(theory) {
  document.body.classList.toggle('theory', theory);
  $('#tasksView').hidden = theory; $('#theoryView').hidden = !theory;
  $('#hTitle').textContent = theory ? 'C# teorie' : 'C# cvičebnice';
  $('#hSub').innerHTML = theory ? 'Procvič si teorii z učebnice <a href="https://dawissl.github.io/hradebni-pgm/" target="_blank" rel="noopener">Hradební programování</a> – výběr, doplňování, hledání chyb, řazení a spojování.' : 'Vygeneruje ti zadání podle toho, co už umíš. Podle učebnice <a href="https://dawissl.github.io/hradebni-pgm/" target="_blank" rel="noopener">Hradební programování</a>.';
  const b = $('#switchBtn');
  b.innerHTML = theory ? '<span>← Zpět na úlohy</span>' : '<span>Procvičování teorie →</span>';
  b.style.backgroundImage = `url(${theory ? pixelCanvas('#16a34a', '#2563eb') : pixelCanvas('#2563eb', '#16a34a')})`;
  store.set('view', theory ? 'theory' : 'tasks');
  if (theory) renderTheory();
  renderPlayer();
  scrollTo({ top: 0 });
}
$('#switchBtn').addEventListener('click', () => { const t = !document.body.classList.contains('theory'); pixelWipe(t, () => setMode(t)); });

// ---------- levý panel ----------
function renderThSide() {
  const groups = TH_GROUPS.map(g => ({ g: g.g, items: g.ids.map(id => THCAT[id]) }));
  const count = id => QS.filter(q => q.c === id).length;
  $('#thCats').innerHTML = groups.map((g, gi) => !g.items.some(c => count(c.id)) ? '' : `<div class="grp"><h3>${esc(g.g)}<button data-thgrp="${gi}">vše</button></h3><div class="chips">` +
    g.items.filter(c => count(c.id)).map(c => `<label class="chip"><input type="checkbox" value="${c.id}" ${TH.sel.has(c.id) ? 'checked' : ''}>${esc(c.name)}<small>${count(c.id)}</small></label>`).join('') + '</div></div>').join('');
  $('#thModes').innerHTML = Object.entries(THMODES).map(([k, [n, d]]) => `<button data-thmode="${k}" aria-pressed="${TH.mode === k}"><b>${n}</b><span>${k === 'fix' ? TH.wrong.size + ' otázek' : d}</span></button>`).join('');
  const s = TH.stats;
  $('#thStats').innerHTML = `<div><b>${s.answered}</b><span>odpovědí</span></div><div><b>${s.answered ? Math.round(s.correct / s.answered * 100) : 0} %</b><span>správně</span></div><div><b>${s.bestRush}</b><span>rekord rychlokola</span></div>`;
}
$('#thCats').addEventListener('change', e => { if (e.target.type !== 'checkbox') return; e.target.checked ? TH.sel.add(e.target.value) : TH.sel.delete(e.target.value); saveTh(); if (!TH.run || TH.run.finished) { TH.run = null; renderTheory(); } });
$('#thCats').addEventListener('click', e => {
  const b = e.target.closest('[data-thgrp]'); if (!b) return;
  const groups = TH_GROUPS.map(g => g.ids);
  const ids = groups[+b.dataset.thgrp].filter(id => QS.some(q => q.c === id)); const all = ids.every(id => TH.sel.has(id));
  ids.forEach(id => all ? TH.sel.delete(id) : TH.sel.add(id)); saveTh(); renderThSide(); if (!TH.run || TH.run.finished) { TH.run = null; renderTheory(); }
});
$('#thModes').addEventListener('click', e => { const b = e.target.closest('[data-thmode]'); if (!b) return; TH.mode = b.dataset.thmode; saveTh(); renderThSide(); if (!TH.run || TH.run.finished) { TH.run = null; renderTheory(); } });

// ---------- hlavní plocha ----------
function renderTheory() {
  renderThSide();
  if (TH.run && !TH.run.finished) return renderQ();
  const pool = thPool();
  $('#thMain').innerHTML = `<div class="thstart">
    <h2>${THMODES[TH.mode][0]}</h2>
    <p>${TH.mode === 'round' ? '10 otázek z vybraných kategorií. Za každou správnou odpověď ' + XP_Q + ' XP, za sérii 3 správných v řadě bonus.' : TH.mode === 'rush' ? 'Máš 60 sekund. Odpověz na co nejvíc otázek – každá chyba ubere 5 sekund.' : 'Otázky, které jsi někdy pokazil. Když odpovíš správně, z opravny zmizí.'}</p>
    <div class="types">${Object.values(TYPE_LABEL).map(t => `<span>${t}</span>`).join('')}</div>
    <p class="hint">${pool.length ? `V zásobníku je ${pool.length} otázek.` : TH.mode === 'fix' ? 'Opravna je prázdná – zatím jsi nic nepokazil.' : 'Vyber vlevo aspoň jednu kategorii.'}</p>
    <button class="btn main big" id="thGo" ${pool.length ? '' : 'disabled'}>Spustit</button>
    <p class="hint">Klávesy: 1–4 nebo A–D vyberou odpověď, Enter potvrdí a pokračuje.</p>
  </div>`;
}
function startRun() {
  const pool = thPool(); if (!pool.length) return;
  const order = thOrder(pool);
  TH.run = { mode: TH.mode, queue: order, idx: 0, total: TH.mode === 'round' ? Math.min(10, pool.length) : TH.mode === 'fix' ? pool.length : Infinity, correct: 0, answered: 0, combo: 0, xp: 0, mistakes: [], q: instQ(order[0]), state: {}, checked: false, ends: TH.mode === 'rush' ? Date.now() + 60000 : 0 };
  if (TH.mode === 'rush') TH.run.timer = setInterval(tickRush, 200);
  renderQ();
}
function tickRush() {
  const r = TH.run; if (!r || r.finished) return;
  const left = Math.max(0, r.ends - Date.now());
  const el = $('#thTime'); if (el) { el.textContent = (left / 1000).toFixed(0) + ' s'; el.parentElement.style.setProperty('--p', left / 600 + '%'); }
  if (left <= 0) finishRun();
}
function nextQ() {
  const r = TH.run; r.idx++;
  if (r.idx >= r.total) return finishRun();
  if (r.idx >= r.queue.length) { r.queue = r.queue.concat(thOrder(thPool())); }
  r.q = instQ(r.queue[r.idx]); r.state = {}; r.checked = false; renderQ();
}
function codeBlock(code) { return code ? `<div class="codebox"><pre><code>${hl(code).replace(/___/g, '<mark class="blank">___</mark>')}</code></pre></div>` : ''; }
function renderQ() {
  const r = TH.run, q = r.q, s = r.state;
  const prog = r.mode === 'rush' ? `<div class="thtime" style="--p:100%"><i></i><b id="thTime">60 s</b></div>` : `<div class="thdots">${Array.from({ length: r.total }, (_, i) => `<i class="${i < r.idx ? (r.mistakes.some(m => m.i === i) ? 'bad' : 'ok') : i === r.idx ? 'cur' : ''}"></i>`).join('')}</div>`;
  let body = '';
  if (q.t === 'abc' || q.t === 'tf') {
    body = `<div class="opts${q.t === 'tf' ? ' two' : ''}">${q.o.map((o, i) => { let cls = ''; if (r.checked) { if (i === (q.t === 'tf' ? (q.a ? 0 : 1) : q.a)) cls = 'ok'; else if (i === s.pick) cls = 'bad'; } else if (i === s.pick) cls = 'sel'; return `<button class="qopt ${cls}" data-pick="${i}" ${r.checked ? 'disabled' : ''}><kbd>${q.t === 'tf' ? (i ? 'N' : 'P') : 'ABCD'[i]}</kbd><span>${esc(o)}</span></button>`; }).join('')}</div>`;
  } else if (q.t === 'wr') {
    body = `<div class="wrrow"><input id="thInput" class="wrin ${r.checked ? (s.ok ? 'ok' : 'bad') : ''}" autocomplete="off" spellcheck="false" placeholder="Napiš odpověď…" value="${esc(s.text || '')}" ${r.checked ? 'disabled' : ''}></div>${r.checked && !s.ok ? `<p class="corr">Správně: <code>${esc(q.a[0])}</code></p>` : ''}`;
  } else if (q.t === 'bug') {
    body = `<div class="buglines">${q.lines.map((l, i) => { let cls = ''; if (r.checked) { if (i === q.a) cls = 'ok'; else if (i === s.pick) cls = 'bad'; } else if (i === s.pick) cls = 'sel'; return `<button class="bl ${cls}" data-pick="${i}" ${r.checked ? 'disabled' : ''}><em>${i + 1}</em><code>${hl(l)}</code></button>`; }).join('')}</div>`;
  } else if (q.t === 'ord') {
    const placed = s.order || [];
    body = `<p class="lbl">Klikej v tomhle pořadí:</p><div class="ordpool">${q.shuffled.filter(i => !placed.includes(i)).map(i => `<button class="ordit" data-ord="${i}" ${r.checked ? 'disabled' : ''}>${esc(q.items[i])}</button>`).join('') || '<span class="hint">Všechno je seřazené.</span>'}</div>
      <ol class="ordres">${placed.map((i, k) => `<li class="${r.checked ? (i === k ? 'ok' : 'bad') : ''}"><button data-unord="${k}" ${r.checked ? 'disabled' : ''}>${esc(q.items[i])}</button></li>`).join('')}</ol>
      ${r.checked && !s.ok ? `<p class="corr">Správné pořadí: ${q.items.map((x, i) => `${i + 1}. ${esc(x)}`).join(' · ')}</p>` : ''}`;
  } else if (q.t === 'mat') {
    const pairs = s.pairs || {}; // levý index → pravý index
    const usedR = Object.values(pairs);
    body = `<div class="match"><div>${q.pairs.map((p, i) => { const pr = pairs[i]; let cls = pr !== undefined ? 'paired' : s.left === i ? 'sel' : ''; if (r.checked) cls = pr !== undefined && q.pairs[pr][1] === p[1] ? 'ok' : 'bad'; return `<button class="mt" data-ml="${i}" ${r.checked ? 'disabled' : ''}>${esc(p[0])}${pr !== undefined ? `<small>→ ${esc(q.pairs[pr][1])}</small>` : ''}</button>`; }).join('')}</div>
      <div>${q.right.map(j => `<button class="mt r ${usedR.includes(j) ? 'used' : ''}" data-mr="${j}" ${r.checked || usedR.includes(j) ? 'disabled' : ''}>${esc(q.pairs[j][1])}</button>`).join('')}</div></div>
      ${r.checked && !s.ok ? `<p class="corr">Správně: ${q.pairs.map(p => `${esc(p[0])} → ${esc(p[1])}`).join(' · ')}</p>` : ''}`;
  }
  const ready = r.checked || (q.t === 'abc' || q.t === 'tf' || q.t === 'bug' ? s.pick !== undefined : q.t === 'wr' ? (s.text || '').trim() !== '' : q.t === 'ord' ? (s.order || []).length === q.items.length : Object.keys(s.pairs || {}).length === q.pairs.length);
  $('#thMain').innerHTML = `<div class="thq">
    <div class="thtop">${prog}<span class="combo${r.combo >= 3 ? ' hot' : ''}">${r.combo >= 2 ? 'Série ' + r.combo + '×' : ''}</span><span class="thscore">${r.correct} správně</span></div>
    <div class="qhead"><span class="qtype">${TYPE_LABEL[q.t]}</span><a class="pill c" href="${THCAT[q.c].url}" target="_blank" rel="noopener">${esc(THCAT[q.c].name)}</a></div>
    <h2 class="qtext">${esc(q.q)}</h2>
    ${q.t !== 'bug' ? codeBlock(q.code) : ''}
    ${body}
    ${r.checked ? `<div class="fb ${s.ok ? 'ok' : 'bad'}"><b>${s.ok ? r.combo >= 3 ? 'Správně! Série ' + r.combo + '×' : 'Správně!' : 'Tohle ne.'}</b> ${esc(q.e || '')}</div>` : ''}
    <div class="qact">${r.mode !== 'rush' ? '<button class="btn" id="thQuit">Ukončit</button>' : '<span></span>'}<button class="btn main" id="thNext" ${ready ? '' : 'disabled'}>${r.checked ? (r.idx + 1 >= r.total ? 'Výsledky' : 'Další otázka') : 'Zkontrolovat'}</button></div>
  </div>`;
  const inp = $('#thInput'); if (inp && !r.checked) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  if (r.mode === 'rush') tickRush();
}
function checkQ() {
  const r = TH.run, q = r.q, s = r.state; let ok;
  if (q.t === 'abc' || q.t === 'bug') ok = s.pick === q.a;
  else if (q.t === 'tf') ok = (s.pick === 0) === q.a;
  else if (q.t === 'wr') ok = q.a.some(a => normAns(a) === normAns(s.text || ''));
  else if (q.t === 'ord') ok = s.order.every((v, i) => v === i);
  else ok = q.pairs.every((p, i) => s.pairs[i] !== undefined && q.pairs[s.pairs[i]][1] === p[1]);
  s.ok = ok; r.checked = true; r.answered++;
  const seen = store.get('thseen', {}); seen[q.key] = (seen[q.key] || 0) + 1; store.set('thseen', seen);
  TH.stats.answered++;
  if (ok) {
    r.correct++; r.combo++; TH.stats.correct++;
    r.xp += XP_Q + (r.combo >= 3 ? 1 : 0);
    if (r.mode === 'fix') TH.wrong.delete(q.key);
  } else {
    r.combo = 0; r.mistakes.push({ i: r.idx, q });
    TH.wrong.add(q.key);
    if (r.mode === 'rush') r.ends -= 5000;
  }
  saveTh(); renderQ();
  if (r.mode === 'rush') setTimeout(() => { if (TH.run === r && !r.finished && r.checked) nextQ(); }, ok ? 650 : 1600);
}
function finishRun() {
  const r = TH.run; if (!r || r.finished) return;
  r.finished = true; clearInterval(r.timer);
  const before = xpTotal();
  store.set('thxp', store.get('thxp', 0) + r.xp);
  if (r.mode === 'round' && r.answered >= r.total && r.correct === r.total && r.total >= 10) TH.stats.perfect++;
  if (r.mode === 'round') TH.stats.bestRound = Math.max(TH.stats.bestRound, r.correct);
  if (r.mode === 'rush') TH.stats.bestRush = Math.max(TH.stats.bestRush, r.correct);
  saveTh();
  if (r.answered >= 5) addActivity('th:' + Date.now());
  gained(before);
  const pct = r.answered ? Math.round(r.correct / r.answered * 100) : 0;
  const msg = pct === 100 ? 'Bez jediné chyby!' : pct >= 80 ? 'Výborně!' : pct >= 50 ? 'Dobrá práce, ještě kousek.' : 'Projdi si kapitoly a zkus to znovu.';
  $('#thMain').innerHTML = `<div class="thend">
    <p class="big">${r.correct}<small>/${r.answered}</small></p><h2>${msg}</h2>
    <p class="hint">${pct} % správně · +${r.xp} XP${r.mode === 'rush' ? ` · rekord rychlokola ${TH.stats.bestRush}` : ''}</p>
    ${r.mistakes.length ? `<h3 class="dsec">Na co se podívat</h3><ul class="miss">${r.mistakes.map(m => `<li><b>${esc(m.q.q)}</b><span>${esc(m.q.e || '')}</span><a href="${THCAT[m.q.c].url}" target="_blank" rel="noopener">${esc(THCAT[m.q.c].name)} →</a></li>`).join('')}</ul>` : ''}
    <div class="qact"><button class="btn" id="thBack">Zpět</button><button class="btn main" id="thAgain">Hrát znovu</button></div>
  </div>`;
  renderThSide();
}
$('#thMain').addEventListener('click', e => {
  const r = TH.run;
  if (e.target.closest('#thGo') || e.target.closest('#thAgain')) { startRun(); return; }
  if (e.target.closest('#thBack')) { TH.run = null; renderTheory(); return; }
  if (e.target.closest('#thQuit')) { if (r && r.answered) finishRun(); else { if (r) clearInterval(r.timer); TH.run = null; renderTheory(); } return; }
  if (!r || r.finished) return;
  if (e.target.closest('#thNext')) { r.checked ? nextQ() : checkQ(); return; }
  if (r.checked) return;
  const s = r.state, q = r.q; let b;
  if ((b = e.target.closest('[data-pick]'))) s.pick = +b.dataset.pick;
  else if ((b = e.target.closest('[data-ord]'))) (s.order = s.order || []).push(+b.dataset.ord);
  else if ((b = e.target.closest('[data-unord]'))) s.order.splice(+b.dataset.unord, 1);
  else if ((b = e.target.closest('[data-ml]'))) { const i = +b.dataset.ml; s.pairs = s.pairs || {}; if (s.pairs[i] !== undefined) delete s.pairs[i]; else s.left = i; }
  else if ((b = e.target.closest('[data-mr]'))) { if (s.left === undefined) return; s.pairs = s.pairs || {}; s.pairs[s.left] = +b.dataset.mr; s.left = undefined; const free = q.pairs.findIndex((_, i) => s.pairs[i] === undefined); if (free >= 0) s.left = free; }
  else return;
  renderQ();
});
$('#thMain').addEventListener('input', e => { if (e.target.id === 'thInput' && TH.run) { TH.run.state.text = e.target.value; const n = $('#thNext'); if (n) n.disabled = !e.target.value.trim(); } });
document.addEventListener('keydown', e => {
  if (!document.body.classList.contains('theory') || $('#detail').open) return;
  const r = TH.run;
  if (e.key === 'Enter') {
    if (!r || r.finished) { if (!e.target.closest('button, a, input')) { const b = $('#thGo') || $('#thAgain'); if (b && !b.disabled) { e.preventDefault(); startRun(); } } return; }
    const n = $('#thNext'); if (n && !n.disabled) { e.preventDefault(); r.checked ? nextQ() : checkQ(); } return;
  }
  if (!r || r.finished || r.checked || e.target.id === 'thInput') return;
  const k = e.key.toLowerCase();
  let i = '1234'.indexOf(k); if (i < 0) i = 'abcd'.indexOf(k);
  if (r.q.t === 'tf') { if (k === 'p') i = 0; if (k === 'n' || k === 'l') i = 1; }
  if (i >= 0 && (r.q.t === 'abc' || r.q.t === 'tf') && i < r.q.o.length) { r.state.pick = i; renderQ(); }
});
