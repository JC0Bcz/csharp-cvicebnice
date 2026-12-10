// ===================== POLE =====================
// Téma (teploty, známky, ceny…) × velikost pole × data ze semínka
const arrDv = (p, r) => { const a = r.arr(p.n, p.th.lo, p.th.hi); return { data: a }; };
const arrDecl = p => `int[] ${p.th.v} = ${lit(p.data)};`;
const arrIntro = p => `Máš pole ${p.th.n}: <code>${p.data.join(', ')}</code>.`;

add({ id: 'a-stat', c: ['pole', 'cykly'], d: 1, t: p => `Statistika pole: ${p.th.t}`,
  p: { th: AT, n: R(6, 12) }, dv: arrDv,
  z: p => `${arrIntro(p)} Ulož ho do pole a pomocí cyklu vypiš součet, průměr (2 desetinná místa), nejmenší a největší hodnotu.`,
  ex: p => `Součet: ${sum(p.data)}, průměr: ${cz(avg(p.data))}, min: ${Math.min(...p.data)}, max: ${Math.max(...p.data)}`,
  a: () => ['Ulož data do pole', 'soucet = 0, min = max = první prvek', 'Pro každý prvek: přičti ho, porovnej s min a max', 'prumer = soucet / délka', 'Vypiš výsledky'],
  k: p => `${arrDecl(p)}\nint total = 0;\nint min = ${p.th.v}[0];\nint max = ${p.th.v}[0];\n\nfor (int i = 0; i < ${p.th.v}.Length; i++)\n{\n    total += ${p.th.v}[i];\n    if (${p.th.v}[i] < min) min = ${p.th.v}[i];\n    if (${p.th.v}[i] > max) max = ${p.th.v}[i];\n}\n\ndouble average = (double)total / ${p.th.v}.Length;\n@out $"Součet: {total}"\n@out $"Průměr: {average:F2}"\n@out $"Min: {min}, max: {max}"`,
  cx: () => ['podminky'],
});

add({ id: 'a-nadprumer', c: ['pole', 'cykly', 'podminky'], d: 2, t: p => `Nad průměrem: ${p.th.t}`,
  p: { th: AT, n: R(6, 12), s: R(0, 1) }, dv: arrDv,
  z: p => `${arrIntro(p)} Spočítej průměr a pak ve druhém průchodu vypiš ${p.s ? 'indexy prvků, které jsou pod průměrem' : 'všechny hodnoty větší než průměr'} a jejich počet.`,
  ex: p => { const m = avg(p.data); const f = p.s ? p.data.map((x, i) => x < m ? i : null).filter(x => x !== null) : p.data.filter(x => x > m); return `průměr ${cz(m)} → ${f.join(', ')} (${f.length})`; },
  a: p => ['Spočítej průměr (první průchod)', `Projdi pole znovu: pokud je prvek ${p.s ? 'menší' : 'větší'} než průměr, vypiš ${p.s ? 'jeho index' : 'ho'} a zvyš počet`, 'Vypiš počet'],
  k: p => `${arrDecl(p)}\nint total = 0;\nforeach (int x in ${p.th.v})\n    total += x;\ndouble average = (double)total / ${p.th.v}.Length;\n@out $"Průměr: {average:F2}"\n\nint count = 0;\nfor (int i = 0; i < ${p.th.v}.Length; i++)\n{\n    if (${p.th.v}[i] ${p.s ? '<' : '>'} average)\n    {\n        @outw ${p.s ? 'i' : `${p.th.v}[i]`} + " "\n        count++;\n    }\n}\n@out\n@out $"Počet: {count}"`,
});

add({ id: 'a-reverse', c: ['pole', 'cykly'], d: 1, t: p => ['Výpis pozpátku', 'Prvky na sudých indexech', 'Každý druhý prvek od konce'][p.s],
  p: { th: AT, n: R(6, 12), s: R(0, 2) }, dv: arrDv,
  z: p => `${arrIntro(p)} ${['Vypiš ho pozpátku (od posledního prvku).', 'Vypiš prvky na sudých indexech (0, 2, 4…) a jejich součet.', 'Vypiš každý druhý prvek, začni od posledního.'][p.s]}`,
  ex: p => [p.data.slice().reverse().join(' '), p.data.filter((_, i) => i % 2 === 0).join(' ') + ' (součet ' + sum(p.data.filter((_, i) => i % 2 === 0)) + ')', p.data.slice().reverse().filter((_, i) => i % 2 === 0).join(' ')][p.s],
  a: p => [['Pro i od délka − 1 dolů do 0: vypiš prvek i'], ['soucet = 0', 'Pro i od 0 s krokem 2: vypiš prvek, přičti ho', 'Vypiš součet'], ['Pro i od délka − 1 dolů do 0 s krokem 2: vypiš prvek i']][p.s],
  k: p => arrDecl(p) + '\n' + [`for (int i = ${p.th.v}.Length - 1; i >= 0; i--)\n{\n    @outw ${p.th.v}[i] + " "\n}`, `int total = 0;\nfor (int i = 0; i < ${p.th.v}.Length; i += 2)\n{\n    @outw ${p.th.v}[i] + " "\n    total += ${p.th.v}[i];\n}\n@out\n@out $"Součet: {total}"`, `for (int i = ${p.th.v}.Length - 1; i >= 0; i -= 2)\n{\n    @outw ${p.th.v}[i] + " "\n}`][p.s],
});

