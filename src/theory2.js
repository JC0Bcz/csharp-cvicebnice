// ===================== TEORIE 2: další otázky podle kapitol učebnice =====================

// ---------- Dekompozice ----------
abc('dekompozice', 'Co je dekompozice problému?', ['rozklad složitého problému na menší, zvládnutelné části', 'převod kódu do strojového jazyka', 'odstranění chyb', 'komprese programu'], 0, 'Složité problémy se neřeší najednou, ale rozkládají se na menší části.');
ord('dekompozice', 'Seřaď kroky řešení problému podle učebnice.', ['Formulace problému', 'Analýza', 'Návrh algoritmu', 'Implementace', 'Testování'], 'Pět kroků: formulace → analýza → návrh algoritmu → implementace → testování.');
abc('dekompozice', 'Co patří do formulace problému?', ['přesný popis vstupu, výstupu a omezení', 'výběr barvy aplikace', 'napsání kódu', 'nasazení programu'], 0, 'Formulace popisuje vstup, výstup, omezení a okrajové případy (třeba prázdný seznam).');
mat('dekompozice', 'Technika podtrhávání zadání: spoj druh slova s tím, čím se v programu stane.', [['podstatná jména', 'vlastnosti nebo parametry'], ['slovesa', 'metody'], ['čísla a omezující slova', 'validace a hraniční hodnoty']], 'Při čtení zadání se podtrhávají podstatná jména, slovesa a čísla.');
tf('dekompozice', 'Každá část rozloženého algoritmu se v programu přirozeně mapuje na metodu.', true, 'Dekompozice a metody jdou ruku v ruce.');
abc('dekompozice', 'Jakými způsoby se podle učebnice zapisuje návrh algoritmu?', ['slovně, pseudokódem nebo vývojovým diagramem', 'jen v C#', 'jen v Excelu', 'jen ústně'], 0, 'Postup každé části jde zapsat slovně, pseudokódem nebo diagramem.');
tf('dekompozice', 'Chyba se snáz hledá v malé části programu než v celém programu najednou.', true, 'Proto se testuje každá část zvlášť i celý systém.');

// ---------- .NET a vývojové prostředí ----------
abc('dotnet', 'Co je CLR?', ['knihovna pro grafiku', 'runtime, který spouští zkompilovaný kód', 'editor kódu', 'správce balíčků'], 1, 'CLR = Common Language Runtime – spouští kód, spravuje paměť a bezpečnost.');
abc('dotnet', 'Do čeho překládá kompilátor Roslyn kód v C#?', ['přímo do strojového kódu', 'do mezikódu CIL/IL', 'do JavaScriptu', 'do C++'], 1, 'Výsledkem je .dll nebo .exe s mezikódem IL.');
abc('dotnet', 'Co dělá JIT kompilátor?', ['překládá IL do strojového kódu až za běhu', 'kontroluje pravopis', 'maže nepoužité proměnné', 'nahrává kód na GitHub'], 0, 'Just-In-Time: překlad pro konkrétní procesor až při spuštění.');
ord('dotnet', 'Seřaď, co se děje od napsání kódu po jeho běh.', ['Zdrojový kód v C# (.cs)', 'Kompilátor Roslyn → mezikód IL (.dll/.exe)', 'CLR převezme řízení', 'JIT přeloží IL do strojového kódu'], 'Zdrojový kód → IL → CLR → JIT → strojový kód.');
mat('dotnet', 'Spoj zkratku s významem.', [['CLR', 'runtime, který spouští kód'], ['BCL', 'základní knihovny (soubory, text, kolekce)'], ['IL', 'mezikód po kompilaci'], ['JIT', 'překlad do strojového kódu za běhu'], ['NuGet', 'správce balíčků']], 'Pojmy z kapitoly .NET C# a vývojové prostředí.');
tf('dotnet', 'C# je jediný jazyk, který běží na platformě .NET.', false, 'Na .NET běží i F# a Visual Basic (VB.NET).');
tf('dotnet', 'Moderní .NET (od .NET Core) běží na Windows, macOS i Linuxu.', true, '.NET je cross-platform.');
abc('dotnet', 'Jak se jmenuje automatické doplňování kódu ve Visual Studiu?', ['AutoCode', 'IntelliSense', 'Copilot', 'CodeLens'], 1, 'IntelliSense nabízí názvy metod, proměnných a parametrů.');
mat('dotnet', 'Spoj příkaz dotnet CLI s tím, co dělá.', [['dotnet new console', 'vytvoří konzolový projekt'], ['dotnet run', 'spustí projekt'], ['dotnet --info', 'vypíše nainstalovanou verzi .NET']], 'Užitečné příkazy z kapitoly.');
abc('dotnet', 'Proč umí stejný přeložený program běžet na různých systémech?', ['protože obsahuje mezikód IL a rozdíly řeší runtime', 'protože je napsaný v HTML', 'protože se kompiluje pro každý systém zvlášť ručně', 'nejde to'], 0, 'IL je nezávislý na procesoru, konkrétní strojový kód vytvoří až JIT.');
wr('dotnet', 'Jak se jmenuje bezplatná edice Visual Studia pro studenty a jednotlivce?', ['Community', 'Visual Studio Community'], 'Visual Studio Community je zdarma.');

// ---------- Proměnné (podle kapitoly) ----------
abc('promenne', 'Co je proměnná?', ['pojmenované místo v paměti pro uložení dat', 'klíčové slovo jazyka', 'typ cyklu', 'soubor s kódem'], 0, 'Definice z kapitoly Proměnné a datové typy.');
abc('promenne', 'Jaký je rozdíl mezi deklarací a inicializací?', ['deklarace vytvoří proměnnou, inicializace jí dá první hodnotu', 'žádný', 'inicializace vytvoří proměnnou, deklarace ji smaže', 'deklarace je jen pro konstanty'], 0, 'int score; je deklarace, score = 100; inicializace. Jde to spojit: int score = 100;');
abc('promenne', 'Jaký rozsah má typ byte?', ['−128 až 127', '0 až 255', '0 až 65 535', '−32 768 až 32 767'], 1, 'byte je 0–255, hodí se pro úsporu paměti.');
abc('promenne', 'Který typ se doporučuje pro peníze a finance?', ['double', 'float', 'decimal', 'int'], 2, 'decimal má ~28–29 platných číslic a desítkovou přesnost, píše se s příponou m.');
mat('promenne', 'Spoj typ s příponou literálu.', [['float', 'f'], ['decimal', 'm'], ['double', 'bez přípony'], ['long', 'L']], 'Číslo s desetinnou tečkou bez přípony je double.');
abc('promenne', 'Jakého typu je literál 3.14 bez přípony?', ['float', 'double', 'decimal', 'int'], 1, 'Desetinné číslo bez přípony je v C# double.');
abc('promenne', 'Jak se v C# pojmenovávají lokální proměnné?', ['camelCase (userAge)', 'PascalCase (UserAge)', 'snake_case (user_age)', 'VELKÝMI (USERAGE)'], 0, 'První slovo malými, každé další velkým písmenem.');
tf('promenne', 'Proměnnou nelze pojmenovat class, protože je to klíčové slovo.', true, 'Rezervovaná slova (if, while, class, int…) nejde použít jako název.');
tf('promenne', 'Přetypování (int)20.9 zaokrouhlí na 21.', false, 'Explicitní přetypování ořízne desetinnou část → 20.');
abc('promenne', 'Co se stane při pokusu změnit hodnotu konstanty const?', ['změní se', 'chyba při kompilaci', 'chyba až za běhu', 'nic, ignoruje se'], 1, 'Konstantu hlídá už překladač.');
abc('promenne', 'Kolik platných číslic má zhruba typ float?', ['~7', '~15', '~28', 'neomezeně'], 0, 'float ~7 číslic, double ~15–16, decimal ~28–29.');
wr('promenne', 'Jak se jmenuje převod z menšího typu do většího, který proběhne sám? (jedno slovo)', ['implicitní'], 'Implicitní konverze: double d = mojeInt;');

