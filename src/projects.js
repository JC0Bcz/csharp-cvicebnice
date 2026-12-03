// ===================== PROJEKTY: větší programy po etapách =====================
// Každý projekt: z (úvod), goals (etapy), bonus, out (ukázka běhu), k/m/ty (řešení konzole) nebo wf (WinForms)
const PROJECTS = [];
function proj(p) { p.p = {}; PROJECTS.push(p); }
// etapa = název, co udělat, kdy je hotovo (po každé etapě jde program spustit)
const G = (t, task, ok) => `<b>${t}.</b> ${task} <span class="gok">Hotovo, když ${ok}</span>`;

proj({ id: 'pr-oko', t: 'Oko bere', d: 2, c: ['cykly', 'podminky', 'preddef'],
  z: 'Karetní hra proti počítači. Hráč si postupně bere karty s hodnotou 2–11 a snaží se dostat co nejblíž k 21, ale nepřekročit. Pak hraje počítač (banker), který si bere, dokud nemá aspoň 17. Hraje se o žetony, dokud hráč nechce skončit nebo nemá žetony.',
  goals: [G('Jedno kolo za hráče', 'Hráč si v cyklu bere karty (Random 2–11), po každé vidí součet a odpovídá „Další kartu? (a/n)“. Nad 21 se tahání zastaví.', 'jde odehrát jedno kolo za hráče a při přetažení se vypíše „Přetáhl jsi“.'), G('Tah počítače', 'Když hráč nepřetáhl, hraje počítač: bere karty, dokud má méně než 17, a vypisuje je.', 'po hráči se vždy vypíšou karty počítače a jeho součet.'), G('Kdo vyhrál', 'Porovnej součty: přetažení = prohra, jinak vyhrává vyšší součet, stejný součet je remíza.', 'každé kolo končí jasnou větou „Vyhrál jsi / Prohrál jsi / Remíza“.'), G('Více kol a statistika', 'Celé kolo (etapy 1–3) zabal do cyklu „Hrát znovu? (a/n)“ a počítej výhry, prohry a remízy.', 'dá se hrát pořád dokola a po skončení se vypíše statistika.'), G('Hra o žetony', 'Hráč začíná se 100 žetony a před každým kolem vsadí (1 až počet žetonů, jinak se ptej znovu). Výhra sázku přičte, prohra odečte, s 0 žetony hra končí.', 'žetony se po každém kole mění a při nule se hra sama ukončí.')],
  bonus: ['Dvě esa (11 + 11) v prvních dvou kartách jsou „oko“ – okamžitá výhra s dvojnásobnou výplatou.', 'Ukládej nejvyšší počet žetonů za celou hru a vypiš ho na konci.', 'Hra se dvěma lidskými hráči a počítačem.'],
  out: 'Žetony: 100. Sázka: 20\nKarta: 7, součet 7\nKarta: 10, součet 17\nDalší kartu? (a/n): n\nPočítač: 9, 6, 4 = 19\nProhrál jsi 20 žetonů. Žetony: 80',
  k: String.raw`Random rnd = new Random();
int chips = 100;
int wins = 0, losses = 0, draws = 0;
string again = "a";

while (again == "a" && chips > 0)
{
    Console.WriteLine();
    Console.WriteLine($"Žetony: {chips}");
    int bet;
    do
    {
        Console.Write($"Sázka (1-{chips}): ");
        bet = Convert.ToInt32(Console.ReadLine());
    } while (bet < 1 || bet > chips);

    // tah hráče
    int player = 0;
    string more = "a";
    while (more == "a" && player <= 21)
    {
        int card = rnd.Next(2, 12);
        player += card;
        Console.WriteLine($"Karta: {card}, součet {player}");
        if (player < 21)
        {
            Console.Write("Další kartu? (a/n): ");
            more = Console.ReadLine().Trim().ToLower();
        }
        else
        {
            more = "n";
        }
    }

    // tah počítače
    int dealer = 0;
    if (player <= 21)
    {
        Console.Write("Počítač: ");
        while (dealer < 17)
        {
            int card = rnd.Next(2, 12);
            dealer += card;
            Console.Write(card + " ");
        }
        Console.WriteLine($"= {dealer}");
    }

    // vyhodnocení
    if (player > 21)
    {
        Console.WriteLine($"Přetáhl jsi ({player}). Prohrál jsi {bet} žetonů.");
        chips -= bet;
        losses++;
    }
    else if (dealer > 21 || player > dealer)
    {
        Console.WriteLine($"Vyhrál jsi {bet} žetonů!");
        chips += bet;
        wins++;
    }
    else if (player < dealer)
    {
        Console.WriteLine($"Prohrál jsi {bet} žetonů.");
        chips -= bet;
        losses++;
    }
    else
    {
        Console.WriteLine("Remíza, sázka se vrací.");
        draws++;
    }

    if (chips > 0)
    {
        Console.Write("Hrát další kolo? (a/n): ");
        again = Console.ReadLine().Trim().ToLower();
    }
}

Console.WriteLine();
Console.WriteLine($"Konec hry. Žetony: {chips}");
Console.WriteLine($"Výhry: {wins}, prohry: {losses}, remízy: {draws}");`,
});

proj({ id: 'pr-sibenice', t: 'Šibenice', d: 2, c: ['cykly', 'podminky', 'pole', 'retezce', 'preddef', 'metody'],
  z: 'Klasická hra na hádání slova. Počítač vybere náhodné slovo, hráč hádá po písmenech. Za každé špatné písmeno přibude kus šibenice, po 7 chybách hráč prohrál.',
  goals: [G('Tajné slovo', 'Ulož slova do pole, vyber náhodné a vytvoř <code>char[]</code> stejné délky plné podtržítek. Vypiš ho s mezerami.', 'po spuštění se vypíše třeba <code>_ _ _ _ _ _</code> a pokaždé jiná délka.'), G('Hádání písmen', 'V cyklu načítej písmeno a odkryj všechna jeho místa ve slově. Cyklus skončí, když už není žádné podtržítko.', 'slovo jde celé uhodnout a program napíše „Uhodl jsi!“.'), G('Chyby a prohra', 'Počítej špatná písmena, po 7 chybách hra končí a ukáže slovo. Pamatuj si zkoušená písmena a při opakování hráče upozorni (chyba se nepočítá).', 'jde i prohrát a dvakrát stejné písmeno nic nezkazí.'), G('Obrázek šibenice', 'Napiš metodu <code>NakresliSibenici(int chyby)</code>, která vykreslí obrázek podle počtu chyb, a volej ji po každém tahu.', 'šibenice s každou chybou viditelně roste.'), G('Hotová hra', 'Ošetři vstup (právě jedno písmeno, malá i velká stejně), přidej „Hrát znovu?“ a skóre výher a proher.', 'program nespadne na žádný vstup a jde hrát víc her za sebou.')],
  bonus: ['Slova načítej ze souboru <code>slova.txt</code>.', 'Výběr obtížnosti: lehká slova (do 6 písmen) nebo těžká.', 'Nápověda za cenu jedné chyby – odkryje náhodné písmeno.', 'Ignoruj diakritiku – „c“ odkryje i „č“.'],
  out: '  +---+\n  |   |\n  |   O\n  |\n  |\n=====\nSlovo: _ r _ _ r a m _ _ a n _\nZkoušená písmena: aerx   Chyby: 2/7\nHádej písmeno: ',
  k: String.raw`string[] words = { "programovani", "promenna", "podminka", "cyklus", "metoda", "pardubice", "hokejka", "klavesnice", "algoritmus", "kompilator" };
Random rnd = new Random();
const int MaxMistakes = 7;
int wins = 0, losses = 0;
bool playAgain = true;

while (playAgain)
{
    string secret = words[rnd.Next(words.Length)];
    char[] shown = new char[secret.Length];
    for (int i = 0; i < shown.Length; i++)
        shown[i] = '_';
    string tried = "";
    int mistakes = 0;

    while (mistakes < MaxMistakes && new string(shown) != secret)
    {
        Console.WriteLine();
        NakresliSibenici(mistakes);
        Console.WriteLine("Slovo: " + string.Join(" ", shown));
        Console.WriteLine($"Zkoušená písmena: {tried}   Chyby: {mistakes}/{MaxMistakes}");
        Console.Write("Hádej písmeno: ");
        string input = Console.ReadLine().Trim().ToLower();

        if (input.Length != 1 || !char.IsLetter(input[0]))
        {
            Console.WriteLine("Zadej jedno písmeno.");
            continue;
        }
        char letter = input[0];
        if (tried.Contains(letter))
        {
            Console.WriteLine("Tohle písmeno už jsi zkoušel.");
            continue;
        }
        tried += letter;

        bool hit = false;
        for (int i = 0; i < secret.Length; i++)
        {
            if (secret[i] == letter)
            {
                shown[i] = letter;
                hit = true;
            }
        }
        if (!hit)
        {
            mistakes++;
            Console.WriteLine("Vedle!");
        }
    }

    if (new string(shown) == secret)
    {
        Console.WriteLine($"Vyhrál jsi! Slovo bylo „{secret}“.");
        wins++;
    }
    else
    {
        NakresliSibenici(mistakes);
        Console.WriteLine($"Prohrál jsi, slovo bylo „{secret}“.");
        losses++;
    }
    Console.WriteLine($"Skóre: {wins} výher, {losses} proher");
    Console.Write("Hrát znovu? (a/n): ");
    playAgain = Console.ReadLine().Trim().ToLower() == "a";
}`,
  m: String.raw`static void NakresliSibenici(int chyby)
{
    Console.WriteLine("  +---+");
    Console.WriteLine("  |   " + (chyby >= 1 ? "|" : ""));
    Console.WriteLine("  |   " + (chyby >= 2 ? "O" : ""));
    Console.WriteLine("  |  " + (chyby >= 4 ? "/" : " ") + (chyby >= 3 ? "|" : "") + (chyby >= 5 ? "\\" : ""));
    Console.WriteLine("  |  " + (chyby >= 6 ? "/" : "") + (chyby >= 7 ? " \\" : ""));
    Console.WriteLine("=====");
}`,
});