add({ id: 'a-hledani', c: ['pole', 'cykly', 'podminky'], d: 2, t: p => `Hledání v poli: ${p.th.t}`,
  p: { th: AT, n: R(6, 12), s: R(0, 2) }, dv: arrDv,
  z: p => `${arrIntro(p)} ${['Uživatel zadá hodnotu. Najdi a vypiš index jejího <b>prvního</b> výskytu, nebo že tam není (lineární vyhledávání).', 'Uživatel zadá hodnotu. Vypiš, kolikrát se v poli vyskytuje a na kterých indexech.', 'Najdi index největší hodnoty a vypiš, kolikátý prvek to je (pořadí od 1).'][p.s]}`,
  a: p => [['Načti hledanou hodnotu', 'index = −1', 'Pro i od 0: pokud prvek = hodnota, index = i a ukonči cyklus', 'Pokud index = −1, vypiš „není“, jinak vypiš index'], ['Načti hodnotu', 'pocet = 0', 'Pro každý index i: pokud prvek = hodnota, vypiš i a zvyš pocet', 'Vypiš pocet'], ['indexMax = 0', 'Pro i od 1: pokud prvek i > prvek indexMax, indexMax = i', 'Vypiš indexMax a indexMax + 1']][p.s],
  k: p => { const v = p.th.v; return arrDecl(p) + '\n' + [`@int target "Zadej hledanou hodnotu"\nint index = -1;\nfor (int i = 0; i < ${v}.Length; i++)\n{\n    if (${v}[i] == target)\n    {\n        index = i;\n        break;\n    }\n}\nif (index == -1)\n    @out "Hodnota v poli není."\nelse\n    @out $"Nalezeno na indexu {index}."`, `@int target "Zadej hodnotu"\nint count = 0;\nfor (int i = 0; i < ${v}.Length; i++)\n{\n    if (${v}[i] == target)\n    {\n        @out $"Index {i}"\n        count++;\n    }\n}\n@out $"Počet výskytů: {count}"`, `int maxIndex = 0;\nfor (int i = 1; i < ${v}.Length; i++)\n{\n    if (${v}[i] > ${v}[maxIndex])\n        maxIndex = i;\n}\n@out $"Největší hodnota {${v}[maxIndex]} je na indexu {maxIndex} ({maxIndex + 1}. prvek)."`][p.s]; },
});

add({ id: 'a-random', c: ['pole', 'cykly', 'preddef'], d: 2, t: p => p.s.t,
  p: { n: [10, 20, 50, 100], s: [
    { t: 'Pole náhodných čísel', z: n => `Vytvoř pole ${n} celých čísel a naplň ho náhodnými hodnotami 1–100 (<code>Random</code>). Vypiš pole, pak počet sudých a lichých čísel a jejich poměr v procentech.`, k: n => `Random rnd = new Random();\nint[] numbers = new int[${n}];\nfor (int i = 0; i < numbers.Length; i++)\n{\n    numbers[i] = rnd.Next(1, 101);\n    @outw numbers[i] + " "\n}\n@out\n\nint even = 0;\nforeach (int x in numbers)\n{\n    if (x % 2 == 0)\n        even++;\n}\nint odd = numbers.Length - even;\n@out $"Sudých: {even} ({even * 100.0 / numbers.Length:F0} %), lichých: {odd}"`, a: ['Vytvoř pole a naplň ho náhodnými čísly, vypisuj je', 'Spočítej sudá čísla', 'liche = délka − suda', 'Vypiš počty a procenta'] },
    { t: 'Četnost hodů kostkou', z: n => `Simuluj ${n * 10} hodů kostkou. Do pole <code>int[] counts = new int[7]</code> počítej, kolikrát padlo 1–6 (index = hodnota). Vypiš četnosti, procenta a jednoduchý graf z hvězdiček.`, k: n => `Random rnd = new Random();\nint[] counts = new int[7];\nint rolls = ${n * 10};\nfor (int i = 0; i < rolls; i++)\n{\n    int roll = rnd.Next(1, 7);\n    counts[roll]++;\n}\nfor (int v = 1; v <= 6; v++)\n{\n    double percent = counts[v] * 100.0 / rolls;\n    @outw $"{v}: {counts[v],4}× {percent,5:F1} % "\n    for (int s = 0; s < percent; s++)\n        @outw "*"\n    @out\n}`, a: ['Vytvoř pole counts o 7 prvcích', 'Opakuj: hoď kostkou, counts[hod] + 1', 'Pro hodnoty 1–6 vypiš počet, procenta a tolik hvězdiček, kolik je procent'] },
    { t: 'Losování bez opakování', z: n => `Vylosuj 6 různých čísel z 1–49 (jako Sportka) do pole. Před uložením kontroluj, jestli už číslo v poli není. Nakonec čísla vypiš seřazená (<code>Array.Sort</code>).`, k: () => 'Random rnd = new Random();\nint[] tah = new int[6];\nint count = 0;\nwhile (count < 6)\n{\n    int number = rnd.Next(1, 50);\n    bool exists = false;\n    for (int i = 0; i < count; i++)\n    {\n        if (tah[i] == number)\n            exists = true;\n    }\n    if (!exists)\n    {\n        tah[count] = number;\n        count++;\n    }\n}\nArray.Sort(tah);\n@out "Vylosováno: " + string.Join(", ", tah)', a: ['pocet = 0', 'Dokud pocet < 6: vylosuj číslo', '  Pokud v poli ještě není, ulož ho a zvyš pocet', 'Seřaď pole a vypiš ho'], d: 3 },
  ] },
  z: p => p.s.z(p.n), a: p => p.s.a, k: p => p.s.k(p.n), cx: () => ['podminky'],
});

