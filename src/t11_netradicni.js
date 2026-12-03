// ===================== NETRADIČNÍ ÚLOHY: vymyšlená pravidla, která našeptávač nezná =====================
// Reálné situace s konkrétními pravidly (čísla se mění podle varianty) – našeptávač je nezná nazpaměť.
const NE = t => add(Object.assign(t, { ne: 1 }));


NE({ id: 'n-kostky', c: ['podminky', 'cykly', 'preddef'], d: 2, t: 'Kostky s domácími pravidly',
  p: { k: [2, 3], tr: [50, 100, 111], s: R(1, 6), n: [3, 5] },
  z: p => `Hra na ${p.n} kol, v každém se hodí třemi kostkami (Random). Body za kolo: tři stejné = <b>${p.tr}</b> bodů; jinak když padne aspoň jedna <b>${p.s}</b>, je kolo za 0; jinak dvě stejné = součet · ${p.k}; jinak prostě součet. Vypiš každý hod, body za kolo a celkový součet.`,
  a: p => ['celkem = 0', `${p.n}× opakuj: hoď a, b, c`, `  trojice → ${p.tr}; obsahuje ${p.s} → 0; dvojice → součet · ${p.k}; jinak součet`, '  vypiš hod a body, přičti k celkem', 'Vypiš celkem'],
  k: p => `Random rnd = new Random();\nint total = 0;\nfor (int round = 1; round <= ${p.n}; round++)\n{\n    int a = rnd.Next(1, 7), b = rnd.Next(1, 7), c = rnd.Next(1, 7);\n    int points;\n    if (a == b && b == c)\n        points = ${p.tr};\n    else if (a == ${p.s} || b == ${p.s} || c == ${p.s})\n        points = 0;\n    else if (a == b || b == c || a == c)\n        points = (a + b + c) * ${p.k};\n    else\n        points = a + b + c;\n    total += points;\n    @out $"Kolo {round}: {a} {b} {c} → {points} b."\n}\n@out $"Celkem: {total} bodů"`,
});


NE({ id: 'n-strely', c: ['retezce', 'cykly', 'podminky'], d: 2, t: 'Index výkonu z deníku zápasu',
  p: { a: [5, 10], b: [1, 2], c: [1, 2, 3], dd: [3, 5], e: [2, 4] }, dv: (p, r) => ({ log: Array.from({ length: 14 }, () => r.pick('GSSSBBTSx')).join('') }),
  z: p => `Trenér Dynama si během zápasu píše deník jako řetězec znaků: <code>G</code> gól (+${p.a}), <code>S</code> střela na bránu (+${p.b}), <code>B</code> zblokovaná střela (−${p.c}), <code>T</code> trest (−${p.dd}). Každý gól, který přijde hned po jiném gólu, dá navíc +${p.e}. Velikost písmen nevadí, jiné znaky se nepočítají, ale vypiš jejich počet. Načti deník a vypiš index výkonu.`,
  ex: p => { let s = 0, u = 0, prev = ''; for (const ch of p.log.toUpperCase()) { if (ch === 'G') { s += p.a; if (prev === 'G') s += p.e; } else if (ch === 'S') s += p.b; else if (ch === 'B') s -= p.c; else if (ch === 'T') s -= p.dd; else u++; prev = ch; } return `${p.log} → index ${s}, neznámých znaků ${u}`; },
  a: p => ['Načti deník, převeď na velká', 'skore = 0, nezname = 0, predchozi = mezera', 'Pro každý znak: podle znaku přičti/odečti body', `  G a predchozi = G → navíc +${p.e}`, '  jiný znak → nezname + 1', '  predchozi = znak', 'Vypiš skore a nezname'],
  k: p => `@string log "Zadej deník (G, S, B, T)"\nlog = log.ToUpper();\nint score = 0, unknown = 0;\nchar prev = ' ';\nforeach (char ch in log)\n{\n    switch (ch)\n    {\n        case 'G':\n            score += ${p.a};\n            if (prev == 'G')\n                score += ${p.e};\n            break;\n        case 'S':\n            score += ${p.b};\n            break;\n        case 'B':\n            score -= ${p.c};\n            break;\n        case 'T':\n            score -= ${p.dd};\n            break;\n        default:\n            unknown++;\n            break;\n    }\n    prev = ch;\n}\n@out $"Index výkonu: {score}"\n@out $"Neznámých znaků: {unknown}"`,
});



