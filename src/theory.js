// ===================== TEORIE: banka otázek =====================
// typy: abc (výběr), tf (pravda/lež), wr (doplň), bug (najdi chybný řádek), ord (seřaď), mat (spoj dvojice)
// skupiny kategorií teorie: kapitoly z úloh + kapitoly, které jsou jen teoretické
const TH_EXTRA = {
  alg: ['Algoritmizace a diagramy', '02-algoritmus'], dekompozice: ['Dekompozice problému', '04-dekompozice'], dotnet: ['.NET a vývojové prostředí', '06-dotnet'],
  pamet: ['Hodnotové a referenční typy', '49-hodnotove-referencni'], nullable: ['Nullable a operátory ?. ??', '491-nullable'], gc: ['Garbage collector', '51-gc'],
  ladeni: ['Ladění a debugging', '36-ladeni'], testovani: ['Testování', '361-principy-testovani'],
  kompozice: ['Kompozice vs. dědičnost', '47-kompozice'], solid: ['Singleton a SOLID', '472-singleton-solid'], pattern: ['Pattern matching', '461-pattern-matching'],
  cyklus: ['Životní cyklus vývoje', '511-zivotni-cyklus'], slozitost: ['Složitost algoritmů', '53-slozitost'], git: ['Git a verzování', '56-git'], uxui: ['Principy UX a UI', '26-ux-ui'],
};
const THCATS = CATS.concat(Object.entries(TH_EXTRA).map(([id, [name, u]]) => ({ id, name, url: BOOK + u + '/' })));
const THCAT = Object.fromEntries(THCATS.map(c => [c.id, c]));
const TH_GROUPS = [
  { g: 'Úvod', ids: ['alg', 'dekompozice', 'dotnet'] },
  ...GROUPS.map(g => ({ g: g.g, ids: g.items.map(([id]) => id) })),
  { g: 'Práce s pamětí', ids: ['pamet', 'nullable', 'gc'] },
  { g: 'Ladění a testování', ids: ['ladeni', 'testovani'] },
  { g: 'Návrh kódu', ids: ['kompozice', 'solid', 'pattern'] },
  { g: 'Vývoj v praxi', ids: ['cyklus', 'slozitost', 'git', 'uxui'] },
];
const QS = [];
const abc = (c, q, o, a, e, code) => QS.push({ t: 'abc', c, q, o, a, e, code });
const tf = (c, q, a, e, code) => QS.push({ t: 'tf', c, q, a, e, code });
const wr = (c, q, a, e, code) => QS.push({ t: 'wr', c, q, a: [].concat(a), e, code });
const bug = (c, q, lines, a, e) => QS.push({ t: 'bug', c, q, lines, a, e });
const ord = (c, q, items, e) => QS.push({ t: 'ord', c, q, items, e });
const mat = (c, q, pairs, e) => QS.push({ t: 'mat', c, q, pairs, e });
const gen = (c, f) => QS.push({ t: 'gen', c, f });

// ---------- Algoritmizace ----------
abc('alg', 'Která vlastnost algoritmu znamená, že musí po konečném počtu kroků skončit?', ['hromadnost', 'konečnost', 'determinovanost', 'rezultativnost'], 1, 'Konečnost – algoritmus nesmí běžet donekonečna.');
abc('alg', 'Vlastnost „algoritmus řeší celou třídu úloh, ne jen jeden příklad“ se jmenuje…', ['hromadnost', 'správnost', 'konečnost', 'determinovanost'], 0, 'Hromadnost – stejný postup funguje pro různá vstupní data.');
abc('alg', 'Determinovanost znamená, že…', ['algoritmus vždy skončí', 'každý krok je jednoznačně určený', 'algoritmus je rychlý', 'výsledek je vždy číslo'], 1, 'V každém kroku je jasné, co se má udělat a jaký krok následuje.');
mat('alg', 'Spoj symbol vývojového diagramu s jeho významem.', [['Ovál', 'Start / Konec'], ['Obdélník', 'Operace (výpočet, přiřazení)'], ['Kosodélník', 'Vstup / výstup'], ['Kosočtverec', 'Podmínka (Ano / Ne)']], 'Symboly podle normy ISO 5807, jak je používá učebnice.');
tf('alg', 'Ve vývojovém diagramu poznáš cyklus podle šipky, která se vrací zpět k dřívějšímu symbolu.', true, 'Šipka zpět k podmínce je hlavní znak cyklu.');
tf('alg', 'Podmínka ve vývojovém diagramu má jen jeden výstup.', false, 'Podmínka (kosočtverec) má dva výstupy – Ano a Ne – a oba musí někam vést.');
ord('alg', 'Seřaď kroky algoritmu „je číslo sudé?“.', ['Načti číslo n', 'Vypočítej zbytek = n mod 2', 'Pokud zbytek = 0, vypiš „sudé“', 'Jinak vypiš „liché“', 'Konec'], 'Nejdřív vstup, pak výpočet, pak rozhodnutí a výstup.');
abc('alg', 'Co je dekompozice problému?', ['rozdělení velkého problému na menší části', 'smazání nepotřebného kódu', 'převod kódu do strojového jazyka', 'hledání chyb v programu'], 0, 'Velký problém rozložíš na menší podproblémy, které vyřešíš zvlášť.');
abc('alg', 'Který zápis NENÍ algoritmus?', ['„Vyjdi z domu a nějak se dostaň do školy.“', '„1. Načti a, b. 2. c = a + b. 3. Vypiš c.“', 'vývojový diagram výpočtu průměru', 'pseudokód řazení'], 0, 'Krok „nějak se dostaň“ není jednoznačný – chybí determinovanost.');
wr('alg', 'Jak se jmenuje vlastnost algoritmu, podle které vždy dojde k výsledku (nebo oznámí, že výsledek neexistuje)?', ['rezultativnost'], 'Rezultativnost = algoritmus vždy vede k výsledku.');