add({ id: 'a-otoceni', c: ['pole', 'cykly'], d: 2, t: p => ['Otočení pole na místě', 'Rotace pole o jedno doleva', 'Rotace pole o K doprava'][p.s],
  p: { n: R(5, 10), s: R(0, 2), k: R(2, 4) }, dv: (p, r) => ({ data: r.arr(p.n, 1, 99) }),
  z: p => `Máš pole <code>${p.data.join(', ')}</code>. ${['Otoč pořadí prvků přímo v tomto poli (bez druhého pole) prohazováním prvního s posledním, druhého s předposledním atd.', 'Posuň všechny prvky o jedno místo doleva, první prvek se přesune na konec.', `Posuň prvky o ${p.k} místa doprava (prvky z konce přejdou na začátek). Můžeš použít pomocné pole.`][p.s]} Vypiš výsledek.`,
  ex: p => [p.data.slice().reverse(), p.data.slice(1).concat(p.data[0]), p.data.slice(-p.k).concat(p.data.slice(0, -p.k))][p.s].join(' '),
  a: p => [['Pro i od 0 do délka/2 − 1: prohoď prvek i a prvek (délka − 1 − i)', 'Vypiš pole'], ['prvni = pole[0]', 'Pro i od 0 do délka − 2: pole[i] = pole[i + 1]', 'pole[poslední] = prvni', 'Vypiš'], ['Vytvoř nové pole stejné délky', `Pro i: nove[(i + ${p.k}) mod délka] = pole[i]`, 'Vypiš nové pole']][p.s],
  k: p => `int[] numbers = ${lit(p.data)};\n` + [`for (int i = 0; i < numbers.Length / 2; i++)\n{\n    int temp = numbers[i];\n    numbers[i] = numbers[numbers.Length - 1 - i];\n    numbers[numbers.Length - 1 - i] = temp;\n}\n@out string.Join(" ", numbers)`, `int first = numbers[0];\nfor (int i = 0; i < numbers.Length - 1; i++)\n{\n    numbers[i] = numbers[i + 1];\n}\nnumbers[numbers.Length - 1] = first;\n@out string.Join(" ", numbers)`, `int k = ${p.k};\nint[] result = new int[numbers.Length];\nfor (int i = 0; i < numbers.Length; i++)\n{\n    result[(i + k) % numbers.Length] = numbers[i];\n}\n@out string.Join(" ", result)`][p.s],
});

add({ id: 'a-druhe', c: ['pole', 'cykly', 'podminky'], d: 3, t: p => ['Druhá největší hodnota', 'Je pole seřazené?', 'Nejdelší rostoucí úsek'][p.s],
  p: { th: AT, n: R(7, 12), s: R(0, 2) }, dv: arrDv,
  z: p => `${arrIntro(p)} ${['Najdi druhou největší <b>různou</b> hodnotu jediným průchodem polem (bez řazení).', 'Zjisti, jestli je pole seřazené vzestupně. Pokud ne, vypiš první index, kde je pořadí porušené.', 'Najdi nejdelší úsek po sobě jdoucích prvků, kde každý je větší než předchozí. Vypiš jeho délku a index, kde začíná.'][p.s]}`,
  a: p => [['max = nejmenší int, druhy = nejmenší int', 'Pro každý prvek x:', '  Pokud x > max: druhy = max, max = x', '  Jinak pokud x < max a x > druhy: druhy = x', 'Vypiš druhy'], ['serazene = ano', 'Pro i od 1: pokud pole[i] < pole[i − 1], serazene = ne, vypiš i, ukonči', 'Vypiš výsledek'], ['delka = 1, nejdelsi = 1, start = 0, zacatek = 0', 'Pro i od 1: pokud pole[i] > pole[i − 1], delka + 1, jinak delka = 1 a zacatek = i', '  Pokud delka > nejdelsi, ulož nejdelsi = delka a start = zacatek', 'Vypiš nejdelsi a start']][p.s],
  k: p => { const v = p.th.v; return arrDecl(p) + '\n' + [`int max = int.MinValue;\nint second = int.MinValue;\nforeach (int x in ${v})\n{\n    if (x > max)\n    {\n        second = max;\n        max = x;\n    }\n    else if (x < max && x > second)\n    {\n        second = x;\n    }\n}\nif (second == int.MinValue)\n    @out "Druhá největší hodnota neexistuje."\nelse\n    @out $"Největší: {max}, druhá největší: {second}"`, `bool sorted = true;\nfor (int i = 1; i < ${v}.Length; i++)\n{\n    if (${v}[i] < ${v}[i - 1])\n    {\n        sorted = false;\n        @out $"Pořadí je porušené na indexu {i}."\n        break;\n    }\n}\nif (sorted)\n    @out "Pole je seřazené vzestupně."`, `int length = 1, best = 1;\nint start = 0, bestStart = 0;\nfor (int i = 1; i < ${v}.Length; i++)\n{\n    if (${v}[i] > ${v}[i - 1])\n    {\n        length++;\n    }\n    else\n    {\n        length = 1;\n        start = i;\n    }\n    if (length > best)\n    {\n        best = length;\n        bestStart = start;\n    }\n}\n@out $"Nejdelší rostoucí úsek má {best} prvků a začíná na indexu {bestStart}."`][p.s]; },
});

