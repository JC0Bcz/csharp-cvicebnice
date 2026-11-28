// ===================== ZÁKLADY: proměnné, operátory, vstup/výstup =====================
add({ id: 'z-tvar', c: ['operatory'], d: 1, t: p => `Obsah a obvod: ${p.s.n}`,
  p: { s: [
    { n: 'obdélník', in: [['a', 'Zadej stranu a'], ['b', 'Zadej stranu b']], obs: 'a * b', obv: '2 * (a + b)', alg: 'S = a · b, o = 2 · (a + b)' },
    { n: 'čtverec', in: [['a', 'Zadej stranu a']], obs: 'a * a', obv: '4 * a', alg: 'S = a · a, o = 4 · a' },
    { n: 'pravoúhlý trojúhelník', in: [['a', 'Zadej odvěsnu a'], ['b', 'Zadej odvěsnu b']], obs: 'a * b / 2', obv: 'a + b + Math.Sqrt(a * a + b * b)', alg: 'S = a · b / 2, c = √(a² + b²), o = a + b + c' },
    { n: 'lichoběžník', in: [['a', 'Zadej základnu a'], ['c', 'Zadej základnu c'], ['v', 'Zadej výšku v'], ['b', 'Zadej rameno b'], ['d', 'Zadej rameno d']], obs: '(a + c) * v / 2', obv: 'a + b + c + d', alg: 'S = (a + c) · v / 2, o = a + b + c + d' },
  ], dec: R(0, 1) },
  z: p => `Napiš program, který načte rozměry útvaru <b>${p.s.n}</b> (desetinná čísla) a vypíše jeho obsah a obvod${p.dec ? ' zaokrouhlené na 2 desetinná místa' : ''}.`,
  a: p => ['Načti ' + p.s.in.map(x => x[0]).join(', '), 'Vypočítej ' + p.s.alg, 'Vypiš obsah a obvod'],
  k: p => p.s.in.map(([v, pr]) => `@double ${v} "${pr}"`).join('\n') + `\n\ndouble area = ${p.s.obs};\ndouble perimeter = ${p.s.obv};\n\n@out $"Obsah: {area${p.dec ? ':F2' : ''}}"\n@out $"Obvod: {perimeter${p.dec ? ':F2' : ''}}"`,
});

add({ id: 'z-prevod', c: ['operatory'], d: 1, t: p => `Převodník: ${p.s.n}`,
  p: { s: [
    { n: '°C → °F', v: 'celsius', pr: 'Zadej teplotu ve °C', f: 'celsius * 9 / 5 + 32', o: 'fahrenheit', u: '°F', alg: 'F = C · 9 / 5 + 32' },
    { n: '°F → °C', v: 'fahrenheit', pr: 'Zadej teplotu ve °F', f: '(fahrenheit - 32) * 5 / 9', o: 'celsius', u: '°C', alg: 'C = (F − 32) · 5 / 9' },
    { n: 'km/h → m/s', v: 'kmh', pr: 'Zadej rychlost v km/h', f: 'kmh / 3.6', o: 'ms', u: 'm/s', alg: 'v = km/h ÷ 3,6' },
    { n: 'palce → cm', v: 'inches', pr: 'Zadej délku v palcích', f: 'inches * 2.54', o: 'cm', u: 'cm', alg: 'cm = palce · 2,54' },
    { n: 'míle → km', v: 'miles', pr: 'Zadej vzdálenost v mílích', f: 'miles * 1.609', o: 'km', u: 'km', alg: 'km = míle · 1,609' },
    { n: 'kg → libry', v: 'kg', pr: 'Zadej hmotnost v kg', f: 'kg * 2.2046', o: 'lb', u: 'lb', alg: 'lb = kg · 2,2046' },
  ] },
  z: p => `Napiš převodník <b>${p.s.n}</b>. Uživatel zadá hodnotu (desetinné číslo), program vypíše převedenou hodnotu zaokrouhlenou na 1 desetinné místo.`,
  a: p => ['Načti hodnotu', 'Vypočítej ' + p.s.alg, 'Vypiš výsledek'],
  k: p => `@double ${p.s.v} "${p.s.pr}"\ndouble ${p.s.o} = ${p.s.f};\n@out $"Výsledek: {${p.s.o}:F1} ${p.s.u}"`,
});