// ---------- Operátory (podle kapitoly) ----------
abc('operatory', 'Co je operand?', ['hodnota, se kterou operátor pracuje', 'druh cyklu', 'chyba v kódu', 'klíčové slovo'], 0, 'Ve výrazu 3 + 4 jsou 3 a 4 operandy, + je operátor.');
ord('operatory', 'Seřaď skupiny operátorů od nejvyšší priority.', ['++  --  !', '*  /  %', '+  -', '<  >  <=  >=', '==  !=', '&&', '||'], 'Závorky mají vždy přednost; přiřazení má prioritu nejnižší.');
abc('operatory', 'Co vrátí Convert.ToInt32(42.9)?', ['42', '43', '42.9', 'výjimku'], 1, 'Convert zaokrouhluje, přetypování (int) ořezává.');
abc('operatory', 'Co udělá Convert.ToInt32(null)?', ['vyhodí výjimku', 'vrátí 0', 'vrátí -1', 'vrátí null'], 1, 'int.Parse(null) vyhodí ArgumentNullException, Convert.ToInt32(null) vrátí 0.');
tf('operatory', 'V samostatném příkazu x++; a ++x; je výsledek stejný.', true, 'Rozdíl mezi prefixem a postfixem se projeví jen uvnitř většího výrazu.');
abc('operatory', 'Proč u podmínky text != null && text.Length > 0 musí být kontrola na null první?', ['jinak by text.Length mohl vyhodit NullReferenceException', 'je to rychlejší', 'jinak to nejde přeložit', 'nezáleží na pořadí'], 0, 'Zkrácené vyhodnocení: když je text null, druhá část se už nevyhodnotí.');
abc('operatory', 'Čím se liší & od && u hodnot bool?', ['& vyhodnotí vždy oba operandy', 'nijak', '&& vyhodnotí vždy oba operandy', '& nejde použít na bool'], 0, '& nezkracuje, proto se v podmínkách používá &&.');
mat('operatory', 'Spoj operátor s počtem operandů.', [['!', 'unární'], ['*', 'binární'], ['?:', 'ternární']], 'Unární pracuje s jedním operandem, binární se dvěma, ternární se třemi.');
abc('operatory', 'Čemu odpovídá x << 1?', ['násobení dvěma', 'dělení dvěma', 'přičtení 1', 'negaci'], 0, 'Bitový posun doleva o 1 = · 2; posun doprava = celočíselné / 2.');
gen('operatory', r => { const a = r.int(2, 9); return { t: 'abc', q: 'Jakou hodnotu má výraz?', code: `(${a} + 3) * 2 > 10 && ${a} % 2 == 0`, o: ['true', 'false'], ans: String((a + 3) * 2 > 10 && a % 2 === 0), e: `(${a} + 3) · 2 = ${(a + 3) * 2}, ${(a + 3) * 2 > 10 ? 'je' : 'není'} > 10; ${a} je ${a % 2 ? 'liché' : 'sudé'}.` }; });

// ---------- Podmínky (podle kapitoly) ----------
abc('podminky', 'Kdy použít switch místo if – else if?', ['když porovnáváš jednu proměnnou s pevnými hodnotami', 'pro rozsahy hodnot', 'vždy', 'nikdy'], 0, 'Pro rozsahy hodnot je vhodnější if / else if.');
abc('podminky', 'Proč se u stupnice známek řadí podmínky else if od nejvyšší hranice?', ['provede se jen první platná větev, takže nižší hranice by zachytila i vyšší body', 'je to jen zvyk', 'překladač to vyžaduje', 'kvůli rychlosti'], 0, 'Špatné pořadí je častá chyba – body 95 by spadly do „≥ 50“.');
abc('podminky', 'Jak se ve switch expression zapisuje výchozí případ?', ['default', '_', 'else', '*'], 1, 'Discard _ odpovídá libovolné hodnotě.');
abc('podminky', 'Čím se switch expression liší od klasického switch?', ['je to výraz, který vrací hodnotu, a zapisuje se pomocí =>', 'nepodporuje čísla', 'musí mít break', 'nic'], 0, 'Např. string s = znamka switch { 1 => "výborně", _ => "jiné" };');
tf('podminky', 'Několik samostatných if za sebou se vyhodnocuje nezávisle – může se provést víc z nich.', true, 'Na rozdíl od řetězu else if.');
tf('podminky', 'Učebnice doporučuje vynechávat složené závorky u jednořádkových bloků.', false, 'Doporučení je naopak používat { } vždy.');
abc('podminky', 'Co signalizuje víc než 2–3 úrovně vnořených podmínek?', ['že je čas na refaktoring', 'dobrý styl', 'rychlejší program', 'nutnost použít goto'], 0, 'Hluboké vnoření se dá často nahradit && / || nebo metodou.');
mat('podminky', 'Spoj situaci s vhodným zápisem.', [['rozsahy hodnot (body → známka)', 'if / else if'], ['jedna proměnná a pevné hodnoty', 'switch'], ['jednoduché přiřazení ze dvou možností', 'ternární operátor ?:'], ['přiřazení podle více pevných hodnot', 'switch expression']], 'Doporučené postupy z kapitoly Podmínky.');

// ---------- Cykly (doplnění) ----------
abc('cykly', 'Co je iterace?', ['jeden průchod tělem cyklu', 'chyba v cyklu', 'proměnná cyklu', 'konec programu'], 0, 'Cyklus, který proběhne 5×, má 5 iterací.');
tf('cykly', 'Ve while se podmínka kontroluje před každým průchodem.', true, 'Proto se while nemusí provést ani jednou.');
abc('cykly', 'Jak opustit dva vnořené cykly najednou?', ['jedním break', 'pomocnou proměnnou (příznakem) nebo samostatnou metodou s return', 'continue', 'nejde to'], 1, 'break ukončí jen vnitřní cyklus.');
abc('cykly', 'Která situace se hodí pro do-while?', ['menu nebo kontrola vstupu – musí proběhnout aspoň jednou', 'průchod polem', 'pevný počet opakování', 'nikdy'], 0, 'Podmínka se kontroluje až na konci.');

// ---------- Pole (podle kapitoly) ----------
abc('pole', 'Čím se liší pravoúhlé pole [,] od zubatého pole [][]?', ['v zubatém může mít každý řádek jinou délku', 'nijak', 'pravoúhlé nemá indexy', 'zubaté má jen jeden řádek'], 0, 'Zubaté pole je pole polí; pravoúhlé má všechny řádky stejně dlouhé.');
abc('pole', 'Jak zjistíš počet řádků pravoúhlého pole m?', ['m.Length', 'm.GetLength(0)', 'm.Rows', 'm.Count'], 1, 'GetLength(0) řádky, GetLength(1) sloupce.');
abc('pole', 'Co vrátí Array.IndexOf, když hodnota v poli není?', ['0', '-1', 'null', 'výjimku'], 1, 'Stejně jako IndexOf u řetězců.');
tf('pole', 'Length je metoda, volá se jako a.Length().', false, 'Length je vlastnost – bez závorek.');
tf('pole', 'Samotná deklarace int[] scores; ještě pole nevytvoří.', true, 'Pole vzniká až operátorem new nebo inicializátorem { … }.');
abc('pole', 'Jakou výchozí hodnotu mají prvky v new string[3]?', ['""', 'null', '"0"', 'mezeru'], 1, 'Objektové typy mají výchozí hodnotu null.');
mat('pole', 'Spoj metodu třídy Array s tím, co dělá.', [['Sort', 'seřadí vzestupně přímo v poli'], ['Reverse', 'obrátí pořadí'], ['IndexOf', 'najde index prvního výskytu'], ['Copy', 'zkopíruje prvky do jiného pole']], 'Metody třídy Array z kapitoly Pole.');
abc('pole', 'Kterou kolekci učebnice doporučuje, když nevíš předem počet prvků?', ['pole', 'List<T>', 'string', 'enum'], 1, 'Velikost pole se po vytvoření změnit nedá.');

