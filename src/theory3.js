// ===================== TEORIE 3: náhodně generované programy a doplňování kódu =====================
// Každý generátor vytvoří pokaždé jiný program – otázky se tak neopakují.
const fill = (c, code, o, a, e) => abc(c, 'Doplň chybějící část kódu (___).', o, a, e, code);

// ---------- generované programy ----------
gen('cykly', r => {
  const a = r.int(0, 3), b = r.int(6, 14), s = r.int(1, 3), k = r.pick([0, 2, 3]), cnt = r.int(0, 1);
  let res = 0; for (let i = a; i <= b; i += s) if (!k || i % k === 0) res += cnt ? 1 : i;
  return { t: 'wr', q: 'Co vypíše program?', code: `int s = 0;\nfor (int i = ${a}; i <= ${b}; i += ${s})\n{\n${k ? `    if (i % ${k} == 0)\n        ` : '    '}${cnt ? 's++;' : 's += i;'}\n}\nConsole.WriteLine(s);`, a: [String(res)], e: `i projde hodnoty ${(() => { const x = []; for (let i = a; i <= b; i += s) x.push(i); return x.join(', '); })()}${k ? `, započítají se jen dělitelné ${k}` : ''}.` };
});
gen('cykly', r => {
  const n = r.int(100, 99999), m = r.int(0, 2);
  const d = String(n).split('').map(Number);
  const res = [d.length, d.reduce((x, y) => x + y, 0), Number(String(n).split('').reverse().join(''))][m];
  const body = ['    pocet++;', '    pocet += n % 10;', '    pocet = pocet * 10 + n % 10;'][m];
  return { t: 'wr', q: 'Co vypíše program?', code: `int n = ${n};\nint pocet = 0;\nwhile (n > 0)\n{\n${body}\n    n /= 10;\n}\nConsole.WriteLine(pocet);`, a: [String(res)], e: ['Cyklus počítá cifry: n se pokaždé vydělí 10.', 'n % 10 je poslední cifra – sčítá se ciferný součet.', 'Číslo se skládá pozpátku.'][m] };
});
gen('cykly', r => {
  const n = r.int(3, 6), m = r.int(0, 1);
  let c = 0; for (let i = 0; i < n; i++) for (let j = 0; j < (m ? i : n); j++) c++;
  return { t: 'wr', q: 'Kolikrát se provede c++?', code: `int c = 0;\nfor (int i = 0; i < ${n}; i++)\n    for (int j = 0; j < ${m ? 'i' : n}; j++)\n        c++;`, a: [String(c)], e: m ? `Vnitřní cyklus běží 0, 1, …, ${n - 1}× → součet ${c}.` : `${n} · ${n} = ${c}.` };
});
gen('podminky', r => {
  const x = r.int(1, 12), y = r.int(1, 12);
  const out = x > y ? (x % 2 === 0 ? 'A' : 'B') : x === y ? 'C' : 'D';
  return { t: 'abc', q: 'Co vypíše program?', code: `int x = ${x}, y = ${y};\nif (x > y)\n{\n    if (x % 2 == 0)\n        Console.WriteLine("A");\n    else\n        Console.WriteLine("B");\n}\nelse if (x == y)\n    Console.WriteLine("C");\nelse\n    Console.WriteLine("D");`, o: ['A', 'B', 'C', 'D'], ans: out, e: `x = ${x}, y = ${y}: ${x > y ? `x > y a x je ${x % 2 ? 'liché' : 'sudé'}` : x === y ? 'x == y' : 'x < y'} → ${out}.` };
});
gen('podminky', r => {
  const t = r.int(-10, 35);
  const out = t < 0 ? 'mrzne' : t < 15 ? 'zima' : t < 25 ? 'příjemně' : 'horko';
  return { t: 'abc', q: 'Co vypíše program?', code: `int t = ${t};\nstring s = t switch\n{\n    < 0 => "mrzne",\n    < 15 => "zima",\n    < 25 => "příjemně",\n    _ => "horko"\n};\nConsole.WriteLine(s);`, o: ['mrzne', 'zima', 'příjemně', 'horko'], ans: out, e: 'Switch výraz zkouší větve shora a vezme první, která platí.' };
});
gen('operatory', r => {
  const a = r.int(5, 30), b = r.int(2, 6), c = r.int(2, 5), m = r.int(0, 3);
  const T = Math.trunc;
  const ex = [[`${a} / ${b} * ${c}`, T(a / b) * c], [`${a} % ${b} + ${c} * 2`, a % b + c * 2], [`(${a} + ${c}) / ${b}`, T((a + c) / b)], [`${a} - ${a} / ${b} * ${b}`, a - T(a / b) * b]][m];
  return { t: 'wr', q: 'Jakou hodnotu má výraz (všechno int)?', code: ex[0], a: [String(ex[1])], e: 'Celočíselné dělení ořezává, * / % mají přednost před + −, stejné priority se počítají zleva.' };
});
gen('operatory', r => {
  const x = r.int(1, 9), m = r.int(0, 2);
  const code = [`int x = ${x};\nint y = ++x * 2;`, `int x = ${x};\nint y = x-- + x;`, `int x = ${x};\nx += x++;`][m];
  const res = [[x + 1, (x + 1) * 2], [x - 1, x + (x - 1)], [x + x, null]][m];
  const q = m === 2 ? 'Jakou hodnotu má x?' : 'Jaké jsou hodnoty x a y? (napiš „x y“)';
  const ans = m === 2 ? String(res[0]) : `${res[0]} ${res[1]}`;
  return { t: 'wr', q, code, a: [ans], e: ['++x nejdřív zvýší, pak použije novou hodnotu.', 'x-- použije starou hodnotu a pak sníží; druhé x už je menší.', 'x += x++ → x = x + x; zvýšení z x++ se přepíše přiřazením.'][m] };
});
gen('retezce', r => {
  const w = r.pick(['programovani', 'klavesnice', 'pardubice', 'monitor', 'algoritmus', 'kompilator', 'promenna']);
  const m = r.int(0, 3), i = r.int(1, 4);
  const ch = r.pick(w.split('').filter(c => w.indexOf(c) > 0));
  const q = [[`s.Substring(${i}).ToUpper()`, w.slice(i).toUpperCase()], [`s.Replace('${ch}', '*')`, w.split(ch).join('*')], [`s.IndexOf('${ch}')`, String(w.indexOf(ch))], [`s.Length - s.LastIndexOf('${ch}')`, String(w.length - w.lastIndexOf(ch))]][m];
  return { t: 'wr', q: 'Co vypíše program?', code: `string s = "${w}";\nConsole.WriteLine(${q[0]});`, a: [q[1]], e: ['Substring(i) vezme vše od indexu i, ToUpper převede na velká.', 'Replace nahradí všechny výskyty znaku.', 'IndexOf vrátí index prvního výskytu (od 0).', 'LastIndexOf vrátí index posledního výskytu.'][m] };
});
gen('retezce', r => {
  const w = r.pick(['abrakadabra', 'pardubice', 'banana', 'kokos', 'mississippi', 'jelenovi pivo nelej']);
  const ch = r.pick([...new Set(w.replace(/ /g, '').split(''))]);
  return { t: 'wr', q: 'Co vypíše program?', code: `string s = "${w}";\nint n = 0;\nforeach (char c in s)\n{\n    if (c == '${ch}')\n        n++;\n}\nConsole.WriteLine(n);`, a: [String(w.split(ch).length - 1)], e: `Počítá se, kolikrát je v textu znak '${ch}'.` };
});
gen('kolekce', r => {
  let l = r.arr(3, 1, 9); const code = [`List<int> l = new List<int> { ${l.join(', ')} };`];
  for (let k = 0; k < 3; k++) {
    const op = l.length <= 1 ? 0 : r.int(0, 3), x = r.int(10, 30);
    if (op === 0) { l.push(x); code.push(`l.Add(${x});`); }
    else if (op === 1) { l.unshift(x); code.push(`l.Insert(0, ${x});`); }
    else if (op === 2 && l.length > 1) { const i = r.int(0, l.length - 1); l.splice(i, 1); code.push(`l.RemoveAt(${i});`); }
    else { const v = r.pick(l); l.splice(l.indexOf(v), 1); code.push(`l.Remove(${v});`); }
  }
  code.push('Console.WriteLine(string.Join(", ", l));');
  return { t: 'wr', q: 'Co vypíše program? (odděl čárkou a mezerou)', code: code.join('\n'), a: [l.join(', ')], e: 'Add přidá na konec, Insert(0, x) na začátek, RemoveAt podle indexu, Remove první výskyt hodnoty.' };
});
gen('pole', r => {
  const a = r.arr(5, 1, 9), m = r.int(0, 2), b = a.slice();
  const loop = ['a[i] = a[i] * 2 - i;', 'a[i] += a[i - 1];', 'a[i] = a[a.Length - 1 - i];'][m];
  const start = m === 1 ? 1 : 0;
  for (let i = start; i < b.length; i++) { if (m === 0) b[i] = b[i] * 2 - i; else if (m === 1) b[i] += b[i - 1]; else b[i] = b[b.length - 1 - i]; }
  return { t: 'wr', q: 'Co vypíše program? (odděl čárkou a mezerou)', code: `int[] a = { ${a.join(', ')} };\nfor (int i = ${start}; i < a.Length; i++)\n    ${loop}\nConsole.WriteLine(string.Join(", ", a));`, a: [b.join(', ')], e: ['Každý prvek se zdvojnásobí a odečte se od něj index.', 'Průběžný součet – každý prvek se přičte k předchozímu (už změněnému).', 'Pozor: v druhé polovině se čtou prvky, které už byly přepsané.'][m] };
});
gen('metody', r => {
  const x = r.int(1, 9), k = r.int(2, 5), rf = r.int(0, 1);
  return { t: 'wr', q: 'Co vypíše program?', code: `static void Pricti(${rf ? 'ref ' : ''}int a)\n{\n    a += ${k};\n}\n\nint x = ${x};\nPricti(${rf ? 'ref ' : ''}x);\nConsole.WriteLine(x);`, a: [String(rf ? x + k : x)], e: rf ? 'S ref metoda mění původní proměnnou.' : 'Bez ref dostane metoda kopii, x se nezmění.' };
});
gen('rekurze', r => {
  const n = r.int(3, 7), m = r.int(0, 2);
  const f = [x => { let s = 0; for (let i = 1; i <= x; i++) s += i; return s; }, x => 2 ** x, x => { const a = [0, 1]; for (let i = 2; i <= x; i++) a[i] = a[i - 1] + a[i - 2]; return a[x]; }][m];
  const code = ['static int F(int n)\n{\n    if (n == 0) return 0;\n    return n + F(n - 1);\n}', 'static int F(int n)\n{\n    if (n == 0) return 1;\n    return 2 * F(n - 1);\n}', 'static int F(int n)\n{\n    if (n < 2) return n;\n    return F(n - 1) + F(n - 2);\n}'][m];
  return { t: 'wr', q: `Co vrátí F(${n})?`, code, a: [String(f(n))], e: ['Součet 1 + 2 + … + n.', 'Mocnina dvojky 2ⁿ.', 'Fibonacciho číslo.'][m] };
});
gen('vstup', r => {
  const a = r.int(10, 99), b = r.pick([3, 7, 9, 11]), d = r.int(1, 3);
  return { t: 'wr', q: 'Co vypíše program? (česká kultura – desetinná čárka)', code: `int a = ${a}, b = ${b};\nConsole.WriteLine($"{(double)a / b:F${d}}");`, a: [(a / b).toFixed(d).replace('.', ',')], e: `(double) zajistí desetinné dělení, F${d} zaokrouhlí na ${d} místa.` };
});
gen('linq', r => {
  const a = r.arr(6, 1, 20), m = r.int(0, 2);
  const q = [['a.Where(x => x > 10).Count()', String(a.filter(x => x > 10).length)], ['a.OrderBy(x => x).First()', String(Math.min(...a))], ['a.Select(x => x % 3).Max()', String(Math.max(...a.map(x => x % 3)))]][m];
  return { t: 'wr', q: 'Co vypíše program?', code: `int[] a = { ${a.join(', ')} };\nConsole.WriteLine(${q[0]});`, a: [q[1]], e: 'Postupně: filtr/převod, pak agregace.' };
});
gen('struct', r => {
  const v = r.int(0, 3), names = ['Pondeli', 'Utery', 'Streda', 'Ctvrtek', 'Patek'];
  return { t: 'wr', q: 'Co vypíše program?', code: `enum Den { ${names.join(', ')} }\n\nDen d = (Den)${v};\nd++;\nConsole.WriteLine(d);`, a: [names[v + 1]], e: `(Den)${v} je ${names[v]}, ++ posune na další člen.` };
});

