'use strict';
const data=JSON.parse(document.getElementById('data').textContent);
const {styles,themes,sections,icons,logos,shared,all}=data;
const q=s=>document.querySelector(s), each=(obj,fn)=>Object.entries(obj).map(([k,v],i)=>fn(k,v,i)).join('');
const esc=s=>String(s).replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[x]);
const icon=n=>`<span class="ico" aria-hidden="true">${icons[n]}</span>`;
const logo=n=>`<span class="logo" aria-hidden="true">${logos[n]}</span>`;
const sm=window.matchMedia('(max-width: 900px)');
const drawer=q('#drawer');
let S='enterprise',T='light',P='overview',mode='themes',insMode='vars',insFilter='',timer,toastTimer,focusFrom,opened=false;
let t,c,brand,base;
const pick=(s=S,h=T)=>all[s+'/'+h];
const fontCSS=v=>`${v.weight} ${v.size/16}rem/${v.lineHeight/16}rem '${v.family}',sans-serif`;
function ratio(a,b){
 const calc=z=>[.2126,.7152,.0722].reduce((r,w,i)=>{let v=parseInt(z.slice(1+i*2,3+i*2),16)/255;return r+w*(v<.04045?v/12.92:((v+.055)/1.055)**2.4)},0);
 let vals=[calc(a),calc(b)].sort((x,y)=>x-y);return (vals[1]+.05)/(vals[0]+.05)
}
function ink(h){return ratio(h,'#FFFFFF')>ratio(h,'#000000')?'#FFFFFF':'#000000'}
function setShell(){
 const dark=t.dark;const l=document.documentElement;
 const neutralDark=T==='graphite'||T==='oled';
 const vars={bg:c.canvas,paper:c.surface,fg:c.text,muted:c.muted,dim:c.muted,line:c.border,soft:c.inset,hi:c.accent,hiText:c.link,hiFaded:c.tint,hiOn:c['on-accent'],
 's-elev':dark?'none':'0 2px 6px rgba(13, 33, 75, .022)',
 r:S==='soft'?'18px':S==='premium'?'16px':S==='minimal'?'10px':'13px',
 round:t.radius.lg+'px',corner:t.radius.sm+'px',displayFont:fontCSS(t.typography.display),displayTrack:t.typography.display.tracking+'em',
 seg:`color-mix(in srgb,${c.surface} 94%, transparent)`,segLine:`color-mix(in srgb,${c.accent} 9%, ${c.surface})`,
 hero1:`color-mix(in srgb,${c.accent} ${dark?5:3}%,${c.surface})`,
 hero2:`color-mix(in srgb,${c.accent} ${dark?12:12}%,${c.surface})`,
 hero3:`color-mix(in srgb,${c.accent} ${dark?7:6}%,${c.surface})`,
 heroBorder:`color-mix(in srgb,${c.accent} ${dark?18:16}%,${c.surface})`};
 Object.entries(vars).forEach(([k,v])=>l.style.setProperty('--'+k,v));
 l.style.colorScheme=neutralDark?'dark':'light';
 l.dataset.style=S;l.dataset.theme=T;
}
function target(s,h,p,m=mode){return '#'+[s,h,p,...(p==='compare'?[m]:[])].join('/')}
function go(s=S,h=T,p=P,m=mode){
 const to=target(s,h,p,m);
 if(location.hash===to){render();window.scrollTo(0,0)}else location.hash=to;
}
function parseRoute(){
 const [s,h,p,m]=location.hash.slice(1).split('/');
 S=Object.hasOwn(styles,s)?s:'enterprise';T=Object.hasOwn(themes,h)?h:'light';
 P=(Object.hasOwn(sections,p)||p==='compare'||data.productPages.includes(p))?p:'catalog';
 mode=m==='styles'?'styles':'themes';base=pick();t=base.tokens;c=t.color;brand=styles[S]
}
function updateToggle(){
 let a=q('#toggle-nav'),mobile=sm.matches;
 a.innerHTML=icon(mobile?(opened?'close':'menu'):'panel');
 a.setAttribute('aria-expanded',String(mobile?opened:!document.body.classList.contains('collapsed')));
 a.setAttribute('aria-label',(a.getAttribute('aria-expanded')==='true'?'Свернуть':'Развернуть')+' меню');
}
function sideOpen(on){
 opened=on&&sm.matches;document.body.classList.toggle('open',opened);
 q('#scrim').hidden=!opened;q('#main').inert=opened;q('.wordmark').inert=opened;q('.tools').inert=opened;q("#catalogTop").inert=opened;updateToggle()
}
sm.addEventListener('change',()=>{document.body.classList.remove('collapsed');sideOpen(false)});
function sidebar(){
 q('#side').innerHTML=libraryLinks()+`<nav class="sidegroup" aria-label="Стили"><h2 class="slabel">Стили</h2>${each(styles,(k,s)=>`<a href="${target(k,T,P,mode)}" class="navrow" ${S===k?'aria-current="true"':''}>${logo(k)}${s.name}${S===k?'<span class="tick">'+icon('check')+'</span>':''}</a>`)}</nav>
 <nav class="sidegroup" aria-label="Разделы"><h2 class="slabel">Разделы</h2>${each(sections,(k,label)=>`<a class="navrow" href="${target(S,T,k)}" ${P===k?'aria-current="page"':''}>${icon(k==='shadow'?'double':k)}${label}</a>`)}</nav>
 <div class="sbottom"><button class="navrow" data-do="tokens">${icon('code')}Токены стиля</button></div>`;
 q('#current').textContent=sections[P]||'Сравнение';
 const btn=q('#compare');btn.classList.toggle('active',P==='compare');btn.setAttribute('aria-pressed',String(P==='compare'));
 btn.innerHTML=icon(P==='compare'?'overview':'compare')+'<span class="act">'+(P==='compare'?'К обзору':'Сравнить')+'</span>';btn.setAttribute('aria-label',P==='compare'?'К обзору':'Сравнить');
 updateToggle()
}
function themeswitch(){
 return `<div class="segment segThemes" role="group" aria-label="Цветовая тема">${each(themes,(k,label)=>`<button aria-pressed="${T===k}" data-theme-key="${k}">${icon(k)}${label}</button>`)}</div>`
}
const cpy=(val,text,tip='Скопировать значение',cls='')=>`<button type="button" class="copy code ${cls}" data-copy="${esc(val)}" title="${esc(tip)}" aria-label="${esc(tip+': '+val)}">${esc(text??val)}${icon('copy')}</button>`;
function hero(){
 return `<section class="hero"><div class="heroText"><h1>${brand.name}</h1><p>${brand.desc}</p><div class="switchwrap">${themeswitch()}</div></div><div class="art" aria-hidden="true">${base.art}</div></section>`
}
function card(label,content,tail='',cls=''){
 return `<section class="card ${cls}"><div class="cardHead"><h2>${label}</h2>${tail}</div>${content}</section>`
}
function summary(k,inside,wide=false){
 return `<section class="card ${wide?'mainTile':'miniTile'}"><button class="cardHead" data-page="${k}" aria-label="Открыть раздел «${sections[k]}»"><h2>${sections[k]}</h2>${icon('expand')}</button>${inside}</section>`
}
function scale(k,detail=false){
 const active=k==='accent'?c.accent:c.text,colors=t.palette[k],name=k==='accent'?'Акцентная':'Нейтральная';
 return `<div class="${detail?'scaleDetail':'scale'}"><div class="between scaleTop"><span class="label">${name}${detail&&k==='accent'?' · '+brand.accent:''}</span>${cpy(active,active,'Скопировать '+(k==='accent'?'акцент':'цвет текста'))}</div><div class="swatches">
 ${each(colors,(level,hex)=>`<button class="swatch" aria-label="${name}, ${level}, копировать ${hex}" title="${level} · ${hex}" style="--sample:${hex};--on:${ink(hex)}" data-copy="${hex}">${hex===active?icon('check'):''}</button>`)}</div>
 ${detail?`<div class="scLabels">${each(colors,lv=>`<span>${lv}</span>`)}</div>`:''}</div>`
}
function typeSmall(){
 return '<div class="specimens">'+['h1','body'].map((k,i)=>{
  let v=t.typography[k];
  return `<div class="specimen"><span aria-hidden="true" class="aa" style="font-family:'${v.family}';font-weight:${v.weight};color:${i?'var(--fg)':'var(--hiText)'}">Aa</span><div><span class="tname">${v.family}</span><div class="small">${i?'Основной текст':'Заголовки'}</div></div><span class="weight">${v.weight===700?'Bold':'Regular'} · ${v.weight}</span></div>`
 }).join('')+'</div>'
}
// Continuous-corner drawing shared with the geometry sheet.
function shapePath(w,h,r,s){
 const v=Math.min(r*(1+s*.75),w/2,h/2), z=v*(.447715-.31*s);
 return `M${v},0H${w-v} C${w-z},0 ${w},${z} ${w},${v} V${h-v} C${w},${h-z} ${w-z},${h} ${w-v},${h} H${v} C${z},${h} 0,${h-z} 0,${h-v} V${v} C0,${z} ${z},0 ${v},0Z`
}
function shape(r,s){
 let v=Math.min(48,r*3.1*(1+s*.75)),z=v*(.447715-.31*s);
 return `<svg aria-hidden="true" viewBox="0 0 78 58" fill="none"><path d="M7 2v52h68M3 9h70M62 3v54" stroke="${c.link}" stroke-opacity=".46" stroke-dasharray="3 3"/><path d="M7 48V${9+v}C7 ${9+z} ${7+z} 9 ${7+v} 9H62V48Z" fill="${c.tint}"/><path d="M7 48V${9+v}C7 ${9+z} ${7+z} 9 ${7+v} 9H62" stroke="${c.link}" stroke-width="2"/><path d="M7 47v5m55-41V6" stroke="${c.link}" stroke-width="1.5"/><circle cx="7" cy="48" r="2.6" fill="${c.link}"/><circle cx="62" cy="9" r="2.6" fill="${c.link}"/></svg>`
}
const surfaces={canvas:'Фон',surface:'Основная',raised:'Поднятая',overlay:'Верхний слой',inset:'Углубление'};
function samples(k){
 let s='';
 if(k==='surface')s=['canvas','surface','inset'].map((id,i)=>`<button class="sample" title="Скопировать ${c[id]}" data-copy="${c[id]}"><span class="square" style="--fill:${c[id]};--outline:${c.border}"></span>${['Фон','Основная','Углубление'][i]}</button>`).join('');
 else if(k==='shadow')s=['sm','md','lg'].map((id,i)=>`<button class="sample" title="Скопировать CSS тени ${id.toUpperCase()}" data-copy="${t.shadow[id]}"><span class="square" style="--fill:${c.raised};--elev:${t.shadow[id]}"></span>${['Лёгкая','Средняя','Глубокая'][i]}</button>`).join('');
 else s=each(t.radius,(id,r)=>`<button class="sample" title="Радиус ${r} px, сглаживание ${Math.round(100*t.smoothing[id])}%" data-copy="${r}px"><span class="shapePic">${shape(r,t.smoothing[id])}</span>${r} px</button>`);
 return `<div class="samples ${k==='shadow'?'shadows':''}">${s}</div>`
}
function tempProps(u){
 let v=u.color;
 return `--cv:${v.canvas};--t:${v.text};--p:${v.surface};--b:${v.border};--m:${v.muted};--acc:${v.accent};--lnk:${v.link};--rr:${u.radius.md}px;--cr:${u.radius.lg+4}px;--sh:${u.shadow.sm};--metric:${fontCSS(u.typography.h3)}`
}
function demo(){
 return `<span class="demo"><span class="demoLabel">${icon('drive')}Пул NVMe</span><span class="demoVal">66 ТБ</span><span class="meter"><i></i></span><span class="demoMeta"><span>из 96 ТБ</span><span>68,75 %</span></span></span>`
}
function fourTiles(){
 return `<section class="themeTray"><div class="between"><h2 class="h2">Цветовые темы</h2><button class="textbtn" data-do="compare">${icon('compare')}Сравнить темы</button></div><div class="colorGrid">${each(themes,(h,title)=>{
 let u=pick(S,h).tokens;
 return `<button data-theme-key="${h}" class="preview ${T===h?'picked':''}" style="${tempProps(u)}" aria-pressed="${T===h}"><span class="tTitle">${icon(h)}${title}${T===h?icon('check'):''}</span>${demo()}</button>`
 })}</div></section>`
}
function overview(){
 return hero()+`<div class="over">${summary('palette',scale('accent')+scale('neutral'),true)}${summary('type',typeSmall(),true)}${summary('surface',samples('surface'))}${summary('shadow',samples('shadow'))}${summary('geometry',samples('geometry'))}</div>`+fourTiles()
}
function pageTop(){
 return `<div class="pageTop"><div><div class="plainTitle">${logo(S)}${brand.name}</div><h1>${sections[P]||'Сравнение'}</h1></div>${themeswitch()}</div>`
}
const roles={...surfaces,text:'Основной текст',muted:'Вторичный текст',disabled:'Недоступный текст',border:'Разделитель',outline:'Контур элемента',accent:'Акцент','on-accent':'Текст на акценте',hover:'При наведении',pressed:'При нажатии',tint:'Акцентный фон',link:'Ссылка',focus:'Фокус',selection:'Выделение',success:'Успех',warning:'Внимание',danger:'Ошибка',info:'Информация'};
function tokenList(keys){
 return `<div class="tokenList">${keys.map(k=>`<div class="tokenRow"><span class="tokenPatch" style="background:${c[k]}"></span><span><span class="label">${roles[k]||(roles[k.split('-')[0]]+' · фон')}</span><span class="code">${k}</span></span>${cpy(c[k])}</div>`).join('')}</div>`
}
function palette(){
 const pairs=[['text','surface'],['muted','surface'],['link','surface'],['on-accent','accent'],['success','success-tint'],['danger','danger-tint'],['warning','warning-tint'],['info','info-tint']];
 return card('Цветовые шкалы',scale('accent',true)+scale('neutral',true),'<span class="small">Нажмите на цвет для копирования</span>')+
 card('Текст и границы',tokenList(['text','muted','disabled','border','outline','focus']))+
 card('Акцент и состояния',tokenList(['accent','on-accent','hover','pressed','link','tint','selection']))+
 card('Цвета статусов',tokenList(['success','success-tint','warning','warning-tint','danger','danger-tint','info','info-tint']))+
 card('Контраст текста',`<div class="contrastList">${pairs.map(([f,b])=>`<div class="contrastRow" style="--pair:${c[b]};--pairText:${c[f]}"><span>${roles[f]}</span><b>${ratio(c[b],c[f]).toFixed(2).replace('.',',')} ∶ 1</b></div>`).join('')}</div>`,'<span class="small">Цель ≥ 4,5 ∶ 1</span>')
}
function typography(){
 return card('Шкала текста',`<input type="text" class="control" id="typeTester" aria-label="Текст для проверки шрифтов" placeholder="Введите свой текст для проверки шрифтов" maxlength="160" autocomplete="off">
 <div class="fontList">${each(t.typography,(k,v)=>{
  const str=({display:'Хранилище',h1:'Система хранения',h2:'Состояние кластера',h3:'Дисковые полки',lead:'Доступная ёмкость пула',body:'Все контроллеры работают штатно.',label:'Имя тома',data:'98 421 IOPS · 0,42 мс',caption:'Обновлено в 14:32:08'})[k];
  let css=`font: ${fontCSS(v)}; letter-spacing: ${v.tracking}em; font-variant-numeric: ${v.numeric};`;
  return `<button class="fontRow" title="Скопировать CSS" data-copy="${esc(css)}"><span class="small">${v.label}</span><span class="fExample" style="--f:${fontCSS(v)};--sz:${v.size}px;--tr:${v.tracking}em;font-variant-numeric:${v.numeric}" data-original="${str}">${str}</span><span class="fontMeta"><span class="small">${v.family} · ${v.weight}</span><span class="code">${v.size} / ${v.lineHeight} px</span></span></button>`
 })}</div>`,'<span class="small">Размер / интерлиньяж</span>')+`<div class="tileGrid">${['Montserrat','IBM Plex Sans'].map((font,i)=>card(font,`<div class="familyBlock" style="font-family:'${font}'"><div class="alphabet" style="font-weight:700">Аа Бб Вв Гг Дд Её Жж Зз Ии Йй Кк Лл</div><div class="alphabet">Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj</div><div class="alphabet">0123456789 · № % ₽ ±</div></div>`,'<span class="small">400 / 700</span>')).join('')}</div>`
}
function surfaceSheet(){
 let stack='';
 for(const k of ['overlay','raised','surface','canvas'])stack=`<div class="stackDemo" style="background:${c[k]};box-shadow:${t.shadow[({overlay:'lg',raised:'md',surface:'sm',canvas:'none'})[k]]}"><div class="row"><span>${surfaces[k]}</span>${cpy(c[k])}</div>${stack}</div>`;
 return card('Иерархия слоёв',stack)+card('Цвета поверхностей',tokenList(Object.keys(surfaces)))+card('Контуры',tokenList(['border','outline','focus','tint']))
}
function shadowsSheet(){
 return `<div class="bigGrid">${['sm','md','lg'].map((k,i)=>card(['Лёгкая','Средняя','Глубокая'][i],`<div class="slab"><span style="--elev:${t.shadow[k]};--fill:${c.raised}"></span></div><div class="bcopy"><span>${['Карточка','Меню и подсказки','Диалоговое окно'][i]}</span>${cpy(t.shadow[k],'CSS')}</div><pre class="snippet">box-shadow: ${t.shadow[k]};</pre>`,`<span class="small">${k.toUpperCase()}</span>`)).join('')}</div>`+
 card('Глубина тени',`<div class="slab" style="min-height:220px"><span id="elevation" style="--elev:${t.shadow.md};--fill:${c.raised}"></span></div><div class="segment" role="group" aria-label="Степень тени">${['none','sm','md','lg'].map((k,i)=>`<button aria-pressed="${i===2}" data-shadow="${k}">${['Без тени','SM','MD','LG'][i]}</button>`).join('')}</div>`)
}

