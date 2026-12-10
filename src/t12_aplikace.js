// ===================== VĚTŠÍ APLIKACE: seznam + menu (konzole) / tlačítka (WinForms) =====================
// Každá aplikace je ve dvou podobách: konzolová s menu ve switch-case a WinForms s tlačítky.
const APPZ = (intro, menu, ext, sample) => `${intro}<ul class="menu">${menu.map(x => `<li>${x}</li>`).join('')}</ul>Při jiné volbě vypište „Neplatná volba“.<h4>Rozšíření</h4><ul>${ext.map(x => `<li>${x}</li>`).join('')}</ul><details class="sample"><summary>Ukázka možného výstupu</summary><pre class="out">${sample}</pre></details>`;
const WINZ = (intro, items, ext) => `${intro}<ul>${items.map(x => `<li>${x}</li>`).join('')}</ul><h4>Rozšíření</h4><ul>${ext.map(x => `<li>${x}</li>`).join('')}</ul>`;
const MENU = items => items.map(x => `    @out "${x}"`).join('\n');
const messy = (a, sep) => a.map((x, i) => [x, ` ${x}`, `${x} `, `  ${x}`][i % 4]).join(sep);
// pomocná metoda: index v seznamu bez ohledu na velikost písmen
const IDX = `static int FindIndex(List<string> list, string text)
{
    for (int i = 0; i < list.Count; i++)
    {
        if (list[i].ToLower() == text.ToLower())
            return i;
    }
    return -1;
}`;
const IDXW = IDX.replace('static int', 'private int');

// ---------------------------------------------------------------- 1) střelci Dynama
NE({ id: 'n-app-strelci', c: ['kolekce', 'retezce', 'podminky', 'cykly'], cx: () => ['metody', 'linq'], d: 3, t: 'Aplikace: střelci Dynama',
  p: { sep: [',', ';'] }, dv: (p, r) => ({ pl: r.shuffle(PLAYERS).slice(0, 5) }),
  z: p => APPZ(`Trenér si chce během zápasů zapisovat střelce Dynama. Po spuštění uživatel zadá na jeden řádek příjmení hráčů oddělená znakem <code>${p.sep}</code> (např. <code>${messy(p.pl.slice(0, 4), p.sep)}</code>). Ulož je do <code>Dictionary&lt;string, int&gt;</code> (příjmení → počet gólů, na začátku 0). Mezery kolem jmen odstraň metodou <code>Trim()</code>, prázdné položky a jména, která už ve slovníku jsou, vynech. Pak opakovaně zobrazuj menu, dokud uživatel nezvolí konec. Volbu zpracuj konstrukcí <code>switch</code>.`,
    ['<b>1 – Soupiska:</b> vypiš hráče s pořadovým číslem a počtem gólů a celkový počet hráčů.', '<b>2 – Přidat hráče:</b> načti příjmení a přidej ho. Pokud už na soupisce je (bez ohledu na velikost písmen), nepřidávej ho a upozorni uživatele.', '<b>3 – Gól:</b> načti příjmení střelce (velikost písmen nevadí). Když na soupisce není, vypiš „Hráč není na soupisce“, jinak mu přičti gól.', '<b>4 – Tabulka střelců:</b> vypiš hráče, kteří dali gól, seřazené podle počtu gólů sestupně (při shodě abecedně).', '<b>0 – Konec</b>'],
    ['Volba <b>5 – Hledat:</b> uživatel zadá část jména (např. „sed“ najde Sedlák) a aplikace vypíše všechny shody, bez ohledu na velikost písmen.', 'Volba <b>6 – Statistika:</b> celkový počet gólů, průměr gólů na hráče zaokrouhlený na jedno desetinné místo a počet hráčů bez gólu.', 'Každý gól ukládej do <code>List&lt;string&gt;</code>. Po ukončení vypiš průběh gólů od posledního po první.'],
    `Zadejte hráče oddělené znakem ${p.sep}: ${messy(p.pl.slice(0, 4), p.sep)}\nNačteno hráčů: 4\n\n--- MENU ---\n1 - Soupiska\n2 - Přidat hráče\n3 - Gól\n4 - Tabulka střelců\n5 - Hledat\n6 - Statistika\n0 - Konec\nVolba: 2\nPříjmení: ${p.pl[1].toLowerCase()}\nHráč ${p.pl[1].toLowerCase()} už na soupisce je.\n\nVolba: 3\nStřelec: ${p.pl[2].toLowerCase()}\nGól! ${p.pl[2]} má 1 g.\n\nVolba: 3\nStřelec: Novák\nHráč není na soupisce.\n\nVolba: 4\n1. ${p.pl[2]} – 1\n\nVolba: 7\nNeplatná volba\n\nVolba: 0\nPrůběh gólů od posledního:\n1. ${p.pl[2]}\nKonec programu.`),
  m: () => `static string? FindPlayer(Dictionary<string, int> goals, string name)
{
    foreach (string key in goals.Keys)
    {
        if (key.ToLower() == name.ToLower())
            return key;
    }
    return null;
}`,
  k: p => `Dictionary<string, int> goals = new Dictionary<string, int>();
List<string> log = new List<string>();
string input;
@askstring input "Zadejte hráče oddělené znakem ${p.sep}"
foreach (string part in input.Split('${p.sep}'))
{
    string name = part.Trim();
    if (name != "" && FindPlayer(goals, name) == null)
        goals[name] = 0;
}
@out $"Načteno hráčů: {goals.Count}"
bool running = true;
while (running)
{
    @out
    @out "--- MENU ---"
${MENU(['1 - Soupiska', '2 - Přidat hráče', '3 - Gól', '4 - Tabulka střelců', '5 - Hledat', '6 - Statistika', '0 - Konec'])}
    string choice;
    @askstring choice "Volba"
    switch (choice.Trim())
    {
        case "1":
            int order = 1;
            foreach (var pair in goals)
            {
                @out $"{order}. {pair.Key} ({pair.Value} g.)"
                order++;
            }
            @out $"Celkem hráčů: {goals.Count}"
            break;
        case "2":
            string newName;
            @askstring newName "Příjmení"
            newName = newName.Trim();
            if (newName == "")
            {
                @out "Prázdné jméno nejde přidat."
            }
            else if (FindPlayer(goals, newName) != null)
            {
                @out $"Hráč {newName} už na soupisce je."
            }
            else
            {
                goals[newName] = 0;
                @out $"Přidán hráč {newName}."
            }
            break;
        case "3":
            string scorer;
            @askstring scorer "Střelec"
            string? key = FindPlayer(goals, scorer.Trim());
            if (key == null)
            {
                @out "Hráč není na soupisce."
            }
            else
            {
                goals[key]++;
                log.Add(key);
                @out $"Gól! {key} má {goals[key]} g."
            }
            break;
        case "4":
            int rank = 1;
            foreach (var pair in goals.Where(g => g.Value > 0).OrderByDescending(g => g.Value).ThenBy(g => g.Key))
            {
                @out $"{rank}. {pair.Key} – {pair.Value}"
                rank++;
            }
            if (rank == 1)
            {
                @out "Zatím nikdo neskóroval."
            }
            break;
        case "5":
            string search;
            @askstring search "Hledaný text"
            bool found = false;
            foreach (string player in goals.Keys)
            {
                if (player.ToLower().Contains(search.Trim().ToLower()))
                {
                    @out $"{player} ({goals[player]} g.)"
                    found = true;
                }
            }
            if (!found)
            {
                @out "Nic nenalezeno."
            }
            break;
        case "6":
            int total = goals.Values.Sum();
            double average = goals.Count == 0 ? 0 : (double)total / goals.Count;
            int withoutGoal = goals.Values.Count(g => g == 0);
            @out $"Gólů celkem: {total}"
            @out $"Průměr na hráče: {average:F1}"
            @out $"Bez gólu: {withoutGoal}"
            break;
        case "0":
            running = false;
            break;
        default:
            @out "Neplatná volba"
            break;
    }
}
@out "Průběh gólů od posledního:"
for (int i = log.Count - 1; i >= 0; i--)
{
    @out $"{log.Count - i}. {log[i]}"
}
@out "Konec programu."`,
});

