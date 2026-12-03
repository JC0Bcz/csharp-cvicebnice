// ===================== NETRADIČNÍ ÚLOHY: vymyšlená pravidla, která našeptávač nezná =====================
// Každá varianta má jiná čísla v pravidlech, takže řešení nejde „uhodnout“ podle názvu úlohy.
const NE = t => add(Object.assign(t, { ne: 1 }));

NE({ id: 'n-posloupnost', c: ['cykly', 'podminky'], d: 2, t: 'Podivná posloupnost',
  p: { dv_: [2, 3, 5], q: R(1, 9), m: [2, 3], r: R(1, 7), lim: [500, 1000, 2000] },
  z: p => `Načti počáteční číslo x. Opakuj: když je x dělitelné ${p.dv_}, nové x = x / ${p.dv_} + ${p.q}; jinak nové x = x · ${p.m} − ${p.r}. Každé nové x vypiš. Skonči po 20 krocích, nebo když x klesne na 0 a méně, nebo přeleze ${p.lim}. Nakonec vypiš počet kroků.`,
  ex: p => { let x = 7, s = 0; const o = []; while (s < 20 && x > 0 && x <= p.lim) { x = x % p.dv_ === 0 ? Math.trunc(x / p.dv_) + p.q : x * p.m - p.r; s++; o.push(x); } return `7 → ${o.join(' ')} (kroků: ${s})`; },
  a: p => ['Načti x, kroky = 0', `Dokud kroky < 20 a 0 < x ≤ ${p.lim}:`, `  pokud x mod ${p.dv_} = 0: x = x / ${p.dv_} + ${p.q}, jinak x = x · ${p.m} − ${p.r}`, '  vypiš x, kroky + 1', 'Vypiš kroky'],
  k: p => `@int x "Zadej počáteční číslo"\nint steps = 0;\nwhile (steps < 20 && x > 0 && x <= ${p.lim})\n{\n    if (x % ${p.dv_} == 0)\n        x = x / ${p.dv_} + ${p.q};\n    else\n        x = x * ${p.m} - ${p.r};\n    steps++;\n    @outw x + " "\n}\n@out\n@out $"Kroků: {steps}"`,
});

NE({ id: 'n-kostky', c: ['podminky', 'cykly', 'preddef'], d: 2, t: 'Kostky s domácími pravidly',
  p: { k: [2, 3], tr: [50, 100, 111], s: R(1, 6), n: [3, 5] },
  z: p => `Hra na ${p.n} kol, v každém se hodí třemi kostkami (Random). Body za kolo: tři stejné = <b>${p.tr}</b> bodů; jinak když padne aspoň jedna <b>${p.s}</b>, je kolo za 0; jinak dvě stejné = součet · ${p.k}; jinak prostě součet. Vypiš každý hod, body za kolo a celkový součet.`,
  a: p => ['celkem = 0', `${p.n}× opakuj: hoď a, b, c`, `  trojice → ${p.tr}; obsahuje ${p.s} → 0; dvojice → součet · ${p.k}; jinak součet`, '  vypiš hod a body, přičti k celkem', 'Vypiš celkem'],
  k: p => `Random rnd = new Random();\nint total = 0;\nfor (int round = 1; round <= ${p.n}; round++)\n{\n    int a = rnd.Next(1, 7), b = rnd.Next(1, 7), c = rnd.Next(1, 7);\n    int points;\n    if (a == b && b == c)\n        points = ${p.tr};\n    else if (a == ${p.s} || b == ${p.s} || c == ${p.s})\n        points = 0;\n    else if (a == b || b == c || a == c)\n        points = (a + b + c) * ${p.k};\n    else\n        points = a + b + c;\n    total += points;\n    @out $"Kolo {round}: {a} {b} {c} → {points} b."\n}\n@out $"Celkem: {total} bodů"`,
});

