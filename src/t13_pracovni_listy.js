// ===================== PRACOVNÍ LISTY: větší zadání po fázích (podle materiálů Hradebního programování) =====================
// Styl jako školní pracovní listy: úvod, fáze (MVP – každá fáze je funkční aplikace), pravidla a volitelné rozšíření.
const WS = o => `<p>${o.intro}</p>${o.table || ''}${o.rules ? `<h4>Pravidla</h4><ul>${o.rules.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${o.phases.map((ph, i) => `<h4>${o.word || 'Fáze'} ${i + 1} – ${ph[0]}</h4><ul>${ph[1].map(x => `<li>${x}</li>`).join('')}</ul>`).join('')}${o.ext ? `<h4>Volitelné rozšíření</h4><ul>${o.ext.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${o.sample ? `<details class="sample"><summary>Ukázka možného výstupu</summary><pre class="out">${o.sample}</pre></details>` : ''}`;
const tbl = (head, rows) => `<table class="wst"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const WSL = o => NE(Object.assign({ ws: 1, d: 3 }, o));
const WSW = o => add(Object.assign({ ws: 1, ne: 1, d: 3 }, o));
const PARK_TY = `enum CarType
{
    Basic,
    Elektro,
    Pickup,
    Blocked
}

class Vehicle
{
    public string Owner { get; }
    public string Spz { get; }
    public CarType Type { get; }

    public Vehicle(string owner, string spz, CarType type)
    {
        bool letter = false, digit = false;
        foreach (char c in spz)
        {
            if (char.IsLetter(c)) letter = true;
            if (char.IsDigit(c)) digit = true;
        }
        if (spz.Length != 7 || !letter || !digit)
            throw new ArgumentException("SPZ musí mít 7 znaků, aspoň jedno písmeno a jednu číslici.");
        Owner = owner;
        Spz = spz.ToUpper();
        Type = type;
    }

    public Vehicle(CarType type)
    {
        Owner = "";
        Spz = "BLOKACE";
        Type = type;
    }

    public virtual int Price()
    {
        return Type == CarType.Blocked ? 0 : 80;
    }
}

class ElectricCar : Vehicle
{
    public int ChargingHours { get; }

    public ElectricCar(string owner, string spz, int chargingHours) : base(owner, spz, CarType.Elektro)
    {
        ChargingHours = chargingHours;
    }

    public override int Price()
    {
        return 30;
    }
}

class Van : Vehicle
{
    public double Payload { get; }

    public Van(string owner, string spz, double payload) : base(owner, spz, CarType.Pickup)
    {
        Payload = payload;
    }

    public override int Price()
    {
        return 100;
    }
}

class ParkingHouse
{
    private Vehicle?[] spots;
    public int Capacity { get { return spots.Length; } }
    public int Income { get; private set; }

    public ParkingHouse(int capacity)
    {
        spots = new Vehicle?[capacity];
    }

    private void CheckNumber(int number)
    {
        if (number < 1 || number > Capacity)
            throw new ArgumentException($"Místo musí být 1 až {Capacity}.");
    }

    public bool IsOccupied(int number)
    {
        CheckNumber(number);
        return spots[number - 1] != null;
    }

    public void Park(int number, Vehicle vehicle)
    {
        if (IsOccupied(number))
            throw new InvalidOperationException($"Místo {number} je obsazené.");
        spots[number - 1] = vehicle;
    }

    public int Park(Vehicle vehicle)
    {
        for (int i = 0; i < spots.Length; i++)
        {
            if (spots[i] == null)
            {
                spots[i] = vehicle;
                return i + 1;
            }
        }
        throw new InvalidOperationException("Parkoviště je plné.");
    }

    public void Block(int number)
    {
        Park(number, new Vehicle(CarType.Blocked));
    }

    public void Unblock(int number)
    {
        if (!IsOccupied(number) || spots[number - 1]!.Type != CarType.Blocked)
            throw new InvalidOperationException($"Místo {number} není zablokované.");
        spots[number - 1] = null;
    }

    public Vehicle Unpark(int number)
    {
        if (!IsOccupied(number))
            throw new InvalidOperationException($"Místo {number} je prázdné.");
        Vehicle vehicle = spots[number - 1]!;
        spots[number - 1] = null;
        Income += vehicle.Price();
        return vehicle;
    }

    public string Occupancy()
    {
        int used = 0;
        foreach (Vehicle? v in spots)
        {
            if (v != null)
                used++;
        }
        return $"{used}/{Capacity}";
    }

    public string FreeSpots()
    {
        string text = "";
        for (int i = 0; i < spots.Length; i++)
        {
            if (spots[i] == null)
                text += (i + 1) + " ";
        }
        return text.Trim();
    }

    public string ListVehicles()
    {
        string text = "";
        for (int i = 0; i < spots.Length; i++)
        {
            string spot = spots[i] == null ? "volno" : spots[i]!.Spz;
            text += $"{i + 1}: {spot}" + Environment.NewLine;
        }
        return text.TrimEnd();
    }
}`;
const BOOK_TY = `class Book
{
    public string Isbn { get; }
    public string Region { get; }
    public string Name { get; }

    public Book(string isbn, string region, string name)
    {
        Isbn = isbn;
        Region = region;
        Name = name;
    }

    public override string ToString()
    {
        return $"{Isbn} [{Region}] {Name}";
    }
}`;
const ISBN_M = `static string Clean(string input)
{
    string text = input.Trim().ToUpper();
    if (text.StartsWith("ISBN"))
        text = text.Substring(4).Trim();
    return text.Replace(' ', '-');
}

static string DigitsOf(string isbn)
{
    return Clean(isbn).Replace("-", "");
}

static bool IsValid(string isbn)
{
    string digits = DigitsOf(isbn);
    if (digits.Length != 10)
        return false;
    int sum = 0;
    for (int i = 0; i < 10; i++)
    {
        int value;
        if (char.IsDigit(digits[i]))
            value = digits[i] - '0';
        else if (digits[i] == 'X' && i == 9)
            value = 10;
        else
            return false;
        sum += value * (10 - i);
    }
    return sum % 11 == 0;
}

static char CheckChar(string digits)
{
    int sum = 0;
    for (int i = 0; i < 9; i++)
        sum += (digits[i] - '0') * (10 - i);
    int check = (11 - sum % 11) % 11;
    return check == 10 ? 'X' : (char)('0' + check);
}

static string RegionOf(string isbn)
{
    switch (Clean(isbn).Split('-')[0])
    {
        case "0":
        case "1":
            return "ENG";
        case "2":
            return "FRA";
        case "3":
            return "GER";
        case "4":
            return "JAP";
        case "5":
            return "RUS";
        case "7":
            return "CHI";
        case "80":
            return "CZE";
        case "83":
            return "PLN";
        case "915":
            return "FIN";
        default:
            return "OTH";
    }
}`;

// ---------------------------------------------------------------- BMI metodikou MVP (podle pracovního listu)
WSL({ id: 'ws-bmi', c: ['metody', 'struct', 'podminky', 'vstup'], cx: () => ['operatory'], d: 2, t: 'Pracovní list: BMI po iteracích',
  p: { f: [1, 2] },
  z: p => WS({ word: 'Iterace',
    intro: 'Konzolová kalkulačka indexu tělesné hmotnosti (BMI = váha / výška², výška v metrech). Vyvíjej ji metodikou <b>MVP</b>: už první iterace je hotová funkční aplikace a každá další přidá novou hodnotu. Co nejvíc kódu rozděl do funkcí. Aplikace je jednoprůchodová – pro nový výpočet se spustí znovu.',
    table: tbl(['Stav', 'Muž', 'Žena'], [['Podváha', '&lt; 20', `&lt; ${20 - p.f}`], ['Norma', '20 – 25', `${20 - p.f} – ${25 - p.f}`], ['Nadváha', '25 – 30', `${25 - p.f} – ${30 - p.f}`], ['Obezita', '≥ 30', `≥ ${30 - p.f}`]]),
    phases: [['výpočet', ['Načti váhu (kg) a výšku (m) a vypiš BMI na jedno desetinné místo.', 'Samotný výpočet vrací funkce <code>CalculateBmi(weight, height)</code>.']],
      ['stav', ['Podle BMI vypiš stav (podváha, norma, nadváha, obezita) – stavy reprezentuj výčtem <code>enum</code>.', 'Stav vrací funkce, která dostane hodnotu BMI.', 'Neplatný vstup (text, záporné číslo) neshodí aplikaci – uživatel je informován.']],
      ['pohlaví', ['Přidej vstup pohlaví (m/z) a vyhodnocuj podle tabulky výše.', 'Uprav existující funkce – nebo využij přetížení.']],
      ['vstupy a rozsahy', ['Výšku zadává uživatel v <b>cm</b>, převod na metry udělá aplikace.', 'Výška musí být 100–215 cm a váha 40–200 kg. Mimo rozsah aplikaci upozorni a ukonči.']]],
    ext: ['Vypiš i rozmezí váhy, ve kterém by měl uživatel „normu“.', 'Výsledek obarvi podle stavu (<code>Console.ForegroundColor</code>).'] }),
  ty: () => 'enum BmiState\n{\n    Podvaha,\n    Norma,\n    Nadvaha,\n    Obezita\n}',
  m: p => `static double CalculateBmi(double weight, double height)
{
    return weight / (height * height);
}

static BmiState GetState(double bmi, bool female)
{
    double shift = female ? ${p.f} : 0;
    if (bmi < 20 - shift)
        return BmiState.Podvaha;
    if (bmi < 25 - shift)
        return BmiState.Norma;
    if (bmi < 30 - shift)
        return BmiState.Nadvaha;
    return BmiState.Obezita;
}`,
  k: () => `@double heightCm "Výška v cm"
@double weight "Váha v kg"
@string gender "Pohlaví (m/z)"
if (heightCm < 100 || heightCm > 215 || weight < 40 || weight > 200)
{
    @err "Výška musí být 100–215 cm a váha 40–200 kg."
    return;
}
gender = gender.Trim().ToLower();
if (gender != "m" && gender != "z")
{
    @err "Pohlaví zadej jako m nebo z."
    return;
}
double bmi = CalculateBmi(weight, heightCm / 100);
BmiState state = GetState(bmi, gender == "z");
@out $"BMI: {bmi:F1} – {state}"`,
});

// ---------------------------------------------------------------- Hlavičky funkcí (náhodný výběr 5 z 13)
const FNS = [
  ['Privátní funkce, která vrátí pole seřazených hodnot. Přijímá 3 celá čísla.', 'private static int[] Sort3(int a, int b, int c)\n{\n    int[] values = { a, b, c };\n    Array.Sort(values);\n    return values;\n}', 'Console.WriteLine(string.Join(", ", Sort3(7, 2, 5)));'],
  ['Chráněná funkce, která vrátí nejvyšší ze čtyř čísel.', 'protected static int Max4(int a, int b, int c, int d)\n{\n    return Math.Max(Math.Max(a, b), Math.Max(c, d));\n}', 'Console.WriteLine(Max4(3, 9, 4, 1));'],
  ['Veřejná funkce, která vrátí hráčovu přezdívku ze jména a roku narození (např. Pepa_2009).', 'public static string Nickname(string name, int birthYear)\n{\n    return $"{name}_{birthYear}";\n}', 'Console.WriteLine(Nickname("Pepa", 2009));'],
  ['Veřejná funkce, která vrátí strukturu <code>Osoba</code> (jméno, příjmení, plat).', 'public static Osoba CreatePerson(string firstName, string lastName, double salary)\n{\n    Osoba person;\n    person.Jmeno = firstName;\n    person.Prijmeni = lastName;\n    person.Plat = salary;\n    return person;\n}', 'Osoba osoba = CreatePerson("Jana", "Malá", 32000);\n        Console.WriteLine($"{osoba.Jmeno} {osoba.Prijmeni}: {osoba.Plat} Kč");'],
  ['Privátní funkce, která dostane pole čísel a vrátí nové pole s hodnotami zmenšenými o jedna.', 'private static int[] Decrease(int[] values)\n{\n    int[] result = new int[values.Length];\n    for (int i = 0; i < values.Length; i++)\n        result[i] = values[i] - 1;\n    return result;\n}', 'Console.WriteLine(string.Join(", ", Decrease(new int[] { 5, 3, 10 })));'],
  ['Veřejná funkce, která jen vypíše pozdrav uživatele, jehož jméno dostane jako parametr.', 'public static void Greet(string name)\n{\n    Console.WriteLine($"Ahoj, {name}!");\n}', 'Greet("Jakub");'],
  ['Veřejná funkce, která vrátí průměr ze čtyř celých čísel.', 'public static double Average4(int a, int b, int c, int d)\n{\n    return (a + b + c + d) / 4.0;\n}', 'Console.WriteLine(Average4(1, 2, 3, 5));'],
  ['Chráněná funkce, která určí, zda je zbytek po dělení dvou čísel roven nule.', 'protected static bool IsDivisible(int a, int b)\n{\n    return a % b == 0;\n}', 'Console.WriteLine(IsDivisible(12, 4));'],
  ['Privátní funkce, která vrátí součet dvou celých čísel.', 'private static int Sum(int a, int b)\n{\n    return a + b;\n}', 'Console.WriteLine(Sum(8, 5));'],
  ['Veřejná funkce, která rozhodne, zda je celé číslo dělitelné sedmi.', 'public static bool DivisibleBy7(int number)\n{\n    return number % 7 == 0;\n}', 'Console.WriteLine(DivisibleBy7(49));'],
  ['Veřejná funkce, která vrátí počet výskytů znaku v řetězci (dostane řetězec i znak).', 'public static int CountChar(string text, char character)\n{\n    int count = 0;\n    foreach (char c in text)\n    {\n        if (c == character)\n            count++;\n    }\n    return count;\n}', "Console.WriteLine(CountChar(\"programovani\", 'o'));"],
  ['Veřejná funkce, která rozhodne, zda tři délky stran mohou tvořit trojúhelník.', 'public static bool IsTriangle(double a, double b, double c)\n{\n    return a + b > c && a + c > b && b + c > a;\n}', 'Console.WriteLine(IsTriangle(3, 4, 5));'],
  ['Veřejná funkce, která z pole čísel vrátí aritmetický průměr.', 'public static double ArrayAverage(int[] values)\n{\n    if (values.Length == 0)\n        return 0;\n    int sum = 0;\n    foreach (int value in values)\n        sum += value;\n    return (double)sum / values.Length;\n}', 'Console.WriteLine(ArrayAverage(new int[] { 4, 8, 15, 16, 23, 42 }));'],
];
WSL({ id: 'ws-hlavicky', c: ['metody', 'struct', 'pole'], cx: () => ['retezce', 'podminky'], d: 2, t: 'Pracovní list: hlavičky funkcí',
  p: {}, dv: (p, r) => ({ pick: r.shuffle(FNS.map((_, i) => i)).slice(0, 5).sort((a, b) => a - b) }),
  co: 1,
  z: p => WS({ intro: 'Procvič si deklarace hlaviček funkcí – <b>modifikátor přístupu</b>, návratový typ, název a parametry. Všechny funkce dej do třídy <code>Funkce</code> a otestuj je její metodou <code>Test()</code>, kterou zavoláš z hlavního programu (privátní a chráněné funkce jinak zvenku zavolat nejdou). Pořadí implementace je libovolné.',
    phases: [['seznam funkcí k implementaci', p.pick.map((i, k) => `${k + 1}) ${FNS[i][0]}`)], ['ověření', ['V <code>Test()</code> zavolej každou funkci aspoň jednou a vypiš výsledek.', 'Zkus si u každé funkce rozmyslet, proč má právě takový modifikátor přístupu.']]],
    ext: ['Doplň ke každé funkci XML dokumentační komentář (<code>/// &lt;summary&gt;</code>).', 'Zkus si nechat jednu z hlaviček vygenerovat Visual Studiem (Ctrl + . → Generate method).'] }),
  ty: p => (p.pick.includes(3) ? 'struct Osoba\n{\n    public string Jmeno;\n    public string Prijmeni;\n    public double Plat;\n}\n\n' : '') + `class Funkce\n{\n${p.pick.map(i => FNS[i][1].split('\n').map(l => '    ' + l).join('\n')).join('\n\n')}\n\n    public static void Test()\n    {\n${p.pick.map(i => '        ' + FNS[i][2]).join('\n')}\n    }\n}`,
  k: () => 'Funkce.Test();',
});

// ---------------------------------------------------------------- Čištění dat (podle cvičení 04_CisteniDat)
WSL({ id: 'ws-cisteni', c: ['retezce', 'kolekce', 'cykly', 'podminky'], cx: () => ['linq', 'preddef'], d: 2, t: 'Pracovní list: čištění dat',
  p: {}, dv: (p, r) => { const n = r.shuffle(NAMES).slice(0, 6); const parts = []; n.forEach((x, i) => { const v = [x.toLowerCase(), x.toUpperCase(), x][i % 3]; parts.push(r.int(0, 1) ? `${v}  ${r.int(12, 60)}` : v); if (i === 2) parts.push(String(r.int(1, 9))); }); parts.push(n[1].toLowerCase()); return { raw: '  ' + parts.join(r.pick([', ', ',', ' ,  '])) + '  ' }; },
  z: p => WS({ intro: `Z dotazníku přišla neuklizená data – jména a čísla smíchaná dohromady, s nepořádnými mezerami a velikostí písmen, např. <code>${p.raw.replace(/ /g, '&nbsp;')}</code>. Napiš konzolovou aplikaci, která je uklidí. Když uživatel nic nezadá, použij tuto ukázku.`,
    phases: [['rozdělení', ['Nahraď čárky mezerami a rozděl text metodou <code>Split</code> s volbou <code>StringSplitOptions.RemoveEmptyEntries</code>.', 'Čísla (<code>int.TryParse</code>) ulož do <code>List&lt;int&gt;</code>, ostatní do <code>List&lt;string&gt;</code>.']],
      ['úprava jmen', ['Každé jméno uprav na tvar „Velké první, zbytek malá“ (<code>Substring</code>, <code>ToUpper</code>, <code>ToLower</code>).', 'Vypiš jména spojená pomlčkou a čísla oddělená čárkou.']],
      ['statistika', ['Součet, průměr (1 desetinné místo), minimum a maximum čísel.', 'Nejdelší jméno.']],
      ['duplicity a pořadí', ['Stejné jméno (po úpravě) se uloží jen jednou.', 'Jména i čísla vypiš seřazená.']]],
    ext: ['Když za jménem hned následuje číslo, ber ho jako věk a vypiš dvojice „Jméno (věk)“.'] }),
  k: p => `string sample = "${p.raw}";
@string text "Zadej data (Enter = ukázková)"
if (text.Trim() == "")
    text = sample;
string[] parts = text.Replace(",", " ").Split(' ', StringSplitOptions.RemoveEmptyEntries);
List<string> names = new List<string>();
List<int> numbers = new List<int>();
List<string> pairs = new List<string>();
for (int i = 0; i < parts.Length; i++)
{
    if (int.TryParse(parts[i], out int number))
    {
        numbers.Add(number);
    }
    else
    {
        string name = parts[i].Substring(0, 1).ToUpper() + parts[i].Substring(1).ToLower();
        if (!names.Contains(name))
            names.Add(name);
        if (i + 1 < parts.Length && int.TryParse(parts[i + 1], out int age))
            pairs.Add($"{name} ({age})");
    }
}
names.Sort();
numbers.Sort();
string namesText = string.Join("-", names);
string numbersText = string.Join(", ", numbers);
@out $"Jména: {namesText}"
@out $"Čísla: {numbersText}"
if (numbers.Count > 0)
{
    @out $"Součet {numbers.Sum()}, průměr {numbers.Average():F1}, min {numbers.Min()}, max {numbers.Max()}"
}
if (names.Count > 0)
{
    string longest = names.OrderByDescending(n => n.Length).First();
    @out $"Nejdelší jméno: {longest}"
}
string pairsText = string.Join(", ", pairs);
@out $"Jméno a věk: {pairsText}"`,
});

// ---------------------------------------------------------------- ISBN (podle zadání projektu ISBN – knihovní systém)
WSL({ id: 'ws-isbn', c: ['retezce', 'kolekce', 'tridy', 'podminky', 'cykly'], cx: () => ['metody'], t: 'Pracovní list: ISBN – knihovní systém',
  p: {},
  z: () => WS({ intro: 'Konzolová aplikace, která zpracovává kódy <b>ISBN-10</b>. Kód má po případném prefixu „ISBN“ 10 znaků (číslice, poslední smí být X = 10) a spojovníky, např. <code>ISBN 80-204-0105-9</code>. Platný kód má <b>vážený součet</b> cifer dělitelný 11 – první cifra má váhu 10, poslední váhu 1 (pro 80-204-0105-9 je součet 143). Kniha je třída s ISBN (vždy s pomlčkami), regionem a názvem. Region je celá část před první pomlčkou:',
    table: tbl(['0, 1', '2', '3', '4', '5', '7', '80', '83', '915', 'jiné'], [['ENG', 'FRA', 'GER', 'JAP', 'RUS', 'CHI', 'CZE', 'PLN', 'FIN', 'OTH']]),
    phases: [['validace', ['Menu v cyklu se <code>switch</code>. Volba 1 ověří zadané ISBN – vstup může být s prefixem i bez něj.']],
      ['dopočet kontrolní číslice', ['Volba 2: pro vstup typu <code>80-204-0105-?</code> dopočítá poslední znak a vypíše celé ISBN.']],
      ['seznam knih', ['Volba 3 přidá knihu do <code>List</code> (platné ISBN, neprázdný název, region z ISBN). Stejné ISBN nejde vložit dvakrát.', 'Volba 4 vypíše knihy.']],
      ['odstranění a ošetření', ['Volba 5 odebere knihu podle ISBN po potvrzení a/n; když v seznamu není, uživatel je informován.', 'Aplikace nikdy nespadne a neukáže neplatnou informaci.']]],
    ext: ['Export seznamu do CSV (hlavička <code>ISBN;region;název</code>, oddělovač středník).', 'Import z CSV – nevalidní řádky přeskoč a ohlas.'] }),
  ty: () => BOOK_TY,
  m: () => ISBN_M,
  k: () => `List<Book> books = new List<Book>();
bool running = true;
while (running)
{
    @out
    @out "1 - Ověřit ISBN  2 - Dopočítat  3 - Přidat knihu  4 - Výpis  5 - Odebrat  0 - Konec"
    string choice;
    @askstring choice "Volba"
    switch (choice.Trim())
    {
        case "1":
            string checkedIsbn;
            @askstring checkedIsbn "ISBN"
            @out IsValid(checkedIsbn) ? "ISBN je platné." : "ISBN není platné."
            break;
        case "2":
            string partial;
            @askstring partial "ISBN s ? na konci"
            string digits = DigitsOf(partial);
            bool ok = digits.Length == 10 && digits[9] == '?';
            for (int i = 0; i < 9 && ok; i++)
            {
                if (!char.IsDigit(digits[i]))
                    ok = false;
            }
            if (!ok)
            {
                @out "Zadej 9 číslic a otazník na konci."
            }
            else
            {
                string full = Clean(partial).Replace('?', CheckChar(digits));
                @out $"Celé ISBN: {full}"
            }
            break;
        case "3":
            string newIsbn, name;
            @askstring newIsbn "ISBN"
            @askstring name "Název"
            if (!IsValid(newIsbn))
            {
                @out "Neplatné ISBN."
            }
            else if (name.Trim() == "")
            {
                @out "Název nesmí být prázdný."
            }
            else if (books.Exists(b => DigitsOf(b.Isbn) == DigitsOf(newIsbn)))
            {
                @out "Tahle kniha už v seznamu je."
            }
            else
            {
                books.Add(new Book(Clean(newIsbn), RegionOf(newIsbn), name.Trim()));
                @out "Kniha přidána."
            }
            break;
        case "4":
            foreach (Book book in books)
            {
                @out book
            }
            @out $"Knih: {books.Count}"
            break;
        case "5":
            string removed;
            @askstring removed "ISBN knihy"
            int index = books.FindIndex(b => DigitsOf(b.Isbn) == DigitsOf(removed));
            if (index == -1)
            {
                @out "Kniha v seznamu není."
            }
            else
            {
                string answer;
                @askstring answer "Opravdu odebrat {books[index].Name}? (a/n)"
                if (answer.Trim().ToLower() == "a")
                {
                    books.RemoveAt(index);
                    @out "Odebráno."
                }
            }
            break;
        case "0":
            running = false;
            break;
        default:
            @out "Neplatná volba"
            break;
    }
}`,
});

// ---------------------------------------------------------------- Parkovací dům (podle pracovního listu, konzolová verze)
WSL({ id: 'ws-parkoviste', c: ['tridy', 'dedicnost', 'struct', 'pole', 'podminky'], cx: () => ['vyjimky', 'cykly'], t: 'Pracovní list: parkovací dům',
  p: { cap: [3, 5, 7] },
  z: p => WS({ intro: `Aplikace na procvičení probraných konstrukcí a OOP v menší aplikaci – pole, cykly, if-else, enum, switch-case, vstup a výstup. Parkovací dům má určitý počet míst. Co není přesně určeno, navrhni podle sebe. Ovládání je menu v konzoli (ve škole se dělá i jako formulář s tlačítky).`,
    table: tbl(['Třída', 'Předek', 'Atributy', 'Metody'], [['Parkoviste', '–', 'Kapacita, pole míst, příjem', 'VypisVozidel(), Zaparkuj(cislo, vozidlo), Zaparkuj(vozidlo), Vyparkuj(cislo), JeMistoObsazene(cislo), Obsazenost(), VolnaMista(), Zablokuj(cislo), Odblokuj(cislo)'], ['Vozidlo', '–', 'Majitel, SPZ, Typ', 'Cena'], ['Elektromobil', 'Vozidlo', 'Doba nabíjení', ''], ['Dodavka', 'Vozidlo', 'Nosnost korby', '']]),
    rules: ['Parkoviště je <b>pole vozidel</b>, velikost je atribut třídy.', 'Parkování stojí: vozidlo 80 Kč, elektromobil 30 Kč, dodávka 100 Kč.', 'Typ vozidla je enum <code>CarType</code>: Basic, Elektro, Pickup (a později Blocked).', 'Platná SPZ má 7 znaků, aspoň jedno písmeno a jednu číslici – jinak konstruktor vyhodí výjimku.'],
    phases: [['základ', ['Deklaruj třídy podle tabulky. Implementuj VypisVozidel (jen SPZ), Zaparkuj(cislo, vozidlo) a Vyparkuj(cislo).', `Po spuštění vznikne parkoviště s kapacitou ${p.cap} a na něm dvě zaparkovaná vozidla.`]],
      ['informace', ['JeMistoObsazene, Obsazenost (např. 2/5), VolnaMista a příjem z parkování (připisuje se při vyparkování).', 'Volba pro reset parkoviště s novou kapacitou.']],
      ['blokace a první volné', ['Přidej typ Blocked a konstruktor Vozidla jen s typem. Zablokuj(cislo) zaparkuje „blokaci“.', 'Zaparkuj(vozidlo) dá vozidlo na první volné místo.']],
      ['validace', ['Ošetři všechny vstupy (čísla míst mimo rozsah, obsazené místo, špatná SPZ) – ideálně try-catch.']]],
    ext: ['Elektromobil platí místo pevné ceny 10 Kč za každou hodinu nabíjení.'] }),
  ty: () => PARK_TY,
  k: p => `ParkingHouse parking = new ParkingHouse(${p.cap});
parking.Park(1, new Vehicle("Novák", "1E23456", CarType.Basic));
parking.Park(2, new ElectricCar("Malá", "2EL0001", 4));
bool running = true;
while (running)
{
    @out
    @out "1 - Výpis  2 - Zaparkovat  3 - Vyparkovat  4 - Obsazenost  5 - Zablokovat  6 - Reset  0 - Konec"
    string choice;
    @askstring choice "Volba"
    try
    {
        switch (choice.Trim())
        {
            case "1":
                @out parking.ListVehicles()
                break;
            case "2":
                string type, owner, spz, place;
                @askstring type "Typ (b = běžné, e = elektro, d = dodávka)"
                @askstring owner "Majitel"
                @askstring spz "SPZ"
                Vehicle vehicle;
                if (type == "e")
                    vehicle = new ElectricCar(owner, spz, 3);
                else if (type == "d")
                    vehicle = new Van(owner, spz, 1.5);
                else
                    vehicle = new Vehicle(owner, spz, CarType.Basic);
                @askstring place "Číslo místa (Enter = první volné)"
                if (place.Trim() == "")
                {
                    @out $"Zaparkováno na místě {parking.Park(vehicle)}."
                }
                else
                {
                    parking.Park(int.Parse(place), vehicle);
                    @out "Zaparkováno."
                }
                break;
            case "3":
                int number;
                @askint number "Číslo místa"
                Vehicle left = parking.Unpark(number);
                @out $"Vyparkováno {left.Spz}, cena {left.Price()} Kč."
                break;
            case "4":
                @out $"Obsazenost {parking.Occupancy()}, volná místa: {parking.FreeSpots()}, příjem {parking.Income} Kč"
                break;
            case "5":
                int blocked;
                @askint blocked "Které místo zablokovat"
                parking.Block(blocked);
                @out "Místo zablokováno."
                break;
            case "6":
                int capacity;
                @askint capacity "Nová kapacita"
                parking = new ParkingHouse(capacity);
                break;
            case "0":
                running = false;
                break;
            default:
                @out "Neplatná volba"
                break;
        }
    }
    catch (FormatException)
    {
        @out "Zadej číslo."
    }
    catch (Exception ex)
    {
        @out ex.Message
    }
}`,
});

// ---------------------------------------------------------------- ListBox (podle pracovního listu Práce s komponentou ListBox)
WSW({ id: 'ws-listbox', c: ['komponenty', 'udalosti', 'kolekce', 'tridy'], cx: () => ['preddef', 'retezce'], t: 'Pracovní list: práce s ListBoxem',
  p: { max: [10, 20], dom: ['hradebni.cz', 'skola.cz'] },
  z: p => WS({ intro: 'Seznam se s komponentou <b>ListBox</b>. Jde o komponentu, která v sobě má kolekci – přistupuješ k ní přes vlastnost <code>Items</code> a pracuješ s ní stejně jako s Listem. Aplikaci postav po fázích (MVP) a komponenty pojmenuj podle použití.',
    phases: [['náhodná čísla', [`Tlačítko vloží do ListBoxu náhodné číslo 1–${p.max}.`, 'Když už v seznamu je, nevkládej ho a ukaž <code>MessageBox.Show()</code>.']],
      ['vlastní hodnoty', ['Hodnotu z TextBoxu vlož do seznamu. Duplicitní a prázdné hodnoty nevkládej.']],
      ['objekty v ListBoxu', [`Třída <code>Person</code> má jméno, příjmení a e-mail ve tvaru <code>jmeno.prijmeni@${p.dom}</code> malými písmeny. Konstruktor bere jen jméno a příjmení.`, 'ListBox zobrazuje jen e-mail (přepiš <code>ToString()</code>). Osobu se stejným e-mailem nevkládej.']],
      ['druhý ListBox', ['Přidej CheckBox „předplatné“ a atribut do třídy Person.', 'Každá osoba jde do prvního seznamu, kdo chce předplatné, i do druhého.']]],
    ext: ['Z e-mailu odstraň diakritiku (např. Šimon → simon).', 'Tlačítko pro odebrání osoby vybrané v ListBoxu (zmizí z obou seznamů).'] }),
  wf: { controls: () => [['Button', 'buttonRandom', 'Text = "Náhodné číslo"'], ['TextBox', 'textBoxValue', ''], ['Button', 'buttonAdd', 'Text = "Vložit"'], ['ListBox', 'listBoxValues', ''], ['TextBox', 'textBoxFirst / textBoxLast', 'jméno, příjmení'], ['CheckBox', 'checkBoxSubscribe', 'Text = "Předplatné"'], ['Button', 'buttonAddPerson', ''], ['ListBox', 'listBoxPeople / listBoxSubscribers', '']],
    body: p => `private Random rnd = new Random();

private void buttonRandom_Click(object sender, EventArgs e)
{
    int number = rnd.Next(1, ${p.max + 1});
    if (listBoxValues.Items.Contains(number))
    {
        MessageBox.Show($"Číslo {number} už v seznamu je.");
        return;
    }
    listBoxValues.Items.Add(number);
}

private void buttonAdd_Click(object sender, EventArgs e)
{
    string value = textBoxValue.Text.Trim();
    if (value == "" || listBoxValues.Items.Contains(value))
    {
        MessageBox.Show("Hodnota je prázdná nebo už v seznamu je.");
        return;
    }
    listBoxValues.Items.Add(value);
    textBoxValue.Clear();
}

private void buttonAddPerson_Click(object sender, EventArgs e)
{
    string first = textBoxFirst.Text.Trim();
    string last = textBoxLast.Text.Trim();
    if (first == "" || last == "")
    {
        MessageBox.Show("Vyplň jméno i příjmení.");
        return;
    }
    Person person = new Person(first, last, checkBoxSubscribe.Checked);
    foreach (Person existing in listBoxPeople.Items)
    {
        if (existing.Email == person.Email)
        {
            MessageBox.Show($"{person.Email} už v seznamu je.");
            return;
        }
    }
    listBoxPeople.Items.Add(person);
    if (person.Subscription)
        listBoxSubscribers.Items.Add(person);
    textBoxFirst.Clear();
    textBoxLast.Clear();
    checkBoxSubscribe.Checked = false;
}` },
  ty: p => `class Person
{
    private string firstName;
    private string lastName;

    public bool Subscription { get; }

    public string Email
    {
        get { return $"{firstName}.{lastName}@${p.dom}".ToLower(); }
    }

    public Person(string firstName, string lastName, bool subscription)
    {
        this.firstName = firstName;
        this.lastName = lastName;
        Subscription = subscription;
    }

    public override string ToString()
    {
        return Email;
    }
}`,
});

// ---------------------------------------------------------------- Odpory (podle cvičení 19_Odpory)
WSW({ id: 'ws-odpory', c: ['komponenty', 'udalosti', 'vyjimky', 'kolekce'], cx: () => ['metody', 'preddef'], t: 'Pracovní list: zapojení odporů',
  p: { max: [8, 10] },
  z: p => WS({ intro: 'Formulářová aplikace, která vygeneruje náhodné rezistory a spočítá výsledný odpor jejich zapojení. Sériově: R = R₁ + R₂ + …, paralelně: 1/R = 1/R₁ + 1/R₂ + …',
    phases: [['generování', [`Z TextBoxů načti počet odporů (2–${p.max}) a rozsah hodnot min–max v Ω.`, 'Odpory vygeneruj (<code>Random</code>) do <code>List&lt;int&gt;</code> a vypiš je do Labelu.']],
      ['výpočet', ['ComboBox s volbou „sériově / paralelně“ (položky naplň ve <code>Form1_Load</code>).', 'Výpočet obstarají dvě metody, které dostanou List a vrátí double. Výsledek na 2 desetinná místa.']],
      ['ošetření vstupů', ['Text místo čísla → <code>FormatException</code>, nesmyslný rozsah nebo počet vyhoď sám jako výjimku s vlastní zprávou a ukaž ji v MessageBoxu.']]],
    ext: ['Vypiš i nejbližší vyráběnou hodnotu z řady <b>E12</b> (10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 × mocnina deseti).'] }),
  wf: { controls: () => [['TextBox', 'textBoxCount / textBoxMin / textBoxMax', ''], ['ComboBox', 'comboBoxConnection', 'DropDownStyle = DropDownList'], ['Button', 'buttonCalculate', 'Text = "Spočítat"'], ['Label', 'labelResistors / labelResult', '']],
    body: p => `private Random rnd = new Random();
private List<int> resistors = new List<int>();
private int[] e12 = { 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 };

private void Form1_Load(object sender, EventArgs e)
{
    comboBoxConnection.Items.Add("sériově");
    comboBoxConnection.Items.Add("paralelně");
    comboBoxConnection.SelectedIndex = 0;
}

private double Serial(List<int> values)
{
    double total = 0;
    foreach (int r in values)
        total += r;
    return total;
}

private double Parallel(List<int> values)
{
    double inverse = 0;
    foreach (int r in values)
        inverse += 1.0 / r;
    return 1 / inverse;
}

private double NearestE12(double value)
{
    double decade = Math.Pow(10, Math.Floor(Math.Log10(value)) - 1);
    double best = 0;
    foreach (int step in e12)
    {
        foreach (double candidate in new double[] { step * decade, step * decade * 10 })
        {
            if (best == 0 || Math.Abs(candidate - value) < Math.Abs(best - value))
                best = candidate;
        }
    }
    return best;
}

private void buttonCalculate_Click(object sender, EventArgs e)
{
    try
    {
        int count = int.Parse(textBoxCount.Text);
        int min = int.Parse(textBoxMin.Text);
        int max = int.Parse(textBoxMax.Text);
        if (count < 2 || count > ${p.max})
            throw new ArgumentException("Počet odporů musí být 2 až ${p.max}.");
        if (min <= 0 || min > max)
            throw new ArgumentException("Minimum musí být kladné a nejvýš rovné maximu.");
        resistors.Clear();
        for (int i = 0; i < count; i++)
            resistors.Add(rnd.Next(min, max + 1));
        labelResistors.Text = string.Join(" Ω, ", resistors) + " Ω";
        double result = comboBoxConnection.Text == "paralelně" ? Parallel(resistors) : Serial(resistors);
        labelResult.Text = $"Výsledný odpor: {result:F2} Ω (E12: {NearestE12(result)} Ω)";
    }
    catch (FormatException)
    {
        MessageBox.Show("Zadávej jen celá čísla.");
    }
    catch (ArgumentException ex)
    {
        MessageBox.Show(ex.Message);
    }
}` },
});

// ---------------------------------------------------------------- Trezor (podle cvičení 16_Trezor)
WSW({ id: 'ws-trezor', c: ['komponenty', 'udalosti', 'pole', 'timer'], cx: () => ['podminky', 'cykly'], t: 'Pracovní list: trezor s kódem',
  p: { att: [3, 5], lock: [10, 30] }, dv: (p, r) => ({ code: r.arr(4, 0, 9) }),
  z: p => WS({ intro: `Formulář představuje trezor se čtyřmístným kódem (na začátku <code>${p.code.join(' ')}</code>). Číslici volíš v NumericUpDown (0–9) a RadioButtony určují, na kterou pozici se vloží. Skutečný i tipovaný kód drž v polích <code>int[]</code>.`,
    phases: [['zadávání kódu', ['Tlačítko „Vložit“ zapíše číslici na zvolenou pozici. Label ukazuje zadaný kód, nevyplněné pozice jako X.']],
      ['otevření', ['Tlačítko „Otevřít“ porovná kódy cyklem. Správně → Label zezelená („Otevřeno“), špatně → zčervená.']],
      ['ochrana proti hádání', [`Po ${p.att} špatných pokusech se trezor na ${p.lock} s zablokuje (tlačítko <code>Enabled = false</code>), odpočet ukazuje Timer.`]],
      ['změna kódu', ['U otevřeného trezoru jde aktuálně zadaný kód uložit jako nový – jen když jsou vyplněné všechny čtyři pozice.']]],
    ext: ['Po špatném pokusu ukaž u každé pozice nápovědu ↑ / ↓ / ✓ (správná číslice je větší / menší / sedí).'] }),
  wf: { controls: p => [['NumericUpDown', 'numericDigit', 'Minimum = 0, Maximum = 9'], ['RadioButton', 'radioFirst / radioSecond / radioThird / radioFourth', 'první Checked = true'], ['Button', 'buttonInsert / buttonOpen / buttonChange', ''], ['Label', 'labelCode / labelStatus / labelHint', 'labelStatus AutoSize = false'], ['Timer', 'timerLock', 'Interval = 1000']],
    body: p => `private int[] code = { ${p.code.join(', ')} };
private int[] guess = { -1, -1, -1, -1 };
private int failed = 0;
private int lockSeconds = 0;
private bool isOpen = false;

private void ShowGuess()
{
    string text = "";
    foreach (int digit in guess)
        text += digit == -1 ? "X " : digit + " ";
    labelCode.Text = text.Trim();
}

private void buttonInsert_Click(object sender, EventArgs e)
{
    RadioButton[] positions = { radioFirst, radioSecond, radioThird, radioFourth };
    for (int i = 0; i < positions.Length; i++)
    {
        if (positions[i].Checked)
            guess[i] = (int)numericDigit.Value;
    }
    ShowGuess();
}

private void buttonOpen_Click(object sender, EventArgs e)
{
    string hint = "";
    bool correct = true;
    for (int i = 0; i < code.Length; i++)
    {
        if (guess[i] == code[i])
            hint += "✓ ";
        else
        {
            correct = false;
            hint += code[i] > guess[i] ? "↑ " : "↓ ";
        }
    }
    if (correct)
    {
        isOpen = true;
        failed = 0;
        labelStatus.BackColor = Color.LightGreen;
        labelStatus.Text = "Otevřeno";
        labelHint.Text = "";
        return;
    }
    isOpen = false;
    failed++;
    labelStatus.BackColor = Color.LightCoral;
    labelStatus.Text = $"Špatný kód ({failed}/${p.att})";
    labelHint.Text = hint.Trim();
    if (failed >= ${p.att})
    {
        failed = 0;
        lockSeconds = ${p.lock};
        buttonOpen.Enabled = false;
        timerLock.Start();
    }
}

private void timerLock_Tick(object sender, EventArgs e)
{
    lockSeconds--;
    labelStatus.Text = $"Zablokováno ještě {lockSeconds} s";
    if (lockSeconds == 0)
    {
        timerLock.Stop();
        buttonOpen.Enabled = true;
        labelStatus.BackColor = SystemColors.Control;
        labelStatus.Text = "Zadej kód";
    }
}

private void buttonChange_Click(object sender, EventArgs e)
{
    if (!isOpen)
    {
        MessageBox.Show("Kód jde změnit jen u otevřeného trezoru.");
        return;
    }
    if (Array.IndexOf(guess, -1) != -1)
    {
        MessageBox.Show("Vyplň všechny čtyři pozice.");
        return;
    }
    code = (int[])guess.Clone();
    MessageBox.Show("Nový kód uložen.");
}` },
});

// ---------------------------------------------------------------- vlastní: šatna na zimním stadionu
WSL({ id: 'ws-satna', c: ['tridy', 'struct', 'pole', 'podminky', 'cykly'], cx: () => ['vyjimky'], t: 'Pracovní list: šatna na zimním stadionu',
  p: { cap: [10, 20], pr: [[20, 30, 10], [30, 40, 20]] },
  z: p => WS({ intro: `Na zápas Dynama potřebuje šatnářka evidovat odložené věci. Šatna má ${p.cap} věšáků – je to <b>pole</b> odložených věcí, prázdný věšák je <code>null</code>. Číslo lístku = číslo věšáku. Ovládání je menu v konzoli.`,
    table: tbl(['Typ (enum ItemType)', 'Bunda', 'Taška', 'Helma'], [['Cena', `${p.pr[0]} Kč`, `${p.pr[1]} Kč`, `${p.pr[2]} Kč`]]),
    phases: [['odložení a vyzvednutí', ['Třída <code>Coat</code> s typem a krátkým popisem (např. „modrá, kapuce“).', 'Odložit: věc dostane první volný věšák a vypíše se číslo lístku. Vyzvednout: podle čísla lístku se věšák uvolní.']],
      ['ceník a tržba', ['Typ věci je enum, cena podle tabulky. Platí se při odložení, šatna si drží tržbu.']],
      ['přehled', ['Obsazenost (např. 7/20), seznam volných věšáků a tržba podle typů.']],
      ['ztracený lístek a validace', ['Kdo ztratil lístek, řekne typ a část popisu – aplikace vypíše čísla věšáků, které odpovídají.', 'Lístek mimo rozsah nebo prázdný věšák aplikaci neshodí.']]],
    ext: ['Pozdní vyzvednutí po konci zápasu stojí 20 Kč navíc – zkus přidat čas odložení (<code>DateTime</code>).'] }),
  ty: () => `enum ItemType
{
    Bunda,
    Taska,
    Helma
}

class Coat
{
    public ItemType Type { get; }
    public string Note { get; }

    public Coat(ItemType type, string note)
    {
        Type = type;
        Note = note;
    }

    public override string ToString()
    {
        return $"{Type} ({Note})";
    }
}`,
  k: p => `Coat?[] hangers = new Coat?[${p.cap}];
int[] prices = { ${p.pr.join(', ')} };
int[] income = new int[3];
bool running = true;
while (running)
{
    @out
    @out "1 - Odložit  2 - Vyzvednout  3 - Přehled  4 - Ztracený lístek  0 - Konec"
    string choice;
    @askstring choice "Volba"
    switch (choice.Trim())
    {
        case "1":
            int free = Array.IndexOf(hangers, null);
            string typeText;
            @askstring typeText "Typ (0 = bunda, 1 = taška, 2 = helma)"
            if (free == -1)
            {
                @out "Šatna je plná."
            }
            else if (!int.TryParse(typeText, out int type) || type < 0 || type > 2)
            {
                @out "Neplatný typ."
            }
            else
            {
                string note;
                @askstring note "Popis"
                hangers[free] = new Coat((ItemType)type, note.Trim());
                income[type] += prices[type];
                @out $"Lístek č. {free + 1}, zaplaceno {prices[type]} Kč."
            }
            break;
        case "2":
            string ticket;
            @askstring ticket "Číslo lístku"
            if (!int.TryParse(ticket, out int number) || number < 1 || number > hangers.Length || hangers[number - 1] == null)
            {
                @out "Takový lístek neplatí."
            }
            else
            {
                @out $"Vydáno: {hangers[number - 1]}"
                hangers[number - 1] = null;
            }
            break;
        case "3":
            int used = 0;
            string freeList = "";
            for (int i = 0; i < hangers.Length; i++)
            {
                if (hangers[i] == null)
                    freeList += (i + 1) + " ";
                else
                    used++;
            }
            @out $"Obsazenost {used}/{hangers.Length}, volné věšáky: {freeList}"
            for (int t = 0; t < 3; t++)
            {
                @out $"{(ItemType)t}: {income[t]} Kč"
            }
            break;
        case "4":
            string lostType, part;
            @askstring lostType "Typ (0 = bunda, 1 = taška, 2 = helma)"
            @askstring part "Část popisu"
            bool found = false;
            for (int i = 0; i < hangers.Length; i++)
            {
                Coat? coat = hangers[i];
                if (coat != null && ((int)coat.Type).ToString() == lostType.Trim() && coat.Note.ToLower().Contains(part.Trim().ToLower()))
                {
                    @out $"Věšák {i + 1}: {coat}"
                    found = true;
                }
            }
            if (!found)
            {
                @out "Nic takového tu není."
            }
            break;
        case "0":
            running = false;
            break;
        default:
            @out "Neplatná volba"
            break;
    }
}`,
});

// ---------------------------------------------------------------- vlastní: půjčovna koloběžek
WSL({ id: 'ws-kolobezky', c: ['tridy', 'kolekce', 'podminky', 'cykly'], cx: () => ['linq', 'metody'], t: 'Pracovní list: půjčovna koloběžek',
  p: { start: [15, 20, 25], min: [3, 4, 5] },
  z: p => WS({ intro: `Městská půjčovna elektrokoloběžek potřebuje jednoduchý systém. Koloběžky jsou v <code>Dictionary&lt;string, Scooter&gt;</code> podle kódu (např. K01). Odemknutí stojí ${p.start} Kč a každá minuta ${p.min} Kč. Ovládání je menu v konzoli.`,
    rules: ['Půjčit jde jen volnou koloběžku s baterií aspoň 20 %.', 'Za každé 2 minuty jízdy klesne baterie o 1 % (nejméně na 0).'],
    phases: [['evidence', ['Třída <code>Scooter</code>: kód, baterie (%), jestli je půjčená, počet jízd a najeté minuty.', 'Po spuštění vytvoř 4 koloběžky s různou baterií a vypiš přehled.']],
      ['půjčení a vrácení', ['Půjčit podle kódu (kontrola existence, stavu a baterie).', 'Vrátit: zadá se doba jízdy v minutách, spočítá se cena, sníží baterie a připíše tržba.']],
      ['údržba', ['Volba „Nabít“ dobije na 100 % všechny volné koloběžky pod 30 %. Vypiš, které to byly.']],
      ['statistika', ['Celková tržba, koloběžka s nejvíce jízdami a průměrná délka jízdy.']]],
    ext: ['Věrnostní sleva: každá 5. jízda stejné koloběžky je za polovic.'] }),
  ty: () => `class Scooter
{
    public string Code { get; }
    public int Battery { get; set; }
    public bool Rented { get; set; }
    public int Rides { get; set; }
    public int Minutes { get; set; }

    public Scooter(string code, int battery)
    {
        Code = code;
        Battery = battery;
    }

    public override string ToString()
    {
        string state = Rented ? "půjčená" : "volná";
        return $"{Code}: {Battery} %, {state}, jízd {Rides}";
    }
}`,
  k: p => `Dictionary<string, Scooter> scooters = new Dictionary<string, Scooter>();
int[] batteries = { 85, 40, 15, 62 };
for (int i = 0; i < batteries.Length; i++)
    scooters[$"K0{i + 1}"] = new Scooter($"K0{i + 1}", batteries[i]);
int income = 0;
bool running = true;
while (running)
{
    @out
    @out "1 - Přehled  2 - Půjčit  3 - Vrátit  4 - Nabít  5 - Statistika  0 - Konec"
    string choice;
    @askstring choice "Volba"
    switch (choice.Trim())
    {
        case "1":
            foreach (Scooter s in scooters.Values)
            {
                @out s
            }
            break;
        case "2":
            string rentCode;
            @askstring rentCode "Kód koloběžky"
            rentCode = rentCode.Trim().ToUpper();
            if (!scooters.ContainsKey(rentCode))
            {
                @out "Taková koloběžka není."
            }
            else if (scooters[rentCode].Rented)
            {
                @out "Koloběžka je půjčená."
            }
            else if (scooters[rentCode].Battery < 20)
            {
                @out "Málo baterie, vyber jinou."
            }
            else
            {
                scooters[rentCode].Rented = true;
                @out $"Odemčeno {rentCode}, šťastnou cestu!"
            }
            break;
        case "3":
            string returnCode;
            @askstring returnCode "Kód koloběžky"
            returnCode = returnCode.Trim().ToUpper();
            if (!scooters.ContainsKey(returnCode) || !scooters[returnCode].Rented)
            {
                @out "Tahle koloběžka není půjčená."
            }
            else
            {
                int minutes;
                @askint minutes "Doba jízdy v minutách"
                Scooter ride = scooters[returnCode];
                ride.Rides++;
                ride.Minutes += minutes;
                ride.Battery = Math.Max(0, ride.Battery - minutes / 2);
                ride.Rented = false;
                int price = ${p.start} + minutes * ${p.min};
                if (ride.Rides % 5 == 0)
                    price /= 2;
                income += price;
                @out $"Cena {price} Kč, baterie {ride.Battery} %"
            }
            break;
        case "4":
            foreach (Scooter s in scooters.Values)
            {
                if (!s.Rented && s.Battery < 30)
                {
                    s.Battery = 100;
                    @out $"Nabito: {s.Code}"
                }
            }
            break;
        case "5":
            Scooter top = scooters.Values.OrderByDescending(s => s.Rides).First();
            int rides = scooters.Values.Sum(s => s.Rides);
            double average = rides == 0 ? 0 : (double)scooters.Values.Sum(s => s.Minutes) / rides;
            @out $"Tržba: {income} Kč"
            @out $"Nejvíc jízd: {top.Code} ({top.Rides})"
            @out $"Průměrná jízda: {average:F1} min"
            break;
        case "0":
            running = false;
            break;
        default:
            @out "Neplatná volba"
            break;
    }
}`,
});

// ---------------------------------------------------------------- formulářové verze parkovacího domu a ISBN (ve škole se dělají jako WFA)
WSW({ id: 'ws-parkoviste-win', c: ['komponenty', 'udalosti', 'tridy', 'dedicnost'], cx: () => ['struct', 'pole', 'vyjimky'], t: 'Pracovní list: parkovací dům (formulář)',
  p: { cap: [3, 5, 7] },
  z: p => WS({ intro: 'Formulářová aplikace představuje parkovací dům s určitým počtem míst. Procvičíš pole, cykly, if-else, enum, switch-case a OOP v menší aplikaci. Co není přesně určeno, navrhni podle sebe – výpisy dávej do Labelu. Funkce parkoviště se volají tlačítky.',
    table: tbl(['Třída', 'Předek', 'Atributy', 'Metody'], [['Parkoviste', '–', 'Kapacita, pole míst, příjem', 'VypisVozidel(), Zaparkuj(cislo, vozidlo), Zaparkuj(vozidlo), Vyparkuj(cislo), JeMistoObsazene(cislo), Obsazenost(), VolnaMista(), Zablokuj(cislo), Odblokuj(cislo)'], ['Vozidlo', '–', 'Majitel, SPZ, Typ', 'Cena'], ['Elektromobil', 'Vozidlo', 'Doba nabíjení', ''], ['Dodavka', 'Vozidlo', 'Nosnost korby', '']]),
    rules: ['Parkoviště je <b>pole vozidel</b>, velikost je atribut třídy.', 'Parkování stojí: vozidlo 80 Kč, elektromobil 30 Kč, dodávka 100 Kč.', 'Typ vozidla je enum <code>CarType</code>: Basic, Elektro, Pickup (později Blocked).', 'Platná SPZ má 7 znaků, aspoň jedno písmeno a jednu číslici.', 'Komponenty jsou přejmenované podle použití – žádné button1, textBox2.', 'Po úspěšné akci se pole formuláře vymažou. Aplikace nikdy neukazuje nepravdivý stav.'],
    phases: [['základ', ['Deklaruj třídy podle tabulky. Implementuj VypisVozidel (jen SPZ), Zaparkuj(cislo, vozidlo) a Vyparkuj(cislo).', `Při spuštění se vytvoří parkoviště s kapacitou ${p.cap}. Vyzkoušej: zaparkuj dvě auta, vypiš je, zaparkuj třetí a první dvě vyparkuj.`]],
      ['informace a reset', ['JeMistoObsazene, Obsazenost, VolnaMista a příjem z parkování. Stav ukazuj i barvou Labelu (plno = červená).', 'Tlačítko pro reset s volbou velikosti parkoviště (NumericUpDown).']],
      ['blokace a první volné', ['Typ Blocked a konstruktor Vozidla jen s typem. Zablokuj/Odblokuj místo.', 'Když je číslo místa 0, vozidlo jde na první volné místo.']],
      ['validace', ['Všechny akce ošetři try-catch – chybu ukaž v MessageBoxu, aplikace nespadne.']]] }),
  ty: () => PARK_TY,
  wf: { controls: () => [['NumericUpDown', 'numericCapacity', 'Minimum = 1, Maximum = 50'], ['Button', 'buttonReset', 'Text = "Nové parkoviště"'], ['ComboBox', 'comboBoxType', 'DropDownStyle = DropDownList'], ['TextBox', 'textBoxOwner / textBoxSpz', ''], ['NumericUpDown', 'numericCharging', 'hodiny nabíjení'], ['NumericUpDown', 'numericSpot', 'Minimum = 0 (0 = první volné)'], ['Button', 'buttonPark / buttonUnpark / buttonBlock / buttonUnblock', ''], ['Label', 'labelVehicles / labelInfo', 'AutoSize = false']],
    body: p => `private ParkingHouse parking = new ParkingHouse(${p.cap});

private void Form1_Load(object sender, EventArgs e)
{
    comboBoxType.Items.Add("běžné vozidlo");
    comboBoxType.Items.Add("elektromobil");
    comboBoxType.Items.Add("dodávka");
    comboBoxType.SelectedIndex = 0;
    ShowState();
}

private void ShowState()
{
    labelVehicles.Text = parking.ListVehicles();
    labelInfo.Text = $"Obsazenost {parking.Occupancy()}, volná místa: {parking.FreeSpots()}, příjem {parking.Income} Kč";
    labelInfo.BackColor = parking.FreeSpots() == "" ? Color.LightCoral : Color.LightGreen;
}

private void buttonReset_Click(object sender, EventArgs e)
{
    parking = new ParkingHouse((int)numericCapacity.Value);
    ShowState();
}

private void buttonPark_Click(object sender, EventArgs e)
{
    try
    {
        string owner = textBoxOwner.Text.Trim();
        string spz = textBoxSpz.Text.Trim();
        Vehicle vehicle;
        if (comboBoxType.SelectedIndex == 1)
            vehicle = new ElectricCar(owner, spz, (int)numericCharging.Value);
        else if (comboBoxType.SelectedIndex == 2)
            vehicle = new Van(owner, spz, 1.5);
        else
            vehicle = new Vehicle(owner, spz, CarType.Basic);
        if (numericSpot.Value == 0)
            parking.Park(vehicle);
        else
            parking.Park((int)numericSpot.Value, vehicle);
        textBoxOwner.Clear();
        textBoxSpz.Clear();
        ShowState();
    }
    catch (Exception ex)
    {
        MessageBox.Show(ex.Message);
    }
}

private void buttonUnpark_Click(object sender, EventArgs e)
{
    try
    {
        Vehicle left = parking.Unpark((int)numericSpot.Value);
        MessageBox.Show($"Vyparkováno {left.Spz}, cena {left.Price()} Kč.");
        ShowState();
    }
    catch (Exception ex)
    {
        MessageBox.Show(ex.Message);
    }
}

private void buttonBlock_Click(object sender, EventArgs e)
{
    try
    {
        parking.Block((int)numericSpot.Value);
        ShowState();
    }
    catch (Exception ex)
    {
        MessageBox.Show(ex.Message);
    }
}

private void buttonUnblock_Click(object sender, EventArgs e)
{
    try
    {
        parking.Unblock((int)numericSpot.Value);
        ShowState();
    }
    catch (Exception ex)
    {
        MessageBox.Show(ex.Message);
    }
}` },
});

WSW({ id: 'ws-isbn-win', c: ['komponenty', 'udalosti', 'retezce', 'kolekce', 'tridy'], cx: () => ['dialogy', 'soubory'], t: 'Pracovní list: ISBN – knihovní systém (formulář)',
  p: {},
  z: () => WS({ intro: 'Formulářová (WFA) aplikace, která zpracovává kódy <b>ISBN-10</b> označující vydání knih. Kód má po případném prefixu „ISBN“ 10 znaků (číslice, poslední smí být X = 10) a spojovníky, např. <code>ISBN 80-204-0105-9</code>. Platný kód má <b>vážený součet</b> cifer dělitelný 11 – první cifra má váhu 10, poslední váhu 1 (80-204-0105-9 → 143 = 13 · 11). Kniha je třída s ISBN, regionem a názvem; region je celá část před první pomlčkou:',
    table: tbl(['0, 1', '2', '3', '4', '5', '7', '80', '83', '915', 'jiné'], [['ENG', 'FRA', 'GER', 'JAP', 'RUS', 'CHI', 'CZE', 'PLN', 'FIN', 'OTH']]),
    phases: [['validace', ['Tlačítko ověří ISBN z TextBoxu – vstup může být s prefixem „ISBN“ i bez něj. Výsledek ukaž barevně v Labelu.']],
      ['dopočet', ['Pro vstup typu <code>80-204-0105-?</code> dopočítej kontrolní znak a doplň ho přímo do TextBoxu.']],
      ['seznam knih', ['Platné ISBN s názvem se vloží do <code>List</code> a zobrazí v ListBoxu. ISBN se ukládá vždy s pomlčkami a stejná kniha nejde vložit dvakrát.']],
      ['odstranění a ošetření', ['Knihu jde odebrat podle zadaného ISBN i výběrem v ListBoxu – vždy po potvrzení (MessageBox s Ano/Ne). Když tam není, uživatel je informován.', 'Aplikace nikdy nespadne ani neukáže neplatnou informaci.']]],
    ext: ['Export seznamu do CSV přes SaveFileDialog: první řádek hlavička <code>ISBN;region;název</code>, oddělovač středník.', 'Import z CSV přes OpenFileDialog – nevalidní řádky přeskoč a na konci ohlas jejich počet.'] }),
  ty: () => BOOK_TY,
  wf: { controls: () => [['TextBox', 'textBoxIsbn / textBoxName', ''], ['Button', 'buttonValidate / buttonComplete / buttonAdd / buttonRemove', ''], ['Button', 'buttonExport / buttonImport', 'rozšíření'], ['ListBox', 'listBoxBooks', ''], ['Label', 'labelInfo', '']],
    body: () => `private List<Book> books = new List<Book>();

${ISBN_M.replace(/^static /gm, 'private static ')}

private void RefreshList()
{
    listBoxBooks.Items.Clear();
    foreach (Book book in books)
        listBoxBooks.Items.Add(book);
}

private string AddBook(string isbn, string name)
{
    if (!IsValid(isbn))
        return "Neplatné ISBN.";
    if (name.Trim() == "")
        return "Název nesmí být prázdný.";
    if (books.Exists(b => DigitsOf(b.Isbn) == DigitsOf(isbn)))
        return "Tahle kniha už v seznamu je.";
    books.Add(new Book(Clean(isbn), RegionOf(isbn), name.Trim()));
    return "";
}

private void buttonValidate_Click(object sender, EventArgs e)
{
    bool valid = IsValid(textBoxIsbn.Text);
    labelInfo.Text = valid ? "ISBN je platné." : "ISBN není platné.";
    labelInfo.ForeColor = valid ? Color.Green : Color.Red;
}

private void buttonComplete_Click(object sender, EventArgs e)
{
    string digits = DigitsOf(textBoxIsbn.Text);
    bool ok = digits.Length == 10 && digits[9] == '?';
    for (int i = 0; i < 9 && ok; i++)
    {
        if (!char.IsDigit(digits[i]))
            ok = false;
    }
    if (!ok)
    {
        labelInfo.Text = "Zadej 9 číslic a otazník na konci.";
        return;
    }
    textBoxIsbn.Text = Clean(textBoxIsbn.Text).Replace('?', CheckChar(digits));
    labelInfo.Text = "Kontrolní znak doplněn.";
}

private void buttonAdd_Click(object sender, EventArgs e)
{
    string error = AddBook(textBoxIsbn.Text, textBoxName.Text);
    if (error != "")
    {
        MessageBox.Show(error);
        return;
    }
    textBoxIsbn.Clear();
    textBoxName.Clear();
    RefreshList();
}

private void buttonRemove_Click(object sender, EventArgs e)
{
    int index = listBoxBooks.SelectedIndex;
    if (index == -1)
        index = books.FindIndex(b => DigitsOf(b.Isbn) == DigitsOf(textBoxIsbn.Text));
    if (index == -1)
    {
        MessageBox.Show("Kniha v seznamu není.");
        return;
    }
    if (MessageBox.Show($"Opravdu odebrat {books[index].Name}?", "Odebrat", MessageBoxButtons.YesNo) == DialogResult.Yes)
    {
        books.RemoveAt(index);
        RefreshList();
    }
}

private void buttonExport_Click(object sender, EventArgs e)
{
    using (SaveFileDialog dialog = new SaveFileDialog { Filter = "CSV|*.csv" })
    {
        if (dialog.ShowDialog() != DialogResult.OK)
            return;
        using (StreamWriter writer = new StreamWriter(dialog.FileName))
        {
            writer.WriteLine("ISBN;region;název");
            foreach (Book book in books)
                writer.WriteLine($"{book.Isbn};{book.Region};{book.Name}");
        }
    }
}

private void buttonImport_Click(object sender, EventArgs e)
{
    using (OpenFileDialog dialog = new OpenFileDialog { Filter = "CSV|*.csv" })
    {
        if (dialog.ShowDialog() != DialogResult.OK)
            return;
        int bad = 0;
        foreach (string line in File.ReadAllLines(dialog.FileName))
        {
            string[] parts = line.Split(';');
            if (parts[0] == "ISBN")
                continue;
            if (parts.Length != 3 || AddBook(parts[0], parts[2]) != "")
                bad++;
        }
        RefreshList();
        if (bad > 0)
            MessageBox.Show($"Nenahráno řádků: {bad}");
    }
}` },
});