proj({ id: 'pr-piskvorky', t: 'Piškvorky v konzoli', d: 3, c: ['pole', 'cykly', 'podminky', 'metody'],
  z: 'Piškvorky pro dva hráče na ploše, jejíž velikost si zvolí hráči (3×3 až 10×10). Na ploše 3×3 se vyhrává třemi v řadě, na větší čtyřmi nebo pěti. Hráči zadávají řádek a sloupec.',
  goals: [G('Herní plocha', 'Načti velikost plochy (3–10), vytvoř <code>char[,]</code> plné teček a metodu <code>VykresliPlochu</code> s čísly řádků a sloupců.', 'po spuštění se vykreslí prázdná plocha zvolené velikosti.'), G('Tahy hráčů', 'Střídej X a O, načítej řádek a sloupec a zapiš tah. Obsazené pole nebo souřadnice mimo plochu odmítni a zeptej se znovu.', 'dva hráči můžou střídavě zaplnit celou plochu bez pádu programu.'), G('Konec při plné ploše', 'Počítej tahy – když je plocha plná, hra skončí remízou.', 'hra se po zaplnění sama ukončí a vypíše „Remíza“.'), G('Výhra', 'Napiš metodu <code>JeVitez</code>, která od posledního tahu spočítá stejné symboly ve 4 směrech (vodorovně, svisle, 2 diagonály). Na 3×3 stačí 3 v řadě.', 'tři v řadě na 3×3 ukončí hru a vypíše vítěze.'), G('Větší plochy', 'Podle velikosti plochy urči počet v řadě (3×3 → 3, do 6×6 → 4, větší → 5) a ukaž ho na začátku hry.', 'na 10×10 se vyhrává pěti v řadě a na 3×3 třemi.')],
  bonus: ['Hra proti počítači – nejdřív náhodné tahy, pak chytřejší (vyhraj, když můžeš; zablokuj soupeře).', 'Skóre více her za sebou.', 'Barevný výpis: X červeně, O modře (<code>Console.ForegroundColor</code>).'],
  out: '     1  2  3  4  5\n  1  .  .  .  .  .\n  2  .  X  O  .  .\n  3  .  .  X  .  .\n  4  .  .  .  .  .\n  5  .  .  .  .  .\nHráč O, zadej řádek a sloupec (např. 2 3): ',
  k: String.raw`Console.Write("Velikost hrací plochy (3-10): ");
int size = Convert.ToInt32(Console.ReadLine());
if (size < 3 || size > 10)
    size = 3;
int need = size == 3 ? 3 : size < 6 ? 4 : 5;
Console.WriteLine($"Vyhrává {need} v řadě.");

char[,] board = new char[size, size];
for (int r = 0; r < size; r++)
    for (int c = 0; c < size; c++)
        board[r, c] = '.';

char player = 'X';
int moves = 0;
bool finished = false;
while (!finished)
{
    VykresliPlochu(board);
    Console.Write($"Hráč {player}, zadej řádek a sloupec (např. 2 3): ");
    string[] parts = Console.ReadLine().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    if (parts.Length != 2 || !int.TryParse(parts[0], out int row) || !int.TryParse(parts[1], out int col))
    {
        Console.WriteLine("Neplatný vstup.");
        continue;
    }
    row--;
    col--;
    if (row < 0 || row >= size || col < 0 || col >= size || board[row, col] != '.')
    {
        Console.WriteLine("Tam táhnout nejde.");
        continue;
    }

    board[row, col] = player;
    moves++;
    if (JeVitez(board, row, col, need))
    {
        VykresliPlochu(board);
        Console.WriteLine($"Vyhrál hráč {player}!");
        finished = true;
    }
    else if (moves == size * size)
    {
        VykresliPlochu(board);
        Console.WriteLine("Remíza.");
        finished = true;
    }
    else
    {
        player = player == 'X' ? 'O' : 'X';
    }
}`,
  m: String.raw`static void VykresliPlochu(char[,] board)
{
    int size = board.GetLength(0);
    Console.Write("   ");
    for (int c = 1; c <= size; c++)
        Console.Write($"{c,3}");
    Console.WriteLine();
    for (int r = 0; r < size; r++)
    {
        Console.Write($"{r + 1,3}");
        for (int c = 0; c < size; c++)
            Console.Write($"{board[r, c],3}");
        Console.WriteLine();
    }
}

static bool JeVitez(char[,] board, int row, int col, int need)
{
    int[,] dirs = { { 0, 1 }, { 1, 0 }, { 1, 1 }, { 1, -1 } };
    for (int d = 0; d < 4; d++)
    {
        int count = 1
            + Spocitej(board, row, col, dirs[d, 0], dirs[d, 1])
            + Spocitej(board, row, col, -dirs[d, 0], -dirs[d, 1]);
        if (count >= need)
            return true;
    }
    return false;
}

static int Spocitej(char[,] board, int row, int col, int dr, int dc)
{
    int size = board.GetLength(0);
    char symbol = board[row, col];
    int count = 0;
    int r = row + dr, c = col + dc;
    while (r >= 0 && r < size && c >= 0 && c < size && board[r, c] == symbol)
    {
        count++;
        r += dr;
        c += dc;
    }
    return count;
}`,
});

