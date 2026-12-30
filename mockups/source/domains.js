
const domainLinks=()=>`<div class="domainLinks">${each(groups,(k,g)=>g.scenario?`<a href="${linkTo('group-'+k)}">${icon(g.icon)}${g.name}</a>`:'')}</div>`;
const sectorLink=n=>`<a class="sectorLink" href="${linkTo('item-'+n)}">${rowL(icon(products[n].icon),'<b>'+products[n].title+'</b>')}${rowL('Открыть сценарий',icon('right'))}</a>`;
const labLink=(n,txt,ic='right')=>`<a class="uBtn" href="${linkTo('item-'+n)}">${txt}${icon(ic)}</a>`;
const appsD=['Файлы','Нагрузка','События'],appGlyphs=['folder','cpu','bell'];
const funnelD=(labels,counts)=>drawAll(counts,(v,i)=>`<div class="funnelD"><small>${labels[i]}</small><div style="width:${Math.max(14,v*100/Math.max(1,...counts))}%;opacity:${1-i*.1}">${v}</div></div>`);
const stripD=()=>`<div class="stripD" role="img" aria-label="30 дней. Сбой в день 9, нет данных в день 21">${drawAll(range(30),i=>`<i title="День ${i+1} · ${i===8?'сбой':i===20?'нет данных':'доступен'}" style="background:${i===8?'var(--badP)':i===20?'var(--line)':'var(--goodP)'}"></i>`)}</div>`;
const thermometerD=(v)=>`<div class="dialD" style="--sweep:${(v-16)*22.5}deg"><strong>${v}°</strong></div>`;
const figureD=(ic,txt='')=>`<div class="figD">${icon(ic)}${txt}</div>`;
const logoD=()=>`<b class="brandD">${icon('compass')}Север</b>`;
const gainsD=()=>`<div class="gainsD">${drawAll(['shield','bolt','replica'],(ic,i)=>cell(['Доступ','Синхронизация','Копии'][i],['По ролям','Сразу','30 дней'][i],'',ic))}</div>`;
const uptimeD=()=>lineL('Доступность',chip('30 дней','neutral'))+stripD()+legend(['В сети','Сбой','Нет данных'],['var(--goodP)','var(--badP)','var(--line)']);
const fixedProcesses=()=>utable(['Процесс','PID','CPU','МБ'],[['Shell',124,'2 %',183],['Index',805,'17 %',612],['Sync',943,'4 %',87]]);
const sectorPreview=n=>({
 DesktopShell:()=>`<div class="deskD mini">${rowL(...appGlyphs.map(icon))}${lineL('Работа',icon('wifi'),'12:45')}</div>`,
 SalesDesk:()=>funnelD(['Заявки','КП','Договор','Сделка'],[48,26,14,6]),
 AlertConsole:()=>uptimeD(),
 KnowledgeSite:()=>logoD()+figureD('network','Сети без простоев'),
 LaunchPage:()=>`<div class="heroD mini"><b>Облако<br>для команды</b>${base.art}</div>`,
 SmartHome:()=>lineL(thermometerD(22),rowL(icon('lamp'),icon('curtains'),icon('socket'))),
 CheckoutFlow:()=>fragment('ProductPrice')+txt('Доставка','350 ₽')
})[n]();
const localD=(val,txt,ico='',active=false,off=false,extra='')=>`<button type="button" class="localD" data-local="${val}" aria-pressed="${active}" ${off?'disabled':''} ${extra}>${ico?icon(ico):''}${txt}</button>`;
const choiceD=(labels,i,disabled=-1)=>rowL(...labels.map((v,k)=>localD(k,v,'',k===i,k===disabled)));
const scaleD=(name,v,suffix='',min=0,max=100,extra='')=>`<label class="scaleD">${name} <output>${v}${suffix}</output><input type="range" min="${min}" max="${max}" value="${v}" data-suffix="${suffix}" ${extra}></label>`;
const smartStateD=(title,on)=>lineL(title,localD(+!on,on?'Вкл.':'Выкл.','power',!!on));
const faqD=()=>`<details><summary>Как перенести файлы?</summary>Перетащите папку в область загрузки.</details><details><summary>Как пригласить коллег?</summary>Откройте настройки доступа и выберите роль.</details>`;
const couponD=()=>`<form class="formD" data-formd="code"><input aria-label="Промокод" placeholder="DEMO10" maxlength="24" required><button class="uBtn plain">Проверить</button><output></output></form>`;
const mailD=()=>`<form class="formD" data-formd="mail"><input aria-label="Почта" type="email" placeholder="demo@example.org" required><button class="uBtn">Запросить</button><output></output></form>`;
const monitorListD=['API · 82 %','БД · 210 мс','Сборщик · нет данных'];
const homeRooms=['Гостиная','Кухня','Спальня'], homePics=['sofa','kitchen','bed'];
function domainWidget(n,x=null){
 const v=x??0,product=products[n],jump=(label)=>labLink(product.relatedScenario,label);
 let h='';
 switch(n){
 case 'WindowFrame':h=`<div class="windowD">${lineL(rowL(icon('folder'),'Файлы'),rowL(localD(v===1?0:1,'','minus',v===1,false,'aria-label="Свернуть"'),localD(v===2?0:2,'','maximize',v===2,false,'aria-label="Развернуть"')))}${v===1?'':txt('Проекты','8 файлов')+(v===2?txt('Архивы','3 файла'):'')}</div>`;break;
 case 'Taskbar':h=rowL(...appsD.map((m,i)=>localD(i,appGlyphs[i]===appGlyphs[v]?m:'',appGlyphs[i],v===i,false,`aria-label="${m}"`)),icon('wifi'),'12:45');break;
 case 'AppLauncher':h=`<div class="launchD">${drawAll([...appsD,'Настройки'],(m,i)=>localD(i,m,[...appGlyphs,'settings'][i],v===i))}</div>`+txt('Выбрано',[...appsD,'Настройки'][v]);break;
 case 'SystemTray':h=rowL(chip('Сеть','good','wifi'),icon('speaker'),icon('battery'),'82 %','12:45');break;
 case 'QuickSettings':h=toggle('Wi-Fi')+scaleD('Яркость',70,'%');break;
 case 'FileBrowser':h=rowL(icon('folder'),'Проекты',icon('right'),['Отчёт','Сборка','Архив'][v])+choiceD(['Отчёт','Сборка','Архив'],v)+txt('Размер',['48 КБ','3 МБ','16 МБ'][v]);break;
 case 'ProcessList':h=fixedProcesses();break;
 case 'NotificationCenter':h=lineL('Обновление готово',chip(v?'Прочитано':'Новое',v?'neutral':'good'))+txt('12:45','Установка отложена')+localD(1,'Прочитать','check',!!v,!!v);break;
 case 'SnapLayout':h=`<div class="snapD" style="grid-template-columns:${['1fr 1fr','2fr 1fr','1fr 2fr'][v]}"><div>A</div><div>B</div></div>`+choiceD(['½ + ½','⅔ + ⅓','⅓ + ⅔'],v);break;
 case 'DesktopSwitcher':h=choiceD(['Работа','Личное'],v)+figureD(v?'image':'folder',v?'Галерея':'Документы');break;
 case 'LeadCard':h=lineL(rowL(icon('target-user'),'<b>Олег</b>'),chip('Новый'))+txt('Канал','Форма на сайте');break;
 case 'ContactCard':h=rowL('<span class="avatar" style="--av:var(--hi)">ИВ</span>','Ирина Волкова')+txt('Закупки',localD(+!v,v?'Скрыть':'Почта','mail',!!v))+(v?'irina@example.org':'');break;
 case 'CompanyProfile':h=rowL(icon('building'),'<b>Кварц</b>',chip('B2B','neutral'))+txt('Ответственный','Павел')+txt('В работе','3 сделки');break;
 case 'DealCard':h=txt('Поставка',chip('КП','neutral'))+lineL('<strong>420 000 ₽</strong>',jump('Открыть'));break;
 case 'SalesFunnel':h=funnelD(['Заявки','КП','Договор','Сделка'],[48,26,14,6]);break;
 case 'StageRail':h=choiceD(['Заявка','КП','Договор'],v)+bar((v+1)*100/3);break;
 case 'TouchpointLog':h=txt(rowL(icon('call'),'10:00'),'Обсудили цену')+txt(rowL(icon('mail'),'12:20'),'КП отправлено');break;
 case 'NextAction':h=ticketL(306,'Демо · завтра в 11:00','Анна',v?'Готово':'План',!v)+localD(+!v,v?'Отменить':'Завершить','check',!!v);break;
 case 'LeadScore':h=txt('Интерес','78 / 100')+bar(78)+rowL(chip('Запрос КП'),chip('Повторный визит','neutral'));break;
 case 'DuplicateReview':h=txt('Общая почта','a@example.org')+choiceD(['Анна И.','Анна Иванова'],v)+txt('Приоритет','Запись №'+(v+1));break;
 case 'AlertInbox':h=drawAll(monitorListD,(m,k)=>lineL(chip(['P2','P1','?'][k],['warn','bad','neutral'][k]),localD(k,m,'',k===v)));break;
 case 'SloBudget':h=txt('SLO 99,9 %','30 дней')+bar(65,colors[1])+txt('Осталось','28,08 из 43,2 мин');break;
 case 'UptimeStrip':h=uptimeD();break;
 case 'ServiceMap':h=rowL(chip('Шлюз'),icon('right'),chip('API','warn'),icon('right'),chip('БД','bad'))+txt('Ответ БД','210 мс');break;
 case 'TraceWaterfall':h=drawAll([['Запрос',0,218],['API',8,184],['SQL',22,110],['Кеш',28,24]],([label,l,d])=>`<div class="spanD"><span>${label}</span><div><i style="margin-left:${l/2.18}%;width:${d/2.18}%"></i></div>${d} мс</div>`);break;
 case 'MetricQuery':h=choiceD(['avg','p95','p99'],x??2)+`<code>${['avg','p95','p99'][x??2]}(api.duration_ms)</code>`;break;
 case 'SilenceRule':h=txt('API · 30 мин',chip(v?'Пауза':'Активно',v?'warn':'good'))+localD(+!v,v?'Возобновить':'На паузу','bell',!!v);break;
 case 'OnCallRoster':h=txt('09–21 · МСК','Анна')+txt('Резерв','Михаил')+bar(52);break;
 case 'ThresholdBand':h=txt('CPU · 82 %',chip('Высокая','warn'))+'<div class="bandD">'+tape([['Норма, п.п.',70,colors[1]],['Высокая',20,'var(--warnP)'],['Риск',10,'var(--badP)']])+'</div>'+txt('Пороги','70 % и 90 %');break;
 case 'DataFreshness':h=txt('Агент 03',chip('Устарело','warn','clock'))+txt('Последний замер','4 мин назад')+txt('Допуск','1 мин');break;
 case 'SiteHeader':h=lineL(logoD(),jump('Журнал'));break;
 case 'MegaMenu':h=localD(+!v,'Ресурсы','menu',!v)+(!v?rowL(jump('Статьи'),jump('Помощь')):'');break;
 case 'ArticleCard':h=figureD('network','Инженерия · 4 мин')+lineL('<b>Сети без простоев</b>',jump('Читать'));break;
 case 'PageContents':h=choiceD(['Введение','Расчёт','Итог'],v)+['Объём данных','Пиковая нагрузка','Запас ёмкости'][v];break;
 case 'SiteSearch':h=`<form class="formD" data-formd="search"><input aria-label="Поиск по статьям" placeholder="Сети"><button class="uBtn">Найти</button><output></output></form>`;break;
 case 'LanguageMenu':h=choiceD(['Русский','English'],v)+['Мои проекты','My projects'][v];break;
 case 'MediaCarousel':h=figureD(['image','map','cloud'][v])+lineL(localD((v+2)%3,'Назад','left'),(v+1)+' / 3',localD((v+1)%3,'Далее','right'));break;
 case 'CookiePreferences':h=toggle('Необходимые',true,'switch','disabled')+toggle('Аналитика',false);break;
 case 'SiteFooter':h=lineL(logoD(),'© 2026')+rowL('О журнале','Архив','Контакты')+'<small>hello@example.org</small>';break;
 case 'ReadingProgress':h=txt('Сети без простоев','65 %')+bar(65)+'<small>Осталось около 2 мин</small>';break;
 case 'HeroSection':h=sectorPreview('LaunchPage')+jump('Выбрать тариф');break;
 case 'FeatureGrid':h=gainsD();break;
 case 'BentoFeature':h=`<div class="bentoD">${figureD('cloud')+cell('Доступность','99,9 %')+cell('Объём','1 ТБ')}</div>`;break;
 case 'PricingCard':h=txt('Команда','990 ₽ / мес.')+rowL(chip('10 мест'),chip('1 ТБ','neutral'))+jump('К планам');break;
 case 'BillingCycle':h=choiceD(['Месяц','Год'],v)+txt(v?'Оплата за год':'За месяц',v?'9 900 ₽':'990 ₽');break;
 case 'PlanComparison':h=utable(['Тариф','Места','Место на диске'],[['Базовый',1,'100 ГБ'],['Команда',10,'1 ТБ']]);break;
 case 'Testimonial':h='<div class="labQuote">«Весь проект теперь лежит в одном месте»</div>'+txt('Демо-отзыв','Дизайнер');break;
 case 'FaqList':h=faqD();break;
 case 'LeadForm':h=mailD();break;
 case 'CallToAction':h='<b>14 дней доступа</b><small>Без банковской карты</small>'+jump('Попробовать');break;
 case 'RoomCard':h=statL(cell('Гостиная','22 °C','Включено 2 устройства','sofa'));break;
 case 'FloorPlan':h=`<div class="floorD">${drawAll(homeRooms,(m,i)=>localD(i,m,homePics[i],i===v))}</div>`;break;
 case 'LightControl':h=toggle('Торшер',true,'switch','data-torch')+scaleD('Яркость',64,'%',1);break;
 case 'Thermostat':h=lineL(thermometerD(x??22),'<small>В комнате 21 °C</small>')+scaleD('Цель',x??22,' °C',16,28,'data-dial');break;
 case 'BlindControl':h=figureD('curtains')+scaleD('Открыто',50,'%');break;
 case 'OutletTile':h=smartStateD('Розетка',x??1)+txt('Мощность',(x??1)?'46 Вт':'0 Вт');break;
 case 'ClimateSensor':h=statL(cell('Воздух','22 °C','','temperature'),cell('Влага','48 %','','humidity'),cell('CO₂','610','ppm'));break;
 case 'ScenePreset':h=txt('Вечер дома',chip(v?'Активна':'Готова',v?'good':'neutral'))+localD(+!v,v?'Выйти из сцены':'Запустить','scene',!!v);break;
 case 'AutomationRule':h=toggle('После заката')+rowL(icon('graphite'),icon('right'),icon('lamp'),'Включить свет');break;
 case 'EnergyMeter':h=txt('За сутки','8,4 кВт·ч')+editSample('Столбцы');break;
 case 'ProductCard':h=figureD('cable','Кабель DAC')+lineL('<b>2 400 ₽</b>',jump('Выбрать'));break;
 case 'VariantPicker':h=choiceD(['1 м','2 м','3 м · нет'],v,2)+txt('Цена',cashL(2400+v*500));break;
 case 'RatingBreakdown':h=txt('4,8 из 5','50 оценок')+drawAll([42,6,2],(v,i)=>`<div class="spanD">${5-i} ★${bar(v*2)}${v}</div>`);break;
 case 'WishlistButton':h=localD(+!v,v?'В избранном':'В избранное','heart',!!v)+txt('Товаров',3+v);break;
 case 'MiniCart':h=txt('Кабель × 1','2 400 ₽')+txt('SFP × 1','4 200 ₽')+txt('Подытог','6 600 ₽');break;
 case 'PromoCode':h=couponD();break;
 case 'DeliveryChoice':h=choiceD(['Самовывоз','Курьер'],v)+txt(v?'Завтра':'Сегодня',v?'350 ₽':'Бесплатно');break;
 case 'PickupPoint':h=figureD('pin-map','Пункт №03')+txt('10:00–21:00','400 м')+'<small>ул. Лесная, 12</small>';break;
 case 'OrderSummary':h=txt('Товары','2 400 ₽')+txt('Скидка','−240 ₽')+txt('Доставка','350 ₽')+txt('Итого','2 510 ₽');break;
 case 'OrderTracker':h=choiceD(['Собран','В пути','Выдан'],x??1)+bar(((x??1)+1)*100/3);break;
 default:throw Error('Missing component '+n)
 }
 return `<div class="patternL domainD" data-domain="${n}">${h}</div>`
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-local]');if(!b)return;
 const root=b.closest('[data-domain]'),par=root.parentNode,ind=[...root.querySelectorAll('button')].indexOf(b);
 par.innerHTML=domainWidget(root.dataset.domain,+b.dataset.local);par.querySelectorAll('button')[ind]?.focus({preventScroll:true})
});
document.addEventListener('submit',e=>{
 const el=e.target;if(!el.dataset.formd)return;e.preventDefault();
 const val=el.querySelector('input').value.trim(),out=el.querySelector('output');
 if(el.dataset.formd==='code')out.textContent=val.toUpperCase()==='DEMO10'?'Скидка 10 % применена':'Код не найден';
 if(el.dataset.formd==='mail'){out.textContent='Готово. Это демонстрация без отправки.';el.querySelector('button').disabled=true}
 if(el.dataset.formd==='search')out.textContent=storiesD.map(v=>v[0]).filter(v=>searchMatch(v,val)).join(' · ')||'Нет совпадений';
});
document.addEventListener('input',e=>{
 const el=e.target;if(el.hasAttribute('data-torch'))el.closest('[data-domain]').querySelector('[type=range]').disabled=!el.checked;if(!el.hasAttribute('data-suffix'))return;
 el.closest('label').querySelector('output').textContent=el.value+el.dataset.suffix;
 if(el.hasAttribute('data-dial'))el.closest('[data-domain]').querySelector('.dialD').outerHTML=thermometerD(+el.value)
});


