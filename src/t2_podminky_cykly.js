add({ id: 'p-prestupny', c: ['podminky'], d: 2, t: 'Přestupný rok',
  p: { dny: R(0, 1) },
  z: p => `Načti rok a vypiš, zda je přestupný. Rok je přestupný, když je dělitelný 4 a zároveň není dělitelný 100 – kromě let dělitelných 400.${p.dny ? ' Pak načti i číslo měsíce (1–12) a vypiš, kolik má v tom roce dní.' : ''}`,
  ex: () => '2024 → přestupný, 1900 → nepřestupný, 2000 → přestupný',
  a: p => ['Načti rok', 'Pokud (rok mod 4 = 0 a rok mod 100 ≠ 0) nebo rok mod 400 = 0, je přestupný', 'Vypiš výsledek', ...(p.dny ? ['Načti měsíc', 'Pokud je měsíc 2, dní = 29 nebo 28', 'Jinak pokud je 4, 6, 9 nebo 11, dní = 30', 'Jinak dní = 31', 'Vypiš počet dní'] : [])],
  k: p => '@int year "Zadej rok"\nbool leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;\nif (leap)\n    @out $"{year} je přestupný."\nelse\n    @out $"{year} není přestupný."' + (p.dny ? '\n\n@int month "Zadej měsíc (1-12)"\nint days;\nif (month == 2)\n    days = leap ? 29 : 28;\nelse if (month == 4 || month == 6 || month == 9 || month == 11)\n    days = 30;\nelse\n    days = 31;\n@out $"Měsíc {month} má {days} dní."' : ''),
});

add({ id: 'p-trojuhelnik', c: ['podminky'], d: 2, t: 'Dá se sestrojit trojúhelník?',
  p: { typ: R(0, 1) },
  z: p => `Načti délky tří stran. Vypiš, zda z nich lze sestrojit trojúhelník (trojúhelníková nerovnost: součet každých dvou stran je větší než třetí).${p.typ ? ' Pokud ano, vypiš i jestli je rovnostranný, rovnoramenný, nebo obecný, a jestli je pravoúhlý.' : ''}`,
  ex: () => '3, 4, 5 → lze sestrojit' ,
  a: p => ['Načti a, b, c', 'Pokud a + b > c a a + c > b a b + c > a, lze sestrojit', ...(p.typ ? ['Pokud a = b = c → rovnostranný', 'Jinak pokud se aspoň dvě rovnají → rovnoramenný', 'Jinak obecný', 'Seřaď strany tak, aby c byla nejdelší, a ověř a² + b² = c²'] : []), 'Vypiš výsledek'],
  k: p => '@double a "Zadej stranu a"\n@double b "Zadej stranu b"\n@double c "Zadej stranu c"\n\nif (a + b > c && a + c > b && b + c > a)\n{\n    @out "Trojúhelník lze sestrojit."' + (p.typ ? '\n    if (a == b && b == c)\n        @out "Je rovnostranný."\n    else if (a == b || b == c || a == c)\n        @out "Je rovnoramenný."\n    else\n        @out "Je obecný."\n\n    // nejdelší strana do c\n    if (a > c) { double t = a; a = c; c = t; }\n    if (b > c) { double t = b; b = c; c = t; }\n    if (Math.Abs(a * a + b * b - c * c) < 0.0001)\n        @out "Je pravoúhlý."' : '') + '\n}\nelse\n{\n    @out "Trojúhelník sestrojit nelze."\n}',
});

add({ id: 'p-den', c: ['podminky'], d: 1, t: p => p.s.t,
  p: { s: [
    { t: 'Den v týdnu (switch)', z: 'Načti číslo 1–7 a pomocí <code>switch</code> vypiš název dne. U soboty a neděle vypiš navíc „víkend“. Pro jiné číslo vypiš chybu.', k: '@int day "Zadej číslo dne (1-7)"\nstring name;\nswitch (day)\n{\n    case 1: name = "pondělí"; break;\n    case 2: name = "úterý"; break;\n    case 3: name = "středa"; break;\n    case 4: name = "čtvrtek"; break;\n    case 5: name = "pátek"; break;\n    case 6: name = "sobota (víkend)"; break;\n    case 7: name = "neděle (víkend)"; break;\n    default: name = "neplatné číslo"; break;\n}\n@out name', a: ['Načti číslo dne', 'Podle čísla (switch) přiřaď název', 'Pro jiné číslo nastav chybu', 'Vypiš'] },
    { t: 'Roční období podle měsíce', z: 'Načti číslo měsíce 1–12 a vypiš roční období (zima 12, 1, 2; jaro 3–5; léto 6–8; podzim 9–11). Použij <code>switch</code> s více <code>case</code> pod sebou.', k: '@int month "Zadej měsíc (1-12)"\nswitch (month)\n{\n    case 12:\n    case 1:\n    case 2:\n        @out "Zima"\n        break;\n    case 3:\n    case 4:\n    case 5:\n        @out "Jaro"\n        break;\n    case 6:\n    case 7:\n    case 8:\n        @out "Léto"\n        break;\n    case 9:\n    case 10:\n    case 11:\n        @out "Podzim"\n        break;\n    default:\n        @out "Neplatný měsíc"\n        break;\n}', a: ['Načti měsíc', 'Podle měsíce vyber období', 'Vypiš období nebo chybu'] },
    { t: 'Semafor', z: 'Uživatel napíše barvu semaforu („červená“, „oranžová“, „zelená“). Vypiš, co má řidič udělat. Velikost písmen nerozhoduje (použij <code>ToLower()</code>).', k: '@string color "Zadej barvu"\nswitch (color.ToLower())\n{\n    case "červená":\n        @out "Stůj!"\n        break;\n    case "oranžová":\n        @out "Připrav se."\n        break;\n    case "zelená":\n        @out "Jeď."\n        break;\n    default:\n        @out "Takovou barvu semafor nemá."\n        break;\n}', a: ['Načti barvu a převeď na malá písmena', 'Podle barvy vypiš pokyn', 'Jinak vypiš chybu'] },
  ] },
  z: p => p.s.z, a: p => p.s.a, k: p => p.s.k,
});