add({ id: 'a-dvepole', c: ['pole', 'cykly'], d: 2, t: p => ['Součet dvou polí', 'Spojení dvou polí', 'Skalární součin'][p.s],
  p: { n: R(4, 8), s: R(0, 2) }, dv: (p, r) => ({ a: r.arr(p.n, 0, 20), b: r.arr(p.n, 0, 20) }),
  z: p => `Máš pole <code>a = {${p.a.join(', ')}}</code> a <code>b = {${p.b.join(', ')}}</code>. ${['Vytvoř třetí pole, kde každý prvek je součtem prvků na stejném indexu, a vypiš ho.', 'Vytvoř nové pole, které obsahuje nejdřív všechny prvky z a a pak z b, a vypiš ho.', 'Spočítej skalární součin a₀·b₀ + a₁·b₁ + …'][p.s]}`,
  ex: p => [p.a.map((x, i) => x + p.b[i]).join(' '), p.a.concat(p.b).join(' '), String(sum(p.a.map((x, i) => x * p.b[i])))][p.s],
  a: p => [['Vytvoř pole c stejné délky', 'Pro každé i: c[i] = a[i] + b[i]', 'Vypiš c'], ['Vytvoř pole délky a.Length + b.Length', 'Zkopíruj a na začátek', 'Zkopíruj b od indexu a.Length', 'Vypiš'], ['soucin = 0', 'Pro každé i: soucin += a[i] · b[i]', 'Vypiš']][p.s],
  k: p => `int[] a = ${lit(p.a)};\nint[] b = ${lit(p.b)};\n` + [`int[] c = new int[a.Length];\nfor (int i = 0; i < a.Length; i++)\n{\n    c[i] = a[i] + b[i];\n}\n@out string.Join(" ", c)`, `int[] c = new int[a.Length + b.Length];\nfor (int i = 0; i < a.Length; i++)\n    c[i] = a[i];\nfor (int i = 0; i < b.Length; i++)\n    c[a.Length + i] = b[i];\n@out string.Join(" ", c)`, `int dot = 0;\nfor (int i = 0; i < a.Length; i++)\n{\n    dot += a[i] * b[i];\n}\n@out $"Skalární součin: {dot}"`][p.s],
});

add({ id: 'a-matice', c: ['pole', 'cykly'], d: 3, t: p => 'Dvourozměrné pole: ' + ['součty řádků a sloupců', 'hlavní diagonála', 'transpozice', 'maximum a jeho pozice'][p.s],
  p: { r: R(3, 5), s: R(0, 3) }, dv: (p, r) => ({ m: Array.from({ length: p.r }, () => r.arr(p.r, 1, 9)) }),
  z: p => `Vytvoř dvourozměrné pole <code>int[,]</code> ${p.r}×${p.r} s hodnotami:<br><code>${p.m.map(row => row.join(' ')).join('<br>')}</code><br>Vypiš ho jako tabulku a ${['pak součet každého řádku a každého sloupce.', 'součet prvků na hlavní diagonále (matrix[i, i]) a na vedlejší diagonále.', 'pak vypiš transponovanou matici (řádky ↔ sloupce).', 'najdi největší prvek a vypiš jeho řádek a sloupec.'][p.s]}`,
  a: p => ['Projdi pole dvěma vnořenými cykly a vypiš ho', ...[['Pro každý řádek sečti jeho prvky a vypiš', 'Pro každý sloupec sečti jeho prvky a vypiš'], ['diag = součet matrix[i, i]', 'vedl = součet matrix[i, n − 1 − i]', 'Vypiš'], ['Pro sloupec s (vnější cyklus) a řádek r (vnitřní): vypiš matrix[r, s]'], ['max = matrix[0,0], r = s = 0', 'Projdi všechny prvky, při větším ulož hodnotu a pozici', 'Vypiš']][p.s]],
  k: p => `int[,] matrix =\n{\n${p.m.map(row => '    ' + lit(row)).join(',\n')}\n};\nint n = matrix.GetLength(0);\n\nfor (int r = 0; r < n; r++)\n{\n    for (int s = 0; s < n; s++)\n        @outw $"{matrix[r, s],3}"\n    @out\n}\n@out\n` + [`for (int r = 0; r < n; r++)\n{\n    int rowSum = 0;\n    for (int s = 0; s < n; s++)\n        rowSum += matrix[r, s];\n    @out $"Řádek {r}: {rowSum}"\n}\nfor (int s = 0; s < n; s++)\n{\n    int colSum = 0;\n    for (int r = 0; r < n; r++)\n        colSum += matrix[r, s];\n    @out $"Sloupec {s}: {colSum}"\n}`, `int main = 0, anti = 0;\nfor (int i = 0; i < n; i++)\n{\n    main += matrix[i, i];\n    anti += matrix[i, n - 1 - i];\n}\n@out $"Hlavní diagonála: {main}, vedlejší: {anti}"`, `@out "Transponovaná:"\nfor (int s = 0; s < n; s++)\n{\n    for (int r = 0; r < n; r++)\n        @outw $"{matrix[r, s],3}"\n    @out\n}`, `int max = matrix[0, 0], maxR = 0, maxS = 0;\nfor (int r = 0; r < n; r++)\n{\n    for (int s = 0; s < n; s++)\n    {\n        if (matrix[r, s] > max)\n        {\n            max = matrix[r, s];\n            maxR = r;\n            maxS = s;\n        }\n    }\n}\n@out $"Maximum {max} je v řádku {maxR}, sloupci {maxS}."`][p.s],
});

