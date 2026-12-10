import re
def strip_comments(code):
    out=[]; i=0; n=len(code)
    while i<n:
        c=code[i]
        if code.startswith('//',i):
            j=code.find('\n',i); i=n if j<0 else j; continue
        if code.startswith('/*',i):
            j=code.find('*/',i+2); i=n if j<0 else j+2; continue
        if c=='@' and i+1<n and code[i+1]=='"' or (c=='$' and code.startswith('$@"',i)) or code.startswith('@$"',i):
            # verbatim string
            k=code.find('"',i); j=k+1
            while j<n:
                if code[j]=='"' and j+1<n and code[j+1]=='"': j+=2; continue
                if code[j]=='"': break
                j+=1
            out.append(code[i:j+1]); i=j+1; continue
        if c=='"' or c=="'":
            j=i+1
            while j<n and code[j]!=c and code[j]!='\n':
                if code[j]=='\\': j+=1
                j+=1
            out.append(code[i:j+1]); i=j+1; continue
        out.append(c); i+=1
    s=''.join(out)
    lines=[l.rstrip() for l in s.split('\n')]
    res=[]
    for l in lines:
        if not l.strip() and res and not res[-1].strip(): continue  # max one blank line
        res.append(l)
    # remove blank line right after '{' and right before '}'
    clean=[]
    for k,l in enumerate(res):
        if not l.strip() and ((clean and clean[-1].strip().endswith('{')) or (k+1<len(res) and res[k+1].strip().startswith('}'))): continue
        clean.append(l)
    return '\n'.join(clean).strip('\n')+'\n'
if __name__=='__main__':
    t='''int a = 1; // komentar
string u = "http://x.cz"; /* blok
 komentar */ var c = '/';
// cely radek

{

  x = @"C:\\cesta\\"; // k
}
'''
    print(strip_comments(t))