factories.DesktopShell=()=>({d:0,opened:[0,1],mode:['center','center'],menu:false,tray:false,wifi:true,brightness:82,entry:0,read:false});
renderers.DesktopShell=s=>{
 const a=s.opened[s.d],m=s.mode[s.d],inner=a===0?tabsL('file',['Проекты','Архивы','Загрузки'],s.entry)+drawAll([['Каталог.html','Заметки.txt'],['Макеты.zip','Шрифты.zip'],['Профиль.json','Цвета.json']][s.entry],(x,i)=>txt(rowL(icon('article'),x),['1,4 МБ','56 КБ'][i])):a===1?fixedProcesses()+bar(23)+'<small>Процессор · 23 %</small>':txt('Доступна версия 2.4',chip(s.read?'Прочитано':'Новое',s.read?'neutral':'good'))+act('readD','Отметить прочитанным','check','plain',s.read);
 const win=a===null?'':`<section class="appD ${m}">${lineL(rowL(icon(appGlyphs[a]),'<b>'+appsD[a]+'</b>'),rowL(...[['min','minus','Свернуть'],['max','maximize','Изменить размер'],['close','close','Закрыть окно']].map(([key,ic,label])=>act(key,'',ic,'tiny ghost',false,'aria-label="'+label+'"'))))}${inner}</section>`;
 return lineL(tabsL('desk',['Работа','Личное'],s.d),tabsL('snap',['Слева','По центру','Справа'],['lhs','center','rhs'].indexOf(m)))+`<div class="deskD"><div class="wallD" style="filter:brightness(${s.brightness}%)">${base.art}</div><div class="appsD">${win}${s.menu?`<div class="flyD">${drawAll(appsD,(v,i)=>act('open:'+i,v,appGlyphs[i]))}</div>`:''}${s.tray?`<div class="flyD trayD">${smartSwitchD('wifi','Wi-Fi',s.wifi)}${scaleD('Яркость',s.brightness,'%',25,100,'data-desklight')}${rowL(icon('battery'),'82 %')}</div>`:''}</div>${lineL(rowL(act('menu','Пуск','launcher',''),...appsD.map((v,i)=>act('open:'+i,'',appGlyphs[i],(i===a?'':'plain ')+'tiny',false,'aria-label="'+v+'"'))),act('tray','12:45',s.wifi?'wifi':'offline','ghost',false,'aria-label="Быстрые настройки"'))}</div>`
};
function smartSwitchD(key,title,on,off=false){return lineL(title,act(key,on?'Вкл.':'Выкл.','power',on?'':'plain',off,'aria-pressed="'+on+'" aria-label="'+title+'"'))}
labActions.DesktopShell=(s,a,v)=>{
 const i=s.d;s.menu=a==='menu'&&!s.menu;s.tray=(a==='tray'&&!s.tray)||['wifi','brightness'].includes(a);
 if(a==='desk')s.d=+v;
 if(a==='snap')s.mode[i]=['lhs','center','rhs'][v];
 if(a==='open')s.opened[i]=+v;
 if(a==='file')s.entry=+v;
 if(a==='readD')s.read=true;
 if(a==='wifi')s.wifi=!s.wifi;
 if(a==='max')s.mode[i]=s.mode[i]==='max'?'center':'max';
 if(a==='min'||a==='close'){s.opened[i]=null;if(a==='close')s.mode[i]='center'}
};
document.addEventListener('keydown',e=>{if(specName()==='DesktopShell'&&e.key==='Escape'&&!popup.open)doLab('dismissD')});
const salesStages=['Заявка','Предложение','Договор','Завершено'];
factories.SalesDesk=()=>({id:0,deals:['Кварц','Форма','Клевер','Вега'].map((name,i)=>({name,amount:[420000,130000,97000,361000][i],stage:[1,0,1,2][i],contact:['Ирина Волкова','Олег Миронов','Анна Котова','Илья Серов'][i],next:'',events:['Входящая заявка · сайт']}))});
renderers.SalesDesk=s=>{
 const p=s.deals[s.id],open=s.deals.filter(x=>x.stage<3),counts=salesStages.map((_,i)=>s.deals.filter(x=>x.stage>=i).length);
 return statL(cell('Открытые сделки',open.length,'Из '+s.deals.length,'handshake'),cell('В работе',cashL(open.reduce((a,b)=>a+b.amount,0)),'Сумма открытых'),cell('Завершено',counts[3],'Сделок'))+`<div class="labSplit">${boxL('Отдел продаж',listL(['Компания','Этап','Сумма'],s.deals.map((d,i)=>[pressL('deal:'+i,d.name,i===s.id,'pickL'),salesStages[d.stage],cashL(d.amount)]))+'<b>Достигли этапа</b>'+funnelD(salesStages,counts))}${boxL(p.name,txt(rowL(icon('user'),p.contact),cashL(p.amount))+tabsL('stage',salesStages,p.stage)+`<div class="labQuote">${esc(p.next||'Новый контакт не назначен')}</div>`+rowL(act('contact','Следующий контакт','event','',p.stage===3),act('done','Выполнено','check','plain',!p.next))+'<div class="ruleL"></div><b>История</b>'+drawAll(p.events,(m,i)=>txt('#'+num2(p.events.length-i),esc(m))),chip(salesStages[p.stage],'neutral'))}</div>`
};
labActions.SalesDesk=(s,a,v)=>{
 const d=s.deals[s.id];if(a==='deal')s.id=+v;
 if(a==='stage'&&d.stage!==+v){d.stage=+v;d.events.unshift('Этап · '+salesStages[d.stage]);if(d.stage===3)d.next=''}
 if(a==='contact'){
 openDialog('Следующий контакт',`<div class="labStack"><label>Тип<select id="followType"><option>Звонок</option><option>Письмо</option><option>Демонстрация</option></select></label><label>Дата и время<input type="datetime-local" value="2027-01-12T11:00" id="followDate" required></label>${act('addContact','Запланировать','check','')}</div>`);return false}
 if(a==='addContact'){if(!q('#followDate').reportValidity())return false;d.next=q('#followType').value+' · '+q('#followDate').value.replace('T',' ');d.events.unshift('План · '+d.next);popup.close()}
 if(a==='done'&&d.next){d.events.unshift('Выполнено · '+d.next);d.next=''}
};
factories.AlertConsole=()=>({id:0,filter:0,minute:0,until:[0,0,0],acked:[false,false,false]});
renderers.AlertConsole=s=>{
 const i=s.id,silent=s.until[i]>s.minute,rows=monitorListD.map((m,k)=>[pressL('alarm:'+k,m,s.id===k,'pickL'),chip(['P2','P1','?'][k],['warn','bad','neutral'][k]),s.until[k]>s.minute?'Пауза':s.acked[k]?'Принято':'Новое']).filter((_,j)=>!s.filter||s.filter===1&&j===1||s.filter===2&&s.until[j]>s.minute);
 return lineL(tabsL('filter',['Все','Критичные','Пауза'],s.filter),rowL('Тестовое время · +'+s.minute+' мин',act('tick','+30 мин','clock')))+`<div class="labSplit">${boxL('Сигналы',rows.length?listL(['Источник','Уровень','Уведомления'],rows):'Нет сигналов с таким фильтром',icon('bell'))}${boxL(monitorListD[i],lineL(chip(i===2?'Нет данных':i===1?'Критично':'Внимание',i===1?'bad':'warn'),silent?'Ещё '+(s.until[i]-s.minute)+' мин':'Оповещения активны')+(i===2?'<div class="labQuote">Источник не отвечает. Последний замер '+(4+s.minute)+' мин назад.</div>':txt(i?'Отклик · порог 180 мс':'Загрузка · порог 70 %',i?'210 мс':'82 %')+bar(i?95:82,i?'var(--badP)':'var(--warnP)'))+rowL(act('ack',s.acked[i]?'Принято':'Принять','check','',s.acked[i]),act('mute',silent?'Снять паузу':'Пауза 30 мин','bell'))+txt('Дежурный','Анна · 09–21 МСК'))}</div><div class="labSplit">${boxL('Сервис API',uptimeD()+txt('Бюджет SLO','28,08 мин'))}${boxL('Цепочка запроса',domainWidget('ServiceMap')+domainWidget('TraceWaterfall'))}</div>`
};
labActions.AlertConsole=(s,a,v)=>{if(a==='alarm')s.id=+v;if(a==='mute')s.until[s.id]=s.until[s.id]>s.minute?0:s.minute+30;if(a==='tick')s.minute+=30;if(a==='ack')s.acked[s.id]=true;if(a==='filter'){s.filter=+v;if(+v===1)s.id=1;if(+v===2)s.id=Math.max(0,s.until.findIndex(t=>t>s.minute))}};
const storiesD=[
 ['Сети без простоев','network','Сети','Второй путь стоит проверять под нагрузкой. В штатном режиме потеря связи может остаться незаметной.','Сопоставьте идентификаторы портов на каждом узле и проверьте маршрут от хоста до диска.','Запишите время переключения и сравните с предыдущим испытанием.'],
 ['Как читать график задержки','pulse','Данные','Среднее значение скрывает редкие долгие запросы. Процентиль показывает, какую задержку испытала основная часть запросов.','Выделите интервал пика и сравните его с изменением длины очереди.','Добавьте на график отметки событий из журнала.'],
 ['Что занимает место в пуле','pool','Хранение','Занятая область может включать данные, резерв и снимки. У каждого из этих слоёв своя политика освобождения места.','Для оценки доступного объёма сравните показатели физического пула и логических томов.','Вынесите долю резерва в отдельный сегмент шкалы.']];
