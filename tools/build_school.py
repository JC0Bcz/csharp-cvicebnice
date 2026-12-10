import os, re, json, sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from zadani import Z
from strip import strip_comments
from opravy import fix
root=sys.argv[1] if len(sys.argv) > 1 else '/tmp/hpgm'  # klon repozitáře dawissl/hradebni-pgm
def dec(b):
    for enc in ('utf-8-sig','cp1250'):
        try: return b.decode(enc)
        except: pass
    return b.decode('latin1')
def boiler(code): return 'Application.Run(' in code and code.count('\n')<40
def logic(code):
    n=0
    for l in code.split('\n'):
        t=l.strip()
        if not t or t.startswith(('//','using ','namespace','{','}','[','///','#')) or 'InitializeComponent' in t: continue
        n+=1
    return n
groups={}
for y in sorted(d for d in os.listdir(root) if re.match(r'20\d\d-20\d\d$',d)):
    for cls in sorted(os.listdir(f'{root}/{y}')):
        cp=f'{root}/{y}/{cls}'
        if not os.path.isdir(cp): continue
        for ex in sorted(os.listdir(cp)):
            ep=f'{cp}/{ex}'
            if not os.path.isdir(ep): continue
            files=[]; designers=[]; web=False
            for dp,dn,fn in os.walk(ep):
                dn[:]=[d for d in dn if d not in('bin','obj','.vs','Properties','packages','node_modules','ClientApp')]
                if 'wwwroot' in dn: web=True
                for f in fn:
                    p=os.path.join(dp,f)
                    if f.endswith('.Designer.cs'): designers.append(p)
                    elif f.endswith('.cs') and f!='AssemblyInfo.cs' and not f.endswith('AssemblyAttributes.cs'): files.append(p)
                    if f.endswith('.cshtml'): web=True
            if web or not files: continue
            src=[]
            for f in sorted(files):
                code=dec(open(f,'rb').read()).replace('\r\n','\n').replace('\t','    ')
                if boiler(code): continue
                name=os.path.relpath(f,ep).replace('\\','/')
                code=fix(re.sub(r'^\d+_','',ex).lower(), name, strip_comments(code))
                if code is not None: src.append({'n':name,'c':code})
            lg=sum(logic(s['c']) for s in src)
            if lg<6: continue
            key=re.sub(r'^\d+_','',ex).lower()
            controls=[]
            for d in designers:
                dc=dec(open(d,'rb').read())
                texts=dict(re.findall(r'this\.(\w+)\.Text\s*=\s*"((?:[^"\\]|\\.)*)"',dc))
                for name,typ in re.findall(r'this\.(\w+)\s*=\s*new\s+(?:System\.Windows\.Forms\.)?(\w+)\(\)',dc):
                    if typ in ('Container','ComponentResourceManager') or typ.endswith('Collection'): continue
                    controls.append([typ,name,texts.get(name,'')])
            allc='\n'.join(s['c'] for s in src)
            kind='Testy' if re.search(r'\[(TestMethod|Test|Fact)\]',allc) else 'WinForms' if (designers or ': Form' in allc) else 'Konzole'
            groups.setdefault(key,[]).append({'y':y,'cl':cls,'f':src,'ctl':controls[:40],'k':kind})
out=[]
for key,ents in groups.items():
    t,z=Z[key]
    kinds=[e['k'] for e in ents]
    out.append({'id':key,'t':t,'z':z,'k':max(set(kinds),key=kinds.count),'e':ents})
out.sort(key=lambda g:(g['e'][0]['y'],g['t']))
json.dump(out,open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'school.json'),'w'),ensure_ascii=False,separators=(',',':'))
print(len(out),'groups',sum(len(g['e']) for g in out),'entries',os.path.getsize(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'school.json'))/1e6,'MB')
from collections import Counter; print(Counter(g['k'] for g in out))