add({ id: 'z-mena', c: ['operatory'], d: 1, t: 'Převod měny',
  p: { m: [['EUR', 24.3], ['USD', 22.6], ['GBP', 29.1], ['PLN', 5.7], ['CHF', 26.2]], dir: R(0, 1) },
  z: p => p.dir ? `Napiš program, který převede částku v Kč na <b>${p.m[0]}</b>. Kurz je ${czn(p.m[1])} Kč za 1 ${p.m[0]}. Výsledek vypiš na 2 desetinná místa.` : `Napiš program, který převede částku v <b>${p.m[0]}</b> na Kč (kurz ${czn(p.m[1])} Kč za 1 ${p.m[0]}). Výsledek vypiš na 2 desetinná místa.`,
  ex: p => p.dir ? `1000 Kč → ${cz(1000 / p.m[1])} ${p.m[0]}` : `100 ${p.m[0]} → ${cz(100 * p.m[1])} Kč`,
  a: p => ['Ulož kurz do konstanty', 'Načti částku', p.dir ? 'Vyděl částku kurzem' : 'Vynásob částku kurzem', 'Vypiš výsledek na 2 desetinná místa'],
  k: p => `const double Rate = ${p.m[1]};\n` + (p.dir ? `@double czk "Zadej částku v Kč"\ndouble result = czk / Rate;\n@out $"{czk} Kč = {result:F2} ${p.m[0]}"` : `@double amount "Zadej částku v ${p.m[0]}"\ndouble result = amount * Rate;\n@out $"{amount} ${p.m[0]} = {result:F2} Kč"`),
});

add({ id: 'z-cas', c: ['operatory'], d: 2, t: p => p.s.t,
  p: { s: [
    { t: 'Sekundy na hodiny, minuty a sekundy', z: 'načte počet sekund (celé číslo) a vypíše, kolik je to hodin, minut a sekund. Použij celočíselné dělení <code>/</code> a zbytek <code>%</code>.', ex: '3725 → 1 h 2 min 5 s', k: '@int total "Zadej počet sekund"\nint hours = total / 3600;\nint minutes = total % 3600 / 60;\nint seconds = total % 60;\n@out $"{hours} h {minutes} min {seconds} s"', a: ['Načti počet sekund', 'hodiny = sekundy / 3600', 'minuty = (sekundy mod 3600) / 60', 'zbytek sekund = sekundy mod 60', 'Vypiš výsledek'] },
    { t: 'Minuty na dny, hodiny a minuty', z: 'načte počet minut a vypíše, kolik je to dní, hodin a minut.', ex: '1505 → 1 d 1 h 5 min', k: '@int total "Zadej počet minut"\nint days = total / 1440;\nint hours = total % 1440 / 60;\nint minutes = total % 60;\n@out $"{days} d {hours} h {minutes} min"', a: ['Načti minuty', 'dny = minuty / 1440', 'hodiny = (minuty mod 1440) / 60', 'minuty = minuty mod 60', 'Vypiš'] },
    { t: 'Rozměnění peněz', z: 'načte částku v Kč a vypíše, kolika nejméně bankovkami a mincemi 1000, 500, 200, 100, 50, 20 a 10 Kč ji lze vyplatit (zbytek pod 10 Kč vypiš zvlášť). Zatím bez cyklu a pole.', ex: '1780 → 1× 1000, 1× 500, 1× 200, 0× 100, 1× 50, 1× 20, 1× 10, zbytek 0', k: '@int amount "Zadej částku v Kč"\nint rest = amount;\nint n1000 = rest / 1000; rest %= 1000;\nint n500 = rest / 500; rest %= 500;\nint n200 = rest / 200; rest %= 200;\nint n100 = rest / 100; rest %= 100;\nint n50 = rest / 50; rest %= 50;\nint n20 = rest / 20; rest %= 20;\nint n10 = rest / 10; rest %= 10;\n@out $"1000 Kč: {n1000}×, 500 Kč: {n500}×, 200 Kč: {n200}×, 100 Kč: {n100}×"\n@out $"50 Kč: {n50}×, 20 Kč: {n20}×, 10 Kč: {n10}×, zbytek: {rest} Kč"', a: ['Načti částku', 'Pro každou hodnotu bankovky: počet = zbytek / hodnota, zbytek = zbytek mod hodnota', 'Vypiš počty a zbytek'] },
  ] },
  z: p => `Napiš program, který ${p.s.z}`, ex: p => p.s.ex, a: p => p.s.a, k: p => p.s.k,
});