// ---------- Proměnné a datové typy ----------
abc('promenne', 'Který datový typ použiješ pro celé číslo, třeba počet žáků?', ['double', 'int', 'string', 'bool'], 1, 'int je 32bitové celé číslo.');
abc('promenne', 'Kolik bajtů zabírá typ int?', ['1', '2', '4', '8'], 2, 'int má 32 bitů = 4 bajty, rozsah zhruba ±2,1 miliardy.');
abc('promenne', 'Jaké hodnoty může mít proměnná typu bool?', ['0 a 1', 'true a false', 'ano a ne', 'libovolné číslo'], 1, 'bool má jen dvě hodnoty: true a false.');
abc('promenne', 'Který zápis znaku je správně?', ['char c = "A";', "char c = 'A';", 'char c = A;', 'char c = `A`;'], 1, 'Znak (char) se píše do jednoduchých uvozovek, řetězec do dvojitých.');
tf('promenne', 'Proměnná typu double může uložit desetinné číslo.', true, 'double je číslo s plovoucí řádovou čárkou (64 bitů).');
tf('promenne', 'Název proměnné smí začínat číslicí, např. 2pocet.', false, 'Identifikátor musí začínat písmenem nebo podtržítkem.');
tf('promenne', 'C# rozlišuje velká a malá písmena, takže pocet a Pocet jsou dvě různé proměnné.', true, 'C# je case-sensitive.');
wr('promenne', 'Jakým klíčovým slovem deklaruješ hodnotu, která se nesmí měnit (konstantu)?', ['const'], 'Například const double Pi = 3.14;');
abc('promenne', 'Co se stane s hodnotou 9.7 při přetypování (int)9.7?', ['zaokrouhlí se na 10', 'useknou se desetinná místa → 9', 'vznikne chyba', 'vznikne 9.7'], 1, 'Explicitní přetypování double → int desetinnou část zahodí.');
abc('promenne', 'Který převod je implicitní (proběhne sám, bez přetypování)?', ['double → int', 'int → double', 'string → int', 'double → char'], 1, 'Z menšího typu do většího se převádí automaticky, nic se neztratí.');
bug('promenne', 'Na kterém řádku je chyba při překladu?', ['int age = 17;', 'double height = 1.82;', 'int rounded = height;', 'Console.WriteLine(rounded);'], 2, 'double nejde implicitně převést na int – je potřeba (int)height.');
mat('promenne', 'Spoj typ s hodnotou, která do něj patří.', [['int', '42'], ['double', '3.14'], ['char', "'x'"], ['string', '"ahoj"'], ['bool', 'true']], 'Každý typ má svůj zápis literálu.');
abc('promenne', 'Co udělá klíčové slovo var?', ['vytvoří proměnnou libovolného typu, který se může měnit', 'nechá překladač odvodit typ podle přiřazené hodnoty', 'vytvoří konstantu', 'vytvoří globální proměnnou'], 1, 'var x = 5; → x je int. Typ se už pak nemění.');
gen('promenne', r => { const v = r.pick([[255, 'byte'], [32767, 'short'], [2147483647, 'int']]); return { t: 'abc', q: `Jaká je největší hodnota typu ${v[1]}?`, o: r.shuffle(['255', '32767', '2147483647', '65535']), a: null, ans: String(v[0]), e: `${v[1]}.MaxValue = ${v[0]}.` }; });

// ---------- Operátory ----------
gen('operatory', r => { const a = r.int(7, 29), b = r.int(2, 6); return { t: 'wr', q: 'Co vypíše program?', code: `int a = ${a}, b = ${b};\nConsole.WriteLine(a / b);`, a: [String(Math.floor(a / b))], e: `Dělení dvou celých čísel je celočíselné: ${a} / ${b} = ${Math.floor(a / b)}.` }; });
gen('operatory', r => { const a = r.int(10, 50), b = r.int(3, 9); return { t: 'wr', q: 'Co vypíše program?', code: `Console.WriteLine(${a} % ${b});`, a: [String(a % b)], e: `% je zbytek po dělení: ${a} = ${Math.floor(a / b)} · ${b} + ${a % b}.` }; });
gen('operatory', r => { const x = r.int(2, 9); return { t: 'abc', q: 'Co vypíše program?', code: `int x = ${x};\nint y = x++ + 10;\nConsole.WriteLine($"{x} {y}");`, o: r.shuffle([`${x + 1} ${x + 10}`, `${x + 1} ${x + 11}`, `${x} ${x + 10}`, `${x} ${x + 11}`]), ans: `${x + 1} ${x + 10}`, e: `x++ nejdřív vrátí starou hodnotu (${x}), pak x zvýší. y = ${x} + 10, x = ${x + 1}.` }; });
gen('operatory', r => { const a = r.int(2, 6), b = r.int(2, 6), c = r.int(2, 6); return { t: 'wr', q: 'Jaká je hodnota výrazu?', code: `${a} + ${b} * ${c}`, a: [String(a + b * c)], e: `Násobení má přednost před sčítáním: ${a} + ${b * c} = ${a + b * c}.` }; });
abc('operatory', 'Jaký je výsledek 7.0 / 2?', ['3', '3.5', '4', 'chyba'], 1, 'Stačí, aby jeden operand byl desetinný, a dělení je desetinné.');
abc('operatory', 'Co znamená zápis x += 5;?', ['x = 5', 'x = x + 5', 'x == x + 5', 'x = 5 + 5'], 1, 'Složené přiřazení: x += 5 je zkratka za x = x + 5.');
abc('operatory', 'Který operátor znamená „a zároveň“ (logický součin)?', ['||', '&&', '!', '^'], 1, '&& je AND, || je OR, ! je negace.');
tf('operatory', 'Operátor == porovnává hodnoty, operátor = přiřazuje.', true, 'Častá chyba je napsat if (x = 5) místo if (x == 5).');
tf('operatory', 'Ve výrazu false && Metoda() se Metoda() vůbec nezavolá.', true, 'Zkrácené vyhodnocení: když je levá strana && false, výsledek je jasný a pravá strana se nevyhodnotí.');
abc('operatory', 'Jaký je výsledek výrazu !(5 > 3)?', ['true', 'false', '5', 'chyba'], 1, '5 > 3 je true, negace dá false.');
mat('operatory', 'Spoj operátor s jeho významem.', [['%', 'zbytek po dělení'], ['!=', 'není rovno'], ['||', 'nebo'], ['++', 'zvýšení o 1'], ['?:', 'ternární operátor']], 'Základní operátory jazyka C#.');
gen('operatory', r => { const a = r.int(1, 20), b = r.int(1, 20); return { t: 'abc', q: 'Co vypíše program?', code: `int a = ${a}, b = ${b};\nConsole.WriteLine(a > b ? "A" : "B");`, o: ['A', 'B', 'true', 'false'], ans: a > b ? 'A' : 'B', e: `Ternární operátor: podmínka ${a} > ${b} je ${a > b ? 'true → "A"' : 'false → "B"'}.` }; });

