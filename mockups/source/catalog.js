
// Каталог автономных интерактивных макетов
const {products,groups,glyphs}=data, popup=q('#demoDialog'), allNames=Object.keys(products);
const featured=['Select','FilterCondition','PersonPicker','SizeScale','SearchableMultiSelect','Combobox','SegmentedControl','Radar','ColorRamp','RoomSwitcher','MetricSelector','RackElevation','GradientStops','CalendarGrid','Button','Switch','TimeSeries','Enclosure','Donut','Input','Tabs','Gauge','DataGrid','Avatar','Status','Progress','DashboardGrid','Topology','Heatmap','StoragePool','MultiSelect','Wizard'];
const ordered=[...featured,...allNames.filter(n=>!featured.includes(n))];
const linkTo=p=>target(S,T,p), specName=()=>P.startsWith('item-')?P.slice(5):'', activeGroup=()=>P.startsWith('group-')?P.slice(6):products[specName()]?.group;
const drawAll=(arr,cb)=>arr.map(cb).join(''), range=n=>Array.from({length:n},(_,i)=>i);
const idx=(id,attr)=>document.querySelector('[data-id="'+id+'"] '+attr);
const closestDemo=e=>e.target.closest('[data-id]');
const searchMatch=(s,z)=>z.toLowerCase().trim().split(/\s+/).every(v=>s.toLowerCase().includes(v));
const btn=(a,txt,i='',kind='',extra='')=>`<button type="button" class="uBtn ${kind}" data-act="${a}" ${extra}>${i?icon(i):''}${txt}</button>`;
const ib=(a,i,title,extra='')=>btn(a,'',i,'tiny ghost',`aria-label="${title}" title="${title}" ${extra}`);
const chip=(txt,style='good',i='')=>`<span class="uchip ${style}">${i?icon(i):'<i></i>'}${txt}</span>`;
const txt=(a,b)=>`<div class="uLine"><span>${a}</span><b>${b}</b></div>`;
const pickOpt=(a,vals,def=vals[0],lbl='Выбор')=>`<label class="picker"><select aria-label="${lbl}" data-ctrl="${a}">${drawAll(vals,v=>`<option ${def===v?'selected':''}>${v}</option>`)}</select>${icon('chevron-down')}</label>`;
const seg=(a,vals,def=0)=>`<div class="uSeg" role="group" aria-label="${esc(vals.join(', '))}">${drawAll(vals,(v,i)=>`<button data-act="${a}" data-index="${i}" aria-pressed="${i===def}">${v}</button>`)}</div>`;
const toggle=(label,checked=true,role='switch',attr='')=>`<label class="uToggle ${role}">${role==='switch'?`<span>${label}</span>`:''}<input type="${role==='radio'?'radio':'checkbox'}" ${checked?'checked':''} ${attr} ${role==='switch'?'role="switch"':''}>${role!=='switch'?`<span>${label}</span>`:''}</label>`;
const bar=(v,col='var(--hi)')=>`<div class="uMeter"><i style="width:${v}%;background:${col}"></i></div>`;
const asJSON=obj=>JSON.stringify(obj,null,2);
const saveAs=(string,name,mime='application/json')=>{let u=URL.createObjectURL(new Blob([string],{type:mime})),a=document.createElement('a');a.href=u;a.download=name;(popup.open?popup:document.body).append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)};
let query='',iconQuery='',glyphGroup='',glyphSize=24,glyphLine=1.7,glyphSharp=false,lastGroup='',limit=18,scrollData={},lastP='',resetCounter=0;
const route=(key,name,id,num='')=>`<a class="navrow" href="${linkTo(key)}" ${(P===key||key==='group-'+activeGroup()||(key==='overview'&&!data.productPages.includes(P)))?'aria-current="page"':''}>${icon(id)}<span>${name}</span>${num?`<small>${num}</small>`:''}</a>`;
function libraryLinks(){return `<nav class="sidegroup libraryLinks" aria-label="Библиотека">${route('catalog','Компоненты','components',core3.length)}${route('atlas','Композиции','layers',pack3.length)}${route('group-scenarios','Сценарии','overview',groups.scenarios.items.length)}${route('icons','Иконки','shapes',glyphs.files.length)}${route('overview','Основы','surface')}</nav>`}
function renderCatalog(){
 const yes=data.productPages.includes(P);document.body.classList.toggle('isCat',yes);
 const top=q('#catalogTop');top.innerHTML='';
 let sheet=q('#modeCSS');if(!sheet){sheet=document.createElement('style');sheet.id='modeCSS';document.head.append(sheet)}sheet.textContent=base.css;
 if(popup.open)popup.close();if(!yes){lastP=P;return false}
 if(P!==lastP){close3();
  if(!lastP.startsWith('item-')||P.startsWith('group-')&&products[lastP.slice(5)]?.group!==P.slice(6)){query='';limit=18}
  if(P!=='icons')iconQuery='';
  lastP=P;
 }
 q('#side').innerHTML=libraryLinks()+`<nav class="sidegroup" aria-label="Группы"><h2 class="slabel">Группы</h2>${each(groups,(k,g)=>k==="scenarios"||g.scenario||g.sector?"":route('group-'+k,g.name,g.icon,g.items.length))}</nav><nav class="sidegroup" aria-label="Области применения"><h2 class="slabel">Области применения</h2>${each(groups,(k,g)=>g.scenario&&!g.sector?route('group-'+k,g.name,g.icon,g.items.length):'')}</nav><div class="sbottom"><button class="navrow" data-do="tokens">${icon('code')}Токены стиля</button></div>`;
 top.innerHTML=`<label class="cStyle">${logo(S)}<select id="styleSelect" aria-label="Визуальный стиль">${each(styles,(k,s)=>`<option value="${k}" ${k===S?'selected':''}>${s.name}</option>`)}</select>${icon('chevron-down')}</label>${themeswitch()}`;
 const nm=specName(),g=activeGroup(),isIcons=P==='icons',title=nm||groups[g]?.name||(isIcons?'Иконки':P==='atlas'?'Композиции':'Компоненты'), count=isIcons?glyphs.files.length:groups[g]?.items.length||(P==="atlas"?pack3.length:core3.length);
 document.title=title+' · '+brand.name+' · '+themes[T]+' — UI Kit';
 const mobile=`<div class="cMobile">${top.innerHTML.replace('id="styleSelect"','id="mobileStyle"')}</div>`;
 const heading=`<div class="cHeading"><h1>${title}<span>${count}</span></h1><label class="cSearch">${icon('search')}<input type="search" id="cSearch" aria-label="Поиск по каталогу" placeholder="${isIcons?'Поиск иконок':'Поиск компонентов'}" value="${esc(isIcons?iconQuery:query)}" autocomplete="off"><kbd>Ctrl K</kbd></label></div>`;
 q('#main').innerHTML=`<div class="wrap workspace">${mobile}${nm?detail(nm):heading+(isIcons?glyphBar():categoryBar())+'<div id="gallery"></div>'}</div>`;
 if(!nm)renderResults();
 initDemos();const chosen=q("#side [aria-current]");if(chosen&&chosen.offsetTop>q("#side").clientHeight-50)q("#side").scrollTop=chosen.offsetTop-300;return true
}
function categoryBar(){
 const g=activeGroup();
 return `<div class="cFilters"><div class="cTrail">${g?`<a href="${linkTo(groups[g]?.sector?'atlas':'catalog')}">${groups[g]?.sector?'Композиции':'Компоненты'}</a> ${icon('chevron-right')} <b>${groups[g].name}</b>`:`<span>${P==="atlas"?"Прикладные наборы":"Все группы"}</span> <span class="middle-dot">·</span> <span>${P==="atlas"?"60 наборов":"17 разделов"}</span>`}</div>${densityPicker()}</div>`
}
function densityPicker(){return `<div class="densityPick">Плотность ${pickOpt('c-density',['Компактная','Обычная','Свободная'],['Компактная','Обычная','Свободная'][['compact','regular','relaxed'].indexOf(density)],'Плотность')}</div>`}
function glyphBar(){return `<div class="glyphBar"><div class="chipsBar">${drawAll(['',...Object.keys(glyphs.groups)],v=>`<button data-act="glyph-group" data-group="${v}" aria-pressed="${glyphGroup===v}">${v?glyphs.groups[v]:'Все'}</button>`)}</div><div class="uLine"><div class="glyphConfig">${pickOpt('glyphSize',[16,20,24,32,40,48].map(n=>n+' px'),glyphSize+' px','Размер иконок')}${pickOpt('glyphLine',[1,1.5,1.7,2,2.5].map(n=>n+' px'),glyphLine+' px','Толщина штриха')}${seg('glyphSharp',['Контур','Геометрия'],Number(glyphSharp))}</div><span class="small" id="glyphCount"></span></div></div>`}
function glyphSVG(id,size=glyphSize,stroke=glyphLine,sharp=glyphSharp){
 return icons[id].replace('width="24"','width="'+size+'"').replace('height="24"','height="'+size+'"').replace('stroke-width="1.7"','stroke-width="'+stroke+'"').replace('stroke-linecap="round"','stroke-linecap="'+(sharp?'butt':'round')+'"').replace('stroke-linejoin="round"','stroke-linejoin="'+(sharp?'miter':'round')+'"')
}
function renderResults(){
 const out=q('#gallery');if(!out)return;
 const isIcons=P==='icons',group=groups[activeGroup()];
 if(P==='atlas'){out.innerHTML=atlas3();return}
 const hits=isIcons?Object.keys(glyphs.items).filter(k=>{const g=glyphs.items[k];return (!glyphGroup||g.group===glyphGroup)&&searchMatch(k+' '+g.name+' '+glyphs.groups[g.group],iconQuery)}):(group?.items||(query?ordered:core3)).filter(n=>searchMatch([n,products[n].title,products[n].parameters.example,groups[products[n].group].name].join(' '),query));
 if(isIcons)q('#glyphCount').textContent=hits.length+' из '+glyphs.files.length;
 if(!hits.length){out.innerHTML=`<div class="card emptyMsg">${icon('search')}<p>Совпадений нет</p>${btn('reset-search','Сбросить фильтр','','plain')}</div>`;return}
 if(isIcons){out.innerHTML=`<div class="iconGrid">${drawAll(hits,k=>`<button class="glyph" title="${glyphs.items[k].name}" data-act="glyph" data-glyph="${k}">${glyphSVG(k)}<span>${k}</span></button>`)}</div>`;return}
 const show=group&&hits.length<90?hits:hits.slice(0,limit);
 if(!query&&group){let highlights={forms:'Select MultiSelect PersonPicker FilterCondition SearchableMultiSelect TimeSlots RangeSlider ChoiceCards Mentions CalendarGrid TagInput RatingInput',basic:'Button FloatingAction SegmentedControl AvatarGroup GradientStops IconStack Status ToggleGroup SizeScale StrokeScale RatioBox KeyboardHint',patterns:'TaskTile ProjectMilestone PriorityPicker CapacitySegments CompareTable ResourceTimeline AvailabilityGrid AttachmentStrip ProjectMilestone AssigneePicker',charts:'TimeSeries Streamgraph Radar Area Heatmap ControlChart Candlestick CalendarHeatmap Sankey Donut Ridgeline BulletChart'}[activeGroup()]?.split(' ')||[];show.sort((a,b)=>(highlights.indexOf(b)<0?0:100-highlights.indexOf(b))-(highlights.indexOf(a)<0?0:100-highlights.indexOf(a)))}

 out.innerHTML=`${group===groups.data&&!query?'<div id="deskZone3">'+desk3()+'</div><h2 class="group3">Все представления</h2>':group?.sector?domainHeader3(group):group?.scenario?sectorLink(group.scenario):P==='catalog'&&!query?hero3():''}<div class="uGrid ${group===groups.data?'gridData3':''}">${drawAll(show,n=>tile(n))}</div>${hits.length>show.length?`<div class="moreline">${btn('loadMore','Показать ещё · '+show.length+' из '+hits.length,'plus','plain')}</div>`:''}`;
 initDemos()
}
function live(n,large=false){
 return `<div class="stage ${large?'large':''}" data-id="${n}" data-kind="${products[n].group}"><div class="scene">${widget(n,large)}</div></div>`
}
function tile(n){
 const obj=products[n];if(obj.group==='scenarios')return labTile(n);
 return `<article class="uTile" aria-label="${n}"><a class="uTitle" aria-label="${n} · ${obj.title}" title="Открыть макет и спецификацию" href="${linkTo('item-'+n)}"><span>${obj.title}</span>${icon('expand')}</a>${live(n)}<div class="uBottom"><a href="${linkTo('item-'+n)}">${n}</a><button type="button" data-act="spec" data-name="${n}" aria-label="Скачать спецификацию ${n}" title="Скачать JSON">${icon('code')}</button></div></article>`
}
function detail(n){
 const o=products[n], g=groups[o.group];if(o.group==='scenarios')return labScreen(n);
 const label={recipe:'Прикладная композиция',visual:'Визуальный образец',interactive:'Интерактивный пример',composition:'Макет экрана'}[o.kind];
 return `<div class="cFilters"><div class="cTrail"><a href="${linkTo('catalog')}">Компоненты</a>${icon('chevron-right')}<a href="${linkTo('group-'+o.group)}">${g.name}</a>${icon('chevron-right')}${n}</div>${densityPicker()}</div><div class="cHeading"><h1>${n}</h1>${btn('spec','Спецификация JSON','download','plain','data-name="'+n+'"')}</div>
 <div class="card showcase"><div class="between"><b>${o.title}</b><button class="textbtn" data-act="replay">${icon('refresh')}Сбросить</button></div>${live(n,true)}<div class="between"><span class="small">${o.intent}</span><span class="small">${label}</span></div></div>
 ${n==='Button'?buttonSheet():n==='Select'||n==='MultiSelect'||n==='FilterCondition'||n==='FilterBuilder'||n==='DataGrid'?anatomy3(n):''}${o.uses?.length?related(o.uses,'Из чего собран компонент'):''}${related(o.appearsIn?.length?o.appearsIn:o.relatedScenario?[o.relatedScenario]:[],'Где используется')}
 <div class="tileGrid handoff">${card('Устройство',`<p>${o.parts.join(' · ')}</p><h3>Пример</h3><p>${o.parameters.example}</p><h3>Проверка</h3><p>${o.edgeCases}</p><h3>Доступность</h3><p>${o.keyboardAndA11y[0]}</p>`)}
 ${card('Токены',drawAll(o.tokens,k=>{let v=k.split('.').reduce((obj,prop)=>obj[prop],t);if(typeof v==='object')v=v.family?v.family+' '+v.size+'/'+v.lineHeight+' px':v.effect?v.effect+' · '+v.normal+' ms':Object.keys(v).join(' / ');return `<div class="tokfield"><code>${k}</code>${cpy(v)}</div>`}),`<button class="textbtn" data-do="tokens">Все токены</button>`)}</div>`
}
function buttonSheet(){const states=['default','hover','pressed','focus-visible','disabled','loading'];
 return card('Варианты и состояния',`<div class="tableBox">${table(['Вариант',...states],['primary','secondary','ghost','danger'].map((v,i)=>[v,...states.map(s=>`<span class="uBtn ${['','plain','ghost','danger'][i]} state-${s}">${s==='loading'?'<i class="uSpin"></i>':'Кнопка'}</span>`)]))}</div>`)+card('Размерный ряд',`<div class="buttonScale">${each(shared.sizes,(k,v)=>`<div><span class="uBtn" style="--uh:${v.height}px;--up:${v.paddingInline}px;font-size:${v.fontSize}px;--icon:${v.icon}px;gap:${v.gap}px">${icon('plus')}${k}</span><small>${v.height} px</small></div>`)}</div>`)
}
function openDialog(head,content,slide=false){
 if(popup.open)popup.close();
 popup.className=slide?'demoSide':'demoModal';
 popup.innerHTML=`<div class="between"><h2 id="modalHeading">${head}</h2>${ib('dismiss','close','Закрыть')}</div><div class="popcontent">${content}</div><div id="popstatus" role="status"></div>`;
 popup.showModal();popup.querySelector('input:not([type="hidden"])')?.focus()
}
function inspectIcon(id){
 const v=glyphs.items[id],svg=glyphSVG(id);
 openDialog(id,`<div class="glyphDemo">${glyphSVG(id,86)}</div><div class="uLine"><b>${v.name}</b><span>${glyphSize} px · ${glyphLine} px</span></div><div class="glyphExamples">${[16,20,24,32,40,48].map(sz=>`<span>${glyphSVG(id,sz)}<small>${sz}</small></span>`).join('')}</div>
 <pre class="snippet">${esc(svg)}</pre><div class="uRow">${btn('copy-glyph','Копировать SVG','copy','plain',`data-glyph="${id}"`)}${btn('download-icon','Скачать SVG','download','',`data-glyph="${id}"`)}</div>`)
}
function command(term=''){
 openDialog('Поиск по UI Kit',`<input type="search" class="control" id="cmdText" placeholder="Компонент или иконка" aria-label="Поиск по UI Kit" value="${esc(term)}"><div id="cmdList"></div>`);cmdResults(term)
}
function cmdResults(s){
 const items=allNames.filter(n=>searchMatch(n+' '+products[n].title,s)).slice(0,9),igs=Object.keys(glyphs.items).filter(n=>searchMatch(n+' '+glyphs.items[n].name,s)).slice(0,6);
 q('#cmdList').innerHTML=drawAll(items,n=>`<a href="${linkTo('item-'+n)}" data-act="dismiss">${icon(groups[products[n].group].icon)}${n} <small>${products[n].title}</small></a>`)+drawAll(igs,n=>`<button data-act="glyph" data-glyph="${n}">${icon(n)}${n} <small>Иконка</small></button>`)||'<span class="small">Ничего не найдено</span>'
}


