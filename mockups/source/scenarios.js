
// Составные компоненты и предметные сценарии. Данные не покидают браузер.
const cell=(label,val,hint='',ic='')=>`<div class="statCell"><span>${ic?icon(ic):''}${label}</span><strong>${val}</strong>${hint?`<small>${hint}</small>`:''}</div>`;
const num2=i=>String(i).padStart(2,'0');
const rowL=(...a)=>'<div class="labRow">'+a.join('')+'</div>';
const lineL=(...a)=>'<div class="labRow apart">'+a.join('')+'</div>';
const statL=(...a)=>'<div class="statList">'+a.join('')+'</div>';
const boxL=(title,body,extra='')=>`<section class="labBox">${title?lineL('<h3>'+title+'</h3>',extra):''}${body}</section>`;
const act=(key,text,ic='',kind='plain',off=false,extra='')=>`<button type="button" class="uBtn ${kind}" data-lab="${key}" ${off?'disabled':''} ${extra}>${ic?icon(ic):''}${text}</button>`;
const pressL=(key,label,on,cl='',attrs='')=>`<button type="button" ${attrs} class="${cl}" aria-pressed="${!!on}" data-lab="${key}">${label}</button>`;
const tabsL=(key,labels,v)=>'<div class="labTabs">'+drawAll(labels,(m,i)=>pressL(key+':'+i,m,i===v))+'</div>';
const tape=(items)=>`<div class="labTape">${drawAll(items,([name,v,color])=>`<i style="flex:${v};background:${color}" title="${name} · ${v}"></i>`)}</div>${legend(items.map(([name,v])=>name+' '+v),items.map(a=>a[2]))}`;
const volumeTape=(a,b,c)=>tape([['Данные',a,colors[0]],['Резерв',b,colors[1]],['Свободно',c,'var(--lineC)']]);
const pathSet=(a,b)=>['A','B'].map((l,k)=>lineL(rowL(icon('server'),'Узел '+l,icon('right'),icon('sas')),([a,b][k]?chip('12 Гбит/с'):chip('Нет пути','bad','path-off')))).join('');
const sensorsL=()=>statL(cell('Питание','2 / 2','БП A + B','psu'),cell('Обдув','4 / 4','4 120 об/мин','fan'),cell('Вход','23 °C','В норме','temperature'));
const ticketL=(k,name,person,time,urgent)=>`<div class="ticketL">${lineL('<small>T-'+k+'</small>',chip(time,urgent?'warn':'neutral','timer'))}<b>${name}</b>${rowL(icon('user'),person)}</div>`;
const monthsL=(busy,sel=-1)=>`<div class="miniLane">${drawAll(range(9),i=>`<span class="${busy.includes(i)?'busy':''} ${i===sel?'chosen':''}">${9+i}</span>`)}</div>`;
function fragment(n){
 const samples={
 MetricToken:()=>statL(cell('Задержка p99','0,82 мс','−0,14 мс за час','activity'),cell('Пиковая','1,12 мс','13:25','trend-up')),
 CapacitySegments:()=>lineL('<b>Занято 70 %</b>','80 ТиБ')+volumeTape(48,8,24),
 PathMatrix:()=>pathSet(true,false),
 SensorBank:sensorsL,
 SlotMatrix:()=>`<div class="miniCells">${drawAll(range(18),i=>`<span class="${[1,9,10,12].includes(i)?'vacant':''}">${'ABC'[Math.floor(i/6)]+(i%6+1)}</span>`)}</div>`+legend(['Занято','Пусто'],[colors[0],'var(--line)']),
 CompareTable:()=>utable(['','NVMe-A','SSD-B','Δ'],[['ТиБ','48','32','+16'],['Томов','9','6','+3'],['Дисков','12','12','0']]),
 PropertyGrid:()=>txt('Контроллер','B')+txt('Серийный №','KTA-204-17')+txt('FC','32 Гбит/с'),
 RelationMap:()=>rowL(icon('pool'),'01',icon('right'),icon('volume'),'02',icon('right'),icon('server'),'DB'),
 EventRibbon:()=>lineL('09:00','15:00')+tape([['Норма, ч',4,colors[1]],['Сбой, ч',1,'var(--warnP)'],['Нет данных, ч',1,'var(--line)']]),
 ActivityFeed:()=>txt('13:47 · Игорь','На проверку')+txt('12:33 · Анна','В работе')+txt('12:04 · Игорь','Создано'),
 ChangeSet:()=>lineL('<b>Изменения</b>',chip('2 поля','neutral'))+txt('Реплики','2 → 3')+txt('Лимит','4 → 8 ТБ'),
 PermissionCell:()=>txt('Аналитик',chip('Чтение','good','check'))+txt('Отчёты','Из группы'),
 QueueCard:()=>ticketL(182,'Проверка доставки','Анна','Осталось 2 ч',true),
 BookingLane:()=>txt('Переговорная 02','10–12 ч')+monthsL([1,2]),
 StepGraph:()=>rowL(chip('Сборка'),icon('right'),chip('Тест','bad'),icon('right'),chip('Выпуск','neutral')),
 ProductPrice:()=>txt('Кабель DAC','12 шт.')+rowL('<strong>2 400 ₽</strong>','<s>2 900 ₽</s>',chip('−17 %','good')),
 ItemStepper:()=>`<div class="labRow" data-qty="3">${act('step:-1','','minus','plain tiny',false,'aria-label="Уменьшить"')}<output>3 из 8 шт.</output>${act('step:1','','plus','plain tiny',false,'aria-label="Увеличить"')}</div>`,
 ApprovalCard:()=>txt('Проверка редактором','1 / 2')+bar(50)+lineL(chip('Игорь','good','check'),chip('Анна','warn','clock')),
 ReviewThread:()=>'<div class="labQuote">Срок доставки</div>'+txt('Анна','12:03')+'Уточните, считаются ли выходные.',
 MultiFacet:()=>txt('Регион','Центр · 12')+txt('Склад','Восток · 4')+txt('В наличии',chip('3 позиции'))
 };
 return '<div class="patternL">'+samples[n]()+'</div>'
}
function related(names,title){return names?.length?`<div class="relL"><b>${title}</b>${drawAll(names.slice(0,8),n=>`<a href="${linkTo('item-'+n)}">${products[n].title}${icon('chevron-right')}</a>`)}</div>`:''}
const previewL=['CapacitySegments','SensorBank','SlotMatrix','QueueCard','BookingLane','PermissionCell','StepGraph','ReviewThread','ProductPrice','EventRibbon','MetricToken','ChangeSet'];
function labTile(n){
 if(products[n].story)return storyTile3(n);
 let o=products[n],k=groups.scenarios.items.indexOf(n);
 return `<a class="uTile labCard" href="${linkTo('item-'+n)}"><div class="uTitle">${rowL(icon(o.icon),o.title)}${icon('expand')}</div><div class="stage"><div class="scene">${n==='EquipmentMap'?hardware('Enclosure').replaceAll('<button','<span').replaceAll('</button>','</span>').replaceAll('data-act','data-static'):n==='DashboardStudio'?trendSVG('Editor',{series:'both'}):k>=12?sectorPreview(n):fragment(previewL[k])}</div></div><div class="uBottom">${o.intent}</div></a>`
}
const labs={}, factories={}, renderers={}, labActions={};
function labScreen(n){
 const o=products[n];let state=labs[n]??=factories[n]();
 return `<div class="cFilters"><div class="cTrail"><a href="${linkTo('group-scenarios')}">Сценарии</a>${icon('chevron-right')}${n}</div>${densityPicker()}</div>
 <div class="cHeading"><h1>${o.title}</h1>${rowL(act('restore','Сбросить','refresh','ghost'),btn('spec','Спецификация JSON','download','plain','data-name="'+n+'"'))}</div>
 <div class="labLead">${o.intent}</div>
 <div class="labRoot" id="labRoot" data-id="${n}">${renderers[n](state)}</div>
 ${related(o.uses,'Компоненты сценария')}<div class="labLead">${o.edgeCases} · Демонстрационные данные</div>`
}
function refreshLab(focus){
 const n=specName(),target=q('#labRoot');
 if(!target||target.dataset.id!==n)return;
 const scrollers=[...target.querySelectorAll('.labScroll')].map(e=>[e.scrollLeft,e.scrollTop]);
 target.innerHTML=renderers[n](labs[n]);target.querySelectorAll('.labScroll').forEach((el,i)=>{if(scrollers[i])el.scrollTo(...scrollers[i])});
 if(focus){const src=target.querySelector('[data-lab="'+focus+'"]');if(src&&!src.disabled)src.focus({preventScroll:true});else{target.tabIndex=-1;target.focus({preventScroll:true})}}
}
function doLab(key,e={}){
 const [a,v,w]=key.split(':'),n=specName(),s=labs[n];if(!s)return;
 if(a==='restore'){labs[n]=n==='WorkspaceStudio'?profileDefault():factories[n]();notify('Исходные данные восстановлены')}
 else if(labActions[n](s,a,v,w,e)===false)return;
 refreshLab(key)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-lab]');if(!b)return;
 if(b.dataset.lab.startsWith('step:')){
  const row=b.parentNode,v=+row.dataset.qty+Number(b.dataset.lab.split(':')[1]);row.dataset.qty=v;row.querySelector('output').textContent=v+' из 8 шт.';row.firstElementChild.disabled=!v;row.lastElementChild.disabled=v===8;return
 }
 doLab(b.dataset.lab,e)
});
const listL=(head,rows)=>`<div class="labScroll">${table(head,rows)}</div>`;
const freeL=p=>p.total-p.data-p.res;
factories.ObjectExplorer=()=>({id:0,tab:0,view:0,checks:[0,1],pools:['NVMe-01','Flash-02','Archive-A','Backup-B','ERP-east','Media'].map((name,i)=>{
 const used=[48,38,64,15,12,22][i],half=Math.floor(used/2);return {name,raid:['10','6','6','1','5','6'][i],total:[80,48,128,40,32,64][i],res:[8,4,12,5,4,6][i],data:used,vols:[['data-'+i,half],['db-'+i,used-half]],event:['Сверка данных завершена','Проверка ёмкости'],disks:[12,10,16,2,6,8][i],locked:i===3}
})});
const poolStatus=p=>p.locked?chip('Чтение','warn','lock'):freeL(p)/p.total<.15?chip('Мало места','warn'):chip('Доступен');
function poolDetail(s){
 const p=s.pools[s.id],free=freeL(p);
 const pages=[
 ()=>`${lineL('<b>Распределение ёмкости</b>',p.total+' ТиБ')}${volumeTape(p.data,p.res,free)}<div class="ruleL"></div>${txt('Тип защиты','RAID '+p.raid)}${txt('Последнее событие',p.event[0])}`,
 ()=>listL(['Том','Размер','Размещение'],p.vols.map(([name,size])=>[esc(name),size+' ТиБ','Thick'])),
 ()=>`<div class="stage bare" data-id="TimeSeries"><div class="scene">${lineWidget('TimeSeries',true)}</div></div>`,
 ()=>drawAll(p.event,(t,k)=>txt('#'+num2(p.event.length-k),esc(t))),
 ()=>txt('ID','P-'+num2(s.id+1))+txt('Владелец',s.id%2?'Узел B':'Узел A')+txt('Защита','RAID '+p.raid)+txt('Всего',p.total+' ТиБ')+txt('Режим',p.locked?'Чтение':'Чтение и запись')
 ];
 return boxL(p.name,statL(cell('Занято',Math.round(100*(p.data+p.res)/p.total)+' %','С резервом'),cell('Свободно',free+' ТиБ','Доступно'),cell('Диски',p.disks,'RAID '+p.raid),cell('Тома',p.vols.length,'Thick'))+lineL(poolStatus(p),act('newvol','Создать том','plus','',p.locked||!free))+tabsL('tab',['Сводка','Тома','IOPS','События','Свойства'],s.tab)+pages[s.tab](),chip('P-'+num2(s.id+1),'neutral','pool'))
}
renderers.ObjectExplorer=s=>{
 const records=s.pools.map((p,i)=>[pressL('mark:'+i,icon(s.checks.includes(i)?'check':'plus'),s.checks.includes(i),'markL','aria-label="Сравнить '+p.name+'"'),pressL('pick:'+i,p.name,s.id===i,'pickL'),poolStatus(p),`<div class="poolFill">${bar(100*freeL(p)/p.total)}${freeL(p)} ТиБ</div>`]);
 let comp=s.checks.map(i=>s.pools[i]);
 const compare=comp.length>1?listL(['Параметр',...comp.map(p=>p.name)],['Объём, ТиБ','Данные, ТиБ','Свободно, ТиБ','Разница с первым, ТиБ','Защита','Диски','Тома'].map((m,i)=>[m,...comp.map(p=>[p.total,p.data,freeL(p),freeL(p)-freeL(comp[0]),'RAID '+p.raid,p.disks,p.vols.length][i])])):'Отметьте минимум два пула кнопками в первом столбце.';
 const list=boxL('Пулы · 6',listL(['<span title="Сравнение">±</span>','Пул','Состояние','Свободно'],records),chip('Выбрано '+s.checks.length,'neutral'));
 return lineL(tabsL('view',['Рядом','В столбец','Сравнение'],s.view),'<small>Ctrl / Shift · множественный выбор</small>')+`<div class="${!s.view?'labSplit':'labStack'}">${list}${s.view===2?boxL('Сравнение пулов',compare):poolDetail(s)}</div>`
};
labActions.ObjectExplorer=(s,a,v,w,e)=>{
 const p=s.pools[s.id],i=+v;
 if(a==='view'||a==='tab')s[a]=i;
 if(a==='pick'&&e.shiftKey)s.checks=range(1+Math.abs(i-s.id)).map(j=>Math.min(i,s.id)+j);
 else if(a==='mark'||(a==='pick'&&(e.ctrlKey||e.metaKey)))s.checks=s.checks.includes(i)?s.checks.filter(k=>k!==i):[...s.checks,i];
 else if(a==='pick'){s.id=i;if(s.view===2)s.view=0}
 if(a==='newvol'){
  openDialog('Новый том · '+p.name,`<div class="labStack"><label>Имя тома<input id="volName" value="vol-${num2(p.vols.length+1)}" maxlength="32"></label><label>Размер, ТиБ<input id="volSize" type="number" min="1" max="${freeL(p)}" value="1"></label>${txt('Свободно',freeL(p)+' ТиБ')}${act('commitvol','Создать в макете','plus','')}</div>`);return false
 }
 if(a==='commitvol'){
  const name=q('#volName').value.trim(),sz=+q('#volSize').value;
  if(!/^[a-zа-яё0-9._-]{1,32}$/i.test(name)||p.vols.some(v=>v[0].toLowerCase()===name.toLowerCase())||!Number.isInteger(sz)||sz<1||sz>freeL(p)||p.locked){q('#popstatus').textContent='Укажите уникальное имя без пробелов и целый размер от 1 до '+freeL(p)+' ТиБ';return false}
  p.vols.push([name,sz]);p.data+=sz;p.event.unshift('Создан том '+name+' · '+sz+' ТиБ');popup.close();s.tab=1;notify('Том создан в макете')
 }
};


