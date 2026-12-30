// Прикладные композиции. Состояние изолировано между экземплярами.
const seriesD3=d=>d.names.map((name,j)=>({name,v:Math.max(1,Math.round(d.base*[1,1.42,.58][j])),p:j,owner:j,id:d.code.toUpperCase().slice(0,3)+'–'+(407+j)}));
const timesD3=['09:00','10:30','12:00','14:00','16:30','18:00'];
const tw3=(d,n)=>n.toLocaleString('ru-RU')+' '+d.unit;
function compose3(o,s){
 const d=o.domain,[m]=o.recipe,{i,k,x,set}=s,rows=seriesD3(d),r=rows[i],text=v=>tw3(d,v),stage=v=>pill3(d.stages[v],[2,3,1][v]),row=z=>line3(lane3(sig3('',z.p,d.ic),z.name),'<b>'+text(z.v)+'</b>'),stat=z=>line3(vgroup3(small3(d.measure),num3(z.v,d.unit)),mini3(spark3(z.v,k),z.p,k===1?'bar':'line')),sel=field3('i',d.names,i,d.ic,d.name,rows.map(z=>z.id+' · '+d.stages[z.p])),chips=tab3('i',d.names,i),head=tag3(d.name,small3(r.id)),pick=()=>line3(sel,stage(r.p)),next=()=>ico3('next','right','Следующий'),pr=()=>line3(ico3('prev','left','Предыдущий'),small3(i+1+' / 3'),next()),clicker=db3('x',x?'Вернуть':d.verb,x?'undo':'check',x?'':'solid3'),data=spark3(r.v,k),mark=()=>pill3(x?'Готово':'Черновик',x?1:2),z=(j)=>chipBtn3('i:'+j,d.names[j],j===i),val=Math.max(0,Number(s.vals.sum??d.base)),input=()=>`<label class="unit3">${inputKit3(s,'sum',d.base,d.measure,'number','min="0" max="9999999" step="1"')}<b>${d.unit}</b></label>`,
 chosen=rows.filter(v=>set.includes(v.p)),total=chosen.reduce((a,b)=>a+b.v,0),weight=Math.round(100*r.v/Math.max(...rows.map(y=>y.v))),keys=(key,icon)=>field3(key,people3,s.person??1,icon,'Ответственный');
 switch(m){
 case 'finder':return vgroup3(head,sel,wrap3(row(r)+meter3(weight)))
 case 'identity':return vgroup3(line3(lane3(sig3('',i,d.ic),vgroup3('<b>'+r.name+'</b>',small3(r.id))),stage(r.p)),stat(r),pr())
 case 'facet':return vgroup3(head,tab3('i',d.stages,i),row(r),meter3(weight,100,i))
 case 'action':return vgroup3(pick(),wrap3(line3(mark(),clicker)))
 case 'assign':return vgroup3(pick(),line3(small3('Ответственный'),keys('person','user')),line3(sig3(people3[s.person??1],s.person??1),people3[s.person??1],clicker))
 case 'metric':return vgroup3(pick(),stat(r),tab3('k',['Сутки','Неделя','Месяц'],k))
 case 'unit':return vgroup3(head,line3(small3(d.measure),input()),line3(small3('От базового значения'),pill3((val>d.base?'+':'')+(val-d.base)+' '+d.unit,val>d.base?3:1)),meter3(val,d.base*2))
 case 'limit':return vgroup3(pairD3('Порог · '+d.measure,input()),drawAll(rows,t=>line3(t.name,meter3(t.v,Math.max(1,val),t.v>val?4:1),pill3(text(t.v),t.v>val?4:1))))
 case 'filter':{let filtered=rows.filter(t=>k?t.v<=val:t.v>=val);return vgroup3(tag3(d.measure,pill3(filtered.length+' из 3')),lane3(field3('k',['Не меньше','Не больше'],k,'filter','Условие'),input()),drawAll(filtered,row)||db3('reset','Сбросить','refresh'))}
 case 'bulk':case 'sum':return vgroup3(tag3(m==='bulk'?'Выбрано '+set.length:d.measure,pill3(text(total))),drawAll(rows,y=>line3(lane3(ck3('set:'+y.p,set.includes(y.p),y.name),y.name),m==='sum'?meter3(y.v,d.base*2,y.p):stage(x&&set.includes(y.p)?2:y.p))),m==='sum'?bands3(rows.map(z=>set.includes(z.p)?z.v:0),i):db3('x',x?'Отменить':d.verb,x?'undo':'check','solid3',set.length?'':'disabled'))
 case 'rank':return vgroup3(tag3(d.measure,ico3('x','sort','Порядок')),drawAll(rows.slice().sort((a,b)=>(a.v-b.v)*(x?1:-1)),(r,j)=>vgroup3(line3(lane3(small3('0'+(j+1)),r.name),'<b>'+text(r.v)+'</b>'),meter3(r.v,d.base*1.5,r.p))))
 case 'split':return vgroup3(pairD3(d.measure,pill3(Math.round(r.v/rows.reduce((t,y)=>t+y.v,0)*100)+'%',i)),bands3(rows.map(y=>y.v),i),lane3(drawAll(range(3),z)),row(r))
 case 'compare':return vgroup3(head,line3(sel,field3('k',d.names,s.k2??1,'compare','Сравнить')),stat(r),stat(rows[s.k2??1]),small3('Разница · '+text(Math.abs(r.v-rows[s.k2??1].v))))
 case 'relation':return vgroup3(pick(),line3(vgroup3(sig3('',i,d.ic),r.name),icon('right'),vgroup3(sig3('',(i+1)%3,'branch'),rows[(i+1)%3].name)),wrap3(line3(small3('Связь · '+people3[i]),next())))
 case 'trend':return vgroup3(sel,graph3(['band','spark','control'][k],d.measure,k,r.v),tab3('k',['Прогноз','Частота','Границы'],k))
 case 'log':return vgroup3(chips,drawAll(d.stages.slice(0,i+1),(stage,j)=>line3(lane3(sig3('',j,'event'),stage),small3(people3[j]+' · '+timesD3[j]))),pr())
 case 'audit':return vgroup3(pick(),line3(wrap3(small3('Было')+num3(r.v,d.unit)),icon('right'),wrap3(small3('Станет')+num3(x?r.v:r.v+1,d.unit))),line3(mark(),db3('x',x?'Вернуть':'Отклонить правку',x?'redo':'undo')))
 case 'forecast':return vgroup3(pick(),line3(small3('Периоды'),lane3(ico3('dec','minus','Меньше',s.q<2),s.q,ico3('inc','plus','Больше',s.q>=12))),line3(num3(r.v*s.q,d.unit),mini3(range(12).map(j=>(j+1)*r.v*(j<s.q?1:.2)),i,'bar')))
 case 'report':return vgroup3(line3(small3('Сводка'),tab3('k',['Этап','Значение'],k)),drawAll(rows,t=>line3(lane3(sig3('',t.p,d.ic),t.name),k?text(t.v):stage(t.p))),db3('export','Сохранить JSON','download'))
 case 'quality':return vgroup3(pairD3('Проверено '+set.length+' из 3',ring3(Math.round(set.length*100/3),tone3(1))),drawAll(rows,t=>line3(lane3(ck3('set:'+t.p,set.includes(t.p),t.name),t.name),pill3(set.includes(t.p)?'Проверено':'Ожидает',set.includes(t.p)?1:3))))
 case 'plan':return vgroup3(pick(),line3(small3('Время'),field3('k',timesD3,k,'clock','Начало')),wrap3(line3(lane3(sig3('',i,'calendar'),timesD3[k]),x?pill3('В плане',1):clicker)),x?db3('x','Снять','undo'):'')
 case 'matrix':return vgroup3(head,`<div class="dmat3"><i></i>${d.stages.map(small3).join('')}${drawAll(rows,y=>'<b>'+y.name+'</b>'+drawAll(range(3),j=>chipBtn3('cell:'+(y.p*3+j),'',i===y.p&&k===j,y.p===j?'check':'minus','aria-label="'+y.name+' · '+d.stages[j]+'"')))}</div>`,line3(r.name,stage(k)))
 case 'handoff':return vgroup3(sel,line3(lane3(sig3(people3[i],i),icon('right'),sig3(people3[(i+1)%3],(i+1)%3)),clicker),wrap3(line3(small3('Владелец'),people3[(i+ +x)%3])))
 default:return special3(o,s,rows,r,pick)
 }
}
const pairD3=(s,t)=>line3(small3(s),t);
function special3(o,s,rows,r,pick){
 const d=o.domain,{i,k,x}=s,m=o.recipe[0],arr=d.stages,sub=+m.slice(-1),v=r.v,measure=d.measure,src=d.names,step=(type,arr)=>tab3(type,arr,k),power=()=>db3('x',x?'Вернуть':d.verb,x?'undo':'check','solid3');
 let presets={
 slots:[['picker','Время',timesD3],['calendar','Декабрь 2026',[]],['multi','Повтор',['Пн','Ср','Пт','Сб']],['history','Загрузка',timesD3.map(t=>t.slice(0,2))],['map','Помещение',['Зал 1','Зал 2','Зал 3']],['qty','Число мест',['users']]],
 delivery:[['map','Маршрут',arr],['path','Путь',arr],['matrix','Место',['parcel']],['choice','Приоритет',['Обычно','Срочно']],['reorder','Остановки',arr],['qty','Места',['parcel']]],
 flow:[['path','Переход',arr],['reorder','Очередь',src],['history','Срок',['Пн','Вт','Ср','Чт','Пт']],['choice','Приоритет',['P1','P2','P3']],['team','Команда',people3],['wizard','Мастер',arr]],
 review:[['diff',measure,[tw3(d,v),tw3(d,v+1)]],['tri','Проверка',['Номер','Содержание','Срок']],['mention','Правки',people3],['confirm',d.verb,['approval']],['format','Заметка',['Жирный','Курсив','Линия']],['person','Эксперт',people3]],
 quota:[['qty','Пакеты',[d.ic]],['range','Доля',['50','%']],['dual','Границы',['10','80']],['stacks','Структура',src],['dial','Лимит',['65','%']],['choice','Действие',['Запрос','Резерв','Выдача']]],
 watch:[['matrix','Карта',[d.ic]],['dial','Порог',['46','%']],['scan',measure,[String(v),d.unit]],['history','Замер',['09','10','11','12','13']],['multi','Сигналы',['SMS','Чат','Почта']],['net','Связи',[d.ic]]]
 };
 const inner=presets[d.type][sub],innerState=s.inner??=fresh3();innerState.options=inner[2];
 return vgroup3(pick(),`<div class="sub3">${control3(...inner,innerState,o.name)}</div>`,line3(small3(d.name),`<a class="bt3 bare3" href="${linkTo('item-'+d.code+'Scene')}">${icon('expand')}Сценарий</a>`))
}
function runDomain3(o,s,act,j){
 const m=o.recipe[0],d=o.domain;
 if(act==='i'||act==='k'||act==='person'){s[act]=j;s.x=false;if(m==='compare'&&act==='k')s.k2=j;if(act==='i')s.inner=null}
 else if(act==='x')s.x=!s.x;
 else if(act==='next'||act==='prev')s.i=(s.i+(act==='next'?1:2))%3;
 else if(act==='cell'){s.i=Math.floor(j/3);s.k=j%3}
 else if(act==='set'){s.x=false;s.set=s.set.includes(j)?s.set.filter(t=>t!==j):[...s.set,j]}
 else if(act==='inc'||act==='dec')s.q+=act==='inc'?1:-1;
 else if(act==='export')saveAs(asJSON(seriesD3(d).map(t=>({name:t.name,...(s.k?{[d.measure]:tw3(d,t.v)}:{stage:d.stages[t.p]})}))),d.code+'.json');
 else if(act==='reset')bag3[o.name]=fresh3()
}

