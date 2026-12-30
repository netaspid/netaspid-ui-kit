
// Составные поля, меню и реестр. Вся модель хранится в текущей вкладке.
const ring3=(v,tone='var(--hi)',w=50)=>`<svg role="img" aria-label="${v} %" width="${w}" height="${w}" viewBox="0 0 52 52"><circle cx="26" cy="26" r="21" fill="none" stroke="var(--line)" stroke-width="4"/><circle cx="26" cy="26" r="21" fill="none" stroke="${tone}" stroke-linecap="round" stroke-width="4" pathLength="100" stroke-dasharray="${Math.min(100,v)} 100" transform="rotate(-90 26 26)"/><text x="26" y="30" text-anchor="middle" fill="var(--fg)" font-size="12" font-weight="700">${v}</text></svg>`;
const tone3=i=>['#5784ed','#0da78b','#9871e8','#e09639','#d85f83','#439bb9'][i%6];
const sig3=(str,i,ic='')=>`<span class="sig3" style="--sig:${tone3(i)}">${ic?icon(ic):esc(str.split(' ').map(m=>m[0]).join('').slice(0,2))}</span>`;
const meter3=(a,b=100,h=0)=>`<span class="meter3" style="--m:${Math.max(0,Math.min(100,100*a/Math.max(1,b)))}%;--sig:${tone3(h)}"></span>`;
const mini3=(vs,h=0,mode='line')=>{
 const max=Math.max(...vs,1),p=vs.map((v,i)=>[3+i*114/(vs.length-1),38-34*v/max]),l=p.map(a=>a.join(',')).join(' ');
 return `<svg class="mini3" viewBox="0 0 120 42" role="img" aria-label="${vs.join(' · ')}" style="color:${tone3(h)}">${mode==='line'?`<polygon points="3,41 ${l} 117,41" fill="currentColor" opacity=".1"/><polyline points="${l}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="117" cy="${p.at(-1)[1]}" r="2.7" fill="currentColor"/>`:drawAll(p,([x,y],i)=>rect(i*120/p.length,y,100/p.length,40-y,i===p.length-1?'currentColor':'color-mix(in srgb,currentColor 60%,transparent)',2))}</svg>`
};
const small3=(str)=>'<span class="mut3">'+str+'</span>';
const pill3=(label,i=0)=>`<span class="pill3" style="--sig:${tone3(i)}"><i></i>${label}</span>`;
const db3=(cmd,label,ic='',kind='',extra='')=>`<button type="button" class="bt3 ${kind}" data-ra="${cmd}" ${extra}>${ic?icon(ic):''}${label}</button>`;
const ico3=(cmd,ic,title,off=false)=>db3(cmd,'',ic,'sq3',`aria-label="${esc(title)}" title="${esc(title)}" ${off?'disabled':''}`);
const ck3=(cmd,on,label)=>db3(cmd,on?icon('check'):'','','ck3',`role="checkbox" aria-label="${esc(label)}" aria-checked="${!!on}"`);
const tag3=(text,side)=>`<div class="both3"><b>${text}</b>${side}</div>`;
const lane3=(...nodes)=>`<div class="lane3">${nodes.join('')}</div>`;
const vgroup3=(...nodes)=>`<div class="vgroup3">${nodes.join('')}</div>`;
const symbols3={'Не меньше':'≥','Не больше':'≤','Равно':'=','Больше':'>','Меньше':'<'};
const cues3={'Команда':'users','Партнёры':'handshake','Личное':'lock','Проекты':'layers','Поставки':'truck','Курсы':'book','Договоры':'article','Бюджет':'wallet','Готовность':'gauge','Срок':'calendar','Компактная':'list','Обычная':'table','Свободная':'panels','Да':'check','Нет':'close','Начало':'clock','Страна':'globe','Город':'pin-map','Часовой пояс':'clock'};
const markChoice3=(text,i,ic='')=>{
 let sign=symbols3[text],id=cues3[text]||ic;
 if(sign)return `<span class="operator3" aria-hidden="true">${sign}</span>`;
 return `<span class="leadmark3" aria-hidden="true">${sig3(text,i,id)}</span>`
};
const field3=(key,list,idx=0,ic='',lbl='Выбрать',help=[])=>{
 let rich=help.length>0&&key!=='source'&&key!=='multiple',v=String(list[idx]);
 return `<button type="button" class="field3 ${rich?'rich3':''}" data-field3="${key}" data-opts3="${esc(JSON.stringify(list))}" data-notes3="${esc(JSON.stringify(help))}" data-sel3="${idx}" aria-label="${esc(lbl+' · '+v)}" aria-haspopup="listbox" aria-expanded="false">${rich?markChoice3(v,idx,ic==='user'?'':ic):symbols3[v]?markChoice3(v,idx):ic?icon(cues3[v]||ic):''}<span class="label3">${esc(v)}${rich&&help[idx]?'<small>'+esc(help[idx])+'</small>':''}</span>${icon('chevron-down')}</button>`
};
const ops3=['Не меньше','Не больше','Равно'];
function condition3(cols,field,op,scalar,i=0,custom=false){
 const key=custom?'i':'key:'+i,operator=custom?'k':'op:'+i;
 const inp=`<label class="amt3"><input type="text" inputmode="numeric" pattern="[0-9]*" maxlength="9" aria-label="Значение условия ${i+1}" ${custom?'data-val3="amount"':'data-rule3="'+i+'"'} value="${esc(String(scalar))}"><span>${unit3[field]}</span></label>`;
 return `<div class="clause3 ${custom?'solo3':''}">${field3(key,cols,field,'layers','Поле')}${field3(operator,ops3,op,'','Условие')}${inp}${custom?'':ico3('del:'+i,'close','Убрать условие')}</div>`
}
let pop3=null,trigger3=null,focus3=0;
function close3(restore=false){if(!pop3)return;pop3.remove();pop3=null;trigger3?.setAttribute('aria-expanded','false');if(restore)trigger3?.focus({preventScroll:true});trigger3=null}
function choose3(k){
 const source=trigger3,key=source.dataset.field3;close3(true);source.dispatchEvent(new CustomEvent('fieldpick',{bubbles:true,detail:{key,index:k}}))
}
function open3(el){
 if(el===trigger3){close3();return}close3();
 trigger3=el;const opts=JSON.parse(el.dataset.opts3),notes=JSON.parse(el.dataset.notes3),sel=+el.dataset.sel3;
 const menu=pop3=document.createElement('div');menu.className='popover3';el.setAttribute('aria-expanded','true');
 menu.innerHTML=`<label class="find3">${icon('search')}<input type="search" role="combobox" aria-controls="items3" aria-expanded="true" placeholder="Найти вариант" aria-label="Фильтр вариантов" autocomplete="off"></label><div role="listbox" id="items3"></div><footer>↑ ↓ &nbsp; Выбор &nbsp; · &nbsp; Enter &nbsp; · &nbsp; Esc</footer>`;
 (el.closest('dialog')||document.body).append(menu);
 const input=menu.querySelector('input'),ls=menu.querySelector('[role=listbox]');
 const align=()=>{const r=el.getBoundingClientRect();menu.style.width=Math.min(innerWidth-24,Math.max(265,r.width))+'px';menu.style.left=Math.max(10,Math.min(innerWidth-menu.offsetWidth-12,r.left))+'px';menu.style.top=Math.max(8,Math.min(innerHeight-menu.offsetHeight-10,r.bottom+menu.offsetHeight+12>innerHeight&&r.top>menu.offsetHeight?r.top-menu.offsetHeight-6:r.bottom+6))+'px'};
 const mark=()=>{for(const n of ls.children)n.classList.toggle('hover3',+n.dataset.num3===focus3);const here=ls.querySelector('.hover3');here?.scrollIntoView({block:'nearest'});if(here)input.setAttribute('aria-activedescendant',here.id);else input.removeAttribute('aria-activedescendant')};
 function fill(){
  const ids=range(opts.length).filter(i=>searchMatch(opts[i]+' '+(notes[i]||''),input.value));focus3=ids.includes(sel)?sel:ids[0]??-1;
  ls.innerHTML=drawAll(ids,i=>`<button role="option" id="opt3-${i}" data-num3="${i}" tabindex="-1" aria-selected="${sel===i}">${markChoice3(opts[i],i)}<span>${esc(opts[i])}${notes[i]?'<small>'+esc(notes[i])+'</small>':''}</span>${sel===i?icon('check'):''}</button>`)||'<p>Совпадений нет</p>';
  align();mark()
 }
 input.oninput=fill;menu.onkeydown=e=>{
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close3(true)}
  if(e.key==='Tab')close3(true);
  if(e.key==='Enter'){e.preventDefault();if(focus3>=0)choose3(focus3)}
  if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();const ids=[...ls.querySelectorAll('button')].map(b=>+b.dataset.num3);if(ids.length){let i=ids.indexOf(focus3);focus3=ids[e.key==='Home'?0:e.key==='End'?ids.length-1:(i+ids.length+(e.key==='ArrowDown'?1:-1))%ids.length];mark()}}
 };
 ls.onclick=e=>{const b=e.target.closest('button');if(b)choose3(+b.dataset.num3)};fill();input.focus({preventScroll:true})
}
document.addEventListener('pointerdown',e=>{if(pop3&&!pop3.contains(e.target)&&!trigger3.contains(e.target))close3()},true);
document.addEventListener('click',e=>{const f=e.target.closest('[data-field3]');if(f)open3(f)});
document.addEventListener('keydown',e=>{if(e.key==='ArrowDown'&&e.target.matches('[data-field3]')){e.preventDefault();open3(e.target)}});
window.addEventListener('hashchange',()=>close3());window.addEventListener('resize',()=>close3());
document.addEventListener('scroll',e=>{if(pop3&&!pop3.contains(e.target))close3()},true);
const sources3=[
 ['Проекты','Бюджет','PR','Обновление сайта|Мобильный кабинет|Новая айдентика|Витрина магазина|Сервис доставки|Аналитика продаж|Платформа обучения|Личный кабинет|Портал команды|Программа лояльности|Точки выдачи|Дизайн-система','Дизайн|Разработка|Запуск|Готово',['palette','phone','shapes','shop','truck','bar-chart','education','user','users','heart','pin-map','components']],
 ['Поставки','Стоимость','SH','Казань — Пермь|Самара — Уфа|Тула — Москва|Омск — Томск|Липецк — Орёл|Москва — Тверь|Курск — Брянск|Сочи — Краснодар|Пермь — Уфа|Тула — Рязань|Москва — Ярославль|Киров — Казань','Сборка|В пути|На выдаче|Доставлено',['truck','rail','parcel','warehouse']],
 ['Договоры','Сумма','DC','Маяк|Линия|Арка|Спектр|Квадро|Полюс|Вертикаль|Ладога|Контур|Прометей|Гранит|Стрела','Черновик|Проверка|Подпись|Закрыт',['article','approval','sign','book']],
 ['Курсы','Выручка','ED','Типографика|3D-модели|Анализ данных|Фотография|Язык SQL|Инженерия|Анимация|Иллюстрация|Экономика|Веб-дизайн|Архитектура|Математика','Набор|Обучение|Экзамен|Завершён',['education','book','article','image']]
];
const people3=['Анна Белова','Илья Миронов','Лев Орлов','Мира Ли'];
const amt3=v=>v.toLocaleString('ru-RU').replaceAll(' ','\u00a0')+'\u00a0₽';
const sum3=rows=>rows.reduce((a,b)=>a+b.amount,0);
function rows3(source){return sources3[source][3].split('|').map((name,i)=>({name,id:i,ref:sources3[source][2]+'-'+(412+i),stage:[1,0,2,1,3,2,0,3,2,1,0,3][i],owner:[0,1,2,0,3,1,3,0,1,2,2,3][i],amount:[186,328,94,248,492,217,167,359,422,132,88,296][i]*(source+1)*1000,pct:[68,28,82,52,100,91,16,100,77,64,32,100][i],date:[14,21,11,14,9,17,26,6,16,22,25,5][i],ic:sources3[source][5][i%sources3[source][5].length]}))}
const col3=['Объект','Этап','Ответственный','Бюджет','Прогресс','Срок'];
const state3=(n,src=0)=>({src,rows:rows3(src),sort:-1,sign:1,id:0,sel:n==='BulkActions'||n==='SelectionSummary'?[0,2]:[],open:[0],pins:[],query:'',mode:0,rule:n==='FilterBuilder'?[{key:0,op:0,num:150000}]:[],or:0,tab:0,stage:0,columns:[1,2,3,4,5],hide:[],page:0,edit:-1,history:[],panel:n==='FilterBuilder'?'filter':n==='ColumnChooser'?'columns':n==='Details'||n==='MasterDetail'?'detail':'',actor:1,view:null,first:1,last:3,day:14,mapping:[0,1,2],confirmed:false});
const recPool3={};
const stateOf3=n=>recPool3[n]??=state3(n);
const fetch3=(s,n)=>{
 let a=s.rows.filter(r=>searchMatch(r.name+' '+r.ref+' '+people3[r.owner],s.query)&&(!s.stage||s.stage===r.stage+1)&&(!s.rule.length||s.rule[s.or?'some':'every'](f=>{const v=[r.amount,r.pct,r.date][f.key];return [v>=f.num,v<=f.num,v===+f.num][f.op]})));
 if(n==='FacetBrowser'&&s.mode)a=a.filter(r=>r.owner===s.mode-1);
 if(n==='SortStack')a.sort((x,y)=>x.stage-y.stage||(y.amount-x.amount)*(s.mode?-1:1));
 else if(s.sort>=0)a.sort((x,y)=>{const f=['name','stage','owner','amount','pct','date'][s.sort];return s.sign*(f==='name'?x.name.localeCompare(y.name,'ru'):x[f]-y[f])});
 if(n==='PinnedRows')a.sort((a,b)=>Number(s.pins.includes(b.id))-Number(s.pins.includes(a.id)));return a
};
const tab3=(cmd,labels,index)=>`<div class="tabs3">${drawAll(labels,(l,i)=>db3(cmd+':'+i,l,'','',`aria-pressed="${index===i}"`))}</div>`;
const obj3=(r,cmd='inspect',sub='')=>`<button class="obj3" data-ra="${cmd}:${r.id}">${sig3('',r.id,r.ic)}<span><b>${esc(r.name)}</b><small>${sub||r.ref}</small></span></button>`;
const who3=k=>lane3(sig3(people3[k],k),people3[k]);
const status3=(s,r)=>pill3(sources3[s.src][4].split('|')[r.stage],[2,0,3,1][r.stage]);
const fields3=s=>col3.map((v,i)=>i===3?sources3[s.src][1]:v);
const line3=(...args)=>`<div class="both3">${args.join('')}</div>`;
const unit3=['₽','%','дек.'];
function filter3(s){
 const columns=[sources3[s.src][1],'Готовность','Срок'];
 return `<div class="tools3">${line3(lane3(icon('filter'),'<b>Условия</b>',tab3('or',['Все','Любое'],s.or)),db3('newRule','Правило','plus'))}
 ${drawAll(s.rule,(r,i)=>condition3(columns,r.key,r.op,r.num,i))}${!s.rule.length?small3('Условия не заданы. Видны все записи.') :''}</div>`
}
function cols3(s,exp=false){
 return `<div class="tools3">${line3('<b>Поля представления</b>',exp?db3('csv','CSV','download','solid3'):db3('resetCols','Вернуть','reset'))}<div class="colset3">${drawAll(s.columns,(k,i)=>line3(lane3(ck3('col:'+k,!s.hide.includes(k),fields3(s)[k]),fields3(s)[k]),lane3(ico3('left:'+i,'left','Раньше · '+fields3(s)[k],!i),ico3('right:'+i,'right','Позже · '+fields3(s)[k],i===s.columns.length-1))))}</div></div>`
}
const timeline3=(s,r)=>`<div class="flow3">${drawAll(sources3[s.src][4].split('|'),(v,k)=>`<button data-ra="point:${k}" aria-pressed="${s.tab===k}"><i>${icon(k<=r.stage?'check':'clock')}</i><span>${v}</span><small>${k<=r.stage?'Пройдено':'План'}</small></button>`)}</div>`+line3(s.tab?'После этапа «'+sources3[s.src][4].split('|')[s.tab-1]+'»':'Начало работы',status3(s,{stage:s.tab}));
function inspector3(s){
 const r=s.rows[s.id];
 return `<section class="ins3">${line3(obj3(r,'pick'),ico3('panel:off','close','Закрыть карточку'))}${line3(status3(s,r),small3('Срок · '+r.date+' декабря'))}${tab3('pane',['Обзор','Этапы','Правки'],s.pane||0)}
 ${s.pane===2?audit3(s,r):s.pane===1?timeline3(s,r):vgroup3(line3(vgroup3(small3(fields3(s)[3]),'<strong>'+amt3(r.amount)+'</strong>'),ring3(r.pct,tone3(r.id),64)),line3(small3('Ответственный'),who3(r.owner)),mini3([16,29,25,38,34,40,52,r.pct],r.id),small3('Динамика выполнения · 8 замеров'))}
 ${line3(ico3('prev','left','Предыдущая'),db3('edit:'+r.id,'Изменить сумму','edit'),ico3('next','right','Следующая'))}${s.edit===r.id?editable3(s,r):''}</section>`
}
const editable3=(s,r)=>`<div class="edit3"><label class="amt3"><input aria-label="Новая сумма" data-numedit3 type="number" min="0" max="999999999" step="1" value="${r.amount}">₽</label>${ico3('commit:'+r.id,'check','Сохранить сумму')}${ico3('cancelEdit','close','Отменить правку')}</div>`;
const audit3=(s,r)=>vgroup3(...s.history.filter(x=>r==null||x.id===r.id).map(x=>line3(small3(s.rows[x.id].ref),x.before+icon('right')+x.after)),small3('Исходные значения · версия 1'));
function colsTable3(s,n,big,rows,only){
 const keys=only||[0,...s.columns.filter(v=>!s.hide.includes(v))],head=fields3(s),bulk=['BulkActions','SelectionSummary','DataGrid','RangeSelection'].includes(n);
 const selected=fetch3(s,n).filter(r=>s.sel.includes(r.id));
 const piece=bulk?`<th>${ck3('all',selected.length===fetch3(s,n).length,'Выделить результаты')}</th>`:'';
 let th=piece+drawAll(keys,k=>`<th class="k${k}"><button data-ra="sort:${k}">${head[k]}${icon(s.sort===k?s.sign>0?'up':'down':'sort')}</button></th>`);
 const body=drawAll(rows,r=>{
  const id=r.id,opened=s.open.includes(id);
  const a=drawAll(keys,k=>{
   const value=k===0?lane3(n==='PinnedRows'?db3('pin:'+id,'','pin','sq3','aria-label="Закрепить '+r.name+'" aria-pressed="'+s.pins.includes(id)+'"'):'',obj3(r,n==='RowExpansion'?'expand':'inspect')):k===1?status3(s,r):k===2?who3(r.owner):k===3?(s.edit===id&&s.panel!=='detail'?editable3(s,r):`<button class="money3" data-ra="edit:${id}">${amt3(r.amount)} ${n==='InlineEdit'||n==='AuditTrail'?icon('edit'):''}</button>`):k===4?`<div class="prog3">${meter3(r.pct,100,r.stage===3?1:0)}${r.pct} %</div>`:num2(r.date)+' дек.';
   return `<td class="k${k}">${value}</td>`
  });
  return `<tr class="${s.sel.includes(id)&&bulk||s.panel==='detail'&&s.id===id?'marked3':''}">${bulk?'<td>'+ck3('mark:'+id,s.sel.includes(id),'Выбрать '+r.name)+'</td>':''}${a}</tr>${n==='RowExpansion'&&opened?`<tr><td colspan="${keys.length}">${line3(who3(r.owner),status3(s,r),r.pct+' % · '+r.date+' дек.')}</td></tr>`:''}`
 });
 return `<div class="scroll3"><table class="grid3"><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table></div>`
}
function recordGrid3(s,n,big){
 const rows=fetch3(s,n),take=big?6:3,max=Math.max(1,Math.ceil(rows.length/take));s.page=Math.min(s.page,max-1);
 const short=!big||s.panel==='detail',view=rows.slice(take*s.page,take*(s.page+1));
 const header=line3(`<label class="find3">${icon('search')}<input type="search" data-find3 placeholder="Имя или номер" aria-label="Поиск записей" value="${esc(s.query)}"></label>`,lane3(db3('panel:filter','Фильтры'+(s.rule.length?' · '+s.rule.length:''),'filter','','aria-pressed="'+(s.panel==='filter')+'"'),ico3('panel:columns','table','Настроить колонки'),big?ico3('csv','download','Скачать CSV'):''));
 const filter=s.panel==='filter'?filter3(s):s.panel==='columns'?cols3(s):'';
 const chosen=rows.filter(r=>s.sel.includes(r.id)),cnt=chosen.length;
 const basket=cnt&&['BulkActions','SelectionSummary','DataGrid','RangeSelection'].includes(n)?`<div class="basket3">${line3(lane3(ico3('clearSel','close','Снять выделение'),'<b>Выбрано '+cnt+'</b>',amt3(sum3(chosen))),n==='SelectionSummary'?'Среднее '+amt3(Math.round(sum3(chosen)/cnt)):lane3(field3('actor',people3,s.actor,'user','Назначить'),db3('assign','Назначить','','solid3')))}</div>`:'';
 let viewcols=short?[0,...s.columns.filter(k=>!s.hide.includes(k)).slice(0,2)]:null;
 if(!big&&n==='FilterBuilder')viewcols=[0,[3,4,5][s.rule[0]?.key||0]];
 if(short&&['InlineEdit','AuditTrail','ProgressTable','RowExpansion'].includes(n))viewcols=[0,n==='ProgressTable'?4:3];
 if(!big&&n==='ColumnChooser')viewcols=null;
 const grid=rows.length?colsTable3(s,n,big,view,viewcols):empty3(0);
 const total=line3(small3(rows.length?`${s.page*take+1}–${Math.min((s.page+1)*take,rows.length)} из ${rows.length}`:'Нет записей'),big?'<b>'+amt3(sum3(rows))+'</b>':'',lane3(ico3('pg:-1','left','Предыдущая страница',s.page===0),ico3('pg:1','right','Следующая страница',s.page>=max-1)));
 return vgroup3(big||n==='DataGrid'?header:'',filter,basket,`<div class="${s.panel==='detail'?'split3':'plain3'}">${vgroup3(grid,total)}${s.panel==='detail'?inspector3(s):''}</div>`,n==='AuditTrail'?audit3(s):'')
}
function empty3(i){return `<div class="empty3">${sig3('',[0,2,4][i],['search','folder','wifi'][i])}<b>${['Нет совпадений','Здесь пока пусто','Не удалось получить данные'][i]}</b>${small3(['Измените запрос или снимите условия','Импортируйте демонстрационный набор','Последняя попытка в 10:34'][i])}${db3('recover',['Сбросить','Загрузить пример','Повторить'][i],'refresh')}</div>`}
const slice3=(s,index)=>range(4).map(k=>fetch3(s,'').filter(r=>r[index]===k));
const pairs3=(s,n)=>line3(field3('id',s.rows.map(r=>r.name),s.id,'folder','Запись'),status3(s,s.rows[s.id]));
function tree3(s,n){
 const by=s.mode?'stage':'owner',names=s.mode?sources3[s.src][4].split('|'):people3;
 return vgroup3(tab3('mode',['Ответственный','Этап'],s.mode),...slice3(s,by).map((arr,k)=>{
 const opened=s.open.includes(k);
 return `<div class="tree3">${line3(db3('expand:'+k,esc(names[k])+' · '+arr.length,opened?'chevron-down':'chevron-right','bare3','aria-expanded="'+opened+'"'),'<b>'+amt3(n==='GroupedRows'?Math.round(sum3(arr)/(arr.length||1)):sum3(arr))+'</b>')}${opened?'<div>'+drawAll(arr,r=>vgroup3(line3(obj3(r,'pick'),status3(s,r),amt3(r.amount)),s.id===r.id?line3(meter3(r.pct,100,1),small3(r.pct+' % · '+r.date+' декабря · '+people3[r.owner])):''))+'</div>':''}</div>`
 }),n==='GroupedRows'?small3('Показана средняя сумма по группе'):'')
}
const collection3=(s,n,big)=>{
 const r=s.rows[s.id],id=r.id,avg=a=>Math.round(sum3(a)/a.length),names=sources3[s.src][4].split('|'),rows=s.rows;
 const f=field3;
 if(n==='VirtualTable')return vgroup3(line3('<b>10 000 записей</b>',lane3('<label class="amt3"><input data-jump3 value="1" type="number" min="1" max="10000" aria-label="Номер записи"></label>',ico3('jump','enter','К номеру'))),`<div class="virt3" tabindex="0"><div style="height:440000px"><div class="virtInner3">${renderVirtual3(s,0)}</div></div></div>`);
 if(n==='TreeGrid'||n==='GroupedRows')return tree3(s,n);
 if(n==='FilterBuilder'&&s.panel===''&&!big)return vgroup3(db3('panel:filter','Открыть фильтры','filter'),recordGrid3(s,n,big));
 if(n==='EmptyState'&&!s.recovered)return vgroup3(tab3('mode',['Поиск','Новая база','Ошибка'],s.mode),empty3(s.mode));
 if(n==='Timeline')return vgroup3(pairs3(s),timeline3(s,r));
 if(n==='LogViewer')return vgroup3(tab3('mode',['Все','INFO','WARN','ERROR'],s.mode),...rows.slice(0,big?9:5).filter(i=>!s.mode||i.id%3===s.mode-1).map(a=>line3(small3('11:'+num2(43-a.id)),pill3(['INFO','WARN','ERROR'][a.id%3],[0,3,4][a.id%3]),obj3(a,'pick'),a.id===id?small3(['Сохранено','Ожидание','Нет связи'][a.id%3]):'')));
 if(n==='List'||n==='RecordGallery'||n==='ProgressTable'){
 const layout=n==='RecordGallery'?'boxes3':'items3';
 return vgroup3(line3(f('stage',['Все этапы',...names],s.stage,'filter','Этап'),db3('sort:4','Прогресс',s.sign===1?'up':'down')),`<div class="${layout}">${drawAll(fetch3(s,n).slice(0,big?12:4),a=>`<article class="${a.id===s.id?'em3':''}">${line3(obj3(a,'pick'),ring3(a.pct,tone3(a.stage),40))}${n==='RecordGallery'||a.id===s.id?line3(status3(s,a),amt3(a.amount)):''}${a.id===s.id?line3(who3(a.owner),num2(a.date)+' дек.'):''}</article>`)}</div>`)
 }
 if(n==='PivotGrid'||n==='ResourceMatrix'){
 const mx=n==='ResourceMatrix';
 return vgroup3(tab3('mode',['Количество','Сумма'],s.mode),`<div class="scroll3">${table(['Команда',...(mx?['1–7 дек.','8–14 дек.','15–21 дек.','22–28 дек.']:names),'Итого'],slice3(s,'owner').map((arr,i)=>[people3[i],...range(4).map(j=>{const bucket=arr.filter(r=>mx?Math.floor((r.date-1)/7)===j:r.stage===j);return `<span class="matrix3" style="--shade:${bucket.length*14}%">${bucket.length?s.mode?amt3(sum3(bucket)):bucket.length:'—'}</span>`}),s.mode?amt3(sum3(arr)):arr.length]))}</div>`,line3(small3('По всем записям'),s.mode?amt3(sum3(rows)):rows.length))
 }
 if(n==='SavedViews')return vgroup3(line3(field3('stage',['Все',...names],s.stage,'bookmark','Этап'),db3('saveView','Сохранить','save')),s.view?db3('useView','Мой вид · '+(['Все',...names][s.view.stage]),'bookmark'):'',recordGrid3(s,n,big));
 if(n==='FacetBrowser')return vgroup3(lane3(...people3.map((m,i)=>db3('facet:'+i,m+' · '+slice3(s,'owner')[i].length,'user','','aria-pressed="'+(s.mode===i+1)+'"'))),recordGrid3(s,n,big));
 if(n==='SortStack')return vgroup3(lane3(pill3('1 · Этап'),f('mode',['2 · Сначала дорогие','2 · Сначала дешёвые'],s.mode,'sort','Затем')),recordGrid3(s,n,big));
 if(n==='RowDiff'||n==='CellHistory'||n==='Deduplication'){
 const before=rows3(s.src)[id].amount,old=Math.round(before*.9),dupe=n==='Deduplication';
 return vgroup3(pairs3(s),small3(dupe?'Текущая запись и импорт по одному ID':n==='CellHistory'?'История суммы':'Сравнение редакций'),`<div class="scroll3">${table(['Поле',dupe?'Импорт':'v1','Сейчас'],[[fields3(s)[3],amt3(old),amt3(r.amount)],...(!s.mode?[['Этап',names[r.stage],names[r.stage]]]:[])])}</div>`,line3(n==='RowDiff'?db3('mode:'+(+!s.mode),s.mode?'Все поля':'Только изменения','diff'):db3('version:'+old,dupe?'Взять из импорта':'Вернуть v1','undo'),db3('version:'+before,dupe?'Оставить свою':'Вернуть v2','redo')),audit3(s,r))
 }
 if(n==='DataQuality')return vgroup3(small3('Готовность ниже порога'),tab3('mode',['30 %','60 %','90 %'],s.mode),...rows.filter(x=>x.pct<(s.mode+1)*30).map(a=>line3(obj3(a,'pick'),pill3(a.pct+' %',3),a.id===id?amt3(a.amount):'')));
 if(n==='ImportMapping')return vgroup3(...['title','owner','total'].map((m,i)=>line3('<code>'+m+'</code>',icon('right'),f('mapping:'+i,['Название','Ответственный','Сумма'],s.mapping[i],'','Поле '+m))),new Set(s.mapping).size!==3?pill3('Повтор поля',4):db3('accept',s.confirmed?'Схема принята':'Принять схему','check','solid3'));
 if(n==='ExportBuilder')return vgroup3(cols3(s,true),small3('12 строк · UTF-8'),colsTable3(s,n,big,rows.slice(0,2)));
 if(n==='GridTotals')return vgroup3(tab3('mode',['Сумма','Среднее','Максимум'],s.mode),colsTable3(s,n,big,rows.slice(0,4),[0,3]),line3('По 12 записям',amt3([sum3(rows),avg(rows),Math.max(...rows.map(v=>v.amount))][s.mode])));
 if(n==='TransposedGrid'){const a=rows[(id+1)%12];return vgroup3(pairs3(s),`<div class="scroll3">${table(['Поле',r.name,a.name],[['Сумма',amt3(r.amount),amt3(a.amount)],['Этап',status3(s,r),status3(s,a)],['Готовность',r.pct+' %',a.pct+' %']])}</div>`)}
 if(n==='RecordBoard')return `<div class="board3">${drawAll(slice3(s,'stage'),(a,i)=>`<div class="vgroup3" data-lane3="${i}">${pill3(names[i]+' · '+a.length,i)}${drawAll(a,v=>`<article draggable="true" data-object3="${v.id}" class="${s.id===v.id?'chosen3':''}">${obj3(v,'pick')}${meter3(v.pct,100,i)}${s.id===v.id?line3(who3(v.owner),small3(v.date+' дек.')):''}${line3(ico3('back3:'+v.id,'left','Предыдущий этап · '+v.name,i===0),amt3(v.amount),ico3('advance:'+v.id,'right','Следующий этап · '+v.name,i===3))}</article>`)}</div>`)}</div>`;
 if(n==='RangeSelection'){const a=rows.slice(Math.min(s.first,s.last),Math.max(s.first,s.last)+1);s.sel=a.map(o=>o.id);return vgroup3(line3(f('first',rows.map(r=>r.ref),s.first,'','Начало'),icon('right'),f('last',rows.map(r=>r.ref),s.last,'','Конец')),colsTable3(s,n,big,a,[0,3]).replaceAll('role="checkbox"','disabled role="checkbox"'),line3('Выбрано · '+a.length,amt3(sum3(a))))}
 if(n==='DataCalendar')return vgroup3(line3('<b>Декабрь 2026</b>',small3('Сроки')),`<div class="cal3">${drawAll(['Пн','Вт','Ср','Чт','Пт','Сб','Вс',''],small3)}${drawAll(range(31),i=>db3('day:'+(i+1),i+1,'',rows.some(r=>r.date===i+1)?'due3':'','aria-pressed="'+(s.day===i+1)+'"'))}</div>`,drawAll(rows.filter(r=>r.date===s.day),a=>line3(obj3(a,'pick'),status3(s,a)))||small3('Сроков нет'));
 if(n==='DrillDown'){const a=slice3(s,'owner');return vgroup3(...a.map((list,i)=>line3(db3('mode:'+i,people3[i],'user','','aria-pressed="'+(i===s.mode)+'"'),meter3(sum3(list),Math.max(1,...a.map(sum3)),i),amt3(sum3(list)))),colsTable3(s,n,big,a[s.mode],[0,3]))}
 return recordGrid3(s,n,big)
};
const renderVirtual3=(s,start)=>drawAll(range(9).filter(i=>i+start<10000),i=>{const r=s.rows[(i+start)%12];return line3(small3('#'+(i+start+1)),r.name,status3(s,r),amt3(r.amount))});
const showRec3=(s,n,big)=>`<div class="rec3" data-rec3="${n}" data-big3="${+big}">${collection3(s,n,big)}</div>`;