add({ id: 'z-prumer', c: ['operatory', 'vstup'], d: 1, t: p => `Průměr ${p.n} čísel`,
  p: { n: R(2, 5) },
  z: p => `Načti ${p.n} celá čísla a vypiš jejich součet a průměr na 2 desetinná místa. Pozor: průměr celých čísel musí vyjít desetinně (přetypuj na <code>double</code>).`,
  a: p => [`Načti ${p.n} čísla`, 'Sečti je', 'průměr = (double)součet / ' + p.n, 'Vypiš součet a průměr'],
  k: p => Array.from({ length: p.n }, (_, i) => `@int n${i + 1} "Zadej ${i + 1}. číslo"`).join('\n') + `\nint total = ${Array.from({ length: p.n }, (_, i) => 'n' + (i + 1)).join(' + ')};\ndouble average = (double)total / ${p.n};\n@out $"Součet: {total}"\n@out $"Průměr: {average:F2}"`,
});

add({ id: 'z-swap', c: ['promenne'], d: 1, t: 'Prohození dvou proměnných',
  p: { s: R(0, 1) },
  z: p => `Načti do proměnných <code>a</code> a <code>b</code> dvě celá čísla a prohoď jejich hodnoty ${p.s ? '<b>bez použití třetí proměnné</b> (pomocí sčítání a odčítání)' : 'pomocí pomocné proměnné'}. Vypiš hodnoty před a po prohození.`,
  ex: () => 'a = 3, b = 8 → a = 8, b = 3',
  a: p => p.s ? ['Načti a, b', 'a = a + b', 'b = a − b', 'a = a − b', 'Vypiš a, b'] : ['Načti a, b', 'pom = a', 'a = b', 'b = pom', 'Vypiš a, b'],
  k: p => `@int a "Zadej a"\n@int b "Zadej b"\n@out $"Před: a = {a}, b = {b}"\n` + (p.s ? 'a = a + b;\nb = a - b;\na = a - b;\n' : 'int temp = a;\na = b;\nb = temp;\n') + '@out $"Po: a = {a}, b = {b}"',
});

add({ id: 'z-nakup', c: ['operatory'], d: 1, t: 'Cena s DPH a slevou',
  p: { sl: R(5, 30), dph: [21, 12] },
  z: p => `Uživatel zadá cenu výrobku bez DPH a počet kusů. Program spočítá cenu s DPH ${p.dph} %, odečte slevu ${p.sl} % a vypíše mezivýsledky i konečnou cenu na 2 desetinná místa.`,
  ex: p => `cena 100, 3 ks → bez DPH 300, s DPH ${cz(300 * (1 + p.dph / 100))}, po slevě ${cz(300 * (1 + p.dph / 100) * (1 - p.sl / 100))} Kč`,
  a: p => ['Načti cenu a počet kusů', 'celkem = cena · kusy', `sDph = celkem · ${1 + p.dph / 100}`, `poSleve = sDph · (1 − ${p.sl}/100)`, 'Vypiš výsledky'],
  k: p => `const double Vat = ${p.dph / 100};\nconst double Discount = ${p.sl / 100};\n\n@double price "Zadej cenu bez DPH"\n@int count "Zadej počet kusů"\n\ndouble total = price * count;\ndouble withVat = total * (1 + Vat);\ndouble final = withVat * (1 - Discount);\n\n@out $"Bez DPH: {total:F2} Kč"\n@out $"S DPH: {withVat:F2} Kč"\n@out $"Po slevě ${p.sl} %: {final:F2} Kč"`,
});

