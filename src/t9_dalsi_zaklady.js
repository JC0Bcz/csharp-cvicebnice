// ===================== DALŠÍ ÚLOHY: základy, podmínky, cykly =====================
add({ id: 'z-telesa', c: ['operatory'], d: 1, t: p => 'Objem a povrch: ' + p.s.n,
  p: { s: [
    { n: 'krychle', in: [['a', 'Zadej hranu a']], v: 'a * a * a', s: '6 * a * a', alg: 'V = a³, S = 6a²' },
    { n: 'kvádr', in: [['a', 'Zadej a'], ['b', 'Zadej b'], ['c', 'Zadej c']], v: 'a * b * c', s: '2 * (a * b + a * c + b * c)', alg: 'V = abc, S = 2(ab + ac + bc)' },
    { n: 'válec', in: [['r', 'Zadej poloměr r'], ['v', 'Zadej výšku v']], v: 'Math.PI * r * r * v', s: '2 * Math.PI * r * (r + v)', alg: 'V = πr²v, S = 2πr(r + v)' },
    { n: 'kužel', in: [['r', 'Zadej poloměr r'], ['v', 'Zadej výšku v']], v: 'Math.PI * r * r * v / 3', s: 'Math.PI * r * (r + Math.Sqrt(r * r + v * v))', alg: 'V = πr²v / 3, s = √(r² + v²), S = πr(r + s)' },
    { n: 'čtyřboký jehlan', in: [['a', 'Zadej hranu podstavy a'], ['v', 'Zadej výšku v']], v: 'a * a * v / 3', s: 'a * a + 2 * a * Math.Sqrt(v * v + a * a / 4)', alg: 'V = a²v / 3, výška stěny w = √(v² + a²/4), S = a² + 2aw' },
  ] },
  z: p => `Načti rozměry tělesa <b>${p.s.n}</b> (desetinná čísla) a vypiš jeho objem a povrch na 2 desetinná místa.`,
  a: p => ['Načti ' + p.s.in.map(x => x[0]).join(', '), 'Spočítej ' + p.s.alg, 'Vypiš objem a povrch'],
  k: p => p.s.in.map(([v, pr]) => `@double ${v} "${pr}"`).join('\n') + `\ndouble volume = ${p.s.v};\ndouble surface = ${p.s.s};\n@out $"Objem: {volume:F2}"\n@out $"Povrch: {surface:F2}"`,
  cx: p => /Math/.test(p.s.v + p.s.s) ? ['preddef'] : [],
});

add({ id: 'z-procenta', c: ['operatory'], d: 1, t: p => p.s.t,
  p: { s: [
    { t: 'Kolik je X % z čísla', z: 'Načti číslo a počet procent a vypiš, kolik je to procent z čísla.', ex: '20 % z 450 = 90', k: '@double number "Zadej číslo"\n@double percent "Zadej procenta"\ndouble result = number * percent / 100;\n@out $"{percent} % z {number} = {result:F2}"', a: ['Načti číslo a procenta', 'výsledek = číslo · procenta / 100', 'Vypiš'] },
    { t: 'Změna ceny v procentech', z: 'Načti starou a novou cenu a vypiš, o kolik procent se cena změnila (zdražení je kladné číslo, sleva záporné).', ex: '200 → 250 = +25 %', k: '@double oldPrice "Stará cena"\n@double newPrice "Nová cena"\ndouble change = (newPrice - oldPrice) / oldPrice * 100;\n@out $"Změna: {change:+0.0;-0.0;0} %"', a: ['Načti starou a novou cenu', 'změna = (nová − stará) / stará · 100', 'Vypiš se znaménkem'] },
    { t: 'Kolik procent je část z celku', z: 'Ve třídě je N žáků a K z nich má vyznamenání. Načti obě čísla a vypiš, kolik procent žáků má vyznamenání (na 1 desetinné místo). Pozor na celočíselné dělení.', ex: '30 žáků, 7 vyznamenání → 23,3 %', k: '@int total "Počet žáků"\n@int part "Počet s vyznamenáním"\ndouble percent = part * 100.0 / total;\n@out $"{percent:F1} % žáků má vyznamenání"', a: ['Načti celek a část', 'procenta = část · 100,0 / celek', 'Vypiš'] },
    { t: 'Cena před slevou', z: 'V obchodě je zboží po slevě za určitou cenu. Načti cenu po slevě a procento slevy a vypiš, kolik stálo zboží původně.', ex: '750 Kč po slevě 25 % → původně 1000 Kč', k: '@double after "Cena po slevě"\n@double discount "Sleva v %"\ndouble original = after / (1 - discount / 100);\n@out $"Původní cena: {original:F2} Kč"', a: ['Načti cenu po slevě a slevu', 'původní = cena / (1 − sleva / 100)', 'Vypiš'] },
  ] },
  z: p => p.s.z, ex: p => p.s.ex, a: p => p.s.a, k: p => p.s.k,
});