// ---------- Kolekce (podle kapitoly) ----------
abc('kolekce', 'Co se stane při čtení dict["x"], když klíč "x" neexistuje?', ['vrátí se null', 'KeyNotFoundException', 'vrátí se 0', 'klíč se vytvoří'], 1, 'Bezpečné čtení je přes TryGetValue nebo ContainsKey.');
abc('kolekce', 'Co vrací TryGetValue?', ['hodnotu', 'bool – zda klíč existuje (hodnotu dá do out parametru)', 'klíč', 'počet prvků'], 1, 'if (dict.TryGetValue(k, out var v)) …');
mat('kolekce', 'Spoj situaci s kolekcí.', [['seznam úkolů v pořadí', 'List<string>'], ['rychlé hledání podle ID', 'Dictionary<int, Zak>'], ['známky jednotlivých studentů', 'Dictionary<string, List<int>>'], ['pevně 7 dní v týdnu', 'pole string[7]']], 'Kdy co použít podle kapitoly List a Dictionary.');
tf('kolekce', 'V cyklu foreach můžeš bezpečně odebírat prvky ze stejného Listu, který procházíš.', false, 'Vyvolá to výjimku – prochází se for od konce nebo se odebírá mimo cyklus.');
abc('kolekce', 'Jaké vlastnosti má každý prvek při procházení Dictionary přes foreach?', ['Key a Value', 'Index a Item', 'Name a Data', 'First a Second'], 0, 'foreach (var pair in dict) → pair.Key, pair.Value');
abc('kolekce', 'Co znamená T v List<T>?', ['typový parametr – za něj se dosadí konkrétní typ', 'počet prvků', 'text', 'tabulka'], 0, 'List<int>, List<string> – kompilátor pak hlídá typ prvků.');

// ---------- Řetězce (podle kapitoly) ----------
abc('retezce', 'Co znamená, že je string neměnný (immutable)?', ['metody jako ToUpper vrací nový řetězec a původní zůstane', 'nejde ho vypsat', 'nemůže obsahovat čísla', 'má pevnou délku 255'], 0, 'Proto je potřeba výsledek uložit: s = s.ToUpper();');
abc('retezce', 'Proč se při skládání mnoha řetězců v cyklu používá StringBuilder?', ['+= pokaždé vytvoří nový objekt, což je pomalé', 'je kratší zápis', 'jinak to nejde', 'kvůli diakritice'], 0, 'StringBuilder (System.Text) má Append, AppendLine, Insert, Replace, ToString.');
abc('retezce', 'Jak porovnat dva řetězce bez ohledu na velikost písmen?', ['a == b', 'a.Equals(b, StringComparison.OrdinalIgnoreCase)', 'a.Length == b.Length', 'a.Compare(b)'], 1, '== i Equals porovnávají obsah, ale rozlišují velikost písmen.');
mat('retezce', 'Spoj formát v interpolaci s výsledkem pro x = 1234.5.', [['{x:F2}', '1234,50'], ['{x:N0}', '1 235'], ['{x:C}', '1 234,50 Kč']], 'Formát se píše za dvojtečku ve složených závorkách.');
abc('retezce', 'Co udělá Substring s neplatným indexem?', ['vrátí prázdný řetězec', 'vyhodí ArgumentOutOfRangeException', 'vrátí null', 'zkrátí se'], 1, 'Před voláním je dobré zkontrolovat délku.');
abc('retezce', 'Co dělá volba StringSplitOptions.RemoveEmptyEntries u Split?', ['odstraní prázdné položky', 'odstraní mezery uvnitř slov', 'seřadí výsledek', 'převede na malá písmena'], 0, 'Užitečné, když je mezi slovy víc mezer.');
tf('retezce', 'string je referenční typ, ale == porovnává obsah, ne adresu.', true, 'Řetězce se porovnávají podle obsahu.');

// ---------- Struktura a enum (podle kapitoly) ----------
abc('struct', 'Jakou hodnotu má první člen enumu, když ji nezadáš?', ['1', '0', '-1', 'náhodnou'], 1, 'Každý další je o 1 větší.');
gen('struct', r => { const s = r.int(2, 9); return { t: 'wr', q: 'Jakou číselnou hodnotu má Medium?', code: `enum Level { Low = ${s}, Medium, High }`, a: [String(s + 1)], e: `Člen bez hodnoty dostane předchozí + 1: ${s} + 1.` }; });
mat('struct', 'Spoj vlastnost se struct, nebo class.', [['hodnotový typ, kopie při přiřazení', 'struct'], ['podporuje dědičnost', 'class'], ['může být null', 'class'], ['malá data jako bod nebo barva', 'struct']], 'Porovnání struct a třídy z kapitoly.');
tf('struct', 'Struct podporuje dědičnost.', false, 'Struct dědit nejde, pro dědičnost je potřeba třída.');
abc('struct', 'Jak převést text "High" na člen enumu Level?', ['(Level)"High"', 'Enum.Parse<Level>("High")', 'Level.From("High")', 'nejde to'], 1, 'ToString() dělá opačný převod.');
tf('struct', 'Vestavěné typy jako int, double a bool jsou interně také structy.', true, 'Proto se chovají jako hodnotové typy.');

// ---------- Metody (podle kapitoly) ----------
abc('metody', 'Proč program dělit do metod?', ['přehlednost, méně opakování, snazší údržba a testování', 'program je pak rychlejší vždy', 'jinak to nejde přeložit', 'kvůli diakritice'], 0, 'Metody dělí program na menší, znovupoužitelné části.');
abc('metody', 'Který název metody je podle učebnice dobrý?', ['CalculateAverage', 'DoStuff', 'Method1', 'HandleEverything'], 0, 'Dobrá metoda řeší jeden konkrétní problém a má výstižný název.');
tf('metody', 'Lokální proměnná vytvořená uvnitř metody je dostupná i po skončení metody.', false, 'Existuje jen během vykonávání metody (rozsah platnosti – scope).');
abc('metody', 'Podle čeho se odliší přetížené metody se stejným jménem?', ['podle počtu nebo typu parametrů', 'podle návratového typu', 'podle názvu proměnných uvnitř', 'nejde to'], 0, 'Overloading: Secti(int, int) a Secti(double, double).');
mat('metody', 'Spoj modifikátor viditelnosti s tím, odkud lze metodu volat.', [['public', 'odkudkoliv'], ['private', 'jen z vlastní třídy'], ['protected', 'z třídy a potomků'], ['internal', 'jen ze stejného projektu (assembly)']], 'Viditelnost metod a členů.');
abc('metody', 'Co je princip jedné odpovědnosti u metod?', ['metoda dělá jednu věc – třeba výpočet je oddělený od výpisu', 'metoda má jeden parametr', 'program má jednu metodu', 'metoda se volá jednou'], 0, 'Oddělení výpočtu od výpisu zmiňuje řešený příklad.');

