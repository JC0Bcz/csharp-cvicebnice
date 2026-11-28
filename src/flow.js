// ===== Vývojový diagram podle učebnice (ISO 5807): ovál, obdélník, kosodélník, kosočtverec, šipky =====
// Cyklus = podmínka (kosočtverec) + šipka zpět. Podmínka má výstupy Ano / Ne.
const FL = { gap: 24, lh: 15, cw: 6.7, pad: 12 };
const fesc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function fwrap(text, max) {
  const out = []; let cur = '';
  for (const w of String(text).split(' ')) { if ((cur + ' ' + w).trim().length > max && cur) { out.push(cur.trim()); cur = w; } else cur += ' ' + w; }
  if (cur.trim()) out.push(cur.trim());
  return out.length ? out : [''];
}
const tw = lines => Math.max(...lines.map(l => l.length)) * FL.cw;
function ftext(lines, cx, cy) {
  const y0 = cy - (lines.length - 1) * FL.lh / 2;
  return lines.map((l, i) => `<text x="${cx}" y="${y0 + i * FL.lh}" text-anchor="middle" dominant-baseline="central">${fesc(l)}</text>`).join('');
}
const arrow = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="fa"/>`;
const path = pts => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" class="fp"/>`;
const pathA = pts => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" class="fa"/>`;
const lbl = (t, x, y, anchor = 'start') => `<text x="${x}" y="${y}" class="fyn" text-anchor="${anchor}">${t}</text>`;

// ---- uzly ----
function nTerm(t) { const l = [t]; const w = tw(l) + 40, h = 30; return { L: w / 2, R: w / 2, H: h, svg: (cx, y) => `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" rx="15" class="fs"/>` + ftext(l, cx, y + h / 2) }; }
function nBox(t, io) {
  const l = fwrap(t, 30); const sl = io ? 12 : 0; const w = tw(l) + 2 * FL.pad + 2 * sl, h = l.length * FL.lh + 16;
  return { L: w / 2, R: w / 2, H: h, svg: (cx, y) => (io ? `<polygon points="${cx - w / 2 + sl},${y} ${cx + w / 2},${y} ${cx + w / 2 - sl},${y + h} ${cx - w / 2},${y + h}" class="fs"/>` : `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" class="fs"/>`) + ftext(l, cx, y + h / 2) };
}
function nDiamond(t) {
  const l = fwrap(t, 20); const w = Math.max(tw(l) * 1.55 + 30, 90), h = Math.max(l.length * FL.lh * 1.7 + 26, 54);
  return { L: w / 2, R: w / 2, H: h, w, h, svg: (cx, y) => `<polygon points="${cx},${y} ${cx + w / 2},${y + h / 2} ${cx},${y + h} ${cx - w / 2},${y + h / 2}" class="fs fd"/>` + ftext(l, cx, y + h / 2) };
}
const isIO = s => /^(Načti|Vypiš|Zapiš|Vykresli|Vylosuj|Vygeneruj|Otevři|Ulož)/i.test(s);
const nStep = s => isIO(s) ? nBox(s, true) : nBox(s, false);
const cleanCond = s => { let c = s.replace(/^(Jinak pokud|Pokud|Dokud)\s+/, '').replace(/[:,]\s*$/, ''); return /^(Pro |Opakuj)/.test(s) ? c : c + '?'; };