add({ id: 'z-cifry3', c: ['operatory'], d: 2, t: 'Rozklad trojmístného čísla',
  p: { s: R(0, 2) },
  z: p => ['Načti trojmístné číslo a vypiš jeho cifry (stovky, desítky, jednotky) a jejich součet.', 'Načti trojmístné číslo a vypiš ho pozpátku jako číslo (např. 472 → 274). Bez řetězců, jen <code>/</code> a <code>%</code>.', 'Načti čtyřmístné číslo a vypiš součin jeho cifer.'][p.s],
  ex: p => ['472 → 4, 7, 2, součet 13', '472 → 274', '2345 → 120'][p.s],
  a: p => ['Načti číslo n', 'jednotky = n mod 10', 'desítky = (n / 10) mod 10', p.s === 2 ? 'stovky = (n / 100) mod 10, tisíce = n / 1000' : 'stovky = n / 100', ['Vypiš cifry a součet', 'obrácené = jednotky · 100 + desítky · 10 + stovky, vypiš', 'Vypiš součin cifer'][p.s]],
  k: p => p.s === 2 ? '@int n "Zadej čtyřmístné číslo"\nint ones = n % 10;\nint tens = n / 10 % 10;\nint hundreds = n / 100 % 10;\nint thousands = n / 1000;\n@out $"Součin cifer: {ones * tens * hundreds * thousands}"' :
    '@int n "Zadej trojmístné číslo"\nint ones = n % 10;\nint tens = n / 10 % 10;\nint hundreds = n / 100;\n' + (p.s === 0 ? '@out $"Stovky: {hundreds}, desítky: {tens}, jednotky: {ones}"\n@out $"Součet cifer: {hundreds + tens + ones}"' : 'int reversed = ones * 100 + tens * 10 + hundreds;\n@out $"Pozpátku: {reversed}"'),
});

add({ id: 'z-deleni', c: ['operatory'], d: 1, t: p => p.s.t,
  p: { s: [
    { t: 'Bonbóny pro děti', z: 'Uživatel zadá počet bonbónů a počet dětí. Vypiš, kolik bonbónů dostane každé dítě a kolik jich zbude.', a: 'na dítě', b: 'zbyde', v1: 'candies', v2: 'children', p1: 'Zadej počet bonbónů', p2: 'Zadej počet dětí' },
    { t: 'Autobusy na výlet', z: 'Uživatel zadá počet žáků a kapacitu autobusu. Vypiš, kolik autobusů je plně obsazených a kolik žáků zbude do posledního.', a: 'plných autobusů', b: 'zbylých žáků', v1: 'pupils', v2: 'capacity', p1: 'Zadej počet žáků', p2: 'Zadej kapacitu autobusu' },
    { t: 'Krabice vajec', z: 'Uživatel zadá počet vajec a kolik se jich vejde do krabice. Vypiš, kolik je plných krabic a kolik vajec zbude.', a: 'plných krabic', b: 'zbylých vajec', v1: 'eggs', v2: 'perBox', p1: 'Zadej počet vajec', p2: 'Zadej velikost krabice' },
  ] },
  z: p => p.s.z + ' Použij <code>/</code> a <code>%</code>.',
  a: p => ['Načti obě čísla', 'podíl = první / druhé (celočíselně)', 'zbytek = první mod druhé', 'Vypiš podíl a zbytek'],
  k: p => `@int ${p.s.v1} "${p.s.p1}"\n@int ${p.s.v2} "${p.s.p2}"\n@out $"${cap(p.s.a)}: {${p.s.v1} / ${p.s.v2}}"\n@out $"${cap(p.s.b)}: {${p.s.v1} % ${p.s.v2}}"`,
});

add({ id: 'z-kalk', c: ['vstup', 'operatory'], d: 1, t: 'Mini kalkulačka',
  p: { t: ['int', 'double'] },
  z: p => `Načti dvě ${p.t === 'int' ? 'celá' : 'desetinná'} čísla a vypiš jejich součet, rozdíl, součin a podíl, každý na samostatném řádku ve tvaru <code>a + b = c</code>.${p.t === 'int' ? ' U podílu vypiš i zbytek po dělení.' : ' Podíl zaokrouhli na 3 desetinná místa.'}`,
  ex: p => p.t === 'int' ? '7 a 2 → 7 + 2 = 9, 7 − 2 = 5, 7 · 2 = 14, 7 / 2 = 3 zbytek 1' : '7,5 a 2 → … 7,5 / 2 = 3,750',
  a: () => ['Načti a, b', 'Spočítej a vypiš a + b', 'Spočítej a vypiš a − b', 'Spočítej a vypiš a · b', 'Spočítej a vypiš a / b'],
  k: p => `@${p.t} a "Zadej první číslo"\n@${p.t} b "Zadej druhé číslo"\n@out $"{a} + {b} = {a + b}"\n@out $"{a} - {b} = {a - b}"\n@out $"{a} * {b} = {a * b}"\n` + (p.t === 'int' ? '@out $"{a} / {b} = {a / b} zbytek {a % b}"' : '@out $"{a} / {b} = {a / b:F3}"'),
});