add({ id: 'p-vstupne', c: ['podminky'], d: 1, t: 'Vstupné podle věku',
  p: { s: [['kino', 90, 160, 110], ['aquapark', 120, 250, 150], ['hokejový zápas', 80, 220, 120], ['ZOO', 100, 200, 140]] },
  z: p => `Vstupné do: ${p.s[0]}. Děti do 15 let platí ${p.s[1]} Kč, dospělí ${p.s[2]} Kč a senioři od 65 let ${p.s[3]} Kč. Děti do 3 let mají vstup zdarma. Načti věk a vypiš cenu.`,
  a: p => ['Načti věk', 'Pokud věk < 3, cena = 0', `Jinak pokud věk < 15, cena = ${p.s[1]}`, `Jinak pokud věk < 65, cena = ${p.s[2]}`, `Jinak cena = ${p.s[3]}`, 'Vypiš cenu'],
  k: p => `@int age "Zadej věk"\nint price;\nif (age < 3)\n    price = 0;\nelse if (age < 15)\n    price = ${p.s[1]};\nelse if (age < 65)\n    price = ${p.s[2]};\nelse\n    price = ${p.s[3]};\n@out $"Vstupné: {price} Kč"`,
});

add({ id: 'p-doprava', c: ['podminky'], d: 2, t: 'E-shop: sleva a doprava',
  p: { free: [500, 1000, 1500, 2000], post: [79, 89, 99, 129] },
  z: p => `Načti cenu nákupu. Nad 5000 Kč je sleva 15 %, nad 2500 Kč 10 %, jinak bez slevy. Doprava stojí ${p.post} Kč, ale od ${p.free} Kč (po slevě) je zdarma. Vypiš slevu, dopravu a celkovou cenu.`,
  a: p => ['Načti cenu', 'Podle ceny urči procento slevy', 'poSleve = cena · (1 − sleva)', `Pokud poSleve ≥ ${p.free}, doprava = 0, jinak ${p.post}`, 'Vypiš slevu, dopravu a celkem'],
  k: p => `@double price "Zadej cenu nákupu"\ndouble discount;\nif (price > 5000)\n    discount = 0.15;\nelse if (price > 2500)\n    discount = 0.10;\nelse\n    discount = 0;\n\ndouble afterDiscount = price * (1 - discount);\nint shipping = afterDiscount >= ${p.free} ? 0 : ${p.post};\n\n@out $"Sleva: {discount * 100} %"\n@out $"Doprava: {shipping} Kč"\n@out $"Celkem: {afterDiscount + shipping:F2} Kč"`,
});

add({ id: 'p-interval', c: ['podminky'], d: 1, t: 'Číslo v intervalu',
  p: { a: R(-10, 10), b: R(20, 60) },
  z: p => `Načti celé číslo a vypiš, zda leží v intervalu ⟨${p.a}; ${p.b}⟩. Pokud ne, vypiš, jestli je pod intervalem, nebo nad ním. Použij logické operátory <code>&amp;&amp;</code> a <code>||</code>.`,
  a: p => ['Načti x', `Pokud x ≥ ${p.a} a x ≤ ${p.b}, vypiš „v intervalu“`, `Jinak pokud x < ${p.a}, vypiš „pod“`, 'Jinak vypiš „nad“'],
  k: p => `@int x "Zadej číslo"\nif (x >= ${p.a} && x <= ${p.b})\n    @out "Číslo je v intervalu."\nelse if (x < ${p.a})\n    @out "Číslo je pod intervalem."\nelse\n    @out "Číslo je nad intervalem."`,
});

add({ id: 'p-kalk', c: ['podminky'], d: 2, t: 'Kalkulačka s operátorem',
  p: { s: R(0, 1) },
  z: p => `Načti dvě čísla a znak operace (+, −, *, /${p.s ? ', ^ pro mocninu, % pro zbytek' : ''}). Podle znaku spočítej a vypiš výsledek pomocí <code>switch</code>. Ošetři dělení nulou a neznámý operátor.`,
  a: () => ['Načti a, operátor, b', 'Podle operátoru (switch) spočítej výsledek', 'Pokud je operátor / a b = 0, vypiš chybu', 'Pro neznámý operátor vypiš chybu', 'Jinak vypiš výsledek'],
  k: p => `@double a "Zadej první číslo"\n@string op "Zadej operaci"\n@double b "Zadej druhé číslo"\n\nswitch (op)\n{\n    case "+":\n        @out $"{a} + {b} = {a + b}"\n        break;\n    case "-":\n        @out $"{a} - {b} = {a - b}"\n        break;\n    case "*":\n        @out $"{a} * {b} = {a * b}"\n        break;\n    case "/":\n        if (b == 0)\n            @out "Nulou dělit nelze!"\n        else\n            @out $"{a} / {b} = {a / b:F2}"\n        break;\n` + (p.s ? `    case "^":\n        @out $"{a} ^ {b} = {Math.Pow(a, b)}"\n        break;\n    case "%":\n        @out $"{a} % {b} = {a % b}"\n        break;\n` : '') + `    default:\n        @out "Neznámá operace."\n        break;\n}`,
});

add({ id: 'p-kvadraticka', c: ['podminky', 'preddef'], d: 3, t: 'Kvadratická rovnice',
  p: { s: R(0, 1) },
  z: p => `Načti koeficienty a, b, c rovnice ax² + bx + c = 0. Spočítej diskriminant a vypiš kořeny (2 kořeny, 1 dvojnásobný, nebo žádný reálný). ${p.s ? 'Ošetři i případ a = 0 (lineární rovnice bx + c = 0).' : 'Předpokládej, že a ≠ 0.'}`,
  ex: () => '1, −3, 2 → x1 = 2, x2 = 1',
  a: p => ['Načti a, b, c', ...(p.s ? ['Pokud a = 0, řeš x = −c / b (pozor na b = 0) a skonči'] : []), 'D = b² − 4ac', 'Pokud D > 0: x1,2 = (−b ± √D) / 2a', 'Jinak pokud D = 0: x = −b / 2a', 'Jinak vypiš „nemá reálné kořeny“'],
  k: p => '@double a "Zadej a"\n@double b "Zadej b"\n@double c "Zadej c"\n\n' + (p.s ? 'if (a == 0)\n{\n    if (b == 0)\n        @out "Není to rovnice s neznámou."\n    else\n        @out $"Lineární rovnice: x = {-c / b:F2}"\n}\nelse\n{\n' : '{\n') + '    double d = b * b - 4 * a * c;\n    if (d > 0)\n    {\n        double x1 = (-b + Math.Sqrt(d)) / (2 * a);\n        double x2 = (-b - Math.Sqrt(d)) / (2 * a);\n        @out $"x1 = {x1:F2}, x2 = {x2:F2}"\n    }\n    else if (d == 0)\n    {\n        @out $"Dvojnásobný kořen x = {-b / (2 * a):F2}"\n    }\n    else\n    {\n        @out "Rovnice nemá reálné kořeny."\n    }\n}',
});

