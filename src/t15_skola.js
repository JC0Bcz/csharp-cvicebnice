// ===================== ÚLOHY PODLE CVIČENÍ ZE ŠKOLY (repozitář Hradebního programování) =====================

// ---------- konzole ----------
add({ id: 'sk-tyden', c: ['podminky', 'cykly', 'retezce'], d: 2, t: 'Dny v týdnu česky i anglicky',
  p: { first: ['pondělí', 'neděle'] },
  z: p => `Program se v cyklu ptá na instrukci <code>CS</code>, <code>EN</code> nebo <code>KONEC</code> (velikost písmen nevadí). U CS a EN načte číslo dne 1–7 (1 = ${p.first}) a pomocí <code>switch</code> vypíše název dne česky, nebo anglicky. Neplatné číslo dne i neznámou instrukci ohlas. Program skončí po instrukci KONEC.`,
  ex: p => p.first === 'pondělí' ? 'EN, 3 → Wednesday · CS, 6 → sobota · KONEC → konec' : 'EN, 3 → Tuesday · CS, 6 → pátek · KONEC → konec',
  k: p => { const cs = p.first === 'pondělí' ? ['pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota', 'neděle'] : ['neděle', 'pondělí', 'úterý', 'středa', 'čtvrtek', 'pátek', 'sobota'];
    const en = p.first === 'pondělí' ? ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const sw = (arr, err) => `switch (day)\n            {\n${arr.map((n, i) => `                case ${i + 1}:\n                    @out "${n}"\n                    break;`).join('\n')}\n                default:\n                    @out "${err}"\n                    break;\n            }`;
    return `string command;\ndo\n{\n    @askstring command "Instrukce [CS|EN|KONEC]"\n    command = command.Trim().ToUpper();\n    if (command == "CS" || command == "EN")\n    {\n        int day;\n        @askint day "Číslo dne 1–7"\n        if (command == "CS")\n        {\n            ${sw(cs, 'Takový den neexistuje.')}\n        }\n        else\n        {\n            ${sw(en, 'It is not a day.')}\n        }\n    }\n    else if (command != "KONEC")\n    {\n        @out "Neznámá instrukce."\n    }\n} while (command != "KONEC");`; },
});

add({ id: 'sk-sestka', c: ['cykly', 'preddef'], d: 1, t: 'Házej, dokud nepadne šestka',
  p: { s: [6, 1] },
  z: p => `Simuluj hody kostkou (<code>Random</code>, čísla 1–6). Házej a každý hod vypiš, dokud nepadne ${p.s === 6 ? 'šestka' : 'jednička'}. Nakonec vypiš, kolik hodů to trvalo. Úlohu vyřeš cyklem <code>do-while</code>, protože hodit se musí aspoň jednou.`,
  k: p => `Random rnd = new Random();\nint roll;\nint count = 0;\ndo\n{\n    roll = rnd.Next(1, 7);\n    count++;\n    @out $"{count}. hod: {roll}"\n} while (roll != ${p.s});\n@out $"${p.s === 6 ? 'Šestka' : 'Jednička'} padla po {count} hodech."`,
});

add({ id: 'sk-slova', c: ['cykly', 'retezce', 'podminky'], d: 2, t: 'Délky slov a odečítání',
  p: { len: [4, 5], sub: [3, 4], lim: [10, 12] },
  z: p => `Uživatel nejdřív zadá, kolik slov napíše, a pak je postupně načti. Sečti délky jen těch slov, která mají víc než ${p.len} znaků. Výsledný součet pak v cyklu <code>while</code> zmenšuj o ${p.sub}, dokud je aspoň ${p.lim}. Vypiš součet délek i to, co z něj zbylo.`,
  ex: p => { const w = ['programovani', 'pes', 'hokejka', 'dum']; let s = w.filter(x => x.length > p.len).reduce((a, x) => a + x.length, 0); const s0 = s; while (s >= p.lim) s -= p.sub; return `${w.join(', ')} → součet ${s0}, zbytek ${s}`; },
  k: p => `@int count "Kolik slov zadáš"\nint total = 0;\nfor (int i = 0; i < count; i++)\n{\n    string word;\n    @askstring word "Slovo"\n    if (word.Length > ${p.len})\n        total += word.Length;\n}\n@out $"Součet délek: {total}"\nwhile (total >= ${p.lim})\n{\n    total -= ${p.sub};\n}\n@out $"Zbytek: {total}"`,
});

add({ id: 'sk-mesice', c: ['struct', 'podminky'], d: 2, t: 'Měsíc a roční období (enum)',
  p: {},
  z: () => 'Vytvoř <code>enum Month</code> s měsíci od ledna (leden = 1) do prosince. Načti číslo měsíce, převeď ho na <code>Month</code> a pomocí <code>switch</code> vypiš roční období: prosinec–únor zima, březen–květen jaro, červen–srpen léto, září–listopad podzim. Víc případů (<code>case</code>) může sdílet jednu větev. Jiné číslo ohlas jako neplatné.',
  ex: () => '4 → Duben – jaro · 12 → Prosinec – zima · 13 → neplatný měsíc',
  ty: () => 'enum Month\n{\n    Leden = 1, Unor, Brezen, Duben, Kveten, Cerven,\n    Cervenec, Srpen, Zari, Rijen, Listopad, Prosinec\n}',
  k: () => `@int number "Číslo měsíce"\nif (number < 1 || number > 12)\n{\n    @out "Neplatný měsíc."\n}\nelse\n{\n    Month month = (Month)number;\n    string season;\n    switch (month)\n    {\n        case Month.Prosinec:\n        case Month.Leden:\n        case Month.Unor:\n            season = "zima";\n            break;\n        case Month.Brezen:\n        case Month.Duben:\n        case Month.Kveten:\n            season = "jaro";\n            break;\n        case Month.Cerven:\n        case Month.Cervenec:\n        case Month.Srpen:\n            season = "léto";\n            break;\n        default:\n            season = "podzim";\n            break;\n    }\n    @out $"{month} – {season}"\n}`,
});