factories.KnowledgeSite=()=>({id:null,filter:0,query:'',saved:[],section:0});
renderers.KnowledgeSite=s=>{
 const current=storiesD[s.id],ids=range(3).filter(i=>(!s.filter||s.saved.includes(i))&&searchMatch(storiesD[i][0]+' '+storiesD[i][2],s.query));
 const content=current?`<div class="storyD">${boxL(current[0],txt(current[2],'Часть '+(1+s.section)+' из 3')+bar((1+s.section)*100/3)+tabsL('part',['Введение','Метод','Вывод'],s.section)+'<p>'+current[s.section+3]+'</p>'+rowL(act('backD','К статьям','left'),act('saveD',s.saved.includes(s.id)?'Убрать из закладок':'В закладки','bookmark','')))}</div>`:
 `<form id="siteFormD" class="formD"><input type="search" aria-label="Поиск публикаций" value="${esc(s.query)}" placeholder="Поиск по журналу"><button class="uBtn">Найти</button>${act('clearD','Очистить')}</form><div class="goodsGrid">${drawAll(ids,i=>boxL('',figureD(storiesD[i][1])+lineL(storiesD[i][2],'<small>1 мин</small>')+'<h3>'+storiesD[i][0]+'</h3>'+act('read:'+i,'Читать','right','')))||'В этом разделе пока ничего нет.'}</div>`;
 return boxL('',lineL(logoD(),tabsL('filter',['Журнал','Закладки · '+s.saved.length],s.filter))+'<div class="ruleL"></div>'+content+'<div class="ruleL"></div>'+lineL('© Север · 2026','hello@example.org'))
};
labActions.KnowledgeSite=(s,a,v)=>{
 if(a==='part')s.section=+v;if(a==='read'){s.id=+v;s.section=0}
 if(a==='backD'||a==='filter')s.id=null;
 if(a==='filter')s.filter=+v;
 if(a==='clearD'){s.query='';s.filter=0}
 if(a==='saveD')s.saved=s.saved.includes(s.id)?s.saved.filter(k=>k!==s.id):[...s.saved,s.id]
};
const planNames=['Базовый','Команда','Студия'];
factories.LaunchPage=()=>({plan:1,cycle:0,submitted:false});
renderers.LaunchPage=s=>`<div class="launchPage">${lineL(rowL(icon('cloud'),'<b>Облако</b>'),act('pricing','Тарифы','down','ghost'))}<div class="heroD"><div><h2>Одно место для всей команды</h2><p>Храните файлы, обсуждайте правки и возвращайтесь к прошлым версиям.</p>${act('pricing','Выбрать тариф','down','')}</div>${base.art}</div>${gainsD()}${lineL('<h3 id="plansD" tabindex="-1">Тарифы</h3>',tabsL('cycle',['Месяц','Год · 2 месяца в подарок'],s.cycle))}<div class="plansD">${drawAll(planNames,(v,k)=>pressL('plan:'+k,`<b>${v}</b><strong>${cashL([190,990,2490][k]*(s.cycle?10:1))}</strong><span>за ${s.cycle?'год':'месяц'}</span><small>${['1 место · 100 ГБ','10 мест · 1 ТБ','30 мест · 5 ТБ'][k]}</small>`,k===s.plan,'planD'))}</div>${boxL('Заявка · '+planNames[s.plan],s.submitted?chip('Заявка проверена в макете. Отправки нет.'):`<form id="salesFormD" class="formD"><input type="email" placeholder="demo@example.org" aria-label="Рабочая почта" required><button class="uBtn">Проверить заявку</button></form>`)}${faqD()}</div>`;
labActions.LaunchPage=(s,a,v)=>{
 if(a==='pricing'){q('#plansD').scrollIntoView({block:'center'});q('#plansD').focus({preventScroll:true});return false}
 if(a==='plan'||a==='cycle'){s[a]=+v;s.submitted=false;if(a==='plan')requestAnimationFrame(()=>q('#salesFormD input')?.focus())}
};
document.addEventListener('submit',e=>{
 if(e.target.id==='siteFormD'){e.preventDefault();labs.KnowledgeSite.query=e.target.querySelector('input').value;refreshLab()}
 if(e.target.id==='salesFormD'){e.preventDefault();labs.LaunchPage.submitted=true;refreshLab()}
});


