# Opravy a dokončení školních řešení, která se nepřeložila nebo nebyla dodělaná.
# fix(klíč, soubor, kód) vrátí upravený kód, nebo None, když se soubor nemá zobrazit.
DROP = {('functions', 'Functions/Program.cs')}  # jiný, nedokončený projekt ve stejné složce
P = {
  'opakovani_230221': [
    ('            if ()\n            {\n            }\n            else\n            {\n            }',
     '            if (trojuhelnik[0] + trojuhelnik[1] > trojuhelnik[2])\n            {\n                Console.WriteLine("Trojúhelník lze sestrojit.");\n            }\n            else\n            {\n                Console.WriteLine("Trojúhelník nelze sestrojit.");\n            }'),
    ('            do\n            {\n            } while ();', '            do\n            {\n                delkaPole--;\n            } while (delkaPole > 0);'),
    ('            while () { };', '            while (stranaB < 10)\n            {\n                stranaB++;\n            }'),
    ('            for (int tmp80 = 50; tmp80 > 0; tmp80 = tmp80 - 12)\n            {\n            }', '            for (int tmp80 = 50; tmp80 > 0; tmp80 = tmp80 - 12)\n            {\n                Console.WriteLine(tmp80);\n            }'),
    ('            foreach ()\n            {\n            }', '            foreach (int strana in trojuhelnik)\n            {\n                Console.WriteLine(strana);\n            }'),
  ],
  'foopexc': [
    ('        static void Main(string[] args)\n        {\n        }', '        static void Main(string[] args)\n        {\n            try\n            {\n                Console.WriteLine(Foo1(10, 2));\n                Console.WriteLine(Foo1(10, 0));\n            }\n            catch (DivideByZeroException)\n            {\n                Console.WriteLine("Nulou dělit nelze.");\n            }\n        }'),
    ('            int suma;\n            suma ;\n            return suma ;', '            return a / b;'),
  ],
  'helloworld': [('             jednoradkovy komentar\n\n', '')],
  'plantmines': [
    ('            Point mouseClick = Cursor.Position;\n\n            x = mouseClick.X;\n            y = mouseClick.Y;', '            x = e.X;\n            y = e.Y;'),
    ('                Tvar.KRUH:\n                   g.FillEllipse(Brushes.Blue,0,0,)', '                case Tvar.KRUH:\n                    int d = (int)(k.Polomer * 10);\n                    g.FillEllipse(Brushes.Blue, 0, 0, d, d);\n                    break;'),
  ],
  'gini': [
    ('            return 0;\n', '            return 1 - plocha;\n'),
    ('            openFileDialog1.ShowDialog();', '            if (openFileDialog1.ShowDialog() == DialogResult.OK)\n                MessageBox.Show($"Giniho koeficient: {GiniCalc.GiniCoef(openFileDialog1.FileName):F3}");'),
  ],
}
def fix(key, name, code):
    if (key, name) in DROP:
        return None
    for old, new in P.get(key, []):
        if old in code:
            code = code.replace(old, new)
    return code