add({ id: 'sk-obdelnik', c: ['struct', 'metody'], d: 2, t: 'Struktura obdélník se dvěma konstruktory',
  p: { a: R(3, 12), b: R(2, 9) },
  z: p => `Vytvoř <code>struct Rectangle</code> s vlastnostmi <code>A</code> a <code>B</code>, metodami <code>Area()</code> a <code>Perimeter()</code> a se dvěma konstruktory: jeden dostane obě strany, druhý jen jednu (vznikne čtverec). Přepiš <code>ToString()</code> tak, aby vypsal „Čtverec 5×5“, nebo „Obdélník ${p.a}×${p.b}“. Vytvoř obdélník ${p.a}×${p.b} a čtverec ze strany ${p.b} a vypiš jejich popis, obsah a obvod.`,
  ty: () => 'struct Rectangle\n{\n    public int A { get; }\n    public int B { get; }\n\n    public Rectangle(int a, int b)\n    {\n        A = a;\n        B = b;\n    }\n\n    public Rectangle(int a) : this(a, a)\n    {\n    }\n\n    public int Area()\n    {\n        return A * B;\n    }\n\n    public int Perimeter()\n    {\n        return 2 * (A + B);\n    }\n\n    public override string ToString()\n    {\n        return (A == B ? "Čtverec" : "Obdélník") + $" {A}×{B}";\n    }\n}',
  k: p => `Rectangle rectangle = new Rectangle(${p.a}, ${p.b});\nRectangle square = new Rectangle(${p.b});\n@out $"{rectangle}: obsah {rectangle.Area()}, obvod {rectangle.Perimeter()}"\n@out $"{square}: obsah {square.Area()}, obvod {square.Perimeter()}"`,
});

add({ id: 'sk-zbozi', c: ['tridy', 'kolekce', 'cykly'], d: 2, t: 'Zboží s jedinečným kódem',
  p: {},
  z: () => 'Vytvoř třídu <code>Product</code> s názvem, cenou a jedinečným kódem, který se vytvoří v konstruktoru pomocí <code>Guid.NewGuid()</code> (stačí prvních 8 znaků). Uživatel zadá, kolik zboží vloží, a pak u každého název a cenu. Zboží ukládej do <code>List&lt;Product&gt;</code> a nakonec všechno vypiš ve tvaru <code>#kód název – cena Kč</code> a celkovou cenu.',
  ty: () => 'class Product\n{\n    public string Code { get; }\n    public string Name { get; }\n    public double Price { get; }\n\n    public Product(string name, double price)\n    {\n        Code = Guid.NewGuid().ToString().Substring(0, 8);\n        Name = name;\n        Price = price;\n    }\n\n    public override string ToString()\n    {\n        return $"#{Code} {Name} – {Price} Kč";\n    }\n}',
  k: () => `List<Product> products = new List<Product>();\n@int count "Kolik zboží vložíš"\nfor (int i = 0; i < count; i++)\n{\n    string name;\n    double price;\n    @askstring name "Název"\n    @askdouble price "Cena"\n    products.Add(new Product(name, price));\n}\ndouble total = 0;\nforeach (Product product in products)\n{\n    @out product\n    total += product.Price;\n}\n@out $"Celkem: {total} Kč"`,
});

// ---------- WinForms ----------
const ctl = rows => rows;
add({ id: 'sk-ohm', c: ['komponenty', 'udalosti', 'podminky'], cx: () => ['vyjimky'], d: 1, t: 'Ohmův zákon',
  p: {},
  z: () => 'Formulář se třemi TextBoxy pro napětí U (V), proud I (A) a odpor R (Ω) a třemi tlačítky „Spočítej U“, „Spočítej I“ a „Spočítej R“. Každé tlačítko dopočítá svou veličinu z ostatních dvou podle Ohmova zákona (U = R · I) a zapíše ji do jejího TextBoxu. Prázdné nebo záporné hodnoty a dělení nulou ohlas v MessageBoxu.',
  wf: { controls: () => ctl([['TextBox', 'txtVoltage / txtCurrent / txtResistance', ''], ['Button', 'btnVoltage', 'Text = "Spočítej U"'], ['Button', 'btnCurrent', 'Text = "Spočítej I"'], ['Button', 'btnResistance', 'Text = "Spočítej R"']]),
    body: () => `private bool Read(TextBox box, out double value)
{
    if (!double.TryParse(box.Text, out value) || value < 0)
    {
        MessageBox.Show("Zadej nezáporné číslo.");
        return false;
    }
    return true;
}

private void btnVoltage_Click(object sender, EventArgs e)
{
    if (Read(txtCurrent, out double i) && Read(txtResistance, out double r))
        txtVoltage.Text = (r * i).ToString("F2");
}

private void btnCurrent_Click(object sender, EventArgs e)
{
    if (!Read(txtVoltage, out double u) || !Read(txtResistance, out double r))
        return;
    if (r == 0)
        MessageBox.Show("Odpor nesmí být nulový.");
    else
        txtCurrent.Text = (u / r).ToString("F2");
}

private void btnResistance_Click(object sender, EventArgs e)
{
    if (!Read(txtVoltage, out double u) || !Read(txtCurrent, out double i))
        return;
    if (i == 0)
        MessageBox.Show("Proud nesmí být nulový.");
    else
        txtResistance.Text = (u / i).ToString("F2");
}` },
});

add({ id: 'sk-heslo', c: ['komponenty', 'udalosti', 'retezce', 'cykly'], d: 2, t: 'Síla hesla barevně',
  p: { min: [8, 10] },
  z: p => `Formulář s TextBoxem pro heslo (<code>UseSystemPasswordChar = true</code>), tlačítkem „Otestovat“ a Labelem. Za každé splněné pravidlo dostane heslo bod: aspoň ${p.min} znaků, malé písmeno, velké písmeno, číslice, speciální znak. 0–2 body = „Slabé heslo“ (červená), 3–4 = „Dobré heslo“ (oranžová), 5 = „Silné heslo“ (zelená) – barvou se obarví pozadí Labelu.`,
  wf: { controls: () => [['TextBox', 'txtPassword', 'UseSystemPasswordChar = true'], ['Button', 'btnTest', 'Text = "Otestovat"'], ['Label', 'lblResult', 'AutoSize = false']],
    body: p => `private void btnTest_Click(object sender, EventArgs e)
{
    string password = txtPassword.Text;
    bool lower = false, upper = false, digit = false, special = false;
    foreach (char c in password)
    {
        if (char.IsLower(c)) lower = true;
        else if (char.IsUpper(c)) upper = true;
        else if (char.IsDigit(c)) digit = true;
        else special = true;
    }
    int points = 0;
    if (password.Length >= ${p.min}) points++;
    if (lower) points++;
    if (upper) points++;
    if (digit) points++;
    if (special) points++;
    if (points <= 2)
    {
        lblResult.Text = "Slabé heslo";
        lblResult.BackColor = Color.LightCoral;
    }
    else if (points <= 4)
    {
        lblResult.Text = "Dobré heslo";
        lblResult.BackColor = Color.Orange;
    }
    else
    {
        lblResult.Text = "Silné heslo";
        lblResult.BackColor = Color.LightGreen;
    }
}` },
});