add({ id: 'z-fyzika', c: ['operatory'], d: 1, t: p => p.s.t,
  p: { s: [
    { t: 'Průměrná rychlost', z: 'načte ujetou vzdálenost v km a čas v minutách a vypíše průměrnou rychlost v km/h', k: '@double distance "Zadej vzdálenost v km"\n@double minutes "Zadej čas v minutách"\ndouble speed = distance / (minutes / 60);\n@out $"Průměrná rychlost: {speed:F1} km/h"', a: ['Načti km a minuty', 'hodiny = minuty / 60', 'rychlost = km / hodiny', 'Vypiš'] },
    { t: 'Spotřeba auta', z: 'načte ujeté km a natankované litry a vypíše spotřebu na 100 km a cenu jízdy (cena litru se také zadá)', k: '@double km "Zadej ujeté km"\n@double liters "Zadej spotřebované litry"\n@double pricePerLiter "Zadej cenu za litr"\ndouble consumption = liters / km * 100;\ndouble cost = liters * pricePerLiter;\n@out $"Spotřeba: {consumption:F2} l/100 km"\n@out $"Cena jízdy: {cost:F2} Kč"', a: ['Načti km, litry, cenu', 'spotřeba = litry / km · 100', 'cena = litry · cena za litr', 'Vypiš'] },
    { t: 'Úspěšnost střelce', z: 'načte počet střel a počet gólů hráče a vypíše úspěšnost střelby v procentech (na 1 desetinné místo)', k: '@int shots "Zadej počet střel"\n@int goals "Zadej počet gólů"\ndouble percent = (double)goals / shots * 100;\n@out $"Úspěšnost: {percent:F1} %"', a: ['Načti střely a góly', 'úspěšnost = góly / střely · 100 (desetinně!)', 'Vypiš'] },
    { t: 'Věk z roku narození', z: 'načte jméno a rok narození a vypíše „Ahoj Jméno, letos ti bude X let.“ Aktuální rok zjisti pomocí <code>DateTime.Now.Year</code>', k: '@string name "Zadej jméno"\n@int year "Zadej rok narození"\nint age = DateTime.Now.Year - year;\n@out $"Ahoj {name}, letos ti bude {age} let."', a: ['Načti jméno a rok', 'věk = aktuální rok − rok narození', 'Vypiš pozdrav'] },
    { t: 'Kolik vydělám', z: 'načte hodinovou mzdu a počet odpracovaných hodin za týden a vypíše výdělek za týden, měsíc (4 týdny) a rok (52 týdnů)', k: '@double wage "Zadej hodinovou mzdu"\n@double hours "Zadej hodiny za týden"\ndouble week = wage * hours;\n@out $"Týdně: {week:F0} Kč"\n@out $"Měsíčně: {week * 4:F0} Kč"\n@out $"Ročně: {week * 52:F0} Kč"', a: ['Načti mzdu a hodiny', 'týden = mzda · hodiny', 'Vypiš týden, ·4, ·52'] },
  ] },
  z: p => `Napiš program, který ${p.s.z}.`, a: p => p.s.a, k: p => p.s.k,
});

add({ id: 'z-format', c: ['vstup'], d: 2, t: 'Formátování výstupu',
  p: { n: [1234.5678, 98765.4321, 3.14159, 0.5, 1500000.75] },
  z: p => `Ulož do proměnné číslo <code>${czn(p.n)}</code> a vypiš ho: a) zaokrouhlené na 2 desetinná místa (<code>F2</code>), b) s oddělovači tisíců (<code>N2</code>), c) jako měnu (<code>C</code>), d) jako celé číslo (<code>F0</code>), e) zarovnané doprava na šířku 15 znaků.`,
  a: () => ['Ulož číslo do proměnné typu double', 'Vypiš ho postupně s formáty F2, N2, C, F0', 'Vypiš ho se zarovnáním {x,15}'],
  k: p => `double number = ${p.n};\n@out $"F2: {number:F2}"\n@out $"N2: {number:N2}"\n@out $"Měna: {number:C}"\n@out $"F0: {number:F0}"\n@out $"Doprava: [{number,15:F2}]"`,
});