proj({ id: 'pr-kviz', t: 'Kvíz z programování', d: 2, c: ['struct', 'pole', 'cykly', 'podminky', 'preddef', 'metody'],
  z: 'Kvízová hra s otázkami na výběr ze tří odpovědí. Otázky jsou v poli struktur a pokaždé se zamíchají. Na konci hráč uvidí skóre, známku, čas a přehled otázek, které pokazil.',
  goals: [G('Otázky v datech', 'Vytvoř <code>struct Otazka</code> (Text, pole Moznosti, index SpravneOdpovedi) a pole aspoň 8 otázek. Vypiš je všechny i s možnostmi a, b, c.', 'po spuštění se vypíšou všechny otázky.'), G('Odpovídání', 'U každé otázky načti odpověď, vyhodnoť ji a vypiš „Správně“ nebo správnou odpověď. Počítej body.', 'kvíz jde celý projít a na konci se ukáže počet bodů.'), G('Odolný vstup', 'Napiš metodu <code>NactiOdpoved</code>, která přijme jen a, b nebo c (i velkými písmeny), jinak se ptá znovu.', 'překlep ani prázdný řádek kvíz nerozbije.'), G('Pokaždé jinak', 'Před hrou zamíchej pořadí otázek (Fisher–Yates: prohazuj prvek i s náhodným prvkem 0…i).', 'každé spuštění má jiné pořadí otázek.'), G('Vyhodnocení', 'Na konci vypiš body, procenta, známku, čas hry (<code>DateTime.Now</code>) a seznam pokažených otázek se správnou odpovědí.', 'výsledek vypadá jako opravdové hodnocení testu.')],
  bonus: ['Zamíchej i pořadí možností u každé otázky (pozor na index správné odpovědi).', 'Otázky načítej ze souboru ve formátu otázka;a;b;c;správná.', 'Časový limit 15 s na otázku – pozdní odpověď se nepočítá.'],
  out: 'Otázka 3/8: Který cyklus proběhne vždy aspoň jednou?\n  a) for\n  b) while\n  c) do-while\nOdpověď: c\nSprávně!',
  ty: String.raw`struct Otazka
{
    public string Text;
    public string[] Moznosti;
    public int Spravna;

    public Otazka(string text, string a, string b, string c, int spravna)
    {
        Text = text;
        Moznosti = new string[] { a, b, c };
        Spravna = spravna;
    }
}`,
  k: String.raw`Otazka[] questions =
{
    new Otazka("Kolik bitů má byte?", "4", "8", "16", 1),
    new Otazka("Který cyklus proběhne vždy aspoň jednou?", "for", "while", "do-while", 2),
    new Otazka("Jaký index má první prvek pole?", "0", "1", "-1", 0),
    new Otazka("Který typ je pro desetinná čísla?", "int", "double", "char", 1),
    new Otazka("Co vrátí 7 / 2 pro dvě proměnné typu int?", "3", "3,5", "4", 0),
    new Otazka("Co dělá operátor %?", "procenta", "zbytek po dělení", "dělení", 1),
    new Otazka("Jak zjistíš délku řetězce s?", "s.Length", "s.Count", "s.Size()", 0),
    new Otazka("Které klíčové slovo ukončí cyklus?", "continue", "return", "break", 2)
};

Random rnd = new Random();
for (int i = questions.Length - 1; i > 0; i--)
{
    int j = rnd.Next(i + 1);
    Otazka temp = questions[i];
    questions[i] = questions[j];
    questions[j] = temp;
}

int points = 0;
string mistakes = "";
DateTime start = DateTime.Now;
for (int q = 0; q < questions.Length; q++)
{
    Otazka o = questions[q];
    Console.WriteLine();
    Console.WriteLine($"Otázka {q + 1}/{questions.Length}: {o.Text}");
    for (int i = 0; i < 3; i++)
        Console.WriteLine($"  {(char)('a' + i)}) {o.Moznosti[i]}");

    int answer = NactiOdpoved();
    if (answer == o.Spravna)
    {
        Console.WriteLine("Správně!");
        points++;
    }
    else
    {
        Console.WriteLine($"Špatně, správně je {o.Moznosti[o.Spravna]}.");
        mistakes += $"- {o.Text} → {o.Moznosti[o.Spravna]}" + Environment.NewLine;
    }
}

TimeSpan time = DateTime.Now - start;
double percent = points * 100.0 / questions.Length;
int grade = percent >= 90 ? 1 : percent >= 75 ? 2 : percent >= 50 ? 3 : percent >= 30 ? 4 : 5;
Console.WriteLine();
Console.WriteLine($"Výsledek: {points}/{questions.Length} ({percent:F0} %), známka {grade}");
Console.WriteLine($"Čas: {time.TotalSeconds:F0} s");
if (mistakes != "")
{
    Console.WriteLine("Zopakuj si:");
    Console.Write(mistakes);
}`,
  m: String.raw`static int NactiOdpoved()
{
    while (true)
    {
        Console.Write("Odpověď: ");
        string input = Console.ReadLine().Trim().ToLower();
        if (input == "a" || input == "b" || input == "c")
            return input[0] - 'a';
        Console.WriteLine("Napiš a, b nebo c.");
    }
}`,
});

proj({ id: 'pr-miny', t: 'Hledání min', d: 3, c: ['pole', 'cykly', 'podminky', 'metody', 'rekurze', 'preddef'],
  z: 'Konzolová verze Minesweeperu. Na ploše 9×9 je náhodně rozmístěno 10 min. Hráč odkrývá políčka a vidí, kolik min je kolem. Prázdné políčko (0 min okolo) odkryje celé okolí rekurzí.',
  goals: [G('Plocha s minami', 'Vytvoř <code>bool[,] mines</code> 9×9, náhodně rozmísti 10 min (nikdy dvě na stejné místo) a pro kontrolu vykresli plochu s miny jako *.', 'po spuštění je vidět plocha a pokaždé přesně 10 min jinde.'), G('Čísla okolo', 'Napiš metodu <code>PocetMinOkolo(r, s)</code>, která projde 8 sousedů a pohlídá okraje. Vykresli plochu s čísly místo prázdných políček.', 'kontrolní výpis ukazuje u každého políčka správný počet min okolo.'), G('Odkrývání', 'Skryj plochu (# = neodkryté) a v cyklu načítej „řádek sloupec“. Odkryté políčko ukáže číslo, mina ukončí hru prohrou.', 'jde hrát – odkrývat políčka a prohrát na mině.'), G('Vlajky a výhra', 'Příkazy „o r s“ (odkrýt) a „f r s“ (vlajka F, na označené políčko nejde kliknout). Výhra = odkrytá všechna políčka bez min.', 'hra jde vyhrát a vlajky chrání před překliknutím.'), G('Odkrývání nul', 'Napiš rekurzivní metodu <code>Odkryj(r, s)</code>: když má políčko 0 min okolo, odkryje i všechny sousedy.', 'klik na prázdné místo odkryje celou oblast jako v originále.')],
  bonus: ['První tah nikdy nemůže být mina (miny rozmísti až po prvním tahu).', 'Volba obtížnosti (velikost a počet min) a měření času.', 'Barevná čísla podle počtu min.'],
  out: '    1 2 3 4 5 6 7 8 9\n 1  # # 1\n 2  # # 1\n 3  # 2 1     1 1 1\n 4  # 1       1 # #\nPříkaz (o/f řádek sloupec): o 4 8',
  k: String.raw`const int Size = 9, MineCount = 10;
bool[,] mines = new bool[Size, Size];
bool[,] open = new bool[Size, Size];
bool[,] flags = new bool[Size, Size];

Random rnd = new Random();
int placed = 0;
while (placed < MineCount)
{
    int r = rnd.Next(Size), s = rnd.Next(Size);
    if (!mines[r, s])
    {
        mines[r, s] = true;
        placed++;
    }
}

bool lost = false;
while (!lost && PocetOdkrytych(open) < Size * Size - MineCount)
{
    Vykresli(mines, open, flags, false);
    Console.Write("Příkaz (o/f řádek sloupec): ");
    string[] parts = Console.ReadLine().Trim().ToLower().Split(' ', StringSplitOptions.RemoveEmptyEntries);
    if (parts.Length != 3 || !int.TryParse(parts[1], out int row) || !int.TryParse(parts[2], out int col)
        || row < 1 || row > Size || col < 1 || col > Size)
    {
        Console.WriteLine("Např. „o 3 5“ nebo „f 3 5“.");
        continue;
    }
    row--;
    col--;
    if (parts[0] == "f")
    {
        if (!open[row, col])
            flags[row, col] = !flags[row, col];
    }
    else if (parts[0] == "o" && !flags[row, col])
    {
        if (mines[row, col])
            lost = true;
        else
            Odkryj(mines, open, row, col);
    }
}

Vykresli(mines, open, flags, true);
Console.WriteLine(lost ? "BUM! Šlápl jsi na minu." : "Vyhrál jsi, všechny miny jsou nalezené!");`,
  m: String.raw`static int PocetMinOkolo(bool[,] mines, int r, int s)
{
    int size = mines.GetLength(0), count = 0;
    for (int dr = -1; dr <= 1; dr++)
    {
        for (int ds = -1; ds <= 1; ds++)
        {
            int nr = r + dr, ns = s + ds;
            if ((dr != 0 || ds != 0) && nr >= 0 && nr < size && ns >= 0 && ns < size && mines[nr, ns])
                count++;
        }
    }
    return count;
}

static void Odkryj(bool[,] mines, bool[,] open, int r, int s)
{
    int size = mines.GetLength(0);
    if (r < 0 || r >= size || s < 0 || s >= size || open[r, s] || mines[r, s])
        return;
    open[r, s] = true;
    if (PocetMinOkolo(mines, r, s) == 0)
    {
        for (int dr = -1; dr <= 1; dr++)
            for (int ds = -1; ds <= 1; ds++)
                if (dr != 0 || ds != 0)
                    Odkryj(mines, open, r + dr, s + ds);
    }
}

static int PocetOdkrytych(bool[,] open)
{
    int count = 0;
    foreach (bool o in open)
    {
        if (o)
            count++;
    }
    return count;
}

static void Vykresli(bool[,] mines, bool[,] open, bool[,] flags, bool showMines)
{
    int size = mines.GetLength(0);
    Console.WriteLine();
    Console.Write("   ");
    for (int s = 1; s <= size; s++)
        Console.Write($"{s,2}");
    Console.WriteLine();
    for (int r = 0; r < size; r++)
    {
        Console.Write($"{r + 1,2} ");
        for (int s = 0; s < size; s++)
        {
            string cell;
            if (showMines && mines[r, s]) cell = "*";
            else if (flags[r, s]) cell = "F";
            else if (!open[r, s]) cell = "#";
            else
            {
                int n = PocetMinOkolo(mines, r, s);
                cell = n == 0 ? " " : n.ToString();
            }
            Console.Write($"{cell,2}");
        }
        Console.WriteLine();
    }
}`,
});