add({ id: 'sk-vytah', c: ['komponenty', 'udalosti', 'kolekce'], cx: () => ['podminky'], d: 2, t: 'Výtah s nosností',
  p: { kg: [300, 450, 630], n: [4, 6, 8] },
  z: p => `Výtah uveze nejvýš ${p.kg} kg a ${p.n} osob. Ve formuláři je NumericUpDown pro váhu nastupujícího (20–200 kg), tlačítko „Nastoupit“, ListBox s vahami lidí ve výtahu a Label se součtem. Když by nástupem překročil nosnost nebo počet osob, nenastoupí a MessageBox řekne proč. Tlačítko „Vystoupit všichni“ výtah vyprázdní. Váhy drž v <code>List&lt;int&gt;</code>.`,
  wf: { controls: () => [['NumericUpDown', 'numWeight', 'Minimum = 20, Maximum = 200'], ['Button', 'btnEnter', 'Text = "Nastoupit"'], ['Button', 'btnReset', 'Text = "Vystoupit všichni"'], ['ListBox', 'lstPeople', ''], ['Label', 'lblTotal', '']],
    body: p => `private List<int> weights = new List<int>();

private void ShowState()
{
    lstPeople.Items.Clear();
    foreach (int w in weights)
        lstPeople.Items.Add($"{w} kg");
    lblTotal.Text = $"{weights.Count} osob, {weights.Sum()} / ${p.kg} kg";
}

private void btnEnter_Click(object sender, EventArgs e)
{
    int weight = (int)numWeight.Value;
    if (weights.Count >= ${p.n})
        MessageBox.Show("Výtah je plný.");
    else if (weights.Sum() + weight > ${p.kg})
        MessageBox.Show("Výtah by byl přetížený.");
    else
    {
        weights.Add(weight);
        ShowState();
    }
}

private void btnReset_Click(object sender, EventArgs e)
{
    weights.Clear();
    ShowState();
}` },
});

add({ id: 'sk-osoby', c: ['komponenty', 'udalosti', 'pole', 'preddef'], cx: () => ['vyjimky', 'retezce'], d: 2, t: 'Generátor náhodných osob',
  p: {},
  z: () => 'Ve formuláři jsou dvě pole: jména (aspoň 8) a povolání (aspoň 6). Uživatel zadá do TextBoxu počet osob a tlačítko vygeneruje tolik řádků ve tvaru <code>1. Petr – zedník</code> s náhodným jménem i povoláním (<code>Random</code>). Když je zaškrtnutý CheckBox „Velkými písmeny“, výpis se převede na velká písmena. Text místo čísla nebo záporný počet zachyť výjimkou a ukaž v MessageBoxu.',
  wf: { controls: () => [['TextBox', 'txtCount', ''], ['CheckBox', 'chkUpper', 'Text = "Velkými písmeny"'], ['Button', 'btnCreate', 'Text = "Vygenerovat"'], ['Label', 'lblOutput', 'AutoSize = false']],
    body: () => `private string[] names = { "Kamil", "Jarmila", "Petr", "David", "Lucie", "Mirek", "Ondřej", "Martina" };
private string[] jobs = { "opravář", "učitel", "zedník", "instalatér", "právník", "programátor" };
private Random rnd = new Random();

private void btnCreate_Click(object sender, EventArgs e)
{
    try
    {
        int count = int.Parse(txtCount.Text);
        if (count < 0)
            throw new ArgumentException("Počet nesmí být záporný.");
        string output = "";
        for (int i = 0; i < count; i++)
            output += $"{i + 1}. {names[rnd.Next(names.Length)]} – {jobs[rnd.Next(jobs.Length)]}" + Environment.NewLine;
        lblOutput.Text = chkUpper.Checked ? output.ToUpper() : output;
    }
    catch (FormatException)
    {
        MessageBox.Show("Zadej celé číslo.");
    }
    catch (ArgumentException ex)
    {
        MessageBox.Show(ex.Message);
    }
}` },
});

add({ id: 'sk-faktura', c: ['komponenty', 'udalosti', 'podminky'], cx: () => ['vyjimky'], d: 2, t: 'Položky faktury s DPH',
  p: {},
  z: () => 'Formulář na fakturu: TextBox pro název položky, TextBox pro cenu za kus bez DPH, NumericUpDown pro počet kusů a ComboBox se sazbou DPH (0 %, 12 %, 21 %). Tlačítko „Přidat“ vloží do ListBoxu řádek <code>název | 3 ks | 30,25 Kč/ks</code> a připočítá cenu do dvou Labelů – celkem bez DPH a celkem s DPH. Prázdný název a neplatnou cenu ohlas. Po přidání se vstupy vymažou.',
  wf: { controls: () => [['TextBox', 'txtName / txtPrice', ''], ['NumericUpDown', 'numCount', 'Minimum = 1'], ['ComboBox', 'cmbVat', 'Items: 0 %, 12 %, 21 %'], ['Button', 'btnAdd', 'Text = "Přidat"'], ['ListBox', 'lstItems', ''], ['Label', 'lblTotal / lblTotalVat', '']],
    body: () => `private double total = 0;
private double totalVat = 0;

private void Form1_Load(object sender, EventArgs e)
{
    cmbVat.Items.AddRange(new object[] { "0 %", "12 %", "21 %" });
    cmbVat.SelectedIndex = 2;
}

private void btnAdd_Click(object sender, EventArgs e)
{
    string name = txtName.Text.Trim();
    if (name == "")
    {
        MessageBox.Show("Název nesmí být prázdný.");
        return;
    }
    if (!double.TryParse(txtPrice.Text, out double price) || price <= 0)
    {
        MessageBox.Show("Cena musí být kladné číslo.");
        return;
    }
    int count = (int)numCount.Value;
    double vat = new double[] { 0, 0.12, 0.21 }[cmbVat.SelectedIndex];
    lstItems.Items.Add($"{name} | {count} ks | {price:F2} Kč/ks");
    total += price * count;
    totalVat += price * count * (1 + vat);
    lblTotal.Text = $"Bez DPH: {total:F2} Kč";
    lblTotalVat.Text = $"S DPH: {totalVat:F2} Kč";
    txtName.Clear();
    txtPrice.Clear();
    numCount.Value = 1;
}` },
});