add({ id: 'z-typy', c: ['promenne'], d: 2, t: 'Rozsahy datových typů',
  p: { s: R(0, 1) },
  z: p => p.s ? 'Vypiš nejmenší a největší hodnotu typů <code>byte</code>, <code>short</code>, <code>int</code>, <code>long</code> a <code>double</code> (pomocí <code>int.MinValue</code> apod.). Pak do proměnné <code>int</code> ulož <code>int.MaxValue</code>, přičti 1 a vypiš, co se stalo.' : 'Deklaruj proměnné typů <code>int</code>, <code>double</code>, <code>char</code>, <code>bool</code> a <code>string</code>, přiřaď jim hodnoty a vypiš je. Pak vyzkoušej převody: <code>double</code> → <code>int</code> přetypováním, <code>int</code> → <code>string</code> pomocí <code>ToString()</code> a <code>string</code> → <code>int</code> pomocí <code>Convert.ToInt32</code>.',
  a: p => p.s ? ['Vypiš MinValue a MaxValue pro každý typ', 'x = int.MaxValue', 'x = x + 1', 'Vypiš x (přeteče na int.MinValue)'] : ['Deklaruj a vypiš proměnné', 'Přetypuj double na int a vypiš', 'Převeď int na string a zpět, vypiš'],
  k: p => p.s ? '@out $"byte: {byte.MinValue} až {byte.MaxValue}"\n@out $"short: {short.MinValue} až {short.MaxValue}"\n@out $"int: {int.MinValue} až {int.MaxValue}"\n@out $"long: {long.MinValue} až {long.MaxValue}"\n@out $"double: {double.MinValue} až {double.MaxValue}"\n\nint x = int.MaxValue;\nx = x + 1;\n@out $"int.MaxValue + 1 = {x}"' :
    'int age = 17;\ndouble height = 182.5;\nchar letter = \'J\';\nbool isStudent = true;\nstring name = "Jakub";\n@out $"{name}, {age} let, {height} cm, {letter}, student: {isStudent}"\n\nint rounded = (int)height;\nstring text = age.ToString();\nint back = Convert.ToInt32("42");\n@out $"(int)182.5 = {rounded}"\n@out $"text: {text}, zpět na číslo: {back + 1}"',
});

// ===================== PODMÍNKY =====================
add({ id: 'p-sude', c: ['podminky'], d: 1, t: p => p.s.t,
  p: { s: [
    { t: 'Sudé nebo liché', z: 'Načti celé číslo a vypiš, zda je sudé, nebo liché.', a: ['Načti n', 'Pokud n mod 2 = 0, vypiš „sudé“', 'Jinak vypiš „liché“'], k: '@int n "Zadej celé číslo"\nif (n % 2 == 0)\n{\n    @out "Číslo je sudé."\n}\nelse\n{\n    @out "Číslo je liché."\n}' },
    { t: 'Kladné, záporné, nula', z: 'Načti celé číslo a vypiš, zda je kladné, záporné, nebo nula.', a: ['Načti n', 'Pokud n > 0, vypiš „kladné“', 'Jinak pokud n < 0, vypiš „záporné“', 'Jinak vypiš „nula“'], k: '@int n "Zadej celé číslo"\nif (n > 0)\n{\n    @out "Kladné"\n}\nelse if (n < 0)\n{\n    @out "Záporné"\n}\nelse\n{\n    @out "Nula"\n}' },
    { t: 'Dělitelnost', z: 'Načti celé číslo a vypiš, zda je dělitelné 3, 5, oběma, nebo ani jedním (FizzBuzz pro jedno číslo: „Fizz“, „Buzz“, „FizzBuzz“, nebo číslo).', a: ['Načti n', 'Pokud n mod 15 = 0, vypiš FizzBuzz', 'Jinak pokud n mod 3 = 0, vypiš Fizz', 'Jinak pokud n mod 5 = 0, vypiš Buzz', 'Jinak vypiš n'], k: '@int n "Zadej číslo"\nif (n % 15 == 0)\n    @out "FizzBuzz"\nelse if (n % 3 == 0)\n    @out "Fizz"\nelse if (n % 5 == 0)\n    @out "Buzz"\nelse\n    @out n.ToString()' },
  ] },
  z: p => p.s.z, a: p => p.s.a, k: p => p.s.k,
});