// ---------- Předdefinované metody (podle kapitoly) ----------
abc('preddef', 'Jak zajistit „klasické“ zaokrouhlení 2,5 → 3?', ['Math.Round(2.5)', 'Math.Round(2.5, MidpointRounding.AwayFromZero)', 'Math.Floor(2.5)', '(int)2.5'], 1, 'Výchozí Math.Round zaokrouhluje k sudému číslu.');
abc('preddef', 'Jaký rozsah vrací rnd.Next(10)?', ['1–10', '0–9', '0–10', '1–9'], 1, 'Next(n) vrací 0 až n − 1.');
abc('preddef', 'Proč se má Random vytvořit jen jednou a ne v každém průchodu cyklu?', ['instance vytvořené rychle za sebou mohly dostat stejný seed a vracet stejná čísla', 'je to pomalé jen v Debugu', 'jinak nejde přeložit', 'kvůli paměti'], 0, 'Výchozí seed se odvozuje z času (u starších .NET Frameworku).');
abc('preddef', 'Jaký typ vznikne odečtením dvou DateTime?', ['int', 'TimeSpan', 'DateTime', 'double'], 1, 'Např. (konec - zacatek).TotalSeconds.');
abc('preddef', 'Jakou hodinu má DateTime.Today?', ['aktuální', '00:00:00', '12:00', '23:59'], 1, 'Today je dnešní datum s časem půlnoc; Now je i s aktuálním časem.');
tf('preddef', 'Math je statická třída – její metody voláš bez vytvoření instance.', true, 'Math.Sqrt(9), nikoliv new Math().');
mat('preddef', 'Spoj výraz s výsledkem.', [['Convert.ToInt32(3.9)', '4'], ['(int)3.9', '3'], ['Math.Floor(3.9)', '3'], ['Math.Ceiling(3.1)', '4']], 'Convert zaokrouhluje, (int) ořezává.');
wr('preddef', 'Která konstanta třídy Math obsahuje Ludolfovo číslo?', ['Math.PI', 'PI'], 'Math.PI ≈ 3,14159.');

// ---------- Rekurze (podle kapitoly) ----------
abc('rekurze', 'Co je ukončovací podmínka (base case)?', ['jednoduchý případ vyřešený bez dalšího rekurzivního volání', 'poslední řádek programu', 'podmínka v cyklu', 'výjimka'], 0, 'Bez ní rekurze nikdy neskončí.');
abc('rekurze', 'Co je nepřímá rekurze?', ['metoda A volá B a B volá zpět A', 'metoda volá sama sebe', 'rekurze v cyklu', 'rekurze bez parametrů'], 0, 'Přímá rekurze = metoda volá sama sebe.');
abc('rekurze', 'Proč je rekurzivní Fibonacci pomalý?', ['stejné hodnoty se počítají pořád znovu, počet volání roste exponenciálně', 'používá double', 'má dva base casy', 'není pomalý'], 0, 'Pomůže zapamatování výsledků nebo cyklus.');
mat('rekurze', 'Spoj tvrzení s rekurzí, nebo cyklem.', [['přirozená pro stromy a procházení složek', 'rekurze'], ['konstantní paměť', 'cyklus'], ['hrozí StackOverflowException', 'rekurze'], ['hrozí nekonečná smyčka', 'cyklus']], 'Rekurze vs. iterace podle kapitoly.');
tf('rekurze', 'Každé rekurzivní volání má vlastní kopii parametrů na zásobníku volání.', true, 'Volání se hromadí, dokud nenastane base case.');
ord('rekurze', 'Seřaď volání Factorial(3), jak vznikají na zásobníku.', ['Factorial(3)', 'Factorial(2)', 'Factorial(1)', 'Factorial(0) → base case vrací 1'], 'Pak se výsledky skládají zpět nahoru: 1, 1, 2, 6.');

// ---------- Výjimky (podle kapitoly) ----------
mat('vyjimky', 'Spoj typ chyby s popisem.', [['syntaktická', 'odhalí ji překladač'], ['logická', 'program běží, ale výsledek je špatně'], ['runtime (běhová)', 'nastane až za běhu – řeší ji výjimky']], 'Typy chyb z kapitoly Výjimky.');
abc('vyjimky', 'Proč je prázdný catch { } špatný postup?', ['spolkne chybu, takže ji nikdo neuvidí a hůř se ladí', 'je pomalý', 'nejde přeložit', 'zavře program'], 0, 'Tzv. spolknutí výjimky.');
abc('vyjimky', 'Co učebnice doporučuje pro očekávaný neplatný vstup od uživatele?', ['try-catch kolem každého řádku', 'int.TryParse', 'throw', 'Environment.Exit'], 1, 'Výjimky jsou pro výjimečné, neočekávané situace.');
abc('vyjimky', 'Jak vytvoříš vlastní výjimku?', ['třídou, která dědí z Exception', 'klíčovým slovem exception', 'metodou Throw()', 'nejde to'], 0, 'class NedostatekPenezException : Exception');
abc('vyjimky', 'K čemu se typicky používá finally?', ['k úklidu – zavření souboru, uvolnění zdrojů', 'k vyhození výjimky', 'k opakování try', 'k výpisu chyby'], 0, 'finally proběhne vždy.');
abc('vyjimky', 'Která výjimka nastane, když hodnota přesáhne rozsah typu při převodu?', ['FormatException', 'OverflowException', 'ArgumentException', 'NullReferenceException'], 1, 'Např. int.Parse("99999999999").');

// ---------- Soubory ----------
mat('soubory', 'Spoj metodu třídy File s tím, co dělá.', [['ReadAllText', 'načte celý soubor jako jeden string'], ['ReadAllLines', 'načte soubor jako pole řádků'], ['WriteAllText', 'zapíše text (přepíše soubor)'], ['AppendAllText', 'připíše text na konec']], 'Statické metody třídy File.');
abc('soubory', 'Který proud slouží ke čtení textového souboru po řádcích?', ['StreamWriter', 'StreamReader', 'FileWriter', 'Console'], 1, 'reader.ReadLine() vrací null na konci souboru.');
tf('soubory', 'GC uvolní paměť objektu, ale otevřený soubor zavře až Dispose (nebo using).', true, 'Systémové zdroje se uvolňují přes IDisposable.');