add({ id: 'p-serad3', c: ['podminky'], d: 3, t: 'Seřazení tří čísel',
  p: { desc: R(0, 1) },
  z: p => `Načti tři celá čísla a vypiš je seřazená ${p.desc ? 'sestupně' : 'vzestupně'}. Nepoužívej pole ani cykly – jen podmínky a prohazování proměnných.`,
  ex: p => p.desc ? '5, 9, 1 → 9, 5, 1' : '5, 9, 1 → 1, 5, 9',
  a: p => { const o = p.desc ? '<' : '>'; return ['Načti a, b, c', `Pokud a ${o} b, prohoď a a b`, `Pokud b ${o} c, prohoď b a c`, `Pokud a ${o} b, prohoď a a b`, 'Vypiš a, b, c']; },
  k: p => { const o = p.desc ? '<' : '>'; return `@int a "Zadej a"\n@int b "Zadej b"\n@int c "Zadej c"\nint temp;\nif (a ${o} b) { temp = a; a = b; b = temp; }\nif (b ${o} c) { temp = b; b = c; c = temp; }\nif (a ${o} b) { temp = a; a = b; b = temp; }\n@out $"{a}, {b}, {c}"`; },
});

add({ id: 'p-bmi', c: ['podminky'], d: 1, t: p => p.s.t,
  p: { s: [
    { t: 'Index tělesné hmotnosti', z: 'Načti výšku v cm a hmotnost v kg, spočítej BMI = hmotnost / (výška v m)² a vypiš kategorii: pod 18,5 podváha, do 25 norma, do 30 nadváha, jinak obezita.', k: '@double heightCm "Zadej výšku v cm"\n@double weight "Zadej hmotnost v kg"\ndouble h = heightCm / 100;\ndouble bmi = weight / (h * h);\nstring category;\nif (bmi < 18.5) category = "podváha";\nelse if (bmi < 25) category = "norma";\nelse if (bmi < 30) category = "nadváha";\nelse category = "obezita";\n@out $"BMI: {bmi:F1} ({category})"', a: ['Načti výšku a hmotnost', 'Převeď výšku na metry', 'BMI = hmotnost / výška²', 'Podle hodnoty urči kategorii', 'Vypiš'] },
    { t: 'Pozdrav podle hodiny', z: 'Načti jméno a hodinu (0–23). Vypiš „Dobré ráno“ (5–9), „Dobrý den“ (10–17), „Dobrý večer“ (18–21), jinak „Dobrou noc“ a za čárku jméno. Pro hodinu mimo 0–23 vypiš chybu.', k: '@string name "Zadej jméno"\n@int hour "Zadej hodinu (0-23)"\nif (hour < 0 || hour > 23)\n    @out "Neplatná hodina."\nelse if (hour >= 5 && hour <= 9)\n    @out $"Dobré ráno, {name}!"\nelse if (hour <= 17 && hour >= 10)\n    @out $"Dobrý den, {name}!"\nelse if (hour >= 18 && hour <= 21)\n    @out $"Dobrý večer, {name}!"\nelse\n    @out $"Dobrou noc, {name}!"', a: ['Načti jméno a hodinu', 'Ověř platnost hodiny', 'Podle intervalu vyber pozdrav', 'Vypiš pozdrav se jménem'] },
    { t: 'Výsledek zápasu Dynama', z: 'Načti počet gólů Dynama Pardubice a jeho soupeře. Vypiš, jestli Dynamo vyhrálo, prohrálo, nebo se jde do prodloužení, a kolik bodů za výhru v základní hrací době získá (3).', k: '@int dynamo "Góly Dynama"\n@int rival "Góly soupeře"\nif (dynamo > rival)\n    @out $"Dynamo vyhrálo {dynamo}:{rival} a bere 3 body."\nelse if (rival > dynamo)\n    @out $"Dynamo prohrálo {dynamo}:{rival}."\nelse\n    @out $"Remíza {dynamo}:{rival} – jde se do prodloužení."', a: ['Načti góly Dynama a soupeře', 'Porovnej je', 'Vypiš výsledek nebo prodloužení'] },
  ] },
  z: p => p.s.z, a: p => p.s.a, k: p => p.s.k,
});

// ===================== CYKLY =====================
add({ id: 'c-rada', c: ['cykly'], d: 1, t: 'Vypiš řadu čísel',
  p: { a: R(0, 10), b: R(20, 60), k: R(1, 5), dir: R(0, 1) },
  z: p => p.dir ? `Pomocí <code>for</code> vypiš čísla od ${p.b} dolů do ${p.a} s krokem ${p.k}, oddělená mezerou.` : `Pomocí <code>for</code> vypiš čísla od ${p.a} do ${p.b} s krokem ${p.k}, oddělená mezerou.`,
  ex: p => { const r = []; if (p.dir) for (let i = p.b; i >= p.a; i -= p.k) r.push(i); else for (let i = p.a; i <= p.b; i += p.k) r.push(i); return r.join(' '); },
  a: p => p.dir ? [`i = ${p.b}`, `Dokud i ≥ ${p.a}: vypiš i, i = i − ${p.k}`] : [`i = ${p.a}`, `Dokud i ≤ ${p.b}: vypiš i, i = i + ${p.k}`],
  k: p => p.dir ? `for (int i = ${p.b}; i >= ${p.a}; i -= ${p.k})\n{\n    @outw i + " "\n}` : `for (int i = ${p.a}; i <= ${p.b}; i += ${p.k})\n{\n    @outw i + " "\n}`,
});