add({ id: 'a-duplicity', c: ['pole', 'cykly', 'podminky'], d: 3, t: p => ['Odstranění duplicit', 'Nejčastější hodnota'][p.s],
  p: { n: R(8, 14), s: R(0, 1) }, dv: (p, r) => ({ data: r.arr(p.n, 1, 8) }),
  z: p => `Máš pole <code>${p.data.join(', ')}</code>. ${p.s ? 'Najdi hodnotu, která se v něm vyskytuje nejčastěji, a vypiš kolikrát (při shodě tu, která je dřív).' : 'Vytvoř nové pole bez opakujících se hodnot (zachovej pořadí prvního výskytu) a vypiš ho. Nepoužívej List ani LINQ.'}`,
  ex: p => { if (!p.s) return [...new Set(p.data)].join(' '); let best = p.data[0], bc = 0; p.data.forEach(x => { const c = p.data.filter(y => y === x).length; if (c > bc) { bc = c; best = x; } }); return `${best} (${bc}×)`; },
  a: p => p.s ? ['nejcastejsi = první prvek, pocetMax = 0', 'Pro každý prvek i: spočítej jeho výskyty vnitřním cyklem', '  Pokud je počet větší než pocetMax, ulož ho', 'Vypiš'] : ['Vytvoř pole unikatni stejné délky, pocet = 0', 'Pro každý prvek: zkontroluj, zda už je v unikatni[0..pocet)', '  Pokud není, přidej ho a zvyš pocet', 'Vypiš prvních pocet prvků'],
  k: p => `int[] numbers = ${lit(p.data)};\n` + (p.s ? 'int best = numbers[0];\nint bestCount = 0;\nfor (int i = 0; i < numbers.Length; i++)\n{\n    int count = 0;\n    for (int j = 0; j < numbers.Length; j++)\n    {\n        if (numbers[j] == numbers[i])\n            count++;\n    }\n    if (count > bestCount)\n    {\n        bestCount = count;\n        best = numbers[i];\n    }\n}\n@out $"Nejčastější: {best} ({bestCount}×)"' : 'int[] unique = new int[numbers.Length];\nint count = 0;\nfor (int i = 0; i < numbers.Length; i++)\n{\n    bool found = false;\n    for (int j = 0; j < count; j++)\n    {\n        if (unique[j] == numbers[i])\n        {\n            found = true;\n            break;\n        }\n    }\n    if (!found)\n    {\n        unique[count] = numbers[i];\n        count++;\n    }\n}\nfor (int i = 0; i < count; i++)\n    @outw unique[i] + " "'),
});

add({ id: 'a-sito', c: ['pole', 'cykly', 'podminky'], d: 3, t: 'Eratosthenovo síto',
  p: { n: [100, 200, 500, 1000] },
  z: p => `Pomocí pole <code>bool[]</code> najdi všechna prvočísla do ${p.n} Eratosthenovým sítem: na začátku jsou všechna čísla od 2 „možná prvočísla“, pak pro každé prvočíslo škrtni všechny jeho násobky.`,
  a: p => [`Vytvoř pole slozene[${p.n} + 1] (vše false)`, `Pro i od 2, dokud i · i ≤ ${p.n}:`, '  Pokud i není škrtnuté, škrtni i·i, i·i + i, …', 'Vypiš všechna neškrtnutá čísla od 2'],
  k: p => `int n = ${p.n};\nbool[] composite = new bool[n + 1];\nfor (int i = 2; i * i <= n; i++)\n{\n    if (!composite[i])\n    {\n        for (int j = i * i; j <= n; j += i)\n            composite[j] = true;\n    }\n}\nfor (int i = 2; i <= n; i++)\n{\n    if (!composite[i])\n        @outw i + " "\n}`,
});

add({ id: 'a-nacti', c: ['pole', 'cykly'], d: 1, t: p => `Načti ${p.th.t} do pole`,
  p: { th: AT, n: [5, 7, 10] },
  z: p => `Vytvoř pole pro ${p.n} hodnot (${p.th.n}). V cyklu je načti od uživatele, pak je vypiš v jednom řádku oddělené čárkou (<code>string.Join</code>) a vypiš i jejich průměr.`,
  a: p => [`Vytvoř pole o ${p.n} prvcích`, 'Pro každý index načti hodnotu do pole', 'Vypiš pole pomocí string.Join', 'Spočítej a vypiš průměr'],
  k: p => `int[] ${p.th.v} = new int[${p.n}];\nfor (int i = 0; i < ${p.th.v}.Length; i++)\n{\n    @ask ${p.th.v}[i] "${cap(p.th.one)} {i + 1}"\n}\n@out string.Join(", ", ${p.th.v})\n\nint total = 0;\nforeach (int x in ${p.th.v})\n    total += x;\n@out $"Průměr: {(double)total / ${p.th.v}.Length:F2}"`,
});