// ---------- Vstup a výstup ----------
abc('vstup', 'Jaký typ vrací Console.ReadLine()?', ['int', 'string', 'char', 'object'], 1, 'Vždy vrací text, číslo z něj musíš převést.');
abc('vstup', 'Jaký je rozdíl mezi Console.Write a Console.WriteLine?', ['žádný', 'WriteLine na konci odřádkuje', 'Write odřádkuje', 'WriteLine vypisuje jen čísla'], 1, 'WriteLine přidá na konec nový řádek.');
abc('vstup', 'Co udělá int.TryParse("abc", out int n)?', ['vyhodí výjimku', 'vrátí false a n bude 0', 'vrátí true', 'n bude -1'], 1, 'TryParse nepadá – vrátí false a do n dá 0.');
abc('vstup', 'Co se stane při Convert.ToInt32("abc")?', ['vrátí 0', 'vyhodí FormatException', 'vrátí -1', 'vrátí null'], 1, 'Text, který není číslo, vyvolá FormatException.');
wr('vstup', 'Doplň znak, kterým začíná interpolovaný řetězec: ___"Ahoj {jmeno}"', ['$'], 'Interpolace: $"…{proměnná}…".');
abc('vstup', 'Co vypíše Console.WriteLine($"{3.14159:F2}");?', ['3.14159', '3,14', '3', '3,1'], 1, 'F2 = dvě desetinná místa. V české kultuře je desetinná čárka.');
tf('vstup', 'Console.ReadLine() načte celý řádek až po stisknutí Enter.', true, 'Čte znaky, dokud uživatel nezmáčkne Enter.');
bug('vstup', 'Který řádek nepůjde přeložit?', ['Console.Write("Zadej věk: ");', 'int age = Console.ReadLine();', 'Console.WriteLine($"Je ti {age}.");'], 1, 'ReadLine vrací string – je potřeba int.Parse nebo Convert.ToInt32.');

// ---------- Podmínky ----------
gen('podminky', r => { const x = r.int(-5, 15); const out = x > 10 ? 'velké' : x > 0 ? 'malé' : 'nekladné'; return { t: 'abc', q: 'Co vypíše program?', code: `int x = ${x};\nif (x > 10)\n    Console.WriteLine("velké");\nelse if (x > 0)\n    Console.WriteLine("malé");\nelse\n    Console.WriteLine("nekladné");`, o: ['velké', 'malé', 'nekladné', 'nic'], ans: out, e: `x = ${x}: první platná podmínka určí výstup „${out}“.` }; });
abc('podminky', 'Kolik větví if – else if – else se může najednou provést?', ['všechny, které platí', 'nejvýš jedna', 'vždy dvě', 'žádná'], 1, 'Provede se první větev, jejíž podmínka platí; ostatní se přeskočí.');
abc('podminky', 'K čemu slouží default ve switch?', ['spustí se vždy', 'spustí se, když neodpovídá žádný case', 'ukončí program', 'nastaví výchozí hodnotu proměnné'], 1, 'default je „jinak“ pro switch.');
tf('podminky', 'Ve switch v C# musí každý neprázdný case končit break (nebo return, throw…).', true, 'C# nedovolí „propadnout“ z jednoho neprázdného case do dalšího.');
tf('podminky', 'Podmínka v if musí mít typ bool.', true, 'if (x) s int x v C# nejde – musí být if (x != 0).');
bug('podminky', 'Kde je chyba?', ['int x = 5;', 'if (x = 5)', '{', '    Console.WriteLine("pět");', '}'], 1, 'Jedno = je přiřazení. Pro porovnání patří ==.');
wr('podminky', 'Kterým klíčovým slovem začíná větev, která se provede, když podmínka v if neplatí?', ['else'], 'if (…) { … } else { … }');
abc('podminky', 'Jak zapíšeš „x je mezi 1 a 10 včetně“?', ['1 <= x <= 10', 'x >= 1 && x <= 10', 'x >= 1 || x <= 10', 'x in 1..10'], 1, 'C# nepodporuje zápis 1 <= x <= 10, musíš spojit dvě podmínky přes &&.');
gen('podminky', r => { const v = r.int(1, 4); const names = ['', 'jaro', 'léto', 'podzim', 'zima']; return { t: 'wr', q: 'Co vypíše program?', code: `int s = ${v};\nswitch (s)\n{\n    case 1: Console.WriteLine("jaro"); break;\n    case 2: Console.WriteLine("léto"); break;\n    case 3: Console.WriteLine("podzim"); break;\n    default: Console.WriteLine("zima"); break;\n}`, a: [names[v]], e: `s = ${v} → ${v < 4 ? 'case ' + v : 'default'}.` }; });
abc('podminky', 'Jaký je výsledek výrazu (x > 0) ? "kladné" : "jiné" pro x = 0?', ['"kladné"', '"jiné"', 'chyba', 'null'], 1, '0 > 0 je false, vrací se druhá hodnota.');