add({ id: 'sk-adresar', c: ['komponenty', 'udalosti', 'tridy', 'kolekce'], cx: () => ['soubory', 'retezce'], d: 3, t: 'Adresář kontaktů s exportem',
  p: {},
  z: () => 'Vytvoř třídu <code>Contact</code> (jméno, příjmení, e-mail, telefon) s metodami <code>ToString()</code> a <code>ToCsv()</code> (údaje oddělené středníkem). Formulář má TextBoxy pro údaje a tři tlačítka: „Přidat“ (všechna pole musí být vyplněná, kontakt jde do <code>List&lt;Contact&gt;</code> a Label ukáže jejich počet), „Hledat“ (vypíše kontakty, jejichž údaje obsahují text z vyhledávacího TextBoxu, bez ohledu na velikost písmen) a „Export“ (zapíše všechny kontakty do souboru <code>adresar.csv</code> s hlavičkou).',
  ty: () => 'class Contact\n{\n    public string FirstName { get; }\n    public string LastName { get; }\n    public string Email { get; }\n    public string Phone { get; }\n\n    public Contact(string firstName, string lastName, string email, string phone)\n    {\n        FirstName = firstName;\n        LastName = lastName;\n        Email = email;\n        Phone = phone;\n    }\n\n    public string ToCsv()\n    {\n        return $"{FirstName};{LastName};{Email};{Phone}";\n    }\n\n    public override string ToString()\n    {\n        return $"{FirstName} {LastName}, {Email}, {Phone}";\n    }\n}',
  wf: { controls: () => [['TextBox', 'txtFirst / txtLast / txtEmail / txtPhone', ''], ['TextBox', 'txtSearch', ''], ['Button', 'btnAdd / btnSearch / btnExport', ''], ['Label', 'lblCount', ''], ['TextBox', 'txtOutput', 'Multiline = true, ReadOnly = true']],
    body: () => `private List<Contact> contacts = new List<Contact>();

private void btnAdd_Click(object sender, EventArgs e)
{
    if (txtFirst.Text == "" || txtLast.Text == "" || txtEmail.Text == "" || txtPhone.Text == "")
    {
        MessageBox.Show("Vyplň všechna pole.");
        return;
    }
    contacts.Add(new Contact(txtFirst.Text.Trim(), txtLast.Text.Trim(), txtEmail.Text.Trim(), txtPhone.Text.Trim()));
    lblCount.Text = $"Kontaktů: {contacts.Count}";
    txtFirst.Clear();
    txtLast.Clear();
    txtEmail.Clear();
    txtPhone.Clear();
}

private void btnSearch_Click(object sender, EventArgs e)
{
    string text = txtSearch.Text.Trim().ToLower();
    txtOutput.Clear();
    foreach (Contact contact in contacts)
    {
        if (contact.ToCsv().ToLower().Contains(text))
            txtOutput.AppendText(contact + Environment.NewLine);
    }
}

private void btnExport_Click(object sender, EventArgs e)
{
    using (StreamWriter writer = new StreamWriter("adresar.csv"))
    {
        writer.WriteLine("Jmeno;Prijmeni;Email;Telefon");
        foreach (Contact contact in contacts)
            writer.WriteLine(contact.ToCsv());
    }
    MessageBox.Show($"Uloženo {contacts.Count} kontaktů.");
}` },
});

add({ id: 'sk-kasicka', c: ['komponenty', 'udalosti', 'tridy', 'kolekce'], cx: () => ['podminky'], d: 3, t: 'Kasička s obálkami',
  p: {},
  z: () => 'Spoření do obálek: třída <code>Envelope</code> má poznámku (např. „Dovolená“), procento z každého vkladu a naspořenou částku. Třída <code>PiggyBank</code> drží <code>List</code> obálek – na začátku jednu „Výchozí obálku“ se 100 %. Formulář umí přidat obálku (poznámka + procento; procenta se odečtou z výchozí obálky a nesmí jít do mínusu) a vložit peníze, které se rozdělí podle procent do všech obálek. Celkovou částku a stav obálek ukazuj v Labelu a ListBoxu.',
  ty: () => 'class Envelope\n{\n    public string Note { get; }\n    public int Percent { get; set; }\n    public double Money { get; set; }\n\n    public Envelope(string note, int percent)\n    {\n        Note = note;\n        Percent = percent;\n    }\n\n    public override string ToString()\n    {\n        return $"{Note}: {Money:F0} Kč ({Percent} %)";\n    }\n}\n\nclass PiggyBank\n{\n    public List<Envelope> Envelopes { get; } = new List<Envelope> { new Envelope("Výchozí obálka", 100) };\n\n    public double Total\n    {\n        get { return Envelopes.Sum(e => e.Money); }\n    }\n\n    public bool AddEnvelope(string note, int percent)\n    {\n        Envelope main = Envelopes[0];\n        if (percent <= 0 || percent > main.Percent)\n            return false;\n        main.Percent -= percent;\n        Envelopes.Add(new Envelope(note, percent));\n        return true;\n    }\n\n    public void Deposit(double amount)\n    {\n        foreach (Envelope envelope in Envelopes)\n            envelope.Money += amount * envelope.Percent / 100;\n    }\n}',
  wf: { controls: () => [['TextBox', 'txtNote', ''], ['NumericUpDown', 'numPercent', 'Minimum = 1, Maximum = 100'], ['Button', 'btnNewEnvelope', 'Text = "Nová obálka"'], ['TextBox', 'txtAmount', ''], ['Button', 'btnDeposit', 'Text = "Vložit"'], ['ListBox', 'lstEnvelopes', ''], ['Label', 'lblTotal', '']],
    body: () => `private PiggyBank bank = new PiggyBank();

private void ShowState()
{
    lstEnvelopes.Items.Clear();
    foreach (Envelope envelope in bank.Envelopes)
        lstEnvelopes.Items.Add(envelope);
    lblTotal.Text = $"V kasičce: {bank.Total:F0} Kč";
}

private void Form1_Load(object sender, EventArgs e)
{
    ShowState();
}

private void btnNewEnvelope_Click(object sender, EventArgs e)
{
    if (txtNote.Text.Trim() == "" || !bank.AddEnvelope(txtNote.Text.Trim(), (int)numPercent.Value))
    {
        MessageBox.Show("Zadej poznámku a procento, které ve výchozí obálce ještě zbývá.");
        return;
    }
    txtNote.Clear();
    ShowState();
}

private void btnDeposit_Click(object sender, EventArgs e)
{
    if (!double.TryParse(txtAmount.Text, out double amount) || amount <= 0)
    {
        MessageBox.Show("Neplatná částka.");
        return;
    }
    bank.Deposit(amount);
    txtAmount.Clear();
    ShowState();
}` },
});