// ===================== LIST A DICTIONARY =====================
add({ id: 'k-jmena', c: ['kolekce', 'cykly'], d: 1, t: p => p.s.t,
  p: { s: [
    { t: 'Seznam jmen', z: 'Načítej jména do <code>List&lt;string&gt;</code>, dokud uživatel nezadá prázdný řádek. Pak vypiš počet jmen, jména seřazená podle abecedy (<code>Sort</code>) a jestli seznam obsahuje jméno „Jakub“ (<code>Contains</code>).', k: 'List<string> names = new List<string>();\nstring name;\n@askstring name "Zadej jméno (Enter = konec)"\nwhile (name != "")\n{\n    names.Add(name);\n    @askstring name "Zadej jméno (Enter = konec)"\n}\n\nnames.Sort();\n@out $"Počet jmen: {names.Count}"\nforeach (string n in names)\n    @out n\nif (names.Contains("Jakub"))\n    @out "Jakub je v seznamu."', a: ['Vytvoř prázdný List', 'Načti jméno; dokud není prázdné: přidej ho a načti další', 'Seřaď list', 'Vypiš počet a jména', 'Zkontroluj Contains'] },
    { t: 'Čísla do Listu', z: 'Načítej celá čísla do <code>List&lt;int&gt;</code>, dokud uživatel nezadá 0. Pak vypiš všechna čísla, jejich součet, a odstraň z listu všechna záporná čísla (pozor, při mazání procházej od konce). Vypiš list znovu.', k: 'List<int> numbers = new List<int>();\nint x;\n@ask x "Zadej číslo (0 = konec)"\nwhile (x != 0)\n{\n    numbers.Add(x);\n    @ask x "Zadej číslo (0 = konec)"\n}\n\nint total = 0;\nforeach (int n in numbers)\n    total += n;\n@out "Čísla: " + string.Join(", ", numbers)\n@out $"Součet: {total}"\n\nfor (int i = numbers.Count - 1; i >= 0; i--)\n{\n    if (numbers[i] < 0)\n        numbers.RemoveAt(i);\n}\n@out "Bez záporných: " + string.Join(", ", numbers)', a: ['Vytvoř List', 'Načítej čísla do 0 a přidávej je', 'Sečti a vypiš', 'Projdi list od konce a záporná odstraň (RemoveAt)', 'Vypiš'] },
  ] },
  z: p => p.s.z, a: p => p.s.a, k: p => p.s.k, cx: () => ['podminky'],
});

add({ id: 'k-nakup', c: ['kolekce', 'cykly', 'podminky'], d: 3, t: 'Nákupní seznam s menu',
  p: { s: R(0, 1) },
  z: p => `Vytvoř program s menu (do-while): 1 – přidat položku, 2 – odebrat položku podle názvu, 3 – vypsat seznam s pořadovými čísly, ${p.s ? '4 – vymazat vše (Clear), ' : ''}0 – konec. Položky ukládej do <code>List&lt;string&gt;</code>. Při přidávání nepovol duplicitu, při odebírání oznam, když položka v seznamu není.`,
  a: () => ['Vytvoř prázdný List', 'Opakuj: vypiš menu, načti volbu', '  1: načti název, pokud tam není, přidej', '  2: načti název, Remove vrátí false → vypiš „není v seznamu“', '  3: vypiš položky s čísly', 'Dokud volba ≠ 0'],
  k: p => `List<string> items = new List<string>();\nint choice;\ndo\n{\n    @out "1 - přidat, 2 - odebrat, 3 - vypsat, ${p.s ? '4 - vymazat, ' : ''}0 - konec"\n    @ask choice "Volba"\n    switch (choice)\n    {\n        case 1:\n            string newItem;\n            @askstring newItem "Položka"\n            if (items.Contains(newItem))\n                @out "Už je v seznamu."\n            else\n                items.Add(newItem);\n            break;\n        case 2:\n            string removeItem;\n            @askstring removeItem "Co odebrat"\n            if (!items.Remove(removeItem))\n                @out "Taková položka v seznamu není."\n            break;\n        case 3:\n            for (int i = 0; i < items.Count; i++)\n                @out $"{i + 1}. {items[i]}"\n            break;\n${p.s ? '        case 4:\n            items.Clear();\n            @out "Seznam vymazán."\n            break;\n' : ''}    }\n} while (choice != 0);`,
});