// ---------- Cykly ----------
gen('cykly', r => { const a = r.int(0, 3), b = r.int(5, 9), s = r.int(1, 3); const out = []; for (let i = a; i < b; i += s) out.push(i); return { t: 'wr', q: 'Co vypíše program? (čísla odděl mezerou)', code: `for (int i = ${a}; i < ${b}; i += ${s})\n    Console.Write(i + " ");`, a: [out.join(' ')], e: `i začíná na ${a}, roste o ${s} a cyklus běží, dokud i < ${b}.` }; });
gen('cykly', r => { const n = r.int(3, 8); return { t: 'wr', q: 'Kolikrát se vypíše „Ahoj“?', code: `int i = 0;\nwhile (i < ${n})\n{\n    Console.WriteLine("Ahoj");\n    i += 2;\n}`, a: [String(Math.ceil(n / 2))], e: `i nabývá hodnot 0, 2, 4…, dokud je menší než ${n} → ${Math.ceil(n / 2)}×.` }; });
gen('cykly', r => { const n = r.int(2, 6); return { t: 'wr', q: 'Jakou hodnotu má s po skončení cyklu?', code: `int s = 0;\nfor (int i = 1; i <= ${n}; i++)\n    s += i;`, a: [String(n * (n + 1) / 2)], e: `s = 1 + 2 + … + ${n} = ${n * (n + 1) / 2}.` }; });
abc('cykly', 'Který cyklus proběhne vždy aspoň jednou?', ['for', 'while', 'do-while', 'foreach'], 2, 'do-while kontroluje podmínku až na konci.');
abc('cykly', 'Co udělá příkaz continue?', ['ukončí cyklus', 'přeskočí zbytek aktuálního průchodu a pokračuje dalším', 'ukončí program', 'zopakuje stejný průchod'], 1, 'continue jde rovnou na další iteraci, break ukončí celý cyklus.');
abc('cykly', 'Který cyklus je nejvhodnější, když předem znáš počet opakování?', ['for', 'while', 'do-while', 'žádný'], 0, 'for má inicializaci, podmínku i krok na jednom místě.');
tf('cykly', 'break ve vnořeném cyklu ukončí oba cykly najednou.', false, 'break ukončí jen nejvnitřnější cyklus. Na oba je potřeba příznak nebo metoda s return.');
tf('cykly', 'Cyklem foreach můžeš měnit prvky pole přiřazením do proměnné cyklu.', false, 'Proměnná ve foreach je jen pro čtení; ke změně prvků použij for s indexem.');
bug('cykly', 'Proč tento cyklus nikdy neskončí?', ['int i = 0;', 'while (i < 10)', '{', '    Console.WriteLine(i);', '}'], 3, 'V těle chybí i++ – podmínka i < 10 platí pořád (nekonečný cyklus).');
ord('cykly', 'Seřaď části cyklu for tak, jak se provádějí.', ['inicializace (int i = 0)', 'kontrola podmínky (i < n)', 'tělo cyklu', 'krok (i++)', 'znovu kontrola podmínky'], 'Inicializace proběhne jednou, pak se opakuje podmínka → tělo → krok.');
mat('cykly', 'Spoj situaci s nejvhodnějším cyklem.', [['vypiš čísla 1 až 100', 'for'], ['menu, které se ukáže aspoň jednou', 'do-while'], ['projdi všechny prvky seznamu', 'foreach'], ['čti čísla, dokud uživatel nezadá 0', 'while']], 'Volba cyklu podle situace – jako rozhodovací tabulka v učebnici.');
gen('cykly', r => { const n = r.int(2, 4), m = r.int(2, 4); return { t: 'wr', q: 'Kolik hvězdiček program vypíše?', code: `for (int r = 0; r < ${n}; r++)\n    for (int s = 0; s < ${m}; s++)\n        Console.Write("*");`, a: [String(n * m)], e: `Vnitřní cyklus proběhne ${m}× pro každý z ${n} průchodů vnějšího: ${n} · ${m} = ${n * m}.` }; });

// ---------- Pole ----------
gen('pole', r => { const a = r.arr(5, 1, 20); const i = r.int(0, 4); return { t: 'wr', q: 'Co vypíše program?', code: `int[] a = { ${a.join(', ')} };\nConsole.WriteLine(a[${i}]);`, a: [String(a[i])], e: `Indexuje se od 0, takže a[${i}] je ${i + 1}. prvek = ${a[i]}.` }; });
abc('pole', 'Jaký index má poslední prvek pole a?', ['a.Length', 'a.Length - 1', 'a.Length + 1', '-1'], 1, 'Indexy jdou od 0 do Length − 1.');
abc('pole', 'Co se stane při přístupu k a[a.Length]?', ['vrátí se 0', 'vyhodí se IndexOutOfRangeException', 'vrátí se poslední prvek', 'pole se zvětší'], 1, 'Index mimo rozsah vyvolá výjimku IndexOutOfRangeException.');
abc('pole', 'Jakou hodnotu mají prvky po new int[5]?', ['náhodné', '0', 'null', '-1'], 1, 'Číselná pole se vyplní nulami, bool false, string null.');
tf('pole', 'Velikost pole jde po vytvoření změnit metodou Add.', false, 'Pole má pevnou délku. Proměnnou délku má List<T>.');
tf('pole', 'Pole je referenční typ – po int[] b = a; ukazují a i b na stejná data.', true, 'Změna b[0] se projeví i v a[0].');
wr('pole', 'Jak se jmenuje vlastnost pole, která vrací počet prvků?', ['Length'], 'a.Length');
abc('pole', 'Jak vytvoříš dvourozměrné pole 3×4?', ['int[3][4]', 'new int[3, 4]', 'new int[3][4]', 'int[3, 4]()'], 1, 'Obdélníkové pole: int[,] m = new int[3, 4];');
bug('pole', 'Který řádek způsobí chybu za běhu?', ['int[] a = new int[3];', 'a[0] = 5;', 'a[3] = 7;', 'Console.WriteLine(a[0]);'], 2, 'Pole má 3 prvky s indexy 0–2, index 3 neexistuje.');
abc('pole', 'Co udělá Array.Sort(a)?', ['vrátí nové seřazené pole', 'seřadí pole a vzestupně přímo na místě', 'seřadí sestupně', 'zamíchá pole'], 1, 'Array.Sort mění původní pole.');
gen('pole', r => { const a = r.arr(5, 1, 9); return { t: 'wr', q: 'Co vypíše program?', code: `int[] a = { ${a.join(', ')} };\nint s = 0;\nfor (int i = 0; i < a.Length; i += 2)\n    s += a[i];\nConsole.WriteLine(s);`, a: [String(a[0] + a[2] + a[4])], e: `Sčítají se prvky na indexech 0, 2 a 4: ${a[0]} + ${a[2]} + ${a[4]}.` }; });

