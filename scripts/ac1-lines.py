import json,difflib,re
b=json.load(open('base/text.json')); n=json.load(open('new-en/text.json'))
def clean(t):
    t=re.sub(r'\nEN\n+TH\n','\n',t)
    return [l.strip() for l in t.split('\n') if l.strip() and l.strip() not in ('EN','TH','English','ภาษาไทย')]
agg={}
for k in b:
    r,w=k.split('@')
    if r=='/practice': continue
    bl,nl=clean(b[k]),clean(n[k])
    for op in difflib.SequenceMatcher(None,bl,nl,autojunk=False).get_opcodes():
        if op[0]=='equal': continue
        rem=tuple(bl[op[1]:op[2]]); add=tuple(nl[op[3]:op[4]])
        key=(r,rem,add); agg.setdefault(key,[]).append(w)
for (r,rem,add),ws in sorted(agg.items()):
    if r=='/insights/ld-career-roadmap': continue
    print('==',r,ws)
    for x in rem: print('  -',x[:160])
    for x in add: print('  +',x[:160])
rm=[k for k in agg if k[0]=='/insights/ld-career-roadmap']
print('roadmap diff hunks:',len(rm), 'removed lines', sum(len(k[1]) for k in rm),'added',sum(len(k[2]) for k in rm))