add({ id: 'w-app-strelci', c: ['komponenty', 'udalosti', 'kolekce'], cx: () => ['retezce', 'podminky', 'linq'], d: 3, ne: 1, t: 'Aplikace: střelci Dynama (formulář)',
  p: { sep: [',', ';'] }, dv: (p, r) => ({ pl: r.shuffle(PLAYERS).slice(0, 4) }),
  z: p => WINZ(`Trenér si chce během zápasů klikáním zapisovat střelce Dynama. Data drž ve formuláři jako pole třídy: <code>Dictionary&lt;string, int&gt;</code> (příjmení → góly) a <code>List&lt;string&gt;</code> s průběhem gólů. ListBox se soupiskou se po každé změně obnoví metodou <code>RefreshList()</code>.`,
    [`<b>Načíst:</b> z TextBoxu přečti příjmení oddělená znakem <code>${p.sep}</code> (např. <code>${messy(p.pl, p.sep)}</code>), ořízni je <code>Trim()</code>, prázdná a duplicitní vynech.`, '<b>Přidat hráče:</b> jméno z druhého TextBoxu. Když už na soupisce je (bez ohledu na velikost písmen), ukaž upozornění v Labelu.', '<b>Gól:</b> přičte gól hráči vybranému v ListBoxu. Když není nic vybráno, upozorni.', '<b>Tabulka:</b> ListBox seřaď podle gólů sestupně (při shodě abecedně) – hráče bez gólu vynech.'],
    ['<b>Hledat:</b> označ v ListBoxu prvního hráče, jehož jméno obsahuje zadaný text (bez ohledu na velikost písmen).', '<b>Statistika:</b> do Labelu napiš celkový počet gólů, průměr na hráče (1 desetinné místo) a počet hráčů bez gólu.', 'Druhý ListBox ukazuje průběh gólů – nejnovější nahoře.']),
  wf: { controls: () => [['TextBox', 'textBoxNames', 'jména oddělená oddělovačem'], ['Button', 'buttonLoad', 'Text = "Načíst"'], ['TextBox', 'textBoxName', 'jedno jméno / hledaný text'], ['Button', 'buttonAdd / buttonGoal / buttonTable / buttonSearch / buttonStats', 'Text = "Přidat" / "Gól" / "Tabulka" / "Hledat" / "Statistika"'], ['ListBox', 'listBoxPlayers', ''], ['ListBox', 'listBoxLog', 'průběh gólů'], ['Label', 'labelInfo', 'hlášky']],
    body: p => `private Dictionary<string, int> goals = new Dictionary<string, int>();
private List<string> log = new List<string>();

private string? FindPlayer(string name)
{
    foreach (string key in goals.Keys)
    {
        if (key.ToLower() == name.ToLower())
            return key;
    }
    return null;
}

private void RefreshList(IEnumerable<KeyValuePair<string, int>> rows)
{
    listBoxPlayers.Items.Clear();
    foreach (var pair in rows)
        listBoxPlayers.Items.Add($"{pair.Key} ({pair.Value} g.)");
}

private void buttonLoad_Click(object sender, EventArgs e)
{
    goals.Clear();
    foreach (string part in textBoxNames.Text.Split('${p.sep}'))
    {
        string name = part.Trim();
        if (name != "" && FindPlayer(name) == null)
            goals[name] = 0;
    }
    RefreshList(goals);
    labelInfo.Text = $"Načteno hráčů: {goals.Count}";
}

private void buttonAdd_Click(object sender, EventArgs e)
{
    string name = textBoxName.Text.Trim();
    if (name == "")
        labelInfo.Text = "Zadej jméno.";
    else if (FindPlayer(name) != null)
        labelInfo.Text = $"Hráč {name} už na soupisce je.";
    else
    {
        goals[name] = 0;
        RefreshList(goals);
        labelInfo.Text = $"Přidán hráč {name}.";
    }
}

private void buttonGoal_Click(object sender, EventArgs e)
{
    if (listBoxPlayers.SelectedItem == null)
    {
        labelInfo.Text = "Vyber střelce v seznamu.";
        return;
    }
    string row = listBoxPlayers.SelectedItem.ToString()!;
    string name = row.Substring(0, row.LastIndexOf(" ("));
    goals[name]++;
    log.Insert(0, name);
    listBoxLog.Items.Insert(0, $"{log.Count}. gól: {name}");
    RefreshList(goals);
    labelInfo.Text = $"Gól! {name} má {goals[name]} g.";
}

private void buttonTable_Click(object sender, EventArgs e)
{
    RefreshList(goals.Where(g => g.Value > 0).OrderByDescending(g => g.Value).ThenBy(g => g.Key));
}

private void buttonSearch_Click(object sender, EventArgs e)
{
    string text = textBoxName.Text.Trim().ToLower();
    for (int i = 0; i < listBoxPlayers.Items.Count; i++)
    {
        if (listBoxPlayers.Items[i].ToString()!.ToLower().Contains(text))
        {
            listBoxPlayers.SelectedIndex = i;
            return;
        }
    }
    labelInfo.Text = "Nic nenalezeno.";
}

private void buttonStats_Click(object sender, EventArgs e)
{
    int total = goals.Values.Sum();
    double average = goals.Count == 0 ? 0 : (double)total / goals.Count;
    int withoutGoal = goals.Values.Count(g => g == 0);
    labelInfo.Text = $"Gólů: {total}, průměr: {average:F1}, bez gólu: {withoutGoal}";
}` },
});