// ---------- Paměť: hodnotové a referenční typy ----------
mat('pamet', 'Roztřiď typy na hodnotové a referenční.', [['int', 'hodnotový'], ['string', 'referenční'], ['int[]', 'referenční'], ['struct', 'hodnotový'], ['class', 'referenční'], ['enum', 'hodnotový']], 'Hodnotový typ nese hodnotu, referenční nese odkaz na objekt.');
abc('pamet', 'Co se zkopíruje při přiřazení proměnné referenčního typu?', ['celý objekt', 'jen odkaz – obě proměnné ukazují na stejný objekt', 'nic', 'jen první prvek'], 1, 'Mentální model: druhý klíč od téhož bytu.');
abc('pamet', 'Co se stane, když metoda změní obsah pole, které dostala jako parametr?', ['změna je vidět i mimo metodu', 'změna se ztratí', 'vyhodí se výjimka', 'pole se zkopíruje'], 0, 'Metoda dostane kopii odkazu na stejné pole.');
abc('pamet', 'Proč se string chová jako hodnotový typ, i když je referenční?', ['je neměnný – každá operace vytvoří nový objekt', 'je uložený na zásobníku', 'je to struct', 'nechová'], 0, 'Změnit existující řetězec nejde, vždy vzniká nový.');
abc('pamet', 'Jakou kopii vytvoří Clone() u pole objektů?', ['hlubokou – nové objekty', 'mělkou – nové pole, ale stejné objekty uvnitř', 'žádnou', 'kopii jen prvního prvku'], 1, 'U polí referenčních typů se kopírují jen odkazy.');
tf('pamet', 'Před předáním přes ref musí být proměnná inicializovaná, u out nemusí.', true, 'out proměnnou musí nastavit metoda.');
gen('pamet', r => { const a = r.int(1, 9), b = r.int(10, 30); return { t: 'wr', q: 'Co vypíše program?', code: `int[] a = { ${a}, 2, 3 };\nint[] b = a;\nb[0] = ${b};\nConsole.WriteLine(a[0]);`, a: [String(b)], e: 'b = a zkopíruje jen odkaz, obě proměnné ukazují na stejné pole.' }; });
gen('pamet', r => { const a = r.int(1, 9), b = r.int(10, 30); return { t: 'wr', q: 'Co vypíše program?', code: `int x = ${a};\nint y = x;\ny = ${b};\nConsole.WriteLine(x);`, a: [String(a)], e: 'int je hodnotový typ – y je nezávislá kopie.' }; });

// ---------- Nullable a null ----------
abc('nullable', 'Co znamená int? x = null;?', ['chyba', 'hodnotový typ, který může mít i hodnotu null', 'ukazatel na int', 'pole intů'], 1, 'int? je zkratka za Nullable<int>.');
mat('nullable', 'Spoj operátor s významem.', [['?.', 'když je vlevo null, výsledek je null a zbytek se nevykoná'], ['??', 'vrátí levou hodnotu, nebo náhradní, když je null'], ['??=', 'přiřadí, jen když je proměnná null']], 'Null-podmíněný a null-koalescující operátory.');
abc('nullable', 'Co udělá x.Value, když x.HasValue je false?', ['vrátí 0', 'vyhodí InvalidOperationException', 'vrátí null', 'vrátí false'], 1, 'Před čtením Value kontroluj HasValue nebo použij ??.');
gen('nullable', r => { const d = r.int(1, 99); return { t: 'wr', q: 'Co vypíše program?', code: `int? body = null;\nConsole.WriteLine(body ?? ${d});`, a: [String(d)], e: `body je null, ?? vrátí náhradní hodnotu ${d}.` }; });
tf('nullable', 'Hodnotový typ int (bez otazníku) může mít hodnotu null.', false, 'null může mít jen referenční typ nebo nullable typ int?.');
abc('nullable', 'Co hlásí kompilátor se zapnutými nullable referenčními typy při možném null?', ['chybu', 'varování (žlutou vlnovku)', 'nic', 'výjimku'], 1, 'Zapíná se v .csproj: <Nullable>enable</Nullable>.');
abc('nullable', 'Čemu odpovídá zápis jmeno ??= "Neznámý";?', ['if (jmeno == null) jmeno = "Neznámý";', 'jmeno = "Neznámý";', 'if (jmeno != null) jmeno = "Neznámý";', 'jmeno == "Neznámý"'], 0, 'Přiřadí jen tehdy, když je proměnná null.');

// ---------- Garbage collector ----------
abc('gc', 'Kdy GC uvolní objekt?', ['hned po posledním použití', 'až když je nedosažitelný a systém potřebuje paměť', 'na konci každé metody', 'nikdy'], 1, 'GC neběží po každém přiřazení, ale když je potřeba uvolnit paměť.');
ord('gc', 'Seřaď generace GC od nejčastěji kontrolované.', ['Generace 0 – čerstvé objekty', 'Generace 1 – přežily jednu kontrolu', 'Generace 2 – dlouhožijící objekty'], 'Objekt, který kontrolu přežije, postoupí do vyšší generace.');
abc('gc', 'Proč existuje rozhraní IDisposable?', ['GC uvolňuje jen paměť, ne soubory nebo databázová spojení', 'aby šel objekt smazat', 'kvůli rychlosti cyklů', 'aby šel objekt zkopírovat'], 0, 'Dispose() uvolní systémový zdroj hned.');
tf('gc', 'Volat GC.Collect() ručně je v běžném kódu dobrý zvyk.', false, 'Je to anti-pattern – GC ví lépe, kdy je vhodný čas.');
abc('gc', 'Jak v C# vzniká memory leak?', ['program drží odkazy na objekty, které už nepotřebuje', 'když zapomeneš free()', 'při každém new', 'v C# nikdy'], 0, 'GC pak objekty nemůže uvolnit.');
abc('gc', 'Co zaručí blok using?', ['zavolání Dispose() na konci bloku i při výjimce', 'rychlejší kód', 'import knihovny', 'opakování bloku'], 0, 'Proto se StreamWriter a StreamReader píší do using.');

// ---------- Třídy (podle kapitoly) ----------
abc('tridy', 'Co je implicitní konstruktor?', ['konstruktor bez parametrů, který C# vytvoří sám, když žádný nenapíšeš', 'statický konstruktor', 'konstruktor s jedním parametrem', 'metoda Main'], 0, 'Když napíšeš vlastní konstruktor s parametry, implicitní zanikne.');
abc('tridy', 'K čemu slouží zápis : this(...) u konstruktoru?', ['zavolá jiný konstruktor stejné třídy', 'zavolá konstruktor předka', 'vytvoří kopii', 'zruší objekt'], 0, 'Inicializační logika je pak na jednom místě.');
mat('tridy', 'Spoj pojem s významem.', [['atribut (pole)', 'uchovává stav objektu'], ['metoda', 'definuje chování'], ['konstruktor', 'inicializuje objekt při vytvoření'], ['property', 'řízený přístup k datům přes get a set']], 'Pojmy z kapitoly Třída a objekt.');
abc('tridy', 'Jak se v C# pojmenovávají třídy?', ['PascalCase', 'camelCase', 'snake_case', 'malými písmeny'], 0, 'class BankovniUcet');
abc('tridy', 'Co znamená auto-property { get; set; }?', ['kompilátor sám vytvoří skryté pole', 'vlastnost jen pro čtení', 'statická vlastnost', 'metoda'], 0, 'Hodí se, když nepotřebuješ logiku v getru ani setru.');
tf('tridy', 'Statický člen existuje jen jednou a sdílí ho všechny instance.', true, 'Přistupuje se k němu přes název třídy.');

// ---------- Zapouzdření ----------
abc('tridy', 'Co znamená private set u vlastnosti?', ['zvenku jde číst, zapisovat smí jen třída sama', 'nejde číst ani zapisovat', 'zvenku jde jen zapisovat', 'vlastnost je statická'], 0, 'public int Body { get; private set; }');
abc('tridy', 'Co je invariant objektu?', ['podmínka, která musí vždy platit (např. zůstatek ≥ 0)', 'konstanta', 'neměnná třída', 'chyba'], 0, 'Zapouzdření invariant chrání – setter neplatnou hodnotu nepustí.');
abc('tridy', 'Co umožňuje klíčové slovo init (C# 9+)?', ['nastavit vlastnost jen při vytváření objektu', 'spustit metodu při startu', 'vytvořit pole', 'inicializovat statiku'], 0, 'Poté je hodnota neměnná.');
abc('tridy', 'Co je dopočítávaná vlastnost?', ['nemá vlastní pole, počítá hodnotu z jiných dat', 'vlastnost s výchozí hodnotou', 'vlastnost jen pro zápis', 'statická vlastnost'], 0, 'Např. Fahrenheit => Celsius * 9 / 5 + 32;');
mat('tridy', 'Spoj modifikátor přístupu s významem.', [['public', 'odkudkoli'], ['private', 'jen uvnitř třídy'], ['protected', 'třída a odvozené třídy'], ['internal', 'jen ve stejném assembly (projektu)']], 'Modifikátory podle kapitoly Zapouzdření.');
tf('tridy', 'Podle základního pravidla zapouzdření jsou pole private a přístup k nim jde přes public properties.', true, 'Objekt je černá skříňka – zvenku je vidět jen rozhraní.');