const shiftTxt = (t, k, s) => t.split('').map((ch, i) => ch >= 'a' && ch <= 'z' ? String.fromCharCode(97 + (ch.charCodeAt(0) - 97 + (i * k + s) % 26) % 26) : ch).join('');
NE({ id: 'n-sifra', c: ['retezce', 'cykly', 'podminky'], d: 3, t: 'Šifra s rostoucím posunem',
  p: { k: R(1, 5), s: R(0, 9) },
  z: p => `Načti text a převeď ho na malá písmena. Každé písmeno a–z na indexu i posuň v abecedě o (i · ${p.k} + ${p.s}) mod 26 míst (za z se pokračuje od a). Ostatní znaky (mezery, čísla, diakritika) nech beze změny. Vypiš zašifrovaný text.`,
  ex: p => `ahoj svete → ${shiftTxt('ahoj svete', p.k, p.s)}`,
  a: p => ['Načti text, převeď na malá', 'vysledek = ""', 'Pro i od 0 do délky − 1:', `  pokud je znak a–z: posun = (i · ${p.k} + ${p.s}) mod 26, znak = 'a' + (znak − 'a' + posun) mod 26`, '  přidej znak k výsledku', 'Vypiš výsledek'],
  k: p => `@string text "Zadej text"\ntext = text.ToLower();\nstring result = "";\nfor (int i = 0; i < text.Length; i++)\n{\n    char ch = text[i];\n    if (ch >= 'a' && ch <= 'z')\n    {\n        int shift = (i * ${p.k} + ${p.s}) % 26;\n        ch = (char)('a' + (ch - 'a' + shift) % 26);\n    }\n    result += ch;\n}\n@out result`,
});

NE({ id: 'n-strely', c: ['retezce', 'cykly', 'podminky'], d: 2, t: 'Index výkonu z deníku zápasu',
  p: { a: [5, 10], b: [1, 2], c: [1, 2, 3], dd: [3, 5], e: [2, 4] }, dv: (p, r) => ({ log: Array.from({ length: 14 }, () => r.pick('GSSSBBTSx')).join('') }),
  z: p => `Trenér Dynama si během zápasu píše deník jako řetězec znaků: <code>G</code> gól (+${p.a}), <code>S</code> střela na bránu (+${p.b}), <code>B</code> zblokovaná střela (−${p.c}), <code>T</code> trest (−${p.dd}). Každý gól, který přijde hned po jiném gólu, dá navíc +${p.e}. Velikost písmen nevadí, jiné znaky se nepočítají, ale vypiš jejich počet. Načti deník a vypiš index výkonu.`,
  ex: p => { let s = 0, u = 0, prev = ''; for (const ch of p.log.toUpperCase()) { if (ch === 'G') { s += p.a; if (prev === 'G') s += p.e; } else if (ch === 'S') s += p.b; else if (ch === 'B') s -= p.c; else if (ch === 'T') s -= p.dd; else u++; prev = ch; } return `${p.log} → index ${s}, neznámých znaků ${u}`; },
  a: p => ['Načti deník, převeď na velká', 'skore = 0, nezname = 0, predchozi = mezera', 'Pro každý znak: podle znaku přičti/odečti body', `  G a predchozi = G → navíc +${p.e}`, '  jiný znak → nezname + 1', '  predchozi = znak', 'Vypiš skore a nezname'],
  k: p => `@string log "Zadej deník (G, S, B, T)"\nlog = log.ToUpper();\nint score = 0, unknown = 0;\nchar prev = ' ';\nforeach (char ch in log)\n{\n    switch (ch)\n    {\n        case 'G':\n            score += ${p.a};\n            if (prev == 'G')\n                score += ${p.e};\n            break;\n        case 'S':\n            score += ${p.b};\n            break;\n        case 'B':\n            score -= ${p.c};\n            break;\n        case 'T':\n            score -= ${p.dd};\n            break;\n        default:\n            unknown++;\n            break;\n    }\n    prev = ch;\n}\n@out $"Index výkonu: {score}"\n@out $"Neznámých znaků: {unknown}"`,
});