// ---------------------------------------------------------------- 2) nákupní seznam
const ITEMS = ['mléko 2', 'chleba', 'Máslo 3', 'jogurt 4', 'rohlíky 10', 'sýr', 'jablka 6'];
NE({ id: 'n-app-nakup', c: ['kolekce', 'retezce', 'podminky', 'cykly'], cx: () => ['metody', 'linq'], d: 3, t: 'Aplikace: nákupní seznam',
  p: { sep: [',', ';'] }, dv: (p, r) => ({ it: r.shuffle(ITEMS).slice(0, 4) }),
  z: p => APPZ(`Vytvořte aplikaci na nákupní seznam. Po spuštění uživatel zadá položky oddělené znakem <code>${p.sep}</code>, za názvem může být počet kusů (např. <code>${messy(p.it, p.sep)}</code>; bez počtu = 1 ks). Ulož je do <code>Dictionary&lt;string, int&gt;</code> (název → počet). Názvy ořízni <code>Trim()</code> a převeď na malá písmena, prázdné položky vynech a stejné položky sečti. Načítání jedné položky napiš jako metodu, protože ji použiješ i při přidávání. Pak opakovaně zobrazuj menu ve <code>switch</code>.`,
    ['<b>1 – Vypsat:</b> položky s pořadovým číslem a počtem kusů, nakonec počet položek a kusů celkem.', '<b>2 – Přidat:</b> načti „název [počet]“. Pokud položka v seznamu už je, počet se přičte a aplikace vypíše nový stav.', '<b>3 – Koupeno:</b> načti název; když v seznamu není, vypiš „Položka není v seznamu“, jinak ji odeber a přesuň do košíku.', '<b>4 – Seřadit:</b> vypiš seznam seřazený podle počtu kusů sestupně, při shodě abecedně.', '<b>0 – Konec</b>'],
    ['Volba <b>5 – Hledat:</b> vypiš všechny položky, které <i>začínají</i> zadaným textem (bez ohledu na velikost písmen).', 'Volba <b>6 – Statistika:</b> položka s nejvíce kusy a průměrný počet kusů na položku zaokrouhlený na jedno desetinné místo.', 'Košík (<code>List&lt;string&gt;</code>) vypiš po ukončení v pořadí, jak se nakupovalo, a k tomu, co zbylo nekoupené.'],
    `Zadejte položky: ${messy(p.it, p.sep)}\nNačteno položek: 4\n\n--- MENU ---\n1 - Vypsat\n2 - Přidat\n3 - Koupeno\n4 - Seřadit\n5 - Hledat\n6 - Statistika\n0 - Konec\nVolba: 2\nPoložka: ${p.it[0].split(' ')[0]} 2\n${p.it[0].split(' ')[0].toLowerCase()}: nově ${(+(p.it[0].split(' ')[1] || 1)) + 2} ks\n\nVolba: 3\nKoupená položka: ${p.it[1].split(' ')[0].toUpperCase()}\nDo košíku: ${p.it[1].split(' ')[0].toLowerCase()}\n\nVolba: 9\nNeplatná volba\n\nVolba: 0\nZbývá koupit: ...\nV košíku: ${p.it[1].split(' ')[0].toLowerCase()} (${p.it[1].split(' ')[1] || 1} ks)`),
  m: () => `static string AddItem(Dictionary<string, int> list, string text)
{
    string item = text.Trim().ToLower();
    if (item == "")
        return "";
    int count = 1;
    int space = item.LastIndexOf(' ');
    if (space > 0 && int.TryParse(item.Substring(space + 1), out int number))
    {
        count = number;
        item = item.Substring(0, space).Trim();
    }
    if (list.ContainsKey(item))
    {
        list[item] += count;
        return $"{item}: nově {list[item]} ks";
    }
    list[item] = count;
    return $"Přidáno: {item} ({count} ks)";
}`,
  k: p => `Dictionary<string, int> list = new Dictionary<string, int>();
List<string> basket = new List<string>();
string input;
@askstring input "Zadejte položky"
foreach (string part in input.Split('${p.sep}'))
    AddItem(list, part);
@out $"Načteno položek: {list.Count}"
bool running = true;
while (running)
{
    @out
    @out "--- MENU ---"
${MENU(['1 - Vypsat', '2 - Přidat', '3 - Koupeno', '4 - Seřadit', '5 - Hledat', '6 - Statistika', '0 - Konec'])}
    string choice;
    @askstring choice "Volba"
    switch (choice.Trim())
    {
        case "1":
            int order = 1, pieces = 0;
            foreach (var pair in list)
            {
                @out $"{order}. {pair.Key} – {pair.Value} ks"
                order++;
                pieces += pair.Value;
            }
            @out $"Položek: {list.Count}, kusů celkem: {pieces}"
            break;
        case "2":
            string text;
            @askstring text "Položka"
            string message = AddItem(list, text);
            @out message == "" ? "Prázdnou položku nejde přidat." : message
            break;
        case "3":
            string bought;
            @askstring bought "Koupená položka"
            bought = bought.Trim().ToLower();
            if (!list.ContainsKey(bought))
            {
                @out "Položka není v seznamu."
            }
            else
            {
                basket.Add($"{bought} ({list[bought]} ks)");
                list.Remove(bought);
                @out $"Do košíku: {bought}"
            }
            break;
        case "4":
            int rank = 1;
            foreach (var pair in list.OrderByDescending(x => x.Value).ThenBy(x => x.Key))
            {
                @out $"{rank}. {pair.Key} – {pair.Value} ks"
                rank++;
            }
            break;
        case "5":
            string start;
            @askstring start "Začátek názvu"
            foreach (string item in list.Keys)
            {
                if (item.StartsWith(start.Trim().ToLower()))
                {
                    @out $"{item} – {list[item]} ks"
                }
            }
            break;
        case "6":
            if (list.Count == 0)
            {
                @out "Seznam je prázdný."
            }
            else
            {
                var most = list.OrderByDescending(x => x.Value).First();
                @out $"Nejvíc kusů: {most.Key} ({most.Value} ks)"
                @out $"Průměr: {list.Values.Average():F1} ks na položku"
            }
            break;
        case "0":
            running = false;
            break;
        default:
            @out "Neplatná volba"
            break;
    }
}
if (list.Count == 0)
{
    @out "Vše nakoupeno!"
}
else
{
    @out "Zbývá koupit:"
    foreach (var pair in list)
    {
        @out $"- {pair.Key} ({pair.Value} ks)"
    }
}
@out "Košík v pořadí nákupu:"
foreach (string item in basket)
{
    @out $"- {item}"
}`,
});