// ---------- List a Dictionary ----------
abc('kolekce', 'Čím se List<T> liší od pole?', ['List umí měnit velikost', 'List nemá indexy', 'List je rychlejší vždy', 'List umí jen čísla'], 0, 'List roste a zmenšuje se – Add, Remove, Insert.');
abc('kolekce', 'Kterou vlastností zjistíš počet prvků v Listu?', ['Length', 'Count', 'Size', 'Count()'], 1, 'List má Count, pole Length.');
abc('kolekce', 'Co ukládá Dictionary<string, int>?', ['seznam textů', 'dvojice klíč → hodnota', 'dvě pole', 'jen unikátní čísla'], 1, 'Ke každému klíči (string) patří hodnota (int).');
tf('kolekce', 'V Dictionary mohou být dva stejné klíče.', false, 'Klíč musí být jedinečný, Add se stejným klíčem vyhodí výjimku.');
wr('kolekce', 'Kterou metodou zjistíš, jestli Dictionary obsahuje klíč?', ['ContainsKey'], 'dict.ContainsKey("klíč")');
abc('kolekce', 'Proč se při mazání prvků z Listu v cyklu prochází od konce?', ['je to rychlejší', 'aby mazání neposunulo indexy prvků, které ještě projdeš', 'od začátku to nejde', 'kvůli Count'], 1, 'Po RemoveAt(i) se zbylé prvky posunou doleva a jeden bys přeskočil.');
mat('kolekce', 'Spoj metodu Listu s tím, co dělá.', [['Add', 'přidá na konec'], ['Insert', 'vloží na pozici'], ['Remove', 'odebere podle hodnoty'], ['RemoveAt', 'odebere podle indexu'], ['Contains', 'zjistí, zda tam prvek je']], 'Základní operace s List<T>.');
gen('kolekce', r => { const a = r.arr(4, 1, 9); return { t: 'wr', q: 'Co vypíše program?', code: `List<int> l = new List<int> { ${a.join(', ')} };\nl.Add(10);\nl.RemoveAt(0);\nConsole.WriteLine(l.Count + " " + l[0]);`, a: [`4 ${a[1]}`], e: `Po Add je 5 prvků, po RemoveAt(0) 4 a první je původní druhý prvek ${a[1]}.` }; });

// ---------- Řetězce ----------
gen('retezce', r => { const w = r.pick(['programovani', 'pardubice', 'hokejka', 'klavesnice', 'promenna']); const i = r.int(1, 3), n = r.int(2, 4); return { t: 'wr', q: 'Co vypíše program?', code: `string s = "${w}";\nConsole.WriteLine(s.Substring(${i}, ${n}));`, a: [w.substr(i, n)], e: `Substring(${i}, ${n}) vezme ${n} znaky od indexu ${i}.` }; });
gen('retezce', r => { const w = r.pick(['ahoj světe', 'C# je fajn', 'Dynamo Pardubice', 'cyklus while']); return { t: 'wr', q: 'Co vypíše program?', code: `string s = "${w}";\nConsole.WriteLine(s.Length);`, a: [String([...w].length)], e: 'Length počítá všechny znaky včetně mezer.' }; });
abc('retezce', 'Co vrátí "Ahoj".IndexOf(\'x\')?', ['0', '-1', 'null', 'výjimku'], 1, 'Když znak nenajde, IndexOf vrátí −1.');
tf('retezce', 'Metoda ToUpper() změní původní řetězec.', false, 'Řetězce jsou neměnné (immutable). ToUpper vrací nový řetězec, musíš si ho uložit.');
abc('retezce', 'Co vrátí "a,b,,c".Split(\',\').Length?', ['3', '4', '5', '2'], 1, 'Mezi dvěma čárkami vznikne prázdný řetězec: "a", "b", "", "c".');
wr('retezce', 'Kterou metodou odstraníš mezery na začátku a konci řetězce?', ['Trim', 'Trim()'], '"  ahoj ".Trim() → "ahoj"');
mat('retezce', 'Spoj metodu s výsledkem pro s = "Pes".', [['s.ToLower()', '"pes"'], ['s.Length', '3'], ['s[0]', "'P'"], ['s.Contains("e")', 'true'], ['s.Replace("P", "L")', '"Les"']], 'Běžné metody pro práci s řetězci.');
abc('retezce', 'Jak zapíšeš do řetězce uvozovky?', ['"Řekl "ahoj""', '"Řekl \\"ahoj\\""', "'Řekl \"ahoj\"'", 'nejde to'], 1, 'Escape sekvence \\" vloží uvozovky. Podobně \\n je nový řádek.');
bug('retezce', 'Který řádek nepůjde přeložit?', ['string s = "ahoj";', "char c = s[0];", "s[0] = 'A';", 'Console.WriteLine(s);'], 2, 'Řetězec je neměnný – jednotlivé znaky nejdou přepsat.');

// ---------- Struktura a enum ----------
abc('struct', 'Jaký je hlavní rozdíl mezi struct a class?', ['struct je hodnotový typ, class referenční', 'struct nemůže mít metody', 'class nemůže mít konstruktor', 'žádný'], 0, 'Při přiřazení struktury se kopírují data, u třídy jen odkaz.');
abc('struct', 'Co vypíše Console.WriteLine((int)Day.Wednesday); pro enum Day { Monday, Tuesday, Wednesday }?', ['1', '2', '3', 'Wednesday'], 1, 'Hodnoty enumu se číslují od 0.');
tf('struct', 'Enum je vhodný pro pevnou sadu pojmenovaných hodnot, třeba dny v týdnu.', true, 'Kód je čitelnější než čísla 0–6.');
gen('struct', r => { const a = r.int(1, 9), b = r.int(10, 19); return { t: 'wr', q: 'Co vypíše program?', code: `struct Bod { public int X; }\n\nBod a; a.X = ${a};\nBod b = a;\nb.X = ${b};\nConsole.WriteLine(a.X);`, a: [String(a)], e: 'Struktura se při přiřazení zkopíruje, změna b neovlivní a.' }; });

