// ===== Kategorie podle učebnice Hradební programování (pořadí = pořadí kapitol) =====
const BOOK = 'https://dawissl.github.io/hradebni-pgm/docs/';
const GROUPS = [
  { g: 'Základy jazyka', items: [
    ['promenne', 'Proměnné a datové typy', '08-promenne'],
    ['operatory', 'Operátory a výrazy', '09-operatory'],
    ['vstup', 'Vstup a výstup', '10-vstup-vystup'],
    ['podminky', 'Podmínky', '11-podminky'],
    ['cykly', 'Cykly', '12-cykly'] ] },
  { g: 'Datové struktury', items: [
    ['pole', 'Pole', '14-pole'],
    ['kolekce', 'List a Dictionary', '15-kolekce'],
    ['retezce', 'Práce s řetězcem', '16-retezce'],
    ['struct', 'Struktura a enumerace', '17-struct-enum'] ] },
  { g: 'Metody', items: [
    ['metody', 'Vlastní metody, parametry', '19-vlastni-metody'],
    ['preddef', 'Předdefinované metody (Math, Random)', '21-preddefinovane'],
    ['rekurze', 'Rekurze', '22-rekurze'] ] },
  { g: 'WinForms', win: true, items: [
    ['komponenty', 'Komponenty', '27-zakladni-komponenty'],
    ['udalosti', 'Události a handlery', '28-udalosti'],
    ['dialogy', 'Dialogová okna', '30-dialogova-okna'],
    ['grafika', 'Grafika', '32-grafika-zaklady'],
    ['timer', 'Animace a časovač', '33-animace'] ] },
  { g: 'Výjimky a soubory', items: [
    ['vyjimky', 'Výjimky', '35-vyjimky'],
    ['soubory', 'Práce se soubory', '39-proudy'] ] },
  { g: 'OOP', items: [
    ['tridy', 'Třída, objekt, zapouzdření', '42-trida-objekt'],
    ['dedicnost', 'Dědičnost a polymorfismus', '44-dedicnost'],
    ['rozhrani', 'Abstraktní třídy a rozhraní', '46-abstraktni'],
    ['generika', 'Generika', '47-generika'] ] },
  { g: 'Pokročilá témata', items: [
    ['razeni', 'Řadící algoritmy', '54-razeni'],
    ['delegati', 'Delegáti a události', '541-delegati-eventy'],
    ['linq', 'Lambda a LINQ', '55-lambda-linq'] ] },
];
const CATS = [];
GROUPS.forEach(g => g.items.forEach(([id, name, url]) => CATS.push({ id, name, url: BOOK + url + '/', win: !!g.win, group: g.g })));
const CAT = Object.fromEntries(CATS.map((c, i) => [c.id, { ...c, order: i }]));
const BASICS = ['promenne', 'operatory', 'vstup'];
const WINCATS = CATS.filter(c => c.win).map(c => c.id);