// ---------- doplň kód ----------
fill('cykly', 'int[] a = { 3, 5, 7 };\nfor (int i = 0; i ___ a.Length; i++)\n    Console.WriteLine(a[i]);', ['<', '<=', '>', '!='], 0, 'Poslední index je Length − 1, proto i < a.Length.');
fill('cykly', 'int x;\ndo\n{\n    x = Convert.ToInt32(Console.ReadLine());\n} ___ (x != 0);', ['while', 'until', 'for', 'if'], 0, 'do { … } while (podmínka);');
fill('cykly', 'foreach (int x ___ cisla)\n    Console.WriteLine(x);', ['in', 'of', ':', 'from'], 0, 'foreach (typ prvek in kolekce)');
fill('cykly', 'while (n > 0)\n{\n    soucet += n % 10;\n    n ___ 10;\n}', ['/=', '%=', '-=', '*='], 0, 'n /= 10 odstraní poslední cifru.');
fill('vstup', 'Console.Write("Zadej věk: ");\nint vek = ___(Console.ReadLine());', ['Convert.ToInt32', 'Console.Read', '(int)', 'string.ToInt'], 0, 'Text z ReadLine se převede Convert.ToInt32 (nebo int.Parse).');
fill('vstup', 'Console.___("Bez odřádkování");', ['Write', 'WriteLine', 'Print', 'Out'], 0, 'Write neodřádkuje, WriteLine ano.');
fill('operatory', 'bool sude = n ___ 2 == 0;', ['%', '/', '*', '&'], 0, 'Zbytek po dělení 2 je 0 → sudé.');
fill('podminky', 'switch (den)\n{\n    case 6:\n        Console.WriteLine("sobota");\n        ___;\n    default:\n        Console.WriteLine("jiný den");\n        break;\n}', ['break', 'continue', 'stop', 'end'], 0, 'Každý neprázdný case musí skončit break (nebo return/throw).');
fill('metody', 'static ___ Soucet(int a, int b)\n{\n    return a + b;\n}', ['int', 'void', 'return', 'static'], 0, 'Metoda vrací součet, návratový typ je int.');
fill('rekurze', 'static long Faktorial(int n)\n{\n    if (n <= 1) return 1;\n    return n * Faktorial(___);\n}', ['n - 1', 'n', 'n + 1', '0'], 0, 'Rekurzivní volání se musí blížit k ukončovací podmínce.');
fill('retezce', 'string[] slova = veta.___(\' \');', ['Split', 'Join', 'Substring', 'Trim'], 0, 'Split rozdělí text podle znaku na pole.');
fill('kolekce', 'List<string> jmena = ___ List<string>();', ['new', 'create', 'List', 'init'], 0, 'Objekt se vytváří operátorem new.');
fill('kolekce', 'if (slovnik.___("Jakub"))\n    Console.WriteLine(slovnik["Jakub"]);', ['ContainsKey', 'Contains', 'Exists', 'Has'], 0, 'U Dictionary se klíč ověřuje ContainsKey.');
fill('vyjimky', 'try\n{\n    int x = int.Parse(text);\n}\n___ (FormatException)\n{\n    Console.WriteLine("To není číslo.");\n}', ['catch', 'except', 'finally', 'error'], 0, 'try – catch – finally.');
fill('dedicnost', 'class Pes ___ Zvire\n{\n}', [':', 'extends', 'inherits', '->'], 0, 'V C# se dědí dvojtečkou.');
fill('dedicnost', 'class Zvire\n{\n    public ___ string Zvuk() { return "..."; }\n}\nclass Pes : Zvire\n{\n    public override string Zvuk() { return "Haf"; }\n}', ['virtual', 'override', 'static', 'abstract'], 0, 'Metoda, kterou potomek přepisuje, musí být v předkovi virtual (nebo abstract).');
fill('rozhrani', 'abstract class Tvar\n{\n    public ___ double Obsah();\n}', ['abstract', 'virtual', 'override', 'static'], 0, 'Metoda bez těla v abstraktní třídě je abstract.');
fill('nullable', 'int? body = null;\nint vysledek = body ___ 0;', ['??', '?.', '||', '?:'], 0, '?? vrátí 0, když je body null.');
fill('linq', 'var suda = cisla.Where(x => x ___ 2 == 0);', ['%', '/', '==', '=>'], 0, 'Lambda vrací true pro sudá čísla.');
fill('tridy', 'class Hrac\n{\n    public string Jmeno { get; ___ set; }\n}', ['private', 'public', 'static', 'readonly'], 0, 'private set: zvenku jen čtení, zapisuje třída.');
fill('soubory', '___ (StreamWriter w = new StreamWriter("a.txt"))\n{\n    w.WriteLine("Ahoj");\n}', ['using', 'try', 'with', 'open'], 0, 'using zajistí zavření souboru (Dispose).');