// ---------- Metody ----------
abc('metody', 'Co znamená návratový typ void?', ['metoda vrací 0', 'metoda nic nevrací', 'metoda vrací cokoliv', 'metoda je prázdná'], 1, 'void = metoda nevrací žádnou hodnotu.');
abc('metody', 'Jaký je rozdíl mezi parametrem a argumentem?', ['žádný', 'parametr je v definici metody, argument je hodnota při volání', 'argument je v definici, parametr při volání', 'parametr je vždy číslo'], 1, 'static int Dvakrat(int x) → x je parametr; Dvakrat(5) → 5 je argument.');
wr('metody', 'Kterým klíčovým slovem metoda vrací hodnotu?', ['return'], 'return výsledek;');
tf('metody', 'Dvě metody se mohou jmenovat stejně, když mají různé parametry (přetěžování).', true, 'Např. Secti(int, int) a Secti(double, double).');
abc('metody', 'K čemu slouží parametr s ref?', ['metoda dostane kopii', 'metoda může změnit původní proměnnou volajícího', 'parametr je nepovinný', 'parametr je jen pro čtení'], 1, 'S ref se předává odkaz na proměnnou.');
abc('metody', 'Čím se liší out od ref?', ['out proměnná nemusí být před voláním nastavená, ale metoda ji nastavit musí', 'nijak', 'out je jen pro čísla', 'out nejde použít v metodě'], 0, 'Typicky int.TryParse(text, out int n).');
gen('metody', r => { const x = r.int(2, 9); return { t: 'wr', q: 'Co vypíše program?', code: `static int F(int a)\n{\n    a = a * 2;\n    return a + 1;\n}\n\nint x = ${x};\nint y = F(x);\nConsole.WriteLine($"{x} {y}");`, a: [`${x} ${2 * x + 1}`], e: 'Bez ref dostane metoda kopii – x zůstane stejné.' }; });
bug('metody', 'Kde je chyba?', ['static int Max(int a, int b)', '{', '    if (a > b)', '        return a;', '}'], 4, 'Když a ≤ b, metoda nic nevrátí – chybí return b; (překladač ohlásí, že ne všechny cesty vrací hodnotu).');
abc('metody', 'Co je výchozí hodnota parametru v metodě static void Pozdrav(string jmeno = "kamaráde")?', ['povinný argument', 'hodnota použitá, když argument nezadáš', 'konstanta', 'chyba'], 1, 'Pozdrav() použije "kamaráde".');

// ---------- Předdefinované metody ----------
abc('preddef', 'Co vrátí Math.Round(2.5)?', ['2', '3', '2.5', 'chyba'], 0, 'Výchozí zaokrouhlení je „bankéřské“ – k nejbližšímu sudému číslu. Math.Round(3.5) dá 4.');
abc('preddef', 'Jaký rozsah čísel vrací rnd.Next(1, 7)?', ['1–7', '1–6', '0–6', '0–7'], 1, 'Horní mez se nezahrnuje.');
mat('preddef', 'Spoj metodu Math s výsledkem.', [['Math.Sqrt(16)', '4'], ['Math.Pow(2, 3)', '8'], ['Math.Abs(-5)', '5'], ['Math.Max(3, 9)', '9'], ['Math.Ceiling(2.1)', '3']], 'Základní matematické metody.');
tf('preddef', 'Math.Floor(-2.5) vrátí -2.', false, 'Floor zaokrouhluje dolů, tedy na −3.');
wr('preddef', 'Jak se jmenuje třída pro náhodná čísla?', ['Random'], 'Random rnd = new Random();');

// ---------- Rekurze ----------
abc('rekurze', 'Co musí mít každá rekurzivní metoda?', ['cyklus', 'ukončovací (základní) podmínku', 'parametr typu string', 'návratový typ void'], 1, 'Bez ukončovací podmínky se metoda volá donekonečna → StackOverflowException.');
gen('rekurze', r => { const n = r.int(3, 6); let f = 1; for (let i = 2; i <= n; i++) f *= i; return { t: 'wr', q: 'Co vrátí F(' + n + ')?', code: 'static int F(int n)\n{\n    if (n <= 1)\n        return 1;\n    return n * F(n - 1);\n}', a: [String(f)], e: `Je to faktoriál: ${n}! = ${f}.` }; });
tf('rekurze', 'Každá rekurze se dá přepsat na cyklus.', true, 'Platí obecně; někdy je ale rekurzivní zápis mnohem čitelnější (stromy, Hanojské věže).');
abc('rekurze', 'Která výjimka nastane při nekonečné rekurzi?', ['StackOverflowException', 'NullReferenceException', 'IndexOutOfRangeException', 'žádná'], 0, 'Každé volání zabere místo na zásobníku, až dojde.');

// ---------- Výjimky ----------
abc('vyjimky', 'Který blok se provede vždy, ať výjimka nastane, nebo ne?', ['try', 'catch', 'finally', 'throw'], 2, 'finally se spustí vždy – třeba pro uzavření souboru.');
mat('vyjimky', 'Spoj výjimku s příčinou.', [['FormatException', 'text nejde převést na číslo'], ['DivideByZeroException', 'celočíselné dělení nulou'], ['IndexOutOfRangeException', 'index mimo pole'], ['NullReferenceException', 'práce s proměnnou, která je null'], ['FileNotFoundException', 'soubor neexistuje']], 'Nejčastější výjimky.');
wr('vyjimky', 'Kterým klíčovým slovem vyvoláš výjimku sám?', ['throw'], 'throw new ArgumentException("…");');
tf('vyjimky', 'Dělení 5.0 / 0 vyhodí DivideByZeroException.', false, 'U double vyjde nekonečno (∞). Výjimku vyhodí jen celočíselné dělení nulou.');
abc('vyjimky', 'Proč se catch (Exception) píše až jako poslední?', ['je to pravidlo stylu', 'zachytí všechny výjimky, takže by konkrétnější catch pod ním nikdy neproběhly', 'jinak program spadne', 'je nejrychlejší'], 1, 'Pořadí catch bloků je od nejkonkrétnějších po nejobecnější.');