const families3={slots:'Бронирование',delivery:'Логистика',flow:'Этапы работы',review:'Согласование',quota:'Ресурсы',watch:'Наблюдение'};
function storyTile3(n){const o=products[n],d=o.story;return `<a class="uTile labCard" href="${linkTo('item-'+n)}"><div class="uTitle">${lane3(icon(d.ic),o.title)}${icon('expand')}</div><div class="stage"><div class="scene"><div class="suite3">${tag3(d.names[0],pill3(d.stages[0],2))}${line3(num3(d.base,d.unit),mini3(spark3(d.base),1))}${bands3([4,3,7],0)}</div></div></div><div class="uBottom">${families3[d.type]} · ${d.name}</div></a>`}
function initScene3(d){
 const rows=seriesD3(d);return {rows,ix:0,sel:0,unit:1,track:[],hist:[],checks:[[],[1],[0,1,2]],busy:[-1,-1,2],assigned:[0,0,d.base],cap:3*d.base,cut:d.base,done:[false,false,true]}
}
function scene3(d,s){
 const {ix:i,rows,sel:k,done}=s,r=rows[i],val=v=>tw3(d,v),status=y=>pill3(d.stages[y.p],[2,3,1][y.p]),rest=s.cap-s.assigned.reduce((a,b)=>a+b,0),stats=statL(cell(d.name,r.name,r.id,d.ic),cell(d.measure,val(r.v),people3[i],'user'),cell(d.type==='quota'?'Свободно':'Этап',d.type==='quota'?val(rest):d.stages[r.p],s.track.length+' изм.','clock')),pick=boxL('Объекты',vgroup3(...rows.map((t,j)=>pressL('obj:'+j,line3(lane3(sig3('',j,d.ic),t.name),status(t)),i===j,'btnobj3')))),check=s.checks[i],current=done[i],p=r.p;
 let content='',blocked=false,desc='',cta=d.verb;
 const update=(cmd,v,lo,hi)=>lane3(act(cmd+':-1','','minus','plain tiny',v<=lo,'aria-label="Уменьшить"'),'<b>'+val(v)+'</b>',act(cmd+':1','','plus','plain tiny',v>=hi,'aria-label="Увеличить"'));
 if(d.type==='slots'){
   content=tag3('Время начала',small3('16 декабря · МСК'))+`<div class="slots3">${drawAll(timesD3,(t,j)=>pressL('slot:'+j,vgroup3('<b>'+t+'</b>',small3(s.busy.includes(j)?'Занято':'Свободно')),j===k,'btnobj3'))}</div>`;
   blocked=s.busy.includes(k);desc=blocked?'Это время занято. Выберите другой слот.':'Начало в '+timesD3[k]+(s.busy[i]>=0?' · перенос с '+timesD3[s.busy[i]]:'')
 }else if(d.type==='review'){
  content=line3(num3(r.v,d.unit),icon('right'),num3(r.v+1,d.unit),ring3(Math.round(check.length*100/3)))+vgroup3(...['Сверены реквизиты','Проверено значение «'+d.measure+'»','Приложения на месте'].map((t,j)=>pressL('tick3:'+j,lane3(icon(check.includes(j)?'success':'pending'),t),check.includes(j),'btnobj3','aria-disabled="'+current+'"')));
  blocked=current||check.length!==3;desc=current?'Проверка завершена':check.length===3?'Можно согласовать':'Осталось проверить · '+(3-check.length)
 }else if(d.type==='watch'){
  content=pairD3('Порог сигнала',update('cut',s.cut,1,d.base*3))+`<div class="graphBox3">${signal3(r,s.cut,d)}</div>`;
  blocked=current||r.v<=s.cut;desc=current?'Сигнал обработан':r.v<=s.cut?'В пределах порога':'Превышение на '+val(r.v-s.cut)
 }else if(d.type==='quota'){
  content=vgroup3(...rows.map((t,j)=>vgroup3(pairD3(t.name,'<b>'+val(s.assigned[j])+'</b>'),meter3(s.assigned[j],s.cap,j))))+pairD3('Добавить',update('unit',s.unit,1,s.cap+1))+tabsL('amount',['1','Половина','Весь остаток','Сверх лимита'],s.sel);
  blocked=s.unit>rest;desc=blocked?'Недостаточно. Остаток '+val(rest):'После выдачи останется '+val(rest-s.unit)
 }else if(d.type==='flow'){
  content=`<div class="flowboard3">${drawAll(d.stages,(t,j)=>wrap3(vgroup3(pill3(t,j),drawAll(rows,(t,b)=>t.p===j?pressL('obj:'+b,vgroup3(sig3('',b,d.ic),t.name,small3(people3[b])),i===b,'btnobj3'):'')||small3('Пока пусто'))))}</div>`;
  blocked=p===2;desc=blocked?'Этапы завершены':'Следующий этап · '+d.stages[p+1]
 }else{
  content=svgGraph(pathD('M30 90C130 -80 150 190 288 42','var(--line)',9)+pathD(['M30 90L30 90','M30 90C80 5 130 58 154 78','M30 90C130 -80 150 190 288 42'][p],tone3(1),5)+[[30,90],[154,78],[288,42]].map(([x,y],j)=>cir(x,y,13,j<=p?tone3(1):'var(--line)')+words(j+1,x,y+4,'middle',j<=p?'white':'var(--fg)')).join(''),'Маршрут')+line3(...d.stages.map((t,j)=>pill3(t,j<=p?1:2)));
  blocked=p===2;desc=blocked?'Маршрут завершён':'Далее · '+d.stages[p+1]
 }
 return `<div class="suite3">${stats}<div class="work3">${pick}${boxL(r.name,vgroup3(content,line3(small3(desc),act('perform',cta,'check','',blocked))),status(r))}</div>${boxL('Последние изменения',s.track.length?vgroup3(...s.track.slice(0,4).map((text,j)=>line3(lane3(sig3('',1,'check'),text),small3('№ '+(s.track.length-j))))):small3('Пока без изменений'),act('revert3','Отменить','undo','plain',!s.hist.length))}</div>`
}
function signal3(r,cut,d){let vs=spark3(r.v).map((v,j)=>j===15?r.v:Math.round((v+45)*r.v/115)),h=112/Math.max(...vs,cut,1),p=vs.map((v,j)=>[14+j*19,129-h*v]);return svgGraph(pathD('M12 '+(129-cut*h)+'h294',tone3(3),1.6,'none','stroke-dasharray="4 5"')+pathD('M'+p.join(' L'),tone3(0),2.6)+drawAll(p,([x,y],j)=>cir(x,y,3,vs[j]>cut?tone3(4):tone3(0)))+words(tw3(d,cut),310,122-cut*h,'end'),d.measure,148)}
function apply3(d,s,a,v){
 let j=+v,i=s.ix,r=s.rows[i],k=s.sel,rest=s.cap-s.assigned.reduce((a,b)=>a+b,0);
 if(a==='obj'){s.ix=j;return}
 if(a==='slot'){s.sel=j;return}
 if(a==='tick3'&&!s.done[i]){let ar=s.checks[i];s.checks[i]=ar.includes(j)?ar.filter(b=>b!==j):ar.concat(j);return}
 if(a==='amount'){s.sel=j;s.unit=[1,Math.ceil(rest/2)||1,Math.max(1,rest),rest+1][j];return}
 if(a==='cut'||a==='unit'){s[a]=Math.max(1,Math.min(s[a]+j,(a==='cut'?s.cap:s.cap+1)));s.sel=-1;return}
 if(a==='revert3'&&s.hist.length){Object.assign(s,s.hist.pop());return}
 if(a!=='perform')return;
 const prev=JSON.parse(JSON.stringify({...s,hist:undefined}));let msg='';
 switch(d.type){
 case 'slots':if(s.busy.includes(k))return;s.busy[i]=k;msg=timesD3[k];break;
 case 'review':if(s.done[i]||s.checks[i].length<3)return;s.done[i]=true;r.v++;break;
 case 'watch':if(s.done[i]||r.v<=s.cut)return;s.done[i]=true;msg=tw3(d,r.v);break;
 case 'quota':if(s.unit<1||s.unit>rest)return;s.assigned[i]+=s.unit;msg='+'+tw3(d,s.unit);break;
 default:if(r.p===2)return
 }
 r.p=['flow','delivery'].includes(d.type)?r.p+1:2;
 s.hist.push(prev);s.track.unshift(r.name+' · '+d.stages[r.p]+(msg?' · '+msg:''))
}
for(let n of groups.scenarios.items){
 const d=products[n].story;if(!d)continue;
 factories[n]=()=>initScene3(d);renderers[n]=s=>scene3(d,s);labActions[n]=(s,a,v)=>apply3(d,s,a,v)
}