add({ id: 'w-app-nakup', c: ['komponenty', 'udalosti', 'kolekce'], cx: () => ['retezce', 'podminky', 'linq'], d: 3, ne: 1, t: 'Aplikace: nákupní seznam (formulář)',
  p: { sep: [',', ';'] }, dv: (p, r) => ({ it: r.shuffle(ITEMS).slice(0, 4) }),
  z: p => WINZ(`Nákupní seznam ve formuláři. Položky drž v poli třídy <code>Dictionary&lt;string, int&gt;</code> (název malými písmeny → počet kusů), koupené v <code>List&lt;string&gt;</code>. Text „název [počet]“ zpracovává jedna metoda <code>AddItem</code> (bez počtu = 1 ks, stejné položky se sčítají).`,
    [`<b>Načíst:</b> z TextBoxu načti položky oddělené znakem <code>${p.sep}</code>, např. <code>${messy(p.it, p.sep)}</code>.`, '<b>Přidat:</b> položka z druhého TextBoxu; existující se navýší a Label ukáže nový stav.', '<b>Koupeno:</b> vybranou položku z ListBoxu přesuň do ListBoxu košíku. Bez výběru upozorni.', '<b>Seřadit:</b> seznam podle počtu kusů sestupně, při shodě abecedně.'],
    ['<b>Hledat:</b> v seznamu nech jen položky začínající zadaným textem (prázdný text = vše).', '<b>Statistika:</b> položka s nejvíce kusy a průměr kusů na položku (1 desetinné místo).', 'Když je seznam prázdný, Label ukáže „Vše nakoupeno!“.']),
  wf: { controls: () => [['TextBox', 'textBoxItems', 'položky'], ['Button', 'buttonLoad', 'Text = "Načíst"'], ['TextBox', 'textBoxItem', 'jedna položka / hledaný text'], ['Button', 'buttonAdd / buttonBought / buttonSort / buttonSearch / buttonStats', ''], ['ListBox', 'listBoxItems', ''], ['ListBox', 'listBoxBasket', 'košík'], ['Label', 'labelInfo', '']],
    body: p => `private Dictionary<string, int> list = new Dictionary<string, int>();

private string AddItem(string text)
{
    string item = text.Trim().ToLower();
    if (item == "")
        return "";
    int count = 1;
    int space = item.LastIndexOf(' ');
    if (space > 0 && int.TryParse(item.Substring(space + 1), out int number))
    {
        count = number;
        item = item.Substring(0, space).Trim();
    }
    if (list.ContainsKey(item))
    {
        list[item] += count;
        return $"{item}: nově {list[item]} ks";
    }
    list[item] = count;
    return $"Přidáno: {item} ({count} ks)";
}

private void ShowItems(IEnumerable<KeyValuePair<string, int>> rows)
{
    listBoxItems.Items.Clear();
    foreach (var pair in rows)
        listBoxItems.Items.Add($"{pair.Key} – {pair.Value} ks");
    if (list.Count == 0)
        labelInfo.Text = "Vše nakoupeno!";
}

private void buttonLoad_Click(object sender, EventArgs e)
{
    list.Clear();
    foreach (string part in textBoxItems.Text.Split('${p.sep}'))
        AddItem(part);
    ShowItems(list);
    labelInfo.Text = $"Načteno položek: {list.Count}";
}

private void buttonAdd_Click(object sender, EventArgs e)
{
    string message = AddItem(textBoxItem.Text);
    labelInfo.Text = message == "" ? "Prázdnou položku nejde přidat." : message;
    ShowItems(list);
}

private void buttonBought_Click(object sender, EventArgs e)
{
    if (listBoxItems.SelectedItem == null)
    {
        labelInfo.Text = "Vyber položku.";
        return;
    }
    string row = listBoxItems.SelectedItem.ToString()!;
    string item = row.Substring(0, row.LastIndexOf(" – "));
    listBoxBasket.Items.Add($"{item} ({list[item]} ks)");
    list.Remove(item);
    ShowItems(list);
}

private void buttonSort_Click(object sender, EventArgs e)
{
    ShowItems(list.OrderByDescending(x => x.Value).ThenBy(x => x.Key));
}

private void buttonSearch_Click(object sender, EventArgs e)
{
    string start = textBoxItem.Text.Trim().ToLower();
    ShowItems(list.Where(x => x.Key.StartsWith(start)));
}

private void buttonStats_Click(object sender, EventArgs e)
{
    if (list.Count == 0)
    {
        labelInfo.Text = "Seznam je prázdný.";
        return;
    }
    var most = list.OrderByDescending(x => x.Value).First();
    labelInfo.Text = $"Nejvíc kusů: {most.Key} ({most.Value}), průměr {list.Values.Average():F1} ks";
}` },
});

// ---------------------------------------------------------------- 3) losování týmů
const KIDS = ['Adam', 'Bára', 'Ondra', 'Tereza', 'Matěj', 'Klára', 'Vojta', 'Nela', 'Šimon', 'Eliška', 'Filip', 'Anna'];
NE({ id: 'n-app-tymy', c: ['kolekce', 'retezce', 'podminky', 'cykly', 'preddef'], cx: () => ['metody', 'pole'], d: 3, t: 'Aplikace: losování týmů',
  p: { k: [2, 3], sep: [',', ';'] }, dv: (p, r) => ({ n: r.shuffle(KIDS).slice(0, 6) }),
  z: p => APPZ(`Na turnaj ve florbale je potřeba rozlosovat hráče do ${p.k} týmů. Po spuštění uživatel zadá jména oddělená znakem <code>${p.sep}</code> (např. <code>${messy(p.n, p.sep)}</code>). Ulož je do <code>List&lt;string&gt;</code>, ořízni <code>Trim()</code>, prázdné položky a duplicity (bez ohledu na velikost písmen) vynech. Hledání jména napiš jako metodu, která vrátí index nebo −1. Pak opakovaně zobrazuj menu ve <code>switch</code>.`,
    ['<b>1 – Vypsat:</b> jména s pořadovým číslem a celkový počet.', '<b>2 – Přidat hráče:</b> pokud už v seznamu je, nepřidávej ho a informuj uživatele.', '<b>3 – Odebrat hráče:</b> bez ohledu na velikost písmen; když v seznamu není, upozorni.', `<b>4 – Rozlosovat:</b> když je hráčů méně než ${p.k}, vypiš upozornění. Jinak zamíchej kopii seznamu (Fisher–Yates s <code>Random</code>) a rozdávej hráče postupně do týmů 1, 2${p.k === 3 ? ', 3' : ''}, 1, 2… Vypiš týmy.`, '<b>0 – Konec</b>'],
    ['Volba <b>5 – Hledat:</b> vypiš, na kolikátém místě seznamu hráč je (petr = Petr).', `Volba <b>6 – Statistika:</b> kolik hráčů bude v jednotlivých týmech (když počet není dělitelný ${p.k}, některé týmy budou mít o jednoho víc) a nejdelší jméno.`, 'Každé losování ulož jako jeden řádek textu do druhého seznamu. Po ukončení vypiš historii losování od posledního po první.'],
    `Zadejte jména: ${messy(p.n, p.sep)}\nNačteno jmen: 6\n\n--- MENU ---\n1 - Vypsat\n2 - Přidat hráče\n3 - Odebrat hráče\n4 - Rozlosovat\n5 - Hledat\n6 - Statistika\n0 - Konec\nVolba: 2\nJméno: ${p.n[0].toLowerCase()}\n${p.n[0].toLowerCase()} už v seznamu je.\n\nVolba: 4\n${p.k === 2 ? `Tým 1: ${p.n[3]}, ${p.n[0]}, ${p.n[5]}\nTým 2: ${p.n[1]}, ${p.n[4]}, ${p.n[2]}` : `Tým 1: ${p.n[3]}, ${p.n[0]}\nTým 2: ${p.n[5]}, ${p.n[1]}\nTým 3: ${p.n[4]}, ${p.n[2]}`}\n\nVolba: 8\nNeplatná volba\n\nVolba: 0\nHistorie losování:\n1. ${p.k === 2 ? `T1: ${p.n[3]}, ${p.n[0]}, ${p.n[5]} | T2: ${p.n[1]}, ${p.n[4]}, ${p.n[2]}` : '…'}\nKonec programu.`),
  m: () => IDX,
  k: p => `List<string> players = new List<string>();
List<string> history = new List<string>();
Random rnd = new Random();
string input;
@askstring input "Zadejte jména"
foreach (string part in input.Split('${p.sep}'))
{
    string name = part.Trim();
    if (name != "" && FindIndex(players, name) == -1)
        players.Add(name);
}
@out $"Načteno jmen: {players.Count}"
bool running = true;
while (running)
{
    @out
    @out "--- MENU ---"
${MENU(['1 - Vypsat', '2 - Přidat hráče', '3 - Odebrat hráče', '4 - Rozlosovat', '5 - Hledat', '6 - Statistika', '0 - Konec'])}
    string choice;
    @askstring choice "Volba"
    switch (choice.Trim())
    {
        case "1":
            for (int i = 0; i < players.Count; i++)
            {
                @out $"{i + 1}. {players[i]}"
            }
            @out $"Celkem: {players.Count}"
            break;
        case "2":
            string newName;
            @askstring newName "Jméno"
            newName = newName.Trim();
            if (newName == "")
            {
                @out "Prázdné jméno nejde přidat."
            }
            else if (FindIndex(players, newName) != -1)
            {
                @out $"{newName} už v seznamu je."
            }
            else
            {
                players.Add(newName);
                @out $"Přidán: {newName}"
            }
            break;
        case "3":
            string removed;
            @askstring removed "Koho odebrat"
            int index = FindIndex(players, removed.Trim());
            if (index == -1)
            {
                @out "Takový hráč v seznamu není."
            }
            else
            {
                @out $"Odebrán: {players[index]}"
                players.RemoveAt(index);
            }
            break;
        case "4":
            if (players.Count < ${p.k})
            {
                @out "Na ${p.k} týmy je málo hráčů."
            }
            else
            {
                List<string> shuffled = new List<string>(players);
                for (int i = shuffled.Count - 1; i > 0; i--)
                {
                    int j = rnd.Next(i + 1);
                    (shuffled[i], shuffled[j]) = (shuffled[j], shuffled[i]);
                }
                string[] teams = new string[${p.k}];
                for (int i = 0; i < shuffled.Count; i++)
                {
                    int team = i % ${p.k};
                    teams[team] = teams[team] == null ? shuffled[i] : teams[team] + ", " + shuffled[i];
                }
                string record = "";
                for (int t = 0; t < ${p.k}; t++)
                {
                    @out $"Tým {t + 1}: {teams[t]}"
                    record += (t > 0 ? " | " : "") + $"T{t + 1}: {teams[t]}";
                }
                history.Add(record);
            }
            break;
        case "5":
            string wanted;
            @askstring wanted "Hledané jméno"
            int position = FindIndex(players, wanted.Trim());
            if (position == -1)
            {
                @out "Hráč v seznamu není."
            }
            else
            {
                @out $"{players[position]} je na {position + 1}. místě."
            }
            break;
        case "6":
            if (players.Count == 0)
            {
                @out "Seznam je prázdný."
            }
            else
            {
                int size = players.Count / ${p.k}, extra = players.Count % ${p.k};
                if (extra == 0)
                {
                    @out $"Každý tým bude mít {size} hráčů."
                }
                else
                {
                    @out $"{extra} tým(y) budou mít {size + 1} hráčů, ostatní {size}."
                }
                string longest = players[0];
                foreach (string player in players)
                {
                    if (player.Length > longest.Length)
                        longest = player;
                }
                @out $"Nejdelší jméno: {longest}"
            }
            break;
        case "0":
            running = false;
            break;
        default:
            @out "Neplatná volba"
            break;
    }
}
@out "Historie losování:"
for (int i = history.Count - 1; i >= 0; i--)
{
    @out $"{history.Count - i}. {history[i]}"
}
@out "Konec programu."`,
});