add({ id: 'z-vazeny', c: ['operatory'], d: 2, t: 'Vážený průměr známek',
  p: { n: R(3, 5) },
  z: p => `Načti ${p.n} známek a ke každé její váhu (1–10). Vypiš vážený průměr = součet (známka · váha) / součet vah, zaokrouhlený na 2 desetinná místa. Zatím bez cyklu – použij ${p.n} dvojic proměnných.`,
  ex: () => 'známky 1, 3, 2 s váhami 10, 5, 3 → (10 + 15 + 6) / 18 = 1,72',
  a: p => [`Načti ${p.n} známek a vah`, 'citatel = Σ známka · váha', 'jmenovatel = Σ váha', 'průměr = citatel / jmenovatel (desetinně)', 'Vypiš'],
  k: p => Array.from({ length: p.n }, (_, i) => `@int g${i + 1} "Známka ${i + 1}"\n@int w${i + 1} "Váha ${i + 1}"`).join('\n') + `\nint sumWeighted = ${Array.from({ length: p.n }, (_, i) => `g${i + 1} * w${i + 1}`).join(' + ')};\nint sumWeights = ${Array.from({ length: p.n }, (_, i) => `w${i + 1}`).join(' + ')};\ndouble average = (double)sumWeighted / sumWeights;\n@out $"Vážený průměr: {average:F2}"`,
});

add({ id: 'z-prijezd', c: ['operatory'], d: 2, t: p => p.s ? 'Kolik času zbývá' : 'Čas příjezdu',
  p: { s: R(0, 1) },
  z: p => p.s ? 'Načti aktuální čas (hodiny a minuty) a čas začátku zápasu (hodiny a minuty, ve stejný den). Vypiš, kolik hodin a minut zbývá. Převeď oba časy na minuty od půlnoci, odečti a převeď zpět.' : 'Autobus odjíždí v zadanou hodinu a minutu a jede zadaný počet minut. Vypiš čas příjezdu ve tvaru HH:MM. Když přejede půlnoc, hodiny musí začít znovu od 0 (použij <code>% 24</code>).',
  ex: p => p.s ? '17:45 → zápas v 18:30 → zbývá 0 h 45 min' : 'odjezd 22:50, jízda 95 min → příjezd 00:25',
  a: p => p.s ? ['Načti oba časy', 'teď = h · 60 + m, zacatek = h · 60 + m', 'rozdíl = zacatek − teď', 'Vypiš rozdíl / 60 h a rozdíl mod 60 min'] : ['Načti hodinu, minutu a délku jízdy', 'celkem = h · 60 + m + délka', 'hodiny = (celkem / 60) mod 24, minuty = celkem mod 60', 'Vypiš HH:MM'],
  k: p => p.s ? '@int h1 "Teď – hodiny"\n@int m1 "Teď – minuty"\n@int h2 "Začátek – hodiny"\n@int m2 "Začátek – minuty"\nint now = h1 * 60 + m1;\nint start = h2 * 60 + m2;\nint diff = start - now;\n@out $"Zbývá {diff / 60} h {diff % 60} min"' : '@int hour "Odjezd – hodina"\n@int minute "Odjezd – minuta"\n@int duration "Délka jízdy v minutách"\nint total = hour * 60 + minute + duration;\nint arrH = total / 60 % 24;\nint arrM = total % 60;\n@out $"Příjezd: {arrH:D2}:{arrM:D2}"',
});

add({ id: 'z-nahoru', c: ['operatory'], d: 2, t: p => p.s.t,
  p: { s: [
    { t: 'Kolik pizz objednat', z: 'Na oslavu přijde N lidí, každý sní K kousků a pizza má 8 kousků. Vypiš, kolik pizz objednat (zaokrouhli nahoru jen pomocí celočíselného dělení: <code>(a + b - 1) / b</code>) a kolik kousků zbude.', k: '@int people "Počet lidí"\n@int perPerson "Kousků na osobu"\nint pieces = people * perPerson;\nint pizzas = (pieces + 8 - 1) / 8;\n@out $"Objednej {pizzas} pizz, zbude {pizzas * 8 - pieces} kousků."', a: ['kusy = lidé · kousky na osobu', 'pizzy = (kusy + 7) / 8', 'zbytek = pizzy · 8 − kusy', 'Vypiš'] },
    { t: 'Kolik plechovek barvy', z: 'Načti rozměry stěny v metrech (šířka, výška). Jedna plechovka vystačí na 9 m². Vypiš, kolik plechovek koupit (nahoru, <code>Math.Ceiling</code>) a kolik to bude stát při ceně 389 Kč za kus.', k: '@double width "Šířka stěny"\n@double height "Výška stěny"\ndouble area = width * height;\nint cans = (int)Math.Ceiling(area / 9);\n@out $"Plocha {area:F1} m², plechovek: {cans}, cena: {cans * 389} Kč"', a: ['plocha = šířka · výška', 'plechovky = zaokrouhli plocha / 9 nahoru', 'cena = plechovky · 389', 'Vypiš'], extra: ['preddef'] },
    { t: 'Kolik stran knihy za den', z: 'Kniha má S stran a chceš ji dočíst za D dní. Vypiš, kolik stran musíš číst denně (zaokrouhleno nahoru) a kolik stran zbude na poslední den.', k: '@int pages "Počet stran"\n@int days "Počet dní"\nint perDay = (pages + days - 1) / days;\nint lastDay = pages - perDay * (days - 1);\n@out $"Čti {perDay} stran denně, poslední den {lastDay} stran."', a: ['denně = (stran + dní − 1) / dní', 'poslední den = stran − denně · (dní − 1)', 'Vypiš'] },
  ] },
  z: p => p.s.z, a: p => p.s.a, k: p => p.s.k, cx: p => p.s.extra || [],
});