add({ id: 'sk-kostky', c: ['komponenty', 'udalosti', 'tridy', 'kolekce'], cx: () => ['preddef'], d: 2, t: 'Sada hracích kostek',
  p: { min: [4, 2] },
  z: p => `Třída <code>Dice</code> má počet stěn a metodu <code>Roll()</code>, která vrátí náhodné číslo 1 až počet stěn. Kostku s méně než ${p.min} stěnami konstruktor nevytvoří (vyhodí <code>ArgumentException</code>). Ve formuláři zadáš počet stěn (NumericUpDown) a tlačítkem kostku přidáš do ListBoxu (zobrazuje se jako <code>D6</code>, <code>D20</code>…). Tlačítko „Hodit“ hodí všemi kostkami, vypíše jednotlivé hody a jejich součet.`,
  ty: p => `class Dice\n{\n    private static Random rnd = new Random();\n    public int Sides { get; }\n\n    public Dice(int sides)\n    {\n        if (sides < ${p.min})\n            throw new ArgumentException("Kostka musí mít aspoň ${p.min} stěny.");\n        Sides = sides;\n    }\n\n    public int Roll()\n    {\n        return rnd.Next(1, Sides + 1);\n    }\n\n    public override string ToString()\n    {\n        return $"D{Sides}";\n    }\n}`,
  wf: { controls: () => [['NumericUpDown', 'numSides', 'Minimum = 1, Maximum = 100, Value = 6'], ['Button', 'btnAdd / btnRoll', ''], ['ListBox', 'lstDice', ''], ['Label', 'lblResult', '']],
    body: () => `private List<Dice> dice = new List<Dice>();

private void btnAdd_Click(object sender, EventArgs e)
{
    try
    {
        Dice d = new Dice((int)numSides.Value);
        dice.Add(d);
        lstDice.Items.Add(d);
    }
    catch (ArgumentException ex)
    {
        MessageBox.Show(ex.Message);
    }
}

private void btnRoll_Click(object sender, EventArgs e)
{
    if (dice.Count == 0)
    {
        MessageBox.Show("Nejdřív přidej kostku.");
        return;
    }
    string text = "";
    int total = 0;
    foreach (Dice d in dice)
    {
        int roll = d.Roll();
        text += $"{d}: {roll}   ";
        total += roll;
    }
    lblResult.Text = text + Environment.NewLine + $"Součet: {total}";
}` },
});

add({ id: 'sk-rada', c: ['komponenty', 'udalosti', 'kolekce', 'retezce'], cx: () => ['metody'], d: 2, t: 'Řada čísel z TextBoxu',
  p: { sep: [',', ';'] },
  z: p => `Uživatel napíše do TextBoxu čísla oddělená znakem <code>${p.sep}</code> (např. <code>4${p.sep} 8${p.sep} 15${p.sep} 16</code>). Tlačítko „Načíst“ je rozdělí (<code>Split</code>), převede do <code>List&lt;int&gt;</code> a neplatné hodnoty přeskočí. RadioButtony volí operaci – výpis hodnot, součet, maximum a minimum, počet sudých a lichých – a tlačítko „Vyhodnoť“ ji provede. Každá operace je vlastní metoda, která vrátí text pro Label. Bez načtených čísel aplikace upozorní.`,
  wf: { controls: () => [['TextBox', 'txtNumbers', ''], ['Button', 'btnLoad / btnWork', ''], ['RadioButton', 'radList / radSum / radMinMax / radEvenOdd', 'první Checked = true'], ['Label', 'lblResult', '']],
    body: p => `private List<int> numbers = new List<int>();

private void btnLoad_Click(object sender, EventArgs e)
{
    numbers.Clear();
    foreach (string part in txtNumbers.Text.Split('${p.sep}'))
    {
        if (int.TryParse(part.Trim(), out int n))
            numbers.Add(n);
    }
    lblResult.Text = $"Načteno čísel: {numbers.Count}";
}

private string ListValues()
{
    return string.Join(", ", numbers);
}

private string Sum()
{
    return $"Součet: {numbers.Sum()}";
}

private string MinMax()
{
    return $"Maximum: {numbers.Max()}, minimum: {numbers.Min()}";
}

private string EvenOdd()
{
    int even = numbers.Count(n => n % 2 == 0);
    return $"Sudých: {even}, lichých: {numbers.Count - even}";
}

private void btnWork_Click(object sender, EventArgs e)
{
    if (numbers.Count == 0)
    {
        lblResult.Text = "Nejdřív načti čísla.";
        return;
    }
    if (radList.Checked)
        lblResult.Text = ListValues();
    else if (radSum.Checked)
        lblResult.Text = Sum();
    else if (radMinMax.Checked)
        lblResult.Text = MinMax();
    else
        lblResult.Text = EvenOdd();
}` },
});

add({ id: 'sk-motogp', c: ['komponenty', 'udalosti', 'tridy', 'kolekce'], cx: () => ['preddef', 'podminky'], d: 3, t: 'Závod MotoGP',
  p: { laps: [5, 10, 20] },
  z: p => `Třída <code>Rider</code> má jméno, startovní číslo, nejrychlejší a nejpomalejší možný čas kola v sekundách a metodu <code>Race(int laps)</code>, která vrátí celkový čas – každé kolo trvá náhodně mezi nejrychlejším a nejpomalejším časem. Formulář přidává jezdce do ListBoxu (startovní číslo musí být unikátní a nejrychlejší čas menší než nejpomalejší). Tlačítko „Start“ odjede závod na ${p.laps} kol a vypíše pořadí s časy ve tvaru <code>m:ss</code> a vítěze.`,
  ty: () => 'class Rider\n{\n    private static Random rnd = new Random();\n    public string Name { get; }\n    public int Number { get; }\n    public int Fastest { get; }\n    public int Slowest { get; }\n    public int Time { get; private set; }\n\n    public Rider(string name, int number, int fastest, int slowest)\n    {\n        Name = name;\n        Number = number;\n        Fastest = fastest;\n        Slowest = slowest;\n    }\n\n    public int Race(int laps)\n    {\n        Time = 0;\n        for (int i = 0; i < laps; i++)\n            Time += rnd.Next(Fastest, Slowest + 1);\n        return Time;\n    }\n\n    public override string ToString()\n    {\n        return $"#{Number} {Name}";\n    }\n}',
  wf: { controls: () => [['TextBox', 'txtName', ''], ['NumericUpDown', 'numNumber / numFastest / numSlowest', 'časy v sekundách'], ['Button', 'btnAddRider / btnStart', ''], ['ListBox', 'lstRiders', ''], ['TextBox', 'txtResults', 'Multiline = true']],
    body: p => `private List<Rider> riders = new List<Rider>();

private string FormatTime(int seconds)
{
    return $"{seconds / 60}:{seconds % 60:D2}";
}

private void btnAddRider_Click(object sender, EventArgs e)
{
    int number = (int)numNumber.Value;
    int fastest = (int)numFastest.Value, slowest = (int)numSlowest.Value;
    if (txtName.Text.Trim() == "" || fastest >= slowest)
    {
        MessageBox.Show("Vyplň jméno a nejrychlejší čas menší než nejpomalejší.");
        return;
    }
    if (riders.Exists(r => r.Number == number))
    {
        MessageBox.Show("Startovní číslo je obsazené.");
        return;
    }
    Rider rider = new Rider(txtName.Text.Trim(), number, fastest, slowest);
    riders.Add(rider);
    lstRiders.Items.Add(rider);
    txtName.Clear();
}

private void btnStart_Click(object sender, EventArgs e)
{
    if (riders.Count < 2)
    {
        MessageBox.Show("Do závodu potřebuješ aspoň dva jezdce.");
        return;
    }
    foreach (Rider rider in riders)
        rider.Race(${p.laps});
    List<Rider> order = riders.OrderBy(r => r.Time).ToList();
    txtResults.Clear();
    for (int i = 0; i < order.Count; i++)
        txtResults.AppendText($"{i + 1}. {order[i]} – {FormatTime(order[i].Time)}" + Environment.NewLine);
    MessageBox.Show($"Vítěz závodu: {order[0]}");
}` },
});