const slotColors=['var(--goodP)','var(--warnP)','var(--badP)','var(--muted)','var(--muted)'], slotLabels=['Исправен','Потерян путь','Отказ','Нет данных','Пусто'];
const healthL=(s,i)=>i>=22?4:i===20?3:i===16?2:s.lost.includes(i)?1:0;
const tL=i=>i===16?53:i>=22||i===20?null:27+(i*11)%16;
const slotName=i=>'Слот '+num2(i+1);
const badgeL=h=>chip(slotLabels[h],['good','warn','bad','neutral','neutral'][h],['success','path-off','error','help','minus'][h]);
factories.EquipmentMap=()=>({id:7,view:0,filter:0,lost:[7],led:[]});
function slotL(s,i){
 const h=healthL(s,i),temp=tL(i),led=s.led.includes(i),hot=s.view===2;
 return `<button type="button" class="slotL h${h} ${hot?'thermal':''} ${led?'led':''}" aria-label="${slotName(i)} · ${slotLabels[h]}${led?' · поиск':''}" data-lab="slot:${i}" aria-pressed="${s.id===i}" style="--state:${slotColors[h]};--heat:${temp?temp>46?'var(--badP)':temp>37?'var(--warnP)':'#2099bc':'var(--muted)'}"><span>${num2(i+1)}</span>${hot?'<b>'+(temp?temp+'°':'—')+'</b>':h===4?'—':h===3?'?':`<i></i><em></em><em></em><em></em><small>${h===2?'×':h===1?'!':'••'}</small>`}</button>`
}
renderers.EquipmentMap=s=>{
 const i=s.id,h=healthL(s,i),temp=tL(i),led=s.led.includes(i),matches=k=>!s.filter||s.filter===1&&[1,2,3].includes(healthL(s,k))||s.filter===2&&s.led.includes(k);
 const visible=range(24).filter(matches),none=visible.length===0;
 const physical=`<div class="chassisL ${s.view===2?'tempL':''}">${drawAll(range(24),k=>`<div class="${matches(k)?'':'dimL'}">${slotL(s,k)}</div>`)}</div>`;
 const view=[0,2].includes(s.view)?physical:listL(s.view===1?['Отсек','Состояние','Тип','Нагрев','Поиск']:['Отсек','Узел A','Узел B','Итог'],visible.map(k=>{
  const st=healthL(s,k),label=pressL('slot:'+k,slotName(k),s.id===k,'pickL'),empty=st===3?'?':'—';
  return s.view===1?[label,badgeL(st),st<3?'SAS SSD':'—',tL(k)?tL(k)+' °C':'—',s.led.includes(k)?'Вкл.':'—']:[label,st>2?empty:st<2?chip('Активен'):chip('Отказ','bad'),st>2?empty:st===0?chip('Активен'):chip('Нет пути','bad'),badgeL(st)]
 }));
 const side=boxL(slotName(i),lineL(badgeL(h),led?chip('Поиск','neutral','crosshair'):'')+(h<3?txt('Носитель','SAS SSD · 3,84 ТБ')+txt('Серийный №','S24-D'+num2(i+1))+txt('Температура',temp+' °C')+'<div class="ruleL"></div>'+pathSet(h<2,h===0):h===3?'Опрос не завершён. Наличие диска неизвестно.':'В отсеке нет носителя.')+rowL(act('led',led?'Убрать подсветку':'Подсветить','crosshair','',h>2),act('path',h===1?'Вернуть путь B':'Отключить путь B','multipath','plain',h>1)),icon('ssd'));
 return lineL(tabsL('view',['Панель','Таблица','Температура','Пути'],s.view),tabsL('filter',['Все','Проблемы','Поиск'],s.filter))+`<div class="labSplit wideL">${boxL('Полка S-24',view+(none?'По этому фильтру нет отсеков.':!matches(i)?'Выбранный слот вне фильтра. Выбор сохранён.':'')+rowL(...slotLabels.map((a,i)=>badgeL(i)))+sensorsL(),'<small>2U · 24 отсека · SAS 12G</small>')}${side}</div>`
};
labActions.EquipmentMap=(s,a,v)=>{
 if(a==='view'||a==='filter')s[a]=+v;
 if(a==='slot')s.id=+v;
 if(a==='led'||a==='path'){const list=s[a==='led'?'led':'lost'];list.includes(s.id)?list.splice(list.indexOf(s.id),1):list.push(s.id)}
};
factories.WarehouseMap=()=>({id:4,view:0,qty:range(24).map(i=>(7*i+4)%13),picked:0});
const addr=i=>'A'+(1+Math.floor(i/6))+'-'+num2(1+i%6);
renderers.WarehouseMap=s=>{
 const qty=s.qty[s.id],total=s.qty.reduce((a,b)=>a+b),blocked=s.id===9;
 const map=`<div class="stockL">${drawAll(s.qty,(q,i)=>pressL('select:'+i,`<span>${addr(i)}</span><strong>${i===9?icon('lock'):s.view?Math.round(q/12*100)+' %':q+' шт.'}</strong>${bar(q/12*100,i===9?'var(--warnP)':'var(--hi)')}`,i===s.id,q?'':'vacant'))}</div>`;
 return statL(cell('Остаток',total+' шт.','24 ячейки','warehouse'),cell('Свободно',288-total+' мест','Включая блокировки'),cell('В подборе',s.picked+' шт.','Волна 08','parcel'))+`<div class="labSplit wideL">${boxL('Сектор A',map,tabsL('view',['Остаток','Загрузка'],s.view))}${boxL('Ячейка '+addr(s.id),statL(cell('Остаток',qty+' / 12','шт.'))+bar(qty/12*100)+txt('Статус',blocked?chip('Блокировка','warn'):qty?chip('Доступна'):chip('Пусто','neutral'))+act('take','В подбор · 1 шт.','plus','',!qty||blocked))}</div>`
};
labActions.WarehouseMap=(s,a,v)=>{if(a==='take'&&s.qty[s.id]&&s.id!==9){s.qty[s.id]--;s.picked++}else if(a==='view')s.view=+v;else s.id=+v};
const boardTasks=['Проверить накладную','Согласовать поставку','Подключить филиал','Проверить задержку','Подготовить отчёт','Заказать расходники'];
const historyL=()=>({past:[],future:[]}), snapL=v=>JSON.parse(JSON.stringify(v));
function mutateL(s,change){s.past.push(snapL(s.values));if(s.past.length>80)s.past.shift();s.future=[];change(s.values)}
function travelL(s,a){
 const from=a==='undo'?s.past:s.future,other=a==='undo'?s.future:s.past;
 if(from.length){other.push(snapL(s.values));s.values=from.pop()}
}
const controlsL=s=>rowL(act('undo','Отменить','undo','plain',!s.past.length),act('redo','Повторить','redo','plain',!s.future.length));
factories.ServiceBoard=()=>({...historyL(),values:[0,0,1,1,2,2]});
const taskState=['Очередь','В работе','Решено'];
renderers.ServiceBoard=s=>lineL(controlsL(s),'<small>Перетащите карточку или нажмите стрелку</small>')+`<div class="lanesL">${drawAll(taskState,(title,i)=>{
 const ids=range(6).filter(k=>s.values[k]===i);
 return `<section class="queueL" data-dest="${i}">${lineL('<h3>'+title+'</h3>',chip(ids.length+(i===1?' из 3':''),i===1&&ids.length===3?'warn':'neutral'))}${drawAll(ids,k=>`<article draggable="true" data-move="${k}">${ticketL(182+k,boardTasks[k],['Анна','Игорь','Ольга'][k%3],i===2?'Готово':k+1+' ч',!k&&i!==2)}${lineL(act('move:'+k+':'+(i-1),'','left','plain tiny',!i,'aria-label="Вернуть T-'+(182+k)+'"'),icon('grip'),act('move:'+k+':'+(i+1),'','right','plain tiny',i===2,'aria-label="Далее T-'+(182+k)+'"'))}</article>`)}${!ids.length?'<small>Перенесите сюда заявку</small>':''}</section>`
})}</div>`+txt('Последнее изменение',s.past.length?boardTasks[s.past.at(-1).findIndex((v,i)=>v!==s.values[i])]:'Исходная очередь');
labActions.ServiceBoard=(s,a,v,w)=>{
 if(a==='move'){
  if(+w<0||+w>2||s.values[+v]===+w)return false;
  if(+w===1&&s.values.filter(x=>x===1).length>=3){notify('Лимит достигнут. Завершите одно из активных обращений.',false);return false}
  mutateL(s,values=>values[+v]=+w)
 }else travelL(s,a)
};
const roomsL=['Орион','Сфера','Атлас','Маяк'];
factories.ResourcePlanner=()=>({room:0,time:3,len:2,booked:[],busy:[[0,1,2,6],[1,4,5,8],[0,2,5,7],[2,3,6,7]]});
const occupiedL=(s,r,h)=>s.busy[r].includes(h)||s.booked.some(([k,a,len])=>k===r&&h>=a&&h<a+len);
const clashL=s=>s.time+s.len>9||range(s.len).some(i=>occupiedL(s,s.room,s.time+i));
renderers.ResourcePlanner=s=>boxL('Рабочий день · 09:00 – 18:00',listL(['Зал',...range(9).map(i=>num2(i+9)+':00')],roomsL.map((r,j)=>[r,...range(9).map(h=>pressL('start:'+j+':'+h,occupiedL(s,j,h)?'Занято':'Своб.',s.room===j&&h>=s.time&&h<s.time+s.len,'bookingL '+(occupiedL(s,j,h)?'busy':''),'aria-label="'+r+' · '+num2(h+9)+':00 · '+(occupiedL(s,j,h)?'Занято':'Свободно')+'"'))])),tabsL('len',['1 ч','2 ч','3 ч'],s.len-1))+boxL(roomsL[s.room],lineL(rowL(num2(s.time+9)+':00 — '+num2(s.time+9+s.len)+':00',clashL(s)?chip(s.time+s.len>9?'После 18:00':'Пересечение','bad'):chip('Свободно')),act('book','Забронировать','event','',clashL(s))))+boxL('Мои бронирования',s.booked.length?drawAll(s.booked,([k,h,l])=>txt(roomsL[k],num2(h+9)+':00 — '+num2(h+9+l)+':00')):'Пока нет бронирований',act('release','Снять последнюю','undo','plain',!s.booked.length));
labActions.ResourcePlanner=(s,a,v,w)=>{
 if(a==='start'){s.room=+v;s.time=+w}
 if(a==='len')s.len=1+(+v);
 if(a==='book'&&!clashL(s))s.booked.push([s.room,s.time,s.len]);
 if(a==='release')s.booked.pop()
};
const rolesL=['Гость','Аналитик','Оператор','Владелец'],rightsL=['Просмотр','Отчёты','Выгрузка','Изменение','Удаление'],decisionL=['По роли','Разрешить','Запретить'];
factories.AccessMatrix=()=>({base:Array(20).fill(0),settled:Array(20).fill(0),version:1});
renderers.AccessMatrix=s=>{
 const changes=s.base.map((v,i)=>v!==s.settled[i]?i:-1).filter(i=>i>=0);
 return boxL('Политика доступа · v'+s.version,listL(['Действие',...rolesL],rightsL.map((a,j)=>[a,...rolesL.map((n,k)=>{
  const i=j*4+k,v=s.base[i],allowed=v===1||!v&&j<=[0,1,3,4][k];
  return act('right:'+i,decisionL[v],k===3?'lock':allowed?'check':'ban','grantL '+(allowed?'yes':'no')+(changes.includes(i)?' dirty':''),k===3,`aria-label="${n}, ${a}, ${decisionL[v]}, ${allowed?'да':'нет'}"`)
 })]))+rowL(chip('Доступ есть','good','check'),chip('Доступа нет','bad','ban'),chip('Владелец защищён','neutral','lock')))+boxL('Изменения · '+changes.length,drawAll(changes,i=>txt(rolesL[i%4]+' · '+rightsL[Math.floor(i/4)],decisionL[s.settled[i]]+' → '+decisionL[s.base[i]]))||'Черновик совпадает с текущей версией',rowL(act('cancel','Отменить','','plain',!changes.length),act('apply','Применить в макете','check','',!changes.length)))
};
labActions.AccessMatrix=(s,a,v)=>{if(a==='right'&&v%4!==3)s.base[v]=(s.base[v]+1)%3;if(a==='cancel')s.base=s.settled.slice();if(a==='apply'){s.settled=s.base.slice();s.version++;notify('Матрица обновлена в макете')}};