add({ id: 'z-znaky', c: ['promenne', 'operatory'], d: 2, t: 'Znak a jeho kód',
  p: { s: R(0, 1) },
  z: p => p.s ? 'Načti malé písmeno a vypiš ho velké bez použití <code>ToUpper</code> – jen pomocí kódu znaku (velká písmena mají kód o 32 menší). Pak vypiš písmeno, které je v abecedě o 3 dál.' : 'Načti jeden znak. Vypiš jeho číselný kód (<code>(int)znak</code>), znak před ním a za ním v tabulce a pořadí v abecedě (a = 1, b = 2 …) pomocí <code>znak - \'a\' + 1</code>.',
  a: p => p.s ? ['Načti znak', 'velke = (char)(znak − 32)', 'dalsi = (char)(znak + 3)', 'Vypiš'] : ['Načti znak', 'kód = (int)znak', 'předchozí = (char)(kód − 1), další = (char)(kód + 1)', 'pořadí = znak − \'a\' + 1', 'Vypiš'],
  k: p => '@string input "Zadej malé písmeno"\nchar ch = input[0];\n' + (p.s ? '@out $"Velké: {(char)(ch - 32)}"\n@out $"O 3 dál: {(char)(ch + 3)}"' : '@out $"Kód: {(int)ch}"\n@out $"Předchozí: {(char)(ch - 1)}, další: {(char)(ch + 1)}"\n@out $"Pořadí v abecedě: {ch - \'a\' + 1}"'),
});

add({ id: 'z-logika', c: ['operatory'], d: 1, t: 'Logické výrazy',
  p: { s: R(0, 1) },
  z: p => p.s ? 'Logická proměnná <code>bool</code> má jen dvě hodnoty: <code>true</code> (pravda) nebo <code>false</code> (nepravda). Výsledek porovnání jde do ní rovnou uložit, bez <code>if</code>.<br>1) Načti věk (celé číslo) a jestli má člověk řidičák – uživatel odpoví <code>a</code> nebo <code>n</code>.<br>2) Odpověď převeď na bool: <code>bool hasLicense = answer == "a";</code><br>3) Do dalších <code>bool</code> proměnných ulož: <b>je dospělý</b> (věk ≥ 18), <b>je teenager</b> (věk 13 až 19 – dvě podmínky spoj <code>&amp;&amp;</code>) a <b>smí řídit auto</b> (je dospělý <code>&amp;&amp;</code> má řidičák).<br>4) Všechny tři vypiš.' : 'Načti dvě celá čísla a a b. Bez <code>if</code> vypiš výsledky výrazů: a &gt; b, a == b, a != b, obě kladná (&amp;&amp;), aspoň jedno sudé (||), právě jedno záporné (^), !(a &gt; b).',
  ex: p => p.s ? 'věk 17, řidičák n → Dospělý: False, Teenager: True, Smí řídit: False' : '',
  a: () => [],
  k: p => p.s ? '@int age "Věk"\n@string answer "Máš řidičák? (a/n)"\nbool hasLicense = answer.Trim().ToLower() == "a";\nbool isAdult = age >= 18;\nbool isTeen = age >= 13 && age <= 19;\nbool canDrive = isAdult && hasLicense;\n@out $"Dospělý: {isAdult}"\n@out $"Teenager: {isTeen}"\n@out $"Smí řídit: {canDrive}"' : '@int a "a"\n@int b "b"\n@out $"a > b: {a > b}"\n@out $"a == b: {a == b}"\n@out $"a != b: {a != b}"\n@out $"obě kladná: {a > 0 && b > 0}"\n@out $"aspoň jedno sudé: {a % 2 == 0 || b % 2 == 0}"\n@out $"právě jedno záporné: {a < 0 ^ b < 0}"\n@out $"!(a > b): {!(a > b)}"',
});