// ---------- Soubory ----------
abc('soubory', 'Co udělá File.WriteAllText("a.txt", text), když soubor už existuje?', ['přidá text na konec', 'přepíše obsah', 'vyhodí výjimku', 'nic'], 1, 'Na přidání na konec je File.AppendAllText.');
abc('soubory', 'Proč se StreamWriter píše do bloku using?', ['je to rychlejší', 'automaticky soubor zavře a uloží i při chybě', 'jinak nejde psát', 'kvůli kódování'], 1, 'using zavolá Dispose → soubor se zavře.');
wr('soubory', 'Kterou metodou třídy File zjistíš, jestli soubor existuje?', ['Exists', 'File.Exists'], 'if (File.Exists(cesta)) …');
tf('soubory', 'reader.ReadLine() vrátí null, když už v souboru nejsou další řádky.', true, 'Proto se čte while ((line = reader.ReadLine()) != null).');

// ---------- Třídy a objekty ----------
abc('tridy', 'Jaký je vztah třídy a objektu?', ['jsou to synonyma', 'třída je šablona, objekt je konkrétní instance', 'objekt je šablona třídy', 'třída je proměnná'], 1, 'Třída Auto, objekt mojeAuto = new Auto().');
abc('tridy', 'Co je konstruktor?', ['metoda, která objekt smaže', 'speciální metoda volaná při vytvoření objektu', 'statická proměnná', 'typ výjimky'], 1, 'Jmenuje se stejně jako třída a nemá návratový typ.');
mat('tridy', 'Spoj modifikátor přístupu s tím, kdo k členu smí.', [['public', 'kdokoliv'], ['private', 'jen vlastní třída'], ['protected', 'třída a její potomci']], 'Zapouzdření – data skrýváme a zpřístupňujeme jen přes metody a vlastnosti.');
tf('tridy', 'Statický člen třídy patří třídě, ne konkrétnímu objektu.', true, 'Např. počítadlo vytvořených objektů.');
abc('tridy', 'Co je zapouzdření?', ['rozdělení kódu do souborů', 'skrytí vnitřních dat a přístup jen přes kontrolované rozhraní', 'dědění vlastností', 'komprese dat'], 1, 'private pole + public vlastnost s kontrolou v set.');
wr('tridy', 'Kterým klíčovým slovem vytvoříš nový objekt?', ['new'], 'Hrac h = new Hrac();');
bug('tridy', 'Který řádek nepůjde přeložit?', ['class Ucet', '{', '    private double zustatek;', '}', 'Ucet u = new Ucet();', 'u.zustatek = 1000;'], 5, 'zustatek je private – zvenku k němu nejde přistupovat.');
abc('tridy', 'Na co ukazuje klíčové slovo this?', ['na třídu', 'na aktuální objekt', 'na předka', 'na hlavní program'], 1, 'this.jmeno = jmeno; odliší pole objektu od parametru.');

// ---------- Dědičnost a polymorfismus ----------
abc('dedicnost', 'Jak zapíšeš, že Pes dědí ze Zvire?', ['class Pes extends Zvire', 'class Pes : Zvire', 'class Pes inherits Zvire', 'class Zvire : Pes'], 1, 'V C# se dědičnost píše dvojtečkou.');
abc('dedicnost', 'Která dvojice klíčových slov umožní potomkovi přepsat metodu?', ['virtual / override', 'static / new', 'public / private', 'abstract / sealed'], 0, 'Předek: virtual, potomek: override.');
tf('dedicnost', 'Třída v C# může přímo dědit ze dvou tříd najednou.', false, 'C# povoluje jen jednoho předka; více rozhraní ale ano.');
wr('dedicnost', 'Kterým klíčovým slovem zavoláš konstruktor nebo metodu předka?', ['base'], 'public Pes(string j) : base(j) { }');
abc('dedicnost', 'Co je polymorfismus?', ['víc konstruktorů', 'stejné volání metody se chová podle skutečného typu objektu', 'kopírování objektů', 'dědění ze dvou tříd'], 1, 'Zvire z = new Pes(); z.Zvuk() → zavolá verzi Psa.');

// ---------- Abstraktní třídy a rozhraní ----------
abc('rozhrani', 'Jde vytvořit instanci abstraktní třídy přes new?', ['ano', 'ne', 'jen v konstruktoru', 'jen když nemá metody'], 1, 'Abstraktní třída slouží jen jako předek.');
abc('rozhrani', 'Jak se podle konvence pojmenovávají rozhraní v C#?', ['končí na Interface', 'začínají písmenem I', 'začínají _', 'nijak'], 1, 'IComparable, IDisposable, ITvar…');
tf('rozhrani', 'Třída může implementovat více rozhraní.', true, 'class A : IPrvni, IDruhe');
mat('rozhrani', 'Spoj pojem s popisem.', [['abstract metoda', 'nemá tělo, potomek ji musí implementovat'], ['interface', 'smlouva – jen co musí třída umět'], ['virtual metoda', 'má tělo, potomek ji může přepsat']], 'Rozdíly mezi abstraktní třídou, rozhraním a virtuální metodou.');

// ---------- Generika ----------
abc('generika', 'Co znamená T v List<T>?', ['typ prvků, který dosadíš při použití', 'počet prvků', 'text', 'tabulku'], 0, 'List<int>, List<string> – stejný kód pro různé typy.');
tf('generika', 'Do List<int> jde přidat string.', false, 'Generika hlídají typ už při překladu.');
abc('generika', 'K čemu slouží where T : IComparable<T>?', ['omezí T jen na typy, které jdou porovnávat', 'zakáže typ T', 'udělá T statickým', 'nic'], 0, 'Omezení (constraint) generického typu.');