// ---------- Dědičnost a polymorfismus (podle kapitoly) ----------
abc('dedicnost', 'Kdy dává dědičnost smysl?', ['když platí vztah „je typem“ (Pes je typem Zvíře)', 'když platí vztah „má část“ (Auto má motor)', 'vždy', 'nikdy'], 0, '„Má část“ je kompozice.');
tf('dedicnost', 'Konstruktor se dědí, takže potomek ho nemusí volat.', false, 'Konstruktor se nededí, potomek volá předka přes : base(...).');
tf('dedicnost', 'Potomek má přímý přístup k private členům předka.', false, 'Dědí se public a protected členy; private ne.');
abc('dedicnost', 'Co se stane, když potomek použije override na metodu, která v předkovi není virtual?', ['chyba při kompilaci', 'funguje to', 'varování', 'metoda se zdvojí'], 0, 'Bez virtual (nebo abstract) v předkovi přepsat nejde.');
abc('dedicnost', 'Co je pozdní vazba (late binding)?', ['až za běhu se zjistí skutečný typ objektu a zavolá se jeho metoda', 'pomalé načítání knihoven', 'pozdní kompilace', 'chyba v dědičnosti'], 0, 'Proto Zvire z = new Pes(); z.Zvuk() zavolá verzi Psa.');
abc('dedicnost', 'Co udělá new místo override u metody potomka?', ['zastíní metodu – polymorfismus nefunguje a volání přes předka zavolá verzi předka', 'to samé co override', 'vytvoří objekt', 'chybu'], 0, 'Kompilátor k tomu vydá varování.');
abc('dedicnost', 'Odkud se dědí metoda ToString()?', ['z třídy object', 'z třídy String', 'z Console', 'nedědí se'], 0, 'Je virtual – přepsáním změníš, co vypíše Console.WriteLine(objekt).');
abc('dedicnost', 'Co je příznakem chybějícího polymorfismu?', ['ruční kontrola typů přes is a úprava kódu při každém novém typu', 'použití virtual', 'krátké metody', 'použití rozhraní'], 0, 'Polymorfismus umožní přidat nový typ bez změny volajícího kódu.');

// ---------- Abstraktní třídy a rozhraní (podle kapitoly) ----------
mat('rozhrani', 'Abstraktní třída, nebo rozhraní?', [['může mít normální metody s tělem', 'abstraktní třída'], ['může mít pole (atributy)', 'abstraktní třída'], ['třída jich může implementovat víc', 'rozhraní'], ['kontrakt pro nesouvisející třídy', 'rozhraní']], 'Srovnávací tabulka z kapitoly.');
abc('rozhrani', 'Jaké je pravidlo palce pro výběr?', ['sdílená implementace → abstraktní třída, společné chování → rozhraní', 'vždy rozhraní', 'vždy abstraktní třída', 'podle počtu metod'], 0, 'Kruh a Obdélník sdílí kód → abstraktní Tvar; IUlozitelny pro nesouvisející třídy.');
abc('rozhrani', 'Co umožňuje rozhraní IComparable<T>?', ['řazení přes List<T>.Sort() pomocí CompareTo', 'procházení přes foreach', 'kopírování', 'uložení do souboru'], 0, 'IEnumerable<T> zase umožňuje foreach.');
abc('rozhrani', 'Co je dependency injection?', ['předání závislosti (třeba rozhraní úložiště) přes konstruktor', 'vkládání kódu do DLL', 'dědění ze dvou tříd', 'chyba v závislostech'], 0, 'Třída pak nezná konkrétní implementaci a ta jde snadno vyměnit.');
tf('rozhrani', 'Abstraktní metoda nemá tělo a každý potomek ji musí implementovat.', true, 'Jinak by šel potomek přeložit jen jako abstraktní.');

// ---------- Kompozice vs. dědičnost ----------
abc('kompozice', 'Jaký vztah vyjadřuje kompozice?', ['„má část“ (has-a)', '„je typem“ (is-a)', '„je stejný“', '„dědí z“'], 0, 'Auto má Motor → kompozice.');
mat('kompozice', 'Dědičnost, nebo kompozice?', [['Auto a Vozidlo', 'dědičnost'], ['Auto a Motor', 'kompozice'], ['Pes a Zvíře', 'dědičnost'], ['Pes a Jméno', 'kompozice']], 'Otázka „je B typem A?“ vs. „má B část A?“.');
abc('kompozice', 'Proč je DatabazeService : Logger špatný návrh?', ['databázová služba není typem loggeru – dědí jen pro pohodlné volání Log()', 'Logger nejde dědit', 'kvůli výkonu', 'je to dobrý návrh'], 0, 'Správně: DatabazeService obsahuje Logger předaný konstruktorem.');
tf('kompozice', 'Učebnice radí: preferuj kompozici před dědičností.', true, 'Hluboké dědičné hierarchie bývají křehké.');
abc('kompozice', 'Proč je lepší udělat zásobník s private List<int> uvnitř než dědit z List<int>?', ['dědění by zpřístupnilo nevhodné metody jako Insert a RemoveAt', 'List nejde dědit', 'je to rychlejší', 'kvůli paměti'], 0, 'Kompozice navenek nabídne jen Push, Pop, Peek a Count.');
abc('kompozice', 'Jaká je doporučená maximální hloubka dědičné hierarchie?', ['2–3 úrovně', '10 úrovní', 'neomezená', '1 úroveň'], 0, 'Mělká hierarchie se snáz mění.');

// ---------- SOLID a singleton ----------
mat('solid', 'Spoj písmeno SOLID s principem.', [['S', 'jedna odpovědnost – jediný důvod ke změně'], ['O', 'otevřený pro rozšíření, uzavřený pro úpravy'], ['L', 'potomek je zaměnitelný za předka'], ['I', 'víc malých rozhraní místo jednoho velkého'], ['D', 'závislost na rozhraní, ne na konkrétní třídě']], 'Pět principů návrhu SOLID.');
abc('solid', 'Třída Objednavka počítá DPH, ukládá se a posílá e-maily. Který princip porušuje?', ['Single Responsibility', 'Liskov Substitution', 'Interface Segregation', 'žádný'], 0, 'Oprava: rozdělit na Objednavka, DphKalkulacka, UlozisteObjednavek a EmailoveOznameni.');
abc('solid', 'Proč Ctverec dědící z Obdelnik porušuje Liskov Substitution Principle?', ['nastavení šířky mění i výšku, takže se nechová jako obdélník', 'čtverec nemá obsah', 'je to v pořádku', 'chybí konstruktor'], 0, 'Řešením bývá kompozice.');
abc('solid', 'Jak se implementuje singleton?', ['soukromý konstruktor, statické pole s instancí a vlastnost Instance', 'veřejný konstruktor a new všude', 'abstraktní třída', 'struct'], 0, 'Instance se vytvoří při prvním volání, pak se vrací stejná.');
abc('solid', 'Jaká je nevýhoda singletonu?', ['funguje jako globální proměnná – hůř se testuje a skrývá závislosti', 'je pomalý', 'nejde ho vytvořit', 'nemá nevýhody'], 0, 'Alternativa: předat závislost konstruktorem.');
abc('solid', 'Co je hlavním nástrojem principu Open/Closed?', ['polymorfismus', 'goto', 'statické metody', 'kopírování kódu'], 0, 'Nové chování = nová třída, bez zásahu do existujících.');
wr('solid', 'Jak se nazývá vlastnost singletonu, přes kterou získáš jedinou instanci? (např. Konfigurace.???)', ['Instance'], 'Konfigurace.Instance');

