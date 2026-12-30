import re
def rgb(h):return [int(h[i:i+2],16) for i in (1,3,5)]
def luminance(c):
    lin=lambda v:v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4
    return sum(k*lin(v/255) for k,v in zip([.2126,.7152,.0722],rgb(c)))
def contrast(a,b):
    la,lb=sorted([luminance(a),luminance(b)])
    return (lb+.05)/(la+.05)
def variables(t):
    SHARED=t["shared"]
    d={}
    for kind,scale in t['palette'].items():
        for k,v in scale.items():d[f'{kind}-{k}']=v
    for k,v in t['color'].items():d[f'color-{k}']=v
    for k,v in t['shadow'].items():d[f'shadow-{k}']=v
    for k,v in t['radius'].items():d[f'radius-{k}']=f'{v}px'
    for k,v in t['smoothing'].items():d[f'smoothing-{k}']=str(v)
    for k,v in t['typography'].items():
        d[f'type-{k}']=f'{v["weight"]} {v["size"]/16:g}rem/{v["lineHeight"]/16:g}rem "{v["family"]}", sans-serif'
        d[f'tracking-{k}']=f'{v["tracking"]}em'
        d[f'numeric-{k}']=v['numeric']
    for k,v in t['motion'].items():
        d[f'motion-{k}']=f'{v}ms' if isinstance(v,int) else v
    for k,v in t['feedback'].items():
        nk=re.sub('([A-Z])',r'-\1',k).lower()
        d[f'feedback-{nk}']=str(v).lower()+('ms' if k=='duration' else 'px' if k in ['blur','peakRadius'] else '')
    for k,v in t['icon'].items():d[f'icon-{k}']=str(v)
    for v in SHARED['space']:d[f'space-{v}']=f'{v}px'
    for k,v in SHARED['sizes'].items():
        for a,b in v.items():d[f'size-{k.lower()}-'+re.sub('([A-Z])',r'-\1',a).lower()]=f'{b}px'
    for k,v in SHARED['border'].items():d['border-'+k.replace('Offset','-offset')]=f'{v}px'
    for n,item in SHARED['density'].items():
        for k,v in item.items():
            name='row' if k=='dataRow' else k
            d['density-'+n+'-'+name]=f'{v}px' if isinstance(v,int) else v
    for b in SHARED['breakpoints']:
        for k,v in b.items():
            if k=='name':continue
            d['grid-'+b['name']+'-'+('min' if k=='minWidth' else k)]=str(v) if k=='cols' else f'{v}px'
    d['hit-min']=str(SHARED['hitArea']['coarseMin'])+'px'
    d['hit-gap']=str(SHARED['hitArea']['coarseGap'])+'px'
    return {f'--ui-{k}':v for k,v in d.items()}
def css(t):
    arr=[f'[data-style="{t["style"]}"][data-theme="{t["theme"]}"] {{']
    for k,v in variables(t).items():arr.append(f'  {k}: {v};')
    arr.append('}')
    return '\n'.join(arr)+'\n'
def contrastpairs(t):
    c=t['color']
    vals=[]
    def pair(f,b,r):
        v=contrast(c[f],c[b])
        vals.append(dict(fg=f,bg=b,minimum=r,ratio=round(v,3),passed=v>=r))
    for b in ['canvas','surface','raised','overlay','inset','tint']:
        for f in ['text','muted','link','success','info','danger','warning']:pair(f,b,4.5)
        for f in ['focus','outline']:pair(f,b,3)
    for b in ['accent','hover','pressed']:pair('on-accent',b,4.5)
    for f in ['success','info','danger','warning']:pair(f,f+'-tint',4.5)
    return vals