// ---------- poskládej algoritmus skutečné úlohy z cvičebnice ----------
gen('alg', r => {
  for (let tries = 0; tries < 40; tries++) {
    const t = r.pick(TASKS); if (t.isWin) continue;
    prepare(t);
    const p = params(t, r.int(0, Math.max(0, Math.min(t.count, 50) - 1)));
    // stejné druhy kroků za sebou (načtení, přiřazení, výpisy) se slijí, aby pořadí bylo jednoznačné
    const items = [];
    algTopK(algFor(t, p).main).forEach(x => { const last = items[items.length - 1]; if (last && last.k === x.k && ['read', 'op', 'out'].includes(x.k)) last.t += x.k === 'read' ? ', ' + x.t.replace(/^Načti /, '') : '; ' + x.t; else items.push({ ...x }); });
    if (items.some(x => x.t.length > 90)) continue;
    if (items.length < 4 || items.length > 7 || new Set(items.map(x => x.t)).size !== items.length) continue;
    const z = val(t.z, p).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');
    return { t: 'ord', q: `Seřaď hlavní kroky algoritmu pro úlohu „${val(t.t, p)}“: ${z.length > 220 ? z.slice(0, 217) + '…' : z}`, items: items.map(x => x.t).concat('Konec'), e: 'Pořadí odpovídá vzorovému řešení: nejdřív vstupy a příprava proměnných, pak výpočet nebo cykly, nakonec výstup.' };
  }
  return { t: 'ord', q: 'Seřaď kroky algoritmu „je číslo sudé?“.', items: ['Načti n', 'zbytek = n mod 2', 'Pokud zbytek = 0 … jinak …', 'Konec'], e: 'Vstup, výpočet, rozhodnutí.' };
});