add({ id: 'c-soucet', c: ['cykly'], d: 1, t: p => p.s.t,
  p: { s: [
    { t: 'Součet čísel 1 až N', z: 'Načti N a pomocí cyklu spočítej součet 1 + 2 + … + N.', k: '@int n "Zadej N"\nint total = 0;\nfor (int i = 1; i <= n; i++)\n{\n    total += i;\n}\n@out $"Součet 1 až {n} je {total}"', a: ['Načti N', 'soucet = 0', 'Pro i od 1 do N: soucet = soucet + i', 'Vypiš soucet'] },
    { t: 'Součet druhých mocnin', z: 'Načti N a spočítej 1² + 2² + … + N².', k: '@int n "Zadej N"\nint total = 0;\nfor (int i = 1; i <= n; i++)\n{\n    total += i * i;\n}\n@out $"Součet mocnin je {total}"', a: ['Načti N', 'soucet = 0', 'Pro i od 1 do N: soucet += i · i', 'Vypiš soucet'] },
    { t: 'Faktoriál', z: 'Načti N a spočítej N! = 1 · 2 · … · N. Použij typ <code>long</code>, protože faktoriál rychle roste. Pro záporné N vypiš chybu.', k: '@int n "Zadej N"\nif (n < 0)\n{\n    @out "Faktoriál záporného čísla neexistuje."\n}\nelse\n{\n    long result = 1;\n    for (int i = 2; i <= n; i++)\n    {\n        result *= i;\n    }\n    @out $"{n}! = {result}"\n}', a: ['Načti N', 'Pokud N < 0, vypiš chybu', 'vysledek = 1', 'Pro i od 2 do N: vysledek = vysledek · i', 'Vypiš vysledek'] },
    { t: 'Mocnina bez Math.Pow', z: 'Načti základ a exponent (nezáporné celé číslo) a spočítej mocninu cyklem, bez <code>Math.Pow</code>.', k: '@int b "Zadej základ"\n@int exp "Zadej exponent"\nlong result = 1;\nfor (int i = 0; i < exp; i++)\n{\n    result *= b;\n}\n@out $"{b}^{exp} = {result}"', a: ['Načti základ a exponent', 'vysledek = 1', 'Opakuj exponent-krát: vysledek = vysledek · základ', 'Vypiš'] },
    { t: 'Součet sudých v intervalu', z: 'Načti dvě čísla od a do b a spočítej součet všech sudých čísel mezi nimi (včetně krajů). Zvládni i případ, kdy a > b.', k: '@int a "Zadej a"\n@int b "Zadej b"\nif (a > b)\n{\n    int temp = a;\n    a = b;\n    b = temp;\n}\nint total = 0;\nfor (int i = a; i <= b; i++)\n{\n    if (i % 2 == 0)\n        total += i;\n}\n@out $"Součet sudých: {total}"', a: ['Načti a, b', 'Pokud a > b, prohoď je', 'soucet = 0', 'Pro i od a do b: pokud je i sudé, přičti ho', 'Vypiš'] },
  ] },
  z: p => p.s.z, a: p => p.s.a, k: p => p.s.k,
  cx: p => p.s.t === 'Součet sudých v intervalu' ? ['podminky'] : [],
});

add({ id: 'c-nasobilka', c: ['cykly'], d: 1, t: p => p.tab ? 'Tabulka malé násobilky' : 'Násobilka čísla',
  p: { tab: R(0, 1), n: R(5, 12) },
  z: p => p.tab ? `Pomocí dvou vnořených cyklů vypiš tabulku násobilky ${p.n} × ${p.n}. Čísla zarovnej na šířku 4 znaků (<code>{x,4}</code>).` : `Načti číslo a vypiš jeho násobilku do ${p.n} (např. <code>3 x 1 = 3</code>).`,
  a: p => p.tab ? [`Pro řádek r od 1 do ${p.n}:`, `  Pro sloupec s od 1 do ${p.n}: vypiš r · s bez odřádkování`, '  Odřádkuj'] : ['Načti n', `Pro i od 1 do ${p.n}: vypiš „n x i = n·i“`],
  k: p => p.tab ? `for (int r = 1; r <= ${p.n}; r++)\n{\n    for (int s = 1; s <= ${p.n}; s++)\n    {\n        @outw $"{r * s,4}"\n    }\n    @out\n}` : `@int n "Zadej číslo"\nfor (int i = 1; i <= ${p.n}; i++)\n{\n    @out $"{n} x {i} = {n * i}"\n}`,
});

add({ id: 'c-odpocet', c: ['cykly'], d: 1, t: 'Odpočet s while',
  p: { n: R(5, 20), s: ['Start!', 'Konec třetiny!', 'Šťastný nový rok!', 'Odpal!'] },
  z: p => `Pomocí cyklu <code>while</code> vypiš odpočet od ${p.n} do 1 (každé číslo na nový řádek) a nakonec text „${p.s}“.`,
  a: p => [`i = ${p.n}`, 'Dokud i > 0: vypiš i, i = i − 1', `Vypiš „${p.s}“`],
  k: p => `int counter = ${p.n};\nwhile (counter > 0)\n{\n    @out counter.ToString()\n    counter--;\n}\n@out "${p.s}"`,
});

add({ id: 'c-prumerK', c: ['cykly'], d: 1, t: p => p.n ? `Součet a průměr ${p.n} čísel` : 'Součet a průměr – počet zadá uživatel',
  p: { n: [0, 5, 7, 10] },
  z: p => p.n ? `Načti postupně ${p.n} celých čísel (v cyklu <code>for</code>) a vypiš jejich součet, průměr, nejmenší a největší.` : 'Uživatel nejdřív zadá, kolik čísel chce zadat. Pak je postupně načti a vypiš jejich součet, průměr, nejmenší a největší.',
  a: p => [...(p.n ? [] : ['Načti počet čísel n']), 'soucet = 0, min = největší int, max = nejmenší int', `Opakuj ${p.n || 'n'}-krát: načti číslo, přičti ho, aktualizuj min a max`, 'prumer = (double)soucet / počet', 'Vypiš výsledky'],
  k: p => (p.n ? `int count = ${p.n};\n` : '@int count "Kolik čísel zadáš"\n') + 'int total = 0;\nint min = int.MaxValue;\nint max = int.MinValue;\nint number;\n\nfor (int i = 1; i <= count; i++)\n{\n    @ask number "Zadej číslo"\n    total += number;\n    if (number < min) min = number;\n    if (number > max) max = number;\n}\n\n@out $"Součet: {total}"\n@out $"Průměr: {(double)total / count:F2}"\n@out $"Min: {min}, max: {max}"',
  cx: () => ['podminky'],
});