const shorten = (s, L, F) => s.split(' ').map(w => w.length > L ? w.slice(0, F) + (w.length - F - 1) + w[w.length - 1] : w).join(' ');
NE({ id: 'n-zkracovac', c: ['retezce', 'cykly', 'podminky'], d: 2, t: 'Zkracovač dlouhých slov',
  p: { L: R(5, 8), F: [1, 2] },
  z: p => `Načti větu. Každé slovo delší než ${p.L} znaků nahraď zkratkou: prvn${p.F === 1 ? 'í písmeno' : 'í 2 písmena'} + počet vynechaných písmen + poslední písmeno. Kratší slova nech být. Vypiš novou větu.`,
  ex: p => { const s = 'programovani v jazyce csharp je naprosto zabavne'; return `${s} → ${shorten(s, p.L, p.F)}`; },
  a: p => ['Načti větu a rozděl ji na slova (Split)', 'Pro každé slovo:', `  pokud délka > ${p.L}: přidej prvních ${p.F} + (délka − ${p.F + 1}) + poslední znak`, '  jinak přidej slovo', 'Vypiš výsledek'],
  k: p => `@string sentence "Zadej větu"\nstring[] words = sentence.Split(' ');\nstring result = "";\nforeach (string w in words)\n{\n    if (w.Length > ${p.L})\n        result += w.Substring(0, ${p.F}) + (w.Length - ${p.F + 1}) + w[w.Length - 1] + " ";\n    else\n        result += w + " ";\n}\n@out result.Trim()`,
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


NE({ id: 'n-ochlazeni', c: ['pole', 'cykly', 'podminky'], d: 2, t: 'Nejdelší ochlazování',
  p: { d: [1, 2, 3] }, dv: (p, r) => ({ data: r.arr(14, -6, 12) }),
  z: p => `Teploty za dva týdny: <code>${lit(p.data)}</code>. Ulož je do pole a najdi nejdelší úsek dní, kdy byl každý den chladnější než předchozí aspoň o ${p.d} °C. Vypiš jeho délku (počet dní) a index, kde začíná.`,
  ex: p => { let best = 1, bs = 0, len = 1, st = 0; for (let i = 1; i < p.data.length; i++) { if (p.data[i - 1] - p.data[i] >= p.d) len++; else { len = 1; st = i; } if (len > best) { best = len; bs = st; } } return `${best} dní od indexu ${bs}`; },
  a: p => ['nejlepsi = 1, zacNej = 0, delka = 1, zac = 0', 'Pro i od 1:', `  pokud t[i − 1] − t[i] ≥ ${p.d}: delka + 1, jinak delka = 1, zac = i`, '  pokud delka > nejlepsi: ulož delka a zac', 'Vypiš'],
  k: p => `int[] temps = ${lit(p.data)};\nint best = 1, bestStart = 0, len = 1, start = 0;\nfor (int i = 1; i < temps.Length; i++)\n{\n    if (temps[i - 1] - temps[i] >= ${p.d})\n    {\n        len++;\n    }\n    else\n    {\n        len = 1;\n        start = i;\n    }\n    if (len > best)\n    {\n        best = len;\n        bestStart = start;\n    }\n}\n@out $"Nejdelší ochlazování: {best} dní od indexu {bestStart}"`,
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

// ---------- další reálné situace ----------
const KEYS = [['W', 'S', 'A', 'D'], ['N', 'J', 'Z', 'V'], ['I', 'K', 'J', 'L']];
const tm = x => `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`;

NE({ id: 'n-parkoviste', c: ['podminky', 'operatory'], d: 2, t: 'Parkoviště u stadionu',
  p: { f: [15, 30, 60], h: [20, 30, 40], s: [150, 200, 300] },
  z: p => `Na parkovišti je prvních ${p.f} minut zdarma. Kdo stojí déle, platí ${p.h} Kč za každou <i>započatou</i> hodinu celé doby stání, ale za den nejvýš ${p.s} Kč. Načti čas příjezdu a odjezdu (hodiny a minuty, stejný den) a vypiš dobu stání a cenu. Když je odjezd dřív než příjezd, vypiš chybu.`,
  ex: p => { const m = 21 * 60 + 5 - (17 * 60 + 40); return `17:40 → 21:05 = 3 h 25 min → ${Math.min(Math.ceil(m / 60) * p.h, p.s)} Kč`; },
  a: p => ['Načti příjezd a odjezd', 'minuty = odjezd − příjezd (v minutách)', 'Pokud minuty < 0: chyba', `Pokud minuty ≤ ${p.f}: cena 0`, `jinak hodiny = (minuty + 59) / 60, cena = min(hodiny · ${p.h}, ${p.s})`, 'Vypiš'],
  k: p => `@int h1 "Příjezd – hodiny"\n@int m1 "Příjezd – minuty"\n@int h2 "Odjezd – hodiny"\n@int m2 "Odjezd – minuty"\nint minutes = h2 * 60 + m2 - (h1 * 60 + m1);\nif (minutes < 0)\n{\n    @err "Odjezd nemůže být dřív než příjezd."\n}\nelse\n{\n    int price = 0;\n    if (minutes > ${p.f})\n    {\n        int hours = (minutes + 59) / 60;\n        price = hours * ${p.h};\n        if (price > ${p.s})\n            price = ${p.s};\n    }\n    @out $"Stání {minutes / 60} h {minutes % 60} min, cena {price} Kč"\n}`,
});

NE({ id: 'n-knihovna', c: ['podminky', 'operatory'], d: 1, t: 'Pokuta v knihovně',
  p: { d: [21, 28, 30], pp: [2, 3, 5], cap: [100, 150, 200] },
  z: p => `Kniha se půjčuje na ${p.d} dní. Za každý den po termínu je pokuta ${p.pp} Kč, od 8. dne zpoždění už ${2 * p.pp} Kč za den. Pokuta může být nejvýš ${p.cap} Kč. Načti, kolik dní má čtenář knihu doma, a vypiš počet dní zpoždění a pokutu.`,
  ex: p => { const l = 40 - p.d; const f = l <= 0 ? 0 : Math.min(l <= 7 ? l * p.pp : 7 * p.pp + (l - 7) * 2 * p.pp, p.cap); return `40 dní → zpoždění ${Math.max(l, 0)} dní, pokuta ${f} Kč`; },
  a: p => ['Načti dny', `zpozdeni = dny − ${p.d}`, `Pokud zpozdeni ≤ 7: pokuta = zpozdeni · ${p.pp}`, `jinak pokuta = 7 · ${p.pp} + (zpozdeni − 7) · ${2 * p.pp}`, `pokuta = min(pokuta, ${p.cap}); záporné zpoždění = 0`, 'Vypiš'],
  k: p => `@int days "Kolik dní máš knihu"\nint late = days - ${p.d};\nint fine = 0;\nif (late > 0)\n{\n    if (late <= 7)\n        fine = late * ${p.pp};\n    else\n        fine = 7 * ${p.pp} + (late - 7) * ${2 * p.pp};\n    if (fine > ${p.cap})\n        fine = ${p.cap};\n}\nelse\n{\n    late = 0;\n}\n@out $"Zpoždění: {late} dní, pokuta: {fine} Kč"`,
});

NE({ id: 'n-tarif', c: ['podminky', 'operatory'], d: 2, t: 'Vyúčtování mobilního tarifu',
  p: { pa: [299, 399, 499], vm: [100, 200, 300], gb: [2, 5, 10], am: [1.5, 2, 3], bg: [50, 80, 100] },
  z: p => `Tarif stojí ${p.pa} Kč měsíčně a obsahuje ${p.vm} minut a ${p.gb} GB dat (1 GB = 1024 MB). Každá minuta navíc stojí ${czn(p.am)} Kč a každý <i>započatý</i> GB navíc ${p.bg} Kč. Načti provolané minuty a spotřebovaná data v MB a vypiš cenu za měsíc. Když vyjde víc než 1,5× cena tarifu, doporuč vyšší tarif.`,
  ex: p => { const mi = p.vm + 37, mb = p.gb * 1024 + 1500; const pr = p.pa + 37 * p.am + Math.ceil(1500 / 1024) * p.bg; return `${mi} min, ${mb} MB → ${cz(pr)} Kč`; },
  a: p => [`cena = ${p.pa}`, `Pokud minuty > ${p.vm}: cena += (minuty − ${p.vm}) · ${czn(p.am)}`, `navic = MB − ${p.gb} · 1024; pokud > 0: cena += zaokrouhli navic / 1024 nahoru · ${p.bg}`, 'Vypiš cenu, případně doporučení'],
  k: p => `@int minutes "Provolané minuty"\n@int mb "Data v MB"\ndouble price = ${p.pa};\nif (minutes > ${p.vm})\n    price += (minutes - ${p.vm}) * ${p.am};\nint extraMb = mb - ${p.gb} * 1024;\nif (extraMb > 0)\n    price += (extraMb + 1023) / 1024 * ${p.bg};\n@out $"Za měsíc zaplatíš {price:F2} Kč"\nif (price > ${p.pa} * 1.5)\n{\n    @out "Vyplatí se ti vyšší tarif."\n}`,
});

NE({ id: 'n-elektrina', c: ['podminky', 'operatory'], d: 2, t: 'Účet za elektřinu v pásmech',
  p: { a: [100, 150], b: [300, 400], x: [4.2, 4.8], y: [5.6, 6.1], c3: [7.3, 7.9], st: [120, 150] },
  z: p => `Dodavatel účtuje stálý plat ${p.st} Kč měsíčně. Prvních ${p.a} kWh stojí ${czn(p.x)} Kč/kWh, spotřeba od ${p.a} do ${p.b} kWh stojí ${czn(p.y)} Kč/kWh a všechno nad ${p.b} kWh ${czn(p.c3)} Kč/kWh. Načti měsíční spotřebu a vypiš cenu i průměrnou cenu za 1 kWh.`,
  ex: p => { const k = 450; const pr = p.st + p.a * p.x + (Math.min(k, p.b) - p.a) * p.y + Math.max(0, k - p.b) * p.c3; return `450 kWh → ${cz(pr)} Kč`; },
  a: p => [`cena = ${p.st}`, `kWh ≤ ${p.a}: cena += kWh · ${czn(p.x)}`, `kWh ≤ ${p.b}: cena += ${p.a} · ${czn(p.x)} + (kWh − ${p.a}) · ${czn(p.y)}`, `jinak přidej i (kWh − ${p.b}) · ${czn(p.c3)}`, 'Vypiš cenu a cena / kWh'],
  k: p => `@double kwh "Spotřeba v kWh"\ndouble price = ${p.st};\nif (kwh <= ${p.a})\n    price += kwh * ${p.x};\nelse if (kwh <= ${p.b})\n    price += ${p.a} * ${p.x} + (kwh - ${p.a}) * ${p.y};\nelse\n    price += ${p.a} * ${p.x} + (${p.b} - ${p.a}) * ${p.y} + (kwh - ${p.b}) * ${p.c3};\n@out $"Za měsíc: {price:F2} Kč"\n@out $"Průměrně: {price / kwh:F2} Kč za kWh"`,
});

NE({ id: 'n-test', c: ['podminky', 'operatory', 'vstup'], d: 1, t: 'Známka z písemky',
  p: { m: [40, 50, 60], sc: [[90, 75, 50, 30], [88, 70, 55, 40], [85, 70, 50, 35]], b: [2, 3, 5] },
  z: p => `Písemka má ${p.m} bodů a bonusovou úlohu za ${p.b} ${p.b < 5 ? 'body' : 'bodů'} (víc než ${p.m} bodů ale mít nejde). Známky podle procent: od ${p.sc[0]} % jednička, od ${p.sc[1]} % dvojka, od ${p.sc[2]} % trojka, od ${p.sc[3]} % čtyřka, jinak pětka. Načti body a jestli má žák bonus (a/n) a vypiš body, procenta a známku.`,
  a: p => ['Načti body a bonus', `Bonus → body + ${p.b}, nejvýš ${p.m}`, `procenta = body · 100 / ${p.m}`, `Podle hranic ${p.sc.join(', ')} urči známku`, 'Vypiš'],
  k: p => `@int points "Body z písemky"\n@string bonus "Bonusová úloha? (a/n)"\nif (bonus == "a")\n    points += ${p.b};\nif (points > ${p.m})\n    points = ${p.m};\ndouble percent = points * 100.0 / ${p.m};\nint grade;\nif (percent >= ${p.sc[0]})\n    grade = 1;\nelse if (percent >= ${p.sc[1]})\n    grade = 2;\nelse if (percent >= ${p.sc[2]})\n    grade = 3;\nelse if (percent >= ${p.sc[3]})\n    grade = 4;\nelse\n    grade = 5;\n@out $"{points} b. = {percent:F1} % → známka {grade}"`,
});

NE({ id: 'n-sezona', c: ['pole', 'cykly', 'podminky'], d: 2, t: 'Body Dynama za část sezony',
  p: { pts: [[3, 2, 1], [2, 2, 1]] }, dv: (p, r) => { const a = [], b = [], o = []; for (let i = 0; i < 12; i++) { let x = r.int(0, 6), y = r.int(0, 6), ot = false; if (x === y) { ot = true; r.int(0, 1) ? x++ : y++; } a.push(x); b.push(y); o.push(ot); } return { gf: a, ga: b, ot: o }; },
  z: p => `Výsledky Dynama: vstřelené góly <code>${lit(p.gf)}</code>, obdržené <code>${lit(p.ga)}</code> a jestli zápas skončil v prodloužení <code>${lit(p.ot)}</code>. Body: výhra v základní době ${p.pts[0]}, výhra v prodloužení ${p.pts[1]}, prohra v prodloužení ${p.pts[2]}, prohra 0. Vypiš celkové body, skóre a nejdelší sérii výher za sebou.`,
  ex: p => { let pt = 0, s = 0, b = 0; p.gf.forEach((g, i) => { const w = g > p.ga[i]; pt += w ? (p.ot[i] ? p.pts[1] : p.pts[0]) : (p.ot[i] ? p.pts[2] : 0); s = w ? s + 1 : 0; b = Math.max(b, s); }); return `${pt} bodů, skóre ${sum(p.gf)}:${sum(p.ga)}, nejdelší série ${b}`; },
  a: p => ['body = 0, serie = 0, nejdelsi = 0', 'Pro každý zápas: vyhra = góly > obdržené', `  přičti body podle výhry a prodloužení (${p.pts.join('/')}/0)`, '  výhra → serie + 1 a ulož maximum, jinak serie = 0', '  sčítej skóre', 'Vypiš'],
  k: p => `int[] scored = ${lit(p.gf)};\nint[] conceded = ${lit(p.ga)};\nbool[] overtime = ${lit(p.ot)};\nint points = 0, streak = 0, best = 0, goalsFor = 0, goalsAgainst = 0;\nfor (int i = 0; i < scored.Length; i++)\n{\n    bool win = scored[i] > conceded[i];\n    if (win && !overtime[i])\n        points += ${p.pts[0]};\n    else if (win)\n        points += ${p.pts[1]};\n    else if (overtime[i])\n        points += ${p.pts[2]};\n    if (win)\n    {\n        streak++;\n        if (streak > best)\n            best = streak;\n    }\n    else\n    {\n        streak = 0;\n    }\n    goalsFor += scored[i];\n    goalsAgainst += conceded[i];\n}\n@out $"Body: {points}, skóre {goalsFor}:{goalsAgainst}"\n@out $"Nejdelší série výher: {best}"`,
});

NE({ id: 'n-rozhodci', c: ['pole', 'cykly', 'preddef'], d: 2, t: 'Hodnocení rozhodčích',
  p: { n: [5, 7], k: [1, 2], sp: ['skoky na lyžích', 'krasobruslení', 'skoky do vody'] }, dv: (p, r) => ({ data: r.arr(p.n, 30, 40).map(x => x / 2) }),
  z: p => `Ve sportu ${p.sp} hodnotí ${p.n} rozhodčích. Aby jeden nemohl výsledek ovlivnit, ${p.k === 1 ? 'nejvyšší a nejnižší známka se škrtá' : 'škrtají se dvě nejvyšší a dvě nejnižší známky'}. Známky: <code>${lit(p.data.map(x => String(x)))}</code>. Seřaď pole (<code>Array.Sort</code>), sečti zbylé známky a vypiš součet a průměr.`,
  ex: p => { const s = p.data.slice().sort((a, b) => a - b).slice(p.k, p.n - p.k); return `započítá se ${s.join(', ')} → součet ${czn(sum(s))}`; },
  a: p => ['Seřaď známky', `Sečti prvky od indexu ${p.k} do délka − ${p.k + 1}`, `prumer = soucet / (délka − ${2 * p.k})`, 'Vypiš'],
  k: p => `double[] scores = ${lit(p.data.map(x => String(x)))};\nArray.Sort(scores);\ndouble total = 0;\nfor (int i = ${p.k}; i < scores.Length - ${p.k}; i++)\n    total += scores[i];\n@out $"Započítaný součet: {total:F1}"\n@out $"Průměr: {total / (scores.Length - ${2 * p.k}):F2}"`,
});

NE({ id: 'n-uctenka', c: ['pole', 'cykly', 'podminky', 'preddef'], d: 2, t: 'DPH na účtence',
  p: {}, dv: (p, r) => { const n = r.int(5, 7); return { pr: Array.from({ length: n }, () => r.int(19, 299) + 0.9), rt: Array.from({ length: n }, () => r.pick([12, 21])) }; },
  z: p => `Na účtence jsou ceny s DPH <code>${lit(p.pr.map(x => x.toFixed(1)))}</code> a jejich sazby DPH v procentech <code>${lit(p.rt)}</code>. DPH obsažená v ceně = cena · sazba / (100 + sazba). Vypiš celkovou cenu, kolik DPH se zaplatilo zvlášť v sazbě 12 % a 21 % a kolik se platí hotově (zaokrouhleno na celé koruny).`,
  ex: p => { let t = 0, a = 0, b = 0; p.pr.forEach((x, i) => { t += x; const v = x * p.rt[i] / (100 + p.rt[i]); p.rt[i] === 12 ? a += v : b += v; }); return `celkem ${cz(t)} Kč, DPH 12 %: ${cz(a)}, DPH 21 %: ${cz(b)}`; },
  a: () => ['celkem = 0, dph12 = 0, dph21 = 0', 'Pro každou položku: celkem += cena', '  dph = cena · sazba / (100 + sazba), přičti ke správné sazbě', 'Vypiš celkem, obě DPH a zaokrouhlené celkem'],
  k: p => `double[] prices = ${lit(p.pr.map(x => x.toFixed(1)))};\nint[] rates = ${lit(p.rt)};\ndouble total = 0, vat12 = 0, vat21 = 0;\nfor (int i = 0; i < prices.Length; i++)\n{\n    total += prices[i];\n    double vat = prices[i] * rates[i] / (100 + rates[i]);\n    if (rates[i] == 12)\n        vat12 += vat;\n    else\n        vat21 += vat;\n}\n@out $"Celkem: {total:F2} Kč"\n@out $"DPH 12 %: {vat12:F2} Kč, DPH 21 %: {vat21:F2} Kč"\n@out $"Hotově: {Math.Round(total)} Kč"`,
});

NE({ id: 'n-kino', c: ['pole', 'cykly', 'podminky', 'retezce'], d: 3, t: 'Volná místa v kině vedle sebe',
  p: { rows: [6, 8], seats: [8, 10], mid: [0, 1] }, dv: (p, r) => ({ hall: Array.from({ length: p.rows }, () => Array.from({ length: p.seats }, () => r.int(0, 99) < 55 ? 'X' : '.').join('')) }),
  z: p => `Obsazenost sálu je v poli řetězců (řada 1 je u plátna, X = obsazeno, . = volno): <code>${slit(p.hall)}</code>. Načti, kolik lidí jde spolu, a najdi jim místa vedle sebe v jedné řadě. Řady procházej ${p.mid ? 'od prostřední ven (prostřední, o jednu blíž, o jednu dál, …)' : 'od zadní řady dopředu'} a v řadě zleva. Vypiš řadu a čísla sedadel, nebo že to nejde.`,
  a: p => ['Načti k', p.mid ? 'Pro d od 0: r = střed + (d sudé ? d / 2 : −(d / 2 + 1))' : 'Pro r od poslední řady k první:', '  run = 0; pro každé sedadlo: volné → run + 1, jinak run = 0', '  když run = k: místa jsou s − k + 1 … s, konec hledání', 'Vypiš výsledek'],
  k: p => { const head = p.mid ? `for (int d = 0; d < hall.Length && foundRow == -1; d++)\n{\n    int r = hall.Length / 2 + (d % 2 == 0 ? d / 2 : -(d / 2 + 1));` : `for (int r = hall.Length - 1; r >= 0 && foundRow == -1; r--)\n{`;
    return `string[] hall = ${slit(p.hall)};\n@int k "Kolik lidí jde spolu"\nint foundRow = -1, foundSeat = -1;\n${head}\n    int run = 0;\n    for (int s = 0; s < hall[r].Length; s++)\n    {\n        if (hall[r][s] == '.')\n            run++;\n        else\n            run = 0;\n        if (run == k)\n        {\n            foundRow = r;\n            foundSeat = s - k + 1;\n            break;\n        }\n    }\n}\nif (foundRow == -1)\n{\n    @out "Tolik míst vedle sebe není volných."\n}\nelse\n{\n    @out $"Řada {foundRow + 1}, sedadla {foundSeat + 1}–{foundSeat + k}"\n}`; },
});

NE({ id: 'n-autobus', c: ['cykly', 'podminky'], d: 2, t: 'Příští spoje autobusu',
  p: { first: [[4, 55], [5, 10], [5, 25]], iv: [12, 15, 20], last: [22, 23] },
  z: p => `Autobus jezdí od ${tm(p.first[0] * 60 + p.first[1])} každých ${p.iv} minut, poslední spoj nejpozději ve ${p.last}:00. O víkendu je interval dvojnásobný. Načti aktuální čas a jestli je víkend (a/n) a vypiš nejbližší 3 spoje (nebo méně, pokud už víc nejede).`,
  ex: p => { let t = p.first[0] * 60 + p.first[1]; const o = []; while (t <= p.last * 60 && o.length < 3) { if (t >= 7 * 60 + 40) o.push(tm(t)); t += p.iv; } return `všední den 7:40 → ${o.join(', ')}`; },
  a: p => ['Načti čas a víkend, ted = h · 60 + m', `interval = ${p.iv}, o víkendu · 2`, `spoj = ${p.first[0]} · 60 + ${p.first[1]}, vypsano = 0`, `Dokud spoj ≤ ${p.last} · 60 a vypsano < 3: když spoj ≥ ted, vypiš ho; spoj += interval`, 'Nic nevypsáno → „Dnes už nic nejede“'],
  k: p => `@int h "Teď – hodiny"\n@int m "Teď – minuty"\n@string weekend "Víkend? (a/n)"\nint now = h * 60 + m;\nint interval = ${p.iv};\nif (weekend == "a")\n    interval *= 2;\nint bus = ${p.first[0]} * 60 + ${p.first[1]};\nint shown = 0;\nwhile (bus <= ${p.last} * 60 && shown < 3)\n{\n    if (bus >= now)\n    {\n        @out $"{bus / 60}:{bus % 60:D2}"\n        shown++;\n    }\n    bus += interval;\n}\nif (shown == 0)\n{\n    @out "Dnes už nic nejede."\n}`,
});

NE({ id: 'n-rodne', c: ['retezce', 'podminky', 'preddef'], d: 3, t: 'Kontrola rodného čísla',
  p: { s: [0, 1] },
  z: p => `Načti rodné číslo (může být s lomítkem). Platné desetimístné rodné číslo je jako celé číslo dělitelné 11. Ženy mají k měsíci přičteno 50. Rok RR ≥ 54 znamená 19RR, jinak 20RR. Pokud je číslo platné, vypiš datum narození${p.s ? ', pohlaví a věk v roce 2026' : ' a pohlaví'}; jinak vypiš, co je špatně (délka / nečíselné znaky / kontrola dělitelnosti).`,
  ex: () => '0456102225 → 10. 6. 2004, muž (0456102225 je dělitelné 11)',
  a: p => ['Načti, odstraň lomítko', 'Délka ≠ 10 nebo nejde převést na long → chyba', 'číslo mod 11 ≠ 0 → chyba', 'RR, MM, DD z podřetězců; MM > 50 → žena, MM − 50', 'rok = RR ≥ 54 ? 1900 + RR : 2000 + RR', 'Vypiš'],
  k: p => `@string rc "Zadej rodné číslo"\nrc = rc.Replace("/", "");\nif (rc.Length != 10 || !long.TryParse(rc, out long number))\n{\n    @err "Rodné číslo musí mít 10 číslic."\n}\nelse if (number % 11 != 0)\n{\n    @err "Neplatné rodné číslo (není dělitelné 11)."\n}\nelse\n{\n    int yy = Convert.ToInt32(rc.Substring(0, 2));\n    int mm = Convert.ToInt32(rc.Substring(2, 2));\n    int dd = Convert.ToInt32(rc.Substring(4, 2));\n    string gender = "muž";\n    if (mm > 50)\n    {\n        mm -= 50;\n        gender = "žena";\n    }\n    int year = yy >= 54 ? 1900 + yy : 2000 + yy;\n    @out $"Narozen(a) {dd}. {mm}. {year}, {gender}"${p.s ? '\n    @out $"V roce 2026 má {2026 - year} let."' : ''}\n}`,
});

NE({ id: 'n-ucet', c: ['retezce', 'cykly', 'podminky', 'pole'], d: 3, t: 'Kontrola čísla bankovního účtu',
  z: 'Načti číslo účtu ve tvaru <code>[předčíslí-]číslo/kód banky</code>, např. <code>19-2000145399/0800</code>. Ověř: kód banky má 4 číslice, číslo má nejvýš 10 číslic. Číslo doplň zleva nulami na 10 číslic, každou cifru vynásob vahou 6, 3, 7, 9, 10, 5, 8, 4, 2, 1 a sečti – platné číslo má součet dělitelný 11. Vypiš, jestli je účet platný, a když ne, proč.',
  ex: () => '2000145399/0800 → 2·6 + 0 + 0 + 0 + 1·10 + 4·5 + 5·8 + 3·4 + 9·2 + 9·1 = 121 = 11 · 11 → platné',
  a: () => ['Rozděl podle /', 'Z části před / vezmi to za pomlčkou, doplň nulami na 10', 'Pro i od 0 do 9: ne-číslice → chyba, jinak soucet += cifra · vaha[i]', 'Zkontroluj kód banky a soucet mod 11', 'Vypiš výsledek'],
  k: `@string account "Číslo účtu"\nstring[] parts = account.Split('/');\nstring number = parts[0];\nif (number.Contains('-'))\n    number = number.Split('-')[1];\nnumber = number.PadLeft(10, '0');\nint[] weights = { 6, 3, 7, 9, 10, 5, 8, 4, 2, 1 };\nbool digitsOnly = number.Length == 10;\nint total = 0;\nfor (int i = 0; i < number.Length && digitsOnly; i++)\n{\n    if (char.IsDigit(number[i]))\n        total += (number[i] - '0') * weights[i];\n    else\n        digitsOnly = false;\n}\nif (parts.Length != 2 || parts[1].Length != 4)\n{\n    @out "Chybí nebo je špatný kód banky."\n}\nelse if (!digitsOnly)\n{\n    @out "Číslo účtu smí mít jen číslice (nejvýš 10)."\n}\nelse if (total % 11 != 0)\n{\n    @out "Neplatné číslo účtu – nesedí kontrolní součet."\n}\nelse\n{\n    @out "Číslo účtu je platné."\n}`,
});

const ean = c => { let s = 0; for (let i = 0; i < 12; i++) s += (c.charCodeAt(i) - 48) * (i % 2 ? 3 : 1); return (10 - s % 10) % 10; };
NE({ id: 'n-ean', c: ['metody', 'retezce', 'cykly'], d: 2, t: 'Čárový kód EAN-13',
  p: { s: [0, 1] },
  z: p => `Poslední číslice čárového kódu EAN-13 je kontrolní: sečti prvních 12 číslic tak, že číslice na lichých pozicích (1., 3., …) bereš jednou a na sudých třikrát; kontrolní číslice = (10 − součet mod 10) mod 10. Napiš metodu <code>CheckDigit(string code)</code>. ${p.s ? 'Načti celý 13místný kód a vypiš, jestli je platný.' : 'Načti 12 číslic a vypiš celý 13místný kód.'}`,
  ex: p => p.s ? `8594002001006 → ${ean('859400200100') === 6 ? 'platný' : 'neplatný'}` : `859400200100 → 859400200100${ean('859400200100')}`,
  a: p => ['CheckDigit: soucet = 0; pro i od 0 do 11: cifra · (i sudé ? 1 : 3)', '  vrať (10 − soucet mod 10) mod 10', p.s ? 'Načti 13 znaků, porovnej CheckDigit s poslední cifrou' : 'Načti 12 číslic, vypiš je + CheckDigit'],
  m: () => `static int CheckDigit(string code)\n{\n    int total = 0;\n    for (int i = 0; i < 12; i++)\n    {\n        int digit = code[i] - '0';\n        total += i % 2 == 0 ? digit : digit * 3;\n    }\n    return (10 - total % 10) % 10;\n}`,
  k: p => p.s ? `@string code "Zadej EAN-13"\nif (code.Length == 13 && CheckDigit(code) == code[12] - '0')\n{\n    @out "Kód je platný."\n}\nelse\n{\n    @out "Kód je neplatný."\n}` : `@string code "Zadej 12 číslic"\n@out $"Celý kód: {code}{CheckDigit(code)}"`,
});

NE({ id: 'n-spz', c: ['retezce', 'podminky', 'cykly'], d: 2, t: 'Kontrola SPZ',
  z: 'Načti SPZ (mezery a malá písmena nevadí). Platná SPZ má po odstranění mezer 7 znaků: 1. je číslice 1–9, 2. je písmeno kraje z <code>ABCEHJKLMPSTUZ</code>, 3. je písmeno nebo číslice a zbylé 4 jsou číslice. Vypiš, jestli je platná, a u platné z Pardubického kraje (E) to napiš zvlášť.',
  ex: () => '4E2 1234 → platná SPZ z Pardubického kraje',
  a: () => ['Odstraň mezery, převeď na velká', 'Zkontroluj délku, 1. až 3. znak', 'Pro znaky 3–6: musí být číslice', 'Vypiš výsledek (E → Pardubický kraj)'],
  k: `@string plate "Zadej SPZ"\nplate = plate.Replace(" ", "").ToUpper();\nbool ok = plate.Length == 7\n    && plate[0] >= '1' && plate[0] <= '9'\n    && "ABCEHJKLMPSTUZ".Contains(plate[1])\n    && char.IsLetterOrDigit(plate[2]);\nfor (int i = 3; i < 7 && ok; i++)\n{\n    if (!char.IsDigit(plate[i]))\n        ok = false;\n}\nif (!ok)\n{\n    @out "Neplatná SPZ."\n}\nelse if (plate[1] == 'E')\n{\n    @out "Platná SPZ z Pardubického kraje."\n}\nelse\n{\n    @out "Platná SPZ."\n}`,
});

NE({ id: 'n-spropitne', c: ['pole', 'cykly', 'preddef'], d: 2, t: 'Placení v restauraci po kamarádech',
  p: { tip: [5, 10, 15], rnd: [5, 10] }, dv: (p, r) => ({ data: r.arr(r.int(4, 6), 120, 480) }),
  z: p => `Kamarádi platí každý zvlášť. Útraty jsou <code>${lit(p.data)}</code> Kč. Každý přidá ${p.tip} % spropitné a částku zaokrouhlí <i>nahoru</i> na násobek ${p.rnd} Kč. Vypiš, kolik platí každý, celkem a kolik z toho je ve skutečnosti spropitné.`,
  ex: p => { const pays = p.data.map(x => Math.ceil(x * (100 + p.tip) / 100 / p.rnd) * p.rnd); return `platí ${pays.join(', ')} → spropitné ${sum(pays) - sum(p.data)} Kč`; },
  a: p => ['Pro každou útratu:', `  s spropitným = útrata · ${100 + p.tip} / 100`, `  platí = zaokrouhli nahoru (s spropitným / ${p.rnd}) · ${p.rnd}`, '  vypiš, přičti k celkem i k útratám', 'Vypiš celkem a celkem − útraty'],
  k: p => `int[] orders = ${lit(p.data)};\nint total = 0, spent = 0;\nfor (int i = 0; i < orders.Length; i++)\n{\n    double withTip = orders[i] * ${100 + p.tip} / 100.0;\n    int pay = (int)Math.Ceiling(withTip / ${p.rnd}) * ${p.rnd};\n    total += pay;\n    spent += orders[i];\n    @out $"Kamarád {i + 1}: {pay} Kč"\n}\n@out $"Celkem {total} Kč, z toho spropitné {total - spent} Kč"`,
});

NE({ id: 'n-sklad', c: ['kolekce', 'retezce', 'cykly', 'podminky'], d: 3, t: 'Pohyby na skladě',
  p: { min: [5, 10] }, dv: (p, r) => { const it = ['mleko', 'chleb', 'maslo', 'jogurt', 'rohliky']; return { mv: it.slice(0, 3).map(x => `prijem ${x} ${r.int(8, 20)}`).concat(Array.from({ length: 8 }, () => `${r.int(0, 2) ? 'vydej' : 'prijem'} ${r.pick(it)} ${r.int(2, 12)}`)) }; },
  z: p => `Pohyby na skladě jsou v poli <code>${slit(p.mv)}</code>. Projdi je a stav drž v <code>Dictionary&lt;string, int&gt;</code>. Výdej, na který není dost zboží, se neprovede a vypíše se varování. Na konci vypiš stav všech položek a u těch, kterých je méně než ${p.min}, připiš „doobjednat“.`,
  a: p => ['Pro každý pohyb: Split na typ, zboží, počet', '  zboží ještě není ve slovníku → přidej s 0', '  příjem → přičti; výdej → když je dost, odečti, jinak varování', `Vypiš všechny položky, pod ${p.min} → doobjednat`],
  k: p => `string[] moves = ${slit(p.mv)};\nDictionary<string, int> stock = new Dictionary<string, int>();\nforeach (string move in moves)\n{\n    string[] parts = move.Split(' ');\n    string item = parts[1];\n    int amount = Convert.ToInt32(parts[2]);\n    if (!stock.ContainsKey(item))\n        stock[item] = 0;\n    if (parts[0] == "prijem")\n    {\n        stock[item] += amount;\n    }\n    else if (stock[item] >= amount)\n    {\n        stock[item] -= amount;\n    }\n    else\n    {\n        @out $"Nelze vydat {amount} ks {item}, skladem je jen {stock[item]}."\n    }\n}\nforeach (var pair in stock)\n{\n    string note = pair.Value < ${p.min} ? " – doobjednat" : "";\n    @out $"{pair.Key}: {pair.Value}{note}"\n}`,
});

NE({ id: 'n-dochazka', c: ['pole', 'retezce', 'cykly', 'podminky'], d: 2, t: 'Pozdní příchody do školy',
  p: { st: [[7, 50], [8, 0], [8, 10]], tol: [0, 2, 5] }, dv: (p, r) => ({ times: Array.from({ length: 10 }, () => tm(p.st[0] * 60 + p.st[1] + r.int(-15, 10)).padStart(5, '0')) }),
  z: p => `Vyučování začíná v ${tm(p.st[0] * 60 + p.st[1])}, škola toleruje zpoždění ${p.tol} min. Příchody žáka za 10 dní: <code>${slit(p.times)}</code>. Vypiš dny, kdy přišel pozdě (a o kolik minut po začátku), a celkový počet. Každý třetí pozdní příchod znamená napomenutí – vypiš ho hned u toho dne.`,
  a: p => [`zacatek = ${p.st[0]} · 60 + ${p.st[1]}, pozde = 0`, 'Pro každý den: rozděl čas podle „:“, převeď na minuty', `  pokud čas > zacatek + ${p.tol}: pozde + 1, vypiš den a zpoždění`, '    pozde mod 3 = 0 → napomenutí', 'Vypiš pozde'],
  k: p => `string[] arrivals = ${slit(p.times)};\nint start = ${p.st[0]} * 60 + ${p.st[1]};\nint late = 0;\nfor (int i = 0; i < arrivals.Length; i++)\n{\n    string[] hm = arrivals[i].Split(':');\n    int time = Convert.ToInt32(hm[0]) * 60 + Convert.ToInt32(hm[1]);\n    if (time > start + ${p.tol})\n    {\n        late++;\n        @out $"Den {i + 1}: pozdě o {time - start} min"\n        if (late % 3 == 0)\n        {\n            @out "  → napomenutí třídního učitele"\n        }\n    }\n}\n@out $"Pozdních příchodů: {late}"`,
});

NE({ id: 'n-kroky', c: ['pole', 'cykly', 'podminky'], d: 2, t: 'Kroky za dva týdny',
  p: { goal: [6000, 8000, 10000] }, dv: (p, r) => ({ data: r.arr(14, 2000, 14000) }),
  z: p => `Hodinky naměřily kroky za 14 dní: <code>${lit(p.data)}</code>. Denní cíl je ${p.goal} kroků. Jedním průchodem polem zjisti nejdelší sérii dní za sebou se splněným cílem, kolik dní bylo pod polovinou cíle a jestli byl lepší první, nebo druhý týden (podle součtu).`,
  ex: p => { let s = 0, b = 0, lo = 0, w1 = 0, w2 = 0; p.data.forEach((x, i) => { s = x >= p.goal ? s + 1 : 0; b = Math.max(b, s); if (x < p.goal / 2) lo++; i < 7 ? w1 += x : w2 += x; }); return `série ${b}, pod polovinou ${lo}×, lepší ${w1 >= w2 ? 'první' : 'druhý'} týden`; },
  a: p => ['serie = 0, nejdelsi = 0, slabe = 0, tyden1 = 0, tyden2 = 0', `Pro i od 0 do 13: ≥ ${p.goal} → serie + 1, jinak serie = 0; ulož maximum`, `  < ${p.goal / 2} → slabe + 1`, '  i < 7 → tyden1, jinak tyden2', 'Vypiš'],
  k: p => `int[] steps = ${lit(p.data)};\nint streak = 0, best = 0, weak = 0, week1 = 0, week2 = 0;\nfor (int i = 0; i < steps.Length; i++)\n{\n    if (steps[i] >= ${p.goal})\n    {\n        streak++;\n        if (streak > best)\n            best = streak;\n    }\n    else\n    {\n        streak = 0;\n    }\n    if (steps[i] < ${p.goal / 2})\n        weak++;\n    if (i < 7)\n        week1 += steps[i];\n    else\n        week2 += steps[i];\n}\n@out $"Nejdelší série splněného cíle: {best} dní"\n@out $"Dní pod polovinou cíle: {weak}"\n@out week1 >= week2 ? "Lepší byl první týden." : "Lepší byl druhý týden."`,
});

NE({ id: 'n-kalendar', c: ['pole', 'cykly', 'podminky'], d: 2, t: 'Den v týdnu bez knihovny',
  p: { y: [[2025, 2], [2026, 3], [2027, 4], [2028, 5]] },
  z: p => `Rok ${p.y[0]} začal ve ${['pondělí', 'úterý', 'středu', 'čtvrtek', 'pátek', 'sobotu', 'neděli'][p.y[1]]}. Bez <code>DateTime</code> zjisti pro zadaný den a měsíc, kolikátý je to den v roce a jaký je to den v týdnu. Počty dní v měsících měj v poli a přestupný rok (dělitelný 4 a ne 100, nebo dělitelný 400) ošetři výpočtem. Nesmyslné datum odmítni.`,
  ex: p => { const dm = [31, p.y[0] % 4 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; const d = 24 + dm.slice(0, 11).reduce((a, b) => a + b, 0); return `24. 12. → ${d}. den, ${['pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota', 'neděle'][(p.y[1] + d - 1) % 7]}`; },
  a: p => ['Pole dní v měsících, přestupný → únor 29', 'Načti den a měsíc, zkontroluj rozsah', 'poradi = den + součet dní předchozích měsíců', `denTydne = (${p.y[1]} + poradi − 1) mod 7 (0 = pondělí)`, 'Vypiš'],
  k: p => `int year = ${p.y[0]};\nint[] daysInMonth = { 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31 };\nif (year % 4 == 0 && (year % 100 != 0 || year % 400 == 0))\n    daysInMonth[1] = 29;\nstring[] names = { "pondělí", "úterý", "středa", "čtvrtek", "pátek", "sobota", "neděle" };\n@int day "Den"\n@int month "Měsíc"\nif (month < 1 || month > 12 || day < 1 || day > daysInMonth[month - 1])\n{\n    @err "Takové datum neexistuje."\n}\nelse\n{\n    int dayOfYear = day;\n    for (int i = 0; i < month - 1; i++)\n        dayOfYear += daysInMonth[i];\n    int weekday = (${p.y[1]} + dayOfYear - 1) % 7;\n    @out $"{day}. {month}. {year} je {dayOfYear}. den v roce, {names[weekday]}."\n}`,
});

NE({ id: 'n-mzda', c: ['operatory', 'podminky'], d: 2, t: 'Brigáda: docházka po čtvrthodinách',
  p: { q: [15, 30], w: [130, 150, 170], ot: [25, 50] },
  z: p => `Na brigádě se příchod zaokrouhluje <i>nahoru</i> a odchod <i>dolů</i> na celých ${p.q} minut (příchod 7:52 → ${p.q === 15 ? '8:00' : '8:00'}, odchod 16:13 → ${p.q === 15 ? '16:00' : '16:00'}). Hodinová mzda je ${p.w} Kč, za každou minutu nad 8 hodin je příplatek ${p.ot} %. Načti příchod a odchod (hodiny, minuty) a vypiš započítaný čas a výplatu za den.`,
  ex: p => { let f = 7 * 60 + 52, t = 17 * 60 + 41; f = Math.ceil(f / p.q) * p.q; t = Math.floor(t / p.q) * p.q; const wk = t - f; const pay = wk / 60 * p.w + Math.max(0, wk - 480) / 60 * p.w * p.ot / 100; return `7:52 – 17:41 → ${tm(f)} – ${tm(t)} = ${Math.floor(wk / 60)} h ${wk % 60} min, ${cz(pay)} Kč`; },
  a: p => ['Převeď příchod a odchod na minuty', `prichod = (prichod + ${p.q - 1}) / ${p.q} · ${p.q}, odchod = odchod / ${p.q} · ${p.q}`, 'odpracovano = odchod − prichod (nejméně 0)', `mzda = odpracovano / 60 · ${p.w}; nad 480 min přidej ${p.ot} %`, 'Vypiš'],
  k: p => `@int h1 "Příchod – hodiny"\n@int m1 "Příchod – minuty"\n@int h2 "Odchod – hodiny"\n@int m2 "Odchod – minuty"\nint from = h1 * 60 + m1;\nint to = h2 * 60 + m2;\nfrom = (from + ${p.q - 1}) / ${p.q} * ${p.q};\nto = to / ${p.q} * ${p.q};\nint worked = to - from;\nif (worked < 0)\n    worked = 0;\ndouble pay = worked / 60.0 * ${p.w};\nif (worked > 8 * 60)\n    pay += (worked - 8 * 60) / 60.0 * ${p.w} * ${p.ot / 100};\n@out $"Započítáno {worked / 60} h {worked % 60} min, výplata {pay:F2} Kč"`,
});

NE({ id: 'n-teploty', c: ['vyjimky', 'retezce', 'cykly', 'podminky'], d: 2, t: 'Převodník teplot s jednotkou',
  z: 'Načítej teploty zapsané i s jednotkou, např. <code>23C</code>, <code>70F</code>, <code>300K</code> nebo <code>-4,5c</code>, dokud uživatel nezadá prázdný řádek. Každou převeď do všech tří jednotek. Špatný zápis zachyť jako <code>FormatException</code> (neznámou jednotku vyhoď sám) a pokračuj. Teplotu pod absolutní nulou (−273,15 °C) odmítni.',
  ex: () => '70F → 21,1 °C = 70,0 °F = 294,3 K',
  a: () => ['Opakuj: načti řádek, prázdný → konec', '  try: jednotka = poslední znak, číslo = zbytek', '  C / F / K → převeď na °C, jinak vyhoď FormatException', '  pod −273,15 → hláška, jinak vypiš všechny tři', '  catch FormatException → „Špatný zápis“'],
  k: `while (true)\n{\n    string input;\n    @askstring input "Teplota (např. 23C, 70F, 300K)"\n    if (input == "")\n        break;\n    try\n    {\n        char unit = char.ToUpper(input[input.Length - 1]);\n        double value = Convert.ToDouble(input.Substring(0, input.Length - 1));\n        double celsius;\n        if (unit == 'C')\n            celsius = value;\n        else if (unit == 'F')\n            celsius = (value - 32) * 5 / 9;\n        else if (unit == 'K')\n            celsius = value - 273.15;\n        else\n            throw new FormatException();\n        if (celsius < -273.15)\n        {\n            @out "Pod absolutní nulou to nejde."\n        }\n        else\n        {\n            @out $"{celsius:F1} °C = {celsius * 9 / 5 + 32:F1} °F = {celsius + 273.15:F1} K"\n        }\n    }\n    catch (FormatException)\n    {\n        @out "Špatný zápis."\n    }\n}`,
});

NE({ id: 'n-schody', c: ['rekurze', 'metody', 'cykly'], d: 3, t: 'Kolika způsoby vyjdeš schody',
  p: { k: [2, 3], n: R(6, 12) },
  z: p => `Po schodech chodíš buď po jednom, nebo po ${p.k} schodech najednou. Napiš rekurzivní metodu <code>Ways(int n)</code>, která vrátí, kolika způsoby vyjdeš n schodů (0 schodů = 1 způsob, záporný počet = 0 způsobů). Vypiš výsledky pro 1 až ${p.n} schodů a vysvětli, proč to pro velká n trvá dlouho.`,
  ex: p => { const w = [1]; for (let i = 1; i <= p.n; i++) w[i] = w[i - 1] + (i >= p.k ? w[i - p.k] : 0); return w.slice(1, 7).join(', ') + ' …'; },
  a: p => ['Ways(n): n = 0 → 1, n < 0 → 0', `jinak vrať Ways(n − 1) + Ways(n − ${p.k})`, `Pro i od 1 do ${p.n}: vypiš Ways(i)`],
  m: p => `static long Ways(int n)\n{\n    if (n == 0)\n        return 1;\n    if (n < 0)\n        return 0;\n    return Ways(n - 1) + Ways(n - ${p.k});\n}`,
  k: p => `for (int i = 1; i <= ${p.n}; i++)\n{\n    @out $"{i} schodů: {Ways(i)} způsobů"\n}`,
});

const TEAMS = ['Pardubice', 'Třinec', 'Brno', 'Sparta', 'Liberec', 'Plzeň', 'Hradec', 'Olomouc'];
NE({ id: 'n-tabulka', c: ['razeni', 'pole', 'cykly', 'podminky'], d: 3, t: 'Tabulka s pravidly při rovnosti bodů',
  p: { tie: ['rozdíl skóre', 'počet vstřelených gólů'] }, dv: (p, r) => { const t = r.shuffle(TEAMS).slice(0, 6); return { tm: t, pt: t.map(() => r.pick([30, 33, 33, 36, 39, 39, 42])), gf: t.map(() => r.int(35, 60)), ga: t.map(() => r.int(35, 60)) }; },
  z: p => `Týmy <code>${slit(p.tm)}</code> mají body <code>${lit(p.pt)}</code>, vstřelené góly <code>${lit(p.gf)}</code> a obdržené <code>${lit(p.ga)}</code>. Seřaď tabulku bubble sortem (bez <code>Array.Sort</code>) podle bodů, při rovnosti rozhoduje ${p.tie}. Při prohazování musíš prohodit prvky ve všech čtyřech polích. Vypiš tabulku s pořadím.`,
  a: p => ['Bubble sort: pro i, pro j od 0 do délka − 2 − i', `  prohoď, když má j méně bodů, nebo stejně bodů a horší ${p.tie}`, '  prohoď prvky ve všech polích', 'Vypiš pořadí, tým, body a skóre'],
  k: p => `string[] teams = ${slit(p.tm)};\nint[] points = ${lit(p.pt)};\nint[] scored = ${lit(p.gf)};\nint[] conceded = ${lit(p.ga)};\nfor (int i = 0; i < teams.Length - 1; i++)\n{\n    for (int j = 0; j < teams.Length - 1 - i; j++)\n    {\n        bool swap = points[j] < points[j + 1]\n            || (points[j] == points[j + 1] && ${p.tie === 'rozdíl skóre' ? 'scored[j] - conceded[j] < scored[j + 1] - conceded[j + 1]' : 'scored[j] < scored[j + 1]'});\n        if (swap)\n        {\n            (teams[j], teams[j + 1]) = (teams[j + 1], teams[j]);\n            (points[j], points[j + 1]) = (points[j + 1], points[j]);\n            (scored[j], scored[j + 1]) = (scored[j + 1], scored[j]);\n            (conceded[j], conceded[j + 1]) = (conceded[j + 1], conceded[j]);\n        }\n    }\n}\nfor (int i = 0; i < teams.Length; i++)\n{\n    @out $"{i + 1}. {teams[i],-10} {points[i],3} b.  {scored[i]}:{conceded[i]}"\n}`,
});

NE({ id: 'n-hitbox', c: ['struct', 'podminky', 'pole', 'preddef'], d: 2, t: 'Zásahy ve hře (hitboxy)',
  p: {}, dv: (p, r) => ({ pl: [r.int(80, 120), r.int(80, 120), r.int(30, 50), r.int(40, 60)], en: Array.from({ length: 5 }, () => [r.int(40, 180), r.int(40, 180), r.int(20, 40), r.int(20, 40)]) }),
  z: p => `Ve 2D hře je každá postava obdélník (x, y, šířka, výška). Hráč je <code>(${p.pl.join(', ')})</code>, nepřátelé ${p.en.map(e => `(${e.join(', ')})`).join(', ')}. Vytvoř <code>struct Rect</code> s konstruktorem a pro každého nepřítele vypiš, jestli se s hráčem překrývá, a pokud ano, jak velká je plocha překryvu. Překryv v ose x = min(pravé okraje) − max(levých okrajů), stejně v ose y.`,
  a: () => ['struct Rect (X, Y, W, H)', 'Pro každého nepřítele:', '  sirka = min(x1 + w1, x2 + w2) − max(x1, x2)', '  vyska = obdobně pro y', '  sirka > 0 a vyska > 0 → zásah, plocha = sirka · vyska; jinak mimo'],
  m: () => `struct Rect\n{\n    public int X, Y, W, H;\n\n    public Rect(int x, int y, int w, int h)\n    {\n        X = x;\n        Y = y;\n        W = w;\n        H = h;\n    }\n}`,
  k: p => `Rect player = new Rect(${p.pl.join(', ')});\nRect[] enemies =\n{\n${p.en.map(e => `    new Rect(${e.join(', ')})`).join(',\n')}\n};\nfor (int i = 0; i < enemies.Length; i++)\n{\n    Rect e = enemies[i];\n    int w = Math.Min(player.X + player.W, e.X + e.W) - Math.Max(player.X, e.X);\n    int h = Math.Min(player.Y + player.H, e.Y + e.H) - Math.Max(player.Y, e.Y);\n    if (w > 0 && h > 0)\n    {\n        @out $"Nepřítel {i + 1}: zásah, překryv {w * h} px²"\n    }\n    else\n    {\n        @out $"Nepřítel {i + 1}: mimo"\n    }\n}`,
});

NE({ id: 'n-zapasy', c: ['linq', 'tridy', 'kolekce'], d: 3, t: 'Rozbor zápasů pomocí LINQ',
  p: {}, dv: (p, r) => ({ ms: Array.from({ length: 8 }, (_, i) => [r.pick(TEAMS.slice(1, 6)), i % 2 === 0, r.int(0, 6), r.int(0, 6)]) }),
  z: () => 'Vytvoř třídu <code>Match</code> (Rival, Home, Scored, Conceded) a seznam zápasů Dynama. Pomocí LINQ vypiš: průměr vstřelených gólů doma a venku, zápas s nejvyšší výhrou, soupeře, se kterým Dynamo hrálo nejčastěji, a kolik zápasů skončilo nerozhodně po základní době.',
  a: () => ['Třída Match a List zápasů', 'Where(doma).Average(góly) a totéž venku', 'OrderByDescending(rozdíl).First()', 'GroupBy(soupeř).OrderByDescending(Count).First()', 'Count(góly == obdržené)'],
  m: () => `class Match\n{\n    public string Rival { get; set; } = "";\n    public bool Home { get; set; }\n    public int Scored { get; set; }\n    public int Conceded { get; set; }\n}`,
  k: p => `List<Match> matches = new List<Match>\n{\n${p.ms.map(m => `    new Match { Rival = "${m[0]}", Home = ${m[1]}, Scored = ${m[2]}, Conceded = ${m[3]} }`).join(',\n')}\n};\ndouble home = matches.Where(m => m.Home).Average(m => m.Scored);\ndouble away = matches.Where(m => !m.Home).Average(m => m.Scored);\nMatch best = matches.OrderByDescending(m => m.Scored - m.Conceded).First();\nvar rival = matches.GroupBy(m => m.Rival).OrderByDescending(g => g.Count()).First();\nint draws = matches.Count(m => m.Scored == m.Conceded);\n@out $"Góly doma: {home:F2}, venku: {away:F2}"\n@out $"Nejvyšší výhra: {best.Scored}:{best.Conceded} s týmem {best.Rival}"\n@out $"Nejčastější soupeř: {rival.Key} ({rival.Count()}×)"\n@out $"Remíz po základní době: {draws}"`,
});

const vig = (t, k, d) => { let j = 0; return t.split('').map(ch => { if (ch < 'a' || ch > 'z') return ch; const s = k.charCodeAt(j++ % k.length) - 97; return String.fromCharCode(97 + (ch.charCodeAt(0) - 97 + (d ? 26 - s : s)) % 26); }).join(''); };
NE({ id: 'n-vigenere', c: ['retezce', 'cykly', 'podminky'], d: 3, t: 'Vigenèrova šifra',
  p: { key: ['dynamo', 'hokej', 'skola', 'klic', 'tajne'], s: [0, 1] },
  z: p => `${p.s ? 'Rozšifruj' : 'Zašifruj'} text Vigenèrovou šifrou s klíčem <code>${p.key}</code>. Text převeď na malá písmena. Každé písmeno a–z se posune ${p.s ? 'zpět ' : ''}o pořadí písmene klíče (a = 0, b = 1, …). Klíč se opakuje dokola a posouvá se jen u písmen – mezery a ostatní znaky zůstanou a klíč „nespotřebují“.`,
  ex: p => p.s ? `${vig('ahoj svete', p.key, 0)} → ahoj svete` : `ahoj svete → ${vig('ahoj svete', p.key, 0)}`,
  a: p => ['Načti text, převeď na malá, j = 0', 'Pro každý znak: když je a–z:', `  posun = klic[j mod délka klíče] − 'a', j + 1`, p.s ? "  znak = 'a' + (znak − 'a' − posun + 26) mod 26" : "  znak = 'a' + (znak − 'a' + posun) mod 26", '  přidej znak k výsledku', 'Vypiš'],
  k: p => `@string text "Zadej text"\ntext = text.ToLower();\nstring key = "${p.key}";\nstring result = "";\nint j = 0;\nforeach (char c in text)\n{\n    char ch = c;\n    if (ch >= 'a' && ch <= 'z')\n    {\n        int shift = key[j % key.Length] - 'a';\n        ch = (char)('a' + (ch - 'a' ${p.s ? '- shift + 26' : '+ shift'}) % 26);\n        j++;\n    }\n    result += ch;\n}\n@out result`,
});

NE({ id: 'n-sekacka', c: ['pole', 'cykly', 'podminky', 'retezce'], d: 3, t: 'Robotická sekačka',
  p: { n: R(5, 8), keys: KEYS }, dv: (p, r) => ({ cmd: Array.from({ length: 18 }, () => r.pick(p.keys.join(''))).join('') }),
  z: p => `Sekačka stojí na zahradě ${p.n}×${p.n} v rohu [0, 0] a to políčko už je posekané. Příkazy: <code>${p.keys[0]}</code> nahoru, <code>${p.keys[1]}</code> dolů, <code>${p.keys[2]}</code> doleva, <code>${p.keys[3]}</code> doprava (malá i velká), jiné znaky ignoruj. Do plotu nevyjede – příkaz, který by ji vyvezl ven, se přeskočí. Posekaná políčka si pamatuj v <code>bool[,]</code>. Vypiš konečnou pozici, kolik procent zahrady je posekané a kolikrát jela přes už posekané políčko.`,
  ex: p => { let r = 0, c = 0, again = 0; const v = new Set(['0,0']); for (const ch of p.cmd) { const i = p.keys.indexOf(ch); let nr = r, nc = c; if (i === 0) nr--; else if (i === 1) nr++; else if (i === 2) nc--; else nc++; if (nr < 0 || nr >= p.n || nc < 0 || nc >= p.n) continue; r = nr; c = nc; if (v.has(r + ',' + c)) again++; else v.add(r + ',' + c); } return `${p.cmd} → [${r}, ${c}], posekáno ${cz(v.size * 100 / p.n / p.n, 1)} %, znovu ${again}×`; },
  a: p => ['Načti příkazy, r = s = 0, posekano[0, 0] = true, pocet = 1', 'Pro každý znak: spočítej nové r, s; neznámý znak nebo mimo zahradu → přeskoč', '  už posekané → znovu + 1, jinak označ a pocet + 1', `Vypiš pozici, pocet · 100 / ${p.n * p.n} % a znovu`],
  k: p => `@string commands "Zadej příkazy"\nint n = ${p.n};\nbool[,] mowed = new bool[n, n];\nint r = 0, c = 0, count = 1, again = 0;\nmowed[0, 0] = true;\nforeach (char ch in commands.ToUpper())\n{\n    int nr = r, nc = c;\n    if (ch == '${p.keys[0]}') nr--;\n    else if (ch == '${p.keys[1]}') nr++;\n    else if (ch == '${p.keys[2]}') nc--;\n    else if (ch == '${p.keys[3]}') nc++;\n    else continue;\n    if (nr < 0 || nr >= n || nc < 0 || nc >= n)\n        continue;\n    r = nr;\n    c = nc;\n    if (mowed[r, c])\n    {\n        again++;\n    }\n    else\n    {\n        mowed[r, c] = true;\n        count++;\n    }\n}\n@out $"Pozice: [{r}, {c}]"\n@out $"Posekáno: {count * 100.0 / (n * n):F1} %"\n@out $"Přes posekané: {again}×"`,
});

NE({ id: 'n-automat', c: ['pole', 'cykly', 'podminky', 'preddef'], d: 3, t: 'Automat, kterému docházejí mince',
  p: {}, dv: (p, r) => ({ stock: r.arr(6, 0, 3) }),
  z: p => `Automat vrací mince 50, 20, 10, 5, 2 a 1 Kč, ale má jich jen omezeně: <code>${lit(p.stock)}</code> kusů (ve stejném pořadí). Načti cenu a zaplacenou částku. Vracej od největších mincí, ale nanejvýš tolik kusů, kolik jich automat má. Když se vrátit nedá, vypiš „Zaplaťte přesně“ a zásobník nech beze změny; jinak vypiš vrácené mince a nový stav zásobníku.`,
  a: () => ['Načti cenu a zaplaceno; málo peněz → hláška', 'zbyva = zaplaceno − cena', 'Pro každou minci: kusy = min(zbyva / mince, zasoba), zbyva −= kusy · mince (ulož do pole vratit)', 'zbyva > 0 → nejde vrátit', 'jinak vypiš vratit a odečti je ze zásoby'],
  k: p => `int[] coins = { 50, 20, 10, 5, 2, 1 };\nint[] stock = ${lit(p.stock)};\n@int price "Cena"\n@int paid "Zaplaceno"\nif (paid < price)\n{\n    @out "Málo peněz."\n}\nelse\n{\n    int rest = paid - price;\n    int[] give = new int[coins.Length];\n    for (int i = 0; i < coins.Length; i++)\n    {\n        give[i] = Math.Min(rest / coins[i], stock[i]);\n        rest -= give[i] * coins[i];\n    }\n    if (rest > 0)\n    {\n        @out "Automat nemá na vrácení – zaplaťte přesně."\n    }\n    else\n    {\n        for (int i = 0; i < coins.Length; i++)\n        {\n            if (give[i] > 0)\n            {\n                @out $"{give[i]}× {coins[i]} Kč"\n                stock[i] -= give[i];\n            }\n        }\n        string left = string.Join(", ", stock);\n        @out $"Zásobník: {left}"\n    }\n}`,
});