proj({ id: 'pr-znamky', t: 'Evidence známek třídy', d: 3, c: ['tridy', 'kolekce', 'soubory', 'vyjimky', 'cykly', 'podminky'],
  z: 'Program pro učitele: eviduje žáky a jejich známky, počítá průměry a umí data uložit do souboru a příště je zase načíst. Ovládá se textovým menu.',
  goals: [G('Třída Žák', 'Vytvoř třídu <code>Zak</code> (Jmeno, privátní <code>List&lt;int&gt;</code> známek, metoda <code>PridejZnamku</code> s kontrolou 1–5, vlastnost <code>Prumer</code>). V kódu vytvoř 2 žáky a vypiš je.', 'výpis ukazuje žáky se správnými průměry a známka 7 se nepřidá.'), G('Menu', 'Udělej menu v cyklu: přidat žáka, přidat známku žákovi (výběr podle čísla), výpis žáků s průměrem, konec.', 'třídu jde celou zadat z klávesnice.'), G('Přehledy', 'Přidej položky: nejlepší žák, průměr celé třídy a seznam žáků s průměrem nad 4,5.', 'menu umí odpovědět, kdo je nejlepší a kdo propadá.'), G('Uložení', 'Při konci ulož žáky do <code>trida.csv</code> (<code>Jmeno;1;2;1</code>) a při spuštění je načti, pokud soubor existuje.', 'po zavření a novém spuštění jsou data pořád tam.'), G('Neprůstřelnost', 'Všechny vstupy (čísla v menu, známky) a práci se souborem ošetři – TryParse a try-catch.', 'program nespadne na písmena v menu ani na poškozený soubor.')],
  bonus: ['Váhy známek (každá známka má váhu 1–10) a vážený průměr.', 'Seřazení výpisu podle průměru nebo podle jména.', 'Export vysvědčení do textového souboru s výslednými známkami.'],
  out: '--- EVIDENCE ZNÁMEK ---\n1 - přidat žáka\n2 - přidat známku\n3 - výpis\n4 - statistiky\n0 - uložit a konec\nVolba: 3\n1. Jakub      1, 2, 1        1,33\n2. Tereza     2, 3           2,50',
  ty: String.raw`class Zak
{
    private List<int> znamky = new List<int>();

    public string Jmeno { get; }
    public List<int> Znamky { get { return znamky; } }

    public Zak(string jmeno)
    {
        Jmeno = jmeno;
    }

    public bool PridejZnamku(int znamka)
    {
        if (znamka < 1 || znamka > 5)
            return false;
        znamky.Add(znamka);
        return true;
    }

    public double Prumer
    {
        get
        {
            if (znamky.Count == 0)
                return 0;
            int total = 0;
            foreach (int z in znamky)
                total += z;
            return (double)total / znamky.Count;
        }
    }
}`,
  k: String.raw`const string FilePath = "trida.csv";
List<Zak> zaci = new List<Zak>();

// načtení ze souboru
try
{
    if (File.Exists(FilePath))
    {
        foreach (string line in File.ReadAllLines(FilePath))
        {
            string[] parts = line.Split(';');
            Zak z = new Zak(parts[0]);
            for (int i = 1; i < parts.Length; i++)
                z.PridejZnamku(Convert.ToInt32(parts[i]));
            zaci.Add(z);
        }
        Console.WriteLine($"Načteno žáků: {zaci.Count}");
    }
}
catch (Exception ex)
{
    Console.WriteLine("Soubor se nepodařilo načíst: " + ex.Message);
}

int choice = -1;
while (choice != 0)
{
    Console.WriteLine();
    Console.WriteLine("--- EVIDENCE ZNÁMEK ---");
    Console.WriteLine("1 - přidat žáka");
    Console.WriteLine("2 - přidat známku");
    Console.WriteLine("3 - výpis");
    Console.WriteLine("4 - statistiky");
    Console.WriteLine("0 - uložit a konec");
    Console.Write("Volba: ");
    if (!int.TryParse(Console.ReadLine(), out choice))
    {
        choice = -1;
        continue;
    }

    switch (choice)
    {
        case 1:
            Console.Write("Jméno: ");
            string name = Console.ReadLine().Trim();
            if (name != "")
                zaci.Add(new Zak(name));
            break;

        case 2:
            Vypis(zaci);
            Console.Write("Číslo žáka: ");
            if (int.TryParse(Console.ReadLine(), out int index) && index >= 1 && index <= zaci.Count)
            {
                Console.Write("Známka: ");
                if (!int.TryParse(Console.ReadLine(), out int grade) || !zaci[index - 1].PridejZnamku(grade))
                    Console.WriteLine("Známka musí být 1 až 5.");
            }
            else
            {
                Console.WriteLine("Takový žák není.");
            }
            break;

        case 3:
            Vypis(zaci);
            break;

        case 4:
            if (zaci.Count == 0)
            {
                Console.WriteLine("Zatím žádní žáci.");
                break;
            }
            Zak best = zaci[0];
            double sum = 0;
            int counted = 0;
            foreach (Zak z in zaci)
            {
                if (z.Znamky.Count == 0)
                    continue;
                if (best.Znamky.Count == 0 || z.Prumer < best.Prumer)
                    best = z;
                sum += z.Prumer;
                counted++;
            }
            if (counted > 0)
            {
                Console.WriteLine($"Nejlepší: {best.Jmeno} ({best.Prumer:F2})");
                Console.WriteLine($"Průměr třídy: {sum / counted:F2}");
            }
            foreach (Zak z in zaci)
            {
                if (z.Prumer > 4.5)
                    Console.WriteLine($"Propadá: {z.Jmeno}");
            }
            break;
    }
}

// uložení
try
{
    List<string> lines = new List<string>();
    foreach (Zak z in zaci)
        lines.Add(z.Jmeno + (z.Znamky.Count > 0 ? ";" + string.Join(";", z.Znamky) : ""));
    File.WriteAllLines(FilePath, lines);
    Console.WriteLine("Uloženo.");
}
catch (Exception ex)
{
    Console.WriteLine("Uložení selhalo: " + ex.Message);
}`,
  m: String.raw`static void Vypis(List<Zak> zaci)
{
    for (int i = 0; i < zaci.Count; i++)
    {
        Zak z = zaci[i];
        string znamky = string.Join(", ", z.Znamky);
        Console.WriteLine($"{i + 1}. {z.Jmeno,-10} {znamky,-15} {z.Prumer:F2}");
    }
}`,
});