add({ id: 'p-uhly', c: ['podminky'], d: 1, t: p => p.s ? 'Kvadrant bodu' : 'Trojúhelník podle úhlů',
  p: { s: R(0, 1) },
  z: p => p.s ? 'Načti souřadnice bodu x a y. Vypiš, ve kterém kvadrantu leží (I–IV), nebo jestli leží na ose x, ose y či v počátku.' : 'Načti dva úhly trojúhelníku ve stupních. Dopočítej třetí. Pokud vyjde 0 nebo méně, trojúhelník neexistuje. Jinak vypiš, jestli je ostroúhlý, pravoúhlý, nebo tupoúhlý.',
  a: p => p.s ? ['Načti x, y', 'Pokud x = 0 a y = 0 → počátek', 'Jinak pokud x = 0 → osa y; pokud y = 0 → osa x', 'Jinak podle znamének x a y urči kvadrant', 'Vypiš'] : ['Načti α, β', 'γ = 180 − α − β', 'Pokud α ≤ 0 nebo β ≤ 0 nebo γ ≤ 0 → neexistuje', 'Jinak pokud je některý úhel 90 → pravoúhlý', 'Jinak pokud je některý > 90 → tupoúhlý, jinak ostroúhlý'],
  k: p => p.s ? '@double x "x"\n@double y "y"\nif (x == 0 && y == 0)\n    @out "Bod leží v počátku."\nelse if (x == 0)\n    @out "Bod leží na ose y."\nelse if (y == 0)\n    @out "Bod leží na ose x."\nelse if (x > 0 && y > 0)\n    @out "I. kvadrant"\nelse if (x < 0 && y > 0)\n    @out "II. kvadrant"\nelse if (x < 0 && y < 0)\n    @out "III. kvadrant"\nelse\n    @out "IV. kvadrant"' : '@double alpha "Úhel α"\n@double beta "Úhel β"\ndouble gamma = 180 - alpha - beta;\nif (alpha <= 0 || beta <= 0 || gamma <= 0)\n    @out "Takový trojúhelník neexistuje."\nelse if (alpha == 90 || beta == 90 || gamma == 90)\n    @out $"γ = {gamma}°, trojúhelník je pravoúhlý."\nelse if (alpha > 90 || beta > 90 || gamma > 90)\n    @out $"γ = {gamma}°, trojúhelník je tupoúhlý."\nelse\n    @out $"γ = {gamma}°, trojúhelník je ostroúhlý."',
});

add({ id: 'p-tarif', c: ['podminky'], d: 2, t: p => p.s.t,
  p: { s: [
    { t: 'Parkovné', z: 'Parkoviště: první hodina zdarma, každá další započatá hodina 30 Kč, ale za den nejvýš 200 Kč. Načti délku parkování v minutách a vypiš cenu.', ex: '61 min → 30 Kč, 150 min → 60 Kč, 900 min → 200 Kč', k: '@int minutes "Doba parkování v minutách"\nint price;\nif (minutes <= 60)\n{\n    price = 0;\n}\nelse\n{\n    int paidHours = (minutes - 60 + 59) / 60;\n    price = paidHours * 30;\n    if (price > 200)\n        price = 200;\n}\n@out $"Parkovné: {price} Kč"', a: ['Načti minuty', 'Pokud ≤ 60, cena = 0', 'Jinak placené hodiny = (minuty − 60) zaokrouhleno nahoru na hodiny', '  cena = hodiny · 30, maximálně 200', 'Vypiš'] },
    { t: 'Cena taxíku', z: 'Taxík: nástupní sazba 60 Kč, každý km 28 Kč. V noci (22–6 h) je příplatek 20 % a jízda nad 30 km má slevu 10 % z ceny za kilometry. Načti km a hodinu jízdy, vypiš cenu.', ex: '10 km ve 23 h → (60 + 280) · 1,2 = 408 Kč', k: '@double km "Ujeté km"\n@int hour "Hodina (0-23)"\ndouble kmPrice = km * 28;\nif (km > 30)\n    kmPrice *= 0.9;\ndouble price = 60 + kmPrice;\nif (hour >= 22 || hour < 6)\n    price *= 1.2;\n@out $"Cena: {price:F0} Kč"', a: ['Načti km a hodinu', 'zaKm = km · 28; pokud km > 30, sleva 10 %', 'cena = 60 + zaKm', 'Pokud je noc (≥ 22 nebo < 6), cena · 1,2', 'Vypiš'] },
    { t: 'Poštovné podle hmotnosti', z: 'Balík do 2 kg stojí 89 Kč, do 5 kg 119 Kč, do 10 kg 159 Kč, do 30 kg 229 Kč, těžší pošta nevezme. Dobírka je +39 Kč (načti ano/ne). Načti hmotnost a vypiš cenu.', ex: '3,5 kg s dobírkou → 158 Kč', k: '@double weight "Hmotnost v kg"\n@string cod "Dobírka (ano/ne)"\nint price;\nif (weight <= 0 || weight > 30)\n{\n    @out "Takový balík nepošleme."\n}\nelse\n{\n    if (weight <= 2) price = 89;\n    else if (weight <= 5) price = 119;\n    else if (weight <= 10) price = 159;\n    else price = 229;\n    if (cod == "ano")\n        price += 39;\n    @out $"Poštovné: {price} Kč"\n}', a: ['Načti hmotnost a dobírku', 'Mimo rozsah → chyba', 'Jinak podle hmotnosti urči cenu', 'S dobírkou přičti 39', 'Vypiš'] },
  ] },
  z: p => p.s.z, ex: p => p.s.ex, a: p => p.s.a, k: p => p.s.k,
});

