import re, os
files=['engine.js','t1_zaklady.js','t2_podminky_cykly.js','t3_pole_kolekce.js','t4_retezce_metody.js','t5_metody_soubory.js','t6_oop_pokrocile.js','t7_winforms.js','t8_kombinace.js','t9_dalsi_zaklady.js','t10_dalsi_pokrocile.js','t11_netradicni.js','t12_aplikace.js','t13_pracovni_listy.js','t15_skola.js','t14_rozsireni.js','projects.js','theory.js','theory2.js','theory3.js','flow.js','alg.js']
js='\n'.join(re.sub(r'^if \(typeof module.*$','',open(os.path.join(os.path.dirname(__file__), f)).read(),flags=re.M) for f in files)
app=open(os.path.join(os.path.dirname(__file__), 'app.js')).read().replace('// THEORY', open(os.path.join(os.path.dirname(__file__), 'theory-app.js')).read())
html=open(os.path.join(os.path.dirname(__file__), 'shell.html')).read().replace('<!--SCRIPTS-->','<script>\n'+js+'\n'+app+'\n</script>')
assert '</script' not in (js+app)
open(os.path.join(os.path.dirname(__file__), '..', 'index.html'),'w').write(html)
print(len(html))