proj({ id: 'pr-dynamo', t: 'Statistiky Dynama Pardubice', d: 3, c: ['tridy', 'kolekce', 'linq', 'soubory', 'cykly', 'podminky'],
  z: 'Program, do kterého zapisuješ zápasy HC Dynamo Pardubice: skóre, střelce a nahrávače. Z toho počítá bilanci týmu a kanadské bodování hráčů. Výsledky zápasů ukládá do souboru.',
  goals: [G('Soupiska', 'Vytvoř třídu <code>Hrac</code> (Cislo, Jmeno, Goly, Asistence, vlastnost Body = Goly + Asistence), naplň <code>List&lt;Hrac&gt;</code> soupiskou Dynama a vypiš ji.', 'po spuštění se vypíše soupiska s nulovými body.'), G('Menu a zápas', 'Menu v cyklu: zapsat zápas, bilance, konec. Zápis: soupeř, góly Dynama a soupeře, prodloužení ano/ne. Počítej výhry/prohry (i v prodloužení) a body 3/2/1/0.', 'po pár zápasech ukáže bilance správný počet bodů.'), G('Střelci', 'U každého gólu Dynama načti číslo dresu střelce a až dvou nahrávačů (0 = nikdo). Hráče hledej podle čísla a připiš mu gól nebo asistenci.', 'po zápase mají střelci a nahrávači body navíc.'), G('Kanadské bodování', 'Přidej do menu tabulku hráčů seřazenou podle bodů a pak gólů (<code>OrderByDescending</code> + <code>ThenByDescending</code>) a nejlepšího střelce.', 'tabulka vypadá jako bodování na webu klubu.'), G('Historie zápasů', 'Každý zápas připiš na konec <code>zapasy.txt</code> a přidej položku menu, která soubor vypíše.', 'výsledky zůstanou uložené i po vypnutí programu.')],
  bonus: ['Ukládej i statistiky hráčů a při startu je načti.', 'Plus/minus a trestné minuty hráčů.', 'Statistika proti jednotlivým soupeřům (Dictionary soupeř → bilance).'],
  out: 'Kanadské bodování:\n 1. #19 Červenka     5+7 = 12\n 2. #23 Sedlák       6+3 = 9\n 3. #61 Kaut         4+4 = 8\nBilance: 4-1-0-2, body 15, skóre 21:14',
  ty: String.raw`class Hrac
{
    public int Cislo { get; }
    public string Jmeno { get; }
    public int Goly { get; set; }
    public int Asistence { get; set; }
    public int Body { get { return Goly + Asistence; } }

    public Hrac(int cislo, string jmeno)
    {
        Cislo = cislo;
        Jmeno = jmeno;
    }
}`,
  k: String.raw`List<Hrac> soupiska = new List<Hrac>
{
    new Hrac(19, "Červenka"), new Hrac(23, "Sedlák"), new Hrac(61, "Kaut"),
    new Hrac(94, "Lauko"), new Hrac(92, "Nosek"), new Hrac(93, "Stránský"),
    new Hrac(71, "Sobotka"), new Hrac(29, "Kelemen"), new Hrac(18, "Fejes"),
    new Hrac(33, "Košťálek"), new Hrac(41, "Čerešňák"), new Hrac(15, "Ludvig")
};
int vyhry = 0, vyhryP = 0, prohryP = 0, prohry = 0, vstrelene = 0, obdrzene = 0;

int choice = -1;
while (choice != 0)
{
    Console.WriteLine();
    Console.WriteLine("1 - zapsat zápas, 2 - kanadské bodování, 3 - bilance, 4 - historie zápasů, 0 - konec");
    Console.Write("Volba: ");
    int.TryParse(Console.ReadLine(), out choice);

    if (choice == 1)
    {
        Console.Write("Soupeř: ");
        string souper = Console.ReadLine();
        int my = NactiCislo("Góly Dynama");
        int oni = NactiCislo("Góly soupeře");
        bool prodl = false;
        if (my != oni)
        {
            Console.Write("Prodloužení / nájezdy? (a/n): ");
            prodl = Console.ReadLine().Trim().ToLower() == "a";
        }
        else
        {
            Console.WriteLine("Hokej nekončí remízou – zadej konečný stav i s prodloužením.");
            continue;
        }

        for (int g = 1; g <= my; g++)
        {
            Console.WriteLine($"Gól č. {g}:");
            PripisBod(soupiska, NactiCislo("  Střelec (číslo dresu)"), true);
            PripisBod(soupiska, NactiCislo("  1. asistence (0 = žádná)"), false);
            PripisBod(soupiska, NactiCislo("  2. asistence (0 = žádná)"), false);
        }

        vstrelene += my;
        obdrzene += oni;
        if (my > oni && !prodl) vyhry++;
        else if (my > oni) vyhryP++;
        else if (prodl) prohryP++;
        else prohry++;

        string zaznam = $"{DateTime.Now:d.M.yyyy} Dynamo – {souper} {my}:{oni}" + (prodl ? " pp" : "");
        File.AppendAllText("zapasy.txt", zaznam + Environment.NewLine);
        Console.WriteLine("Uloženo: " + zaznam);
    }
    else if (choice == 2)
    {
        var poradi = soupiska.OrderByDescending(h => h.Body).ThenByDescending(h => h.Goly).ToList();
        Console.WriteLine("Kanadské bodování:");
        for (int i = 0; i < poradi.Count; i++)
        {
            Hrac h = poradi[i];
            Console.WriteLine($"{i + 1,2}. #{h.Cislo,-2} {h.Jmeno,-12} {h.Goly}+{h.Asistence} = {h.Body}");
        }
        Hrac strelec = soupiska.OrderByDescending(h => h.Goly).First();
        Console.WriteLine($"Nejlepší střelec: {strelec.Jmeno} ({strelec.Goly})");
    }
    else if (choice == 3)
    {
        int body = 3 * vyhry + 2 * vyhryP + prohryP;
        Console.WriteLine($"Bilance: {vyhry}-{vyhryP}-{prohryP}-{prohry}, body {body}, skóre {vstrelene}:{obdrzene}");
    }
    else if (choice == 4)
    {
        if (File.Exists("zapasy.txt"))
            Console.Write(File.ReadAllText("zapasy.txt"));
        else
            Console.WriteLine("Zatím žádné zápasy.");
    }
}`,
  m: String.raw`static int NactiCislo(string vyzva)
{
    while (true)
    {
        Console.Write(vyzva + ": ");
        if (int.TryParse(Console.ReadLine(), out int n) && n >= 0)
            return n;
        Console.WriteLine("Zadej nezáporné celé číslo.");
    }
}

static void PripisBod(List<Hrac> soupiska, int cislo, bool gol)
{
    if (cislo == 0)
        return;
    Hrac h = soupiska.Find(x => x.Cislo == cislo);
    if (h == null)
    {
        Console.WriteLine($"  Hráč s číslem {cislo} na soupisce není.");
        return;
    }
    if (gol)
        h.Goly++;
    else
        h.Asistence++;
}`,
});

