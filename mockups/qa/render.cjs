/* Offline check of markup functions only. Does not launch a browser. */
const fs=require('node:fs'),path=require('node:path');
const root=path.dirname(__dirname),read=file=>fs.readFileSync(path.join(root,file),'utf8');
let dataBlock=read('index.html').split('<script id="data" type="application/json">')[1].split('</script>')[0];
if(process.argv[2]==='--sync'){
 const data=JSON.parse(dataBlock),reg=JSON.parse(read('components/registry.json'));
 data.groups=reg.groups;
 data.products=Object.fromEntries(reg.current.filter(r=>r.scope==='product').map(r=>[r.name,JSON.parse(read(r.file))]));
 dataBlock=JSON.stringify(data);
}
const stub={addEventListener(){},matches:false},doc={...stub,querySelector(){return stub},getElementById(){return {textContent:dataBlock}}},win={...stub,matchMedia(){return stub}};
const code=['preview','catalog','scenarios','domains','records','studio','atlas'].map(name=>read('source/'+name+'.js')).join('\n').trim().replace(/render\(\);$/,'');
const check=String.raw`
let total=0;const snippets={};
for(const key of (quick?['enterprise/light']:Object.keys(all))){
 [S,T]=key.split('/');base=pick();t=base.tokens;c=t.color;brand=styles[S];
 for(const n of allNames){
  P='item-'+n;
  const obj=products[n],card=detail(n),teaser=tile(n);
  if(!card||!teaser||/(undefined|NaN|\[object Object\])/.test(card+teaser)){
    const out=(card+teaser).match(/.{0,32}(undefined|NaN|\[object Object\]).{0,30}/g);
    throw Error(n+' · '+key+' · '+out);
  }
  if(key==='enterprise/light')snippets[obj.id]=obj.group==='scenarios'?renderers[n](labs[n]):live(n,true);
  total++;
 }
}
let checks=0;
function expect(v,m){checks++;if(!v)throw Error(m)}
notify=()=>{};
for(const [n,def] of Object.entries(factories)){
 P='item-'+n;
 const s=def(), act=(key,e={})=>{const [a,v,w]=key.split(':');labActions[n](s,a,v,w,e);const html=renderers[n](s);expect(!!html&&!/(undefined|NaN|\[object Object\])/.test(html),'Transition '+n+'/'+key)};
 switch(n){
 case 'ObjectExplorer':act('pick:3',{shiftKey:true});expect(s.checks.length===4,'range');act('view:2');act('pick:3');expect(s.pools[s.id].locked,'read only');for(let i=0;i<5;i++)act('tab:'+i);break;
 case 'EquipmentMap':act('led');act('path');expect(healthL(s,7)===0&&s.led.includes(7),'locate independent');for(let i=0;i<4;i++)act('view:'+i);act('path');expect([7,16,20,23].map(i=>healthL(s,i)).join('')==='1234','independent status');act('filter:1');act('slot:23');break;
 case 'WarehouseMap':act('select:0');for(let j=0;j<4;j++)act('take');expect(!s.qty[0]&&s.picked===4,'stock');break;
 case 'ServiceBoard':act('move:0:1');act('move:1:1');expect(s.values[1]===0,'work limit');act('undo');expect(s.values[0]===0,'undo');act('redo');expect(s.values[0]===1,'redo');break;
 case 'ResourcePlanner':act('book');expect(s.booked.length===1&&clashL(s),'occupied');act('release');expect(!clashL(s),'release');act('start:2:8');expect(clashL(s),'end');break;
 case 'AccessMatrix':act('right:0');act('apply');act('right:0');act('cancel');expect(s.base[0]===1&&s.version===2,'policy');break;
 case 'PipelineMonitor':act('select:4');act('run');expect(!s.done[4],'dependency');act('select:1');act('run');act('run');act('run');expect(s.done.every(Boolean),'pipeline');break;
 case 'DocumentReview':act('approveL');expect(!s.approved,'unresolved');act('resolve');act('section:2');act('resolve');act('approveL');expect(s.approved,'review');break;
 case 'Storefront':act('add:3');act('add:2');act('type:1');expect(s.cart[3]===0&&s.cart[2]===1,'stock guard');break;
 case 'IncidentReview':act('ack');act('close');expect(!s.closed,'ack');act('point:26');act('close');expect(s.closed,'restore');break;
 case 'DashboardStudio':act('wide:0');act('move:0:3');act('hide:1');act('undo');act('redo');expect(s.values[1].hidden&&s.values[3].wide,'layout');break;
 case 'WorkspaceStudio':act('id:1');expect(okProfile(s)&&!okProfile({...s,id:88}),'profile');break;
 case 'DesktopShell':act('desk:1');act('min');act('desk:0');expect(s.opened[0]===0&&s.opened[1]===null,'desktops');break;
 case 'SalesDesk':act('deal:1');act('stage:3');expect(s.deals[1].stage===3&&s.deals[0].stage===1,'deals');break;
 case 'AlertConsole':act('mute');expect(s.until[0]>s.minute,'silence');act('tick');expect(s.until[0]<=s.minute,'timeout');break;
 case 'KnowledgeSite':act('read:2');act('part:2');act('saveD');act('filter:1');expect(s.saved.includes(2),'bookmark');break;
 case 'LaunchPage':act('cycle:1');expect(renderers[n](s).replace(/\s/g,'').includes('9900₽'),'annual price');break;
 case 'SmartHome':act('saveScene');act('away');act('room:1');act('online');act('loadScene');expect(s.areas[0].light&&!s.areas[1].light,'partial scene');break;
 case 'CheckoutFlow':act('delivery:1');s.promo=true;expect(renderers[n](s).replace(/\s/g,'').includes('2510₽'),'price');act('order');act('next');break;
 default:{
  let d=products[n].story;if(!d)throw Error('Missing scenario test '+n);
  const old=JSON.stringify(s.rows);
  if(d.type==='slots'){act('slot:2');act('perform');expect(!s.track.length,'collision');act('slot:0')}
  if(d.type==='review'){act('perform');expect(!s.track.length,'incomplete');for(let z=0;z<3;z++)act('tick3:'+z)}
  if(d.type==='quota'){act('amount:3');act('perform');expect(!s.track.length,'overspend');act('amount:2')}
  if(d.type==='watch'){act('perform');expect(!s.track.length,'equal');act('cut:-1')}
  act('perform');expect(s.track.length===1,'commit '+n);expect(s.rows[1].p===1,'isolation');act('revert3');expect(!s.track.length&&JSON.stringify(s.rows)===old,'restore '+n);break;
 }
 }
}
expect(pack3.length===1800&&core3.length===700,'core split');
expect(new Set(allNames).size===2579&&groupList3.length===60,'size');
for(let [id,g] of groupList3){
 expect(g.items.length===30,'thirty '+id);
 for(const name of g.items){
  let o=products[name],s=fresh3(),before=compose3(o,s);
  runDomain3(o,s,'i',1);runDomain3(o,s,'set',2);
  let html=compose3(o,s);
  expect(!!before&&!!html&&!/(undefined|NaN|\[object Object\])/.test(html),'composition '+name);
 }
}
for(let n of groups.charts.items){
 let o=products[n];if(!o.recipe)continue;
 for(let t=0;t<3;t++){
 let g=graph3(o.recipe[0],o.recipe[1],t);expect(!/NaN|undefined|Infinity|<rect [^>]*(height|width)="-/.test(g),'plot geometry '+n)}
}
const test3=state3('FilterBuilder');
expect(fetch3(test3,'FilterBuilder').length===9,'operator >=');test3.rule[0].op=1;
expect(fetch3(test3,'FilterBuilder').length===3,'operator <=');
test3.rule.push({key:1,op:0,num:82});expect(fetch3(test3,'FilterBuilder').length===1,'and');
test3.or=1;expect(fetch3(test3,'FilterBuilder').length===7,'or');
expect(slice3(test3,'owner').flat().length===7,'groups');
test3.rule=[];test3.query='PR-412';expect(fetch3(test3,'DataGrid')[0].name==='Обновление сайта','search by id');
test3.query='';test3.sort=3;expect(fetch3(test3,'DataGrid')[0].amount===88000,'sort');
for(let k=0;k<4;k++)expect(fetch3(state3('DataGrid',k),'DataGrid').length===12,'data source '+k);
for(let n of groups.data.items){
 let s=state3(n);s.query='%empty';let view=collection3(s,n,true);
 expect(!/NaN|undefined|Infinity/.test(view),'empty '+n)
}

return {total,snippets,checks,fixtures:Object.fromEntries(Object.entries(factories).map(([k,f])=>[products[k].id,f()]))};

`;
const report=Function('document','window','quick',code+'\n'+check)(doc,win,!!process.argv[2]);
if(process.argv[2]==='--sync'){
 for(const [id,value] of Object.entries(report.snippets)){
  if(!/^[a-z0-9-]+$/.test(id))throw Error(id);
  const target=path.join(root,'components',id);
  const {name}=JSON.parse(read('components/'+id+'/spec.json'));
  fs.writeFileSync(path.join(target,'sample.html'),'<!-- '+name+' | enterprise/light | regular | DOM fragment | open index.html for the working mockup -->\n'+value+'\n');
  if(report.fixtures[id])fs.writeFileSync(path.join(target,'fixture.json'),JSON.stringify(report.fixtures[id],null,2)+'\n');
 }
 console.log('Updated snapshots and fixtures')
}
else if(process.argv[2]==='--emit')console.log(JSON.stringify(report.snippets));
else if(process.argv[2]==='--fixtures')console.log(JSON.stringify(report.fixtures));
else console.log('OK | '+report.checks+' checks of transitions | '+report.total+' pairs of detail page and gallery tile | '+Object.keys(report.snippets).length+' unique names');