add({ id: 'c-zaporne', c: ['cykly', 'podminky'], d: 2, t: p => p.s.t,
  p: { s: [
    { t: 'Načítej, dokud nezadám záporné', z: 'Opakovaně načítej čísla, dokud uživatel nezadá záporné číslo. Pak vypiš, kolik kladných čísel zadal a jaký je jejich součet. Záporné číslo se nepočítá.', k: 'int number;\nint count = 0;\nint total = 0;\n@ask number "Zadej číslo (záporné = konec)"\nwhile (number >= 0)\n{\n    if (number > 0)\n    {\n        count++;\n        total += number;\n    }\n    @ask number "Zadej číslo (záporné = konec)"\n}\n@out $"Kladných čísel: {count}, jejich součet: {total}"', a: ['Načti číslo', 'Dokud číslo ≥ 0:', '  Pokud je kladné, zvyš počet a přičti ho', '  Načti další číslo', 'Vypiš počet a součet'] },
    { t: 'Načítej, dokud nezadám nulu', z: 'Načítej čísla, dokud uživatel nezadá 0. Vypiš, kolik bylo sudých a kolik lichých, a největší zadané číslo.', k: 'int number;\nint even = 0, odd = 0;\nint max = int.MinValue;\ndo\n{\n    @ask number "Zadej číslo (0 = konec)"\n    if (number == 0)\n        break;\n    if (number % 2 == 0) even++;\n    else odd++;\n    if (number > max) max = number;\n} while (true);\n@out $"Sudých: {even}, lichých: {odd}"\nif (even + odd > 0)\n    @out $"Největší: {max}"', a: ['Opakuj:', '  Načti číslo; pokud je 0, ukonči cyklus (break)', '  Zvyš počet sudých nebo lichých', '  Aktualizuj maximum', 'Vypiš výsledky'] },
    { t: 'Ověření vstupu', z: 'Pomocí <code>do-while</code> načítej číslo tak dlouho, dokud uživatel nezadá číslo z rozsahu 1–10. Při chybném zadání vypiš upozornění. Nakonec vypiš násobilku zadaného čísla.', k: 'int number;\ndo\n{\n    @ask number "Zadej číslo 1-10"\n    if (number < 1 || number > 10)\n        @out "Mimo rozsah, zkus to znovu."\n} while (number < 1 || number > 10);\n\nfor (int i = 1; i <= 10; i++)\n    @out $"{number} x {i} = {number * i}"', a: ['Opakuj: načti číslo; pokud je mimo 1–10, vypiš upozornění', 'Dokud je číslo mimo rozsah', 'Vypiš násobilku'] },
  ] },
  z: p => p.s.z, a: p => p.s.a, k: p => p.s.k,
});

add({ id: 'c-hadani', c: ['cykly', 'podminky', 'preddef'], d: 2, t: 'Hádání čísla',
  p: { max: [10, 50, 100, 1000], lim: [0, 5, 7, 10] },
  z: p => `Počítač si vylosuje číslo 1–${p.max} (<code>Random</code>). Uživatel hádá v cyklu <code>do-while</code>, program napovídá „víc“ / „míň“.${p.lim ? ` Uživatel má jen ${p.lim} pokusů – když se netrefí, prohrál a program prozradí číslo.` : ''} Na konci vypiš počet pokusů.`,
  a: p => [`Vylosuj tajné číslo 1–${p.max}`, 'pokusy = 0', 'Opakuj: načti tip, pokusy + 1, vypiš „víc“ nebo „míň“', `Dokud tip ≠ tajné${p.lim ? ` a pokusy < ${p.lim}` : ''}`, 'Vypiš výsledek a počet pokusů'],
  k: p => `Random rnd = new Random();\nint secret = rnd.Next(1, ${p.max + 1});\nint guess;\nint attempts = 0;\n\ndo\n{\n    @ask guess "Tvůj tip"\n    attempts++;\n    if (guess < secret)\n        @out "Víc!"\n    else if (guess > secret)\n        @out "Míň!"\n} while (guess != secret${p.lim ? ` && attempts < ${p.lim}` : ''});\n\n` + (p.lim ? `if (guess == secret)\n    @out $"Trefa! Počet pokusů: {attempts}"\nelse\n    @out $"Prohrál jsi, číslo bylo {secret}."` : '@out $"Trefa! Počet pokusů: {attempts}"'),
});

add({ id: 'c-cifry', c: ['cykly'], d: 2, t: p => p.s.t,
  p: { s: [
    { t: 'Ciferný součet', z: 'Načti kladné celé číslo libovolné délky a pomocí <code>while</code>, <code>% 10</code> a <code>/ 10</code> spočítej jeho ciferný součet.', ex: '98 765 → 35', k: '@int n "Zadej číslo"\nint digitSum = 0;\nwhile (n > 0)\n{\n    digitSum += n % 10;\n    n /= 10;\n}\n@out $"Ciferný součet: {digitSum}"', a: ['Načti n', 'soucet = 0', 'Dokud n > 0: soucet += n mod 10, n = n / 10', 'Vypiš soucet'] },
    { t: 'Počet cifer', z: 'Načti celé číslo (i záporné nebo 0) a spočítej, kolik má cifer. Bez převodu na text.', ex: '-4050 → 4', k: '@int n "Zadej číslo"\nif (n < 0) n = -n;\nint digits = 0;\ndo\n{\n    digits++;\n    n /= 10;\n} while (n > 0);\n@out $"Počet cifer: {digits}"', a: ['Načti n, pokud je záporné, změň znaménko', 'pocet = 0', 'Opakuj: pocet + 1, n = n / 10, dokud n > 0', 'Vypiš pocet'] },
    { t: 'Otočení čísla', z: 'Načti kladné celé číslo a vypiš ho s ciframi v obráceném pořadí jako číslo (1234 → 4321). Pak vypiš, zda je číslo palindrom (12321).', ex: '1230 → 321', k: '@int n "Zadej číslo"\nint original = n;\nint reversed = 0;\nwhile (n > 0)\n{\n    reversed = reversed * 10 + n % 10;\n    n /= 10;\n}\n@out $"Otočené: {reversed}"\nif (reversed == original)\n    @out "Je to palindrom."', a: ['Načti n, zapamatuj si původní', 'otocene = 0', 'Dokud n > 0: otocene = otocene · 10 + n mod 10, n = n / 10', 'Vypiš otocene', 'Pokud otocene = původní, je to palindrom'] },
    { t: 'Collatzova posloupnost', z: 'Načti kladné číslo. Dokud není 1: když je sudé, vyděl ho 2, když je liché, vynásob 3 a přičti 1. Vypiš celou posloupnost a počet kroků.', ex: '6 → 6 3 10 5 16 8 4 2 1 (8 kroků)', k: '@int n "Zadej kladné číslo"\nint steps = 0;\n@outw n + " "\nwhile (n != 1)\n{\n    if (n % 2 == 0)\n        n /= 2;\n    else\n        n = 3 * n + 1;\n    steps++;\n    @outw n + " "\n}\n@out\n@out $"Počet kroků: {steps}"', a: ['Načti n, kroky = 0', 'Dokud n ≠ 1:', '  Pokud je n sudé, n = n / 2, jinak n = 3n + 1', '  kroky + 1, vypiš n', 'Vypiš počet kroků'] },
  ] },
  z: p => p.s.z, ex: p => p.s.ex, a: p => p.s.a, k: p => p.s.k,
});

