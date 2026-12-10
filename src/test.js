const fs = require('fs'), vm = require('vm');
const files = ['engine.js', 't1_zaklady.js', 't2_podminky_cykly.js', 't3_pole_kolekce.js', 't4_retezce_metody.js', 't5_metody_soubory.js', 't6_oop_pokrocile.js', 't7_winforms.js', 't8_kombinace.js','t9_dalsi_zaklady.js','t10_dalsi_pokrocile.js','t11_netradicni.js','t12_aplikace.js','t13_pracovni_listy.js','t15_skola.js','t14_rozsireni.js'];
const src = files.map(f => fs.readFileSync(__dirname + '/' + f, 'utf8').replace(/^if \(typeof module.*$/m, '')).join('\n;\n');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(src + '\n;globalThis.E={TASKS,CAT,buildSolution,params,val,prepare,availableIn,variantsFor,variantAllowed,catsOf};', ctx);
const { TASKS, CAT, buildSolution, params, val, prepare, availableIn, variantsFor, variantAllowed, catsOf } = ctx.E;

function balance(code) {
  // odstraň řetězce, znaky a komentáře
  let s = code.replace(/\/\/.*$/gm, '').replace(/\$?"(?:[^"\\]|\\.)*"/g, '""').replace(/'(?:[^'\\]|\\.)'/g, "''");
  const pairs = { '(': ')', '[': ']', '{': '}' }; const st = [];
  for (const ch of s) { if (pairs[ch]) st.push(pairs[ch]); else if (')]}'.includes(ch)) { if (st.pop() !== ch) return false; } }
  return st.length === 0;
}
// složené závorky v interpolovaných řetězcích: {…} musí být uvnitř $"" vyvážené
function interpOk(code) { const m = code.match(/\$"(?:[^"\\]|\\.)*"/g) || []; return m.every(x => { let d = 0; for (const c of x) { if (c === '{') d++; if (c === '}') d--; if (d < 0) return false; } return d === 0; }); }

const ids = new Set(); let errors = 0, total = { top: 0, win: 0 }, tpl = 0;
for (const t of TASKS) {
  if (ids.has(t.id)) { console.log('DUP', t.id); errors++; } ids.add(t.id);
  prepare(t); tpl++;
  for (const c of t.c) if (!CAT[c]) { console.log('BAD CAT', t.id, c); errors++; }
  for (const mode of ['top', 'main', 'win']) {
    if (!availableIn(t, mode)) continue;
    if (mode !== 'main') total[mode === 'win' ? 'win' : 'top'] += variantsFor(t, mode);
    const n = Math.min(t.count, 250);
    const vs = [...Array(n).keys()].concat(Array.from({ length: 150 }, () => Math.floor(Math.random() * t.count)));
    for (const v of vs) {
      if (!variantAllowed(t, v, mode)) continue;
      let p, sol, z, a, ex, title;
      try {
        p = params(t, v); sol = buildSolution(t, p, mode); z = val(t.z, p); a = (val(t.a, p) || []); ex = t.ex ? val(t.ex, p) : ''; title = val(t.t, p);
        for (const c of catsOf(t, p)) if (!CAT[c]) throw new Error('cx cat ' + c);
      } catch (e) { console.log('THROW', t.id, mode, v, e.message); errors++; break; }
      const code = sol.code;
      const probs = [];
      if (/^\s*@\w/m.test(code)) probs.push('placeholder');
      if (/(undefined|NaN|\[object|\$\{)/.test(code + z + a.join() + ex + title)) probs.push('junk');
      if (!balance(code)) probs.push('braces');
      if (!interpOk(code)) probs.push('interp');
      if (!z) probs.push('empty');
      if (mode === 'win' && /Console\./.test(code) && !t.isWin) probs.push('console in win');
      if (probs.length) { console.log('PROB', t.id, mode, v, probs.join(','), '\n' + code.slice(0, 1500)); errors++; break; }
    }
  }
}
console.log(`šablon: ${tpl}, variant konzole: ${total.top}, variant WinForms: ${total.win}, chyb: ${errors}`);
if (process.argv[2]) { const t = TASKS.find(x => x.id === process.argv[2]); prepare(t); const p = params(t, +(process.argv[3] || 0)); console.log(val(t.z, p)); console.log(buildSolution(t, p, process.argv[4] || 'top').code); }