add({ id: 'w-app-tymy', c: ['komponenty', 'udalosti', 'kolekce'], cx: () => ['retezce', 'podminky', 'preddef'], d: 3, ne: 1, t: 'Aplikace: losování týmů (formulář)',
  p: { k: [2, 3], sep: [',', ';'] }, dv: (p, r) => ({ n: r.shuffle(KIDS).slice(0, 6) }),
  z: p => WINZ(`Formulář na losování hráčů do ${p.k} týmů. Hráče drž v poli třídy <code>List&lt;string&gt;</code>, ListBox se jmény obnovuje metoda <code>RefreshList()</code>. Výsledek losování se ukáže ve víceřádkovém TextBoxu.`,
    [`<b>Načíst:</b> jména z TextBoxu oddělená znakem <code>${p.sep}</code> (např. <code>${messy(p.n, p.sep)}</code>), ořízni je, prázdná a duplicitní (bez ohledu na velikost písmen) vynech.`, '<b>Přidat / Odebrat:</b> jméno z druhého TextBoxu (Odebrat smaže i položku vybranou v ListBoxu). Při duplicitě nebo neznámém jménu upozorni v Labelu.', `<b>Rozlosovat:</b> zamíchej kopii seznamu (Fisher–Yates, <code>Random</code>) a rozdávej po jednom do ${p.k} týmů. Když je hráčů méně než ${p.k}, upozorni.`],
    ['<b>Hledat:</b> označ hráče v ListBoxu (bez ohledu na velikost písmen) a do Labelu napiš jeho pořadí.', '<b>Statistika:</b> kolik hráčů bude v týmech a nejdelší jméno.', 'Historie losování v druhém ListBoxu – nejnovější nahoře.']),
  wf: { controls: () => [['TextBox', 'textBoxNames', ''], ['Button', 'buttonLoad', 'Text = "Načíst"'], ['TextBox', 'textBoxName', ''], ['Button', 'buttonAdd / buttonRemove / buttonDraw / buttonSearch / buttonStats', ''], ['ListBox', 'listBoxPlayers', ''], ['TextBox', 'textBoxTeams', 'Multiline = true, ReadOnly = true'], ['ListBox', 'listBoxHistory', ''], ['Label', 'labelInfo', '']],
    body: p => `private List<string> players = new List<string>();
private Random rnd = new Random();

${IDXW.replace('List<string> list, string text', 'string text').replace(/list/g, 'players')}

private void RefreshList()
{
    listBoxPlayers.Items.Clear();
    foreach (string player in players)
        listBoxPlayers.Items.Add(player);
}

private void buttonLoad_Click(object sender, EventArgs e)
{
    players.Clear();
    foreach (string part in textBoxNames.Text.Split('${p.sep}'))
    {
        string name = part.Trim();
        if (name != "" && FindIndex(name) == -1)
            players.Add(name);
    }
    RefreshList();
    labelInfo.Text = $"Načteno jmen: {players.Count}";
}

private void buttonAdd_Click(object sender, EventArgs e)
{
    string name = textBoxName.Text.Trim();
    if (name == "")
        labelInfo.Text = "Zadej jméno.";
    else if (FindIndex(name) != -1)
        labelInfo.Text = $"{name} už v seznamu je.";
    else
    {
        players.Add(name);
        RefreshList();
    }
}

private void buttonRemove_Click(object sender, EventArgs e)
{
    string name = listBoxPlayers.SelectedItem?.ToString() ?? textBoxName.Text.Trim();
    int index = FindIndex(name);
    if (index == -1)
    {
        labelInfo.Text = "Takový hráč v seznamu není.";
        return;
    }
    players.RemoveAt(index);
    RefreshList();
}

private void buttonDraw_Click(object sender, EventArgs e)
{
    if (players.Count < ${p.k})
    {
        labelInfo.Text = "Na ${p.k} týmy je málo hráčů.";
        return;
    }
    List<string> shuffled = new List<string>(players);
    for (int i = shuffled.Count - 1; i > 0; i--)
    {
        int j = rnd.Next(i + 1);
        (shuffled[i], shuffled[j]) = (shuffled[j], shuffled[i]);
    }
    string[] teams = new string[${p.k}];
    for (int i = 0; i < shuffled.Count; i++)
    {
        int team = i % ${p.k};
        teams[team] = teams[team] == null ? shuffled[i] : teams[team] + ", " + shuffled[i];
    }
    textBoxTeams.Clear();
    string record = "";
    for (int t = 0; t < ${p.k}; t++)
    {
        textBoxTeams.AppendText($"Tým {t + 1}: {teams[t]}" + Environment.NewLine);
        record += (t > 0 ? " | " : "") + $"T{t + 1}: {teams[t]}";
    }
    listBoxHistory.Items.Insert(0, record);
}

private void buttonSearch_Click(object sender, EventArgs e)
{
    int index = FindIndex(textBoxName.Text.Trim());
    if (index == -1)
        labelInfo.Text = "Hráč v seznamu není.";
    else
    {
        listBoxPlayers.SelectedIndex = index;
        labelInfo.Text = $"{players[index]} je na {index + 1}. místě.";
    }
}

private void buttonStats_Click(object sender, EventArgs e)
{
    if (players.Count == 0)
    {
        labelInfo.Text = "Seznam je prázdný.";
        return;
    }
    int size = players.Count / ${p.k}, extra = players.Count % ${p.k};
    string longest = players[0];
    foreach (string player in players)
    {
        if (player.Length > longest.Length)
            longest = player;
    }
    labelInfo.Text = (extra == 0 ? $"Týmy po {size} hráčích" : $"{extra} tým(y) po {size + 1}, ostatní po {size}") + $", nejdelší jméno: {longest}";
}` },
});