NE({ id: 'n-soustava', c: ['cykly', 'retezce', 'operatory'], d: 3, t: 'Mimozemská číselná soustava',
  p: { b: R(3, 7), set: ['QWERTYU', 'ZKMPLHO', 'xyzuvwk', 'ABCDEFG'] },
  z: p => `Mimozemšťané počítají v soustavě o základu ${p.b} a jako cifry používají znaky <code>${p.set.slice(0, p.b)}</code> (první znak je nula). Načti nezáporné celé číslo a vypiš, jak ho zapíšou oni. Nulu zapisují jako <code>${p.set[0]}</code>.`,
  ex: p => { const d = p.set.slice(0, p.b); let n = 100, s = ''; do { s = d[n % p.b] + s; n = Math.floor(n / p.b); } while (n > 0); return `100 → ${s}`; },
  a: p => ['Načti n', `cifry = "${p.set.slice(0, p.b)}"`, 'vysledek = ""', 'Opakuj:', `  vysledek = cifry[n mod ${p.b}] + vysledek`, `  n = n / ${p.b}`, 'dokud n > 0', 'Vypiš vysledek'],
  k: p => `@int n "Zadej nezáporné číslo"\nstring digits = "${p.set.slice(0, p.b)}";\nstring result = "";\ndo\n{\n    result = digits[n % ${p.b}] + result;\n    n /= ${p.b};\n} while (n > 0);\n@out result`,
});

NE({ id: 'n-pardubicka', c: ['cykly', 'podminky', 'operatory'], d: 2, t: 'Pardubická čísla',
  p: { k: [3, 4, 7], cmp: ['>', '<'], lo: [10, 100, 300], len: [90, 150] },
  z: p => `Číslo je <b>pardubické</b>, když je jeho ciferný součet dělitelný ${p.k} a zároveň je jeho poslední cifra ${p.cmp === '>' ? 'větší' : 'menší'} než první cifra. Vypiš všechna pardubická čísla od ${p.lo} do ${p.lo + p.len} a jejich počet.`,
  ex: p => { const o = []; for (let n = p.lo; n <= p.lo + p.len; n++) { const d = String(n).split('').map(Number); const s = d.reduce((a, b) => a + b, 0); if (s % p.k === 0 && (p.cmp === '>' ? d[d.length - 1] > d[0] : d[d.length - 1] < d[0])) o.push(n); } return o.slice(0, 8).join(' ') + (o.length > 8 ? ' …' : '') + ` (celkem ${o.length})`; },
  a: p => [`Pro n od ${p.lo} do ${p.lo + p.len}:`, '  ciferný součet: dokud x > 0, přičti x mod 10, x = x / 10', '  první cifra: dělej /10, dokud je číslo ≥ 10', `  pokud součet mod ${p.k} = 0 a poslední ${p.cmp} první: vypiš n, pocet + 1`, 'Vypiš pocet'],
  k: p => `int count = 0;\nfor (int n = ${p.lo}; n <= ${p.lo + p.len}; n++)\n{\n    int digitSum = 0, x = n;\n    while (x > 0)\n    {\n        digitSum += x % 10;\n        x /= 10;\n    }\n    int first = n;\n    while (first >= 10)\n        first /= 10;\n    int last = n % 10;\n    if (digitSum % ${p.k} == 0 && last ${p.cmp} first)\n    {\n        @outw n + " "\n        count++;\n    }\n}\n@out\n@out $"Počet: {count}"`,
});

const shorten = (s, L, F) => s.split(' ').map(w => w.length > L ? w.slice(0, F) + (w.length - F - 1) + w[w.length - 1] : w).join(' ');
NE({ id: 'n-zkracovac', c: ['retezce', 'cykly', 'podminky'], d: 2, t: 'Zkracovač dlouhých slov',
  p: { L: R(5, 8), F: [1, 2] },
  z: p => `Načti větu. Každé slovo delší než ${p.L} znaků nahraď zkratkou: prvn${p.F === 1 ? 'í písmeno' : 'í 2 písmena'} + počet vynechaných písmen + poslední písmeno. Kratší slova nech být. Vypiš novou větu.`,
  ex: p => { const s = 'programovani v jazyce csharp je naprosto zabavne'; return `${s} → ${shorten(s, p.L, p.F)}`; },
  a: p => ['Načti větu a rozděl ji na slova (Split)', 'Pro každé slovo:', `  pokud délka > ${p.L}: přidej prvních ${p.F} + (délka − ${p.F + 1}) + poslední znak`, '  jinak přidej slovo', 'Vypiš výsledek'],
  k: p => `@string sentence "Zadej větu"\nstring[] words = sentence.Split(' ');\nstring result = "";\nforeach (string w in words)\n{\n    if (w.Length > ${p.L})\n        result += w.Substring(0, ${p.F}) + (w.Length - ${p.F + 1}) + w[w.Length - 1] + " ";\n    else\n        result += w + " ";\n}\n@out result.Trim()`,
});