// ---- skladba ----
function bSeq(blocks) {
  if (!blocks.length) return { L: 0, R: 0, H: 0, empty: true, svg: () => '' };
  const L = Math.max(...blocks.map(b => b.L)), R = Math.max(...blocks.map(b => b.R));
  const H = blocks.reduce((a, b) => a + b.H, 0) + FL.gap * (blocks.length - 1);
  return { L, R, H, svg: (cx, y) => { let s = '', yy = y; blocks.forEach((b, i) => { if (i) { s += arrow(cx, yy, cx, yy + FL.gap); yy += FL.gap; } s += b.svg(cx, yy); yy += b.H; }); return s; } };
}
// while / for: kosočtverec nahoře, Ano dolů do těla, šipka zpět, Ne doprava a dolů
function bWhile(cond, body) {
  const D = nDiamond(cond); const B = body.empty ? null : body;
  const bl = B ? B.L : 0, br = B ? B.R : 0;
  const L = Math.max(D.L, bl) + 22, R = Math.max(D.R, br) + 30;
  const H = D.H + (B ? FL.gap + B.H : 0) + 30;
  return { L, R, H, svg: (cx, y) => {
    let s = D.svg(cx, y); const dy = y + D.H / 2;
    let by = y + D.H;
    if (B) { s += arrow(cx, by, cx, by + FL.gap) + lbl('Ano', cx + 5, by + 13); s += B.svg(cx, by + FL.gap); by += FL.gap + B.H; }
    const xl = cx - L + 6;
    s += pathA([[cx, by], [cx, by + 12], [xl, by + 12], [xl, dy], [cx - D.w / 2, dy]]);
    if (!B) s += lbl('Ano', cx - D.w / 2 - 4, dy - 5, 'end');
    const xr = cx + R - 8, ey = y + H;
    s += path([[cx + D.w / 2, dy], [xr, dy], [xr, ey - 8]]) + pathA([[xr, ey - 8], [cx, ey - 8], [cx, ey]]);
    s += lbl('Ne', cx + D.w / 2 + 4, dy - 5);
    return s;
  } };
}
// do-while: tělo, pod ním podmínka, Ano zpět nahoru
function bDoWhile(body, cond) {
  const D = nDiamond(cond); const B = body;
  const L = Math.max(D.L, B.L) + 24, R = Math.max(D.R, B.R);
  const H = 14 + B.H + FL.gap + D.H;
  return { L, R, H, svg: (cx, y) => {
    let s = arrow(cx, y, cx, y + 14) + B.svg(cx, y + 14);
    const dyTop = y + 14 + B.H + FL.gap;
    s += arrow(cx, dyTop - FL.gap, cx, dyTop) + D.svg(cx, dyTop);
    const dy = dyTop + D.H / 2, xl = cx - L + 6;
    s += pathA([[cx - D.w / 2, dy], [xl, dy], [xl, y + 7], [cx, y + 7]]);
    s += lbl('Ano', cx - D.w / 2 - 4, dy - 5, 'end') + lbl('Ne', cx + 5, dyTop + D.H + 12);
    return s;
  } };
}
// if bez else s tělem: Ano dolů, Ne doprava a dolů do spojení
function bIf(cond, body) {
  const D = nDiamond(cond);
  const L = Math.max(D.L, body.L), R = Math.max(D.R, body.R) + 30;
  const H = D.H + FL.gap + body.H + 20;
  return { L, R, H, svg: (cx, y) => {
    let s = D.svg(cx, y); const dy = y + D.H / 2, by = y + D.H;
    s += arrow(cx, by, cx, by + FL.gap) + lbl('Ano', cx + 5, by + 13) + body.svg(cx, by + FL.gap);
    const ey = y + H, xr = cx + R - 8;
    s += path([[cx, by + FL.gap + body.H], [cx, ey]]);
    s += path([[cx + D.w / 2, dy], [xr, dy], [xr, ey - 10]]) + pathA([[xr, ey - 10], [cx, ey - 10]]) + lbl('Ne', cx + D.w / 2 + 4, dy - 5);
    return s;
  } };
}
// řetěz Pokud / Jinak pokud / Jinak: podmínky pod sebou (Ne dolů), Ano doprava k akci, sběrná čára vpravo
function bChain(items, elseB) {
  const Ds = items.map(it => nDiamond(it.cond));
  const As = items.map(it => it.act ? nStep(it.act) : null);
  const dw = Math.max(...Ds.map(d => d.w)) / 2;
  const aw = Math.max(0, ...As.map(a => a ? a.L : 0));
  const ax = dw + 34 + aw; const colX = ax + aw + 16;
  const L = Math.max(dw, elseB ? elseB.L : 0), R = colX + 4;
  const rows = items.map((it, i) => Math.max(Ds[i].H, As[i] ? As[i].H : 0));
  const H = rows.reduce((a, b) => a + b, 0) + FL.gap * (items.length - 1) + (elseB ? FL.gap + elseB.H : 0) + 26;
  return { L, R, H, svg: (cx, y) => {
    let s = '', yy = y; const ey = y + H;
    items.forEach((it, i) => {
      const D = Ds[i], A = As[i], rh = rows[i];
      const dTop = yy + (rh - D.H) / 2;
      if (i) s += arrow(cx, yy - FL.gap, cx, dTop) + lbl('Ne', cx + 5, yy - FL.gap + 13);
      s += D.svg(cx, dTop); const dy = dTop + D.H / 2;
      if (A) { s += arrow(cx + D.w / 2, dy, cx + ax - A.L, dy) + lbl('Ano', cx + D.w / 2 + 4, dy - 5); s += A.svg(cx + ax, dy - A.H / 2); s += path([[cx + ax + A.L, dy], [cx + colX, dy]]); }
      else { s += path([[cx + D.w / 2, dy], [cx + colX, dy]]) + lbl('Ano', cx + D.w / 2 + 4, dy - 5); }
      if (i < items.length - 1) { /* pokračuje Ne dolů */ }
      yy += rh + FL.gap;
      if (i === items.length - 1) yy -= FL.gap;
      s += '';
      Ds[i].bottom = dTop + D.H;
    });
    const lastBottom = Ds[Ds.length - 1].bottom;
    if (elseB) { s += arrow(cx, lastBottom, cx, lastBottom + FL.gap) + lbl('Ne', cx + 5, lastBottom + 13); s += elseB.svg(cx, lastBottom + FL.gap); s += path([[cx, lastBottom + FL.gap + elseB.H], [cx, ey]]); }
    else { s += path([[cx, lastBottom], [cx, ey]]) + lbl('Ne', cx + 5, lastBottom + 13); }
    const firstDy = y + rows[0] / 2;
    s += path([[cx + colX, firstDy], [cx + colX, ey - 10]]) + pathA([[cx + colX, ey - 10], [cx, ey - 10]]);
    return s;
  } };
}