add({ id: 'p-login', c: ['podminky'], d: 1, t: p => p.s ? 'Doporučení oblečení' : 'Přihlášení',
  p: { s: R(0, 1), u: ['admin', 'jakub', 'student', 'dynamo'] },
  z: p => p.s ? 'Načti teplotu ve °C a jestli prší (ano/ne). Doporuč oblečení: pod 0 °C zimní bunda, 0–14 °C bunda, 15–22 °C mikina, nad 22 °C tričko. Když prší, přidej „a vezmi si deštník“.' : `V programu jsou uložené přihlašovací údaje: jméno „${p.u}“ a heslo „Heslo123“. Načti jméno a heslo. Vypiš „Přihlášeno“, „Špatné heslo“ (jméno sedí), nebo „Neznámý uživatel“. U jména nerozlišuj velikost písmen, u hesla ano.`,
  a: p => p.s ? ['Načti teplotu a déšť', 'Podle teploty (if – else if) vyber oblečení', 'Pokud prší, přidej deštník', 'Vypiš'] : ['Ulož správné jméno a heslo', 'Načti jméno a heslo', 'Pokud jméno (ToLower) nesedí → neznámý uživatel', 'Jinak pokud heslo nesedí → špatné heslo', 'Jinak přihlášeno'],
  k: p => p.s ? '@int temp "Teplota"\n@string rain "Prší (ano/ne)"\nstring advice;\nif (temp < 0) advice = "zimní bunda";\nelse if (temp < 15) advice = "bunda";\nelse if (temp <= 22) advice = "mikina";\nelse advice = "tričko";\nif (rain == "ano")\n    advice += " a vezmi si deštník";\n@out "Doporučuji: " + advice' : `const string User = "${p.u}";\nconst string Password = "Heslo123";\n@string name "Jméno"\n@string pass "Heslo"\nif (name.ToLower() != User)\n    @out "Neznámý uživatel."\nelse if (pass != Password)\n    @out "Špatné heslo."\nelse\n    @out $"Přihlášeno, vítej {name}!"`,
});

add({ id: 'p-datum', c: ['podminky'], d: 3, t: p => p.s ? 'Další den v kalendáři' : 'Je datum platné?',
  p: { s: R(0, 1) },
  z: p => p.s ? 'Načti datum (den, měsíc, rok) a vypiš datum následujícího dne. Pohlídej konec měsíce, konec roku a únor v přestupném roce. Nepoužívej <code>DateTime</code>.' : 'Načti den, měsíc a rok a zjisti, jestli takové datum existuje (třeba 31. 4. ani 29. 2. 2023 neexistují). Pro únor zohledni přestupný rok. Nepoužívej <code>DateTime</code>.',
  ex: p => p.s ? '28. 2. 2024 → 29. 2. 2024, 31. 12. 2025 → 1. 1. 2026' : '29. 2. 2024 platné, 29. 2. 2023 neplatné',
  a: p => ['Načti den, měsíc, rok', 'prestupny = (rok mod 4 = 0 a rok mod 100 ≠ 0) nebo rok mod 400 = 0', 'Podle měsíce urči počet dní (únor 28/29, duben, červen, září, listopad 30, jinak 31)', ...(p.s ? ['den + 1; pokud den > počet dní: den = 1, měsíc + 1', 'Pokud měsíc > 12: měsíc = 1, rok + 1', 'Vypiš nové datum'] : ['Platné, pokud 1 ≤ měsíc ≤ 12 a 1 ≤ den ≤ počet dní', 'Vypiš'])],
  k: p => '@int day "Den"\n@int month "Měsíc"\n@int year "Rok"\nbool leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;\nint daysInMonth;\nif (month == 2)\n    daysInMonth = leap ? 29 : 28;\nelse if (month == 4 || month == 6 || month == 9 || month == 11)\n    daysInMonth = 30;\nelse\n    daysInMonth = 31;\n\n' + (p.s ? 'day++;\nif (day > daysInMonth)\n{\n    day = 1;\n    month++;\n    if (month > 12)\n    {\n        month = 1;\n        year++;\n    }\n}\n@out $"Další den: {day}. {month}. {year}"' : 'bool valid = month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth;\nif (valid)\n    @out $"{day}. {month}. {year} je platné datum."\nelse\n    @out "Takové datum neexistuje."'),
});