const KEYS = [['W', 'S', 'A', 'D'], ['N', 'J', 'Z', 'V'], ['K', 'L', 'H', 'P'], ['I', 'K', 'J', 'L']];
NE({ id: 'n-robot', c: ['pole', 'cykly', 'podminky', 'retezce'], d: 3, t: 'Robot na kulaté planetě',
  p: { n: R(5, 8), keys: KEYS }, dv: (p, r) => ({ cmd: Array.from({ length: 16 }, () => r.pick(p.keys.join('') + 'X')).join('') }),
  z: p => `Robot stojí na mřížce ${p.n}×${p.n} v levém horním rohu [0, 0]. Příkazy jsou písmena: <code>${p.keys[0]}</code> nahoru, <code>${p.keys[1]}</code> dolů, <code>${p.keys[2]}</code> doleva, <code>${p.keys[3]}</code> doprava (malá i velká), jiné znaky ignoruj. Planeta je kulatá: kdo vyjede z mřížky, objeví se na opačné straně. Načti příkazy a vypiš konečnou pozici a kolikrát robot vstoupil na políčko, kde už předtím byl. Navštívená políčka si pamatuj v poli <code>bool[,]</code>.`,
  ex: p => { let r = 0, c = 0, again = 0; const v = new Set(['0,0']); for (const ch of p.cmd) { const i = p.keys.indexOf(ch); if (i < 0) continue; if (i === 0) r--; else if (i === 1) r++; else if (i === 2) c--; else c++; r = (r + p.n) % p.n; c = (c + p.n) % p.n; if (v.has(r + ',' + c)) again++; else v.add(r + ',' + c); } return `${p.cmd} → pozice [${r}, ${c}], znovu ${again}×`; },
  a: p => ['Načti příkazy, r = 0, s = 0, znovu = 0, navstiveno[0, 0] = true', 'Pro každý znak: podle písmena změň r nebo s, neznámý znak přeskoč', `  r = (r + ${p.n}) mod ${p.n}, s = (s + ${p.n}) mod ${p.n}`, '  pokud navstiveno[r, s]: znovu + 1, jinak ho označ', 'Vypiš pozici a znovu'],
  k: p => `@string commands "Zadej příkazy"\nint n = ${p.n};\nbool[,] visited = new bool[n, n];\nint r = 0, c = 0, again = 0;\nvisited[0, 0] = true;\nforeach (char ch in commands.ToUpper())\n{\n    if (ch == '${p.keys[0]}') r--;\n    else if (ch == '${p.keys[1]}') r++;\n    else if (ch == '${p.keys[2]}') c--;\n    else if (ch == '${p.keys[3]}') c++;\n    else continue;\n    r = (r + n) % n;\n    c = (c + n) % n;\n    if (visited[r, c])\n        again++;\n    else\n        visited[r, c] = true;\n}\n@out $"Pozice: [{r}, {c}]"\n@out $"Znovu na stejném políčku: {again}×"`,
});

NE({ id: 'n-vstupenky', c: ['podminky', 'operatory', 'vstup'], d: 2, t: 'Ceník zimního stadionu',
  p: { b: [120, 150, 180], k: [3, 4, 5], x: [10, 20, 25], y: [20, 30] },
  z: p => `Vstupenka stojí ${p.b} Kč a každá ${p.k}. vstupenka v objednávce je zdarma. O víkendu se ke každé <i>placené</i> vstupence připočítá ${p.y} Kč. Když zápas začíná ve 20 hodin nebo později, celá cena se zlevní o ${p.x} %. Načti počet vstupenek, hodinu začátku a jestli je víkend (a/n) a vypiš, za kolik vstupenek se platí a celkovou cenu.`,
  ex: p => { const n = 7, paid = n - Math.floor(n / p.k); const pr = (paid * p.b + paid * p.y) * (100 - p.x) / 100; return `7 vstupenek, 20 h, víkend → platí se ${paid}, cena ${cz(pr)} Kč`; },
  a: p => ['Načti počet, hodinu, víkend', `placene = počet − počet / ${p.k}`, `cena = placene · ${p.b}`, `pokud víkend: cena += placene · ${p.y}`, `pokud hodina ≥ 20: cena = cena · ${100 - p.x} / 100`, 'Vypiš'],
  k: p => `@int count "Počet vstupenek"\n@int hour "Hodina začátku"\n@string weekend "Je víkend? (a/n)"\nint paid = count - count / ${p.k};\ndouble price = paid * ${p.b};\nif (weekend == "a")\n    price += paid * ${p.y};\nif (hour >= 20)\n    price = price * ${100 - p.x} / 100;\n@out $"Platíš za {paid} vstupenek: {price:F2} Kč"`,
});