// ---------- Pattern matching ----------
abc('pattern', 'Co udělá x is Manazer m?', ['ověří typ a při shodě vytvoří proměnnou m', 'přetypuje vždy', 'vytvoří nový objekt', 'porovná hodnoty'], 0, 'Typový pattern.');
mat('pattern', 'Spoj pattern s příkladem.', [['typový', 'x is Manazer m'], ['vlastnostní', 'x is Manazer { Bonus: > 10000 }'], ['relační', '>= 90 => "A"'], ['when guard', 'Kruh k when k.Polomer > 100']], 'Druhy patternů z kapitoly Pattern matching.');
abc('pattern', 'K čemu slouží when ve switch?', ['doplní pattern o libovolnou podmínku', 'ukončí switch', 'nahradí default', 'je to cyklus'], 0, 'Kruh k when k.Polomer > 100 => …');
tf('pattern', 'Pattern matching plně nahrazuje virtual/override v hierarchii tříd.', false, 'Hodí se pro jednorázová rozhodnutí podle dat, polymorfismus nenahrazuje.');
gen('pattern', r => { const b = r.int(30, 100); const g = b >= 90 ? 'A' : b >= 75 ? 'B' : b >= 50 ? 'C' : 'F'; return { t: 'wr', q: 'Co vrátí výraz?', code: `int body = ${b};\nstring z = body switch\n{\n    >= 90 => "A",\n    >= 75 => "B",\n    >= 50 => "C",\n    _ => "F"\n};`, a: [g], e: 'Switch zkouší větve shora dolů a použije první shodu.' }; });
abc('pattern', 'Co znamená x is not 0?', ['x je cokoliv kromě 0', 'x je 0', 'chyba', 'x je null'], 0, 'Kombinátory and, or, not.');

// ---------- Ladění ----------
mat('ladeni', 'Spoj klávesu ve Visual Studiu s akcí.', [['F9', 'přidá breakpoint'], ['F5', 'spustí ladění / pokračuje k dalšímu breakpointu'], ['F10', 'Step Over – provede řádek, do metody nevstoupí'], ['F11', 'Step Into – vstoupí do volané metody'], ['Shift+F11', 'Step Out – dokončí metodu']], 'Krokování v debuggeru.');
abc('ladeni', 'Co je breakpoint?', ['značka, u které se program v debug módu zastaví', 'chyba v kódu', 'konec programu', 'komentář'], 0, 'Přidáš ho kliknutím do šedého pruhu vlevo nebo F9.');
abc('ladeni', 'Co ukazuje okno Locals?', ['lokální proměnné aktuálního scope a jejich hodnoty', 'všechny soubory projektu', 'chyby kompilace', 'historii Gitu'], 0, 'Watch zase sleduje výrazy, které si vybereš.');
abc('ladeni', 'K čemu je podmíněný breakpoint?', ['zastaví program jen při splnění podmínky (třeba i == 500)', 'zastaví vždy', 'smaže proměnnou', 'zrychlí program'], 0, 'Nastavíš ho pravým klikem → Conditions.');
abc('ladeni', 'Co umí okno Immediate?', ['vyhodnocovat výrazy a volat metody za běhu programu', 'kompilovat projekt', 'formátovat kód', 'commitovat'], 0, 'Otevře se Ctrl+Alt+I.');
tf('ladeni', 'Step Over (F10) vstoupí dovnitř volané metody.', false, 'Do metody vstoupí Step Into (F11).');

// ---------- Testování ----------
abc('testovani', 'Co dokazuje projitý test?', ['že program funguje pro ten konkrétní vstup', 'že program nemá žádné chyby', 'že je kód rychlý', 'nic'], 0, 'Testování odhaluje přítomnost chyb, ne jejich absenci.');
mat('testovani', 'Spoj princip testování s popisem.', [['pesticidní paradox', 'stále stejné testy přestanou nacházet nové chyby'], ['shlukování chyb', 'chyby se koncentrují v malé části kódu'], ['včasné testování', 'čím později se chyba najde, tím dražší je oprava'], ['klam „žádné chyby“', 'program splní zadání, ale uživateli k ničemu není']], 'Sedm principů testování.');
mat('testovani', 'Whitebox, nebo blackbox?', [['tester zná kód a testuje větve a cykly', 'whitebox'], ['tester kód nezná, ověřuje chování z pohledu uživatele', 'blackbox']], 'V praxi se oba přístupy kombinují.');
ord('testovani', 'Seřaď části unit testu podle vzoru AAA.', ['Arrange – připrav vstup', 'Act – proveď akci', 'Assert – ověř výsledek'], 'Struktura Arrange, Act, Assert.');
abc('testovani', 'Co je unit test?', ['test jedné metody izolovaně, bez databáze, sítě a UI', 'test celé aplikace uživatelem', 'ruční zkouška', 'test hardwaru'], 0, 'Je rychlý, automatický a opakovatelný.');
abc('testovani', 'Kterým atributem se v MSTest označí testovací metoda?', ['[TestMethod]', '[Test]', '[Fact]', '[Unit]'], 0, 'Třída s testy má [TestClass].');
abc('testovani', 'Proč se testují hraniční hodnoty?', ['chyby se často skrývají na hranicích intervalů – třeba záměna > za >=', 'jsou nejrychlejší', 'jinak test nejde spustit', 'nejsou důležité'], 0, 'Testuje se hodnota na hranici a těsně vedle ní.');
abc('testovani', 'Co je smoke test?', ['jedno spuštění s jedním vstupem – nutné, ale nikdy nedostačující', 'test výkonu', 'zátěžový test', 'test kouře v serverovně'], 0, 'Falešný pocit hotovosti z jednoho testu se jmenuje smoke test fallacy.');
tf('testovani', 'Vyčerpávající otestování všech vstupních kombinací je u běžného programu možné.', false, 'Kombinací je příliš mnoho – testuje se chytře: hranice, krajní případy, typické scénáře.');
abc('testovani', 'Které ověření zkontroluje, že metoda vyhodí výjimku?', ['Assert.ThrowsException<T>', 'Assert.AreEqual', 'Assert.IsTrue', 'Assert.IsNull'], 0, 'T je typ očekávané výjimky.');

// ---------- Životní cyklus vývoje ----------
ord('cyklus', 'Seřaď fáze vývoje programu.', ['Analýza a specifikace', 'Návrh', 'Implementace', 'Testování a ladění', 'Nasazení', 'Údržba'], 'Šest fází; návrat o fázi zpět je normální a zdravý postup.');
abc('cyklus', 'Která fáze podle učebnice zabírá většinu životního cyklu softwaru?', ['údržba', 'implementace', 'analýza', 'nasazení'], 0, 'Opravy, nové požadavky, aktualizace a refaktoring.');
abc('cyklus', 'Co je technický dluh?', ['provizorní řešení, které šetří čas dnes, ale později vyžaduje opravu', 'nezaplacená licence', 'chybějící dokumentace k API', 'počet chyb v kódu'], 0, 'Může být vědomý kompromis – pokud se k opravě opravdu dojde.');
mat('cyklus', 'Spoj model vývoje s popisem.', [['vodopádový', 'dlouhé fáze po sobě'], ['agilní', 'iterace v malých kolech']], 'Metodiky zmíněné v kapitole.');
tf('cyklus', 'Vrátit se z testování zpět do návrhu je selhání týmu.', false, 'Fáze nejdou striktně za sebou, návrat je normální.');