add({ id: 'p-stoleti', c: ['podminky', 'operatory'], d: 1, t: p => p.s ? 'Římské číslice do 10' : 'Století z roku',
  p: { s: R(0, 1) },
  z: p => p.s ? 'Načti číslo 1–10 a pomocí <code>switch</code> ho vypiš římskými číslicemi. Pro jiné číslo vypiš chybu.' : 'Načti rok a vypiš, do kterého století patří (rok 2000 je ještě 20. století, 2001 už 21.). Pro rok 0 a menší vypiš chybu.',
  ex: p => p.s ? '7 → VII' : '1999 → 20. století, 2001 → 21. století',
  a: p => p.s ? ['Načti číslo', 'Podle čísla (switch) vyber římský zápis', 'Jinak chyba'] : ['Načti rok', 'Pokud rok ≤ 0 → chyba', 'století = (rok + 99) / 100', 'Vypiš'],
  k: p => p.s ? '@int n "Číslo 1-10"\nstring roman;\nswitch (n)\n{\n    case 1: roman = "I"; break;\n    case 2: roman = "II"; break;\n    case 3: roman = "III"; break;\n    case 4: roman = "IV"; break;\n    case 5: roman = "V"; break;\n    case 6: roman = "VI"; break;\n    case 7: roman = "VII"; break;\n    case 8: roman = "VIII"; break;\n    case 9: roman = "IX"; break;\n    case 10: roman = "X"; break;\n    default: roman = "neplatné číslo"; break;\n}\n@out roman' : '@int year "Rok"\nif (year <= 0)\n    @out "Rok musí být kladný."\nelse\n    @out $"Rok {year} patří do {(year + 99) / 100}. století."',
});

// ---------- cykly ----------
add({ id: 'c-mocniny', c: ['cykly'], d: 1, t: 'Tabulka mocnin',
  p: { n: R(8, 20) },
  z: p => `Vypiš tabulku pro čísla 1 až ${p.n}: číslo, jeho druhou a třetí mocninu a 2 na toto číslo. Hodnoty zarovnej do sloupců. Pro 2ⁿ použij proměnnou typu <code>long</code>, kterou v každém kroku zdvojnásobíš (bez <code>Math.Pow</code>).`,
  a: p => ['Vypiš hlavičku', 'mocnina2 = 1', `Pro n od 1 do ${p.n}:`, '  mocnina2 = mocnina2 · 2', '  Vypiš n, n², n³, mocnina2'],
  k: p => `@out $"{"n",4}{"n²",8}{"n³",10}{"2^n",12}"\nlong pow2 = 1;\nfor (int n = 1; n <= ${p.n}; n++)\n{\n    pow2 *= 2;\n    @out $"{n,4}{n * n,8}{n * n * n,10}{pow2,12}"\n}`.replace('@out $"{"n",4}{"n²",8}{"n³",10}{"2^n",12}"', 'string[] head = { "n", "n²", "n³", "2^n" };\n@out $"{head[0],4}{head[1],8}{head[2],10}{head[3],12}"'),
});

add({ id: 'c-posloupnost', c: ['cykly'], d: 1, t: p => p.s ? 'Geometrická posloupnost' : 'Aritmetická posloupnost',
  p: { s: R(0, 1), a1: R(1, 9), d: R(2, 7), n: R(6, 15) },
  z: p => p.s ? `Vypiš prvních ${p.n} členů geometrické posloupnosti s prvním členem ${p.a1} a kvocientem ${Math.min(p.d, 3)} (každý další člen je předchozí · q) a jejich součet. Použij <code>long</code>.` : `Vypiš prvních ${p.n} členů aritmetické posloupnosti s prvním členem ${p.a1} a diferencí ${p.d} (každý další člen je o d větší) a jejich součet.`,
  ex: p => { const q = Math.min(p.d, 3); const a = []; let x = p.a1; for (let i = 0; i < p.n; i++) { a.push(x); x = p.s ? x * q : x + p.d; } return a.join(', ') + ' (součet ' + sum(a) + ')'; },
  a: p => ['clen = a1, soucet = 0', `Opakuj ${p.n}×: vypiš clen, soucet += clen, clen = clen ${p.s ? '· q' : '+ d'}`, 'Vypiš soucet'],
  k: p => `long term = ${p.a1};\nlong total = 0;\nfor (int i = 1; i <= ${p.n}; i++)\n{\n    @outw term + " "\n    total += term;\n    term ${p.s ? '*= ' + Math.min(p.d, 3) : '+= ' + p.d};\n}\n@out\n@out $"Součet: {total}"`,
});

add({ id: 'c-pin', c: ['cykly', 'podminky'], d: 1, t: 'Zadání PINu na 3 pokusy',
  p: { pin: [1234, 2580, 4711, 8086, 1966, 2026], tries: [3, 4, 5] },
  z: p => `Správný PIN je ${p.pin}. Uživatel má ${p.tries} pokusy na jeho zadání. Po každém špatném pokusu vypiš, kolik pokusů zbývá. Při správném zadání vypiš „Přístup povolen“, po vyčerpání pokusů „Karta zablokována“.`,
  a: p => ['pokus = 0, spravne = ne', `Dokud pokus < ${p.tries} a není správně:`, '  Načti PIN, pokus + 1', '  Pokud sedí, spravne = ano, jinak vypiš zbývající pokusy', 'Vypiš výsledek'],
  k: p => `const int Pin = ${p.pin};\nint attempts = 0;\nbool ok = false;\nwhile (attempts < ${p.tries} && !ok)\n{\n    int input;\n    @ask input "Zadej PIN"\n    attempts++;\n    if (input == Pin)\n        ok = true;\n    else if (attempts < ${p.tries})\n        @out $"Špatně, zbývá {${p.tries} - attempts} pokusů."\n}\n@out ok ? "Přístup povolen." : "Karta zablokována."`,
});