add({ id: 'c-prvocisla', c: ['cykly', 'podminky'], d: 2, t: p => p.s ? 'Prvočísla do N' : 'Je číslo prvočíslo?',
  p: { s: R(0, 1), n: [50, 100, 200, 500] },
  z: p => p.s ? `Vypiš všechna prvočísla od 2 do ${p.n} a na konci jejich počet. Použij vnořené cykly.` : 'Načti celé číslo a zjisti, zda je prvočíslo. Stačí zkoušet dělitele do odmocniny (i · i ≤ n). Pokud není, vypiš jeho nejmenšího dělitele.',
  a: p => p.s ? [`Pro n od 2 do ${p.n}:`, '  jePrvocislo = ano', '  Pro d od 2, dokud d · d ≤ n: pokud n mod d = 0, jePrvocislo = ne a ukonči', '  Pokud jePrvocislo, vypiš n a zvyš počet', 'Vypiš počet'] : ['Načti n', 'Pokud n < 2, není prvočíslo', 'Pro d od 2, dokud d · d ≤ n: pokud n mod d = 0, není prvočíslo (vypiš d) a skonči', 'Jinak je prvočíslo'],
  k: p => p.s ? `int count = 0;\nfor (int n = 2; n <= ${p.n}; n++)\n{\n    bool isPrime = true;\n    for (int d = 2; d * d <= n; d++)\n    {\n        if (n % d == 0)\n        {\n            isPrime = false;\n            break;\n        }\n    }\n    if (isPrime)\n    {\n        @outw n + " "\n        count++;\n    }\n}\n@out\n@out $"Počet prvočísel: {count}"` : '@int n "Zadej číslo"\nbool isPrime = n >= 2;\nint divisor = 0;\nfor (int d = 2; d * d <= n; d++)\n{\n    if (n % d == 0)\n    {\n        isPrime = false;\n        divisor = d;\n        break;\n    }\n}\nif (isPrime)\n    @out $"{n} je prvočíslo."\nelse if (divisor > 0)\n    @out $"{n} není prvočíslo, je dělitelné {divisor}."\nelse\n    @out $"{n} není prvočíslo."',
});

add({ id: 'c-fib', c: ['cykly'], d: 2, t: 'Fibonacciho posloupnost',
  p: { n: R(8, 40), s: R(0, 1) },
  z: p => p.s ? `Vypiš všechna Fibonacciho čísla menší než ${p.n * 100} (0, 1, 1, 2, 3, 5, …).` : `Vypiš prvních ${p.n} členů Fibonacciho posloupnosti (každý člen je součet dvou předchozích). Použij <code>long</code>.`,
  a: p => ['a = 0, b = 1', p.s ? `Dokud a < ${p.n * 100}: vypiš a, dalsi = a + b, a = b, b = dalsi` : `Opakuj ${p.n}-krát: vypiš a, dalsi = a + b, a = b, b = dalsi`],
  k: p => p.s ? `long a = 0, b = 1;\nwhile (a < ${p.n * 100})\n{\n    @outw a + " "\n    long next = a + b;\n    a = b;\n    b = next;\n}` : `long a = 0, b = 1;\nfor (int i = 0; i < ${p.n}; i++)\n{\n    @outw a + " "\n    long next = a + b;\n    a = b;\n    b = next;\n}`,
});

add({ id: 'c-nsd', c: ['cykly'], d: 2, t: 'NSD a NSN (Eukleidův algoritmus)',
  p: { s: R(0, 1) },
  z: p => `Načti dvě kladná celá čísla a spočítej jejich největšího společného dělitele Eukleidovým algoritmem ${p.s ? '(odečítací verze: větší číslo zmenšuj o menší, dokud nejsou stejná)' : '(se zbytkem: a = b, b = a mod b, dokud b ≠ 0)'}. Pak vypiš i nejmenší společný násobek NSN = a · b / NSD.`,
  ex: () => '12 a 18 → NSD 6, NSN 36',
  a: p => p.s ? ['Načti a, b', 'Dokud a ≠ b: pokud a > b, a = a − b, jinak b = b − a', 'NSD = a', 'NSN = původní a · b / NSD', 'Vypiš'] : ['Načti a, b', 'Dokud b ≠ 0: zbytek = a mod b, a = b, b = zbytek', 'NSD = a', 'NSN = původní a · b / NSD', 'Vypiš'],
  k: p => '@int a "Zadej a"\n@int b "Zadej b"\nint x = a, y = b;\n' + (p.s ? 'while (x != y)\n{\n    if (x > y)\n        x -= y;\n    else\n        y -= x;\n}\nint gcd = x;' : 'while (y != 0)\n{\n    int rest = x % y;\n    x = y;\n    y = rest;\n}\nint gcd = x;') + '\n@out $"NSD = {gcd}"\n@out $"NSN = {a / gcd * b}"',
  cx: p => p.s ? ['podminky'] : [],
});