// ---- převod kroků na bloky ----
function splitHead(s) { const m = s.match(/^(.*?)(?::\s+|,\s+|\s+→\s+)(.+)$/); return m ? [m[1], m[2]] : [s.replace(/:\s*$/, ''), null]; }
function parseSeq(items) {
  const out = [];
  for (let i = 0; i < items.length; i++) {
    const { s, kids } = items[i];
    if (/^Konec/.test(s)) continue;
    const isLoop = /^(Dokud|Pro |Opakuj)/.test(s), isIf = /^Pokud/.test(s);
    if (kids.length) {
      const body = parseSeq(kids.map(k => ({ s: k, kids: [] })));
      if (/^Opakuj/.test(s) && items[i + 1] && /^Dokud/.test(items[i + 1].s) && !items[i + 1].kids.length) { out.push(bDoWhile(bSeq(head(s, body)), cleanCond(items[i + 1].s))); i++; }
      else if (isLoop) { const [c, rest] = splitHead(s); out.push(bWhile(cleanCond(c), bSeq(rest ? restB(rest).concat(body) : body))); }
      else if (isIf) { const [c, rest] = splitHead(s); out.push(bIf(cleanCond(c), bSeq(rest ? restB(rest).concat(body) : body))); }
      else { out.push(nStep(s.replace(/:\s*$/, ''))); out.push(...body); }
      continue;
    }
    if (isIf) {
      const chain = []; let elseB = null; let j = i;
      while (j < items.length && !items[j].kids.length && (j === i ? /^Pokud/ : /^Jinak pokud/).test(items[j].s)) { const [c, a] = splitHead(items[j].s); chain.push({ cond: cleanCond(c), act: a ? cap1(a) : null }); j++; }
      if (j < items.length && !items[j].kids.length && /^Jinak\b/.test(items[j].s) && !/^Jinak pokud/.test(items[j].s)) { elseB = nStep(cap1(items[j].s.replace(/^Jinak\s*,?\s*/, ''))); j++; }
      out.push(bChain(chain, elseB)); i = j - 1; continue;
    }
    if (isLoop) { const [c, rest] = splitHead(s); out.push(bWhile(cleanCond(c), bSeq(rest ? restB(rest) : []))); continue; }
    if (/^Jinak/.test(s)) { out.push(nStep(cap1(s.replace(/^Jinak\s*,?\s*/, '')))); continue; }
    out.push(nStep(s));
  }
  return out;
  function head(s, body) { const [, rest] = splitHead(s); return rest ? restB(rest).concat(body) : body; }
}
const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);
const restB = r => parseSeq([{ s: cap1(r), kids: [] }]);

function flowSvg(steps) {
  const items = [];
  steps.forEach(s => { if (/^\s+/.test(s) && items.length) items[items.length - 1].kids.push(s.trim()); else items.push({ s: s.trim(), kids: [] }); });
  const all = bSeq([nTerm('Start')].concat(parseSeq(items), [nTerm('Konec')]));
  const m = 14, W = Math.ceil(all.L + all.R + 2 * m), H = Math.ceil(all.H + 2 * m);
  return `<svg class="fsvg" viewBox="0 0 ${W} ${H}" width="${W}" style="max-width:100%;height:auto" role="img" aria-label="Vývojový diagram"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="currentColor"/></marker></defs>${all.svg(m + all.L, m)}</svg>`;
}