// ---------------------------------------------------------------- 4) čekárna u lékaře
const PATIENTS = ['Novák', 'Svobodová', 'Dvořák', 'Černá', 'Procházka', 'Kučerová', 'Veselý', 'Horáková'];
NE({ id: 'n-app-cekarna', c: ['kolekce', 'retezce', 'podminky', 'cykly'], cx: () => ['metody'], d: 3, t: 'Aplikace: čekárna u lékaře',
  p: { m: [10, 15, 20], sep: [',', ';'] }, dv: (p, r) => ({ n: r.shuffle(PATIENTS).slice(0, 4) }),
  z: p => APPZ(`Sestra potřebuje aplikaci na pořadí v čekárně. Po spuštění zadá příjmení čekajících oddělená znakem <code>${p.sep}</code> (např. <code>${messy(p.n, p.sep)}</code>). Ulož je do <code>List&lt;string&gt;</code> – pořadí v seznamu je pořadí ve frontě. Jména ořízni <code>Trim()</code>, prázdná a duplicitní (bez ohledu na velikost písmen) vynech. Jeden pacient trvá průměrně ${p.m} minut. Pak opakovaně zobrazuj menu ve <code>switch</code>.`,
    [`<b>1 – Fronta:</b> vypiš pořadí, jméno a odhad čekání (pořadí − 1) · ${p.m} min, nakonec počet čekajících.`, '<b>2 – Nový pacient:</b> přidej na konec fronty; když už ve frontě je, upozorni.', '<b>3 – Akutní případ:</b> pacienta dej na začátek fronty (<code>Insert</code>). Když už ve frontě je, přesuň ho dopředu.', '<b>4 – Další, prosím:</b> zavolej prvního z fronty, odeber ho a ulož do seznamu ošetřených. Když je fronta prázdná, vypiš „Čekárna je prázdná“.', '<b>0 – Konec</b>'],
    ['Volba <b>5 – Kde jsem?:</b> pacient zadá jméno (velikost písmen nevadí) a aplikace vypíše, kolikátý je, kolik lidí je před ním a odhad čekání.', 'Volba <b>6 – Odchod:</b> pacient, který čekání vzdal, se z fronty odebere (když tam není, upozorni).', 'Po ukončení vypiš ošetřené v pořadí od prvního a kdo zůstal neošetřen.'],
    `Zadejte čekající: ${messy(p.n, p.sep)}\nNačteno: 4\n\n--- MENU ---\n1 - Fronta\n2 - Nový pacient\n3 - Akutní případ\n4 - Další, prosím\n5 - Kde jsem?\n6 - Odchod\n0 - Konec\nVolba: 3\nJméno: Beneš\nBeneš jde na řadu jako první.\n\nVolba: 4\nNa řadě je: Beneš\n\nVolba: 5\nJméno: ${p.n[2].toLowerCase()}\n${p.n[2]} je ${3}. v pořadí, před ním 2, čekání asi ${2 * p.m} min.\n\nVolba: 0\nOšetřeni: Beneš\nNeošetřeni: ${p.n.join(', ')}`),
  m: () => IDX,
  k: p => `List<string> queue = new List<string>();
List<string> treated = new List<string>();
string input;
@askstring input "Zadejte čekající"
foreach (string part in input.Split('${p.sep}'))
{
    string name = part.Trim();
    if (name != "" && FindIndex(queue, name) == -1)
        queue.Add(name);
}
@out $"Načteno: {queue.Count}"
bool running = true;
while (running)
{
    @out
    @out "--- MENU ---"
${MENU(['1 - Fronta', '2 - Nový pacient', '3 - Akutní případ', '4 - Další, prosím', '5 - Kde jsem?', '6 - Odchod', '0 - Konec'])}
    string choice;
    @askstring choice "Volba"
    switch (choice.Trim())
    {
        case "1":
            for (int i = 0; i < queue.Count; i++)
            {
                @out $"{i + 1}. {queue[i]} – čeká asi {i * ${p.m}} min"
            }
            @out $"Čekajících: {queue.Count}"
            break;
        case "2":
            string newName;
            @askstring newName "Jméno"
            newName = newName.Trim();
            if (newName == "")
            {
                @out "Prázdné jméno nejde přidat."
            }
            else if (FindIndex(queue, newName) != -1)
            {
                @out $"{newName} už ve frontě je."
            }
            else
            {
                queue.Add(newName);
                @out $"{newName} je {queue.Count}. v pořadí."
            }
            break;
        case "3":
            string urgent;
            @askstring urgent "Jméno"
            urgent = urgent.Trim();
            if (urgent == "")
            {
                @out "Prázdné jméno nejde přidat."
            }
            else
            {
                int at = FindIndex(queue, urgent);
                if (at != -1)
                {
                    urgent = queue[at];
                    queue.RemoveAt(at);
                }
                queue.Insert(0, urgent);
                @out $"{urgent} jde na řadu jako první."
            }
            break;
        case "4":
            if (queue.Count == 0)
            {
                @out "Čekárna je prázdná."
            }
            else
            {
                string next = queue[0];
                queue.RemoveAt(0);
                treated.Add(next);
                @out $"Na řadě je: {next}"
            }
            break;
        case "5":
            string who;
            @askstring who "Jméno"
            int position = FindIndex(queue, who.Trim());
            if (position == -1)
            {
                @out "Takový pacient ve frontě není."
            }
            else
            {
                @out $"{queue[position]} je {position + 1}. v pořadí, před ním {position}, čekání asi {position * ${p.m}} min."
            }
            break;
        case "6":
            string leaving;
            @askstring leaving "Kdo odchází"
            int index = FindIndex(queue, leaving.Trim());
            if (index == -1)
            {
                @out "Takový pacient ve frontě není."
            }
            else
            {
                @out $"{queue[index]} odešel."
                queue.RemoveAt(index);
            }
            break;
        case "0":
            running = false;
            break;
        default:
            @out "Neplatná volba"
            break;
    }
}
string treatedText = treated.Count == 0 ? "nikdo" : string.Join(", ", treated);
string waitingText = queue.Count == 0 ? "nikdo" : string.Join(", ", queue);
@out $"Ošetřeni: {treatedText}"
@out $"Neošetřeni: {waitingText}"`,
});