proj({ id: 'pr-adventura', t: 'Textová adventura', d: 3, c: ['tridy', 'kolekce', 'retezce', 'cykly', 'podminky'],
  z: 'Malá textová hra: hráč chodí po místnostech příkazy jako „jdi sever“, sbírá předměty a musí najít klíč, aby se dostal ven ze školy. Místnosti jsou objekty propojené přes Dictionary.',
  goals: [G('Jedna místnost', 'Vytvoř třídu <code>Mistnost</code> (Nazev, Popis, <code>Dictionary&lt;string, string&gt; Vychody</code>, <code>List&lt;string&gt; Predmety</code>) a vypiš jednu místnost.', 'po spuštění se vypíše popis místnosti, předměty a východy.'), G('Mapa školy', 'Vytvoř aspoň 5 propojených místností v <code>Dictionary&lt;string, Mistnost&gt;</code> a nakresli si na papír mapu, ať východy sedí oběma směry.', 'výpis všech místností ukazuje, kam se odkud dá jít.'), G('Chození', 'Herní smyčka s příkazy <code>jdi &lt;směr&gt;</code>, <code>rozhlédni</code>, <code>konec</code> (rozdělení přes Split). Neexistující směr ohlas.', 'dá se projít celá škola.'), G('Inventář', 'Přidej <code>List&lt;string&gt;</code> inventáře a příkazy <code>vezmi</code>, <code>polož</code>, <code>inventář</code> – předmět se přesouvá mezi místností a hráčem.', 'věc sebraná v jedné místnosti jde položit v jiné.'), G('Cíl hry', 'Dveře do místnosti „venku“ pusť jen s „klíčem“ v inventáři. Tam hra končí výhrou a počtem tahů.', 'hra má začátek, hádanku i konec.')],
  bonus: ['Příkaz „pomoc“ se seznamem příkazů.', 'Postava, se kterou jde mluvit (dá hráči předmět za jiný předmět).', 'Uložení a načtení hry ze souboru.'],
  out: '== Chodba ==\nDlouhá školní chodba, pachne tu svačina.\nVýchody: sever, východ, západ\nPředměty: rozvrh\n> vezmi rozvrh\nVzal jsi: rozvrh\n> jdi sever',
  ty: String.raw`class Mistnost
{
    public string Nazev { get; }
    public string Popis { get; }
    public Dictionary<string, string> Vychody { get; } = new Dictionary<string, string>();
    public List<string> Predmety { get; } = new List<string>();

    public Mistnost(string nazev, string popis)
    {
        Nazev = nazev;
        Popis = popis;
    }

    public void Vypis()
    {
        Console.WriteLine($"== {Nazev} ==");
        Console.WriteLine(Popis);
        Console.WriteLine("Východy: " + string.Join(", ", Vychody.Keys));
        if (Predmety.Count > 0)
            Console.WriteLine("Předměty: " + string.Join(", ", Predmety));
    }
}`,
  k: String.raw`Dictionary<string, Mistnost> mapa = new Dictionary<string, Mistnost>();
mapa["chodba"] = new Mistnost("Chodba", "Dlouhá školní chodba, pachne tu svačina.");
mapa["učebna"] = new Mistnost("Učebna IT", "Počítače hučí, na tabuli je nedopsaný for cyklus.");
mapa["kabinet"] = new Mistnost("Kabinet", "Učitelův stůl, hromada nepřeložených projektů.");
mapa["jídelna"] = new Mistnost("Jídelna", "Dnes je k obědu svíčková. Na stole leží zapomenutá věc.");
mapa["vrátnice"] = new Mistnost("Vrátnice", "Za sklem nikdo není. Hlavní dveře jsou zamčené.");
mapa["venku"] = new Mistnost("Venku", "Svoboda! Jsi venku ze školy.");

mapa["chodba"].Vychody["sever"] = "učebna";
mapa["chodba"].Vychody["východ"] = "jídelna";
mapa["chodba"].Vychody["západ"] = "vrátnice";
mapa["učebna"].Vychody["jih"] = "chodba";
mapa["učebna"].Vychody["východ"] = "kabinet";
mapa["kabinet"].Vychody["západ"] = "učebna";
mapa["jídelna"].Vychody["západ"] = "chodba";
mapa["vrátnice"].Vychody["východ"] = "chodba";
mapa["vrátnice"].Vychody["ven"] = "venku";

mapa["chodba"].Predmety.Add("rozvrh");
mapa["kabinet"].Predmety.Add("klíč");
mapa["jídelna"].Predmety.Add("flashka");

List<string> inventar = new List<string>();
string aktualni = "chodba";
int tahy = 0;
mapa[aktualni].Vypis();

while (aktualni != "venku")
{
    Console.Write("> ");
    string[] slova = Console.ReadLine().Trim().ToLower().Split(' ', 2);
    string prikaz = slova[0];
    string arg = slova.Length > 1 ? slova[1] : "";
    tahy++;

    switch (prikaz)
    {
        case "jdi":
            if (!mapa[aktualni].Vychody.TryGetValue(arg, out string cil))
            {
                Console.WriteLine("Tudy cesta nevede.");
            }
            else if (cil == "venku" && !inventar.Contains("klíč"))
            {
                Console.WriteLine("Dveře jsou zamčené. Potřebuješ klíč.");
            }
            else
            {
                aktualni = cil;
                mapa[aktualni].Vypis();
            }
            break;
        case "rozhlédni":
            mapa[aktualni].Vypis();
            break;
        case "vezmi":
            if (mapa[aktualni].Predmety.Remove(arg))
            {
                inventar.Add(arg);
                Console.WriteLine("Vzal jsi: " + arg);
            }
            else
            {
                Console.WriteLine("Nic takového tu není.");
            }
            break;
        case "polož":
            if (inventar.Remove(arg))
            {
                mapa[aktualni].Predmety.Add(arg);
                Console.WriteLine("Položil jsi: " + arg);
            }
            else
            {
                Console.WriteLine("To u sebe nemáš.");
            }
            break;
        case "inventář":
            Console.WriteLine(inventar.Count == 0 ? "Nic u sebe nemáš." : "Máš: " + string.Join(", ", inventar));
            break;
        case "konec":
            Console.WriteLine("Hra ukončena.");
            return;
        default:
            Console.WriteLine("Neznámý příkaz. Zkus: jdi, rozhlédni, vezmi, polož, inventář, konec.");
            break;
    }
}
Console.WriteLine($"Vyhrál jsi za {tahy} tahů!");`,
});

proj({ id: 'pr-zlomky', t: 'Kalkulačka zlomků', d: 3, c: ['tridy', 'metody', 'retezce', 'vyjimky', 'cykly'],
  z: 'Kalkulačka, která počítá se zlomky přesně, bez desetinných čísel. Uživatel napíše příklad jako <code>1/2 + 3/4</code> a program vypíše výsledek v základním tvaru (<code>5/4</code>) i jako smíšené číslo (<code>1 1/4</code>).',
  goals: [G('Zlomek', 'Vytvoř třídu <code>Zlomek</code> (Citatel, Jmenovatel). Konstruktor pro jmenovatele 0 vyhodí výjimku a zlomek hned zkrátí pomocí NSD (Eukleidův algoritmus).', '<code>new Zlomek(6, 8)</code> se vypíše jako 3/4.'), G('Hezký výpis', 'Napiš <code>ToString()</code> (celé číslo bez /1, znaménko vždy u čitatele) a metodu pro smíšené číslo.', '5/4 se vypíše i jako 1 1/4, 4/2 jako 2 a 1/−2 jako −1/2.'), G('Počítání', 'Napiš <code>Secti</code>, <code>Odecti</code>, <code>Vynasob</code>, <code>Vydel</code>, které vrací nový zlomek. Vyzkoušej je na pár příkladech v kódu.', '1/2 + 3/4 vyjde 5/4.'), G('Čtení z textu', 'Napiš statickou metodu <code>Parse(string)</code> pro „3/4“, „-2/5“ i „5“.', 'zlomek jde vytvořit z textu, který napíše uživatel.'), G('Kalkulačka', 'Smyčka: načti „a op b“, rozděl, spočítej, vypiš. Chyby (formát, dělení nulou) zachyť a pokračuj. Prázdný řádek = konec.', 'kalkulačka přežije cokoli, co do ní napíšeš.')],
  bonus: ['Přetížení operátorů <code>+ - * /</code> pro třídu Zlomek.', 'Porovnání zlomků (IComparable) a seřazení seznamu zlomků.', 'Převod desetinného čísla na zlomek (0,75 → 3/4).'],
  out: '> 1/2 + 3/4\n= 5/4  (1 1/4)\n> 2/3 / 4/9\n= 3/2  (1 1/2)\n> 5/0 + 1\nChyba: Jmenovatel nesmí být 0.',
  ty: String.raw`class Zlomek
{
    public long Citatel { get; }
    public long Jmenovatel { get; }

    public Zlomek(long citatel, long jmenovatel = 1)
    {
        if (jmenovatel == 0)
            throw new DivideByZeroException("Jmenovatel nesmí být 0.");
        if (jmenovatel < 0)
        {
            citatel = -citatel;
            jmenovatel = -jmenovatel;
        }
        long d = Nsd(Math.Abs(citatel), jmenovatel);
        Citatel = citatel / d;
        Jmenovatel = jmenovatel / d;
    }

    private static long Nsd(long a, long b)
    {
        while (b != 0)
        {
            long t = a % b;
            a = b;
            b = t;
        }
        return a == 0 ? 1 : a;
    }

    public Zlomek Secti(Zlomek z) { return new Zlomek(Citatel * z.Jmenovatel + z.Citatel * Jmenovatel, Jmenovatel * z.Jmenovatel); }
    public Zlomek Odecti(Zlomek z) { return new Zlomek(Citatel * z.Jmenovatel - z.Citatel * Jmenovatel, Jmenovatel * z.Jmenovatel); }
    public Zlomek Vynasob(Zlomek z) { return new Zlomek(Citatel * z.Citatel, Jmenovatel * z.Jmenovatel); }
    public Zlomek Vydel(Zlomek z) { return new Zlomek(Citatel * z.Jmenovatel, Jmenovatel * z.Citatel); }

    public static Zlomek Parse(string text)
    {
        string[] parts = text.Trim().Split('/');
        if (parts.Length == 1)
            return new Zlomek(Convert.ToInt64(parts[0]));
        if (parts.Length == 2)
            return new Zlomek(Convert.ToInt64(parts[0]), Convert.ToInt64(parts[1]));
        throw new FormatException("Zlomek zapiš jako a/b.");
    }

    public string SmisenyTvar()
    {
        long cele = Citatel / Jmenovatel;
        long zbytek = Math.Abs(Citatel % Jmenovatel);
        if (cele == 0 || zbytek == 0)
            return ToString();
        return $"{cele} {zbytek}/{Jmenovatel}";
    }

    public override string ToString()
    {
        return Jmenovatel == 1 ? Citatel.ToString() : $"{Citatel}/{Jmenovatel}";
    }
}`,
  k: String.raw`Console.WriteLine("Zadej příklad, např. 1/2 + 3/4 (prázdný řádek = konec).");
while (true)
{
    Console.Write("> ");
    string line = Console.ReadLine();
    if (string.IsNullOrWhiteSpace(line))
        break;

    try
    {
        string[] parts = line.Split(' ', StringSplitOptions.RemoveEmptyEntries);
        if (parts.Length != 3)
            throw new FormatException("Napiš to ve tvaru: zlomek operace zlomek.");

        Zlomek a = Zlomek.Parse(parts[0]);
        Zlomek b = Zlomek.Parse(parts[2]);
        Zlomek result;
        switch (parts[1])
        {
            case "+": result = a.Secti(b); break;
            case "-": result = a.Odecti(b); break;
            case "*": result = a.Vynasob(b); break;
            case "/": result = a.Vydel(b); break;
            default: throw new FormatException("Neznámá operace.");
        }
        Console.WriteLine($"= {result}  ({result.SmisenyTvar()})");
    }
    catch (FormatException ex)
    {
        Console.WriteLine("Chyba: " + ex.Message);
    }
    catch (DivideByZeroException ex)
    {
        Console.WriteLine("Chyba: " + ex.Message);
    }
}`,
});

