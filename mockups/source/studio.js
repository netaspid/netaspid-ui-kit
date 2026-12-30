// Каждый тип графика рисуется векторно. Общий выбор периода меняет детерминированную выборку.
function graph3(kind,label,period=0,seed=0) {
 let svg='',hint='';const m=kind,is=(...list)=>list.includes(m),C=tone3,D=drawAll,R=(n,f)=>D(range(n),f),a=i=>Math.abs(Math.sin((i+73)*2.34+period*4.6+seed*.8)*611.38)%1,B=(x,y,w,h,c=0,r=2,t='')=>rect(x,y,w,h,typeof c==='number'?C(c):c,r,t),L=(x,y,u,v,c='var(--line)',w=1)=>pathD(`M${x} ${y}L${u} ${v}`,c,w),pt=(i,d,n=8,x=160,y=78)=>[x+d*Math.sin(2*Math.PI*i/n),y-d*Math.cos(2*Math.PI*i/n)],poly=(p,c,w=2,f='none',other='')=>pathD('M'+p.join(' L'),c,w,f,other),alpha=(v,s)=>`<g opacity="${v}">${s}</g>`,grid=R(5,i=>L(10,12+i*32,310,12+i*32)),arc=(r,p,l,w,c)=>`<circle cx="160" cy="78" transform="rotate(-90 160 78)" r="${r}" fill="none" stroke="${c}" stroke-width="${w}" pathLength="100" stroke-dasharray="${l} 100" stroke-dashoffset="${-p}"/>`;
 if(m==='radar')svg=R(4,i=>poly(range(9).map(j=>pt(j,16*(i+1))),'var(--line)',1))+R(2,i=>poly(range(9).map(j=>pt(j,20+44*a(i*9+j%8))),C(i),2,C(i)+'28'))+R(8,i=>cir(...pt(i,20+44*a(i)),3,C(0)));
 else if(is('rose','polar','radial','chord','semi','concentric','sun')){
  if(m==='chord')svg=R(10,i=>arc(64,i*10,9,10,C(i))+alpha(.55,pathD(`M${pt(i,58,10)}Q160,78 ${pt(i+3+Math.floor(a(i)*4),58,10)}`,C(i),3+a(i)*6)));
  else if(m==='semi')svg=`<g transform="translate(0 60) rotate(-90 160 78)">${arc(103,0,50,24,'var(--line)')+arc(103,0,28+a(3)*20,24,C(0))}</g>`+words(Math.round(56+a(3)*40)+'%',160,118,'middle','var(--fg)',32);
  else if(m==='concentric')svg=R(4,i=>arc(63-i*15,0,100,10,'var(--line)')+arc(63-i*15,0,35+a(i)*60,10,C(i)));
  else if(m==='sun')svg=R(4,i=>arc(34,i*25,24.5,26,C(i))+arc(60,i*25,9+a(i)*4,21,C(i))+alpha(.48,arc(60,i*25+9.5+a(i)*4,15-a(i)*4,21,C(i))));
  else {let n=m==='rose'?28:m==='radial'?40:12;svg=R(3,i=>arc(20+i*21,0,100,1,'var(--line)'))+R(n,i=>{let v=18+a(i)*50;return m==='radial'?L(...pt(i,20,n),...pt(i,v+6,n),C(Math.floor(i/8)),4):arc(v/2+5,i*100/n,94/n,v-9,C(m==='rose'?i%3:i))})}
 }else if(is('waffle','calendarHeat','dots','unitChart','hex','corr','confusion','raster')){
  const w={waffle:14,calendarHeat:18,dots:18,unitChart:10,hex:17,corr:7,confusion:4,raster:32}[m],h=Math.min(Math.ceil(w/2),m==='corr'?7:m==='confusion'?4:7);let z=Math.min(298/w,142/h);
  svg=R(w*h,i=>{let x=i%w,y=Math.floor(i/w),X=160-w*z/2+x*z,Y=78-h*z/2+y*z,v=a(i),c=C(Math.floor(2*v));
   if(m==='hex')return alpha(.2+.8*v,poly(range(7).map(j=>pt(j,z*.54,6,X+z*(.5+y%2*.5),Y+z*.5)),'none',0,C(0)));
   if(m==='dots')return cir(X+z/2,Y+z/2,z*(.12+v*.34),C(y%3));
   if(m==='unitChart')return alpha(i<35+10*a(0)?1:.22,cir(X+z*.5,Y+6,4,C(2))+B(X+7,Y+12,z-14,z-13,2,4));
   if(m==='raster')return v>.54?B(X,Y*1.6-40,3,14,y):'';
   if(is('corr','confusion')){v=x===y?1:m==='corr'?a(Math.max(x,y)+Math.min(x,y)*15):v*.3;return alpha(.14+.8*v,B(X,Y,z-2,z-2,x===y?0:2,2,Math.round(v*100)+'%'))+(w===4?words(Math.round(v*100),X+z/2,Y+z*.6,'middle',x===y?'white':'var(--fg)',12):'')}
   return alpha(m==='waffle'?1:.1+v*.9,B(X,Y,z-3,z-3,m==='waffle'&&i>55+34*a(0)?'var(--line)':m==='waffle'?1:0,3))})
 }else if(is('mosaic','mekko')){let x=10;svg=D(m==='mosaic'?[137,78,42,38]:[29,48,62,75,81],(w,i)=>{let l=x;x+=w;let h=25+80*a(i);return B(l,10,w-3,h,i)+B(l,h+13,w-3,131-h,i+2)})}
 else if(is('bullet','mirror','diverge','intervals','gantt','swim','funnel','pyramid','dumbbell','lollipop')){
  svg=R(6,i=>{let y=9+i*24,v=Math.round(36+88*a(i)),k=i%3;
   if(is('funnel','pyramid')){let l=m==='funnel'?5-i:i,w=34+20*l,b=w+(m==='funnel'?-16:16);return poly([[160-w,y],[160+w,y],[160+b,y+21],[160-b,y+21]],'none',0,C(i))}
   if(m==='mirror')return B(158-v,y,v,17,2)+B(162,y,25+105*a(i+6),17,1);
   if(m==='diverge')return L(160,y-1,160,y+23)+B(a(i+13)>.5?160:160-v,y,v,17,a(i+13)>.5?1:4);
   if(is('gantt','swim'))return L(10,y+20,310,y+20)+B(10+i*34,y,50+v*.5,15,k)+(m==='swim'?B(112+i*34,y,18,15,3):i<5?pathD(`M${46+i*34} ${y+15}v7`,C(k),1.6):'');
   if(m==='bullet')return B(10,y,298,18,'var(--line)')+B(10,y+4,v*2,10,k)+L(190,y-1,190,y+19,'var(--fg)',2);
   if(m==='intervals')return B(v,y,100+a(i+9)*70,16,k);
   let l=m==='lollipop'?12:25+75*a(i+7);return L(l,y+9,150+v,y+9,C(k),2)+cir(v+150,y+9,6,C(k))+(m==='dumbbell'?cir(l,y+9,6,C(3)):'')})
 }else if(is('density','violin','ridges')){svg=grid+R(m==='violin'?6:4,i=>{let g=range(62).map(j=>Math.exp(-((j-20-20*a(i))**2)/120)+.6*Math.exp(-((j-16)**2)/50));
   let p=g.map((v,j)=>m==='violin'?[32+i*51-v*14,8+j*2.22]:[9+j*4.9,(m==='ridges'?55+i*29:140)-v*(m==='ridges'?36:84)]);
   if(m==='violin')p.push(...p.map(([x,y])=>[64+i*102-x,y]).reverse());return poly(p,C(i),1.6,C(i)+'46')})}
 else if(is('bump','slope','parallel','trace')){
  let n=m==='slope'?2:7;svg=R(n,j=>L(22+276*j/(n-1),9,22+276*j/(n-1),144))+R(m==='trace'?1:5,i=>{let p=range(m==='trace'?14:n).map(j=>m==='trace'?[22+274*a(j),12+126*a(j+21)]:[22+276*j/(n-1),m==='bump'?15+29*((i+Math.floor(a(j)*5))%5):10+a(j+i*10)*123]);return poly(p,C(i),2)+D(p,xy=>cir(...xy,m==='parallel'?2:4,C(i)))})
 }else if(is('ticks','wins','spark','errorbar','pareto','strip')){
  let n=m==='strip'?80:m==='pareto'?12:24,w=293/n;svg=grid+R(n,i=>{let x=13+w*i,y=89+28*Math.sin(i/4)-43*a(i),c=a(i+1)>.46?1:4;
   if(m==='ticks')return L(x,y-20,x,y+20,C(c),2)+L(x-4,y-8,x,y-8,C(c),2)+L(x,y+9,x+4,y+9,C(c),2);
   if(m==='errorbar')return L(x,y-12,x,y+12,C(0),1.5)+L(x-4,y+12,x+4,y+12,C(0))+L(x-4,y-12,x+4,y-12,C(0))+cir(x,y,3.8,C(2));
   if(m==='strip')return cir(x,78+((i%3)-1)*38+18*a(i),3,C(i%3));
   if(m==='wins')return B(x,c===1?20:79,w-3,56,c);
   if(m==='pareto')y=24+110*(1-Math.exp(-i*.26))+(1-a(i))*4;return B(x,y,w-3,141-y,0)
  })+(m==='pareto'?poly(range(n).map(j=>[20+j*w,140-127*(1-Math.exp(-j*.33))]),C(3),3):'')
 }else {let n=36;svg=grid;let p=range(n).map(i=>[12+8.45*i,77-22*Math.sin(i*.32)-14*a(i)]);
  if(is('band','fan')){let t=p.map(([x,y],i)=>[x,y+(m==='band'?21:1.04*i)]);svg+=poly(t.concat(t.map(([x,y],i)=>[x,2*p[i][1]-y]).reverse()),'none',0,C(0)+'38')}
  if(m==='stair')p=p.flatMap(([x,y],i)=>[[x,p[Math.max(0,i-1)][1]],[x,y]]);
  if(m==='control')svg+=L(9,43,311,43,C(4))+L(9,107,311,107,C(4))+D(p,([x,y])=>cir(x,y,2.7,C(y<43?4:0)));
  if(is('stream','cumulative','horizon','cycle'))svg+=R(4,j=>{let u=p.map(([x,y],i)=>[x,m==='cycle'?23+32*j+12*Math.sin(i*.38+j)+a(i+j)*6:m==='horizon'?139-((145-y)*(j+1)%94):m==='stream'?y-30+j*(16+5*Math.sin(i/4)):141-(j+1)*(i*.66+3+a(i)*3)]);return poly(u.concat(m==='cycle'?[]:m==='stream'?u.map(([x,y],i)=>[x,y+16+5*Math.sin(i/4)]).reverse():[[308,141],[12,141]]),C(j),1.7,m==='cycle'?'none':C(j)+(m==='stream'?'b0':'52'))});
  else if(m==='depth')svg+=R(2,j=>poly([[160,142],...range(18).map(i=>[160+(j?1:-1)*8.3*i,140-i*7-a(i)*10]),[j?303:17,142]],C(j?4:1),2,C(j?4:1)+'48'));
  else svg+=poly(p,C(0),2.6)
 }
 return vgroup3(tag3(label,tab3('i',['7 д','30 д','90 д'],period)),svgGraph(svg,label,156))
}