add({ id: 'p-max', c: ['podminky'], d: 1, t: p => p.n === 2 ? (p.mn ? 'Menší ze dvou čísel' : 'Větší ze dvou čísel') : (p.mn ? 'Nejmenší ze tří čísel' : 'Největší ze tří čísel'),
  p: { n: [2, 3], mn: R(0, 1) },
  z: p => `Načti ${p.n} celá čísla a vypiš to ${p.mn ? 'nejmenší' : 'největší'} z nich. Nepoužívej <code>Math.${p.mn ? 'Min' : 'Max'}</code>, jen <code>if</code>.${p.n === 2 ? ' Pokud jsou si rovna, vypiš to.' : ''}`,
  a: p => p.n === 2 ? ['Načti a, b', `Pokud a ${p.mn ? '<' : '>'} b, vypiš a`, `Jinak pokud b ${p.mn ? '<' : '>'} a, vypiš b`, 'Jinak vypiš „jsou stejná“'] : ['Načti a, b, c', 'vysledek = a', `Pokud b ${p.mn ? '<' : '>'} vysledek, vysledek = b`, `Pokud c ${p.mn ? '<' : '>'} vysledek, vysledek = c`, 'Vypiš vysledek'],
  k: p => { const op = p.mn ? '<' : '>'; const w = p.mn ? 'Menší' : 'Větší';
    return p.n === 2 ? `@int a "Zadej a"\n@int b "Zadej b"\nif (a ${op} b)\n{\n    @out $"${w} je {a}"\n}\nelse if (b ${op} a)\n{\n    @out $"${w} je {b}"\n}\nelse\n{\n    @out "Čísla jsou stejná."\n}` :
      `@int a "Zadej a"\n@int b "Zadej b"\n@int c "Zadej c"\nint result = a;\nif (b ${op} result)\n    result = b;\nif (c ${op} result)\n    result = c;\n@out $"${p.mn ? 'Nejmenší' : 'Největší'} je {result}"`; },
});

add({ id: 'p-znamka', c: ['podminky'], d: 2, t: 'Známka podle bodů',
  p: { max: [50, 60, 80, 100], sw: R(0, 1) },
  z: p => `Test má maximálně ${p.max} bodů. Načti počet bodů a vypiš známku podle procent: 90 % a víc = 1, 75 % = 2, 50 % = 3, 30 % = 4, méně = 5. Ošetři i neplatný počet bodů (záporný nebo větší než ${p.max}).${p.sw ? ' Slovní hodnocení známky (výborně, chvalitebně…) pak vypiš pomocí <code>switch</code>.' : ''}`,
  ex: p => `${Math.round(p.max * 0.8)} b → ${80} % → známka 2`,
  a: p => ['Načti body', `Pokud body < 0 nebo body > ${p.max}, vypiš chybu a skonči`, `procenta = body · 100 / ${p.max}`, 'Podle procent urči známku (if – else if)', ...(p.sw ? ['Pomocí switch vypiš slovní hodnocení'] : ['Vypiš známku'])],
  k: p => `const int Max = ${p.max};\n@int points "Zadej počet bodů"\n\nif (points < 0 || points > Max)\n{\n    @out "Neplatný počet bodů."\n}\nelse\n{\n    double percent = points * 100.0 / Max;\n    int grade;\n    if (percent >= 90) grade = 1;\n    else if (percent >= 75) grade = 2;\n    else if (percent >= 50) grade = 3;\n    else if (percent >= 30) grade = 4;\n    else grade = 5;\n\n    @out $"{percent:F1} % → známka {grade}"` + (p.sw ? `\n\n    string word;\n    switch (grade)\n    {\n        case 1: word = "Výborně"; break;\n        case 2: word = "Chvalitebně"; break;\n        case 3: word = "Dobře"; break;\n        case 4: word = "Dostatečně"; break;\n        default: word = "Nedostatečně"; break;\n    }\n    @out word` : '') + '\n}',
});