NE({ id: 'n-had', c: ['cykly', 'podminky'], d: 2, t: 'Hadí výpis čísel',
  p: { n: R(14, 30), k: [3, 4, 5, 6] },
  z: p => `Vypiš čísla 1 až ${p.n} po řádcích, na každém řádku ${p.k} čísel (poslední může být kratší). Liché řádky (1., 3., …) jdou zleva doprava, sudé pozpátku – čísla se tak vinou jako had.`,
  ex: p => { const o = []; for (let s = 1, r = 0; s <= p.n; s += p.k, r++) { const row = []; for (let i = s; i <= Math.min(s + p.k - 1, p.n); i++) row.push(i); o.push((r % 2 ? row.reverse() : row).join(' ')); } return o.slice(0, 3).join(' / ') + ' / …'; },
  a: p => ['radek = 0', `Pro zacatek od 1 do ${p.n} s krokem ${p.k}:`, `  konec = min(zacatek + ${p.k - 1}, ${p.n})`, '  sudý radek (od 0): vypiš od zacatek do konec, jinak od konec do zacatek', '  odřádkuj, radek + 1'],
  k: p => `int row = 0;\nfor (int start = 1; start <= ${p.n}; start += ${p.k})\n{\n    int end = start + ${p.k - 1};\n    if (end > ${p.n})\n        end = ${p.n};\n    if (row % 2 == 0)\n    {\n        for (int i = start; i <= end; i++)\n        {\n            @outw i + " "\n        }\n    }\n    else\n    {\n        for (int i = end; i >= start; i--)\n        {\n            @outw i + " "\n        }\n    }\n    @out\n    row++;\n}`,
});

const RLEF = [['{run}{ch}', (n, c) => n + c, '4a'], ['{ch}x{run}', (n, c) => c + 'x' + n, 'ax4'], ['[{ch}{run}]', (n, c) => '[' + c + n + ']', '[a4]']];
NE({ id: 'n-komprese', c: ['retezce', 'cykly', 'podminky'], d: 3, t: 'Komprese opakování',
  p: { t: [2, 3, 4], f: RLEF },
  z: p => `Načti text. Každý úsek stejných znaků jdoucích za sebou, který je dlouhý aspoň ${p.t}, zapiš zkráceně ve tvaru <code>${p.f[2]}</code> (pro „aaaa“). Kratší úseky opiš beze změny. Vypiš zkomprimovaný text a o kolik znaků je kratší.`,
  ex: p => { const s = 'aaabccccdddddeff'; let o = ''; for (let i = 0; i < s.length;) { let j = i; while (j < s.length && s[j] === s[i]) j++; o += j - i >= p.t ? p.f[1](j - i, s[i]) : s.slice(i, j); i = j; } return `${s} → ${o}`; },
  a: p => ['Načti text, vysledek = "", i = 0', 'Dokud i < délka:', '  j = i; dokud text[j] = text[i]: j + 1', '  delka = j − i', `  pokud delka ≥ ${p.t}: přidej zkratku, jinak přidej úsek`, '  i = j', 'Vypiš výsledek a rozdíl délek'],
  k: p => `@string text "Zadej text"\nstring result = "";\nint i = 0;\nwhile (i < text.Length)\n{\n    int j = i;\n    while (j < text.Length && text[j] == text[i])\n        j++;\n    int run = j - i;\n    if (run >= ${p.t})\n        result += $"${p.f[0].replace('{ch}', '{text[i]}')}";\n    else\n        result += text.Substring(i, run);\n    i = j;\n}\n@out result\n@out $"Ušetřeno znaků: {text.Length - result.Length}"`,
});

