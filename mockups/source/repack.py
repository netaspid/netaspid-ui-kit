"""Reassemble in an empty destination with Python 3.10+ and the local files."""
from pathlib import Path
import sys,shutil,hashlib,zipfile,base64,json,re,subprocess
from token_css import css,contrastpairs
src=Path(__file__).resolve().parents[1]
def encode(blob):return base64.b64encode(blob).decode()
def read(rel):return (src/rel).read_text(encoding='utf-8')
def js(rel):return json.loads(read(rel))
def serial(obj):return json.dumps(obj,ensure_ascii=False,indent=2)+'\n'
def write(rel,v):
    p=dest/rel;p.parent.mkdir(parents=True,exist_ok=True)
    p.write_text(v if isinstance(v,str) else serial(v),encoding='utf-8',newline='\n')
def package():
    shutil.copytree(src,dest,ignore=shutil.ignore_patterns('__pycache__','*.pyc','.DS_Store','.git','Thumbs.db'))
    cat=js('tokens/catalog.json');shared=js('tokens/shared.json')
    allm={};report={}
    for key in cat['combinations']:
        t=js('tokens/'+key+'.json');t['shared']=shared;t['version']=shared['version']
        sheet=css(t);svg=read('art/'+key+'.svg')
        write('tokens/'+key+'.json',t);write('css/'+key+'.css',sheet)
        allm[key]=dict(tokens=t,css=sheet,art=svg);report[key]=contrastpairs(t)
    write('qa/contrast.json',report)
    write('css/foundations.css','\n'.join('@import url("./'+k+'.css");' for k in allm)+'\n')
    fonts=read('fonts/fonts.css')
    for f in (src/'fonts').rglob('*.ttf'):
        fonts=fonts.replace(f.relative_to(src/'fonts').as_posix(),'data:font/ttf;base64,'+encode(f.read_bytes()))
    fonts+='\n/*\n'+'\n'.join(read('fonts/'+k+'/OFL.txt') for k in ['montserrat','ibm-plex-sans'])+'\n*/'
    icons={f.stem:read(f) for f in sorted((src/'icons').glob('*.svg'))}
    logos={f.stem:read(f) for f in sorted((src/'marks').glob('*.svg'))}
    data=dict(styles=cat['styles'],themes=cat['themes'],sections=cat['sections'],icons=icons,logos=logos,shared=shared,all=allm)
    reg=js('components/registry.json')
    data.update(productPages=cat['productPages'],groups=reg['groups'],products={r['name']:js(r['file']) for r in reg['current'] if r['scope']=='product'},glyphs=js('icons/catalog.json'))
    write('qa/routes.json',[dict(style=k.split('/')[0],theme=k.split('/')[1],section=p,url='index.html#'+k+'/'+p) for k in allm for p in list(cat['sections'])+['compare/themes','compare/styles']+cat['productPages']])
    marks=''.join('<symbol viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" id="ui-'+name+'">'+svg.split('>',1)[1].split('</svg>')[0]+'</symbol>' for name,svg in icons.items())
    write('icons/sprite/ui-kit.svg','<svg xmlns="http://www.w3.org/2000/svg"><defs>'+marks+'</defs></svg>')
    html=read('source/shell.html')
    ic='<span class="ico" aria-hidden="true">'+icons['download']+'</span>'
    action='<button class="btn primary" data-save="json" title="Скачать токены выбранного варианта в JSON">'+ic+'<span><span class="hide-xs">Скачать </span>JSON</span></button>'
    for k,v in dict(MARK=encode(logos['kit'].encode()),FONTS=fonts,LOGO=logos['kit'],JS=read('source/preview.js')+'\n'+read('source/catalog.js')+'\n'+read('source/scenarios.js')+'\n'+read('source/domains.js')+'\n'+read('source/records.js')+'\n'+read('source/studio.js')+'\n'+read('source/atlas.js'),CSS=read('source/layout.css')+'\n'+read('source/components.css')+'\n'+read('source/scenarios.css')+'\n'+read('source/domains.css')+'\n'+read('source/studio.css'),JSON=json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('</','<\\/'),DOWNLOAD=action).items():
        html=html.replace('@@'+k+'@@',v)
    write('index.html',html)
    if __import__('os').getenv('CAPTURE')=='1': subprocess.run(['node',str(dest/'qa/render.cjs'),'--sync'],check=True)
    files=sorted(p for p in dest.rglob('*') if p.is_file() and p!=dest/'manifest.json')
    manifest=js('manifest.json')
    manifest.update(version=shared['version'],files={p.relative_to(dest).as_posix():dict(sha256=hashlib.sha256(p.read_bytes()).hexdigest(),bytes=p.stat().st_size) for p in files})
    write('manifest.json',manifest)
    subprocess.run([sys.executable,'-B',str(dest/'qa/check.py')],check=True)
    with zipfile.ZipFile(dest.parent/'mockups.zip','x',compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        for f in sorted(dest.rglob('*')):
            if f.is_file():z.write(f,'mockups/'+f.relative_to(dest).as_posix())
    print('Created',dest.parent/'mockups.zip')
if __name__=='__main__':
    if len(sys.argv)!=2:sys.exit('Usage: python -B source/repack.py <empty-output-folder>')
    target=Path(sys.argv[1]).resolve();dest=target/'mockups'
    if target.is_relative_to(src) or (target.exists() and (not target.is_dir() or any(target.iterdir()))):
        sys.exit('Provide a new or empty destination outside mockups.')
    package()
