# C# cvičebnice

**👉 [Otevřít cvičebnici](https://jc0bcz.github.io/csharp-cvicebnice/)**

Generátor zadání na procvičování programování v C#. Vybereš, co už umíš, a stránka ti vygeneruje zadání. Když vybereš víc kategorií, dostaneš i úlohy, které je kombinují.

- 162 úloh ve třech obtížnostech; každá úloha má mnoho variant zadání (jiná čísla, data, témata), dohromady přes 47 000 zadání
- 12 projektů – větší programy po etapách (Šibenice, Piškvorky, Hledání min, Had, Textová adventura, Statistiky Dynama, Pexeso ve WinForms…) s bonusy a vzorovým řešením
- **Procvičování teorie** (zelená sekce): 390 otázek ze 41 témat učebnice (včetně .NET, paměti, ladění, testování, SOLID, Gitu, složitosti a UX) v 6 typech – výběr A–D, pravda/lež, doplňování, najdi chybu v kódu, seřazení a spojování dvojic; režimy Kolo, Rychlokolo a Opravna chyb
- levely, XP, denní série a odznaky
- ke každému zadání algoritmus v krocích a vývojový diagram
- vzorové řešení pro konzoli (top-level statements i `class Program` s `Main`) a pro WinForms
- kopírování zadání jako komentáře do kódu, označování hotových úloh

## Učebnice

Kategorie, jejich pořadí, zápis algoritmů v krocích a symboly vývojových diagramů vychází z učebnice
[Hradební programování](https://dawissl.github.io/hradebni-pgm/). Zadání a vzorová řešení nejsou z učebnice převzatá.

## Struktura

- `index.html` – hotová stránka (jeden soubor, běží bez serveru)
- `src/` – zdrojáky: `engine.js` (generátor a převod kódu), `t1`–`t10` (úlohy), `projects.js` (projekty), `theory.js` (otázky z teorie), `theory-app.js` (UI teorie), `flow.js` (vývojový diagram), `app.js` (UI), `shell.html` (HTML a CSS)
- `src/build.py` – poskládá `index.html` ze zdrojáků
- `src/test.js` – projde vygenerované varianty a hledá chyby v generátoru (`node src/test.js`)