// ---------- Složitost ----------
mat('slozitost', 'Spoj operaci se složitostí.', [['přístup k prvku pole přes index', 'O(1)'], ['binární vyhledávání', 'O(log n)'], ['hledání maxima', 'O(n)'], ['merge sort', 'O(n log n)'], ['bubble sort', 'O(n²)']], 'Třídy složitosti z kapitoly.');
abc('slozitost', 'Čemu se rovná O(2n)?', ['O(n)', 'O(2n)', 'O(n²)', 'O(log n)'], 0, 'Konstanty se v O-notaci zanedbávají.');
abc('slozitost', 'Čemu se rovná O(n² + n)?', ['O(n²)', 'O(n³)', 'O(n)', 'O(n² + n)'], 0, 'Nižší členy se zanedbávají.');
abc('slozitost', 'Kolik kroků zhruba potřebuje binární vyhledávání pro milion prvků?', ['asi 20', 'asi 1000', 'asi 500 000', 'milion'], 0, 'log₂(1 000 000) ≈ 20.');
abc('slozitost', 'Jakou složitost má cyklus v cyklu přes n prvků?', ['O(n²)', 'O(n)', 'O(2n)', 'O(log n)'], 0, 'Každý prvek se porovná s každým.');
mat('slozitost', 'Časová, nebo paměťová složitost?', [['počet operací podle n', 'časová'], ['paměť navíc kromě vstupu', 'paměťová']], 'Dva druhy složitosti.');
tf('slozitost', 'O-notace popisuje růst počtu operací v nejhorším případě pro velká n.', true, 'Proto se konstanty a nižší členy zanedbávají.');

// ---------- Git ----------
ord('git', 'Seřaď cestu změny od úpravy souboru až na GitHub.', ['pracovní adresář', 'git add → staging area', 'git commit → lokální repozitář', 'git push → vzdálený repozitář'], 'Tři zóny Gitu a přenos změn.');
mat('git', 'Spoj příkaz s tím, co dělá.', [['git status', 'stav pracovního adresáře'], ['git commit -m', 'vytvoří snímek se zprávou'], ['git pull', 'stáhne a sloučí změny z remote'], ['git checkout -b', 'vytvoří novou větev a přepne na ni'], ['git log --oneline', 'stručná historie']], 'Základní příkazy Gitu.');
abc('git', 'Jaký je rozdíl mezi Gitem a GitHubem?', ['Git je verzovací systém na počítači, GitHub vzdálený server pro sdílení', 'žádný', 'GitHub je novější verze Gitu', 'Git je jen pro Linux'], 0, 'Podobně jako GitHub funguje třeba GitLab.');
abc('git', 'Kdy vznikne merge conflict?', ['když dvě větve upraví stejný řádek stejného souboru jinak', 'při každém merge', 'když chybí internet', 'když je commit moc velký'], 0, 'Git vloží značky <<<<<<< ======= >>>>>>> a rozhodne člověk.');
abc('git', 'K čemu slouží .gitignore?', ['určuje soubory, které Git nesleduje (třeba bin/ a obj/)', 'skryje repozitář', 'smaže historii', 'zakáže push'], 0, 'Build výstupy se do repozitáře nedávají.');
abc('git', 'Jaký typ verzovacího systému je Git?', ['distribuovaný – každý má plnou kopii repozitáře', 'centralizovaný', 'lokální', 'cloudový'], 0, 'SVN a TFS jsou centralizované.');
tf('git', 'Heslo nebo API klíč omylem commitnutý a pak smazaný zůstane v historii.', true, 'Proto se citlivé údaje nikdy necommitují.');
abc('git', 'Která commit zpráva je nejlepší?', ['„Oprava výpočtu průměru při prázdném poli“', '„fix“', '„změny“', '„asdf“'], 0, 'Jeden commit = jedna logická změna se srozumitelnou zprávou.');
wr('git', 'Jak se obvykle jmenuje hlavní větev repozitáře?', ['main'], 'Dříve se často používalo master.');

// ---------- UX a UI ----------
mat('uxui', 'UX, nebo UI?', [['jak aplikace vypadá – tlačítka, barvy, rozvržení', 'UI'], ['jak se aplikace používá – snadnost, rychlost, srozumitelnost', 'UX']], 'Aplikace může mít hezké UI a špatné UX.');
abc('uxui', 'Který popisek tlačítka je podle kapitoly nejlepší?', ['„Uložit změny“', '„OK“', '„Tlačítko1“', '„Potvrdit akci X“'], 0, 'Konkrétní text místo obecného OK.');
mat('uxui', 'Spoj princip s příkladem.', [['zpětná vazba', 'po uložení se ukáže „Uloženo“'], ['konzistence', 'stejná tlačítka vypadají a chovají se stejně'], ['prevence chyb', 'výběr z předdefinovaných možností'], ['čitelnost', 'dostatečný kontrast textu']], 'Principy UX a UI.');
abc('uxui', 'Proč nestačí nápověda jen uvnitř textového pole (placeholder)?', ['po začátku psaní zmizí – popisek má být trvale vidět', 'není vidět v tmavém režimu', 'zpomaluje formulář', 'stačí'], 0, 'Srozumitelné popisky jsou pravidlo návrhu formulářů.');
abc('uxui', 'Jaká chybová hláška je nejlepší?', ['„E-mail musí obsahovat @“', '„Error 422“', '„Chyba“', '„Neplatný vstup“'], 0, 'Hláška říká, co je špatně a jak to opravit.');
abc('uxui', 'Kolik fontů se v aplikaci obvykle doporučuje?', ['jeden nebo dva', 'pět', 'co nejvíc', 'každý prvek jiný'], 0, 'Příliš mnoho barev a fontů je častá chyba začátečníků.');
tf('uxui', 'Validovat formulář je lepší průběžně než až po odeslání.', true, 'A po chybě zachovat vyplněná data.');

// ---------- Generika, delegáti, LINQ (doplnění) ----------
abc('generika', 'Proč jsou generické kolekce lepší než ukládání do object?', ['hlídají typ při překladu a nemusí se přetypovávat', 'jsou kratší', 'umí víc metod', 'nejsou lepší'], 0, 'List<int> přijme jen int.');
abc('delegati', 'Jak se odhlásíš od události?', ['operátorem -=', 'operátorem !=', 'metodou Remove', 'nejde to'], 0, 'tlacitko.Click -= Handler;');
abc('delegati', 'Proč se událost vyvolává zápisem Udalost?.Invoke(...)?', ['když nikdo není přihlášený, je událost null a ?. zabrání výjimce', 'je to rychlejší', 'jinak nejde přeložit', 'kvůli async'], 0, 'Null-podmíněný operátor.');
abc('linq', 'Co vrátí First(), když je kolekce prázdná?', ['null', 'vyhodí InvalidOperationException', '0', 'prázdný řetězec'], 1, 'FirstOrDefault() vrátí výchozí hodnotu.');
tf('linq', 'Where nezmění původní kolekci, vrací novou sekvenci.', true, 'LINQ dotazy původní data nemění.');