let pageRec3='DataGrid',domainRec3=0;
function desk3(){
 const s=stateOf3(pageRec3),rows=fetch3(s,pageRec3),all=rows,fin=all.filter(r=>r.stage===3).length;
 return `<section class="desk3">${line3(lane3(sig3('',s.src,['layers','truck','article','book'][s.src]),'<strong>'+sources3[s.src][0]+'</strong>',small3('· '+rows.length)),lane3(field3('source',sources3.map(a=>a[0]),s.src,'grid','Источник',['Дизайн и разработка','Логистика','Согласования B2B','Образование']),ico3('reset','refresh','Вернуть исходные данные'),`<a class="bt3" href="${linkTo('item-'+pageRec3)}">${icon('expand')}Открыть</a>`))}<div class="stat3">${drawAll([[fields3(s)[3],amt3(sum3(rows)),0],['В работе',all.length-fin,2],['Завершено',fin,1]],([label,value,i],k)=>`<div>${vgroup3(small3(label),'<strong>'+value+'</strong>')}${mini3(range(Math.max(2,all.length)).map(j=>{const x=all.slice(0,j+1);return k?x.filter(r=>k===2?r.stage===3:r.stage!==3).length:sum3(x)}),i,k===0?'line':'bar')}</div>`)}</div>
 ${tab3('gridPage',['Реестр','Фильтры','Колонки','Иерархия','Редактор','Выбор','Инспектор','Сводная','Доска'],['DataGrid','FilterBuilder','ColumnChooser','TreeGrid','InlineEdit','BulkActions','Details','PivotGrid','RecordBoard'].indexOf(pageRec3))}
 ${(s.rule.length||s.query)&&s.panel!=='filter'?line3(lane3(pill3('Результаты · '+rows.length+' из '+s.rows.length),...s.rule.map(r=>small3([sources3[s.src][1],'Готовность','Срок'][r.key]+' '+symbols3[ops3[r.op]]+' '+r.num+' '+unit3[r.key]))),db3('unfilter','Снять отбор','close','bare3')):''}<div id="primaryRec3">${showRec3(s,pageRec3,true)}</div></section>`
}
const sourceOf3=root=>root.closest('[data-rec3]')?.dataset.rec3||pageRec3;
function paint3(root,focusKey='',sel=false){
 const el=root.closest('[data-rec3]'),n=sourceOf3(root);let host;
 if(root.closest('.desk3')){host=q('#deskZone3');let pos=host.querySelector('.board3')?.scrollLeft||0;host.innerHTML=desk3();if(pos)host.querySelector('.board3')?.scrollTo(pos,0);for(const node of document.querySelectorAll('#gallery .uTile [data-rec3]')){const name=node.dataset.rec3;if(name===n||name===pageRec3)node.innerHTML=collection3(stateOf3(name),name,false)}}
 else if(el){host=el;let pos=el.querySelector('.board3')?.scrollLeft||0;host.innerHTML=collection3(stateOf3(n),n,!!+el.dataset.big3);if(pos)el.querySelector('.board3')?.scrollTo(pos,0);if(q('#deskZone3')&&pageRec3===n)q('#deskZone3').innerHTML=desk3()}
 if(!host||!focusKey)return;
 const target=host.querySelector(focusKey);target?.focus({preventScroll:true});if(sel)target?.select()
}
function runRec3(b,e,cmd=b.dataset.ra,choice=null){
 const n=sourceOf3(b),s=stateOf3(n),[a,m]=cmd.split(':'),k=+m,visible=fetch3(s,n);let focus='[data-ra="'+cmd+'"]',select=false;
 const setAmount=(row,num)=>{if(row.amount!==num){s.history.unshift({id:row.id,before:amt3(row.amount),after:amt3(num)});row.amount=num}};
 if(choice!==null){
  focus='[data-field3="'+cmd+'"]';
  if(a==='source'){domainRec3=choice;for(let key of groups.data.items)recPool3[key]=state3(key,choice);renderResults();return}
  if(a==='key'||a==='op'){s.rule[k][a]=choice;if(a==='key')s.rule[k].num=[150000,50,12][choice]}
  else if(a==='mapping'){s.mapping[k]=choice;s.confirmed=false}
  else s[a]=choice;s.page=0
 }else switch(a){
 case 'gridPage':{
 const old=pageRec3;pageRec3=['DataGrid','FilterBuilder','ColumnChooser','TreeGrid','InlineEdit','BulkActions','Details','PivotGrid','RecordBoard'][k];
 if(old!==pageRec3){
 const next=stateOf3(pageRec3);for(let key of ['rows','history','sel','id','columns','hide','stage','page','sort','sign','query'])next[key]=s[key];
 next.rule=s.rule;if(pageRec3==='FilterBuilder'&&!s.rule.length)next.rule=state3('FilterBuilder').rule;next.or=s.or;next.panel=state3(pageRec3).panel;next.edit=-1
 }break}
 case 'unfilter':s.query='';s.stage=0;s.rule=[];s.page=0;break;
 case 'reset':for(let name of groups.data.items)recPool3[name]=state3(name,s.src);pageRec3='DataGrid';renderResults();return;
 case 'panel':s.panel=s.panel===m||m==='off'?'':m;s.edit=-1;break;
 case 'newRule':if(s.rule.length<6)s.rule.push({key:1,op:0,num:50});else notify('В примере доступно шесть условий');break;
 case 'del':s.rule.splice(k,1);s.page=0;break;
 case 'or':s.or=k;s.page=0;break;
 case 'sort':s.sign=s.sort===k?-s.sign:1;s.sort=k;s.page=0;break;
 case 'pg':s.page+=k;break;
 case 'expand':case 'col':case 'mark':case 'pin':{
 const key={expand:'open',col:'hide',mark:'sel',pin:'pins'}[a],arr=s[key];
 if(a==='mark'&&e.shiftKey&&s.anchor!=null){const x=visible.findIndex(r=>r.id===s.anchor),y=visible.findIndex(r=>r.id===k);if(x>=0){s.sel=visible.slice(Math.min(x,y),Math.max(x,y)+1).map(r=>r.id);break}}
 if(a==='mark')s.anchor=k;
 arr.includes(k)?arr.splice(arr.indexOf(k),1):arr.push(k);break}
 case 'all':s.sel=visible.every(r=>s.sel.includes(r.id))?[]:visible.map(r=>r.id);break;
 case 'clearSel':s.sel=[];break;
 case 'assign':{let cnt=0;for(let r of visible)if(s.sel.includes(r.id)&&s.actor!==r.owner){s.history.unshift({id:r.id,before:people3[r.owner],after:people3[s.actor]});r.owner=s.actor;cnt++}notify('Изменено записей · '+cnt);s.sel=[];break}
 case 'left':case 'right':{let j=k+(a==='left'?-1:1);[s.columns[k],s.columns[j]]=[s.columns[j],s.columns[k]];break}
 case 'resetCols':s.columns=[1,2,3,4,5];s.hide=[];break;
 case 'pick':case 'inspect':if((e.ctrlKey||e.shiftKey||e.metaKey)&&n==='DataGrid')return runRec3(b,e,'mark:'+k);s.id=k;s.edit=-1;if(a==='inspect')s.panel='detail';break;
 case 'next':case 'prev':s.id=(s.id+(a==='next'?1:11))%12;s.edit=-1;break;
 case 'edit':s.id=k;s.edit=k;focus='[data-numedit3]';select=true;break;
 case 'cancelEdit':s.edit=-1;break;
 case 'commit':{const input=b.closest('.edit3').querySelector('input');if(!input.value.trim()||!input.checkValidity()){input.setAttribute('aria-invalid','true');input.focus();notify('Укажите целую сумму от 0 до 999 999 999 ₽',false);return}setAmount(s.rows[k],+input.value);s.edit=-1;notify('Изменение сохранено');break}
 case 'recover':s.recovered=true;s.query='';s.stage=0;s.rule=[];s.mode=0;s.page=0;break;
 case 'pane':s.pane=k;break;
 case 'point':s.tab=k;break;
 case 'day':s.day=k;break;
 case 'mode':s.mode=k;break;
 case 'facet':s.mode=s.mode===k+1?0:k+1;break;
 case 'saveView':s.view=JSON.parse(JSON.stringify({stage:s.stage,query:s.query,rule:s.rule,or:s.or}));break;
 case 'useView':Object.assign(s,JSON.parse(JSON.stringify(s.view)));break;
 case 'version':setAmount(s.rows[s.id],k);break;
 case 'advance':case 'back3':case 'lane3':{
 const r=s.rows[k],next=choice??(a==='lane3'?+cmd.split(':')[2]:r.stage+(a==='back3'?-1:1)),names=sources3[s.src][4].split('|');
 if(next!==r.stage&&next>=0&&next<=3){s.history.unshift({id:k,before:names[r.stage],after:names[next]});r.stage=next;r.pct=[20,55,80,100][next];s.id=k}break}
 case 'accept':s.confirmed=true;break;
 case 'jump':{const h=b.closest('.rec3');h.querySelector('.virt3').scrollTop=(+h.querySelector('[data-jump3]').value-1)*44;return}
 case 'csv':{const keys=[0,...s.columns.filter(i=>!s.hide.includes(i))],toLine=arr=>keys.map(i=>'"'+String(arr[i]).replaceAll('"','""')+'"').join(',');saveAs('\ufeff'+[toLine(fields3(s)),...visible.map(r=>toLine([r.name,sources3[s.src][4].split('|')[r.stage],people3[r.owner],r.amount,r.pct,r.date+' дек.']))].join('\r\n'),'view.csv','text/csv');return}
 }
 paint3(b,focus,select)
}
document.addEventListener('fieldpick',e=>{if(e.target.closest('.rec3,.desk3'))runRec3(e.target,e,e.detail.key,e.detail.index)});
document.addEventListener('click',e=>{let b=e.target.closest('[data-ra]');if(!b)return;if(b.closest('.rec3,.desk3'))runRec3(b,e)});
document.addEventListener('keydown',e=>{const b=e.target;if(b.matches('[data-numedit3]')&&['Escape','Enter'].includes(e.key)){e.preventDefault();e.stopPropagation();runRec3(b,e,e.key==='Enter'?'commit:'+stateOf3(sourceOf3(b)).edit:'cancelEdit')}},true);
document.addEventListener('input',e=>{
 const b=e.target;if(!b.matches('[data-find3],[data-rule3]'))return;
 const s=stateOf3(sourceOf3(b)),isFind=b.hasAttribute('data-find3'),pos=b.selectionStart;
 if(isFind)s.query=b.value;else {const v=b.value.replace(/[^0-9]/g,'').slice(0,9);s.rule[b.dataset.rule3].num=v===''?'':Number(v)}
 s.page=0;const key=isFind?'[data-find3]':'[data-rule3="'+b.dataset.rule3+'"]';
 paint3(b,key);if(document.activeElement.matches(key))document.activeElement.setSelectionRange(pos,pos)
});
document.addEventListener('scroll',e=>{const el=e.target;if(el.matches?.('.virt3')){const start=Math.floor(el.scrollTop/44);let inner=el.querySelector('.virtInner3');inner.style.transform='translateY('+start*44+'px)';inner.innerHTML=renderVirtual3(stateOf3('VirtualTable'),start)}},true);


let chipDrag3=null;
document.addEventListener('dragstart',e=>{const t=e.target.closest('[data-object3]');if(!t)return;chipDrag3=t;e.dataTransfer.setData('text/plain',t.dataset.object3);t.classList.add('ghost3')});
document.addEventListener('dragover',e=>{let col=e.target.closest('[data-lane3]');if(!col||!chipDrag3||chipDrag3.closest('.board3')!==col.closest('.board3'))return;e.preventDefault();document.querySelectorAll('.dropMark3').forEach(el=>el.classList.remove('dropMark3'));col.classList.add('dropMark3')});
document.addEventListener('drop',e=>{let col=e.target.closest('[data-lane3]');if(col&&chipDrag3&&chipDrag3.closest('.board3')===col.closest('.board3')){e.preventDefault();let id=chipDrag3.dataset.object3;chipDrag3=null;runRec3(col,e,'lane3:'+id+':'+col.dataset.lane3)}});
document.addEventListener('dragend',()=>{chipDrag3=null;document.querySelectorAll('.dropMark3,.ghost3').forEach(t=>t.classList.remove('ghost3','dropMark3'))});