function table(cols,rows){return `<div class="tableBox"><table><thead><tr>${cols.map(k=>'<th scope="col">'+k+'</th>').join('')}</tr></thead><tbody>${rows.map(a=>`<tr>${a.map(v=>'<td>'+v+'</td>').join('')}</tr>`).join('')}</tbody></table></div>`}
function geometry(){
 return `<div class="bigGrid">${each(t.radius,(k,r,i)=>{
  let s=t.smoothing[k];
  return card('Радиус '+r+' px',`<div class="slab"><svg width="155" height="108" viewBox="0 0 154 108" role="img" aria-label="Скругление ${r} пикселей"><path d="${shapePath(150,104,r*3.4,s)}" transform="translate(2 2)" stroke="${c.link}" stroke-width="1.5" fill="${c.tint}"/></svg></div><div class="bcopy"><span class="small">${s?'Squircle · '+Math.round(s*100)+' %':'Круговая дуга'}</span>${cpy(r+'px')}</div>`,`<span class="small">${k.toUpperCase()}</span>`)
 })}</div>`+
 `<div class="tileGrid">${card('Шкала отступов',`<div class="spaces">${shared.space.map(v=>`<button class="spaceRow" title="Скопировать ${v} px" data-copy="${v}px"><span class="code">${v} px</span><i style="--length:${v*.72}%"></i></button>`).join('')}</div>`)}
 ${card('Размеры элементов',`<div class="rules">${each(shared.sizes,(k,v)=>`<div class="sizeRow"><b>${k}</b><i style="height:${v.height}px">${v.height} px</i><span class="small">Значок ${v.icon} px</span></div>`)}</div>`)}</div>`+
 card('Плотность',densityExample()+table(['Режим','Размер','Строка, px','Внутри, px','Между, px'],Object.values(shared.density).map((v,i)=>[['Компактный','Обычный','Свободный'][i],v.default,v.dataRow,v.inset,v.gap])))+
 card('Адаптивная сетка',table(['Экран','Ширина от, px','Колонки','Между, px','Поля, px'],shared.breakpoints.map((v,i)=>[['Смартфон','Планшет','Ноутбук','Монитор','Широкий','Видеостена'][i],v.minWidth,v.cols,v.gutter,v.margin])))+
 card('Ритм движения',motionExample()+table(['Характер','Быстро','Обычно','Медленно'],[[({instant:'Прямая реакция',fade:'Плавная смена',ripple:'Волна',press:'Нажатие',glow:'Свечение и морфинг'})[t.motion.effect],...['fast','normal','slow'].map(k=>t.motion[k]+' мс')]]))
}
function compare(){
 const variants=mode==='themes'?Object.keys(themes).map(h=>[S,h]):Object.keys(styles).map(s=>[s,T]);
 return `<div class="between compareBar"><div class="segment" role="group" aria-label="Что сравнить"><button data-mode="themes" aria-pressed="${mode==='themes'}">Четыре темы</button><button data-mode="styles" aria-pressed="${mode==='styles'}">Пять стилей</button></div><span class="small">Выберите вариант, чтобы открыть его обзор</span></div><div class="tileGrid comparison">${variants.map(([s,h])=>{
 let obj=pick(s,h).tokens, v=obj.typography.h1,active=S===s&&T===h;
 return `<button data-variant="${s}/${h}" class="preview ${active?'picked':''}" style="${tempProps(obj)}"><span class="variantName">${mode==='themes'?icon(h)+themes[h]:logo(s)+styles[s].name}${active?icon('check'):''}</span><span class="vartype"><span class="aa" style="font-family:'${v.family}';font-weight:${v.weight};color:var(--lnk)">Аа</span><span>${v.family} · ${v.weight}<br>IBM Plex Sans · 400</span></span>
 ${each(obj.palette,(k,a)=>`<span class="varpalette">${Object.values(a).map(color=>`<i style="background:${color}"></i>`).join('')}</span>`)}
 <span class="varinfo"><span class="code">${obj.color.accent}</span><span>Радиусы ${Object.values(obj.radius).join(' / ')} px</span><span>${obj.motion.normal} мс</span></span>${demo()}</button>`
 }).join('')}</div>`
}
function render(){
 parseRoute();setShell();sidebar();sideOpen(false);if(renderCatalog())return;
 const body=({overview,palette,type:typography,surface:surfaceSheet,shadow:shadowsSheet,geometry,compare})[P]();
 q('#main').innerHTML=`<div class="wrap ${P==='overview'?'':'detail'}">${P==='overview'?'':pageTop()}${body}<div class="foot"><span>${brand.name} · ${themes[T]} · v${shared.version}</span><button class="textbtn" data-do="tokens">${icon('code')}Открыть токены</button></div></div>`;
 document.title=`${brand.name} · ${themes[T]} · ${sections[P]||'Сравнение'} — UI Kit`;
 if(P==='type'&&tester){q('#typeTester').value=tester;typeSample(tester)}
}
let tester='', density='regular';
function typeSample(v){tester=v;document.querySelectorAll('.fExample').forEach(el=>{el.textContent=v||el.dataset.original})}
function notify(text,ok=true){
 clearTimeout(timer);
 if(drawer.open){q('#insStatus').textContent=text;timer=setTimeout(()=>{if(q('#insStatus'))q('#insStatus').textContent=''},2300);return}
 const el=q('#toast');el.innerHTML=(ok?icon('check'):icon('info'))+esc(text);el.classList.add('show');
 timer=setTimeout(()=>el.classList.remove('show'),2100)
}
async function clip(txt){
 let done=false;
 try{await navigator.clipboard.writeText(txt);done=true}catch{
 let e=document.createElement('textarea');e.value=txt;e.style.cssText='position:fixed;top:-1500px;opacity:.001';let prev=document.activeElement;
 (drawer.open?drawer:document.body).append(e);e.select();try{done=document.execCommand('copy')}catch{}e.remove();prev?.focus({preventScroll:true});
 }
 if(done)notify(txt.length<21?'Скопировано · '+txt:'Скопировано в буфер');
 else window.prompt('Скопируйте значение',txt)
}
function exportString(){
 return insMode==='css'?base.css:JSON.stringify(t,null,2)
}
function exportToken(fmt){
 const b=new Blob([fmt==='css'?base.css:JSON.stringify(t,null,2)+'\n'],{type:fmt==='css'?'text/css;charset=utf-8':'application/json;charset=utf-8'});
 const url=URL.createObjectURL(b),el=document.createElement('a');el.href=url;el.download=S+'-'+T+'.'+fmt;
 (drawer.open?drawer:document.body).append(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
function inspect(){
 const box=q('#insResults');let count=0;
 if(insMode!=='vars'){box.innerHTML='<pre>'+esc(exportString())+'</pre>';return}
 const v=base.css.trim().split('\n').slice(1,-1).map(l=>{let i=l.indexOf(':');return [l.slice(0,i).trim(),l.slice(i+1,-1).trim()]});
 box.innerHTML=v.filter(([k,v])=>(k+' '+v).toLowerCase().includes(insFilter.trim().toLowerCase())).map(([k,v])=>{
  count++;return `<button class="prop" data-copy="${esc(v)}" title="Скопировать значение"><b style="--v:${v.startsWith('#')?v:'var(--soft)'};${k.includes('radius')?'border-radius:'+v+';':k.includes('shadow')?'box-shadow:'+v+';':''}"></b><span><span class="code">${esc(k)}</span><span class="small">${esc(v)}</span></span>${icon('copy')}</button>`
 }).join('') || '<p class="caption">Нет совпадений. Попробуйте другое название или HEX.</p>';
 q('#tokenCount').textContent='Токены · '+count
}
function initDrawer(){
 drawer.innerHTML=`<div class="insHead"><div class="between"><div><h2 id="ins-title">Токены стиля</h2><p class="caption">${brand.name} · ${themes[T]}</p></div><button data-do="exit" class="iconbtn" aria-label="Закрыть">${icon('close')}</button></div>
 <div class="segment" role="group" aria-label="Формат токенов">${['vars','json','css'].map((k,i)=>`<button data-format="${k}" aria-pressed="${insMode===k}" ${!i?'id="tokenCount"':''}>${['Токены','JSON','CSS'][i]}</button>`).join('')}</div>
 ${insMode==='vars'?`<input type="search" class="control" id="insSearch" placeholder="Например, radius или #145BFA" aria-label="Поиск по названию или значению" value="${esc(insFilter)}"><div class="row"><button class="btn" aria-label="Скачать JSON" data-save="json">${icon('download')}JSON</button><button class="btn" aria-label="Скачать CSS" data-save="css">${icon('download')}CSS</button></div>`:`<div class="row"><button class="btn" data-do="copyAll">${icon('copy')}Копировать</button><button data-save="${insMode}" class="btn primary">${icon('download')}Скачать ${insMode.toUpperCase()}</button></div>`}<div id="insStatus" role="status"></div></div><div class="insBody" id="insResults"></div>`;
 inspect();
 if(!drawer.open)drawer.showModal();drawer.scrollTop=0;
 (q('#insSearch')||q('[data-format="'+insMode+'"]')).focus({preventScroll:true})
}
drawer.addEventListener('close',()=>{document.body.style.overflow='';if(focusFrom?.isConnected)focusFrom.focus({preventScroll:true})});
drawer.addEventListener('click',e=>{if(e.target===drawer&&e.clientX<drawer.getBoundingClientRect().left)drawer.close()});
document.addEventListener('input',e=>{
 if(e.target.id==='typeTester')typeSample(e.target.value);
 if(e.target.id==='insSearch'){insFilter=e.target.value;inspect();drawer.scrollTop=0}
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&opened){sideOpen(false);q('#toggle-nav').focus()}
 if(e.key==='Tab'&&opened){
 const items=[q('#toggle-nav'),...q('#side').querySelectorAll('button,a')];const start=items[0],end=items[items.length-1];
 if(e.shiftKey&&document.activeElement===start){e.preventDefault();end.focus()}
 else if(!e.shiftKey&&document.activeElement===end){e.preventDefault();start.focus()}
 }
 const el=e.target.closest('.segment button');
 if(el&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
  e.preventDefault();let arr=Array.from(el.parentElement.querySelectorAll('button'));let i=arr.indexOf(el);
  let next=e.key==='Home'?0:e.key==='End'?arr.length-1:(i+arr.length+(e.key==='ArrowLeft'?-1:1))%arr.length;
  arr[next].focus();arr[next].click()
 }
});
let focusKey='';
document.addEventListener('click',e=>{
 const hit=e.target.closest('[data-do],button,a');if(!hit)return;
 const d=hit.dataset;
 if(hit.matches('a[href^="#"]')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
  if(opened)sideOpen(false);
  if(hit.hash===location.hash){window.scrollTo(0,0);q('#main').focus({preventScroll:true})}
 }
 if(d.page)go(S,T,d.page);
 if(d.themeKey){focusKey=e.detail===0?'.segThemes [data-theme-key="'+d.themeKey+'"]':'';if(d.themeKey===T){window.scrollTo(0,0);focusKey=''}else go(S,d.themeKey,P)}
 if(d.variant){let [s,h]=d.variant.split('/');go(s,h,'overview')}
 if(d.copy)clip(d.copy);
 if(d.shadow){q('#elevation').style.setProperty('--elev',t.shadow[d.shadow]);document.querySelectorAll('[data-shadow]').forEach(node=>node.setAttribute('aria-pressed',String(node===hit)))}
 if(d.mode&&d.mode!==mode){focusKey='[data-mode="'+d.mode+'"]';go(S,T,'compare',d.mode)}
 if(d.format){insMode=d.format;initDrawer()}
 if(d.save)exportToken(d.save);
 switch(d.do){
  case 'sidebar':if(sm.matches){sideOpen(!opened);if(opened)q('#side a').focus()}else{document.body.classList.toggle('collapsed');updateToggle()}break;
  case 'closeNav':sideOpen(false);break;
  case 'compare':go(S,T,P==='compare'?'overview':'compare','themes');break;
  case 'tokens':focusFrom=hit;if(opened){sideOpen(false);focusFrom=q('#toggle-nav')}insFilter='';insMode='vars';document.body.style.overflow='hidden';initDrawer();break;
  case 'copyAll':clip(exportString());break;
  case 'exit':drawer.close();break;
 }
});
window.addEventListener('hashchange',()=>{if(drawer.open)drawer.close();render();window.scrollTo(0,0);if(focusKey){q(focusKey)?.focus({preventScroll:true});focusKey=''}else q('#main').focus({preventScroll:true})});


function densityExample(){
 const v=shared.density[density];
 return `<div class="segment dens" role="group" aria-label="Плотность строк">${each(shared.density,(k,_,i)=>`<button aria-pressed="${k===density}" data-density="${k}">${['Компактно','Обычно','Свободно'][i]}</button>`)}</div>
 <div class="densityDemo" style="--rowH:${v.dataRow}px;--gapD:${v.gap}px;--inset:${v.inset}px">${['Пул NVMe','Пул SSD','Архив'].map((l,i)=>`<div>${icon(['drive','disk','storage'][i])}${l}<b>${[66,32,175][i]} ТБ</b></div>`).join('')}</div>`
}
function motionExample(){
 return `<div class="probePad"><button data-pulse="true" class="pulse" aria-label="Проверить эффект нажатия" style="--push:${c.pressed};--elev:${t.shadow.md}">${icon('surface')}</button><span class="small">Нажмите на образец, чтобы проверить отклик</span></div>`
}
document.addEventListener('click',e=>{
 const hit=e.target.closest('button[data-density],[data-pulse]');if(!hit)return;
 if(hit.dataset.density){
  density=hit.dataset.density;
  const demo=q('.densityDemo'),d=shared.density[density];
  document.querySelectorAll('button[data-density]').forEach(n=>n.setAttribute('aria-pressed',String(n===hit)));
  demo.style.cssText=`--rowH:${d.dataRow}px;--gapD:${d.gap}px;--inset:${d.inset}px`;return
 }
 const cfg=t.feedback;
 if(!cfg.duration||window.matchMedia('(prefers-reduced-motion: reduce)').matches||!hit.animate)return;
 const opts={duration:cfg.duration,easing:t.motion.standard};
 if(t.motion.effect==='ripple'){
  const r=hit.getBoundingClientRect();const mark=document.createElement('i');
  mark.style.left=((e.detail?e.clientX-r.left:r.width/2)-185)+'px';mark.style.top=((e.detail?e.clientY-r.top:r.height/2)-185)+'px';
  hit.append(mark);const anim=mark.animate([{transform:'scale(0)',opacity:cfg.opacity},{transform:'scale(1)',opacity:0}],opts);
  anim.onfinish=anim.oncancel=()=>mark.remove()
 }else{
  const pressed={transform:'scale('+cfg.pressedScale+')',opacity:cfg.opacity};
  if(cfg.blur)Object.assign(pressed,{boxShadow:`0 0 ${cfg.blur}px color-mix(in srgb,${c.accent} ${100*cfg.glowOpacity}%,transparent)`,borderRadius:cfg.peakRadius+'px'});
  hit.getAnimations().forEach(a=>a.cancel());hit.animate([{},Object.assign({offset:.34},pressed),{}],opts)
 }
});