const bag3={},fresh3=()=>({i:0,k:0,q:1,x:false,set:[0],vals:{},items:null});
const chipBtn3=(a,t,on=false,ic='',props='')=>db3(a,t,ic,'',`aria-pressed="${on}" ${props}`);
const wrap3=(body,cl='')=>`<div class="frame3 ${cl}">${body}</div>`;
const num3=(a,b)=>`<div class="big3">${a}<small> ${b}</small></div>`;
const bands3=(vs,sel=0)=>`<div class="bands3">${drawAll(vs,(v,j)=>`<i style="flex:${v};background:${tone3(j)};opacity:${j===sel?1:.56}"></i>`)}</div>`;
const spark3=(i,p=0)=>range(16).map(j=>Math.floor(10+Math.abs(Math.sin(j*4.73+5*i+2*p))*61+j*1.76));
const inputKit3=(s,key,val,label,type='text',extra='')=>`<input class="in3" data-val3="${key}" type="${type}" aria-label="${esc(label)}" value="${esc(String(s.vals[key]??val))}" ${extra}>`;
const art3=(ic,j=0)=>`<div class="art3" style="--pig:${tone3(j)}"><i></i><i></i><i></i>${icon(ic)}</div>`;
function recipe3(n,large){
 const o=products[n],s=bag3[n]??=fresh3(),[m,l,A]=o.recipe;
 const view=o.domain?compose3(o,s):o.group==='charts'?graph3(m,l,s.i):control3(m,l,A,s,n);
 const baseWidget=`<div class="kit3 kind-${m}" data-kit3="${n}" data-large3="${+large}">${view}</div>`
 return o.screen?screenLayout3(n,baseWidget,large):baseWidget
}
function control3(m,l,A,s,n=''){
 let {i,k,x,q,set}=s,items=s.items??A;
 const a=A[0]||'check',b=A[1]||'',value=A[i]||a,txt=j=>A[j]||'',v=+(s.vals.r??a),r=(t,lab,ic='',solid=false,dis=false)=>db3(t,lab,ic,solid?'solid3':'',dis?'disabled':''),d=(key='i',ico='',arr=A,id=i,notes=[])=>field3(key,arr,id,ico,l,notes),match=z=>i===z,opts=(f=(v,j)=>chipBtn3('i:'+j,v,match(j)))=>lane3(drawAll(A,f)),pair=(t,side)=>line3(small3(t),side),multi=()=>opts((t,j)=>chipBtn3('set:'+j,t,set.includes(j),set.includes(j)?'check':'')),caption=()=>tag3(l,pill3(value,i)),e=(key,val,type='text',attr='')=>inputKit3(s,key,val,l,type,attr),reg=(val=40,key='r',min=0,max=100)=>e(key,val,'range',`min="${min}" max="${max}"`),bar=()=>meter3(v),series=spark3(i,q),undo=()=>ico3('reset','refresh','Сбросить'),choose=(t,j)=>db3('i:'+j,sig3(t,j)+'<span>'+t+'</span>'+(i===j?icon('check'):''),'','option3','aria-pressed="'+(i===j)+'"');
 switch(m){
 case 'select':case 'search':case 'person':case 'menu':{
  let desc=m==='person'?['Дизайн · Онлайн','Продукт · До 18:00','Продажи · Онлайн','Разработка']:n==='Select'?['Общее пространство','Доступ по приглашению','Личная область']:n==='Combobox'?['Дизайн','Продажи','Разработка','Продукт']:[];
  let ic=m==='person'?'user':m==='search'?'search':m==='menu'?'menu':n==='NetworkChooser'?'wifi':n==='TimezonePicker'?'clock':'layers';
  return vgroup3(pair(l,small3(`0${i+1} / 0${A.length}`)),d('i',ic,A,i,desc),m==='person'?vgroup3(line3(small3('Загрузка · '+[62,88,22,47][i]+' %'),pill3(i===1?'На встрече':'На связи',i===1?3:1)),meter3([62,88,22,47][i],100,i===1?3:1)):m==='search'?small3('Введите часть названия в списке'):m==='menu'?lane3(sig3(value,i),value,r('x',x?'Готово':'Выбрать',x?'check':'right',!x)):'')
 }
 case 'text':case 'toggle':case 'fab':case 'tile':case 'a11y':
  return lane3(db3('x',m==='fab'||m==='a11y'?'':(x?'Готово':l),x?'check':m==='text'?'':a,m==='fab'?'solid3 fab3':m==='text'?'bare3':m==='tile'?'patch3':'',`title="${l}" aria-label="${l}" aria-pressed="${x}"`),m==='a11y'?small3(x?'Действие выполнено':'aria-label · '+l):m==='fab'?small3(x?'Создано':l):'')
 case 'busy':case 'retry':return vgroup3(lane3(r('busy',x?'Подождите':k?'Готово':m==='retry'?'Повторить':l,k?'check':a,true,x),x?'<i class="uSpin"></i>':small3(k?'Данные обновлены':m==='retry'?l:'')),x?'<div class="shimmer3"></div>':'')
 case 'copy':return wrap3(line3('<code>'+l+'</code>',r('copy',x?'Готово':'Копировать',x?'check':'copy')))
 case 'confirm':return k?line3(pill3('Подтверждено',1),undo()):!x?lane3(r('x',l,a)):wrap3(vgroup3(tag3(l+'?',sig3('',3,'warning')),lane3(r('x','Отмена'),r('k:1','Подтвердить','check',true))))
 case 'qty':return line3(lane3(sig3('',i,a),'<b>'+l+'</b>'),lane3(ico3('dec','minus','Уменьшить',q===0),'<b>'+q+'</b>',ico3('inc','plus','Увеличить',q>=99)))
 case 'tool':case 'rail':case 'tiles':case 'dock':return lane3(`<div class="tool3 ${m}3">${drawAll(A,(ic,j)=>chipBtn3('i:'+j,'',match(j),ic,`aria-label="${glyphs.items[ic].name}" title="${glyphs.items[ic].name}"`))}</div>`,vgroup3(small3(l),'<b>'+glyphs.items[value].name+'</b>'))
 case 'seg':case 'views':case 'overflow':case 'nav':case 'trail':return vgroup3(m==='overflow'?line3(tab3('i',A.slice(0,2),i),d('i','more')):m==='seg'?tab3('i',A,i):m==='nav'?opts():tab3('i',A,i),wrap3(line3(vgroup3(small3(l),'<b>'+value+'</b>'),m==='views'?`<div class="view3 v${i}">${drawAll(range(6),j=>'<i style="background:'+tone3(j%2+i)+'"></i>')}</div>`:mini3(series,i,i%2?'line':'bar'))))
 case 'multi':return vgroup3(pair(l,pill3('Выбрано '+set.length)),multi())
 case 'tokens':case 'tags':return vgroup3(pair(l,undo()),lane3(drawAll(items,(t,j)=>db3('drop:'+j,esc(t),'close','chipx3'))),line3(e('tag','','text','placeholder="Добавить" maxlength="32"'),ico3('add','plus','Добавить')))
 case 'team':return vgroup3(pair(l,pill3(A.length+' чел.',1)),line3(`<div class="team3">${drawAll(A,(t,j)=>chipBtn3('i:'+j,sig3(t,j),i===j,'','title="'+t+'" aria-label="'+t+'"'))}</div>`,'<b>'+value+'</b>'))
 case 'presence':return line3(lane3(sig3(l,1),vgroup3('<b>'+l+'</b>',pill3(value,[1,4,3][i]))),d('i'))
 case 'badge':case 'dot':return lane3(db3('x',l+(x?'':m==='badge'?'<b>12</b>':'<b class="light3"></b>'),a,'noti3'),x?small3('Прочитано'):'')
 case 'key':return line3(l,db3('capture',x?'Нажмите клавиши':(s.keys||A).map(t=>'<kbd>'+esc(t)+'</kbd>').join(n==='KbdSequence'?' → ':' + '),'','bare3'))
 case 'colors':case 'ramp':{let colors=range(6).map(j=>m==='ramp'?['#e1e6ff','#b3c1ff','#92a1fa','#6273e1','#4353bf','#25327c'][j]:tone3(j));return vgroup3(pair(l,'<code>'+colors[i]+'</code>'),`<div class="swatches3">${drawAll(colors,(hex,j)=>db3('i:'+j,match(j)?icon('check'):'','','',`aria-label="${hex}" style="background:${hex}"${i===j?' aria-pressed="true"':''}`))}</div>`)}
 case 'glyph':return lane3(`<div class="glyph3">${sig3('',i,a)+sig3('',x?2:1,x?'check':b)}</div>`,r('x',l))
 case 'aspect':case 'cover':return vgroup3(`<div class="cover3" style="aspect-ratio:${m==='cover'?'2/1':value.replace('∶','/')}">${art3(m==='cover'?a:'image',i+ +x)}<b>${l}</b></div>`,m==='cover'?line3(small3('Коллекция · 0'+(1+ +x)),r('x',x?'Назад':'Далее',x?'left':'right')):tab3('i',A,i))
 case 'quote':return wrap3(vgroup3(`<span class="quote3 ${x?'':'short3'}">${l}</span>`,lane3(db3('x',x?'Свернуть':'Читать дальше','chevron-down','bare3'))))
 case 'divider':return `<div class="div3">${small3(l)}</div>`
 case 'focus':return db3('x',x?'Фокус здесь':l,'enter','focus3')
 case 'layers':return vgroup3(tab3('i',A,i),`<div class="plate3" style="box-shadow:0 ${i*4}px ${i*9}px #0e214a36">${l} · ${value}</div>`)
 case 'unit':return vgroup3(small3(l),`<label class="unit3">${icon(n==='CurrencyInput'?'wallet':'scale')}${e('r',a,'number','min="0" max="9999999" step="1"')}<b>${b}</b></label>`)
 case 'range':case 'dial':case 'ring':return vgroup3(line3(vgroup3(small3(l),num3(v,b)),m==='range'?mini3(spark3(v),0,'bar'):ring3(v,tone3(v<40?3:1),74)),m==='range'?bar():'',reg(a,'r',n==='FontInspector'?10:0,n==='FontInspector'?36:100),n==='FontInspector'?'<span style="font-size:'+v+'px">Аа Бб Вв</span>':n==='SavingsCalculator'?small3('Экономия '+v*10+' ₽ из 1 000 ₽'):'')
 case 'dual':return vgroup3(pair(l,pill3(Math.min(v,+(s.vals.j??b))+' – '+Math.max(v,+(s.vals.j??b)))),mini3(series,2,'bar'),reg(a),reg(b,'j'))
 case 'otp':return vgroup3(small3(l),`<div class="otp3">${drawAll(range(6),j=>e('o'+j,'','text','inputmode="numeric" maxlength="1" autocomplete="off" placeholder="·"'))}</div>`)
 case 'keypad':return vgroup3(pair(l,'<b>'+('●'.repeat((s.pin||'').length).padEnd(4,'○'))+'</b>'),`<div class="keypad3">${drawAll([1,2,3,4,5,6,7,8,9,'×',0,'←'],t=>r('digit:'+t,t))}</div>`)
 case 'email':case 'url':case 'phone':case 'ip':case 'strength':{
  let z={email:['mail','email','mail@example.test'],url:['link','url','https://example.test'],phone:['phone','tel','+7 900 000 00 00'],ip:['network','text','192.0.2.1'],strength:['key','password','Демо']}[m];
  return vgroup3(small3(l),`<label class="unit3">${icon(z[0])}${e('text','',z[1],'placeholder="'+z[2]+'" required autocomplete="off"')}${ico3('validate','right','Проверить')}</label>`,m==='strength'?meter3((s.vals.text||'').length,12,2):k?pill3(k===1?'Формат принят':'Проверьте значение',k===1?1:4):'')}
 case 'picker':case 'choice':return vgroup3(pair(l,pill3(value,i)),m==='choice'?opts(choose):opts())
 case 'calendar':return vgroup3(tag3(l,pill3((i+1)+' дек',0)),`<div class="dates3">${D3days()}<i></i>${drawAll(range(31),j=>chipBtn3('i:'+j,j+1,i===j))}</div>`)
 case 'rate':case 'nps':return vgroup3(pair(l,pill3(m==='rate'?i+1:i,i<2?3:1)),lane3(drawAll(range(m==='rate'?5:11),j=>db3('i:'+j,m==='rate'?'':j,m==='rate'?'star':'','sq3 vote3',`aria-pressed="${m==='rate'?j<=i:j===i}" aria-label="${m==='rate'?j+1:j}"`))))
 case 'tri':return vgroup3(line3(lane3(db3('selectAll',set.length===A.length?icon('check'):set.length?icon('minus'):'','','ck3','role="checkbox" aria-label="Выбрать все" aria-checked="'+(set.length===A.length?'true':set.length?'mixed':'false')+'"'),'<b>'+l+'</b>'),small3(set.length+' / '+A.length)),opts((v,j)=>chipBtn3('set:'+j,v,set.includes(j),set.includes(j)?'check':'')))
 case 'hierarchy':return vgroup3(pair(l,d('i','branch')),db3('x',a,x?'chevron-right':'chevron-down','root3'),x?'':`<div class="twig3">${opts((t,j)=>j?chipBtn3('i:'+j,t,match(j),'folder'):'')}</div>`)
 case 'mention':case 'address':return vgroup3(small3(l),d('i',m==='mention'?'user':'pin-map'),`<label class="unit3"><b>${m==='mention'?'@'+value:'Улица'}</b>${e('text','','text','placeholder="'+(m==='mention'?'Сообщение':'Название')+'"')}</label>`)
 case 'upload':return `<label class="drop3">${icon('upload')}${esc(s.file||l)}<input type="file" data-val3="file"></label>`
 case 'draw':return vgroup3(pair(l,undo()),`<svg class="draw3" viewBox="0 0 300 90" aria-label="Нарисуйте линию">${pathD(s.ink||'M0 0','var(--hiText)',2)}</svg>`)
 case 'format':case 'markdown':return vgroup3(m==='format'?opts((t,j)=>chipBtn3('set:'+j,['B','I','U'][j],set.includes(j),'','title="'+t+'"')):small3('Markdown'),e('text',l),wrap3(`<div style="font-weight:${m==='format'&&set.includes(0)?700:400};font-style:${set.includes(1)?'italic':'normal'};text-decoration:${set.includes(2)?'underline':'none'}">${esc(s.vals.text??l).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')}</div>`))
 case 'repeat':return vgroup3(tag3(l,ico3('inc','plus','Добавить строку',q>=6)),drawAll(range(q),j=>line3(small3('0'+(j+1)),e('row'+j,''))),q?lane3(r('dec','Убрать последнюю','minus')):'')
 case 'wizard':case 'steps':case 'path':case 'history':return vgroup3(pair(l,small3((i+1)+' / '+A.length)),`<div class="steps3">${drawAll(A,(v,j)=>db3('i:'+j,'<i>'+(j<i?icon('check'):j+1)+'</i><span>'+v+'</span>','','','aria-pressed="'+(i>=j)+'"'))}</div>`,m==='wizard'?e('wizard'+i,'','text','placeholder="'+value+'"'):'',line3(ico3('i:'+(i-1),'left','Назад',!i),r('i:'+((i+1)%A.length),i===A.length-1?'Сначала':'Дальше',i===A.length-1?'refresh':'right',true)))
 case 'crumb':return vgroup3(small3(l),lane3(drawAll(A,(t,j)=>chipBtn3('i:'+j,t,j===i,j?'chevron-right':'folder'))),line3(sig3('',i,'folder'),value))
 case 'pager':return line3(l,lane3(ico3('dec','left','Назад',q<2),d('q','',range(8).map(j=>String(j+1)),q-1),small3('из 8'),ico3('inc','right','Далее',q>=8)))
 case 'feed':return vgroup3(tag3(l,small3(Math.min(q+1,A.length)+' / '+A.length)),drawAll(A.slice(0,q+1),(t,j)=>line3(lane3(sig3(t,j),t),small3('1'+j+':20'))),r(q+1>=A.length?'reset':'inc',q+1>=A.length?'Свернуть':'Показать ещё',q+1>=A.length?'up':'down'))
 case 'undo':case 'banner':case 'denied':case 'stepHint':return x?line3(pill3(m==='undo'?'Отменено':m==='denied'?'Запрос принят':'Закрыто',1),undo()):wrap3(line3(lane3(sig3('',m==='denied'||a==='warning'?3:1,a),'<b>'+l+'</b>'),r('x',m==='undo'?'Отменить':m==='denied'?'Запросить доступ':'Понятно',m==='undo'?'undo':'check')))
 case 'errors':case 'loading':return vgroup3(pair(l,r('x',x?'Заново':m==='errors'?'Исправить':'Загрузить')),x?wrap3(lane3(sig3('',1,'check'),l,pill3('Готово',1))):m==='errors'?drawAll(A,t=>lane3(sig3('',4,'error'),t)):drawAll(range(n==='SkeletonCard'?2:4),j=>'<div class="shimmer3" style="width:'+(100-j*13)+'%"></div>'))
 case 'reorder':return vgroup3(pair(l,undo()),drawAll(items,(t,j)=>line3(lane3(sig3('',j,'grip'),t),lane3(ico3('up:'+j,'up','Вверх',!j),ico3('down:'+j,'down','Вниз',j===items.length-1)))))
 case 'queue':case 'tasks':return vgroup3(pair(l,small3('Нажмите на строку')),drawAll(A,(t,j)=>{let pct=set.includes(j)?100:[28,64,42][j%3];return db3('set:'+j,lane3(sig3('',j,pct===100?'check':m==='tasks'?'activity':'file-add'),t)+vgroup3(small3(pct+'%'),meter3(pct,100,j)),'','task3')}))
 case 'scan':case 'compare':case 'stacks':case 'diff':case 'sheet':{
  if(m==='scan')return vgroup3(pair(l,tab3('i',['1 ч','24 ч','7 д'],i)),line3(num3(Math.round(v*(1+.1*i)),b),mini3(series,i)));
  if(m==='stacks')return vgroup3(caption(),bands3([48,31,21],i),opts((t,j)=>chipBtn3('i:'+j,t+' · '+[48,31,21][j]+'%',match(j))));
  if(m==='diff')return vgroup3(pair(l,small3('Сравнение')),opts((t,j)=>chipBtn3('i:'+j,t,i===j,j?'plus':'minus')),line3('Версия',pill3(value,1)));
  if(m==='sheet')return vgroup3(pair(l,d('i','bar-chart')),line3(num3(series.at(-1),'из 100'),mini3(series,i)),meter3(series.at(-1),100,i));
  return vgroup3(pair(l,tab3('i',['7 д','30 д'],i)),drawAll(A,(t,j)=>line3(lane3(sig3('',j,'trend-up'),t),mini3(spark3(i,j),j,j?'bar':'line'),'<b>'+spark3(i,j).at(-1)+'</b>')))}
 case 'matrix':return vgroup3(pair(l,pill3('№ '+(i+1),i%7===5?3:1)),`<div class="mat3">${drawAll(range(18),j=>db3('i:'+j,String(j+1).padStart(2,'0'),a,'',`aria-pressed="${i===j}" style="--pig:${tone3(j%7===5?3:j%5===1?2:1)}"`))}</div>`)
 case 'rack':return vgroup3(pair(l,pill3('U'+(i+1),i)),`<div class="rack3">${drawAll(A,(ic,j)=>db3('i:'+j,'U0'+(j+1)+'<span></span>'+icon('check'),ic,'','aria-pressed="'+(i===j)+'"'))}</div>`)
 case 'gallery':return vgroup3(pair(l,small3(glyphs.items[value].name)),`<div class="pr3">${drawAll(A,(ic,j)=>chipBtn3('i:'+j,art3(ic,j),match(j),'','aria-label="'+glyphs.items[ic].name+'"'))}</div>`)
 case 'net':case 'map':return vgroup3(pair(l,m==='map'?d('i','pin-map'):pill3('Узел 0'+(i+1),i)),`<div class="map3 ${m}3d">${svgGraph(m==='map'?pathD('M0 115 Q84 48 204 72T330 14 M110 -10L189 164M-10 26L300 130','var(--line)',9):drawAll(range(5),j=>pathD('M160 66L'+[[28,32],[86,109],[246,112],[285,34],[154,17]][j],i===j?'var(--hi)':'var(--line)',2)),'Схема')}${drawAll((m==='map'?[[55,62],[139,36],[245,88]]:[[28,32],[86,109],[246,112],[285,34],[154,17],[160,66]]),([x,y],j)=>chipBtn3('i:'+j,'',i===j,m==='map'?'pin-map':a,`aria-label="${m==='map'?A[j]:'Узел '+(j+1)}" style="left:${x/3.2}%;top:${y/1.28}%"`))}</div>`)
 case 'shape':case 'stroke':case 'border':case 'opacity':case 'sample':case 'gradient':case 'scale':case 'ruler':{
 const style={shape:'border-radius:'+value+'px',stroke:'border-width:'+value+'px',border:'border-style:'+value,opacity:'opacity:'+v/100,sample:'font-weight:'+value,gradient:'background:linear-gradient(120deg,'+tone3([0,5,4][i])+','+tone3([2,1,3][i])+');color:white',scale:'height:'+value+'px',ruler:'gap:'+value+'px'}[m];
 return vgroup3(`<div class="geometry3" style="${style}">${m==='ruler'?'<i></i><i></i>':l}</div>`,m==='opacity'?reg(v):opts())
 }
 case 'delta':return vgroup3(pair(l,tab3('i',['1 д','7 д','30 д'],i)),line3(num3(124+ +value,'шт.'),mini3(series,i),pill3('+'+value+'%',1)))
 case 'note':return vgroup3(line3(l,ico3('x','help','Подсказка')),x?wrap3(a):'',e('val','','text','inputmode="numeric"'))
 case 'clear':case 'prefix':case 'validate':return vgroup3(pair(l,m==='validate'?small3((s.vals.val||'').length+' / 24'):''),`<label class="unit3">${m==='prefix'?a:icon('search')}${e('val',m==='prefix'?b:m==='clear'?a:'','text','maxlength="24"')}${ico3('clear','close','Очистить')}</label>`)
 case 'option':case 'options':return vgroup3(pair(l,pill3(value,i)),drawAll(A,choose))
 case 'multicombo':return vgroup3(pair(l,small3(set.length+' из '+A.length)),d('multiple','search',A,i,A.map((t,j)=>set.includes(j)?'Убрать из выбора':'Добавить в выбор')),lane3(drawAll(set,j=>db3('set:'+j,A[j],'close'))))
 case 'condition':return vgroup3(pair('Условие',small3('01')),condition3(A,i,k,s.vals.amount??[150000,50,12][i],0,true))

 default:throw Error(n+' · '+m)
 }
}
function D3days(){return ['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(small3).join('')}

function put3(root,key='',pos){
 const n=root.dataset.kit3,tmp=document.createElement('template');tmp.innerHTML=recipe3(n,!!+root.dataset.large3);root.replaceChildren(...tmp.content.firstChild.childNodes);
 let el=[...root.querySelectorAll('button,input')].find(e=>e.dataset.ra===key||e.dataset.field3===key||e.dataset.val3===key);
 if(el){el.focus({preventScroll:true});if(pos!=null&&el.setSelectionRange)try{el.setSelectionRange(pos,pos)}catch{}}
}
function kitDo3(root,cmd,index,inner=false){
 let n=root.dataset.kit3,o=products[n],s=bag3[n],[m,l,A]=o.recipe,[act,t]=cmd.split(':'),j=index??+t;
 if(inner){s=s.inner;A=s.options}
 if(o.domain&&!inner)runDomain3(o,s,act,j);
 else switch(act){
 case 'clear':s.vals.val='';break;
 case 'multiple':s.i=j;s.set=s.set.includes(j)?s.set.filter(x=>x!==j):s.set.concat(j);break;
 case 'i':case 'k':if(m==='condition'&&act==='i')delete s.vals.amount;s[act]=j;s.x=false;break;
 case 'x':s.x=!s.x;break;
 case 'capture':s.x=!s.x;break;
 case 'inc':s.q++;break;case 'dec':s.q--;break;case 'q':s.q=j+1;break;
 case 'set':s.set=s.set.includes(j)?s.set.filter(x=>x!==j):[...s.set,j];break;
 case 'selectAll':s.set=s.set.length===A.length?[]:range(A.length);break;
 case 'up':case 'down':{let h=j+(act==='up'?-1:1),list=s.items??=A.slice();[list[h],list[j]]=[list[j],list[h]];break}
 case 'drop':(s.items??=A.slice()).splice(j,1);break;
 case 'add':{let val=s.vals.tag?.trim(),items=s.items??=A.slice();if(val&&!items.includes(val))items.push(val);s.vals.tag='';break}
 case 'digit':s.pin=t==='×'?'':t==='←'?(s.pin||'').slice(0,-1):((s.pin||'')+t).slice(0,4);break;
 case 'busy':s.k=0;s.x=true;setTimeout(()=>{s.k=1;s.x=false;if(root.isConnected)put3(root)},950);break;
 case 'copy':{if(!navigator.clipboard){notify('Скопируйте значение вручную',false);return}navigator.clipboard.writeText(l).then(()=>{s.x=true;put3(root)}).catch(()=>notify('Браузер запретил копирование',false));return}
 case 'validate':{let el=root.querySelector('input');s.k=el.checkValidity()&&(m!=='ip'||el.value.split('.').length===4&&el.value.split('.').every(t=>/^\d{1,3}$/.test(t)&&+t<256))&&(m!=='phone'||el.value.replace(/\D/g,'').length>=10)?1:2;break}
 case 'reset':if(inner)bag3[n].inner=null;else bag3[n]=fresh3();break;
 }
 put3(root,cmd)
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-ra]'),root=b?.closest('.kit3');if(root)kitDo3(root,b.dataset.ra,null,!!b.closest(".sub3"))});
document.addEventListener('fieldpick',e=>{let b=e.target.closest('.kit3');if(b)kitDo3(b,e.detail.key,e.detail.index,!!e.target.closest(".sub3"))});
document.addEventListener('input',e=>{
 let el=e.target,r=el.closest('.kit3'),key=el.dataset.val3;if(!r||!key)return;
 let s=bag3[r.dataset.kit3],o=products[r.dataset.kit3],m=o.recipe[0];if(el.closest('.sub3'))s=s.inner;if(key==='amount')el.value=el.value.replace(/[^0-9]/g,'');s.vals[key]=el.value;
 if(m==='otp'){s.vals[key]=el.value=el.value.replace(/\D/g,'');if(el.value)el.nextElementSibling?.focus();return}
 if(key==='file'){s.file=el.files?.[0]?.name;put3(r);return}
 if(el.type==='range'){
 let tmp=document.createElement('template');tmp.innerHTML=recipe3(o.name,false);let fresh=tmp.content.firstChild;
 for(let h of [...r.querySelectorAll('.big3,.meter3,.mini3,.pill3,svg[aria-label$="%"],.mut3,[style^="font-size"]')]){let at=[...r.querySelectorAll('.big3,.meter3,.mini3,.pill3,svg[aria-label$="%"],.mut3,[style^="font-size"]')].indexOf(h);let v=fresh.querySelectorAll('.big3,.meter3,.mini3,.pill3,svg[aria-label$="%"],.mut3,[style^="font-size"]')[at];if(v)h.replaceWith(v.cloneNode(true))}
 }else if(['strength','markdown','format','validate'].includes(m)||o.domain)put3(r,key,el.selectionStart)
});
document.addEventListener('keydown',e=>{let r=e.target.closest('.kit3');if(!r)return;let s=bag3[r.dataset.kit3];if(e.target.dataset.ra==='capture'&&s.x&&!['Tab','Alt','Shift','Meta','Control'].includes(e.key)){e.preventDefault();s.x=false;if(e.key!=='Escape')s.keys=[e.ctrlKey?'Ctrl':'',e.metaKey?'⌘':'',e.altKey?'Alt':'',e.shiftKey?'Shift':'',e.key.toUpperCase()].filter(Boolean);put3(r,'capture')}
 if(e.key==='Enter'&&e.target.dataset.val3==='tag')kitDo3(r,'add')});
document.addEventListener('pointerdown',e=>{let c=e.target.closest('.draw3');if(!c)return;let s=bag3[c.closest('.kit3').dataset.kit3];c.setPointerCapture(e.pointerId);
 let draw=(ev,t)=>{let p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(c.getScreenCTM().inverse());s.ink=(s.ink||'')+t+p.x.toFixed(1)+' '+p.y.toFixed(1);c.firstElementChild.setAttribute('d',s.ink)};
 draw(e,'M');c.onpointermove=v=>draw(v,'L');c.onpointerup=c.onpointercancel=()=>c.onpointermove=null})


function upgradePickers3(){
 for(let native of document.querySelectorAll('.picker>select:not([data-enhanced])')){
  if(native.multiple||native.disabled)continue;
  const list=[...native.options].map(e=>e.textContent),i=native.selectedIndex;if(i<0)continue;
  let parent=native.parentElement;parent.classList.add('selectProxy3');native.dataset.enhanced='1';native.hidden=true;
  const lbl=native.getAttribute('aria-label')||'Выбор';
  parent.insertAdjacentHTML('beforeend',field3('native',list,i,native.dataset.ctrl==='c-density'?'grid':'',lbl));
  let next=parent.querySelector('[data-field3]');next.addEventListener('fieldpick',e=>{
   e.stopPropagation();native.selectedIndex=e.detail.index;next.dataset.sel3=e.detail.index;next.querySelector('.label3').textContent=list[e.detail.index];next.setAttribute('aria-label',lbl+' · '+list[e.detail.index]);
   native.dispatchEvent(new Event('input',{bubbles:true}));native.dispatchEvent(new Event('change',{bubbles:true}))
  })
 }
}
function anatomy3(n){
 const nodes=['SelectOption','OptionList','Select','FilterCondition','FilterBuilder','DataGrid'];
 const names=['Вариант','Список','Выбор','Условие','Фильтр','Реестр'];
 const chain=`<div class="chain3">${drawAll(nodes,(k,i)=>`<a href="${linkTo('item-'+k)}" ${n===k?'aria-current="page"':''}>${sig3('',i,['check','list','layers','filter-rule','filter','table'][i])}<span>${names[i]}<small>${k}</small></span></a>`)}</div>`;
 let extra='';
 if(n==='Select'||n==='MultiSelect'){
 let opts=['Дизайн','Аналитика','Разработка'];
 extra=`<div class="compare3">${drawAll(['Пустое','Выбрано','Фокус','Ошибка','Недоступно','Группа'],(text,i)=>{
 const f=field3('native-example',i?opts:['Выберите отдел',...opts],i===5?2:0,'layers','Отдел',i===5?['6 человек','2 человека','14 человек']:[]);
 return vgroup3(small3(text),`<div inert class="demoState3 ds-${i}">${f}${i===3?'<small>Укажите доступный отдел</small>':''}</div>`)
 })}</div>`;
 }
 return card('Как собран реестр',chain)+ (extra?card('Состояния поля',extra):'')
}


function screenLayout3(n,body,large){
 const {screen}=products[n],parts=screen.slots;
 const renderBlock=z=>`<div class="module3">${small3(products[z].title)}${recipe3(z,false)}</div>`;
 return `<section class="screen3 ${large?'fullScreen3':''}">${line3(lane3(sig3('',2,screen.icon),'<b>'+screen.head+'</b>'),small3(screen.sub))}<div class="layout3"><div class="module3">${body}</div>${drawAll(large?parts:parts.slice(0,1),renderBlock)}</div>${!large?`<a class="openTemp3" href="${linkTo('item-'+n)}">Все блоки · 4 ${icon('expand')}</a>`:''}</section>`
}