proj({ id: 'pr-had', t: 'Had v konzoli', d: 3, c: ['kolekce', 'struct', 'cykly', 'podminky', 'preddef', 'metody'],
  z: 'Hra Had (Snake) přímo v konzoli. Had se pohybuje sám, směr se mění šipkami, sbírá jídlo a roste. Narazí-li do zdi nebo do sebe, hra končí. Konzole se nepřekresluje celá – kreslí se jen to, co se změnilo.',
  goals: [G('Hřiště', 'Vytvoř <code>struct Bod</code> (X, Y), skryj kurzor a vykresli rámeček přes <code>Console.SetCursorPosition</code>.', 'po spuštění je vidět prázdné ohraničené hřiště.'), G('Had se hýbe', 'Had je <code>List&lt;Bod&gt;</code>. V cyklu s <code>Thread.Sleep</code> posouvej hlavu doprava, kresli ji a maž ocas.', 'had sám jede přes obrazovku.'), G('Ovládání', 'Čti šipky bez čekání (<code>Console.KeyAvailable</code>, <code>ReadKey(true)</code>) a měň směr. Otočení o 180° zakaž.', 'hada jde řídit šipkami.'), G('Náraz', 'Náraz do zdi nebo do vlastního těla ukončí hru a vypíše „Konec hry“.', 'hra má konec.'), G('Jídlo a skóre', 'Náhodně umísti jídlo (ne na hada). Když ho had sní, prodlouží se, přibude skóre, objeví se nové jídlo a hra se trochu zrychlí.', 'had roste a hra je čím dál těžší.')],
  bonus: ['Nejlepší skóre ukládej do souboru.', 'Překážky uvnitř hřiště.', 'Pauza klávesou P.'],
  out: '┌────────────────────────────┐\n│                            │\n│      ooooO        *        │\n│                            │\n└────────────────────────────┘\nSkóre: 4',
  ty: String.raw`struct Bod
{
    public int X;
    public int Y;

    public Bod(int x, int y)
    {
        X = x;
        Y = y;
    }
}`,
  k: String.raw`const int Width = 30, Height = 15;
Console.CursorVisible = false;
Console.Clear();
NakresliRamecek(Width, Height);

List<Bod> had = new List<Bod> { new Bod(5, 5), new Bod(4, 5), new Bod(3, 5) };
int dx = 1, dy = 0;
Random rnd = new Random();
Bod jidlo = NoveJidlo(had, rnd, Width, Height);
int skore = 0;
int rychlost = 150;

foreach (Bod b in had)
    Kresli(b, 'o');

while (true)
{
    if (Console.KeyAvailable)
    {
        ConsoleKey key = Console.ReadKey(true).Key;
        if (key == ConsoleKey.UpArrow && dy == 0) { dx = 0; dy = -1; }
        else if (key == ConsoleKey.DownArrow && dy == 0) { dx = 0; dy = 1; }
        else if (key == ConsoleKey.LeftArrow && dx == 0) { dx = -1; dy = 0; }
        else if (key == ConsoleKey.RightArrow && dx == 0) { dx = 1; dy = 0; }
    }

    Bod hlava = new Bod(had[0].X + dx, had[0].Y + dy);
    bool naraz = hlava.X <= 0 || hlava.X >= Width || hlava.Y <= 0 || hlava.Y >= Height;
    foreach (Bod b in had)
    {
        if (b.X == hlava.X && b.Y == hlava.Y)
            naraz = true;
    }
    if (naraz)
        break;

    Kresli(had[0], 'o');
    had.Insert(0, hlava);
    Kresli(hlava, 'O');

    if (hlava.X == jidlo.X && hlava.Y == jidlo.Y)
    {
        skore++;
        if (rychlost > 60)
            rychlost -= 8;
        jidlo = NoveJidlo(had, rnd, Width, Height);
    }
    else
    {
        Kresli(had[had.Count - 1], ' ');
        had.RemoveAt(had.Count - 1);
    }

    Console.SetCursorPosition(0, Height + 1);
    Console.Write($"Skóre: {skore}");
    Thread.Sleep(rychlost);
}

Console.SetCursorPosition(0, Height + 2);
Console.CursorVisible = true;
Console.WriteLine($"Konec hry! Skóre: {skore}");`,
  m: String.raw`static void Kresli(Bod b, char znak)
{
    Console.SetCursorPosition(b.X, b.Y);
    Console.Write(znak);
}

static void NakresliRamecek(int w, int h)
{
    for (int x = 0; x <= w; x++)
    {
        Console.SetCursorPosition(x, 0);
        Console.Write('#');
        Console.SetCursorPosition(x, h);
        Console.Write('#');
    }
    for (int y = 0; y <= h; y++)
    {
        Console.SetCursorPosition(0, y);
        Console.Write('#');
        Console.SetCursorPosition(w, y);
        Console.Write('#');
    }
}

static Bod NoveJidlo(List<Bod> had, Random rnd, int w, int h)
{
    while (true)
    {
        Bod j = new Bod(rnd.Next(1, w), rnd.Next(1, h));
        bool naHadovi = false;
        foreach (Bod b in had)
        {
            if (b.X == j.X && b.Y == j.Y)
                naHadovi = true;
        }
        if (!naHadovi)
        {
            Kresli(j, '*');
            return j;
        }
    }
}`,
});

