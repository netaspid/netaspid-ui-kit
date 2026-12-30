"""Read-only, offline validation. Usage: python3 qa/check.py"""
from pathlib import Path
import math, json, re, hashlib, base64, sys
import xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1]
def need(ok,message):
    if not ok: raise ValueError(message)
def read(p):return (ROOT/p).read_text(encoding="utf-8")
def js(p):return json.loads(read(p))
def luminance(h):
    x=[int(h[i:i+2],16)/255 for i in [1,3,5]]
    return sum(k*(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4) for k,v in zip([.2126,.7152,.0722],x))
def ratio(a,b):
    v=sorted([luminance(a),luminance(b)])
    return (v[1]+.05)/(v[0]+.05)
def main():
    m=js('manifest.json')
    for f,ref in m['files'].items():
        path=ROOT/f
        need(path.resolve().is_relative_to(ROOT),'Invalid path: '+f)
        v=path.read_bytes()
        need(len(v)==ref['bytes'] and hashlib.sha256(v).hexdigest()==ref['sha256'],'Changed file: '+f)
    for path in ROOT.rglob('*.svg'):
        ET.parse(path)
    body=read('index.html')
    need(not re.search(r'<(?:script|link|img)[^>]+(?:src|href)=["\'](?:https?:)?//',body,re.I),'External dependency')
    need('@@' not in body,'Unresolved HTML slot')
    inline=json.loads(body.split('<script id="data" type="application/json">',1)[1].split('</script>',1)[0])
    fontFiles=list((ROOT/'fonts').rglob('*.ttf'))
    need(len(fontFiles)==4 and all(base64.b64encode(f.read_bytes()).decode() in body for f in fontFiles),'Font mismatch')
    cat=js('tokens/catalog.json');shared=js('tokens/shared.json');rep=js('qa/contrast.json')
    combos={s+'/'+t for s in cat['styles'] for t in cat['themes']}
    need(len(combos)==20 and set(cat['combinations'])==set(inline['all'])==set(rep)==combos,'Wrong mode coverage')
    need(cat['styles']==inline['styles'] and cat['themes']==inline['themes'] and cat['sections']==inline['sections'],'Navigation mismatch')
    need(shared==inline['shared'],'Shared data mismatch')
    need([v['height'] for v in shared['sizes'].values()]==[20,24,32,40,48,56,64],'Wrong heights')
    need([v['dataRow'] for v in shared['density'].values()]==[32,40,48],'Wrong density')
    need([x['minWidth'] for x in shared['breakpoints']]==sorted({x['minWidth'] for x in shared['breakpoints']}),'Grid order')
    registry=js('components/registry.json')
    ids=set(); specs=[]
    for rec in registry['current']:
        spec=js(rec['file'])
        need(all(spec[k]==rec[k] for k in ['id','title','preview','status','scope']),'Registry mismatch')
        need(spec['id'] not in ids,'Duplicate spec id');ids.add(spec['id'])
        for key in ['intent','preview','parts','parameters','states','interaction','keyboardAndA11y','responsive','tokens','acceptance','source','edgeCases']:
            need(spec.get(key),'Missing '+key+' in '+rec['id'])
        specs.append(spec)
    dims=js('qa/routes.json')
    need({r['url'] for r in dims}=={'index.html#'+k+'/'+p for k in combos for p in list(cat['sections'])+['compare/themes','compare/styles']+cat['productPages']},'Incomplete route set')
    urls={r['url'] for r in dims}
    need(all(sp['preview'] in urls for sp in specs),'Unknown preview route')
    need(len(inline['products'])==m['products']+m['scenarios'] and len(inline['icons'])==len(inline['glyphs']['items'])==m['icons'],'Incomplete catalog')
    for s in specs:
        if s['scope']=='product':
            need(inline['products'][s['name']]==s and s['name'] in registry['groups'][s['group']]['items'],'Incorrect spec '+s['name'])
    for k,svg in inline['icons'].items():
        need(svg==read('icons/'+k+'.svg') and k in inline['glyphs']['items'],'Icon mismatch '+k)
    need(len(set(inline['icons'].values()))==len(inline['icons']),'Repeated icon source')
    objs=inline['products']
    need(len(js('guide/coverage.json')['items'])==len(objs),'Coverage count')
    need(len(registry['groups']['scenarios']['items'])==m['scenarios'],'Scenarios')
    graph=js("guide/dependencies.json")
    order={n:i for i,n in enumerate(graph['order'])}
    need(set(order)==set(objs),'Missing graph nodes')
    need(sum(bool(i.get('domain')) for i in objs.values())==m['recipes'],'Recipe count')
    need(sum(bool(g.get('sector')) for g in registry['groups'].values())==m['profiles'],'Profile count')
    need(len([n for n,i in objs.items() if not i.get('domain') and i['group']!='scenarios'])==m['core'],'Core count')
    for key,s in objs.items():
        ref=s['source']
        hand=js(ref['handoff'])
        need(hand['name']==key and hand['source']==ref and hand['uses']==s.get('uses',[]),'Handoff '+key)
        need(all(0<=ev['control']<len(hand['controlsAtStart']) for ev in hand['dispatch']),'Control '+key)
        need(graph['edges'][key]==s.get('uses',[]) and all(order[a]<order[key] for a in graph['edges'][key]),'Dependency order '+key)
        need(read(ref['markup']).startswith('<!-- '+key+' |'),'Sample '+key)
        need((ROOT/ref['reference']).is_file() and (ROOT/ref['stylesheet']).is_file(),'Missing source for '+key)
        for k in s['parts']:need(k in s['bindingsPerPart'],'Unmapped part in '+key)
        for k in s.get('uses',[]):need(k in objs and key in objs[k]['appearsIn'],'Dependency '+key+' -> '+k)
        if s['group']=='scenarios':need(isinstance(js(ref['initialState']),dict),'Bad fixture '+key)
    for k,g in registry['groups'].items():
        if 'scenario' in g:need(g['scenario'] in objs and len(g['items'])>=10,'Sector '+k)
    count=0;variableNames=None
    for key in sorted(combos):
        t=js('tokens/'+key+'.json');cs=read('css/'+key+'.css');bundle=inline['all'][key]
        need(t['style']+'/'+t['theme']==key and t['version']==m['version']==shared['version'],'ID mismatch '+key)
        need(t==bundle['tokens'] and t['shared']==shared and cs==bundle['css'] and read('art/'+key+'.svg')==bundle['art'],'HTML does not match bundle '+key)
        need(cs.startswith('[data-style="'+t['style']+'"][data-theme="'+t['theme']+'"]'),'CSS scope '+key)
        lines=[l.strip() for l in cs.splitlines() if l.strip().startswith('--ui-')]
        properties=dict(l[:-1].split(': ',1) for l in lines)
        if variableNames is None:variableNames=set(properties)
        need(len(lines)==len(properties) and set(properties)==variableNames,'Incomplete CSS '+key)
        for k,v in t['color'].items():
            need(re.fullmatch(r'#[A-F0-9]{6}',v) and properties['--ui-color-'+k]==v,'Color mismatch '+key+' '+k)
        for k in ('sm','md','lg'):
            need(properties['--ui-radius-'+k]==str(t['radius'][k])+'px' and properties['--ui-shadow-'+k]==t['shadow'][k],'Elevation mismatch '+key)
            need(0<=t['smoothing'][k]<=1 and t['radius'][k] in range(2,9),'Invalid curve')
        for k,v in t['typography'].items():
            need(v['lineHeight']>=v['size'] and v['weight'] in [400,700] and v['family'] in ['IBM Plex Sans','Montserrat'],'Invalid type data')
        for k,row in t['palette'].items():
            need(len(row)==11 and all(properties['--ui-'+k+'-'+lv]==color for lv,color in row.items()),'Scale '+key)
            need(t['color']['accent' if k=='accent' else 'text'] in row.values(),'Absent selected swatch '+key)
        if t['theme']=='oled':need(t['color']['canvas']=='#000000','OLED '+key)
        for s in specs:
            for ref in s['tokens']:
                node=t
                for field in ref.split('.'):
                    need(field in node,'Missing token '+ref+' at '+s['id']+' / '+key)
                    node=node[field]
        need(len(rep[key])==61,'Contrast set '+key)
        for row in rep[key]:
            v=ratio(t['color'][row['fg']],t['color'][row['bg']])
            need(round(v,3)==row['ratio'] and v>=row['minimum'] and row['passed'],'Contrast error '+key+': '+str(row))
            count+=1
    print('OK |',len(m['files']),'checksums |',len(combos),'style-theme pairs |',len(variableNames),'CSS variables per pair |',count,'contrast checks |',len(specs),'specs |',len(dims),'routes')
if __name__=='__main__':main()