add({ id: 'sk-kinosal', c: ['komponenty', 'udalosti', 'pole'], cx: () => ['cykly'], d: 3, t: 'Kinosál z Labelů',
  p: { rows: [5, 6], seats: [8, 10] },
  z: p => `Tlačítko „Vytvořit sál“ vygeneruje v kódu ${p.rows} řad po ${p.seats} sedadlech jako Labely (velikost 30×30, zelené pozadí, text např. <code>A1</code>) a nad ně Label s nápisem „plátno“. Všechna sedadla sdílí jeden handler <code>Click</code>: kliknutí na volné sedadlo ho zarezervuje (zčervená), u obsazeného se ukáže MessageBox. Label pod sálem ukazuje počet volných míst. Obsazenost drž v poli <code>bool[,]</code>.`,
  wf: { controls: () => [['Button', 'btnCreate', 'Text = "Vytvořit sál"'], ['Label', 'lblFree', '']],
    body: p => `private const int Rows = ${p.rows}, Seats = ${p.seats};
private bool[,] taken = new bool[Rows, Seats];

private void btnCreate_Click(object sender, EventArgs e)
{
    Label screen = new Label();
    screen.Text = "plátno";
    screen.TextAlign = ContentAlignment.MiddleCenter;
    screen.BackColor = Color.LightGray;
    screen.Location = new Point(20, 50);
    screen.Size = new Size(Seats * 35 - 5, 25);
    Controls.Add(screen);
    for (int r = 0; r < Rows; r++)
    {
        for (int s = 0; s < Seats; s++)
        {
            Label seat = new Label();
            seat.Text = $"{(char)('A' + r)}{s + 1}";
            seat.Tag = new Point(r, s);
            seat.Size = new Size(30, 30);
            seat.Location = new Point(20 + s * 35, 90 + r * 35);
            seat.BackColor = Color.LightGreen;
            seat.TextAlign = ContentAlignment.MiddleCenter;
            seat.Click += Seat_Click;
            Controls.Add(seat);
        }
    }
    btnCreate.Enabled = false;
    ShowFree();
}

private void Seat_Click(object sender, EventArgs e)
{
    Label seat = (Label)sender;
    Point position = (Point)seat.Tag;
    if (taken[position.X, position.Y])
    {
        MessageBox.Show($"Sedadlo {seat.Text} je obsazené.");
        return;
    }
    taken[position.X, position.Y] = true;
    seat.BackColor = Color.LightCoral;
    ShowFree();
}

private void ShowFree()
{
    int free = 0;
    foreach (bool t in taken)
    {
        if (!t)
            free++;
    }
    lblFree.Text = $"Volná místa: {free}";
}` },
});

add({ id: 'sk-opakuj', c: ['komponenty', 'udalosti', 'cykly'], cx: () => ['retezce'], d: 1, t: 'Opakovaný výpis textu',
  p: {},
  z: () => 'Formulář s TextBoxem pro text, NumericUpDown pro počet opakování a dvěma tlačítky. Obě vypíšou text do víceřádkového TextBoxu tolikrát, kolikrát zadá uživatel, každé na nový řádek s pořadovým číslem – jedno tlačítko cyklem <code>for</code>, druhé cyklem <code>while</code>. Za posledním opakováním je tečka, za ostatními čárka.',
  wf: { controls: () => [['TextBox', 'txtText', ''], ['NumericUpDown', 'numCount', 'Minimum = 1, Maximum = 50'], ['Button', 'btnFor', 'Text = "Cyklus for"'], ['Button', 'btnWhile', 'Text = "Cyklus while"'], ['TextBox', 'txtOutput', 'Multiline = true, ScrollBars = Vertical']],
    body: () => `private string Line(int i, int count)
{
    return $"{i + 1}. {txtText.Text}" + (i == count - 1 ? "." : ",") + Environment.NewLine;
}

private void btnFor_Click(object sender, EventArgs e)
{
    int count = (int)numCount.Value;
    txtOutput.Clear();
    for (int i = 0; i < count; i++)
        txtOutput.AppendText(Line(i, count));
}

private void btnWhile_Click(object sender, EventArgs e)
{
    int count = (int)numCount.Value;
    txtOutput.Clear();
    int i = 0;
    while (i < count)
    {
        txtOutput.AppendText(Line(i, count));
        i++;
    }
}` },
});

add({ id: 'sk-pole', c: ['komponenty', 'udalosti', 'pole', 'preddef'], cx: () => ['podminky'], d: 2, t: 'Generované pole a tlačítka',
  p: { max: [20, 30] },
  z: p => `Uživatel zadá do TextBoxů velikost pole (2–${p.max}), minimum a maximum. Tlačítko „Vygenerovat“ vytvoří pole náhodných celých čísel v rozsahu (když je minimum větší než maximum, prohodí je i v TextBoxech) a vypíše ho. Tlačítka „Součet“, „Součin“ a „Max a min“ jsou neaktivní (<code>Enabled = false</code>), dokud pole neexistuje. Neplatný vstup ohlas.`,
  wf: { controls: () => [['TextBox', 'txtSize / txtMin / txtMax', ''], ['Button', 'btnGenerate', 'Text = "Vygenerovat"'], ['Button', 'btnSum / btnProduct / btnMaxMin', 'Enabled = false'], ['Label', 'lblArray / lblResult', '']],
    body: p => `private int[] numbers;
private Random rnd = new Random();

private void btnGenerate_Click(object sender, EventArgs e)
{
    if (!int.TryParse(txtSize.Text, out int size) || !int.TryParse(txtMin.Text, out int min) || !int.TryParse(txtMax.Text, out int max) || size < 2 || size > ${p.max})
    {
        MessageBox.Show("Velikost musí být 2–${p.max} a minimum i maximum celá čísla.");
        return;
    }
    if (min > max)
    {
        (min, max) = (max, min);
        txtMin.Text = min.ToString();
        txtMax.Text = max.ToString();
    }
    numbers = new int[size];
    for (int i = 0; i < size; i++)
        numbers[i] = rnd.Next(min, max + 1);
    lblArray.Text = string.Join(", ", numbers);
    btnSum.Enabled = btnProduct.Enabled = btnMaxMin.Enabled = true;
}

private void btnSum_Click(object sender, EventArgs e)
{
    int sum = 0;
    foreach (int n in numbers)
        sum += n;
    lblResult.Text = $"Součet: {sum}";
}

private void btnProduct_Click(object sender, EventArgs e)
{
    long product = 1;
    foreach (int n in numbers)
        product *= n;
    lblResult.Text = $"Součin: {product}";
}

private void btnMaxMin_Click(object sender, EventArgs e)
{
    int max = numbers[0], min = numbers[0];
    foreach (int n in numbers)
    {
        if (n > max) max = n;
        if (n < min) min = n;
    }
    lblResult.Text = $"Max: {max}, min: {min}";
}` },
});