add({ id: 'c-obrazce', c: ['cykly'], d: 2, t: p => 'Obrazec z hvězdiček: ' + p.s.n,
  p: { s: [
    { n: 'plný obdélník', k: 'for (int r = 0; r < height; r++)\n{\n    for (int s = 0; s < width; s++)\n        @outw "*"\n    @out\n}', a: ['Pro každý řádek: vypiš šířka-krát *', 'Odřádkuj'], two: true },
    { n: 'dutý obdélník', k: 'for (int r = 0; r < height; r++)\n{\n    for (int s = 0; s < width; s++)\n    {\n        if (r == 0 || r == height - 1 || s == 0 || s == width - 1)\n            @outw "*"\n        else\n            @outw " "\n    }\n    @out\n}', a: ['Pro každý řádek r a sloupec s:', '  Pokud je na okraji, vypiš *, jinak mezeru', 'Po řádku odřádkuj'], two: true, pod: true },
    { n: 'pravoúhlý trojúhelník', k: 'for (int r = 1; r <= height; r++)\n{\n    for (int s = 0; s < r; s++)\n        @outw "*"\n    @out\n}', a: ['Pro řádek r od 1 do výšky:', '  vypiš r hvězdiček', '  odřádkuj'] },
    { n: 'obrácený trojúhelník', k: 'for (int r = height; r >= 1; r--)\n{\n    for (int s = 0; s < r; s++)\n        @outw "*"\n    @out\n}', a: ['Pro řádek r od výšky dolů do 1:', '  vypiš r hvězdiček', '  odřádkuj'] },
    { n: 'pyramida', k: 'for (int r = 1; r <= height; r++)\n{\n    for (int s = 0; s < height - r; s++)\n        @outw " "\n    for (int s = 0; s < 2 * r - 1; s++)\n        @outw "*"\n    @out\n}', a: ['Pro řádek r od 1 do výšky:', '  vypiš (výška − r) mezer', '  vypiš (2r − 1) hvězdiček', '  odřádkuj'] },
    { n: 'kosočtverec', k: 'for (int r = 1; r <= height; r++)\n{\n    for (int s = 0; s < height - r; s++)\n        @outw " "\n    for (int s = 0; s < 2 * r - 1; s++)\n        @outw "*"\n    @out\n}\nfor (int r = height - 1; r >= 1; r--)\n{\n    for (int s = 0; s < height - r; s++)\n        @outw " "\n    for (int s = 0; s < 2 * r - 1; s++)\n        @outw "*"\n    @out\n}', a: ['Vykresli pyramidu výšky v', 'Pod ní vykresli obrácenou pyramidu výšky v − 1'] },
    { n: 'šachovnice z # a .', k: 'for (int r = 0; r < height; r++)\n{\n    for (int s = 0; s < height; s++)\n    {\n        if ((r + s) % 2 == 0)\n            @outw "#"\n        else\n            @outw "."\n    }\n    @out\n}', a: ['Pro řádek r a sloupec s:', '  Pokud je (r + s) sudé, vypiš #, jinak .', 'Po řádku odřádkuj'], pod: true },
  ] },
  z: p => `Načti ${p.s.two ? 'šířku a výšku' : 'velikost'} a pomocí vnořených cyklů vykresli z hvězdiček: <b>${p.s.n}</b>.`,
  a: p => ['Načti rozměr' + (p.s.two ? 'y' : ''), ...p.s.a],
  k: p => (p.s.two ? '@int width "Zadej šířku"\n@int height "Zadej výšku"\n' : '@int height "Zadej velikost"\n') + p.s.k,
  cx: p => p.s.pod ? ['podminky'] : [],
});

add({ id: 'c-fizzbuzz', c: ['cykly', 'podminky'], d: 2, t: 'FizzBuzz',
  p: { n: [30, 50, 100], a: [3, 2, 4], b: [5, 7] },
  z: p => `Vypiš čísla od 1 do ${p.n}. Místo čísel dělitelných ${p.a} vypiš „Fizz“, místo dělitelných ${p.b} „Buzz“ a místo dělitelných oběma „FizzBuzz“.`,
  a: p => [`Pro i od 1 do ${p.n}:`, `  Pokud i mod ${p.a} = 0 a i mod ${p.b} = 0 → FizzBuzz`, `  Jinak pokud i mod ${p.a} = 0 → Fizz`, `  Jinak pokud i mod ${p.b} = 0 → Buzz`, '  Jinak vypiš i'],
  k: p => `for (int i = 1; i <= ${p.n}; i++)\n{\n    if (i % ${p.a} == 0 && i % ${p.b} == 0)\n        @out "FizzBuzz"\n    else if (i % ${p.a} == 0)\n        @out "Fizz"\n    else if (i % ${p.b} == 0)\n        @out "Buzz"\n    else\n        @out i.ToString()\n}`,
});

add({ id: 'c-menu', c: ['cykly', 'podminky'], d: 2, t: p => p.s.t,
  p: { s: [
    { t: 'Menu kalkulačky', z: 'Vytvoř textové menu v cyklu <code>do-while</code>: 1 – sečíst dvě čísla, 2 – vynásobit, 3 – umocnit na druhou, 0 – konec. Menu se opakuje, dokud uživatel nezvolí 0.', k: 'int choice;\ndo\n{\n    @out "--- MENU ---"\n    @out "1 - sečíst"\n    @out "2 - vynásobit"\n    @out "3 - druhá mocnina"\n    @out "0 - konec"\n    @ask choice "Volba"\n\n    switch (choice)\n    {\n        case 1:\n        case 2:\n            int a, b;\n            @ask a "a"\n            @ask b "b"\n            @out choice == 1 ? $"Výsledek: {a + b}" : $"Výsledek: {a * b}"\n            break;\n        case 3:\n            int x;\n            @ask x "Číslo"\n            @out $"Výsledek: {x * x}"\n            break;\n        case 0:\n            @out "Konec."\n            break;\n        default:\n            @out "Neznámá volba."\n            break;\n    }\n} while (choice != 0);', a: ['Opakuj:', '  Vypiš menu a načti volbu', '  Podle volby proveď výpočet', 'Dokud volba ≠ 0'] },
    { t: 'Bankomat', z: 'Simuluj bankomat: počáteční zůstatek 5000 Kč. Menu v cyklu: 1 – zůstatek, 2 – vklad, 3 – výběr (nesmí jít do mínusu a musí být násobek 100), 0 – konec.', k: 'int balance = 5000;\nint choice;\ndo\n{\n    @out "1 - zůstatek, 2 - vklad, 3 - výběr, 0 - konec"\n    @ask choice "Volba"\n    if (choice == 1)\n    {\n        @out $"Zůstatek: {balance} Kč"\n    }\n    else if (choice == 2)\n    {\n        int amount;\n        @ask amount "Kolik vložit"\n        if (amount > 0) balance += amount;\n        @out $"Nový zůstatek: {balance} Kč"\n    }\n    else if (choice == 3)\n    {\n        int amount;\n        @ask amount "Kolik vybrat"\n        if (amount % 100 != 0)\n            @out "Částka musí být násobek 100."\n        else if (amount > balance)\n            @out "Nedostatek peněz."\n        else\n        {\n            balance -= amount;\n            @out $"Vydáno {amount} Kč, zůstatek {balance} Kč"\n        }\n    }\n} while (choice != 0);', a: ['zustatek = 5000', 'Opakuj: vypiš menu, načti volbu', '  1: vypiš zůstatek; 2: načti a přičti vklad', '  3: načti částku, ověř násobek 100 a dostatek peněz, odečti', 'Dokud volba ≠ 0'] },
  ] },
  z: p => p.s.z, a: p => p.s.a, k: p => p.s.k,
});