const stagesL=['Сборка','Тесты','Анализ','Упаковка','Выпуск'],depL=[[],[0],[0],[1,2],[3]];
factories.PipelineMonitor=()=>({id:1,done:[true,false,true,false,false],attempts:[1,1,1,0,0]});
renderers.PipelineMonitor=s=>{
 const i=s.id,ready=k=>depL[k].every(p=>s.done[p]),status=k=>s.done[k]?chip('Готово'):k===1?chip('Ошибка','bad'):ready(k)?chip('К запуску','neutral'):chip('Ожидание','warn');
 const node=k=>pressL('select:'+k,`<b>${stagesL[k]}</b>${status(k)}`,i===k,'jobL');
 return boxL('Сборка №184',`<div class="labScroll"><div class="jobsL">${node(0)}${icon('right')}<div>${node(1)}${node(2)}</div>${icon('right')}${node(3)}${icon('right')}${node(4)}</div></div>`+bar(s.done.filter(Boolean).length*20),chip(s.done.filter(Boolean).length+' / 5','neutral'))+boxL(stagesL[i],txt('Зависит от',depL[i].map(k=>stagesL[k]).join(', ')||'—')+txt('Попыток',s.attempts[i])+`<pre class="logL">${['Компиляция завершена · 41 с',s.done[i]?'Повторная проверка · 64 из 64 успешно':'63 из 64 · время ожидания стенда истекло','Ошибок нет · 11 с',s.done[i]?'Архив собран · 28 МБ':ready(i)?'Проверки пройдены':'Не все проверки пройдены',s.done[i]?'Макет релиза готов':ready(i)?'Архив готов к выпуску':'Ожидание упаковки'][i]}</pre>`,act('run',i===1?'Повторить':'Выполнить','play','',!ready(i)||s.done[i]))
};
labActions.PipelineMonitor=(s,a,v)=>{if(a==='select')s.id=+v;else if(!s.done[s.id]&&depL[s.id].every(i=>s.done[i])){s.done[s.id]=true;s.attempts[s.id]++;if(s.id<4)s.id=Math.max(s.id+1,3)}};
const paperL=['Заказы до 15:00 передаются в службу доставки в тот же рабочий день.','Доставка по городу занимает два дня. Уведомление придёт на указанный номер.','Если адрес изменился, свяжитесь с диспетчером до передачи груза курьеру.'];
factories.DocumentReview=()=>({id:1,done:[true,false,false],notes:[['Время согласовано.'],['Уточните, считаются ли выходные.'],['Добавьте контакт диспетчера.']],approved:false,drafts:['','','']});
renderers.DocumentReview=s=>{
 const i=s.id,count=s.done.filter(v=>!v).length;
 return lineL(rowL(chip('Редакция 3','neutral','article'),s.approved?chip('Согласовано'):chip('Открыто · '+count,'warn')),act('approveL','Согласовать','approval','',!!count||s.approved))+`<div class="labSplit">${boxL('Условия доставки',drawAll(paperL,(p,k)=>pressL('section:'+k,lineL('<b>'+['01. Сборка','02. Сроки','03. Адрес'][k]+'</b>',icon(s.done[k]?'check':'comment'))+p,s.id===k,'docL')))}${boxL('Обсуждение · '+(i+1),drawAll(s.notes[i],(t,j)=>`<div class="labQuote"><small>${j?'Вы':'Анна'}</small><div>${esc(t)}</div></div>`)+`<textarea id="noteL" rows="3" maxlength="400" placeholder="Ответить на замечание" aria-label="Комментарий" ${s.approved?'disabled':''}>${esc(s.drafts[i])}</textarea>`+rowL(act('resolve',s.done[i]?'Переоткрыть':'Решено','check','plain',s.approved),act('post','Ответить','comment','',s.approved)),s.done[i]?chip('Решено'):chip('Открыто','warn'))}</div>`
};
labActions.DocumentReview=(s,a,v)=>{
 if(a==='section')s.id=+v;
 if(s.approved)return;
 if(a==='post'){const str=q('#noteL').value.trim();if(!str){notify('Введите комментарий',false);return false}s.notes[s.id].push(str);s.drafts[s.id]='';s.done[s.id]=false}
 if(a==='resolve')s.done[s.id]=!s.done[s.id];
 if(a==='approveL'&&s.done.every(Boolean))s.approved=true
};
const goodsL=[['Кабель DAC','cable',2400,12,1],['Модуль SFP','fibre',4200,3,1],['Накопитель','ssd',7650,2,2],['Кассета 2U','drive',1800,0,2],['Патч-корд','port',480,25,1],['Шасси','rack',15600,1,2]];
const cashL=v=>v.toLocaleString('ru-RU')+' ₽';
factories.Storefront=()=>({type:0,cart:[1,0,0,0,0,0]});
renderers.Storefront=s=>{
 const total=s.cart.reduce((a,b,i)=>a+b*goodsL[i][2],0);
 const goods=drawAll(goodsL,([name,ic,price,count,k],i)=>s.type&&k!==s.type?'':`<article class="goodsL"><div>${icon(ic)}</div>${lineL('<b>'+name+'</b>','<small>'+count+' шт.</small>')}${lineL(cashL(price),act('add:'+i,'','plus','tiny',count<=s.cart[i],`aria-label="Добавить ${name}"`))}</article>`);
 const cart=drawAll(s.cart,(q,i)=>!q?'':`<div class="labStack">${txt(goodsL[i][0],cashL(q*goodsL[i][2]))}${rowL(act('subtract:'+i,'','minus','plain tiny',false,`aria-label="Убрать ${goodsL[i][0]}"`),q+' шт.',act('add:'+i,'','plus','plain tiny',q>=goodsL[i][3],`aria-label="Ещё ${goodsL[i][0]}"`))}</div>`);
 return tabsL('type',['Всё · 6','Сеть · 3','Хранение · 3'],s.type)+`<div class="labSplit wideL"><div class="goodsGrid">${goods}</div>${boxL('Мой комплект',(cart||'Выберите товары')+'<div class="ruleL"></div>'+txt('Итого',cashL(total))+act('download','Скачать состав','download','',!total),icon('cart'))}</div>`
};
labActions.Storefront=(s,a,v)=>{
 if(a==='type')s.type=+v;
 if(a==='add'&&s.cart[v]<goodsL[v][3])s.cart[v]++;
 if(a==='subtract'&&s.cart[v])s.cart[v]--;
 if(a==='download'){saveAs(asJSON({currency:'RUB',items:goodsL.map(([name,_,price],i)=>({name,price,qty:s.cart[i]})).filter(g=>g.qty)}),'kit.json');return false}
};
const incidentL=[[0,'Штатная работа','Очередь в пределах базовой нагрузки.'],[6,'Рост задержки','Началась фоновая синхронизация.'],[11,'Превышен порог','Задержка выше 80 мс, отмечен пик.'],[18,'Нагрузка снижена','Очередь убывает после переноса задачи.'],[26,'Восстановление','Значения вернулись в обычный диапазон.']];
const seriesL=[12,13,16,14,13,14,33,45,46,61,73,91,103,95,98,91,93,89,72,65,58,50,45,38,33,30,17,14,12,16,13];
const momentL=m=>'12:'+num2(m);
factories.IncidentReview=()=>({point:11,ack:false,closed:false});
renderers.IncidentReview=s=>{
 const k=incidentL.filter(x=>x[0]<=s.point).length-1,active=incidentL[k],x=10+s.point*10;
 const graph=svgGraph(baseGrid()+pathD('M10 28H310','var(--warnP)',1,'none','stroke-dasharray="4 4"')+pathD(seriesL.map((v,i)=>(i?'L':'M')+(10+i*10)+' '+(108-v)).join(' '),'var(--hi)',2)+pathD('M'+x+' 4V108','var(--muted)',1)+cir(x,108-seriesL[s.point],4,'var(--hi)')+words('12:00',6,124,'start')+words('12:15',160,124)+words('12:30',314,124,'end'),'Задержка за 30 минут');
 return lineL(rowL('<b>INC-142</b>',s.closed?chip('Закрыт'):s.ack?chip('Принят','neutral'):chip('Открыт','warn')),rowL(act('ack','Принять','check','plain',s.ack),act('close','Закрыть инцидент','approval','',!s.ack||s.closed||k!==4)))+`<div class="labSplit wideL">${boxL('Задержка p99',statL(cell('Курсор',momentL(s.point)),cell('Отклик',seriesL[s.point]+' мс'),cell('Порог','80 мс'))+graph+`<input type="range" min="0" max="30" value="${s.point}" data-lab-range aria-label="Минута инцидента">`+tape([['Норма',6,colors[1]],['Рост',5,colors[2]],['Пик',7,'var(--badP)'],['Спад',8,colors[0]],['Норма',4,colors[1]]]))}${boxL('Ход событий',drawAll(incidentL,([m,label],j)=>pressL('point:'+m,rowL(momentL(m),label),j===k,'docL'))+`<div class="labQuote">${active[2]}</div><small>Для закрытия примите сигнал и проверьте восстановление.</small>`)}</div>`
};
labActions.IncidentReview=(s,a,v)=>{if(a==='point')s.point=+v;if(a==='ack')s.ack=true;if(a==='close'&&s.ack&&s.point>=26)s.closed=true};
const panelNamesL=['Чтение','Запись','Ёмкость','Состояние узлов'];
const panelIconsL=['line-chart','wave','donut','server'];
factories.DashboardStudio=()=>({...historyL(),values:panelNamesL.map((title,k)=>({k,title,wide:false,tall:false,hidden:false,color:['#3975f6','#15ad97','#845adb','#ca843c'][k],mode:0})),period:1});
function viewDashL(s,p){
 const {k,color,mode}=p,opt={...trendOpts('SharedCursor',k?'b':'a',!p.tall),minutes:[15,60,360][s.period],accent:color};
 if(k<2)return mode?svgGraph(drawAll((k?fixedWrite:fixedRead).slice(0,32),(v,i)=>rect(2+i*10,74-v*.7,7,v*.7,color)),k?'Запись':'Чтение',76):plot('SharedCursor',opt);
 if(k===2)return mode?statL(cell('Данные','66 ТБ'),cell('Резерв','18 ТБ'),cell('Доступно','12 ТБ')):ring(true);
 return mode?statL(cell('Доступно','2 / 2','узла')):['A','B'].map((l,i)=>txt('Узел '+l,chip('Доступен'))+bar(i?53:74,color)).join('')
}
function exportLayoutL(s){return {periodMinutes:[15,60,360][s.period],panels:s.values,version:1}}
renderers.DashboardStudio=s=>{
 const hidden=s.values.filter(v=>v.hidden);
 return lineL(rowL(tabsL('period',['15 мин','1 ч','6 ч'],s.period),act('zoomreset','Сброс масштаба','zoom-out','plain')),rowL(controlsL(s),act('json','JSON','download','')))+`<div class="dashL">${drawAll(s.values,(p,i)=>p.hidden?'':`<section class="labBox ${p.wide?'wide':''} ${p.tall?'tall':''}" data-dest="${i}"><div class="dashHead" draggable="true" data-move="${i}">${rowL(icon('grip'),'<b>'+esc(p.title)+'</b>')}${rowL(...[['swap','Выше'],['expand','Ширина'],['maximize','Высота'],['sliders','Настроить'],['eye-off','Скрыть']].map(([ic,t],j)=>act(['up','wide','tall','edit','hide'][j]+':'+i,'',ic,'tiny ghost',false,`title="${t}" aria-label="${t} · ${esc(p.title)}"`)))}</div><div class="dashBody">${viewDashL(s,p)}</div>${lineL('<small>'+['тыс. IOPS','тыс. IOPS','Вместимость','Загрузка CPU'][p.k]+'</small>','<small>'+['15 мин','1 ч','6 ч'][s.period]+'</small>')}</section>`)}</div>`+(hidden.length?rowL('Вернуть',...hidden.map(p=>act('show:'+s.values.indexOf(p),esc(p.title),'plus'))):'')+'<small>Выделите интервал на линии. Двойной щелчок вернёт исходный масштаб. Переносите панели за заголовки.</small>'
};
labActions.DashboardStudio=(s,a,v,w)=>{
 const i=+v,p=s.values[i];
 if(a==='period')s.period=i;
 else if(a==='undo'||a==='redo')travelL(s,a);
 else if(a==='json'){saveAs(asJSON(exportLayoutL(s)),'dashboard.json');return false}
 else if(a==='zoomreset'){const plot=q('#labRoot .plot');if(plot)zoomStage(plot);return false}
 else if(a==='edit'){
  openDialog('Параметры панели',`<div class="labStack"><label>Заголовок<input id="pTitle" value="${esc(p.title)}" maxlength="36"></label><label>Вид<select id="pType">${drawAll(p.k<2?['Линия','Столбцы']:p.k===2?['Кольцо','Числа']:['Список','Сводка'],(x,j)=>`<option ${p.mode===j?'selected':''}>${x}</option>`)}</select></label>${p.k===2?'':`<label>Акцент<input type="color" value="${p.color}" id="pAccent"></label>`}${act('panel:'+i,'Применить','check','')}</div>`);return false
 }else if(a==='panel'){
  mutateL(s,arr=>Object.assign(arr[i],{title:q('#pTitle').value.trim()||panelNamesL[p.k],mode:q('#pType').selectedIndex,color:q('#pAccent')?.value||p.color}));popup.close()
 }else if(a==='move'||a==='up'){
  if(a==='move'&&i===+w)return false;
  mutateL(s,arr=>{let j=a==='move'?+w:i-1;while(a==='up'&&j>=0&&arr[j].hidden)j--;if(j<0)j=arr.length-1;[arr[i],arr[j]]=[arr[j],arr[i]]})
 }else mutateL(s,arr=>{if(a==='hide'||a==='show')arr[i].hidden=a==='hide';else if(a==='wide'||a==='tall')arr[i][a]=!arr[i][a]})
};