add({ id: 'sk-volby', c: ['komponenty', 'udalosti', 'grafika'], cx: () => ['timer'], d: 3, t: 'Volby se sloupcovým grafem',
  p: { cand: [['Novák', 'Svobodová', 'Dvořák'], ['Modří', 'Zelení', 'Oranžoví']] },
  z: p => `Formulář na hlasování pro tři kandidáty (${p.cand.join(', ')}) – RadioButtony a tlačítko „Hlasovat“. Hlasy počítej v poli <code>int[3]</code>. Na Panelu v události <code>Paint</code> kresli sloupcový graf: výška sloupce odpovídá podílu hlasů (100 % = výška panelu), nad sloupcem je procento a pod ním jméno. CheckBox „Náhodné hlasy“ zapne Timer, který každých 200 ms přidá náhodný hlas.`,
  wf: { controls: () => [['RadioButton', 'radA / radB / radC', 'texty kandidátů'], ['Button', 'btnVote', 'Text = "Hlasovat"'], ['CheckBox', 'chkRandom', 'Text = "Náhodné hlasy"'], ['Timer', 'tmrVote', 'Interval = 200'], ['Panel', 'pnlChart', 'BackColor = White']],
    body: p => `private string[] names = { ${p.cand.map(x => `"${x}"`).join(', ')} };
private int[] votes = new int[3];
private Random rnd = new Random();
private Brush[] brushes = { Brushes.SteelBlue, Brushes.SeaGreen, Brushes.DarkOrange };

private void btnVote_Click(object sender, EventArgs e)
{
    if (radA.Checked) votes[0]++;
    else if (radB.Checked) votes[1]++;
    else if (radC.Checked) votes[2]++;
    pnlChart.Invalidate();
}

private void chkRandom_CheckedChanged(object sender, EventArgs e)
{
    tmrVote.Enabled = chkRandom.Checked;
}

private void tmrVote_Tick(object sender, EventArgs e)
{
    int index = rnd.Next(3);
    votes[index]++;
    pnlChart.Invalidate();
}

private void pnlChart_Paint(object sender, PaintEventArgs e)
{
    int total = votes.Sum();
    if (total == 0)
        return;
    int width = pnlChart.Width / 5, bottom = pnlChart.Height - 20;
    for (int i = 0; i < 3; i++)
    {
        double share = (double)votes[i] / total;
        int height = (int)((bottom - 20) * share);
        int x = width / 2 + i * (width + width / 2);
        e.Graphics.FillRectangle(brushes[i], x, bottom - height, width, height);
        e.Graphics.DrawString($"{share * 100:F0} %", Font, Brushes.Black, x, bottom - height - 16);
        e.Graphics.DrawString(names[i], Font, Brushes.Black, x, bottom + 2);
    }
}` },
});

add({ id: 'sk-trojuhelnik', c: ['komponenty', 'udalosti', 'podminky'], cx: () => ['preddef'], d: 2, t: 'Trojúhelník: platnost, obvod a obsah',
  p: {},
  z: () => 'Formulář se třemi TextBoxy pro strany a tlačítky „Ověř“, „Obvod“ a „Obsah“. „Ověř“ zkontroluje, že jsou to kladná čísla a platí trojúhelníková nerovnost, a obarví Label zeleně „Platný vstup“, nebo červeně „Neplatný vstup“. Obvod a obsah (Heronův vzorec, <code>Math.Sqrt</code>) se počítají jen pro platný trojúhelník – načtení a ověření dej do jedné metody, kterou použijí všechna tři tlačítka.',
  wf: { controls: () => [['TextBox', 'txtA / txtB / txtC', ''], ['Button', 'btnCheck / btnPerimeter / btnArea', ''], ['Label', 'lblStatus / lblResult', '']],
    body: () => `private bool ReadTriangle(out double a, out double b, out double c)
{
    a = b = c = 0;
    bool ok = double.TryParse(txtA.Text, out a) && double.TryParse(txtB.Text, out b) && double.TryParse(txtC.Text, out c);
    ok = ok && a > 0 && b > 0 && c > 0 && a + b > c && a + c > b && b + c > a;
    lblStatus.Text = ok ? "Platný vstup" : "Neplatný vstup";
    lblStatus.BackColor = ok ? Color.LightGreen : Color.LightCoral;
    return ok;
}

private void btnCheck_Click(object sender, EventArgs e)
{
    ReadTriangle(out _, out _, out _);
}

private void btnPerimeter_Click(object sender, EventArgs e)
{
    if (ReadTriangle(out double a, out double b, out double c))
        lblResult.Text = $"Obvod: {a + b + c:F2}";
}

private void btnArea_Click(object sender, EventArgs e)
{
    if (ReadTriangle(out double a, out double b, out double c))
    {
        double s = (a + b + c) / 2;
        lblResult.Text = $"Obsah: {Math.Sqrt(s * (s - a) * (s - b) * (s - c)):F2}";
    }
}` },
});

add({ id: 'sk-logika', c: ['komponenty', 'udalosti', 'operatory'], cx: () => ['podminky'], d: 2, t: 'Pravdivostní tabulka',
  p: {},
  z: () => 'Formulář s ComboBoxem operací (A AND B, A OR B, A XOR B, NOT A, A ⇒ B, A ⇔ B) a tlačítkem „Spočítej“. Výsledek je pravdivostní tabulka pro všechny čtyři kombinace A a B (false/false, false/true, true/false, true/true) ve víceřádkovém TextBoxu. Operace vyhodnoť jednou metodou se <code>switch</code>; implikace A ⇒ B je <code>!a || b</code>.',
  wf: { controls: () => [['ComboBox', 'cmbOperation', 'DropDownStyle = DropDownList'], ['Button', 'btnCompute', 'Text = "Spočítej"'], ['TextBox', 'txtTable', 'Multiline = true, Font = Consolas']],
    body: () => `private void Form1_Load(object sender, EventArgs e)
{
    cmbOperation.Items.AddRange(new object[] { "A AND B", "A OR B", "A XOR B", "NOT A", "A ⇒ B", "A ⇔ B" });
    cmbOperation.SelectedIndex = 0;
}

private bool Evaluate(string operation, bool a, bool b)
{
    switch (operation)
    {
        case "A AND B":
            return a && b;
        case "A OR B":
            return a || b;
        case "A XOR B":
            return a ^ b;
        case "NOT A":
            return !a;
        case "A ⇒ B":
            return !a || b;
        default:
            return a == b;
    }
}

private void btnCompute_Click(object sender, EventArgs e)
{
    string operation = cmbOperation.Text;
    bool[] values = { false, true };
    txtTable.Text = $"A\\tB\\t{operation}" + Environment.NewLine;
    foreach (bool a in values)
    {
        foreach (bool b in values)
            txtTable.AppendText($"{a}\\t{b}\\t{Evaluate(operation, a, b)}" + Environment.NewLine);
    }
}` },
});