NE({ id: 'n-operatory', c: ['metody', 'podminky'], d: 2, t: 'Vymyšlené operátory',
  p: { p: R(2, 4), q: R(1, 3), r: R(1, 9), s: R(2, 5) },
  z: p => `Na planetě Ledská platí dva vlastní operátory: <b>a ⊕ b = a · ${p.p} + b · ${p.q} − ${p.r}</b> a <b>a ⊗ b</b>, které je (a − b) · ${p.s}, když a &gt; b, jinak (b − a) + ${p.s}. Napiš metody <code>Plus(int a, int b)</code> a <code>Krat(int a, int b)</code>. Načti x, y, z a vypiš (x ⊕ y) ⊗ z a x ⊕ (y ⊗ z).`,
  ex: p => { const P = (a, b) => a * p.p + b * p.q - p.r, K = (a, b) => a > b ? (a - b) * p.s : (b - a) + p.s; return `x = 4, y = 2, z = 9 → ${K(P(4, 2), 9)} a ${P(4, K(2, 9))}`; },
  a: p => [`Plus(a, b): vrať a · ${p.p} + b · ${p.q} − ${p.r}`, `Krat(a, b): pokud a > b vrať (a − b) · ${p.s}, jinak (b − a) + ${p.s}`, 'Načti x, y, z', 'Vypiš Krat(Plus(x, y), z) a Plus(x, Krat(y, z))'],
  m: p => `static int Plus(int a, int b)\n{\n    return a * ${p.p} + b * ${p.q} - ${p.r};\n}\n\nstatic int Krat(int a, int b)\n{\n    if (a > b)\n        return (a - b) * ${p.s};\n    return (b - a) + ${p.s};\n}`,
  k: () => `@int x "Zadej x"\n@int y "Zadej y"\n@int z "Zadej z"\n@out $"(x ⊕ y) ⊗ z = {Krat(Plus(x, y), z)}"\n@out $"x ⊕ (y ⊗ z) = {Plus(x, Krat(y, z))}"`,
});

NE({ id: 'n-ochlazeni', c: ['pole', 'cykly', 'podminky'], d: 2, t: 'Nejdelší ochlazování',
  p: { d: [1, 2, 3] }, dv: (p, r) => ({ data: r.arr(14, -6, 12) }),
  z: p => `Teploty za dva týdny: <code>${lit(p.data)}</code>. Ulož je do pole a najdi nejdelší úsek dní, kdy byl každý den chladnější než předchozí aspoň o ${p.d} °C. Vypiš jeho délku (počet dní) a index, kde začíná.`,
  ex: p => { let best = 1, bs = 0, len = 1, st = 0; for (let i = 1; i < p.data.length; i++) { if (p.data[i - 1] - p.data[i] >= p.d) len++; else { len = 1; st = i; } if (len > best) { best = len; bs = st; } } return `${best} dní od indexu ${bs}`; },
  a: p => ['nejlepsi = 1, zacNej = 0, delka = 1, zac = 0', 'Pro i od 1:', `  pokud t[i − 1] − t[i] ≥ ${p.d}: delka + 1, jinak delka = 1, zac = i`, '  pokud delka > nejlepsi: ulož delka a zac', 'Vypiš'],
  k: p => `int[] temps = ${lit(p.data)};\nint best = 1, bestStart = 0, len = 1, start = 0;\nfor (int i = 1; i < temps.Length; i++)\n{\n    if (temps[i - 1] - temps[i] >= ${p.d})\n    {\n        len++;\n    }\n    else\n    {\n        len = 1;\n        start = i;\n    }\n    if (len > best)\n    {\n        best = len;\n        bestStart = start;\n    }\n}\n@out $"Nejdelší ochlazování: {best} dní od indexu {bestStart}"`,
});