// ===== Náhoda se semínkem (stejná varianta = stejná čísla) =====
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hashStr(s) { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function makeRng(seed) {
  const f = mulberry(seed);
  const r = {
    f,
    int: (a, b) => a + Math.floor(f() * (b - a + 1)),
    pick: arr => arr[Math.floor(f() * arr.length)],
    arr: (n, a, b) => Array.from({ length: n }, () => r.int(a, b)),
    shuffle: arr => { const x = arr.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; },
    sample: (arr, n) => r.shuffle(arr).slice(0, n),
  };
  return r;
}

// ===== Pomocné funkce pro šablony =====
const lit = a => '{ ' + a.join(', ') + ' }';
const slit = a => '{ ' + a.map(s => '"' + s + '"').join(', ') + ' }';
const cz = (x, d = 2) => Number(x).toFixed(d).replace('.', ',');
const czn = x => String(x).replace('.', ',');
const sum = a => a.reduce((s, x) => s + x, 0);
const avg = a => sum(a) / a.length;
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

// Témata pro úlohy s poli – stejná úloha, jiná data
const AT = [
  { k: 'teploty', n: 'naměřených teplot', t: 'teploty', v: 'temperatures', u: ' °C', lo: -8, hi: 32, one: 'teplota', many: 'teplot' },
  { k: 'známky', n: 'známek z písemek', t: 'známky', v: 'grades', u: '', lo: 1, hi: 5, one: 'známka', many: 'známek' },
  { k: 'ceny', n: 'cen zboží v košíku', t: 'ceny', v: 'prices', u: ' Kč', lo: 15, hi: 990, one: 'cena', many: 'cen' },
  { k: 'body', n: 'bodů z testu', t: 'body', v: 'points', u: ' b', lo: 0, hi: 100, one: 'počet bodů', many: 'výsledků' },
  { k: 'kroky', n: 'denních počtů kroků', t: 'kroky', v: 'steps', u: '', lo: 1200, hi: 18000, one: 'počet kroků', many: 'dní' },
  { k: 'góly', n: 'gólů Dynama Pardubice v zápasech', t: 'góly', v: 'goals', u: '', lo: 0, hi: 7, one: 'počet gólů', many: 'zápasů' },
  { k: 'výšky', n: 'výšek spolužáků', t: 'výšky', v: 'heights', u: ' cm', lo: 150, hi: 198, one: 'výška', many: 'spolužáků' },
];
// aktuální soupiska HC Dynamo Pardubice (hcdynamo.cz, listopad 2026)
const PLAYERS = ['Červenka', 'Sedlák', 'Kaut', 'Lauko', 'Nosek', 'Stránský', 'Sobotka', 'Kelemen', 'Fejes', 'Smejkal', 'Mandát', 'Kondelík', 'Poulíček', 'Vondráček', 'Tomášek', 'Košťálek', 'Čerešňák', 'Ludvig', 'Gazda', 'Dvořák', 'Mikliš', 'Tourigny', 'Will', 'Subban'];
const NAMES = ['Jakub', 'Tereza', 'Ondřej', 'Klára', 'Matěj', 'Eliška', 'Vojta', 'Anna', 'Filip', 'Natálie', 'Adam', 'Barbora', 'Lukáš', 'Karolína'];
const WORDS = ['programování', 'kajak', 'algoritmus', 'radar', 'pardubice', 'krokodýl', 'nepotopitelný', 'level', 'řeřicha', 'klávesnice', 'oko', 'jelenovi pivo nelej'];
const SENT = ['Dnes je krásný den a jdeme na hokej', 'Program musí být čitelný a program musí fungovat', 'Kočka leze dírou pes oknem', 'Učím se C# a C# mě baví', 'Jedna dvě tři čtyři pět a zase jedna dvě', 'Pardubice vyhrály a fanoušci slavili celou noc'];

// ===== Registr šablon =====
const TASKS = [];
// úlohy s generovanými daty dostanou navíc 25 sad čísel
function add(t) { if (t.dv && !(t.p && t.p._d)) t.p = Object.assign({}, t.p, { _d: R(0, 24) }); TASKS.push(t); }

function paramKeys(t) { return Object.keys(t.p || {}); }
// rozsah zapisuj R(a,b), výběr ze seznamu jako pole
function R(a, b) { const x = [a, b]; x.range = true; return x; }
function variantCount(t) { return paramKeys(t).reduce((n, k) => n * (t.p[k].range ? t.p[k][1] - t.p[k][0] + 1 : t.p[k].length), 1); }
function params(t, v) {
  const p = {}; let x = v;
  for (const k of paramKeys(t)) {
    const s = t.p[k];
    const size = s.range ? s[1] - s[0] + 1 : s.length;
    const i = x % size; x = Math.floor(x / size);
    p[k] = s.range ? s[0] + i : s[i];
  }
  const rng = makeRng(hashStr(t.id) ^ (v * 2654435761 >>> 0));
  if (t.dv) Object.assign(p, t.dv(p, rng));
  p.rng = rng;
  return p;
}
const val = (f, p) => typeof f === 'function' ? f(p) : f;

// ===== Převod kódu na zvolený typ aplikace =====
// Zkratky v kódu šablon (každá na vlastním řádku):
//   @int a "Zadej a"     -> deklarace + načtení   (také @double, @string)
//   @ask a "Zadej číslo" -> načtení do existující proměnné (opakované čtení, jen konzole)
//   @out výraz           -> výpis řádku     @outw výraz -> výpis bez odřádkování
//   @err výraz           -> chybová hláška (konzole výpis / WinForms MessageBox)
const CONV = { int: 'Convert.ToInt32', double: 'Convert.ToDouble', long: 'Convert.ToInt64' };
function expand(code, mode, inputs) {
  const win = mode === 'win';
  return code.split('\n').map(line => {
    let m;
    if ((m = line.match(/^(\s*)@(int|double|long|string) (\w+) "(.*)"\s*$/))) {
      const [, ind, ty, v, pr] = m;
      if (win) {
        inputs.push({ v, ty, pr });
        const src = `textBox${cap(v)}.Text`;
        return ind + `${ty} ${v} = ` + (ty === 'string' ? src : `${CONV[ty]}(${src})`) + ';';
      }
      return ind + `Console.Write("${pr}: ");\n` + ind + `${ty} ${v} = ` + (ty === 'string' ? 'Console.ReadLine()' : `${CONV[ty]}(Console.ReadLine())`) + ';';
    }
    if ((m = line.match(/^(\s*)@ask(int|double|string)? ([\w\[\]\.]+) "(.*)"\s*$/))) {
      const [, ind, ty = 'int', v, pr] = m;
      return ind + `Console.Write(${pr.includes('{') ? '$' : ''}"${pr}: ");\n` + ind + `${v} = ` + (ty === 'string' ? 'Console.ReadLine()' : `${CONV[ty]}(Console.ReadLine())`) + ';';
    }
    if ((m = line.match(/^(\s*)@out\s*$/))) return m[1] + (win ? 'textBoxOutput.AppendText(Environment.NewLine);' : 'Console.WriteLine();');
    if ((m = line.match(/^(\s*)@out (.*)$/))) { const e = /\?/.test(m[2]) && !/^\$"/.test(m[2]) ? `(${m[2]})` : m[2]; return m[1] + (win ? `textBoxOutput.AppendText(${e} + Environment.NewLine);` : `Console.WriteLine(${m[2]});`); }
    if ((m = line.match(/^(\s*)@outw (.*)$/))) { const e = /\?/.test(m[2]) && !/^\$"/.test(m[2]) ? `(${m[2]})` : m[2]; return m[1] + (win ? `textBoxOutput.AppendText(${e});` : `Console.Write(${m[2]});`); }
    if ((m = line.match(/^(\s*)@err (.*)$/))) return m[1] + (win ? `MessageBox.Show(${m[2]});` : `Console.WriteLine(${m[2]});`);
    return line;
  }).join('\n');
}
const indent = (s, n) => s.split('\n').map(l => l.trim() ? ' '.repeat(n) + l : '').join('\n');

function usingsFor(src) {
  const u = ['System'];
  if (/\b(List|Dictionary|Queue|Stack|HashSet)</.test(src)) u.push('System.Collections.Generic');
  if (/\.(Where|Select|OrderBy|OrderByDescending|GroupBy|Sum|Average|Max|Min|Count|Take|First|Any|All|ToList|ToArray|Distinct)\(/.test(src) && /=>/.test(src)) u.push('System.Linq');
  if (/\b(File|StreamReader|StreamWriter|Path|Directory)\b/.test(src)) u.push('System.IO');
  if (/\bThread\./.test(src)) u.push('System.Threading');
  return u;
}

const isWinTask = t => (t.c || []).some(c => WINCATS.includes(c));
const coOf = (t, p) => typeof t.co === 'function' ? t.co(p) : !!t.co;
// varianta jde převést do WinForms, když nečte vstup opakovaně (@ask) a není označená jen pro konzoli
function variantWinOk(t, v) {
  const p = params(t, v);
  if (coOf(t, p)) return false;
  return !/@ask/.test(val(t.k, p) || '') && !/@ask/.test(val(t.m, p) || '');
}
function prepare(t) {
  t.count = variantCount(t);
  t.isWin = isWinTask(t);
  if (!t.isWin) {
    const lim = Math.min(t.count, 400);
    t.winVariants = [];
    for (let v = 0; v < lim; v++) if (variantWinOk(t, v)) t.winVariants.push(v);
    t.winRatio = t.winVariants.length / lim;
  }
}
function availableIn(t, mode) {
  if (mode === 'win') return t.isWin || t.winVariants.length > 0;
  return !t.isWin;
}
function variantsFor(t, mode) { return mode === 'win' && !t.isWin ? Math.round(t.count * t.winRatio) : t.count; }
function variantAllowed(t, v, mode) { return mode !== 'win' || t.isWin || (v < 400 ? t.winVariants.includes(v) : variantWinOk(t, v)); }
const catsOf = (t, p) => [...new Set((t.c || []).concat(t.cx ? t.cx(p) : []))];

// Sestaví celé řešení pro daný režim: 'top' (top-level), 'main' (class Program + Main), 'win' (WinForms)
function buildSolution(t, p, mode) {
  if (t.wf) { // čistě WinForms úloha
    const body = val(t.wf.body, p);
    const types = (val(t.ty, p) || '').trim();
    const src = body + types;
    const us = [...new Set(usingsFor(src).concat(['System.Collections.Generic', 'System.Drawing', 'System.Linq', 'System.Windows.Forms']))];
    const code = us.map(x => `using ${x};`).join('\n') + '\n\n' +
      'public partial class Form1 : Form\n{\n    public Form1()\n    {\n        InitializeComponent();\n    }\n\n' + indent(body.trim(), 4) + '\n}' + (types ? '\n\n' + types.trim() : '');
    return { code, controls: val(t.wf.controls, p), note: t.wf.note ? val(t.wf.note, p) : '' };
  }
  const inputs = [];
  const main = expand(val(t.k, p).trim(), mode, inputs);
  let meth = t.m ? expand((val(t.m, p) || '').trim(), mode, inputs) : '';
  const types = t.ty ? (val(t.ty, p) || '').trim() : '';
  if (mode === 'top') {
    let code = '// Program.cs (top-level statements, .NET 6+)\n' + main;
    if (meth) code += '\n\n' + meth;
    if (types) code += '\n\n' + types;
    return { code };
  }
  if (mode === 'main') {
    const us = usingsFor(main + meth + types);
    let code = us.map(x => `using ${x};`).join('\n') + '\n\nclass Program\n{\n    static void Main(string[] args)\n    {\n' + indent(main, 8) + '\n    }';
    if (meth) code += '\n\n' + indent(meth, 4);
    code += '\n}';
    if (types) code += '\n\n' + types;
    return { code };
  }
  // win – převedená konzolová úloha
  meth = meth.split('\n').map(l => l.replace(/^static /, 'private ')).join('\n');
  const us = usingsFor(main + meth + types).concat(['System.Windows.Forms']);
  let body = 'private void buttonRun_Click(object sender, EventArgs e)\n{\n    textBoxOutput.Clear();\n' + indent(main, 4) + '\n}';
  if (meth) body += '\n\n' + meth;
  const code = us.map(x => `using ${x};`).join('\n') + '\n\npublic partial class Form1 : Form\n{\n    public Form1()\n    {\n        InitializeComponent();\n    }\n\n' + indent(body, 4) + '\n}' + (types ? '\n\n' + types : '');
  const seen = new Set();
  const controls = [];
  inputs.forEach(i => { if (seen.has(i.v)) return; seen.add(i.v); controls.push(['Label', 'label' + cap(i.v), i.pr]); controls.push(['TextBox', 'textBox' + cap(i.v), i.ty === 'string' ? 'text' : 'číslo']); });
  controls.push(['Button', 'buttonRun', 'Spustit (událost Click → buttonRun_Click)']);
  controls.push(['TextBox', 'textBoxOutput', 'Multiline = true, ScrollBars = Vertical, ReadOnly = true']);
  return { code, controls, converted: true };
}

if (typeof module !== 'undefined') module.exports = { GROUPS, CATS, CAT, BASICS, WINCATS, TASKS, add, R, variantCount, params, val, buildSolution, availableIn, variantsFor, variantAllowed, prepare, catsOf, makeRng, hashStr };