const pack3=ordered.filter(n=>!!products[n].domain),core3=[...new Set(ordered)].filter(n=>!products[n].domain&&products[n].group!=='scenarios');
const groupList3=Object.entries(groups).filter(([id,g])=>g.sector);
function atlas3(){
 let result=drawAll(Object.entries(families3),([code,label],j)=>{
 const hit=groupList3.filter(([id,g])=>g.sector===code&&searchMatch([label,g.name,...g.items.map(n=>products[n].parameters.example+' '+products[n].title+' '+n)].join(' '),query));if(!hit.length)return '';
 return `<section class="atlas3"><h2>${label}<small>${hit.length} наборов</small></h2><div class="atlasGrid3">${drawAll(hit,([id,g])=>`<a href="${linkTo('group-'+id)}">${sig3('',j,g.icon)}<span><b>${g.name}</b>${small3(products[g.scenario].title)}</span>${icon('chevron-right')}</a>`)}</div></section>`});
 return result||`<div class="card emptyMsg">${icon('search')}<p>Совпадений нет</p>${btn('reset-search','Сбросить фильтр','','plain')}</div>`
}
const domainHeader3=g=>`<div class="domainLink3">${lane3(sig3('',2,g.icon),vgroup3(small3(families3[g.sector]),'<b>'+products[g.scenario].title+'</b>'))}<a class="bt3 solid3" href="${linkTo('item-'+g.scenario)}">Открыть сценарий ${icon('right')}</a></div>`;
function hero3(){
 return `<section class="show3"><div class="intro3"><div>${small3('КОНСТРУКТОР  /  01')}<h2>От поля до реестра</h2>${line3(lane3(...['Select','FilterCondition','FilterBuilder','DataGrid'].map((t,j)=>`<a href="${linkTo('item-'+t)}">${['Поле выбора','Условие','Фильтр','Реестр'][j]}${j===3?'':icon('chevron-right')}</a>`)))}</div><a class="bt3 solid3" href="${linkTo('group-data')}">${icon('table')} Открыть рабочую область</a></div><div class="live3">${live('FilterBuilder')}</div></section><div class="quick3">${drawAll([['atlas','Отраслевые наборы','60 направлений','layers'],['group-charts','Графики','75 видов и инструментов','chart-area'],['item-DashboardStudio','Дашборды','Собрать рабочий экран','panels'],['item-EquipmentMap','Оборудование','Состояния и связи','enclosure']],([key,title,text,id],j)=>`<a href="${linkTo(key)}">${sig3('',j,id)}${vgroup3('<b>'+title+'</b>',small3(text))}</a>`)}</div><h2 class="group3">Компоненты и шаблоны</h2>`
}
render();