factories.SmartHome=()=>({id:0,saved:null,areas:homeRooms.map((name,i)=>({name,temp:[22,21,19][i],target:[23,21,20][i],level:[64,92,42][i],light:true,blinds:50,outlet:i===1,online:true,humidity:[45,48,54][i]}))});
renderers.SmartHome=s=>{
 const r=s.areas[s.id],off=!r.online,attr=key=>'data-home="'+key+'" '+(off?'disabled':''),watts=s.areas.reduce((sum,a)=>sum+(a.online?(a.light?a.level*.12:0)+(a.outlet?46:0):0),0);
 return lineL(rowL(act('evening','Вечер','graphite'),act('away','Никого нет','door')),rowL(act('saveScene','Сохранить сцену','save'),act('loadScene','Моя сцена','scene','',!s.saved)))+`<div class="labSplit">${boxL('Мой дом',`<div class="floorD big">${drawAll(s.areas,(v,i)=>pressL('room:'+i,icon(homePics[i])+'<b>'+v.name+'</b>'+(v.online?v.temp+' °C'+(v.light?' · '+v.level+' %':' · свет выкл.'):'Без связи'),s.id===i))}</div>`+statL(cell('Устройства','<span id="wattsD">'+Math.round(watts)+'</span> Вт','В сети','energy'),cell('За сутки','8,4 кВт·ч','Дом','meter'))+tabsL('room',homeRooms,s.id))}${boxL(r.name,lineL(thermometerD(r.target),statL(cell('Текущая',r.temp+' °C',off?'Последняя':'В комнате'),cell('Влажность',r.humidity+' %',off?'Последняя':'Сейчас')))+scaleD('Уставка',r.target,' °C',16,28,attr('target'))+'<div class="ruleL"></div>'+smartSwitchD('light',rowL(icon('lamp'),'Свет'),r.light,off)+scaleD('Яркость',r.level,'%',1,100,attr('level')+(r.light?'':' disabled'))+scaleD('Шторы открыты',r.blinds,'%',0,100,attr('blinds'))+smartSwitchD('outlet',rowL(icon('socket'),'Розетка'),r.outlet,off)+act('online',off?'Вернуть связь':'Имитировать потерю связи','wifi','ghost'),off?chip('Без связи','warn'):chip('В сети'))}</div>`
};
labActions.SmartHome=(s,a,v)=>{
 const r=s.areas[s.id];
 if(a==='room')s.id=+v;
 if(['light','outlet','online'].includes(a)&&(a==='online'||r.online))r[a]=!r[a];
 if(a==='saveScene'){s.saved=s.areas.map(({target,level,light,blinds,outlet})=>({target,level,light,blinds,outlet}));notify('Сцена сохранена для трёх комнат')}
 if(['loadScene','away','evening'].includes(a)){
  let missing=[];s.areas.forEach((v,i)=>{if(!v.online){missing.push(v.name);return}Object.assign(v,a==='loadScene'?s.saved[i]:a==='away'?{target:18,light:false,outlet:false,blinds:0}:{target:22,light:true,level:35,blinds:20})});
  notify(missing.length?'Пропущено · '+missing.join(', '):'Сцена применена в макете',!missing.length)
 }
};
document.addEventListener('input',e=>{
 const el=e.target;
 if(el.hasAttribute('data-desklight')){labs.DesktopShell.brightness=+el.value;q('.wallD').style.filter='brightness('+el.value+'%)'}
 if(!el.hasAttribute('data-home'))return;
 const s=labs.SmartHome,r=s.areas[s.id];if(!r.online)return;
 r[el.dataset.home]=+el.value;
 q('#labRoot .dialD').outerHTML=thermometerD(r.target);
 q('#wattsD').textContent=Math.round(s.areas.reduce((sum,a)=>sum+(a.online?(a.light?a.level*.12:0)+(a.outlet?46:0):0),0));
 if(el.dataset.home==='level'){const room=q('#labRoot .floorD [aria-pressed=true]');room.lastChild.textContent=r.temp+' °C · '+r.level+' %'}
});
factories.CheckoutFlow=()=>({qty:1,sku:0,delivery:0,promo:false,step:0,bad:false});
renderers.CheckoutFlow=s=>{
 const total=s.qty*[2400,2900][s.sku],discount=s.promo?total*.1:0,cost=s.delivery?350:0,sum=total-discount+cost;
 const panel=boxL('Итог заказа',txt('Товары · '+s.qty+' шт.',cashL(total))+txt('Скидка','−'+cashL(discount))+txt('Доставка',cashL(cost))+'<div class="ruleL"></div>'+txt('К оплате',cashL(sum))+(s.step?'':act('order','Создать тестовый заказ','receipt',''))+'<small>Тестовый пример. Оплата и передача заказа отключены.</small>');
 if(s.step)return `<div class="labSplit">${boxL('Заказ №241',chip(['','Принят','Собран',s.delivery?'У курьера':'В пункте выдачи','Получен'][s.step])+bar(s.step*25)+txt('Товар','DAC · '+(s.sku+1)+' м')+txt('Способ',s.delivery?'Курьер':'Самовывоз')+act(s.step===4?'again':'next',s.step===4?'Новый заказ':'Следующий этап','right',''))}${panel}</div>`;
 return `<div class="labSplit">${boxL('Кабель DAC',figureD('cable','10 Гбит/с')+rowL(act('sku:0','1 м','',!s.sku?'':'plain'),act('sku:1','2 м','',s.sku?'':'plain'),act('sku:2','3 м · нет','','plain',true))+lineL(cashL([2400,2900][s.sku]),rowL(act('decr','Убрать','minus','plain',s.qty===1),s.qty+' шт.',act('incr','Добавить','plus','plain',s.qty===8)))+'<div class="ruleL"></div>'+tabsL('delivery',['Самовывоз','Курьер'],s.delivery)+(s.delivery?'Завтра · 12:00 – 16:00':'Пункт №03 · Лесная, 12 · 10:00–21:00'))}<div class="labStack">${boxL('Промокод',s.promo?lineL(chip('DEMO10 · 10 %'),act('uncode','Убрать')):`<form class="formD" id="codeD"><input placeholder="DEMO10" aria-label="Введите код" required maxlength="24"><button class="uBtn plain">Применить</button></form>${s.bad?chip('Код не найден','warn'):''}`)}${panel}</div></div>`
};
labActions.CheckoutFlow=(s,a,v)=>{
 if(a==='delivery'||a==='sku')s[a]=+v;
 if(a==='decr'||a==='incr')s.qty=Math.min(8,Math.max(1,s.qty+(a==='decr'?-1:1)));
 if(a==='uncode')s.promo=false;
 if(a==='order'||a==='next')s.step=Math.min(4,s.step+1);
 if(a==='again')labs.CheckoutFlow=factories.CheckoutFlow()
};
document.addEventListener('submit',e=>{if(e.target.id!=='codeD')return;e.preventDefault();const s=labs.CheckoutFlow;s.promo=e.target.querySelector('input').value.trim().toUpperCase()==='DEMO10';s.bad=!s.promo;refreshLab()});

document.addEventListener('click',e=>{
 const tr=e.target.closest('#labRoot tr');if(!tr||e.target.closest('button,a,input,select'))return;
 const hit=tr.querySelector('.pickL');if(hit)doLab(hit.dataset.lab,e)
});
document.addEventListener('contextmenu',e=>{
 const tr=e.target.closest('[data-id="ObjectExplorer"] tr');const item=tr?.querySelector('[data-lab^="pick:"]');if(!item)return;
 e.preventDefault();const s=labs.ObjectExplorer,i=+item.dataset.lab.split(':')[1];s.id=i;s.view=0;refreshLab();
 openDialog(s.pools[i].name,rowL(...['Сводка','Тома','IOPS','События','Свойства'].map((m,k)=>act('tab:'+k,m))),false)
});
document.addEventListener('click',e=>{if(e.target.closest('#demoDialog [data-lab^="tab:"]'))popup.close()});