NE({ id: 'n-mince', c: ['pole', 'cykly', 'podminky'], d: 2, t: 'Měna z jiného světa',
  p: { coins: [[40, 15, 7, 3, 1], [25, 9, 4, 1], [30, 12, 5, 1], [50, 20, 6, 2, 1]], name: ['dukátků', 'ledňáků', 'žetonů'] },
  z: p => `V jedné hře se platí mincemi v hodnotách ${p.coins.join(', ')} ${p.name}. Načti částku a vyplať ji „hladově“: vždy co nejvíc největších mincí, pak menších. Vypiš, kolik kterých mincí to bude, a celkový počet mincí. <i>Bonus: najdi částku, kde hladový postup nedá nejmenší počet mincí.</i>`,
  ex: p => { let a = 99; const o = []; for (const c of p.coins) { const n = Math.floor(a / c); a %= c; if (n) o.push(`${n}× ${c}`); } return '99 → ' + o.join(', '); },
  a: () => ['Načti částku, mince seřazené od největší', 'Pro každou minci: kusy = částka / mince, částka = částka mod mince', '  pokud kusy > 0, vypiš je a přičti k celkem', 'Vypiš celkem'],
  k: p => `int[] coins = ${lit(p.coins)};\n@int amount "Zadej částku"\nint total = 0;\nforeach (int c in coins)\n{\n    int pieces = amount / c;\n    amount %= c;\n    if (pieces > 0)\n    {\n        @out $"{pieces}× {c} ${p.name}"\n        total += pieces;\n    }\n}\n@out $"Celkem mincí: {total}"`,
});

const PWR = [
  [L => `mít aspoň ${L} znaků`, L => `password.Length < ${L}`, [8, 10, 12]],
  [K => `obsahovat aspoň ${K} číslice`, K => `digits < ${K}`, [2, 3]],
  [() => 'obsahovat velké písmeno', () => 'uppers == 0', [0]],
  [X => `neobsahovat písmeno ${X} (ani velké)`, X => `password.ToLower().Contains('${X}')`, ['e', 'a', 'o', 'r']],
  [() => 'nezačínat číslicí', () => 'password.Length > 0 && char.IsDigit(password[0])', [0]],
  [V => `mít nejvýš ${V} samohlásky`, V => `vowels > ${V}`, [2, 3]],
];
NE({ id: 'n-heslo', c: ['retezce', 'cykly', 'podminky'], d: 3, t: 'Heslo podle firemních pravidel',
  p: {}, dv: (p, r) => { const idx = r.shuffle([0, 1, 2, 3, 4, 5]).slice(0, 4).sort(); return { rules: idx.map(i => [i, r.pick(PWR[i][2])]) }; },
  z: p => `Firma má pro hesla pravidla – heslo musí: ${p.rules.map(([i, v]) => PWR[i][0](v)).join('; ')}. Načítej hesla, dokud uživatel nezadá platné. U neplatného vypiš <b>všechna</b> porušená pravidla.`,
  a: p => ['Opakuj:', '  načti heslo, spočítej potřebné údaje v jednom průchodu', ...p.rules.map(([i, v]) => '  pokud nesplňuje „' + PWR[i][0](v) + '“ → vypiš chybu'), 'dokud jsou chyby', 'Vypiš „Heslo přijato“'],
  k: p => { const need = p.rules.map(x => x[0]); const cnt = [need.includes(1) && 'digits', need.includes(2) && 'uppers', need.includes(5) && 'vowels'].filter(Boolean);
    const loop = cnt.length ? `\n    ${cnt.map(c => `int ${c} = 0`).join(', ').replace(/, int /g, ', ')};\n    foreach (char ch in password)\n    {\n${need.includes(1) ? '        if (char.IsDigit(ch))\n            digits++;\n' : ''}${need.includes(2) ? '        if (char.IsUpper(ch))\n            uppers++;\n' : ''}${need.includes(5) ? '        if ("aeiouyáéíóúůý".Contains(char.ToLower(ch)))\n            vowels++;\n' : ''}    }` : '';
    return `bool ok;\nstring password;\ndo\n{\n    @askstring password "Zadej heslo"\n    ok = true;${loop}\n${p.rules.map(([i, v]) => `    if (${PWR[i][1](v)})\n    {\n        @out "Heslo musí: ${PWR[i][0](v)}"\n        ok = false;\n    }`).join('\n')}\n} while (!ok);\n@out "Heslo přijato."`; },
});