add({ id: 'w-app-cekarna', c: ['komponenty', 'udalosti', 'kolekce'], cx: () => ['retezce', 'podminky'], d: 3, ne: 1, t: 'Aplikace: čekárna u lékaře (formulář)',
  p: { m: [10, 15, 20], sep: [',', ';'] }, dv: (p, r) => ({ n: r.shuffle(PATIENTS).slice(0, 4) }),
  z: p => WINZ(`Formulář pro sestru v čekárně. Fronta je pole třídy <code>List&lt;string&gt;</code>, ošetření pacienti se ukazují ve druhém ListBoxu. Jeden pacient trvá asi ${p.m} min. ListBox fronty obnovuje metoda <code>RefreshQueue()</code> a u každého ukáže odhad čekání.`,
    [`<b>Načíst:</b> příjmení oddělená znakem <code>${p.sep}</code> (např. <code>${messy(p.n, p.sep)}</code>), ořízni je, prázdná a duplicitní vynech.`, '<b>Nový pacient</b> na konec fronty, <b>Akutní</b> na začátek (když už čeká, přesune se dopředu).', '<b>Další, prosím:</b> první z fronty jde do ListBoxu ošetřených a Label ukáže, kdo je na řadě. Prázdná fronta → „Čekárna je prázdná“.'],
    ['<b>Kde jsem?:</b> pro zadané jméno (velikost písmen nevadí) ukaž pořadí, počet lidí před ním a odhad čekání a označ ho v ListBoxu.', '<b>Odchod:</b> vybraný pacient z fronty odejde.']),
  wf: { controls: () => [['TextBox', 'textBoxNames', ''], ['Button', 'buttonLoad', 'Text = "Načíst"'], ['TextBox', 'textBoxName', ''], ['Button', 'buttonAdd / buttonUrgent / buttonNext / buttonWhere / buttonLeave', ''], ['ListBox', 'listBoxQueue', ''], ['ListBox', 'listBoxTreated', ''], ['Label', 'labelInfo', '']],
    body: p => `private List<string> queue = new List<string>();

${IDXW.replace('List<string> list, string text', 'string text').replace(/list/g, 'queue')}

private void RefreshQueue()
{
    listBoxQueue.Items.Clear();
    for (int i = 0; i < queue.Count; i++)
        listBoxQueue.Items.Add($"{queue[i]} – asi {i * ${p.m}} min");
}

private void buttonLoad_Click(object sender, EventArgs e)
{
    queue.Clear();
    foreach (string part in textBoxNames.Text.Split('${p.sep}'))
    {
        string name = part.Trim();
        if (name != "" && FindIndex(name) == -1)
            queue.Add(name);
    }
    RefreshQueue();
}

private void buttonAdd_Click(object sender, EventArgs e)
{
    string name = textBoxName.Text.Trim();
    if (name == "" || FindIndex(name) != -1)
    {
        labelInfo.Text = "Zadej nové jméno, které ještě nečeká.";
        return;
    }
    queue.Add(name);
    RefreshQueue();
}

private void buttonUrgent_Click(object sender, EventArgs e)
{
    string name = textBoxName.Text.Trim();
    if (name == "")
        return;
    int at = FindIndex(name);
    if (at != -1)
    {
        name = queue[at];
        queue.RemoveAt(at);
    }
    queue.Insert(0, name);
    RefreshQueue();
    labelInfo.Text = $"{name} jde na řadu jako první.";
}

private void buttonNext_Click(object sender, EventArgs e)
{
    if (queue.Count == 0)
    {
        labelInfo.Text = "Čekárna je prázdná.";
        return;
    }
    string next = queue[0];
    queue.RemoveAt(0);
    listBoxTreated.Items.Add(next);
    RefreshQueue();
    labelInfo.Text = $"Na řadě je: {next}";
}

private void buttonWhere_Click(object sender, EventArgs e)
{
    int position = FindIndex(textBoxName.Text.Trim());
    if (position == -1)
    {
        labelInfo.Text = "Takový pacient ve frontě není.";
        return;
    }
    listBoxQueue.SelectedIndex = position;
    labelInfo.Text = $"{position + 1}. v pořadí, před ním {position}, čekání asi {position * ${p.m}} min.";
}

private void buttonLeave_Click(object sender, EventArgs e)
{
    if (listBoxQueue.SelectedIndex == -1)
    {
        labelInfo.Text = "Vyber pacienta ve frontě.";
        return;
    }
    queue.RemoveAt(listBoxQueue.SelectedIndex);
    RefreshQueue();
}` },
});

// ---------------------------------------------------------------- 5) playlist
const SONGS = ['Mirai - Arigato', 'Kryštof - Inzerát', 'Chinaski - Klára', 'Lucie - Medvídek', 'Mig 21 - Snadné je žít', 'Kryštof - Ty a já', 'Mirai - Jsi můj typ', 'Chinaski - Dobrý ráno'];
NE({ id: 'n-app-playlist', c: ['kolekce', 'retezce', 'podminky', 'cykly', 'preddef'], cx: () => ['metody'], d: 3, t: 'Aplikace: playlist na trénink',
  p: { sep: [';', '|'] }, dv: (p, r) => ({ s: r.shuffle(SONGS).slice(0, 5) }),
  z: p => APPZ(`Aplikace na playlist do posilovny. Po spuštění uživatel zadá skladby ve tvaru <code>Interpret - Název</code> oddělené znakem <code>${p.sep}</code> (např. <code>${messy(p.s.slice(0, 3), p.sep)}</code>). Ulož je do <code>List&lt;string&gt;</code>, ořízni <code>Trim()</code>, prázdné položky, položky bez „ - “ a duplicity (bez ohledu na velikost písmen) vynech. Pak opakovaně zobrazuj menu ve <code>switch</code>.`,
    ['<b>1 – Playlist:</b> skladby s pořadovým číslem a jejich počet.', '<b>2 – Přidat:</b> načti skladbu; když nemá tvar „Interpret - Název“, vypiš chybu, když už v playlistu je, nepřidávej ji.', '<b>3 – Náhodně přehrát:</b> pomocí <code>Random</code> vyber skladbu, vypiš „▶ skladba“ a odeber ji z playlistu. Prázdný playlist → upozornění.', '<b>4 – Seřadit:</b> seřaď playlist abecedně a vypiš ho.', '<b>0 – Konec</b>'],
    ['Volba <b>5 – Interpret:</b> uživatel zadá interpreta a aplikace vypíše všechny jeho skladby (porovnává se jen část před „ - “, bez ohledu na velikost písmen).', 'Volba <b>6 – Statistika:</b> počet různých interpretů a nejdelší název skladby (bez interpreta).', 'Přehrané skladby ukládej do druhého seznamu. Po ukončení je vypiš v pořadí, jak hrály, a kolik skladeb zbylo nepřehraných.'],
    `Zadejte skladby: ${messy(p.s.slice(0, 3), p.sep)}\nNačteno skladeb: 3\n\n--- MENU ---\n1 - Playlist\n2 - Přidat\n3 - Náhodně přehrát\n4 - Seřadit\n5 - Interpret\n6 - Statistika\n0 - Konec\nVolba: 2\nSkladba: ${p.s[3].split(' - ')[1]}\nZadej skladbu ve tvaru Interpret - Název.\n\nVolba: 3\n▶ ${p.s[1]}\n\nVolba: 5\nInterpret: ${p.s[0].split(' - ')[0].toLowerCase()}\n${p.s[0]}\n\nVolba: 0\nPřehráno: ${p.s[1]}\nNepřehráno zůstalo: 2`),
  m: () => IDX + `

static string ArtistOf(string song)
{
    return song.Substring(0, song.IndexOf(" - ")).Trim();
}`,
  k: p => `List<string> songs = new List<string>();
List<string> played = new List<string>();
Random rnd = new Random();
string input;
@askstring input "Zadejte skladby"
foreach (string part in input.Split('${p.sep}'))
{
    string song = part.Trim();
    if (song.Contains(" - ") && FindIndex(songs, song) == -1)
        songs.Add(song);
}
@out $"Načteno skladeb: {songs.Count}"
bool running = true;
while (running)
{
    @out
    @out "--- MENU ---"
${MENU(['1 - Playlist', '2 - Přidat', '3 - Náhodně přehrát', '4 - Seřadit', '5 - Interpret', '6 - Statistika', '0 - Konec'])}
    string choice;
    @askstring choice "Volba"
    switch (choice.Trim())
    {
        case "1":
            for (int i = 0; i < songs.Count; i++)
            {
                @out $"{i + 1}. {songs[i]}"
            }
            @out $"Skladeb: {songs.Count}"
            break;
        case "2":
            string newSong;
            @askstring newSong "Skladba"
            newSong = newSong.Trim();
            if (!newSong.Contains(" - "))
            {
                @out "Zadej skladbu ve tvaru Interpret - Název."
            }
            else if (FindIndex(songs, newSong) != -1)
            {
                @out "Tahle skladba už v playlistu je."
            }
            else
            {
                songs.Add(newSong);
                @out $"Přidáno: {newSong}"
            }
            break;
        case "3":
            if (songs.Count == 0)
            {
                @out "Playlist je prázdný."
            }
            else
            {
                int index = rnd.Next(songs.Count);
                @out $"▶ {songs[index]}"
                played.Add(songs[index]);
                songs.RemoveAt(index);
            }
            break;
        case "4":
            songs.Sort();
            for (int i = 0; i < songs.Count; i++)
            {
                @out $"{i + 1}. {songs[i]}"
            }
            break;
        case "5":
            string artist;
            @askstring artist "Interpret"
            int count = 0;
            foreach (string song in songs)
            {
                if (ArtistOf(song).ToLower() == artist.Trim().ToLower())
                {
                    @out song
                    count++;
                }
            }
            if (count == 0)
            {
                @out "Od tohoto interpreta tu nic není."
            }
            break;
        case "6":
            List<string> artists = new List<string>();
            string longest = "";
            foreach (string song in songs)
            {
                string name = ArtistOf(song);
                if (FindIndex(artists, name) == -1)
                    artists.Add(name);
                string title = song.Substring(song.IndexOf(" - ") + 3);
                if (title.Length > longest.Length)
                    longest = title;
            }
            @out $"Různých interpretů: {artists.Count}"
            @out $"Nejdelší název: {longest}"
            break;
        case "0":
            running = false;
            break;
        default:
            @out "Neplatná volba"
            break;
    }
}
foreach (string song in played)
{
    @out $"Přehráno: {song}"
}
@out $"Nepřehráno zůstalo: {songs.Count}"`,
});