// ---------- Řazení ----------
mat('razeni', 'Spoj algoritmus s principem.', [['Bubble sort', 'prohazuje sousední prvky'], ['Selection sort', 'vybírá minimum ze zbytku'], ['Insertion sort', 'vkládá prvek do seřazené části'], ['Binární vyhledávání', 'půlí seřazený interval']], 'Základní algoritmy z kapitoly o řazení.');
abc('razeni', 'Jaká je časová složitost bubble sortu v nejhorším případě?', ['O(n)', 'O(n log n)', 'O(n²)', 'O(1)'], 2, 'Dva vnořené cykly přes n prvků.');
abc('razeni', 'Co musí platit, aby šlo použít binární vyhledávání?', ['pole musí být seřazené', 'pole musí mít sudou délku', 'prvky musí být kladné', 'nic'], 0, 'Půlení dává smysl jen v seřazeném poli.');
gen('razeni', r => { const n = r.pick([16, 32, 64, 128, 1024]); return { t: 'wr', q: `Kolik porovnání nejvýš potřebuje binární vyhledávání v seřazeném poli o ${n} prvcích?`, a: [String(Math.log2(n) + 1)], e: `Interval se půlí: log₂(${n}) = ${Math.log2(n)} půlení + poslední porovnání = ${Math.log2(n) + 1}.` }; });
ord('razeni', 'Seřaď stavy pole [5, 1, 4, 2] po jednotlivých průchodech bubble sortu.', ['5 1 4 2', '1 4 2 5', '1 2 4 5'], 'V každém průchodu „probublá“ největší prvek na konec.');

// ---------- Delegáti a LINQ ----------
abc('delegati', 'Co je delegát?', ['typ, který odkazuje na metodu', 'druh cyklu', 'abstraktní třída', 'typ výjimky'], 0, 'Do proměnné typu delegát jde uložit metodu a pak ji zavolat.');
mat('delegati', 'Spoj vestavěný delegát s popisem.', [['Action<T>', 'přijme T, nic nevrací'], ['Func<T, TResult>', 'přijme T, vrátí TResult'], ['Predicate<T>', 'přijme T, vrátí bool']], 'Vestavěné generické delegáty.');
tf('delegati', 'Na událost (event) se přihlašuje operátorem +=.', true, 'tlacitko.Click += Handler;');
gen('linq', r => { const a = r.arr(6, 1, 12); if (!a.some(x => x % 2 === 0)) a[r.int(0, 5)] = 2 * r.int(1, 6); return { t: 'wr', q: 'Co vypíše program? (čísla odděl čárkou a mezerou)', code: `int[] a = { ${a.join(', ')} };\nConsole.WriteLine(string.Join(", ", a.Where(x => x % 2 == 0)));`, a: [a.filter(x => x % 2 === 0).join(', ')], e: 'Where nechá jen prvky, pro které lambda vrátí true – sudá čísla.' }; });
gen('linq', r => { const a = r.arr(5, 1, 9); return { t: 'wr', q: 'Co vypíše program?', code: `int[] a = { ${a.join(', ')} };\nConsole.WriteLine(a.Select(x => x * 2).Sum());`, a: [String(sum(a) * 2)], e: `Select zdvojnásobí každý prvek, Sum je sečte: 2 · ${sum(a)}.` }; });
mat('linq', 'Spoj metodu LINQ s tím, co dělá.', [['Where', 'filtruje'], ['Select', 'převádí každý prvek'], ['OrderBy', 'řadí'], ['Count', 'počítá'], ['First', 'vrátí první prvek']], 'Nejpoužívanější metody LINQ.');
abc('linq', 'Co znamená x => x * x?', ['porovnání', 'lambda výraz: vezmi x, vrať x · x', 'přiřazení', 'ukazatel'], 1, 'Lambda je krátký zápis anonymní funkce.');

// ---------- WinForms ----------
abc('komponenty', 'Kterou vlastností přečteš text z TextBoxu?', ['Value', 'Text', 'Content', 'Caption'], 1, 'textBoxName.Text vrací string.');
mat('komponenty', 'Spoj komponentu s použitím.', [['Label', 'zobrazení textu'], ['TextBox', 'zadání textu'], ['Button', 'tlačítko'], ['CheckBox', 'zaškrtnutí ano/ne'], ['ListBox', 'seznam položek']], 'Základní komponenty WinForms.');
abc('komponenty', 'Jakou hodnotu vrací NumericUpDown.Value?', ['int', 'decimal', 'string', 'double'], 1, 'Value je decimal, proto se často přetypovává (int).');
abc('udalosti', 'Jak vypadá hlavička handleru kliknutí na tlačítko?', ['void Click()', 'private void buttonOK_Click(object sender, EventArgs e)', 'public int Click(Button b)', 'static void OnClick()'], 1, 'Handler dostane odesílatele (sender) a data události (e).');
tf('udalosti', 'V parametru sender je komponenta, která událost vyvolala.', true, '((Button)sender).Text – jeden handler pro víc tlačítek.');
wr('udalosti', 'Jak se jmenuje událost TextBoxu, která nastane při každé změně textu?', ['TextChanged'], 'textBox_TextChanged');
abc('dialogy', 'Co vrací MessageBox.Show s tlačítky YesNo?', ['bool', 'DialogResult', 'int', 'string'], 1, 'Porovnáš: if (vysledek == DialogResult.Yes)');
abc('grafika', 'Ve které události se ve WinForms kreslí přes e.Graphics?', ['Load', 'Paint', 'Click', 'Resize'], 1, 'Paint se volá při každém překreslení. Překreslení vynutíš Invalidate().');
abc('grafika', 'Kde je ve formuláři bod (0, 0)?', ['vlevo dole', 'uprostřed', 'vlevo nahoře', 'vpravo nahoře'], 2, 'Osa y roste směrem dolů.');
abc('timer', 'Jakou jednotku má vlastnost Timer.Interval?', ['sekundy', 'milisekundy', 'minuty', 'snímky'], 1, 'Interval = 1000 → událost Tick každou sekundu.');
wr('timer', 'Jak se jmenuje událost Timeru, která nastane po uplynutí intervalu?', ['Tick'], 'timer1_Tick');