add({ id: 'c-sporeni', c: ['cykly'], d: 2, t: p => p.s.t,
  p: { s: [
    { t: 'Spoření s úrokem', z: 'Načti počáteční vklad, roční úrok v % a cílovou částku. Cyklem <code>while</code> zjisti, za kolik let se peníze (s úrokem připisovaným jednou ročně) dostanou na cílovou částku. Vypiš stav po každém roce.', k: '@double money "Počáteční vklad"\n@double rate "Roční úrok v %"\n@double goal "Cílová částka"\nint years = 0;\nwhile (money < goal)\n{\n    money += money * rate / 100;\n    years++;\n    @out $"Rok {years}: {money:F2} Kč"\n}\n@out $"Cíle dosáhneš za {years} let."', a: ['Načti vklad, úrok, cíl', 'roky = 0', 'Dokud vklad < cíl: vklad += vklad · úrok / 100, roky + 1, vypiš stav', 'Vypiš roky'] },
    { t: 'Splátka půjčky', z: 'Načti výši dluhu a měsíční splátku. Každý měsíc se dluh zvýší o 1 % úroku a pak se odečte splátka. Vypiš, za kolik měsíců bude splaceno a kolik se celkem zaplatilo. Pokud je splátka menší nebo rovna úroku, vypiš, že se dluh nikdy nesplatí.', k: '@double debt "Výše dluhu"\n@double payment "Měsíční splátka"\nif (payment <= debt * 0.01)\n{\n    @out "S touto splátkou se dluh nikdy nesplatí."\n}\nelse\n{\n    int months = 0;\n    double paid = 0;\n    while (debt > 0)\n    {\n        debt += debt * 0.01;\n        double now = debt < payment ? debt : payment;\n        debt -= now;\n        paid += now;\n        months++;\n    }\n    @out $"Splaceno za {months} měsíců, zaplaceno celkem {paid:F2} Kč."\n}', a: ['Načti dluh a splátku', 'Pokud splátka ≤ úrok, vypiš „nikdy“', 'Dokud dluh > 0: přičti úrok, odečti splátku (nebo zbytek), měsíce + 1', 'Vypiš měsíce a celkovou částku'] },
    { t: 'Populace bakterií', z: 'Kultura má na začátku 100 bakterií a každou hodinu se zdvojnásobí. Načti limit a vypiš, po kolika hodinách bude bakterií víc než limit. Vypiš stav po každé hodině.', k: '@long limit "Zadej limit"\nlong bacteria = 100;\nint hours = 0;\nwhile (bacteria <= limit)\n{\n    bacteria *= 2;\n    hours++;\n    @out $"Po {hours} h: {bacteria}"\n}\n@out $"Limit překročen po {hours} hodinách."', a: ['bakterie = 100, hodiny = 0', 'Načti limit', 'Dokud bakterie ≤ limit: bakterie · 2, hodiny + 1, vypiš', 'Vypiš hodiny'] },
  ] },
  z: p => p.s.z, a: p => p.s.a, k: p => p.s.k, cx: () => ['podminky'],
});

add({ id: 'c-delitele', c: ['cykly', 'podminky'], d: 2, t: p => p.s.t,
  p: { s: [
    { t: 'Dělitelé čísla', z: 'Načti kladné celé číslo a vypiš všechny jeho dělitele a jejich počet.', ex: '12 → 1 2 3 4 6 12 (6 dělitelů)', k: '@int n "Zadej číslo"\nint count = 0;\nfor (int d = 1; d <= n; d++)\n{\n    if (n % d == 0)\n    {\n        @outw d + " "\n        count++;\n    }\n}\n@out\n@out $"Počet dělitelů: {count}"', a: ['Načti n', 'Pro d od 1 do n: pokud n mod d = 0, vypiš d a zvyš počet', 'Vypiš počet'] },
    { t: 'Dokonalá čísla', z: 'Dokonalé číslo je rovno součtu svých dělitelů menších než ono samo (6 = 1 + 2 + 3). Vypiš všechna dokonalá čísla do 10 000.', ex: '6 28 496 8128', k: 'for (int n = 2; n <= 10000; n++)\n{\n    int total = 0;\n    for (int d = 1; d < n; d++)\n    {\n        if (n % d == 0)\n            total += d;\n    }\n    if (total == n)\n        @outw n + " "\n}', a: ['Pro n od 2 do 10 000:', '  soucet = součet dělitelů menších než n', '  Pokud soucet = n, vypiš n'] },
    { t: 'Armstrongova čísla', z: 'Trojmístné číslo je Armstrongovo, když se rovná součtu třetích mocnin svých cifer (153 = 1³ + 5³ + 3³). Vypiš všechna.', ex: '153 370 371 407', k: 'for (int n = 100; n <= 999; n++)\n{\n    int a = n / 100;\n    int b = n / 10 % 10;\n    int c = n % 10;\n    if (a * a * a + b * b * b + c * c * c == n)\n        @outw n + " "\n}', a: ['Pro n od 100 do 999:', '  Rozlož n na cifry a, b, c', '  Pokud a³ + b³ + c³ = n, vypiš n'] },
    { t: 'Pythagorejské trojice', z: 'Vypiš všechny trojice celých čísel a < b < c ≤ 50, pro které platí a² + b² = c².', ex: '3 4 5, 5 12 13, 6 8 10, …', k: 'for (int a = 1; a <= 50; a++)\n    for (int b = a + 1; b <= 50; b++)\n        for (int c = b + 1; c <= 50; c++)\n            if (a * a + b * b == c * c)\n                @out $"{a} {b} {c}"', a: ['Pro a od 1 do 50, b od a + 1, c od b + 1:', '  Pokud a² + b² = c², vypiš trojici'] },
  ] },
  z: p => p.s.z, ex: p => p.s.ex, a: p => p.s.a, k: p => p.s.k,
});

add({ id: 'c-teploty', c: ['cykly'], d: 1, t: 'Převodní tabulka',
  p: { s: [['°C', '°F', 'c * 9.0 / 5 + 32', -20, 40, 5], ['km', 'míle', 'c / 1.609', 0, 100, 10], ['Kč', '€', 'c / 24.3', 100, 1000, 100], ['kg', 'lb', 'c * 2.2046', 0, 100, 10]] },
  z: p => `Pomocí cyklu vypiš převodní tabulku ${p.s[0]} → ${p.s[1]} od ${p.s[3]} do ${p.s[4]} po ${p.s[5]}. Hodnoty zarovnej do sloupců a zaokrouhli na 1 desetinné místo.`,
  a: p => [`Vypiš hlavičku`, `Pro c od ${p.s[3]} do ${p.s[4]} s krokem ${p.s[5]}: spočítej převod a vypiš řádek`],
  k: p => `string unitFrom = "${p.s[0]}", unitTo = "${p.s[1]}";\n@out $"{unitFrom,8} {unitTo,8}"\nfor (int c = ${p.s[3]}; c <= ${p.s[4]}; c += ${p.s[5]})\n{\n    @out $"{c,8} {${p.s[2]},8:F1}"\n}`,
});