add({ id: 'w-app-playlist', c: ['komponenty', 'udalosti', 'kolekce'], cx: () => ['retezce', 'podminky', 'preddef'], d: 3, ne: 1, t: 'Aplikace: playlist na trénink (formulář)',
  p: { sep: [';', '|'] }, dv: (p, r) => ({ s: r.shuffle(SONGS).slice(0, 4) }),
  z: p => WINZ(`Formulářová verze playlistu. Skladby ve tvaru „Interpret - Název“ drž v poli třídy <code>List&lt;string&gt;</code>, přehrané se ukazují ve druhém ListBoxu.`,
    [`<b>Načíst:</b> skladby z TextBoxu oddělené znakem <code>${p.sep}</code> (např. <code>${messy(p.s, p.sep)}</code>); vynech prázdné, duplicitní a ty bez „ - “.`, '<b>Přidat:</b> skladba z druhého TextBoxu, s kontrolou tvaru a duplicity (hláška v Labelu).', '<b>Náhodně přehrát:</b> <code>Random</code> vybere skladbu, ukáže ji velkým písmem v Labelu „▶ …“, odebere ji z playlistu a přidá do přehraných.', '<b>Seřadit:</b> abecedně.'],
    ['<b>Interpret:</b> v ListBoxu nech jen skladby zadaného interpreta (bez ohledu na velikost písmen); prázdný text = všechny.', '<b>Statistika:</b> počet různých interpretů a nejdelší název skladby.']),
  wf: { controls: () => [['TextBox', 'textBoxSongs', ''], ['Button', 'buttonLoad', 'Text = "Načíst"'], ['TextBox', 'textBoxSong', ''], ['Button', 'buttonAdd / buttonPlay / buttonSort / buttonArtist / buttonStats', ''], ['ListBox', 'listBoxSongs', ''], ['ListBox', 'listBoxPlayed', ''], ['Label', 'labelNow', 'Font = 14 pt'], ['Label', 'labelInfo', '']],
    body: p => `private List<string> songs = new List<string>();
private Random rnd = new Random();

${IDXW.replace('List<string> list, string text', 'List<string> list, string text')}

private string ArtistOf(string song)
{
    return song.Substring(0, song.IndexOf(" - ")).Trim();
}

private void ShowSongs(IEnumerable<string> rows)
{
    listBoxSongs.Items.Clear();
    foreach (string song in rows)
        listBoxSongs.Items.Add(song);
}

private void buttonLoad_Click(object sender, EventArgs e)
{
    songs.Clear();
    foreach (string part in textBoxSongs.Text.Split('${p.sep}'))
    {
        string song = part.Trim();
        if (song.Contains(" - ") && FindIndex(songs, song) == -1)
            songs.Add(song);
    }
    ShowSongs(songs);
    labelInfo.Text = $"Načteno skladeb: {songs.Count}";
}

private void buttonAdd_Click(object sender, EventArgs e)
{
    string song = textBoxSong.Text.Trim();
    if (!song.Contains(" - "))
        labelInfo.Text = "Zadej skladbu ve tvaru Interpret - Název.";
    else if (FindIndex(songs, song) != -1)
        labelInfo.Text = "Tahle skladba už v playlistu je.";
    else
    {
        songs.Add(song);
        ShowSongs(songs);
    }
}

private void buttonPlay_Click(object sender, EventArgs e)
{
    if (songs.Count == 0)
    {
        labelInfo.Text = "Playlist je prázdný.";
        return;
    }
    int index = rnd.Next(songs.Count);
    labelNow.Text = "▶ " + songs[index];
    listBoxPlayed.Items.Add(songs[index]);
    songs.RemoveAt(index);
    ShowSongs(songs);
}

private void buttonSort_Click(object sender, EventArgs e)
{
    songs.Sort();
    ShowSongs(songs);
}

private void buttonArtist_Click(object sender, EventArgs e)
{
    string artist = textBoxSong.Text.Trim().ToLower();
    List<string> found = new List<string>();
    foreach (string song in songs)
    {
        if (artist == "" || ArtistOf(song).ToLower() == artist)
            found.Add(song);
    }
    ShowSongs(found);
}

private void buttonStats_Click(object sender, EventArgs e)
{
    List<string> artists = new List<string>();
    string longest = "";
    foreach (string song in songs)
    {
        string name = ArtistOf(song);
        if (FindIndex(artists, name) == -1)
            artists.Add(name);
        string title = song.Substring(song.IndexOf(" - ") + 3);
        if (title.Length > longest.Length)
            longest = title;
    }
    labelInfo.Text = $"Interpretů: {artists.Count}, nejdelší název: {longest}";
}` },
});