add({ id: 'k-slova', c: ['kolekce', 'retezce', 'cykly'], d: 2, t: p => ['Četnost slov', 'Četnost písmen'][p.s],
  p: { t: SENT, s: R(0, 1) },
  z: p => `Ve větě <i>„${p.t}“</i> spočítej pomocí <code>Dictionary&lt;${p.s ? 'char' : 'string'}, int&gt;</code>, kolikrát se vyskytuje každ${p.s ? 'é písmeno (bez mezer, malá a velká písmena ber stejně)' : 'é slovo (velikost písmen neber v úvahu)'}. Vypiš výsledek.`,
  ex: p => { const m = {}; (p.s ? p.t.toLowerCase().replace(/ /g, '').split('') : p.t.toLowerCase().split(' ')).forEach(w => m[w] = (m[w] || 0) + 1); return Object.entries(m).slice(0, 6).map(([k, v]) => `${k}: ${v}`).join(', ') + ' …'; },
  a: p => [p.s ? 'Převeď text na malá písmena' : 'Převeď text na malá písmena a rozděl ho na slova (Split)', 'Vytvoř prázdný Dictionary', `Pro každ${p.s ? 'ý znak (kromě mezery)' : 'é slovo'}: pokud už je klíčem, zvyš hodnotu, jinak ho přidej s hodnotou 1`, 'Vypiš všechny dvojice klíč – hodnota'],
  k: p => `string text = "${p.t}";\n` + (p.s ? 'Dictionary<char, int> counts = new Dictionary<char, int>();\nforeach (char ch in text.ToLower())\n{\n    if (ch == \' \')\n        continue;\n    if (counts.ContainsKey(ch))\n        counts[ch]++;\n    else\n        counts[ch] = 1;\n}\nforeach (var pair in counts)\n    @out $"{pair.Key}: {pair.Value}"' : 'string[] words = text.ToLower().Split(\' \');\nDictionary<string, int> counts = new Dictionary<string, int>();\nforeach (string w in words)\n{\n    if (counts.ContainsKey(w))\n        counts[w]++;\n    else\n        counts[w] = 1;\n}\nforeach (var pair in counts)\n    @out $"{pair.Key}: {pair.Value}"'),
  cx: () => ['podminky'],
});

add({ id: 'k-slovnik', c: ['kolekce', 'cykly', 'podminky'], d: 2, t: p => p.s.t,
  p: { s: [
    { t: 'Telefonní seznam', z: 'Ulož do <code>Dictionary&lt;string, string&gt;</code> aspoň 4 kontakty (jméno → číslo). Pak v cyklu načítej jméno a vypisuj číslo, nebo „kontakt nenalezen“. Prázdný vstup ukončí program. Použij <code>TryGetValue</code>.', k: 'Dictionary<string, string> contacts = new Dictionary<string, string>\n{\n    { "Jakub", "777 123 456" },\n    { "Tereza", "602 987 654" },\n    { "Ondřej", "731 555 111" },\n    { "Klára", "720 000 999" }\n};\n\nstring name;\n@askstring name "Koho hledáš (Enter = konec)"\nwhile (name != "")\n{\n    if (contacts.TryGetValue(name, out string number))\n        @out $"{name}: {number}"\n    else\n        @out "Kontakt nenalezen."\n    @askstring name "Koho hledáš (Enter = konec)"\n}', a: ['Vytvoř Dictionary a naplň ho kontakty', 'Načti jméno', 'Dokud není prázdné: pokud existuje, vypiš číslo, jinak chybu; načti další', 'Konec'] },
    { t: 'Sklad zboží', z: 'Sklad je <code>Dictionary&lt;string, int&gt;</code> (zboží → počet kusů), na začátku: rohlík 50, mléko 20, máslo 10. V cyklu načítej název a změnu počtu (kladná = naskladnění, záporná = prodej). Počet nesmí klesnout pod 0, neznámé zboží přidej. Prázdný název = konec, pak vypiš celý sklad.', k: 'Dictionary<string, int> stock = new Dictionary<string, int>();\nstock["rohlík"] = 50;\nstock["mléko"] = 20;\nstock["máslo"] = 10;\n\nstring item;\n@askstring item "Zboží (Enter = konec)"\nwhile (item != "")\n{\n    int change;\n    @ask change "Změna počtu"\n    if (!stock.ContainsKey(item))\n        stock[item] = 0;\n    if (stock[item] + change < 0)\n        @out $"Nelze, na skladě je jen {stock[item]} ks."\n    else\n        stock[item] += change;\n    @askstring item "Zboží (Enter = konec)"\n}\n\nforeach (var pair in stock)\n    @out $"{pair.Key}: {pair.Value} ks"', a: ['Vytvoř sklad', 'Opakuj, dokud název není prázdný: načti změnu', '  Pokud zboží neexistuje, přidej ho s 0', '  Pokud by počet klesl pod 0, vypiš chybu, jinak ho změň', 'Vypiš sklad'] },
    { t: 'Převod známek na slova', z: 'Vytvoř <code>Dictionary&lt;int, string&gt;</code>, který převádí známku 1–5 na slovo (1 → výborně…). Pak máš pole známek <code>{ 1, 3, 2, 5, 1, 4 }</code> – vypiš ke každé slovní hodnocení a spočítej průměr.', k: 'Dictionary<int, string> words = new Dictionary<int, string>\n{\n    { 1, "výborně" },\n    { 2, "chvalitebně" },\n    { 3, "dobře" },\n    { 4, "dostatečně" },\n    { 5, "nedostatečně" }\n};\nint[] grades = { 1, 3, 2, 5, 1, 4 };\nint total = 0;\nforeach (int g in grades)\n{\n    @out $"{g} = {words[g]}"\n    total += g;\n}\n@out $"Průměr: {(double)total / grades.Length:F2}"', a: ['Vytvoř Dictionary známka → slovo', 'Pro každou známku z pole vypiš slovo a přičti ji', 'Vypiš průměr'] },
  ] },
  z: p => p.s.z, a: p => p.s.a, k: p => p.s.k,
});