add({ id: 'c-sachovnice-ryze', c: ['cykly'], d: 2, t: 'Rýže na šachovnici',
  p: { lim: [1000, 1000000, 1000000000] },
  z: p => `Na první pole šachovnice dáš 1 zrnko rýže, na druhé 2, na třetí 4 a na každé další dvojnásobek. Vypiš, na kolikátém poli poprvé leží víc než ${p.lim.toLocaleString('cs-CZ')} zrnek a kolik zrnek je celkem na prvních 64 polích. Použij typ <code>ulong</code> (celkový součet se do <code>long</code> nevejde).`,
  a: p => ['zrnka = 1, celkem = 0', 'Pro pole od 1 do 64:', '  celkem += zrnka', `  Pokud zrnka > ${p.lim} a pole ještě nebylo nalezeno, ulož ho`, '  zrnka = zrnka · 2', 'Vypiš pole a celkem'],
  k: p => `ulong grains = 1;\nulong total = 0;\nint found = 0;\nfor (int field = 1; field <= 64; field++)\n{\n    total += grains;\n    if (found == 0 && grains > ${p.lim})\n        found = field;\n    grains *= 2;\n}\n@out $"Víc než ${p.lim} zrnek je poprvé na {found}. poli."\n@out $"Celkem na šachovnici: {total} zrnek"`,
  cx: () => ['podminky'],
});

add({ id: 'c-soustavy', c: ['cykly'], d: 2, t: p => ['Převod do dvojkové soustavy', 'Převod z dvojkové soustavy', 'Převod do šestnáctkové soustavy'][p.s],
  p: { s: R(0, 2) },
  z: p => ['Načti nezáporné celé číslo a převeď ho do dvojkové soustavy opakovaným dělením dvěma. Zbytky skládej do řetězce zprava doleva (<code>zbytek + vysledek</code>).', 'Načti číslo ve dvojkové soustavě jako text (např. „101101“) a převeď ho na desítkové číslo: projdi znaky zleva a v každém kroku <code>cislo = cislo * 2 + cifra</code>.', 'Načti nezáporné celé číslo a převeď ho do šestnáctkové soustavy (cifry 0–9 a A–F) opakovaným dělením 16. Cifry vybírej z řetězce <code>"0123456789ABCDEF"</code>.'][p.s],
  ex: p => ['45 → 101101', '101101 → 45', '255 → FF, 4096 → 1000'][p.s],
  a: p => [['Načti n', 'Pokud n = 0, výsledek „0“', 'Dokud n > 0: vysledek = (n mod 2) + vysledek, n = n / 2', 'Vypiš'], ['Načti text', 'cislo = 0', 'Pro každý znak: cislo = cislo · 2 + (znak − \'0\')', 'Vypiš'], ['Načti n', 'Dokud n > 0: vysledek = cifry[n mod 16] + vysledek, n = n / 16', 'Vypiš']][p.s],
  k: p => ['@int n "Zadej číslo"\nstring binary = n == 0 ? "0" : "";\nwhile (n > 0)\n{\n    binary = (n % 2) + binary;\n    n /= 2;\n}\n@out $"Dvojkově: {binary}"', '@string binary "Zadej dvojkové číslo"\nint number = 0;\nfor (int i = 0; i < binary.Length; i++)\n{\n    number = number * 2 + (binary[i] - \'0\');\n}\n@out $"Desítkově: {number}"', '@int n "Zadej číslo"\nstring digits = "0123456789ABCDEF";\nstring hex = n == 0 ? "0" : "";\nwhile (n > 0)\n{\n    hex = digits[n % 16] + hex;\n    n /= 16;\n}\n@out $"Šestnáctkově: {hex}"'][p.s],
});

