# C# cvičebnice

**👉 [Otevřít cvičebnici](https://jc0bcz.github.io/csharp-cvicebnice/)**

Generátor zadání na procvičování programování v C#. Vybereš, co už umíš, a stránka ti vygeneruje zadání. Když vybereš víc kategorií, dostaneš i úlohy, které je kombinují.

- 129 šablon úloh ve třech obtížnostech, každá v mnoha variantách (jiná čísla, data, témata)
- ke každému zadání algoritmus v krocích a vývojový diagram
- vzorové řešení pro konzoli (top-level statements i `class Program` s `Main`) a pro WinForms
- kopírování zadání jako komentáře do kódu, označování hotových úloh

## Učebnice

Kategorie, jejich pořadí, zápis algoritmů v krocích a symboly vývojových diagramů vychází z učebnice
[Hradební programování](https://dawissl.github.io/hradebni-pgm/). Zadání a vzorová řešení nejsou z učebnice převzatá.

## Struktura

- `index.html` – hotová stránka (jeden soubor, běží bez serveru)
- `src/` – zdrojáky: `engine.js` (generátor a převod kódu), `t1`–`t8` (šablony úloh), `flow.js` (vývojový diagram), `app.js` (UI), `shell.html` (HTML a CSS)
- `src/build.py` – poskládá `index.html` ze zdrojáků
- `src/test.js` – projde vygenerované varianty a hledá chyby v generátoru (`node src/test.js`)