const profileDefault=()=>({id:0,items:[{style:'enterprise',theme:'graphite',accent:'#3975fc',size:14,radius:4,height:32,locked:false,keys:'Ctrl + K',detail:true},{style:'material',theme:'light',accent:'#7e48c8',size:16,radius:18,height:48,locked:false,keys:'Ctrl + J',detail:false}]});
const okProfile=p=>p&&[0,1].includes(p.id)&&Array.isArray(p.items)&&p.items.length===2&&p.items.every(v=>v&&Object.hasOwn(styles,v.style)&&Object.hasOwn(themes,v.theme)&&typeof v.accent==='string'&&/^#[a-f0-9]{6}$/i.test(v.accent)&&[12,14,16,18,20].includes(v.size)&&[0,4,8,12,18,24].includes(v.radius)&&[20,24,32,40,48,56,64].includes(v.height)&&typeof v.locked==='boolean'&&typeof v.detail==='boolean'&&typeof v.keys==='string'&&v.keys.length<64);
const profileKey='ui-kit.preview.02.profiles';
factories.WorkspaceStudio=()=>{try{let p=JSON.parse(localStorage.getItem(profileKey));if(okProfile(p))return p}catch{}return profileDefault()};
const selectL=(label,key,opts,selected)=>`<label>${label}<select data-prof="${key}">${Object.entries(opts).map(([v,n])=>`<option value="${v}" ${String(selected)===v?'selected':''}>${n}</option>`).join('')}</select></label>`;
const pxL=arr=>Object.fromEntries(arr.map(v=>[v,v+' px']));
renderers.WorkspaceStudio=s=>{
 const p=s.items[s.id],t=pick(p.style,p.theme).tokens.color,col=p.locked?t.accent:p.accent;
 return lineL(tabsL('id',['Оператор','Редактор'],s.id),rowL(act('exportp','JSON','download'),`<label class="uBtn plain inputFile">${icon('upload')}Импорт<input type="file" id="profFile" accept=".json"></label>`,act('savep','Сохранить','save','')))+`<div class="labSplit">${boxL('Настройки',`<div class="profL">${selectL('Стиль','style',Object.fromEntries(Object.entries(styles).map(([k,v])=>[k,v.name])),p.style)}${selectL('Тема','theme',themes,p.theme)}${selectL('Текст','size',pxL([12,14,16,18,20]),p.size)}${selectL('Радиус','radius',pxL([0,4,8,12,18,24]),p.radius)}${selectL('Высота','height',pxL([20,24,32,40,48,56,64]),p.height)}<label>Акцент<input type="color" value="${col}" data-prof="accent" ${p.locked?'disabled':''}></label><label>HEX<input data-prof="accent" value="${col}" maxlength="7" ${p.locked?'disabled':''}></label><label>Поиск<input value="${esc(p.keys)}" data-shortcut id="profKeys" readonly></label></div>`+toggle('Запретить свой акцент',p.locked,'switch','data-prof="locked"')+toggle('Показать метрики',p.detail,'switch','data-prof="detail"'))}
 <div class="previewL" style="background:${t.canvas};color:${t.text};font-size:${p.size}px;font-family:${p.style==='material'||p.style==='premium'?'var(--mont)':'var(--plex)'}"><div style="background:${t.surface};border-radius:${p.radius}px">${lineL('<b>Мои проекты</b>',icon('folder'))}${txt('Быстрый поиск',esc(p.keys))}${p.detail?txt('Память','42 %')+bar(42,col):''}<div style="border-radius:${p.radius}px;background:${col};color:${ink(col)};height:${p.height}px;line-height:${p.height}px;text-align:center;font-size:${Math.min(p.size,p.height*.62)}px">Создать проект</div></div></div></div>`
};
labActions.WorkspaceStudio=(s,a,v)=>{
 if(a==='id')s.id=+v;
 if(a==='savep'){try{localStorage.setItem(profileKey,asJSON(s));notify('Сохранено в этом браузере')}catch{notify('Локальное хранилище недоступно. Скачайте JSON.',false)}}
 if(a==='exportp')saveAs(asJSON(s),'workspaces.json')
};
document.addEventListener('change',async e=>{
 const el=e.target,s=labs.WorkspaceStudio;
 if(el.dataset.prof){
  const k=el.dataset.prof,p=snapL(s);
  p.items[p.id][k]=el.type==='checkbox'?el.checked:['height','size','radius'].includes(k)?+el.value:el.value;
  if(okProfile(p))labs.WorkspaceStudio=p;else notify('Некорректное значение',false);refreshLab()
 }
 if(el.id==='profFile'&&el.files[0]){try{
  if(el.files[0].size>16000)throw Error();
  const v=JSON.parse(await el.files[0].text());if(!okProfile(v))throw Error();
  labs.WorkspaceStudio={id:v.id,items:v.items.map(p=>Object.fromEntries(Object.keys(profileDefault().items[0]).map(k=>[k,p[k]])))};
  refreshLab();notify('Профили загружены')
 }catch{notify('Некорректный файл профилей',false);el.value=''}}
});
document.addEventListener('input',e=>{
 if(e.target.id==='noteL'){const s=labs.DocumentReview;s.drafts[s.id]=e.target.value}
 if(e.target.hasAttribute('data-lab-range')){
 const s=labs.IncidentReview;s.point=+e.target.value;const outer=q('#labRoot'),fragment=document.createElement('div');fragment.innerHTML=renderers.IncidentReview(s);
 const newer=fragment.querySelectorAll('.labBox'),old=outer.querySelectorAll('.labBox');
 old[0].querySelector('.statList').replaceWith(newer[0].querySelector('.statList'));old[0].querySelector('.uGraph').replaceWith(newer[0].querySelector('.uGraph'));old[1].replaceWith(newer[1]);outer.firstElementChild.replaceWith(fragment.firstElementChild)
 }
});
let grabL=null,swipeL;
document.addEventListener('dragstart',e=>{const el=e.target.closest('[data-move]');if(el){grabL=el.dataset.move;e.dataTransfer.setData('text/plain',grabL);el.classList.add('movingL')}});
document.addEventListener('dragover',e=>{const el=e.target.closest('[data-dest]');if(el&&grabL!=null){e.preventDefault();document.querySelectorAll('.dropL').forEach(n=>n.classList.remove('dropL'));el.classList.add('dropL')}});
function endL(){grabL=null;document.querySelectorAll('.dropL,.movingL').forEach(n=>n.classList.remove('dropL','movingL'))}
document.addEventListener('drop',e=>{const el=e.target.closest('[data-dest]');if(el&&grabL!=null){e.preventDefault();doLab('move:'+grabL+':'+el.dataset.dest);endL()}});
document.addEventListener('dragend',endL);
document.addEventListener('touchstart',e=>{let el=e.target.closest('.queueL [data-move]');swipeL=el?[e.touches[0].clientX,e.touches[0].clientY,el.dataset.move,+el.parentNode.dataset.dest]:null},{passive:true});
document.addEventListener('touchend',e=>{if(!swipeL)return;let [x,y,v,w]=swipeL,dx=e.changedTouches[0].clientX-x;swipeL=null;if(Math.abs(dx)>60&&Math.abs(e.changedTouches[0].clientY-y)<36)doLab('move:'+v+':'+(w+Math.sign(dx)))},{passive:true});
document.addEventListener('keydown',e=>{
 if(e.target.id==='profKeys'){const s=labs.WorkspaceStudio;s.items[s.id].keys=e.target.value;return}
 if(!q('#labRoot')||popup.open||drawer.open||e.target.matches('input,textarea,select'))return;
 const n=specName();
 if(['DashboardStudio','ServiceBoard'].includes(n)&&(e.ctrlKey||e.metaKey)&&e.code==='KeyZ'){e.preventDefault();doLab(e.shiftKey?'redo':'undo')}
 if(n==='EquipmentMap'&&e.target.closest('.chassisL')&&e.key.startsWith('Arrow')){
  e.preventDefault();let col=getComputedStyle(q('.chassisL')).gridTemplateColumns.split(' ').length;
  const j=+e.target.dataset.lab.split(':')[1]+({ArrowLeft:-1,ArrowRight:1,ArrowUp:-col,ArrowDown:col}[e.key]||0);
  if(j>=0&&j<24)doLab('slot:'+j)
 }
});
