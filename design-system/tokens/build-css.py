#!/usr/bin/env python3
"""Regenerate tokens.css from tokens.json (no dependencies).
Usage: python3 design-system/tokens/build-css.py design-system/tokens/tokens.json design-system/tokens/tokens.css"""
import json,sys,re
T=json.load(open(sys.argv[1]))
flat={}
def walk(n,path,typ=None):
    typ=n.get('$type',typ)
    if '$value' in n: flat['.'.join(path)]=(n['$value'],n.get('$type',typ));return
    for k,v in n.items():
        if not k.startswith('$') and isinstance(v,dict): walk(v,path+[k],typ)
walk(T,[])
def res(v):
    while isinstance(v,str) and v.startswith('{'): v=flat[v[1:-1]][0]
    return v
def css(v,t):
    v=res(v)
    if isinstance(v,dict): return f"{v['value']}{v['unit']}"
    if t=='cubicBezier': return 'cubic-bezier('+','.join(str(x) for x in v)+')'
    if t=='fontFamily': return ','.join(f'"{x}"' if ' ' in x and x!='-apple-system' else x for x in v)
    return str(v)
name=lambda p:'--toc-'+p.replace('.','-')
L=['/* Generated from design-system/tokens/tokens.json — do not edit by hand.','   Prefix --toc- so these never collide with the variables inside site/index.html. */',':root{']
dark=[]
for p,(v,t) in flat.items():
    if p.startswith('color.semantic.dark'): dark.append(f"  {name(p.replace('.dark','').replace('semantic','semantic'))}:{css(v,t)};");continue
    if p.startswith('color.semantic.light'): p=p.replace('.light','')
    L.append(f"  {name(p)}:{css(v,t)};")
L.append('}')
L.append('[data-theme="dark"]{');L+=dark;L.append('}')
L.append('@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){');L+=['  '+d for d in dark];L.append('}}')
open(sys.argv[2],'w').write('\n'.join(L)+'\n');print(len(flat),'tokens')
