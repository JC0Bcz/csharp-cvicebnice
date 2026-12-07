// ===================== ALGORITMUS Z ŘEŠENÍ =====================
// Kroky i vývojový diagram se skládají přímo z kódu řešení, takže vždy přesně odpovídají tomu, co program dělá.

// ---------- 1) kód → logické řádky ----------
const aesc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[c]));
const HEAD = /^(if|else|for|foreach|while|do|switch|case|default|try|catch|finally)\b|^using\s*\(/;
// rozdělí text podle ; mimo závorky a řetězce
function splitTop(s) { const { m, back } = maskStr(s); const out = []; let d = 0, cur = ''; for (const ch of m) { if ('({['.includes(ch)) d++; if (')}]'.includes(ch)) d--; if (ch === ';' && !d) { if (cur.trim()) out.push(back(cur.trim()) + ';'); cur = ''; } else cur += ch; } if (cur.trim()) out.push(back(cur.trim())); return out; }
function maskStr(s) {
  const keep = [];
  const m = s.replace(/\$?@?"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)'/g, x => { keep.push(x); return `\u0001${keep.length - 1}\u0002`; });
  return { m, back: t => t.replace(/\u0001(\d+)\u0002/g, (_, i) => keep[+i]) };
}
const bal = (s, o, c) => { const { m } = maskStr(s); let d = 0; for (const ch of m) { if (ch === o) d++; else if (ch === c) d--; } return d; };
function logical(lines) {
  const out = []; let buf = null;
  for (let raw of lines) {
    let l = raw.trim();
    if (!l || l.startsWith('//')) continue;
    if (buf !== null) {
      buf += (/^[.&|?:+\-*/]/.test(l) || /[({,]$/.test(buf) ? ' ' : ' ') + l;
      if (bal(buf, '(', ')') <= 0 && bal(buf, '{', '}') <= 0 && /;$/.test(buf)) { out.push(buf); buf = null; }
      continue;
    }
    if (/^(&&|\|\|)/.test(l) && out.length) { out[out.length - 1] += ' ' + l; continue; }
    if (l === '{' || l === '}' || /^\}/.test(l) || HEAD.test(l)) {
      if (HEAD.test(l) && bal(l, '(', ')') > 0) { buf = l; continue; }
      if (/^(case\b|default\s*:)/.test(l)) { const { m, back } = maskStr(l); const k = m.indexOf(':'); const rest = back(m.slice(k + 1)).trim(); out.push(back(m.slice(0, k + 1))); if (rest) out.push(...logical(splitTop(rest))); continue; }
      out.push(l); continue;
    }
    if (/;$/.test(l) && bal(l, '(', ')') === 0 && bal(l, '{', '}') === 0) out.push(l);
    else buf = l;
  }
  if (buf) out.push(buf);
  return out;
}
// header s podmínkou v závorce: vrátí [podmínka, zbytek za závorkou]
function parenSplit(s) {
  const i = s.indexOf('('); if (i < 0) return [s, ''];
  const { m, back } = maskStr(s); const k = m.indexOf('(');
  let d = 0;
  for (let j = k; j < m.length; j++) { if (m[j] === '(') d++; else if (m[j] === ')') { d--; if (!d) { return [back(m.slice(k + 1, j)), back(m.slice(j + 1)).trim()]; } } }
  return [back(m.slice(k + 1)), ''];
}

// ---------- 2) logické řádky → strom ----------
function parseCode(L) {
  let i = 0;
  const stmts = () => { const out = []; while (i < L.length && !/^\}/.test(L[i]) && !/^(case\b|default\s*:)/.test(L[i])) { const s = stmt(); if (s) out.push(s); } return out; };
  const body = () => {
    if (L[i] === '{') { i++; const b = stmts(); if (L[i] === '}') i++; return b; }
    const s = stmt(); return s ? [s] : [];
  };
  const inline = rest => { if (!rest) return body(); if (/^\{[\s\S]*\}$/.test(rest)) return parseCode(logical(splitTop(rest.slice(1, -1)))); return parseCode(logical([rest])); };
  function stmt() {
    const l = L[i];
    if (l === '{') { i++; const b = stmts(); if (L[i] === '}') i++; return { k: 'seq', body: b }; }
    let m;
    if (/^if\b/.test(l)) {
      const br = []; let els = null; let cur = l;
      for (;;) {
        const [c, rest] = parenSplit(cur); i++;
        br.push({ cond: c, body: inline(rest) });
        if (i < L.length && /^else\s+if\b/.test(L[i])) { cur = L[i].replace(/^else\s+/, ''); continue; }
        if (i < L.length && /^else\b/.test(L[i])) { const r = L[i].replace(/^else\s*/, ''); i++; els = inline(r); }
        break;
      }
      return { k: 'if', br, els };
    }
    if (/^for\s*\(/.test(l)) { const [h, rest] = parenSplit(l); i++; const [a, c, s] = h.split(';').map(x => x.trim()); return { k: 'for', init: a, cond: c, step: s, body: inline(rest) }; }
    if (/^foreach\s*\(/.test(l)) { const [h, rest] = parenSplit(l); i++; const mm = h.match(/^(?:[\w<>\[\],?\s]+?\s)?(\w+)\s+in\s+(.+)$/); return { k: 'foreach', v: mm ? mm[1] : h, coll: mm ? mm[2] : '', body: inline(rest) }; }
    if (/^while\s*\(/.test(l)) { const [c, rest] = parenSplit(l); i++; if (rest === ';') return { k: 'op', t: 'čekej' }; return { k: 'while', cond: c, body: inline(rest) }; }
    if (/^do\b/.test(l)) {
      i++; let b;
      if (L[i] === '{') { i++; b = stmts(); }
      else b = [stmt()];
      let cond = 'true';
      if (L[i] && (m = L[i].match(/^\}?\s*while\s*\((.*)\)\s*;$/))) { cond = m[1]; i++; }
      else if (L[i] === '}') { i++; if (L[i] && (m = L[i].match(/^while\s*\((.*)\)\s*;$/))) { cond = m[1]; i++; } }
      return { k: 'do', body: b, cond };
    }
    if (/^switch\s*\(/.test(l)) {
      const [e] = parenSplit(l); i++; if (L[i] === '{') i++;
      const br = []; let els = null;
      while (i < L.length && L[i] !== '}') {
        const labels = []; let isDef = false;
        while (i < L.length && (m = L[i].match(/^case\s+(.+?):$/) || L[i].match(/^(default)\s*:$/))) { if (m[1] === 'default') isDef = true; else labels.push(m[1]); i++; }
        let b = stmts().filter(s => s.k !== 'break');
        if (b.length === 1 && b[0].k === 'seq') b = b[0].body.filter(s => s.k !== 'break');
        if (isDef) els = b; else br.push({ cond: labels.map(x => `${e} == ${x}`).join(' || '), body: b });
        if (!labels.length && !isDef) i++;
      }
      i++;
      return br.length ? { k: 'if', br, els } : { k: 'seq', body: els || [] };
    }
    if (/^try\b/.test(l)) {
      i++; const b = body(); const cs = [];
      while (i < L.length && (m = L[i].match(/^catch\s*(?:\((.*)\))?/))) { i++; cs.push({ ex: (m[1] || 'Exception').split(/\s+/)[0], body: body() }); }
      let fin = null; if (L[i] === 'finally') { i++; fin = body(); }
      return { k: 'try', body: b, cs, fin };
    }
    if (/^using\s*\(/.test(l)) { const [r, rest] = parenSplit(l); i++; return { k: 'using', res: r, body: inline(rest) }; }
    if (/^(else|case|default)\b/.test(l) || /^\}/.test(l)) { i++; return null; }
    i++;
    return simple(l.replace(/;$/, ''));
  }
  return stmts();
}

// ---------- 3) jednoduchý příkaz → uzel ----------
let METHODS = new Set();
function simple(s) {
  let m;
  if (s === 'break') return { k: 'break' };
  if (s === 'continue') return { k: 'continue' };
  if ((m = s.match(/^return\b\s*(.*)$/))) return /Console\.ReadLine/.test(m[1]) ? { k: 'io', t: 'Načti hodnotu a vrať ji', read: true } : { k: 'ret', t: m[1] };
  if ((m = s.match(/^throw\s+new\s+(\w+)/))) return { k: 'throw', t: m[1] };
  if (/^Console\.ReadKey\(/.test(s)) return { k: 'io', t: 'Počkej na klávesu' };
  if ((m = s.match(/^(?:(?:[\w.]+(?:<[^=()]*?>)?(?:\[[,\s]*\])*\??)\s+)?([\w.\[\]]+)\s*=\s*(.*Console\.ReadLine\(\).*)$/))) return { k: 'io', t: `Načti ${m[1]}`, read: true };
  if ((m = s.match(/^Console\.Write(Line)?\((.*)\)$/))) return m[2] ? { k: 'io', t: 'Vypiš ' + outText(m[2]), prompt: !m[1] && /^"[^"]*[:?]\s*"$/.test(m[2]) } : { k: 'io', t: 'Odřádkuj' };
  if ((m = s.match(/^(\w+)\.AppendText\((.*)\)$/))) return { k: 'io', t: 'Vypiš ' + outText(m[2].replace(/\s*\+\s*Environment\.NewLine$/, '')) };
  if ((m = s.match(/^MessageBox\.Show\((.*)\)$/))) return { k: 'io', t: 'Zobraz zprávu ' + outText(m[1].split(/,\s*(?=")/)[0]) };
  if ((m = s.match(/^(label\w*|textBox\w*)\.Text\s*=\s*(.*)$/))) return { k: 'io', t: `Zobraz v ${m[1]}: ${outText(m[2])}` };
  if ((m = s.match(/^Thread\.Sleep\((.*)\)$/))) return { k: 'op', t: `Počkej ${m[1]} ms` };
  // deklarace bez hodnoty se nekreslí
  if (/^(?:const\s+)?(?:[\w.]+(?:<[^=()]*?>)?(?:\[[,\s]*\])*\??)\s+\w+(\s*,\s*\w+)*$/.test(s) && !/^(return|break)/.test(s)) return null;
  if ((m = s.match(/^(?:const\s+)?(?:[\w.]+(?:<[^=()]*?>)?(?:\[[,\s]*\])*\??)\s+(\w+)\s*=\s*([\s\S]*)$/)) && !/^\w+\s*=/.test(s)) { const v = m[2]; s = m[1] + ' = ' + v; if (/^(new [\w.<>, \[\]]*\s*)?\{/.test(v.trim())) return { k: 'op', t: `${m[1]} = ${shortInit(v)}` }; }
  if ((m = s.match(/^([\w.\[\]]+)\s*(\+\+|--)$/)) || (m = s.match(/^(\+\+|--)([\w.\[\]]+)$/))) { const v = m[1] === '++' || m[1] === '--' ? m[2] : m[1]; const op = s.includes('++') ? '+' : '-'; return { k: 'op', t: pretty(`${v} = ${v} ${op} 1`) }; }
  if ((m = s.match(/^([\w.\[\]]+)\s*([+\-*/%])=\s*(.+)$/)) && !/=>/.test(m[3])) return { k: 'op', t: pretty(`${m[1]} = ${m[1]} ${m[2]} ${/[+\-]/.test(m[3]) && m[2] !== '+' ? '(' + m[3] + ')' : m[3]}`) };
  if ((m = s.match(/^(\w+)\((.*)\)$/)) && METHODS.has(m[1])) return { k: 'call', t: pretty(s) };
  return { k: 'op', t: pretty(s) };
}
// dlouhý seznam hodnot zkrátí: { 27, −5, 11, … }
function shortInit(v) {
  const t = pretty(v.replace(/^new [\w.<>, \[\]]*?(?=\{)/, '').trim());
  if (t.length <= 44) return t;
  const { m, back } = maskStr(t); let d = 0, cut = -1, n = 0;
  for (let j = 0; j < m.length; j++) { const ch = m[j]; if ('({['.includes(ch)) d++; if (')}]'.includes(ch)) d--; if (ch === ',' && d === 1) { n++; cut = j; if (n === 3 || j > 34) break; } }
  return cut > 0 ? back(m.slice(0, cut)) + ', … }' : back(m.slice(0, 40)) + ' … }';
}
function outText(e) {
  e = e.trim();
  if (/^\$@?"/.test(e)) return '„' + e.replace(/^\$@?"|"$/g, '').replace(/\{([^{}]+?)(?:,\s*-?\d+)?(?::[^{}]+)?\}/g, (_, x) => '{' + pretty(x) + '}') + '“';
  if (/^"(?:[^"\\]|\\.)*"$/.test(e)) return '„' + e.slice(1, -1) + '“';
  return pretty(e);
}
function pretty(s) {
  const { m, back } = maskStr(String(s).replace(/\s+/g, ' ').trim());
  let t = m.replace(/=>/g, '\u0003').replace(/==/g, '\u0004').replace(/!=/g, ' ≠ ').replace(/<=/g, ' ≤ ').replace(/>=/g, ' ≥ ')
    .replace(/\u0004/g, ' = ').replace(/&&/g, ' A ').replace(/\|\|/g, ' NEBO ').replace(/(^|[\s(])!(?=[\w(])/g, '$1NE ')
    .replace(/ % /g, ' mod ').replace(/ \* /g, ' · ').replace(/ - /g, ' − ').replace(/\u0003/g, '=>').replace(/\s+/g, ' ').replace(/\( /g, '(').replace(/ \)/g, ')');
  return back(t).trim();
}

// ---------- 4) celý program → hlavní část + podprogramy ----------
function algOf(code) {
  const lines = code.split('\n').filter(l => !/^using [\w.]+;$/.test(l));
  let start = lines.findIndex(l => /^(static |class |struct |enum |record |interface |abstract |public |sealed |namespace )/.test(l));
  if (start < 0) start = lines.length;
  METHODS = new Set();
  const defs = lines.slice(start);
  const subs = [];
  // metody (statické podprogramy, obsluhy událostí, netriviální metody tříd)
  let cls = '';
  for (let j = 0; j < defs.length; j++) {
    const l = defs[j];
    let m = l.match(/^\s*(?:(?:public|private|protected|internal|static|sealed|abstract|partial)\s+)*(class|struct|record|interface)\s+(\w+)/);
    if (m) { cls = m[2]; continue; }
    m = l.match(/^(\s*)((?:(?:public|private|protected|internal|static|override|virtual|async)\s+)*)([\w<>\[\],?]+)\s+(\w+)\s*\(([^)]*)\)\s*$/);
    if (!m || !defs[j + 1] || defs[j + 1].trim() !== '{') continue;
    const ind = m[1]; let k = j + 2; const blines = [];
    while (k < defs.length && defs[k] !== ind + '}') blines.push(defs[k++]);
    METHODS.add(m[4]);
    subs.push({ name: m[4], params: m[5], ret: m[3], stat: /static/.test(m[2]), cls, isHandler: /_(Click|Tick|Load|KeyDown|TextChanged|SelectedIndexChanged|CheckedChanged|ValueChanged|Paint|MouseClick|MouseDown|FormClosing|Changed)$/.test(m[4]), lines: blines });
    j = k;
  }
  const main = clean(parseCode(logical(lines.slice(0, start))));
  const out = { main, subs: [] };
  for (const s of subs) {
    const body = clean(parseCode(logical(s.lines)));
    const flow = body.some(b => b.k !== 'op' && b.k !== 'ret' && b.k !== 'io') || body.length > 2;
    if (s.stat || s.isHandler || (flow && s.name !== 'InitializeComponent')) out.subs.push({ ...s, body });
  }
  return out;
}
// výzvy „Zadej…: “ těsně před načtením se nekreslí zvlášť
function clean(list) {
  const out = [];
  list.forEach((n, j) => {
    if (!n) return;
    if (n.k === 'io' && n.prompt && list[j + 1] && list[j + 1].read) return;
    if (n.body) n.body = clean(n.body);
    if (n.br) n.br.forEach(b => b.body = clean(b.body));
    if (n.els) n.els = clean(n.els);
    if (n.cs) n.cs.forEach(c => c.body = clean(c.body));
    if (n.k === 'using') n.body = clean(n.body);
    if (n.fin) n.fin = clean(n.fin);
    if (n.k === 'seq') out.push(...n.body); else out.push(n);
  });
  return out;
}
const subTitle = s => s.isHandler ? `Po události ${s.name.replace(/_/, ' → ')}` : `${s.cls && !s.stat ? s.cls + '.' : ''}${s.name}(${s.params.split(',').map(x => x.replace(/=.*$/, '').trim().split(/\s+/).pop()).filter(Boolean).join(', ')})`;

// ---------- 5) strom → kroky (text) ----------
function forText(n) {
  const a = n.init.match(/^(?:\w+\s+)?(\w+)\s*=\s*(.+)$/), c = n.cond.match(/^(\w+)\s*(<=|<|>=|>)\s*(.+)$/), s = n.step.match(/^(\w+)(\+\+|--|\s*\+=\s*(.+)|\s*-=\s*(.+))$/);
  if (a && c && s && a[1] === c[1] && c[1] === s[1]) {
    const up = c[2][0] === '<', st = s[3] || s[4];
    const B = pretty(c[3]), simpleB = /^[\w.]+(\(\d*\))?$/.test(c[3].trim());
    const stTxt = st ? ` po ${pretty(st)}` : '';
    if (c[2].length === 2 || /^\d+$/.test(c[3].trim())) {
      const end = c[2].length === 2 ? B : String(+c[3] + (up ? -1 : 1));
      return `Pro ${a[1]} od ${pretty(a[2])} ${up ? 'do' : 'dolů do'} ${end}${stTxt}`;
    }
    if (simpleB) return `Pro ${a[1]} od ${pretty(a[2])} ${up ? 'do' : 'dolů do'} ${B} ${up ? '−' : '+'} 1${stTxt}`;
    return `Pro ${a[1]} od ${pretty(a[2])}, dokud ${a[1]} ${pretty(c[2])} ${B}${stTxt}`;
  }
  return `Pro ${pretty(n.init)}; dokud ${pretty(n.cond)}; ${pretty(n.step)}`;
}
function nodeText(n) {
  switch (n.k) {
    case 'break': return 'Ukonči cyklus';
    case 'continue': return 'Přejdi na další průchod cyklem';
    case 'ret': return n.t ? `Vrať ${pretty(n.t)}` : 'Ukonči podprogram';
    case 'throw': return `Vyhoď výjimku ${n.t}`;
    default: return n.t;
  }
}
const li = (t, kids) => `<li>${aesc(t)}${kids && kids.length ? `<ul>${kids.join('')}</ul>` : ''}</li>`;
function stepsHtml(list) {
  const out = [];
  for (const n of list) {
    if (n.k === 'if') {
      n.br.forEach((b, j) => out.push(li(`${j ? 'Jinak pokud' : 'Pokud'} ${pretty(b.cond)}:`, stepsHtml(b.body))));
      if (n.els && n.els.length) out.push(li('Jinak:', stepsHtml(n.els)));
    } else if (n.k === 'while') out.push(li(`Dokud ${pretty(n.cond)}, opakuj:`, stepsHtml(n.body)));
    else if (n.k === 'for') out.push(li(forText(n) + ':', stepsHtml(n.body)));
    else if (n.k === 'foreach') out.push(li(`Pro každý prvek ${n.v} z ${pretty(n.coll)}:`, stepsHtml(n.body)));
    else if (n.k === 'do') { out.push(li('Opakuj:', stepsHtml(n.body))); out.push(li(`… dokud ${pretty(n.cond)}`)); }
    else if (n.k === 'using') { out.push(li(`Otevři ${pretty(n.res)} a použij:`, stepsHtml(n.body))); out.push(li('Zavři ho')); }
    else if (n.k === 'try') { out.push(li('Zkus:', stepsHtml(n.body))); n.cs.forEach(c => out.push(li(`Když nastane ${c.ex}:`, stepsHtml(c.body)))); if (n.fin) out.push(li('Nakonec vždy:', stepsHtml(n.fin))); }
    else out.push(li(nodeText(n)));
  }
  return out;
}
function algStepsHtml(A) {
  let h = A.main.length ? `<ol class="alg">${stepsHtml(A.main).join('')}<li>Konec</li></ol>` : '';
  A.subs.forEach(s => { h += `<p class="lbl sub">${s.isHandler ? '' : 'Podprogram '}${aesc(subTitle(s))}</p><ol class="alg">${stepsHtml(s.body).join('')}</ol>`; });
  return h;
}

// ---------- 6) strom → vývojový diagram ----------
const ends = list => { const l = list[list.length - 1]; return !!l && ['break', 'continue', 'ret', 'throw'].includes(l.k); };
function flowOf(list) {
  const out = [];
  for (const n of list) {
    if (n.k === 'if') {
      const items = n.br.map(b => ({ cond: pretty(b.cond) + '?', block: flowOf(b.body), term: ends(b.body) }));
      out.push(bChain2(items, n.els && n.els.length ? { block: flowOf(n.els), term: ends(n.els) } : null));
    } else if (n.k === 'while') out.push(bWhile(n.cond === 'true' ? 'stále (true)?' : pretty(n.cond) + '?', flowOf(n.body)));
    else if (n.k === 'for') {
      const init = simple(n.init), step = simple(n.step);
      out.push(bSeq([nBox(init ? init.t : pretty(n.init), false), bWhile(pretty(n.cond) + '?', bSeq([flowOf(n.body), nBox(step.t, false)].filter(b => !b.empty)))]));
    } else if (n.k === 'foreach') out.push(bWhile(`další prvek ${n.v} z ${pretty(n.coll)}?`, flowOf(n.body)));
    else if (n.k === 'do') out.push(bDoWhile(flowOf(n.body), pretty(n.cond) + '?'));
    else if (n.k === 'try') {
      out.push(flowOf(n.body));
      out.push(bChain2(n.cs.map(c => ({ cond: `nastala ${c.ex}?`, block: flowOf(c.body), term: ends(c.body) })), null));
      if (n.fin) out.push(flowOf(n.fin));
    } else if (n.k === 'using') { out.push(nBox(`Otevři ${pretty(n.res)}`, true)); out.push(flowOf(n.body)); out.push(nBox('Zavři', true)); }
    else if (n.k === 'break') out.push(nEnd('konec cyklu'));
    else if (n.k === 'continue') out.push(nEnd('další průchod'));
    else if (n.k === 'ret') out.push(nTerm(n.t ? `Vrať ${pretty(n.t)}` : 'Návrat'));
    else if (n.k === 'throw') out.push(nTerm(`Výjimka ${n.t}`));
    else if (n.k === 'call') out.push(nSub(n.t));
    else out.push(nBox(n.t, n.k === 'io'));
  }
  return bSeq(out.filter(b => !b.empty));
}
// podprogram: obdélník s dvojitými bočními čarami
function nSub(t) {
  const b = nBox(t, false); const w = b.L * 2 + 16;
  return { L: w / 2, R: w / 2, H: b.H, svg: (cx, y) => `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${b.H}" class="fs"/><line x1="${cx - w / 2 + 7}" y1="${y}" x2="${cx - w / 2 + 7}" y2="${y + b.H}" class="fp"/><line x1="${cx + w / 2 - 7}" y1="${y}" x2="${cx + w / 2 - 7}" y2="${y + b.H}" class="fp"/>` + ftext(fwrap(t, 30), cx, y + b.H / 2) };
}
// skok (break / continue): malý ovál s šipkou ven
function nEnd(t) { const n = nTerm('→ ' + t); n.term = true; return n; }
// větvení: podmínky pod sebou (Ne dolů), Ano doprava do větve, větve se sbíhají vpravo a vrací se pod podmínky
function bChain2(items, els) {
  const Ds = items.map(it => nDiamond(it.cond));
  const dw = Math.max(...Ds.map(d => d.w)) / 2;
  const aL = Math.max(20, ...items.map(it => it.block.empty ? 0 : it.block.L)), aR = Math.max(20, ...items.map(it => it.block.empty ? 0 : it.block.R));
  const E = els && !els.block.empty ? els.block : null;
  const ax = dw + 26 + aL, colX = Math.max(ax + aR + 18, E ? E.R + 18 : 0);
  const rows = items.map((it, j) => Math.max(Ds[j].H, it.block.empty ? 0 : Ds[j].H / 2 + 16 + it.block.H + 14));
  const L = Math.max(dw, E ? E.L : 0) + 4, R = colX + 6;
  const H = rows.reduce((a, b) => a + b, 0) + FL.gap * (items.length - 1) + (E ? FL.gap + E.H : 0) + 30;
  const allTerm = items.every(it => it.term) && els && els.term;
  return { L, R, H, svg: (cx, y) => {
    let s = '', yy = y, firstJoin = null; const ey = y + H, cy = ey - 12;
    const join = yJ => { if (firstJoin === null) firstJoin = yJ; };
    items.forEach((it, j) => {
      const D = Ds[j], dy = yy + D.H / 2;
      if (j) s += arrow(cx, Ds[j - 1].bottom, cx, yy) + lbl('Ne', cx + 5, Ds[j - 1].bottom + 13);
      s += D.svg(cx, yy) + lbl('Ano', cx + D.w / 2 + 4, dy - 5);
      if (it.block.empty) { s += path([[cx + D.w / 2, dy], [cx + colX, dy]]); join(dy); }
      else {
        const top = dy + 16;
        s += pathA([[cx + D.w / 2, dy], [cx + ax, dy], [cx + ax, top]]) + it.block.svg(cx + ax, top);
        if (!it.term) { const by = top + it.block.H; s += path([[cx + ax, by], [cx + ax, by + 8], [cx + colX, by + 8]]); join(by + 8); }
      }
      Ds[j].bottom = yy + D.H;
      yy += rows[j] + FL.gap;
    });
    const lb = Ds[Ds.length - 1].bottom, re = yy - FL.gap; const nlab = lbl('Ne', cx + 5, lb + 13);
    if (E) { s += arrow(cx, lb, cx, re + FL.gap) + nlab + E.svg(cx, re + FL.gap); if (!els.term) s += path([[cx, re + FL.gap + E.H], [cx, ey]]); }
    else s += path([[cx, lb], [cx, ey]]) + nlab;
    if (firstJoin !== null) s += path([[cx + colX, firstJoin], [cx + colX, cy]]) + pathA([[cx + colX, cy], [cx, cy]]);
    return s;
  }, term: allTerm };
}
function algFlowHtml(A) {
  const one = (title, list, endT) => {
    const all = bSeq([nTerm(title), flowOf(list), ends(list) ? null : nTerm(endT)].filter(b => b && !b.empty));
    const m = 14, W = Math.ceil(all.L + all.R + 2 * m), H = Math.ceil(all.H + 2 * m);
    return `<svg class="fsvg" viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%;height:auto" role="img" aria-label="Vývojový diagram"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>${all.svg(m + all.L, m)}</svg>`;
  };
  let h = A.main.length ? one('Start', A.main, 'Konec') : '';
  A.subs.forEach(s => { h += `<p class="lbl sub">${s.isHandler ? '' : 'Podprogram '}${aesc(subTitle(s))}</p>` + one(s.isHandler ? s.name : s.name, s.body, 'Návrat'); });
  return h;
}

// kroky nejvyšší úrovně jako text (pro skládačku v teorii)
function algTopK(list) { const t = algTop(list); return list.map((n, i) => ({ k: n.k === 'io' ? (n.read ? 'read' : 'out') : n.k, t: t[i] })); }
function algTop(list) {
  return list.map(n => n.k === 'if' ? `Pokud ${pretty(n.br[0].cond)}${n.br.length > 1 || n.els ? ' … jinak …' : ' …'}` : n.k === 'while' ? `Dokud ${pretty(n.cond)} opakuj …` : n.k === 'for' ? forText(n) + ' …' : n.k === 'foreach' ? `Pro každý prvek ${n.v} z ${pretty(n.coll)} …` : n.k === 'do' ? `Opakuj … dokud ${pretty(n.cond)}` : n.k === 'try' ? 'Zkus … při chybě …' : n.k === 'using' ? `Otevři ${pretty(n.res)} …` : nodeText(n));
}
// pro úlohu: algoritmus z konzolového řešení (WinForms úlohy z kódu formuláře)
function algFor(t, p) { return algOf(buildSolution(t, p, t.isWin ? 'win' : 'top').code); }