// ---------- WinForms projekty ----------
proj({ id: 'pr-pexeso', t: 'Pexeso', d: 3, c: ['komponenty', 'udalosti', 'timer', 'pole', 'kolekce', 'preddef'],
  z: 'Pexeso 4×4 ve WinForms. Karty jsou tlačítka vytvořená v kódu. Hráč otáčí dvě karty; když jsou stejné, zůstanou otočené, jinak se po chvíli zase otočí zpátky. Počítají se tahy a čas.',
  goals: [G('Mřížka karet', 'Vytvoř v kódu 16 tlačítek do pole <code>Button[]</code> (mřížka 4×4) se společným handlerem Click, který zatím jen ukáže číslo tlačítka.', 'na formuláři je 16 karet a každá reaguje na klik.'), G('Symboly', 'Připrav <code>List&lt;string&gt;</code> s 8 dvojicemi, zamíchej ho a ulož symboly do <code>Tag</code>. Klik kartu otočí (ukáže symbol).', 'každá hra má symboly jinak rozmístěné.'), G('Dvojice', 'Pamatuj si první a druhou otočenou kartu. Shoda → karty zůstanou a zablokují se, neshoda → Timer je po 800 ms otočí zpět; mezitím nejde klikat.', 'jde odehrát celé pexeso.'), G('Tahy a čas', 'Přidej počítadlo tahů a druhý Timer s časem hry v Labelu.', 'během hry běží čas a přibývají tahy.'), G('Konec a nová hra', 'Po nalezení všech dvojic zastav čas, ukaž MessageBox s výsledkem a tlačítkem „Nová hra“ vše zamíchej znovu.', 'jde hrát pořád dokola bez restartu programu.')],
  bonus: ['Volba velikosti 4×4 / 6×6.', 'Nejlepší výsledek uložený v souboru.', 'Obrázky místo textu (ImageList).'],
  out: '(okno s mřížkou 4×4 tlačítek, nahoře „Tahy: 7   Čas: 00:42“ a tlačítko „Nová hra“)',
  wf: { controls: () => [['Label', 'labelInfo', 'Tahy: 0   Čas: 00:00'], ['Button', 'buttonNew', 'Text = "Nová hra"'], ['Timer', 'timerHide', 'Interval = 800'], ['Timer', 'timerClock', 'Interval = 1000'], ['—', 'Karty', 'vytvářejí se v kódu (Form1_Load), nic nepřetahuj']],
    body: () => String.raw`private Button[] cards = new Button[16];
private Button first, second;
private int moves, seconds, pairsFound;
private Random rnd = new Random();

private void Form1_Load(object sender, EventArgs e)
{
    for (int i = 0; i < 16; i++)
    {
        Button b = new Button();
        b.Size = new Size(80, 80);
        b.Location = new Point(10 + i % 4 * 85, 50 + i / 4 * 85);
        b.Font = new Font("Segoe UI", 24, FontStyle.Bold);
        b.Click += Card_Click;
        Controls.Add(b);
        cards[i] = b;
    }
    NewGame();
}

private void NewGame()
{
    List<string> symbols = new List<string> { "A", "B", "C", "D", "E", "F", "G", "H" };
    symbols.AddRange(symbols);
    for (int i = symbols.Count - 1; i > 0; i--)
    {
        int j = rnd.Next(i + 1);
        string t = symbols[i];
        symbols[i] = symbols[j];
        symbols[j] = t;
    }
    for (int i = 0; i < 16; i++)
    {
        cards[i].Tag = symbols[i];
        cards[i].Text = "";
        cards[i].Enabled = true;
        cards[i].BackColor = SystemColors.Control;
    }
    first = second = null;
    moves = seconds = pairsFound = 0;
    UpdateInfo();
    timerClock.Start();
}

private void Card_Click(object sender, EventArgs e)
{
    Button b = (Button)sender;
    if (timerHide.Enabled || b == first || b.Text != "")
        return;

    b.Text = (string)b.Tag;
    if (first == null)
    {
        first = b;
        return;
    }

    second = b;
    moves++;
    UpdateInfo();
    if ((string)first.Tag == (string)second.Tag)
    {
        first.Enabled = second.Enabled = false;
        first.BackColor = second.BackColor = Color.LightGreen;
        first = second = null;
        pairsFound++;
        if (pairsFound == 8)
        {
            timerClock.Stop();
            MessageBox.Show($"Hotovo! {moves} tahů za {seconds} s.");
        }
    }
    else
    {
        timerHide.Start();
    }
}

private void timerHide_Tick(object sender, EventArgs e)
{
    timerHide.Stop();
    first.Text = "";
    second.Text = "";
    first = second = null;
}

private void timerClock_Tick(object sender, EventArgs e)
{
    seconds++;
    UpdateInfo();
}

private void UpdateInfo()
{
    labelInfo.Text = $"Tahy: {moves}   Čas: {seconds / 60:D2}:{seconds % 60:D2}";
}

private void buttonNew_Click(object sender, EventArgs e)
{
    NewGame();
}` },
});

proj({ id: 'pr-pokladna', t: 'Pokladna obchodu', d: 2, c: ['komponenty', 'udalosti', 'kolekce', 'dialogy', 'soubory'],
  z: 'Pokladní systém ve WinForms. Pokladní vybírá zboží ze seznamu, zadává počet kusů a skládá nákup. Program počítá celkovou cenu, slevu a vrací peníze, nakonec uloží účtenku do souboru.',
  goals: [G('Nabídka', 'Zboží a ceny ulož do <code>Dictionary&lt;string, double&gt;</code> a v <code>Form1_Load</code> naplň ListBox nabídky (název – cena).', 'po spuštění je vidět nabídka zboží.'), G('Nákup', 'Tlačítko „Přidat“ vloží vybrané zboží × počet z NumericUpDown do <code>List</code> položek i do ListBoxu nákupu a přepočítá celkovou cenu.', 'skládá se nákup a cena roste.'), G('Oprava nákupu', 'Tlačítko „Odebrat“ smaže vybranou položku z ListBoxu i z Listu a cenu přepočítá.', 'překliknutá položka jde vrátit.'), G('Placení', 'Sleva 10 % nad 1000 Kč, TextBox „Zaplaceno“ a výpočet, kolik vrátit. Málo peněz nebo nesmysl ohlas.', 'pokladna spočítá, kolik vrátit, a nepustí nákup za málo peněz.'), G('Účtenka', 'Tlačítko „Účtenka“ uloží nákup přes <code>SaveFileDialog</code> do textového souboru a nákup vymaže.', 'po zaplacení vznikne soubor s účtenkou a pokladna je připravená na dalšího zákazníka.')],
  bonus: ['Načítání zboží ze souboru CSV.', 'Vyhledávání v nabídce podle textu (TextChanged).', 'Denní tržba – součet všech účtenek.'],
  out: '(okno: vlevo nabídka zboží, uprostřed počet kusů a tlačítka, vpravo nákup; dole „Celkem 1 245,00 Kč, sleva 124,50 Kč, k úhradě 1 120,50 Kč“)',
  wf: { controls: () => [['ListBox', 'listBoxMenu', 'nabídka zboží'], ['NumericUpDown', 'numericCount', 'Minimum = 1, Maximum = 99'], ['Button', 'buttonAdd', 'Text = "Přidat"'], ['Button', 'buttonRemove', 'Text = "Odebrat"'], ['ListBox', 'listBoxCart', 'nákup'], ['Label', 'labelTotal', ''], ['TextBox', 'textBoxPaid', 'zaplaceno'], ['Label', 'labelChange', ''], ['Button', 'buttonReceipt', 'Text = "Účtenka"']],
    body: () => String.raw`private Dictionary<string, double> prices = new Dictionary<string, double>
{
    { "Rohlík", 3.5 }, { "Chléb", 49.9 }, { "Mléko", 24.9 }, { "Máslo", 64.9 },
    { "Sýr eidam", 39.9 }, { "Jablka 1 kg", 34.9 }, { "Káva", 189 }, { "Šála Dynamo", 499 }
};
private List<(string Name, int Count, double Price)> cart = new List<(string, int, double)>();

private void Form1_Load(object sender, EventArgs e)
{
    foreach (var pair in prices)
        listBoxMenu.Items.Add(pair.Key);
    listBoxMenu.SelectedIndex = 0;
    Recalculate();
}

private void buttonAdd_Click(object sender, EventArgs e)
{
    if (listBoxMenu.SelectedItem == null)
        return;
    string name = listBoxMenu.SelectedItem.ToString();
    int count = (int)numericCount.Value;
    cart.Add((name, count, prices[name] * count));
    listBoxCart.Items.Add($"{name} × {count} = {prices[name] * count:F2} Kč");
    Recalculate();
}

private void buttonRemove_Click(object sender, EventArgs e)
{
    int i = listBoxCart.SelectedIndex;
    if (i < 0)
        return;
    cart.RemoveAt(i);
    listBoxCart.Items.RemoveAt(i);
    Recalculate();
}

private double ToPay()
{
    double total = 0;
    foreach (var item in cart)
        total += item.Price;
    return total > 1000 ? total * 0.9 : total;
}

private void Recalculate()
{
    double total = 0;
    foreach (var item in cart)
        total += item.Price;
    double discount = total > 1000 ? total * 0.1 : 0;
    labelTotal.Text = $"Celkem {total:F2} Kč, sleva {discount:F2} Kč, k úhradě {ToPay():F2} Kč";
    textBoxPaid_TextChanged(null, EventArgs.Empty);
}

private void textBoxPaid_TextChanged(object sender, EventArgs e)
{
    if (!double.TryParse(textBoxPaid.Text, out double paid))
        labelChange.Text = "";
    else if (paid < ToPay())
        labelChange.Text = $"Chybí {ToPay() - paid:F2} Kč";
    else
        labelChange.Text = $"Vrátit {paid - ToPay():F2} Kč";
}

private void buttonReceipt_Click(object sender, EventArgs e)
{
    if (cart.Count == 0)
        return;
    SaveFileDialog dialog = new SaveFileDialog();
    dialog.Filter = "Textové soubory|*.txt";
    dialog.FileName = $"uctenka_{DateTime.Now:yyyyMMdd_HHmm}.txt";
    if (dialog.ShowDialog() != DialogResult.OK)
        return;
    try
    {
        List<string> lines = new List<string> { "ÚČTENKA " + DateTime.Now.ToString("d.M.yyyy H:mm"), "" };
        foreach (string line in listBoxCart.Items)
            lines.Add(line);
        lines.Add("");
        lines.Add(labelTotal.Text);
        File.WriteAllLines(dialog.FileName, lines);
        cart.Clear();
        listBoxCart.Items.Clear();
        textBoxPaid.Clear();
        Recalculate();
    }
    catch (Exception ex)
    {
        MessageBox.Show("Účtenku se nepodařilo uložit: " + ex.Message);
    }
}` },
});