const colors=['var(--lineA)','var(--lineB)','var(--lineC)','var(--lineD)','var(--warnP)'];
const fixedRead=[34,42,38,53,50,59,48,42,51,57,51,60,55,76,80,73,91,77,70,62,69,62,57,68,73,67,81,75,93,85,80,94,100];
const fixedWrite=[14,20,19,23,26,21,32,28,30,27,19,23,33,28,44,32,29,25,33,31,23,26,25,31,35,29,42,33,37,48,42,36,47];
const xy=(x,y)=>x.toFixed(2)+','+y.toFixed(2);
const svgGraph=(body,name,h=128,w=320,cls='')=>`<svg role="img" aria-label="${name}" class="uGraph ${cls}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const words=(s,x,y,anc='middle',fill='var(--muted)',size=12)=>`<text x="${x}" y="${y}" font-family="IBM Plex Sans, sans-serif" font-size="${size}" text-anchor="${anc}" fill="${fill}">${s}</text>`;
const rect=(x,y,w,h,fill,r=2,title='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}">${title?'<title>'+title+'</title>':''}</rect>`;
const cir=(x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const pathD=(d,stroke,w=1.5,fill='none',other='')=>`<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round" ${other}/>`;
const legend=(names,cols=colors)=>`<div class="uLegend">${drawAll(names,(txt,i)=>`<span><i style="background:${cols[i]}"></i>${txt}</span>`)}</div>`;
const baseGrid=(h=103)=>drawAll(range(4),i=>pathD('M4 '+(5+(h-5)*i/3)+'H316','var(--line)',.9,'none','stroke-dasharray="3 4"'));
function trendSVG(n,opts={}){
 const {start=0,end=32,minutes=60,threshold=72,series='both',short=false,accent='var(--lineA)'}=opts;
 const hi=short?65:100, fy=v=>hi-v*(hi-6)/106, fx=i=>8+(i-start)*304/(end-start);
 const gid='fill'+n+'-'+(++resetCounter);
 const one=dist=>dist.slice(start,end+1).map((v,i)=>(i?'L':'M')+xy(fx(start+i),fy(v))).join(' ');
 const drawLine=(arr,cl,filled)=>{const d=one(arr);return (filled?`<defs><linearGradient id="${gid}" x1="0" x2="0" y1="0" y2="1"><stop stop-color="${cl}" stop-opacity=".24"/><stop offset="100%" stop-color="${cl}" stop-opacity=".012"/></linearGradient></defs>`+pathD(d+'L312,'+hi+'H8Z','none',0,'url(#'+gid+')'):'')+pathD(d,cl,short?2.7:2.45)};
 let out=short?'':baseGrid(hi);
 if(series!=='b')out+=drawLine(fixedRead,accent,true);
 if(series!=='a')out+=drawLine(fixedWrite,series==='b'&&opts.accent?accent:colors[1],series==='b');
 if(n==='Thresholds')out+=pathD('M8 '+fy(threshold)+'H312','var(--badP)',1.7,'none','stroke-dasharray="5 4"')+words(threshold+'k',310,fy(threshold)-4,'end','var(--badP)');
 if(n==='Annotations'&&start<=16&&end>=16){let x=fx(16);out+=pathD('M'+x+' 8V100','var(--lineD)',1.5,'none','stroke-dasharray="4 3"')+cir(x,fy(fixedRead[16]),4,colors[3])+words('Снимок',Math.max(33,Math.min(x,283)),14,'middle',colors[3])}
 if(!short)out+=drawAll([start,(start+end)/2,end],(v,i)=>{let time=840-Math.round(minutes*(32-v)/32);return words(String(Math.floor(time/60)).padStart(2,'0')+':'+String(time%60).padStart(2,'0'),8+152*i,121,['start','middle','end'][i])});
 out+=`<rect class="brush" x="0" width="0" y="0" height="${hi}" fill="var(--lineA)" opacity=".18"/><g class="guide" visibility="hidden"><path d="M0 4V${hi}" stroke="var(--muted)" stroke-dasharray="3 3"/><circle class="rDot" r="4" fill="${accent}" stroke="var(--paper)"/><circle class="wDot" r="4" fill="${series==='b'&&opts.accent?accent:colors[1]}" stroke="var(--paper)"/></g>`;
 return svgGraph(out,n,short?72:128,320,'interactivePlot')
}
const trendOpts=(n,series,short=false)=>({start:0,end:32,minutes:60,threshold:72,series,short});
function plot(n,opts){
 return `<div class="plot" tabindex="0" role="group" aria-label="${n} · стрелки перемещают курсор, плюс увеличивает масштаб" data-plot="${n}" data-opt="${esc(JSON.stringify(opts))}">${trendSVG(n,opts)}<span class="probeRead" hidden></span></div>`
}
function lineWidget(n,large){
 const unit=n==='Area'?'МБ/с':'тыс. IOPS',dual=['TimeSeries','Legend','Crosshair','TimeBrush','AnalyticsDashboard','TimeRange'].includes(n);
 const toggles=dual?`<div class="uLegend">${['Чтение','Запись'].map((m,i)=>`<button data-act="series" data-series="${i?'b':'a'}" aria-pressed="true"><i style="background:${colors[i]}"></i>${m}</button>`).join('')}</div>`:`<span class="fine">${unit}</span>`;
 const title=`<div class="uLine">${toggles}${dual?`<span class="fine">${unit}</span>`:''}<button hidden class="uLink" data-act="unzoom">Сброс</button></div>`;
 return `<div class="chartBox">${title}${plot(n,trendOpts(n,dual?'both':'a'))}${n==='Thresholds'?`<input aria-label="Порог" type="range" min="10" max="90" value="72" data-ctrl="threshold">`:''}${large||n==='TimeBrush'?`<div class="plotNote">Выделите интервал для увеличения · двойной клик для сброса</div>`:''}</div>`
}
function ring(donut){
 const vals=donut?[66,18,12]:[50,32,18],sum=donut?96:100;let portion=0;
 let body=drawAll(vals,(v,i)=>{
  let w=100*v/sum,off=-portion;portion+=w;
  return `<circle cx="62" cy="62" r="${donut?49:28}" fill="none" stroke="${colors[i]}" stroke-width="${donut?15:56}" pathLength="100" stroke-dasharray="${w-(donut?.76:.22)} 100" stroke-dashoffset="${off}" transform="rotate(-90 62 62)"/>`
 });
 if(donut)body+=words('96',62,64,'middle','var(--fg)',26)+words('ТБ',62,83);
 const names=donut?['Данные','Резерв','Свободно']:['NVMe','SSD','HDD'];
 return `<div class="ringBox">${svgGraph(body,names.map((name,i)=>name+' '+vals[i]).join(', '),124,124)}<div class="rLegend">${drawAll(names,(k,i)=>`<div><i style="background:${colors[i]}"></i><span>${k}</span><b>${vals[i]}${donut?'':'%'}</b></div>`)}</div></div>`
}
function gauge(v){return svgGraph(pathD('M30 101a76 76 0 0 1 152 0','var(--line)',15)+pathD('M30 101a76 76 0 0 1 152 0',v>=90?'var(--badP)':v>=75?'var(--warnP)':colors[0],15,'none',`pathLength="100" stroke-dasharray="${v} 100"`)+words(v+' %',106,95,'middle','var(--fg)',31)+words('0',30,125)+words('100',182,125),'Загрузка '+v+' %',132,212,'gaugePic')}
function charts(n,large){
 const A=colors[0],B=colors[1],C=colors[2],D=colors[3],W=colors[4],R='var(--badP)',sc='var(--muted)';
 let g='',cap='';
 if(['TimeSeries','Area','Legend','Crosshair','TimeBrush','Annotations','Thresholds'].includes(n))return lineWidget(n,large);
 if(n==='Pie'||n==='Donut')return ring(n==='Donut');
 if(n==='Gauge')return `<div class="gaugeWrap"><div data-result>${gauge(72)}</div><input data-ctrl="gauge" type="range" value="72" aria-label="Загрузка в процентах"></div>`;
 if(n==='BarGauge')return '<div class="uStack">'+drawAll([72,55,83],(v,i)=>txt('Узел 0'+(i+1),v+' %')+bar(v,colors[i]))+'</div>';
 if(n==='Stat')return `<div class="statBox"><small>Производительность</small><strong>98 421 <small>IOPS</small></strong>${chip('+12,4 %','good','trend-up')}</div>`;
 if(n==='Sparkline')return `<div class="uStack">${txt('Задержка','0,42 мс')}${trendSVG(n,{short:true,series:'a'})}</div>`;
 if(n==='StackedBar'||n==='GroupedBar'||n==='Histogram'){
  const hist=n==='Histogram',stack=n==='StackedBar';
  g+=baseGrid();
  if(hist){g+=drawAll([4,8,13,22,44,72,93,77,65,41,33,27,12,8,4,3],(v,i)=>rect(8+19*i,102-v,18.3,v,A,1,v+' наблюдений'))+words('0',8,122)+words('Задержка, мс',160,122)+words('8',312,122)}
  else{g+=drawAll(range(8),i=>{let a=fixedRead[i*3]*.76,b=fixedWrite[i*3]*.68,x=12+i*38;return rect(x,102-a,stack?25:13,a,A)+rect(stack?x:x+15,stack?101-a-b:102-b,stack?25:13,b,B)+words(i+1,x+13,121)});cap=legend(stack?['Чтение','Запись']:['Узел A','Узел B'])}
 }else if(n==='Heatmap'){
  g+=drawAll(range(6),i=>words('D'+(i+1),2,17+i*18,'start')+drawAll(range(15),j=>{let v=6+Math.round(((i*19+j*8+23*Math.sin(j/2+i))%80+80)%80);return rect(26+j*19,5+i*18,16,15,`color-mix(in srgb,var(--lineA) ${v}%,var(--paper))`,2,`Диск ${i+1} · ${v} %`)}))+words('13:00',26,126,'start')+words('14:00',309,126,'end')
 }else if(['Scatter','Bubble'].includes(n)){
  g=baseGrid()+drawAll(range(n==='Scatter'?46:16),i=>{let x=(i*41)%98,y=(i*29+17)%55;return cir(14+x*2.9,93-y-x*.29,n==='Scatter'?3:Math.sqrt(12+(i*29)%140),colors[i%3])})+words('Нагрузка, %',160,124);
 }else if(n==='BoxPlot'||n==='Candlestick'){
  g=baseGrid()+drawAll(range(n==='BoxPlot'?4:15),i=>{let b=n==='BoxPlot',x=b?48+74*i:15+20.4*i,y=(32+20*Math.sin(i+3)),h=16+(i*7)%29,col=b?A:i%3===0?R:B;return pathD(`M${x} ${y-9}v${h+20}`,col,1.6)+rect(x-(b?19:6),y,b?38:12,h,col,2)+(b?pathD(`M${x-19} ${y+h*.55}h38`,'var(--paper)',2)+pathD(`M${x-9} ${y-9}h18m-18 ${h+20}h18`,col)+words('Пул '+(i+1),x,123):'')});if(n==='Candlestick')g+=words('Время',160,123)
 }else if(n==='Waterfall'){
  let running=0;g+=drawAll([45,25,-12,18,-6,70],(v,i)=>{if(i===5)running=0;const top=100-Math.max(running+v,running);running+=v;return rect(7+i*52,top,38,Math.abs(v),i===5||!i?A:v>0?B:R)+words((i&&i<5&&v>0?'+':'')+v,26+52*i,top-5)+(i<5?pathD(`M${45+i*52} ${100-running}h14`,sc,1):'')})+words('Ёмкость, ТБ',160,123)
 }else if(n==='Treemap'){
  g=drawAll([[0,0,158,124,'50 ТБ'],[161,0,159,61,'25 ТБ'],[161,64,94,60,'15 ТБ'],[258,64,62,60,'10 ТБ']],([x,y,w,h,l],i)=>rect(x,y,w,h,colors[i],4)+words(l,x+w/2,y+h/2+5,'middle',i===0?c['on-accent']:'#10172A',14))
 }else if(n==='Sankey'){
  g=pathD('M33 53C150 53 160 35 278 35',A,40,'none','stroke-opacity=".45"')+pathD('M33 83C150 83 180 100 278 100',B,20,'none','stroke-opacity=".64"')+rect(18,33,13,60,A)+rect(280,15,13,40,A)+rect(280,90,13,20,B)+words('90',24,23)+words('60',306,40)+words('30',306,104)
 }else if(n==='StateTimeline'){
  g=drawAll(['A','B','C'],(l,i)=>words(l,9,24+i*34)+drawAll(range(14),j=>rect(23+j*21,8+i*34,19,22,i===1&&j>5&&j<9?R:i===0&&j===3?W:B,3)))+words('13:00',25,125,'start')+words('14:00',310,125,'end');
  cap=legend(['Штатно','Пауза','Отказ'],[B,W,R])
 }else throw Error('Нет графика '+n);
 return `<div class="chartBox">${svgGraph(g,products[n].title)}${cap}</div>`
}
function repaintPlot(el,props={}){
 const opts=Object.assign(JSON.parse(el.dataset.opt),props);el.dataset.opt=JSON.stringify(opts);el.querySelector('svg').outerHTML=trendSVG(el.dataset.plot,opts);el.querySelector('.probeRead').hidden=true
}
function pointAt(el,x){
 const {start,end}=JSON.parse(el.dataset.opt),b=el.querySelector('svg').getBoundingClientRect();
 return Math.round(start+Math.min(1,Math.max(0,((x-b.left)/b.width*320-8)/304))*(end-start))
}
function runProbe(el,point){
 const d=el.closest('[data-id]');d.querySelectorAll('.plot').forEach(p=>{
 const o=JSON.parse(p.dataset.opt),pos=point??Math.round((o.start+o.end)/2),x=8+304*(pos-o.start)/(o.end-o.start);
 const h=o.short?65:100;const guide=p.querySelector('.guide'),tip=p.querySelector('.probeRead');
 guide.setAttribute('visibility','visible');guide.setAttribute('transform','translate('+x+' 0)');p.dataset.cursor=pos;
 const y=a=>h-a*(h-6)/106;
 for(let [cls,v,hide]of[['.rDot',fixedRead[pos],o.series==='b'],['.wDot',fixedWrite[pos],o.series==='a']]){
 const dot=p.querySelector(cls);dot.style.display=hide?'none':'';dot.setAttribute('cy',y(v))}
 const clock=840-Math.round((o.minutes||60)*(32-pos)/32);
 tip.textContent=Math.floor(clock/60)+':'+String(clock%60).padStart(2,'0')+' · '+(o.series==='b'?fixedWrite[pos]:o.series==='a'?fixedRead[pos]:fixedRead[pos]+' / '+fixedWrite[pos]);tip.hidden=false;
 tip.style.left=x>160?'3%':'auto';tip.style.right=x>160?'auto':'3%';
 });
}
let selecting=null;
function hideProbe(el){el.closest('[data-id]')?.querySelectorAll('.plot').forEach(p=>{p.querySelector('.probeRead').hidden=true;p.querySelector('.guide').setAttribute('visibility','hidden')})}
function zoomStage(el,a,b){
 if(a!==undefined&&Math.abs(a-b)<2)return;
 let host=el.closest('[data-id]');
 host.querySelectorAll('.plot').forEach(p=>repaintPlot(p,{start:Math.min(a??0,b??32),end:Math.max(a??0,b??32)}));const reset=host.querySelector('[data-act=unzoom]');if(reset)reset.hidden=a===undefined;
}
document.addEventListener('pointerdown',e=>{
 const p=e.target.closest('.plot');if(!p||e.button!==0)return;
 p.setPointerCapture(e.pointerId);selecting={p,i:pointAt(p,e.clientX)};runProbe(p,selecting.i)
});
document.addEventListener('pointermove',e=>{
 const p=e.target.closest('.plot');if(!p)return;
 const i=pointAt(p,e.clientX);runProbe(p,i);
 if(selecting?.p===p){let o=JSON.parse(p.dataset.opt),box=p.querySelector('.brush');box.setAttribute('x',8+(Math.min(i,selecting.i)-o.start)*304/(o.end-o.start));box.setAttribute('width',Math.abs(i-selecting.i)*304/(o.end-o.start))}
});
document.addEventListener('pointerout',e=>{const p=e.target.closest('.plot');if(p&&!p.contains(e.relatedTarget)&&!selecting)hideProbe(p)});
document.addEventListener('pointerup',e=>{if(selecting){const {p,i}=selecting;selecting=null;p.querySelector('.brush').setAttribute('width',0);zoomStage(p,i,pointAt(p,e.clientX))}});
document.addEventListener('pointercancel',()=>{if(selecting){selecting.p.querySelector('.brush').setAttribute('width',0);selecting=null}});
document.addEventListener('dblclick',e=>{const p=e.target.closest('.plot');if(p)zoomStage(p)});


function enclosure(){
 return `<div class="shelfView">${txt('JBOD-01',chip('24 слота','neutral'))}<div class="rackPlate"><div class="rackSlots">${drawAll(range(24),i=>`<button data-act="slot" data-slot="${i+1}" title="Слот ${i+1}" aria-label="Слот ${i+1}" aria-pressed="${i===7}" class="${i>21?'vacant':i===7?'warm':i===16?'lost':''}"><i></i></button>`)}</div></div><div class="uLine"><span data-slotlabel>Слот 08 · SSD</span><span data-slotstat>${chip('Внимание','warn')}</span></div></div>`
}
const nodeBox=(i,s)=>`<span class="nodeBox">${icon(i)}${s}</span>`;
function topo(missing=false){return `<div class="topo">${nodeBox('server','Хост')}<div class="fork"><span>${nodeBox('controller','A')}</span><span class="${missing?'broken':''}">${nodeBox('controller','B')}</span></div>${nodeBox('enclosure','JBOD')}</div>`}
function hardware(n){
 const stat=(ic,label,main,foot)=>`<div class="hardware"><div class="hardwareIcon">${icon(ic)}</div><div><div class="fine">${label}</div><b>${main}</b><div class="fine">${foot}</div></div></div>`;
 switch(n){
 case 'Drive':return stat('nvme','Слот 03 · В сети','NVMe · 3,84 ТБ','34 °C · Износ 7 %');
 case 'Enclosure':return enclosure();
 case 'Controller':return `<div class="ctrlPair">${drawAll(['A','B'],(v,i)=>`<div>${icon('controller')}<b>Узел ${v}</b><small>${i?'Резерв':'Ведущий'}</small>${bar(i?27:69,i?colors[1]:colors[0])}<small>CPU · ${i?27:69}%</small></div>`)}</div>`;
 case 'Port':return `<div class="portBox">${drawAll(range(6),i=>`<button data-act="port" data-port="${i+1}" aria-pressed="${!i}">${icon('fibre')}<span>${i+1}</span></button>`)}</div><div data-result>FC 01 · 32 Гбит/с</div>`;
 case 'NetworkLink':return `<div class="connection">${nodeBox('server','Узел A')}<span>25 Гбит/с</span>${nodeBox('switch','SW-1')}</div>`;
 case 'Multipath':return `<div data-result>${topo()}</div>${toggle('Потеря пути B',false,'switch','data-ctrl="mp"')}<span class="fine" data-mp>Доступны 2 пути</span>`;
 case 'RAID':return `<div class="uLine"><b>6 × 4 ТБ</b>${pickOpt('raid',['RAID 5','RAID 6','RAID 10'],'RAID 6','Уровень RAID')}</div><div data-result>${raidInfo(2)}</div>`;
 case 'StoragePool':return `<div class="uStack">${txt('NVMe-01',chip('В сети'))}<div class="metricNum">66 <small>/ 96 ТБ</small></div>${bar(68.75)}${txt('Свободно','30 ТБ')}</div>`;
 case 'LUN':return stat('lun','LUN 04','db-01 · 2 ТБ','Хост esx-04 · RW');
 case 'Volume':return stat('volume','Том данных','db-01 · 2 ТБ','Тонкое выделение · RAID 6');
 case 'Snapshot':return `<details open class="tree"><summary>${icon('volume')}db-01</summary><div>${icon('snapshot')}Сегодня · 12:00</div><div>${icon('snapshot')}Вчера · 23:00</div></details>`;
 case 'Topology':return topo();
 case 'Replication':return `<div class="connection">${nodeBox('storage','DC-1')}<span data-result>${icon('replica')}42 мс</span>${nodeBox('storage','DC-2')}</div>${btn('pauseReplica','Пауза','pause','plain')}`;
 case 'Rebuild':return `<div class="uStack">${txt('RAID 6 · 320 МБ/с','<span data-result>68 %</span>')}${bar(68)}${btn('rebuild','Продолжить','play','plain')}</div>`;
 case 'Health':return `<details class="tree"><summary>${chip('1 предупреждение','warn','warning')}</summary><p>Полка 01 · Слот 08</p><p>Температура диска 61 °C</p></details>${txt('Контроллеры','2 из 2')}${txt('Пути','4 из 4')}`;
 }}
function raidInfo(parity){return `<div class="raidRow">${drawAll(range(6),i=>`<span class="${i>=6-parity?'aux':''}">${icon('disk')}</span>`)}</div>${txt('Расчётная ёмкость',(6-parity)*4+' ТБ')}`}
const volumes=[['db-01',12],['archive',64],['logs',8],['backup',24]];
const diskList=['NVMe-01','NVMe-02','SSD-03','HDD-04'];
const utable=(heads,rows)=>`<div class="uTable">${table(heads,rows)}</div>`;
const listRows=rs=>rs.map(([x,v])=>txt(x,v+' ТБ')).join('')||'<span class="fine">Совпадений нет</span>';
function dataGrid(k=0,sign=1){
 const sorted=[...volumes].sort((a,b)=>sign*(k?a[1]-b[1]:a[0].localeCompare(b[0])));
 return utable(['Имя','ТБ'].map((m,i)=>`<button data-act="sort" data-col="${i}" data-dir="${k===i?sign:0}">${m}${k===i?(sign>0?' ↑':' ↓'):''}</button>`),sorted.map(([name,v])=>[icon('volume')+name,v]))
}
function widget(n,large=false){
 const group=products[n].group;
 if(products[n].recipe)return recipe3(n,large);if(groups[group].scenario)return domainWidget(n);if(group==='patterns')return fragment(n);if(group==='scenarios')return labTile(n);if(group==='charts')return charts(n,large);
 if(group==='infrastructure')return hardware(n);
 if(group==='data')return showRec3(stateOf3(n),n,large);
 if(group==='advanced'||group==='templates')return complexWidget(n,large);
 switch(n){
 case 'Button':return `<div class="uRow center">${btn('create','Создать том','plus')}${btn('cancel','Отмена','','plain')}</div>`;
 case 'IconButton':return `<div class="uRow center">${ib('favorite','star','Избранное','aria-pressed="false"')+ib('refresh','refresh','Обновить')+ib('copyName','copy','Копировать имя')}</div>`;
 case 'ButtonGroup':return seg('sel',['День','Неделя','Месяц'],1);
 case 'SplitButton':return `<div class="uRow center joined">${btn('create','Создать','plus')}${btn('more','', 'chevron-down','tiny','aria-label="Варианты создания"')}</div>`;
 case 'Link':return `<a class="uLink" href="${linkTo('palette')}">${icon('palette')}Открыть палитру</a>`;
 case 'Chip':return `<div class="uRow center">${drawAll(['NVMe','SSD','HDD'],(l,i)=>btn('pickChip',l,'','plain',`aria-pressed="${!i}"`))}</div>`;
 case 'Tag':return `<div class="uRow center">${['Production','RAID 6'].map(v=>btn('delTag',v,'close','chipBtn')).join('')}${ib('replay','refresh','Восстановить')}</div>`;
 case 'Badge':return `<button class="badgeDemo" data-act="read" aria-label="Три новых события">${icon('bell')}<b>3</b></button>`;
 case 'Avatar':return `<div class="uRow center">${drawAll(['АИ','МК','ДС'],(v,i)=>`<button class="avatar" style="--av:${colors[i]}" data-act="profile" data-profile="${i}">${v}</button>`)}</div>`;
 case 'Divider':return `<div class="dividerDemo">или</div>`;
 case 'Status':return `<div class="uRow center">${chip('В сети')+chip('Внимание','warn')+chip('Ошибка','bad')}</div>`;
 case 'Spinner':return '<div class="uRow center"><i class="uSpin"></i> Подключение</div>';
 case 'Skeleton':return '<div class="skel"><i></i><div><i></i><i></i><i></i></div></div>';
 case 'Progress':return `<div class="uStack">${txt('Восстановление','<span data-result>68 %</span>')}${bar(68)}<input type="range" min="0" max="100" value="68" data-ctrl="progress" aria-label="Прогресс"></div>`;
 case 'Icon':return `<a class="symbolEx" href="${linkTo('icons')}">${['drive','disk','network','line-chart','storage'].map(icon).join('')}<span>Все иконки</span></a>`;
 case 'Tooltip':return `<span class="tipDemo"><button class="uLink" aria-describedby="latTip">Задержка ${icon('info')}</button><span id="latTip" role="tooltip">Время ответа в мс</span></span>`;
 case 'Field':return `<label class="formLbl">Контроллер<input value="ctrl-01" maxlength="24" aria-describedby="ctrlHint"><small id="ctrlHint">До 24 символов</small></label>`;
 case 'Input':return `<label class="formLbl">Имя пула<span class="withIco">${icon('pool')}<input type="text" value="NVMe-01" maxlength="48"></span></label>`;
 case 'Password':return `<label class="formLbl">Тестовый пароль</label><div class="withIco pass"> <input aria-label="Тестовый пароль" type="password" value="Demo-2026" autocomplete="off">${ib('reveal','contrast','Показать пароль')}</div>`;
 case 'NumberInput':return `<label class="formLbl">Ёмкость, ГиБ</label><div class="uRow numberRow">${ib('dec','minus','Уменьшить')}<input type="number" aria-label="Ёмкость" data-ctrl="number" min="1" max="1024" value="64">${ib('inc','plus','Увеличить')}</div>`;
 case 'Search':return `<div class="withIco">${icon('search')}<input data-ctrl="disk-search" type="search" placeholder="Поиск диска" aria-label="Поиск диска"></div><small data-result>${diskList.join(' · ')}</small>`;
 case 'TextArea':return `<label class="formLbl">Описание пула<textarea data-ctrl="textarea" rows="2" maxlength="120" placeholder="Описание"></textarea><small data-result>0 / 120</small></label>`;
 case 'Mask':return `<label class="formLbl">WWN<input data-ctrl="wwn" value="50:0A:09:80:01:2F:5B:80" maxlength="23" spellcheck="false"></label>`;
 case 'Checkbox':return toggle('Снимки',true,'check')+toggle('Репликация',false,'check');
 case 'Radio':return toggle('Тонкий',true,'radio','name="vol-mode"')+toggle('Полный',false,'radio','name="vol-mode"');
 case 'Switch':return toggle('Уведомления')+toggle('Автоснимки',false);
 case 'DatePicker':return '<label class="formLbl">Дата снимка<input type="date" value="2026-12-30"></label>';
 case 'TimePicker':return '<label class="formLbl">Время запуска<input type="time" value="14:30"></label>';
 case 'RangePicker':return '<div class="rangeDates"><input data-ctrl="dates" type="date" aria-label="Начало" value="2026-12-01"><input data-ctrl="dates" type="date" aria-label="Конец" value="2026-12-30"></div><small data-result>Период выбран</small>';
 case 'Slider':return `<div class="uStack">${txt('Порог заполнения','<span data-result>75 %</span>')}<input data-ctrl="percent" type="range" value="75" aria-label="Порог заполнения"></div>`;
 case 'FileUpload':return `<label class="fileDrop">${icon('upload')}<span data-result>Выберите файл</span><input type="file" data-ctrl="file"></label>`;
 case 'Validation':return `<label class="formLbl">Имя тома<input data-ctrl="valid" value="x" aria-invalid="true" aria-describedby="validHint"><small id="validHint" data-result class="badText">Нужно от 3 до 24 символов</small></label>`;
 case 'ColorPicker':return `<label class="uLine">Акцент <input type="color" value="${c.accent}" data-ctrl="color"><code data-result>${c.accent}</code></label>`;
 case 'AppShell':return `<div class="miniShell"><b>${icon('drive')} Система 01</b>${seg('shell',['Хранилище','Сеть'])}<small data-result>3 пула · 24 диска</small></div>`;
 case 'Sidebar':return `<div class="inlineMenu">${['Пулы','Диски','Снимки'].map((v,i)=>btn('sideitem',v,['pool','disk','snapshot'][i],'ghost',`aria-pressed="${!i}"`)).join('')}</div>`;
 case 'TopBar':return `<div class="miniTop">${icon('components')}<b>Кластер 01</b>${ib('events','bell','Оповещения')}</div>`;
 case 'Tabs':return `<div class="uTabs">${seg('tabitem',['Обзор','Метрики','События'])}<span data-result>Доступно 12 ТБ</span></div>`;
 case 'Breadcrumbs':return `<div class="uRow crumbs">${btn('crumb','СХД','','ghost')}${icon('chevron-right')}${btn('crumb','Пулы','','ghost')}${icon('chevron-right')}NH-01</div>`;
 case 'Menu':case 'ContextMenu':return `<div class="uLine">${n==='Menu'?'Действия':'Том 01'}${ib('more','more','Открыть меню')}</div>`;
 case 'Pagination':return seg('sel',['1','2','3','4','5']);
 case 'Stepper':return seg('sel',['1. Пул','2. Диски','3. Итог']);
 case 'CommandPalette':return btn('command','Поиск · Ctrl K','command','plain');
 case 'TreeNavigation':return `<details class="tree" open><summary>${icon('network')}Кластер</summary><details><summary>${icon('enclosure')}Полка 01</summary><p>NVMe-01</p><p>NVMe-02</p></details></details>`;
 case 'Toast':return btn('toast','Сохранить','save');
 case 'Banner':return `<div class="notice">${icon('info')}Плановые работы в 20:00 ${ib('hideBanner','close','Закрыть')}</div>`;
 case 'Alert':return `<div class="notice warn">${icon('warning')}Пул заполнен на 92 %</div>`;
 case 'Modal':return btn('modal','Создать том','plus');
 case 'Confirmation':return btn('confirm','Отключить правило','power','danger');
 case 'Popover':return `<details class="tree"><summary>Свойства узла А</summary>${txt('Адрес','10.0.0.11')+txt('Версия','2.1.0')}</details>`;
 case 'Drawer':return btn('drawer','Параметры тома','panel','plain');
 case 'ErrorState':case 'OfflineState':return `<div class="uCenter">${icon(n==='ErrorState'?'error':'offline')}<b>${n==='ErrorState'?'Не удалось прочитать данные':'Нет связи'}</b><small>Обновлено в 14:02</small>${btn('retry','Повторить','refresh','plain')}</div>`;
 case 'LoadingState':return btn('create','Получить данные','refresh','plain')
 }
 throw Error('Нет образца '+n)
}


function virtualRows(el){
 const top=Math.max(0,Math.min(9988,Math.floor(el.scrollTop/30)-3)),rows=el.querySelector('.virtualRows');
 rows.style.transform='translateY('+top*30+'px)';rows.innerHTML=drawAll(range(12),i=>txt('vol-'+String(top+i+1).padStart(5,'0'),((top+i)%32+1)+' ТБ'));el.closest('.scene').querySelector('[data-result]').textContent='Строка '+(Math.floor(el.scrollTop/30)+1)
}
function initDemos(){
 document.body.dataset.density=density;upgradePickers3();document.querySelectorAll('.virtual:not([data-init])').forEach(el=>{el.dataset.init='true';virtualRows(el);el.onscroll=()=>virtualRows(el)});
}
function panels(id){
 const small=id==='DragDrop';
 return `<div class="tileOrganizer ${small?'listOrg':''}">${drawAll((small?['Метрики','События','Журнал']:['IOPS','Ёмкость','Задержка','CPU']),(name,i)=>`<div draggable="true" class="movable"><div class="uLine"><span>${icon('grip')}${name}</span><div class="uRow">${!small?ib('width','expand','Изменить ширину'):''}${ib('movefirst','swap','Переместить выше')}</div></div>${small?'':`<strong>${['98 421','66 ТБ','0,42 мс','72 %'][i]}</strong>${bar([84,68,31,72][i],colors[i])}`}</div>`)}</div>`
}
function editSample(type='Линия',col=c.accent){return type==='Линия'?trendSVG('Editor',{series:'a',accent:col,short:true}):svgGraph(drawAll(fixedRead.slice(0,16),(v,i)=>rect(2+i*20,72-v*.7,15,v*.7,col)),'Панель',74)}
function dualPlot(n){return `<div class="chartBox"><div class="uLine">Чтение · тыс. IOPS <button data-act="unzoom" class="uLink" hidden>Сброс</button></div>${plot(n,trendOpts(n,'a',true))}<div class="fine">Запись · тыс. IOPS</div>${plot(n,trendOpts(n,'b',true))}</div>`}
function complexWidget(n,large){
 switch(n){
 case 'DashboardGrid':case 'DragDrop':return panels(n);
 case 'PanelEditor':return `<div class="uRow panelOpts"><input aria-label="Заголовок" data-ctrl="panel" value="Нагрузка">${pickOpt('panel',['Линия','Столбцы'],'Линия','Вид графика')}<input type="color" aria-label="Цвет графика" data-ctrl="panel" value="${c.accent}"></div><b data-panelname>Нагрузка</b><div data-result>${editSample()}</div>`;
 case 'TimeRange':return seg('period',['15 мин','1 час','6 часов'],1)+lineWidget(n,false);
 case 'SharedCursor':return dualPlot(n);
 case 'WorkspaceSwitcher':return seg('role',['Инженер','Оператор'])+`<div data-result>${txt('Активные пути','8 / 8')+txt('Диски','24')}</div>`;
 case 'ResizablePane':return `<div class="splitUI"><span>Список</span><button aria-label="Разделитель" role="separator" aria-orientation="vertical" aria-valuenow="45" aria-valuemin="20" aria-valuemax="80" data-resize>${icon('grip')}</button><span>Детали</span></div>`;
 case 'UndoRedo':return `<div class="uLine" data-count="1" data-total="1">${ib('historyBack','undo','Отменить','disabled')}<b data-result>Панели · 1</b>${ib('historyForward','redo','Повторить','disabled')}</div>${btn('historyAdd','Добавить панель','plus','plain')}`;
 case 'ShortcutEditor':return `<label class="formLbl">Сочетание для поиска<input data-shortcut value="Ctrl + K" readonly></label><small>Установите фокус и нажмите клавиши</small>`;
 case 'ThemeEditor':return `<div class="uLine">Акцент<input type="color" value="${c.accent}" data-ctrl="sample" aria-label="Акцент"></div><label class="uLine">Радиус<input data-ctrl="sample" type="range" min="0" max="24" value="${t.radius.md}"></label><div class="colorSample" style="background:var(--hi);color:var(--hiOn)" data-result>Образец</div>`;
 case 'PreferencesIO':return `<div class="uLine">${brand.name} · ${themes[T]}</div><div class="uRow">${btn('prefSave','Скачать','download','plain')}<label class="uBtn plain inputFile">${icon('upload')}Импорт<input type="file" accept=".json" data-ctrl="prefs"></label></div>`;
 case 'Terminal':return `<div class="cmdBox"><div data-result>demo · help / status / clear</div><label>› <input spellcheck="false" aria-label="Локальная команда" data-terminal autocomplete="off"></label></div>`;
 case 'Wizard':return `<div class="walk" data-step="0">${stepUI(0)}</div>`;
 case 'StorageConsole':return txt('NVMe-01','66 из 96 ТБ')+bar(68.75)+enclosure();
 case 'MonitoringWall':return txt('Кластер 01',chip('Подключён'))+dualPlot(n);
 case 'AnalyticsDashboard':return txt('Пиковая нагрузка','100 тыс. IOPS')+lineWidget(n,false);
 case 'AdminConsole':return ['Администратор','Инженер','Оператор'].map((l,i)=>toggle(l,i!==2)).join('');
 case 'ProductSite':return `<div class="productDemo"><div><b>Хранилище<br>для бизнеса</b><a href="${linkTo('item-StorageConsole')}" class="uBtn">Открыть консоль</a></div><div>${base.art}</div></div>`;
 case 'Account':return `<div class="uLine"><span class="avatar" style="--av:var(--lineA)">МК</span><input aria-label="Имя оператора" value="Мария К."></div>${toggle('Уведомления')}`;
 }
 throw Error(n)
}
function stepUI(i,demo){return `<div class="uStack">${txt('Шаг '+(i+1)+' / 3',['Имя пула','Диски','Проверка'][i])}${bar((i+1)*100/3)}${[`<input value="${esc(demo?.pool||'pool-01')}" aria-label="Имя пула">`,pickOpt('drives',['4 диска','6 дисков'],demo?.drives||'4 диска','Диски'),`<span>${esc(demo?.pool||'pool-01')} · ${demo?.drives||'4 диска'}</span>`][i]}<div class="uRow">${i?btn('step-back','Назад','','plain'):''}${btn('step-next',i===2?'Создать':'Далее')}</div></div>`}
function swapPick(el){
 const others=el.parentElement.querySelectorAll('[aria-pressed]');others.forEach(e=>e.setAttribute('aria-pressed',String(e===el)))
}
function clearWidget(host){let n=host.dataset.id;host.querySelector('.scene').innerHTML=widget(n,host.classList.contains('large'));initDemos()}
function dataControl(el){
 const box=el.closest('.stage'),ctrl=el.dataset.ctrl,res=box?.querySelector('[data-result]'),v=el.value;
 if(!box)return;
 const root=s=>box.querySelector(s);
 switch(ctrl){
 case 'raid':res.innerHTML=raidInfo([1,2,3][el.selectedIndex]);break;
 case 'mp':res.innerHTML=topo(el.checked);root('[data-mp]').textContent=el.checked?'Путь B недоступен · путь A активен':'Доступны 2 пути';break;
 case 'dates':{const [a,b]=[...box.querySelectorAll('input')].map(e=>e.value);res.textContent=(!a||!b)?'Укажите обе даты':b<a?'Конец раньше начала':'Период выбран';res.classList.toggle('badText',b<a);break}
 case 'disk-search':res.textContent=diskList.filter(n=>searchMatch(n,v)).join(' · ')||'Нет совпадений';break;
 case 'textarea':res.textContent=v.length+' / 120';break;
 case 'wwn':el.value=(v.replace(/[^0-9a-f]/gi,'').toUpperCase().slice(0,16).match(/.{1,2}/g)||[]).join(':');break;
 case 'multi':res.textContent=box.querySelectorAll('input:checked').length;break;
 case 'bulk':{let count=box.querySelectorAll('input:checked').length;const b=root('[data-act=bulkTag]');b.disabled=!count;b.innerHTML=icon('tag')+'Назначить метку · '+count;break}
 case 'progress':root('.uMeter i').style.width=v+'%';res.textContent=v+' %';break;
 case 'percent':res.textContent=v+' %';break;
 case 'color':res.textContent=v.toUpperCase();break;
 case 'file':res.textContent=el.files[0]?.name||'Выберите файл';break;
 case 'valid':{let ok=/^[A-Za-z0-9-]{3,24}$/.test(v);res.textContent=ok?'Имя подходит':'3–24 символа · латиница, цифры и дефис';res.classList.toggle('badText',!ok);el.setAttribute('aria-invalid',!ok);break}
 case 'filter':res.innerHTML=listRows(volumes.filter(([l,x])=>root('select').selectedIndex===0?x>+root('input').value:x<+root('input').value));break;
 case 'column':box.querySelectorAll('tr').forEach(tr=>tr.children[Number(el.dataset.i)+1].hidden=!el.checked);break;
 case 'log':box.querySelectorAll('.logBox p').forEach(l=>l.hidden=v!=='Все'&&!l.textContent.includes(v));break;
 case 'gauge':res.innerHTML=gauge(+v);break;
 case 'threshold':repaintPlot(root('.plot'),{threshold:+v});break;
 case 'panel':res.innerHTML=editSample(root('select').value,root('input[type=color]').value);root('[data-panelname]').textContent=root('input').value;break;
 case 'sample':{const color=root('[type=color]').value;res.style.cssText='background:'+color+';color:'+ink(color)+';border-radius:'+root('[type=range]').value+'px';break}
 case 'prefs':if(el.files[0]&&el.files[0].size<50000)el.files[0].text().then(raw=>{const obj=JSON.parse(raw);if(!Object.hasOwn(styles,obj.style)||!Object.hasOwn(themes,obj.theme)||!Object.hasOwn(shared.density,obj.density))throw Error();density=obj.density;go(obj.style,obj.theme,P);notify('Профиль применён')}).catch(()=>notify('Не удалось прочитать профиль',false));else notify('Выберите небольшой JSON профиля',false);break
 }}
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.id==='cSearch'){if(P==='icons')iconQuery=el.value;else query=el.value;limit=18;renderResults()}
 if(el.id==='cmdText')cmdResults(el.value);
 if(el.dataset.ctrl)dataControl(el)
});
document.addEventListener('change',e=>{
 let el=e.target;if(['styleSelect','mobileStyle'].includes(el.id)){go(el.value,T,P);return}
 if(el.dataset.ctrl==='number')el.value=Math.min(1024,Math.max(1,Math.round(Number(el.value)||1)));
 if(el.dataset.ctrl==='c-density'){density=['compact','regular','relaxed'][el.selectedIndex];document.body.dataset.density=density}
 if(el.dataset.ctrl==='glyphSize'||el.dataset.ctrl==='glyphLine'){if(el.dataset.ctrl==='glyphSize')glyphSize=parseFloat(el.value);else glyphLine=parseFloat(el.value);renderResults()}
});
let dragged=null,grabbing=null;
document.addEventListener('dragstart',e=>{const item=e.target.closest('.movable');if(!item)return;dragged=item;e.dataTransfer.setData('text/plain',item.innerText);e.dataTransfer.effectAllowed='move';item.classList.add('lifting')});
document.addEventListener('dragover',e=>{const dest=e.target.closest('.movable');if(dest&&dragged&&dest.parentNode===dragged.parentNode){e.preventDefault();dest.parentNode.querySelectorAll('.overTile').forEach(v=>v.classList.remove('overTile'));dest.classList.add('overTile')}});
document.addEventListener('drop',e=>{let dest=e.target.closest('.movable');if(dest&&dragged&&dest!==dragged&&dest.parentNode===dragged.parentNode){e.preventDefault();const p=dest.parentNode,k=document.createTextNode('');p.insertBefore(k,dragged);p.insertBefore(dragged,dest);p.insertBefore(dest,k);k.remove()}});
document.addEventListener('dragend',()=>{document.querySelectorAll('.lifting,.overTile').forEach(v=>v.classList.remove('lifting','overTile'));dragged=null});
const resize=(el,n)=>{let pct=Math.min(80,Math.max(20,Math.round(n)));el.parentNode.style.setProperty('--pos',pct+'%');el.setAttribute('aria-valuenow',pct)};
document.addEventListener('pointerdown',e=>{const el=e.target.closest('[data-resize]');if(el){grabbing=el;el.setPointerCapture(e.pointerId)}});
document.addEventListener('pointermove',e=>{if(grabbing){let b=grabbing.parentElement.getBoundingClientRect();resize(grabbing,(e.clientX-b.left)/b.width*100)}});
for(let evt of ['pointerup','pointercancel'])document.addEventListener(evt,()=>grabbing=null);
document.addEventListener('contextmenu',e=>{const box=e.target.closest('[data-id=ContextMenu]');if(box){e.preventDefault();box.querySelector('button').click()}});
function actionMenu(n){
 const labels=n==='SplitButton'?['Из шаблона','Клонировать']:['Изменить','Копировать','В архив'];
 openDialog(n==='SplitButton'?'Создать':'Действия с томом',labels.map(v=>btn('menuCmd',v,'','plain')).join(''))
}
function runClick(el,e){
 const a=el.dataset.act,n=el.closest('.stage')?.dataset.id,d=el.closest('.stage')||q('.showcase .stage'),inside=s=>d?.querySelector(s),res=inside('[data-result]'),i=+el.dataset.index;
 const flip=()=>{let on=el.getAttribute('aria-pressed')!=='true';el.setAttribute('aria-pressed',String(on));return on};
 switch(a){
 case 'loadMore':limit+=18;renderResults();break;
 case 'reset-search':query=iconQuery=glyphGroup='';render();break;
 case 'glyph-group':glyphGroup=el.dataset.group;swapPick(el);renderResults();break;
 case 'glyphSharp':glyphSharp=!!i;swapPick(el);renderResults();break;
 case 'glyph':inspectIcon(el.dataset.glyph);break;
 case 'copy-glyph':{const svg=glyphSVG(el.dataset.glyph);navigator.clipboard?.writeText(svg).then(()=>q('#popstatus').textContent='SVG скопирован').catch(()=>window.prompt('Скопируйте SVG',svg));if(!navigator.clipboard)window.prompt('Скопируйте SVG',svg);break}
 case 'download-icon':saveAs(glyphSVG(el.dataset.glyph),el.dataset.glyph+'.svg','image/svg+xml');break;
 case 'spec':saveAs(asJSON(products[el.dataset.name]),el.dataset.name+'.spec.json');break;
 case 'dismiss':popup.close();break;
 case 'replay':if(d){if(products[n||d.dataset.id]?.group==='data')delete recPool3[n||d.dataset.id];delete bag3[d.dataset.id];for(let z of products[d.dataset.id]?.screen?.slots||[])delete bag3[z];clearWidget(d)}break;
 case 'sel':case 'sideitem':swapPick(el);break;
 case 'pickChip':case 'favorite':flip();break;
 case 'create':{let orig=el.innerHTML;el.disabled=true;el.setAttribute('aria-busy','true');el.innerHTML='<i class="uSpin"></i>Ожидание';setTimeout(()=>{if(!el.isConnected||!el.disabled)return;el.innerHTML=orig;el.disabled=false;el.removeAttribute('aria-busy');notify('Действие выполнено в макете')},900);break}
 case 'cancel':clearWidget(d);notify('Действие отменено');break;
 case 'refresh':notify('Обновлено');break;
 case 'copyName':clip('db-01');break;
 case 'more':actionMenu(n);break;
 case 'menuCmd':popup.close();if(el.textContent==='Копировать')clip('db-01');else notify(el.textContent+' · демонстрация');break;
 case 'delTag':el.remove();break;
 case 'read':el.innerHTML=icon('bell');el.setAttribute('aria-label','Нет новых событий');notify('Нет непрочитанных событий');break;
 case 'profile':openDialog(['Алексей Ильин','Мария Коваль','Денис Серов'][el.dataset.profile],txt('Роль',['Администратор','Инженер','Оператор'][el.dataset.profile]));break;
 case 'reveal':{let inp=inside('input');let b=inp.type==='password';inp.type=b?'text':'password';el.innerHTML=icon(b?'eye-off':'contrast');el.setAttribute('aria-label',b?'Скрыть пароль':'Показать пароль');break}
 case 'inc':case 'dec':{let input=inside('input');input.value=Math.max(1,Math.min(1024,Number(input.value)+(a==='inc'?1:-1)));break}
 case 'shell':case 'role':case 'tabitem':swapPick(el);res.innerHTML=a==='role'?(i?txt('Активные задачи','3')+txt('Запросы','12'):txt('Активные пути','8 / 8')+txt('Диски','24')):a==='shell'?['3 пула · 24 диска','4 порта · 25 Гбит/с'][i]:['Доступно 12 ТБ','98 421 IOPS','14:32 · Завершён снимок'][i];break;
 case 'events':openDialog('Уведомления',listDemo('Timeline'));break;
 case 'crumb':el.parentNode.innerHTML=el.textContent+' '+ib('replay','refresh','Вернуться');break;
 case 'command':command();break;
 case 'sort':d.querySelector('.scene').innerHTML=dataGrid(+el.dataset.col,+el.dataset.dir===1?-1:1);break;
 case 'editName':{const area=el.parentNode;area.dataset.before=res.textContent;area.innerHTML='<input aria-label="Новое имя" maxlength="24" value="'+esc(res.textContent)+'">'+ib('saveName','check','Сохранить')+ib('undoName','close','Отменить');area.querySelector('input').select();break}
 case 'saveName':case 'undoName':{const v=a==='saveName'&&inside('input').value.trim()||el.parentNode.dataset.before;clearWidget(d);inside('[data-result]').textContent=v;break}
 case 'bulkTag':d.querySelectorAll('input:checked').forEach(x=>{x.checked=false;x.closest('label').querySelector('span').textContent=x.closest('label').querySelector('span').textContent.replace(' · PROD','')+' · PROD'});dataControl(inside('input'));break;
 case 'empty':case 'retry':d.querySelector('.scene').innerHTML=chip('В сети')+listRows(volumes.slice(0,2));break;
 case 'toast':notify('Настройки сохранены в примере');break;
 case 'hideBanner':d.querySelector('.scene').innerHTML=btn('replay','Показать баннер','refresh','plain');break;
 case 'modal':openDialog('Новый том','<label class="formLbl">Имя тома<input required value="db-02"></label><div class="uRow">'+btn('dismiss','Отмена','','plain')+btn('approve','Создать')+'</div>');break;
 case 'confirm':openDialog('Отключить правило?','<p>Проверка действия на тестовых данных.</p><div class="uRow">'+btn('dismiss','Отмена','','plain')+btn('approve','Отключить','','danger')+'</div>');break;
 case 'approve':popup.close();notify('Подтверждено в макете');break;
 case 'drawer':openDialog('Том db-01',hardware('Volume')+listDemo('Details'),true);break;
 case 'slot':{const k=+el.dataset.slot;swapPick(el);inside('[data-slotlabel]').textContent='Слот '+String(k).padStart(2,'0')+(k>22?'':' · SSD');inside('[data-slotstat]').innerHTML=k>22?chip('Пусто','neutral'):k===8?chip('Внимание','warn'):k===17?chip('Ошибка','bad'):chip('Исправен');break}
 case 'port':swapPick(el);res.textContent='FC 0'+el.dataset.port+' · '+(el.dataset.port==='5'?'Нет связи':'32 Гбит/с');break;
 case 'pauseReplica':{const off=flip();res.innerHTML=off?'Пауза':icon('replica')+'42 мс';el.innerHTML=off?icon('play')+'Продолжить':icon('pause')+'Пауза';break}
 case 'rebuild':{el.disabled=true;let p=68;const f=setInterval(()=>{if(!el.isConnected)return clearInterval(f);p+=2;inside('.uMeter i').style.width=p+'%';res.textContent=p+' %';if(p>=100){clearInterval(f);el.textContent='Завершено'}},170);break}
 case 'series':{let parent=el.parentNode,vals=parent.querySelectorAll('button');if(el.getAttribute('aria-pressed')==='true'&&parent.querySelectorAll('[aria-pressed=true]').length===1)return;flip();repaintPlot(inside('.plot'),{series:vals[0].ariaPressed==='false'?'b':vals[1].ariaPressed==='false'?'a':'both'});break}
 case 'unzoom':zoomStage(el);break;
 case 'period':swapPick(el);repaintPlot(inside('.plot'),{minutes:[15,60,360][i],start:0,end:32});inside('[data-act=unzoom]').hidden=true;break;
 case 'width':el.closest('.movable').classList.toggle('doubleTile');break;
 case 'movefirst':{const tile=el.closest('.movable');if(tile.previousElementSibling)tile.parentNode.insertBefore(tile,tile.previousElementSibling);else tile.parentNode.append(tile);el.focus({preventScroll:true});break}
 case 'historyBack':case 'historyForward':case 'historyAdd':{let node=inside('[data-count]'),v=+node.dataset.count+(a==='historyBack'?-1:1);if(a==='historyAdd')node.dataset.total=v;node.dataset.count=v;res.textContent='Панели · '+v;inside('[data-act=historyBack]').disabled=v===1;inside('[data-act=historyForward]').disabled=v===+node.dataset.total;break}
 case 'prefSave':saveAs(asJSON({style:S,theme:T,density}),'preferences.json');break;
 case 'step-next':case 'step-back':{const walk=inside('.walk'),step=+walk.dataset.step;if(!step)walk.dataset.pool=inside('input').value.trim()||'pool-01';if(step===1)walk.dataset.drives=inside('select').value;let j=step+(a==='step-back'?-1:1);if(j>2){notify('Пул создан в примере');clearWidget(d)}else{walk.dataset.step=j;walk.innerHTML=stepUI(j,walk.dataset)}break}
 }}
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(el)runClick(el,e);if(e.target===popup){let r=popup.getBoundingClientRect();if(e.clientX<r.x||e.clientY<r.y||e.clientX>r.right||e.clientY>r.bottom)popup.close()}});
document.addEventListener('keydown',e=>{
 let x=e.target;
 if(x.hasAttribute('data-shortcut')&&e.key!=='Tab'){
  e.preventDefault();if(e.key==='Escape'){x.blur();return}if(!['Control','Alt','Shift','Meta'].includes(e.key))x.value=[e.ctrlKey?'Ctrl':'',e.metaKey?'⌘':'',e.altKey?'Alt':'',e.shiftKey?'Shift':'',e.key.toUpperCase()].filter(Boolean).join(' + ');return
 }
 if((e.ctrlKey||e.metaKey)&&e.code==='KeyK'&&!drawer.open){e.preventDefault();command();return}
 if(x.id==='cmdText'&&e.key==='Enter'){e.preventDefault();q('#cmdList a,#cmdList button')?.click()}
 if(x.closest('.tipDemo')&&e.key==='Escape'){x.blur();x.closest('.tipDemo').classList.add('noTip')}
 if(x.hasAttribute('data-resize')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();resize(x,+x.getAttribute('aria-valuenow')+(e.key==='ArrowRight'?2:-2))}
 if(x.matches('[data-terminal]')&&e.key==='Enter'){const cmd=x.value.trim().toLowerCase();const out=x.closest('.scene').querySelector('[data-result]');out.textContent=cmd==='clear'?'':cmd==='help'?'status · сведения о кластере / clear · очистить':cmd==='status'?'Cluster demo · 2/2 узла · online':'Неизвестная команда · help';x.value=''}
 if(x.closest('[data-id=InlineEdit]')&&x.matches('input')&&['Escape','Enter'].includes(e.key))x.parentNode.querySelector('[data-act='+(e.key==='Escape'?'undoName':'saveName')+']').click();
 if(x.matches('.plot')){
  const {start,end}=JSON.parse(x.dataset.opt);let pos=Number(x.dataset.cursor||Math.floor((start+end)/2));
  if(e.key==='Escape'||e.key==='-'){zoomStage(x);hideProbe(x)}else if(e.key==='+'||e.key==='='){const w=Math.max(1,Math.floor((end-start)/4));zoomStage(x,Math.max(start,pos-w),Math.min(end,pos+w))}
  else if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();runProbe(x,Math.min(end,Math.max(start,pos+(e.key==='ArrowRight'?1:-1))))}
 }
});
for(let evt of ['focusin','pointerover'])document.addEventListener(evt,e=>e.target.closest('.tipDemo')?.classList.remove('noTip'));