add({ id: 'sk-analyza', c: ['komponenty', 'udalosti', 'metody', 'cykly'], cx: () => ['podminky'], d: 2, t: 'Analýza čísla ve formuláři',
  p: {},
  z: () => 'Uživatel zadá celé číslo a tlačítko „Analyzuj“ vypíše do Labelu všechny jeho vlastnosti: kladné / záporné / nula, sudé / liché, prvočíslo, dokonalé číslo (součet dělitelů menších než ono se mu rovná) a seznam kladných dělitelů. Každou vlastnost zjisti vlastní metodou (např. <code>bool IsPrime(int n)</code>). Text místo čísla ohlas.',
  wf: { controls: () => [['TextBox', 'txtNumber', ''], ['Button', 'btnAnalyze', 'Text = "Analyzuj"'], ['Label', 'lblResult', 'AutoSize = false']],
    body: () => `private List<int> Divisors(int n)
{
    List<int> result = new List<int>();
    for (int i = 1; i <= Math.Abs(n); i++)
    {
        if (n % i == 0)
            result.Add(i);
    }
    return result;
}

private bool IsPrime(int n)
{
    return n > 1 && Divisors(n).Count == 2;
}

private bool IsPerfect(int n)
{
    return n > 0 && Divisors(n).Sum() - n == n;
}

private void btnAnalyze_Click(object sender, EventArgs e)
{
    if (!int.TryParse(txtNumber.Text, out int n))
    {
        MessageBox.Show("Zadej celé číslo.");
        return;
    }
    string text = n > 0 ? "kladné" : n < 0 ? "záporné" : "nula";
    text += n % 2 == 0 ? ", sudé" : ", liché";
    if (IsPrime(n)) text += ", prvočíslo";
    if (IsPerfect(n)) text += ", dokonalé číslo";
    lblResult.Text = text + Environment.NewLine + "Dělitelé: " + string.Join(", ", Divisors(n));
}` },
});

add({ id: 'sk-navadeni', c: ['komponenty', 'udalosti', 'grafika', 'timer'], d: 3, t: 'Kulička jede za kliknutím',
  p: { sp: [3, 5] },
  z: p => `Na Panelu je kulička (kruh o průměru 20). Kliknutím myší (<code>MouseDown</code>) nastavíš cíl a kulička k němu začne plynule jet – Timer (Interval 20 ms) ji každý tik posune o ${p.sp} px směrem k cíli (směr spočítej ze vzdálenosti dx, dy a <code>Math.Sqrt</code>). V cíli se Timer zastaví. Do Labelu vypiš souřadnice posledního kliknutí.`,
  wf: { controls: () => [['Panel', 'pnlArea', 'BackColor = White'], ['Timer', 'tmrMove', 'Interval = 20'], ['Label', 'lblInfo', '']],
    body: p => `private float x = 50, y = 50;
private Point target;

private void pnlArea_MouseDown(object sender, MouseEventArgs e)
{
    target = e.Location;
    lblInfo.Text = $"Cíl [{e.X}, {e.Y}]";
    tmrMove.Start();
}

private void tmrMove_Tick(object sender, EventArgs e)
{
    float dx = target.X - x, dy = target.Y - y;
    float distance = (float)Math.Sqrt(dx * dx + dy * dy);
    if (distance <= ${p.sp})
    {
        x = target.X;
        y = target.Y;
        tmrMove.Stop();
    }
    else
    {
        x += dx / distance * ${p.sp};
        y += dy / distance * ${p.sp};
    }
    pnlArea.Invalidate();
}

private void pnlArea_Paint(object sender, PaintEventArgs e)
{
    e.Graphics.FillEllipse(Brushes.Crimson, x - 10, y - 10, 20, 20);
}` },
});

add({ id: 'sk-histogram', c: ['komponenty', 'udalosti', 'pole', 'grafika'], cx: () => ['preddef'], d: 3, t: 'Histogram četností',
  p: { max: [6, 10] },
  z: p => `Uživatel zadá počet hodnot (1–500) a tlačítko vygeneruje tolik náhodných čísel 1–${p.max}. Spočítej četnost každého čísla do pole <code>int[${p.max}]</code> (index = číslo − 1), vypiš ji do Labelu (např. <code>[3]: 12×</code>) i nejčetnější číslo. Na Panelu v <code>Paint</code> nakresli histogram – sloupce, kde nejčetnější hodnota má výšku panelu.`,
  wf: { controls: () => [['NumericUpDown', 'numCount', 'Minimum = 1, Maximum = 500'], ['Button', 'btnGenerate', 'Text = "Vygenerovat"'], ['Label', 'lblCounts', ''], ['Panel', 'pnlHistogram', 'BackColor = White']],
    body: p => `private int[] counts = new int[${p.max}];
private Random rnd = new Random();

private void btnGenerate_Click(object sender, EventArgs e)
{
    counts = new int[${p.max}];
    for (int i = 0; i < (int)numCount.Value; i++)
        counts[rnd.Next(1, ${p.max + 1}) - 1]++;
    string text = "";
    int best = 0;
    for (int i = 0; i < counts.Length; i++)
    {
        text += $"[{i + 1}]: {counts[i]}×  ";
        if (counts[i] > counts[best])
            best = i;
    }
    lblCounts.Text = text + Environment.NewLine + $"Nejčetnější číslo: {best + 1}";
    pnlHistogram.Invalidate();
}

private void pnlHistogram_Paint(object sender, PaintEventArgs e)
{
    int max = counts.Max();
    if (max == 0)
        return;
    int width = pnlHistogram.Width / counts.Length;
    for (int i = 0; i < counts.Length; i++)
    {
        int height = counts[i] * (pnlHistogram.Height - 5) / max;
        e.Graphics.FillRectangle(Brushes.SteelBlue, i * width + 2, pnlHistogram.Height - height, width - 4, height);
    }
}` },
});