// příběh k filtrování podle tématu dat: [kdo to chce, co znamená „větší než hranice“, ukázková hranice]
const FILTR = {
  'teploty': ['Meteostanice naměřila za několik dní teploty', 'teplé dny, kdy bylo víc než zadaná hranice', 20],
  'známky': ['Učitel má známky z písemek celé třídy', 'horší známky, než je zadaná hranice (např. hranice 3 → vypíšou se čtyřky a pětky)', 3],
  'ceny': ['V košíku jsou ceny zboží', 'drahé položky, které stojí víc než zadaná částka', 300],
  'body': ['Studenti dostali body z testu', 'výsledky, které jsou lepší než zadaná hranice pro splnění', 50],
  'kroky': ['Hodinky zaznamenaly počet kroků za každý den', 'aktivní dny, kdy bylo kroků víc než zadaný cíl', 8000],
  'góly': ['Máš počty gólů Dynama Pardubice v jednotlivých zápasech', 'zápasy, ve kterých Dynamo dalo víc gólů, než je zadaná hranice', 2],
  'výšky': ['Máš výšky spolužáků v centimetrech', 'spolužáky vyšší, než je zadaná hranice', 175],
};
add({ id: 'k-filtr', c: ['kolekce', 'cykly', 'podminky'], d: 1, t: p => `List: ${p.th.t} nad hranicí`,
  p: { th: AT, n: R(6, 12) }, dv: (p, r) => ({ data: r.arr(p.n, p.th.lo, p.th.hi) }),
  z: p => { const f = FILTR[p.th.k]; return `${f[0]}: <code>${p.data.join(', ')}</code>. Program z nich vybere jen ${f[1]}.<br>
1) Ulož hodnoty do <code>List&lt;int&gt;</code>.<br>
2) Načti od uživatele hranici (celé číslo).<br>
3) Cyklem <code>foreach</code> projdi List a každou hodnotu <b>větší než hranice</b> přidej metodou <code>Add</code> do druhého, nového Listu.<br>
4) Vypiš vybrané hodnoty, kolik jich je (<code>Count</code>) a jejich součet.`; },
  ex: p => { const f = FILTR[p.th.k]; const h = f[2]; const sel = p.data.filter(x => x > h); return `hranice ${h} → ${sel.length ? sel.join(', ') : 'nic'} (počet ${sel.length}, součet ${sel.reduce((a, b) => a + b, 0)})`; },
  k: p => `List<int> ${p.th.v} = new List<int> ${lit(p.data)};\n@int limit "Zadej hranici"\nList<int> above = new List<int>();\nint total = 0;\nforeach (int x in ${p.th.v})\n{\n    if (x > limit)\n    {\n        above.Add(x);\n        total += x;\n    }\n}\n@out "Vybrané hodnoty: " + string.Join(", ", above)\n@out $"Počet: {above.Count}, součet: {total}"`,
});

add({ id: 'k-fronta', c: ['kolekce', 'cykly'], d: 3, t: p => ['Fronta u pokladny (Queue)', 'Zpět/vpřed v prohlížeči (Stack)'][p.s],
  p: { s: R(0, 1) },
  z: p => p.s ? 'Simuluj tlačítko Zpět v prohlížeči pomocí <code>Stack&lt;string&gt;</code>. Uživatel zadává adresy stránek; příkaz „zpet“ vrátí předchozí stránku (Pop), „konec“ ukončí program. Vždy vypiš aktuální stránku.' : 'Simuluj frontu u pokladny pomocí <code>Queue&lt;string&gt;</code>. Do fronty přidej 5 jmen (Enqueue). Pak v cyklu, dokud fronta není prázdná, obsluhuj zákazníky (Dequeue) a vypisuj, kdo je na řadě a kolik lidí ještě čeká.',
  a: p => p.s ? ['Vytvoř Stack historie, aktualni = „domů“', 'Opakuj: načti vstup', '  „zpet“: pokud historie není prázdná, aktualni = Pop()', '  jinak: Push(aktualni), aktualni = vstup', '  vypiš aktualni', 'Dokud vstup ≠ „konec“'] : ['Vytvoř Queue a přidej 5 jmen', 'Dokud Count > 0: Dequeue, vypiš jméno a Count'],
  k: p => p.s ? 'Stack<string> history = new Stack<string>();\nstring current = "domů";\nstring input;\ndo\n{\n    @out $"Jsi na: {current}"\n    @askstring input "Adresa / zpet / konec"\n    if (input == "zpet")\n    {\n        if (history.Count > 0)\n            current = history.Pop();\n        else\n            @out "Není kam se vrátit."\n    }\n    else if (input != "konec")\n    {\n        history.Push(current);\n        current = input;\n    }\n} while (input != "konec");' : `Queue<string> queue = new Queue<string>();\nqueue.Enqueue("${NAMES[0]}");\nqueue.Enqueue("${NAMES[1]}");\nqueue.Enqueue("${NAMES[2]}");\nqueue.Enqueue("${NAMES[3]}");\nqueue.Enqueue("${NAMES[4]}");\n\nwhile (queue.Count > 0)\n{\n    string customer = queue.Dequeue();\n    @out $"Obsluhuji: {customer}, ve frontě čeká ještě {queue.Count}"\n}\n@out "Fronta je prázdná."`,
  cx: p => p.s ? ['podminky'] : [],
});