add({ id: 'c-hledani-cisel', c: ['cykly', 'podminky'], d: 2, t: p => p.s.t,
  p: { s: [
    { t: 'Čísla s daným ciferným součtem', z: 'Načti ciferný součet S. Vypiš všechna čísla od 1 do 1000, jejichž ciferný součet je S, a jejich počet.', k: '@int target "Ciferný součet"\nint count = 0;\nfor (int n = 1; n <= 1000; n++)\n{\n    int x = n, digitSum = 0;\n    while (x > 0)\n    {\n        digitSum += x % 10;\n        x /= 10;\n    }\n    if (digitSum == target)\n    {\n        @outw n + " "\n        count++;\n    }\n}\n@out\n@out $"Počet: {count}"', a: ['Pro n od 1 do 1000:', '  Spočítej ciferný součet n (vnitřní while)', '  Pokud se rovná S, vypiš n a zvyš počet', 'Vypiš počet'] },
    { t: 'Šťastné časy na hodinách', z: 'Digitální hodiny ukazují HH:MM. Vypiš všechny časy za den, které se čtou stejně zepředu i zezadu (např. 12:21, 05:50), a jejich počet.', k: 'int count = 0;\nfor (int h = 0; h < 24; h++)\n{\n    for (int m = 0; m < 60; m++)\n    {\n        if (h / 10 == m % 10 && h % 10 == m / 10)\n        {\n            @out $"{h:D2}:{m:D2}"\n            count++;\n        }\n    }\n}\n@out $"Počet: {count}"', a: ['Pro hodiny 0–23 a minuty 0–59:', '  Pokud první cifra hodin = poslední cifra minut a druhá cifra hodin = první cifra minut, vypiš čas', 'Vypiš počet'] },
    { t: 'Rozměnění na mince', z: 'Kolika způsoby lze zaplatit 20 Kč mincemi 1, 2 a 5 Kč? Vypiš všechny kombinace (počet pětikorun, dvoukorun, korun) a jejich počet. Použij vnořené cykly.', k: 'int count = 0;\nfor (int fives = 0; fives <= 4; fives++)\n{\n    for (int twos = 0; twos <= 10; twos++)\n    {\n        int ones = 20 - 5 * fives - 2 * twos;\n        if (ones >= 0)\n        {\n            @out $"{fives}× 5 Kč, {twos}× 2 Kč, {ones}× 1 Kč"\n            count++;\n        }\n    }\n}\n@out $"Počet způsobů: {count}"', a: ['Pro počet pětikorun 0–4 a dvoukorun 0–10:', '  koruny = 20 − 5 · pět − 2 · dvě', '  Pokud koruny ≥ 0, vypiš kombinaci a zvyš počet', 'Vypiš počet'] },
  ] },
  z: p => p.s.z, a: p => p.s.a, k: p => p.s.k,
});

add({ id: 'c-odmocnina', c: ['cykly'], d: 3, t: 'Odmocnina Newtonovou metodou',
  p: { eps: ['0.01', '0.0001', '0.000001'] },
  z: p => `Napiš výpočet druhé odmocniny bez <code>Math.Sqrt</code>. Začni odhadem x = číslo / 2 a opakuj x = (x + číslo / x) / 2, dokud se dva po sobě jdoucí odhady neliší o méně než ${p.eps.replace('.', ',')}. Vypiš každý krok, výsledek a pro kontrolu <code>Math.Sqrt</code>.`,
  a: p => ['Načti číslo', 'x = číslo / 2', 'Opakuj: predchozi = x, x = (x + číslo / x) / 2, vypiš x', `Dokud |x − predchozi| ≥ ${p.eps}`, 'Vypiš výsledek'],
  k: p => `@double number "Zadej kladné číslo"\ndouble x = number / 2;\ndouble previous;\nint step = 0;\ndo\n{\n    previous = x;\n    x = (x + number / x) / 2;\n    step++;\n    @out $"Krok {step}: {x}"\n} while (Math.Abs(x - previous) >= ${p.eps});\n@out $"√{number} ≈ {x}"\n@out $"Math.Sqrt: {Math.Sqrt(number)}"`,
  cx: () => ['preddef'],
});

add({ id: 'c-pascal', c: ['cykly'], d: 3, t: p => p.s ? 'Číselný trojúhelník' : 'Pascalův trojúhelník',
  p: { s: R(0, 1), n: R(5, 10) },
  z: p => p.s ? `Vypiš číselný trojúhelník o ${p.n} řádcích: v řádku r jsou čísla 1, 2, …, r a pak zase dolů …, 2, 1 (např. 1 2 3 2 1). Řádky zarovnej doprostřed mezerami.` : `Vypiš prvních ${p.n} řádků Pascalova trojúhelníku. Každé číslo spočítej z předchozího v řádku: c = c · (r − k) / (k + 1), kde r je číslo řádku od 0 a k pozice od 0.`,
  a: p => p.s ? [`Pro řádek r od 1 do ${p.n}:`, '  vypiš (n − r) · 2 mezer', '  vypiš čísla 1 až r, pak r − 1 až 1', '  odřádkuj'] : [`Pro řádek r od 0 do ${p.n - 1}:`, '  c = 1', '  Pro k od 0 do r: vypiš c, c = c · (r − k) / (k + 1)', '  odřádkuj'],
  k: p => p.s ? `int n = ${p.n};\nfor (int r = 1; r <= n; r++)\n{\n    @outw new string(' ', (n - r) * 2)\n    for (int i = 1; i <= r; i++)\n        @outw $"{i,2}"\n    for (int i = r - 1; i >= 1; i--)\n        @outw $"{i,2}"\n    @out\n}` : `int n = ${p.n};\nfor (int r = 0; r < n; r++)\n{\n    @outw new string(' ', (n - r) * 2)\n    long c = 1;\n    for (int k = 0; k <= r; k++)\n    {\n        @outw $"{c,4}"\n        c = c * (r - k) / (k + 1);\n    }\n    @out\n}`,
});
