'use strict';
if(sessionStorage.getItem('niksar-demo')!=='1')location.replace('./index.html');
else {
window.addEventListener('pageshow',()=>{if(!sessionStorage.getItem('niksar-demo')||JSON.stringify(profile)!==(sessionStorage.getItem('niksar-profile')||'null'))location.replace('./index.html')});
const $=q=>document.querySelector(q), dlg=$('dialog');
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ico=n=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+glyphs[n]+'</svg>';
const btn=(a,t,i='',cls='')=>'<button type="button" class="'+cls+'" data-a="'+esc(a)+'" aria-label="'+esc(t)+'">'+(i?ico(i):'')+(cls.includes('icon')?'':esc(t))+'</button>';
const rub=x=>Math.round(x).toLocaleString('ru-RU')+' ₽',sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
function date(n=0){let d=new Date();d.setDate(d.getDate()-n);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
const short=d=>d.split('-').reverse().slice(0,2).join('.');
const locations=['Основной','Витрина'],groups=['Компьютеры','Мебель','Канцтовары','Радиодетали'],pay=['Карта','Наличные','Перевод','В долг','Дилер','Бонус','Перемещение товаров'],statuses=['Завершён','В работе','Резерв','Отменён','Сборка'],types=['Частник','Компания','Дилер','Архив'];
const sections={
 home:['Обзор','layout-dashboard'],sales:['Продажи','shopping-bag'],orders:['Заказы','clipboard-list'],clients:['Клиенты','users'],
 products:['Товары','package'],units:['Экземпляры','boxes'],cats:['Категории','layers'],supply:['Поступления','truck'],vendors:['Поставщики','factory'],moves:['Перемещения','arrow-left-right'],
 cash:['Касса','wallet'],bank:['Перечисления','credit-card'],debts:['Задолженности','hand-coins'],
 reports:['Аналитика','chart-no-axes-combined'],team:['Сотрудники','contact'],log:['История действий','history'],feedback:['Отзывы','messages-square'],settings:['Настройки','settings']};
const titles={products:'Товар',clients:'Клиент',cats:'Категория',supply:'Поступление',vendors:'Поставщик',moves:'Перемещение',cash:'Операция',bank:'Перечисление',team:'Сотрудник',feedback:'Отзыв',orders:'Заказ',sales:'Продажа'};
const createNames={products:'Добавить товар',clients:'Добавить клиента',cats:'Новая категория',supply:'Новое поступление',vendors:'Новый поставщик',moves:'Переместить товар',cash:'Новая операция',bank:'Новое перечисление',team:'Добавить сотрудника',feedback:'Добавить отзыв',orders:'Новый заказ',sales:'Новая продажа'};
function seed(){
 const cats=groups.map((name,i)=>({name,id:i+1})),products=[
 ['Ноутбук Nova 14',1,64990],['Монитор Vision 27″',1,21990],['Кресло Line Pro',2,15900],['Бумага А4, 500 листов',3,590],['SSD Vector 1 ТБ',1,7690],['Стол Forma',2,18200],['Блок питания 12 В',4,1250],['Набор маркеров',3,480],['Клавиатура Air',1,4490],['Паяльная станция Mini',4,5800],['Стеллаж Loft',2,11200],['Мышь Silent',1,2190]
 ].map(([name,cat,price],i)=>({id:i+1,name,cat,price,cost:Math.round(price*.69),sku:'NK-'+(1050+i),a:i===4?2:24+i,b:i===4?1:6+i}));
 const clients=['Алина Мирова','ООО «Маяк Демо»','Тимур Орлов','Студия «Контур»','Денис Летний','ИП Пример','Мария Светлова','Илья Озёрный'].map((name,i)=>({id:i+1,name,type:types[[0,1,0,1,0,2,0,0][i]],phone:'',email:'',address:'',discount:0}));
 const team=['Хамзат','София','Марк'].map((name,i)=>({id:i+1,name,role:['Администратор','Продавец','Кладовщик'][i]}));
 let r=108,rand=n=>Math.floor((r=r*16807%2147483647)/2147483647*n),orders=[];
 for(let day=59;day>=0;day--){
 const count=3+rand(7)+(day<7?2:0);
 for(let i=0;i<count;i++){
 let p=products[rand(products.length)],q=1+rand(2),status=day===0&&i===count-2?1:day===0&&i===count-3?2:rand(12)<10?0:1+rand(3);
 orders.unshift({id:3100+orders.length,date:date(day),client:1+rand(8),seller:1+rand(2),status:statuses[status],payment:pay[rand(12)===0?3:rand(3)],wh:locations[0],items:[{product:p.id,qty:q,price:p.price,cost:p.cost}],total:p.price*q})
 }}
 const vendors=['Север Демо','Техно Пример','Линия Тест'].map((name,i)=>({name,id:i+1,phone:'',note:''}));
 return {cats,products,clients,orders,team,vendors,store:'Никсар',limit:5,role:'Администратор',
 supply:products.slice(0,6).map((p,i)=>({id:210-i,date:date(i+1),vendor:i%3+1,product:p.id,qty:12,wh:locations[0],total:p.cost*12})),
 moves:[{id:1,date:date(1),product:2,qty:4,from:locations[0],to:locations[1]}],
 cash:[{id:1,date:date(),name:'Доставка',kind:'Расход',total:1200}],bank:[{id:1,date:date(1),name:'Оплата аренды',kind:'Расход',total:18000}],
 feedback:[{id:1,date:date(),name:'Добавить фильтр по бренду',type:'Предложение'}],log:[{id:1,date:date(),name:'Создан демонстрационный магазин',user:'Хамзат'}]};
}
const profile=JSON.parse(sessionStorage.getItem('niksar-profile')||'null');
const key=profile?'niksar-demo-employee-'+profile.uid:'niksar-v3';let db=JSON.parse(localStorage.getItem(key)||'null')||seed();
const find=(k,id)=>db[k].find(o=>o.id===Number(id)),nameOf=(k,id)=>find(k,id)?.name||'—',next=k=>Math.max(0,...db[k].map(o=>o.id))+1;
function applyProfile(){
 if(!profile)return db.team.find(m=>m.id===1);
 db.role=profile.role;
 db.store=profile.store;
 let self=db.team.find(m=>m.uid===profile.uid);
 if(!self)self=add('team',{});
 Object.assign(self,profile);return self
}
let current=applyProfile();
let supplyVendorFilter='',quarterFilter='',customerFilter='',minAmount='',maxAmount='',warehouseFilter='',fromDate='',toDate='',sellerFilter='',page='home',period=7,filter='',query='',sort=-1,dir=1,offset=0,rows=[],columns=[],visible=[],cart=[],timer;
function toast(t){$('#toast').textContent=t;$('#toast').className='show';clearTimeout(timer);timer=setTimeout(()=>$('#toast').className='',3000)}
function persist(msg){
 db.log.unshift({id:next('log'),date:date(),name:msg,user:current.name+' · '+db.role});
 try{localStorage.setItem(key,JSON.stringify(db))}catch{toast('Не удалось сохранить данные в браузере');return}
 dlg.close();draw();toast(msg)
}
const done=o=>o.status===statuses[0],profit=o=>o.total-sum(o.items,i=>i.cost*i.qty);
const balance=id=>sum(db.orders.filter(o=>done(o)&&o.client===id&&o.payment===pay[3]),o=>o.total)-sum(db.cash.filter(o=>o.client===id),o=>o.total);
const stock=p=>p.a+p.b,low=()=>db.products.filter(p=>stock(p)<=db.limit);
// Demo visibility only. The public mock store is not a trusted data source.
const financial=()=>db.role!=='Продавец'||profile?.finance===true;
const allowed=k=>financial()||!['home','reports','cash','bank','debts','log'].includes(k);
function can(k){if(!allowed(k))return false;if(profile&&k==='team')return false;return db.role==='Администратор'||(db.role==='Продавец'?['sales','orders','clients','feedback']:['products','moves','supply','cats','vendors','feedback']).includes(k)}
function shell(){
 $('aside').innerHTML='<div class="brand"><svg viewBox="0 0 42 38"><path fill="#315fea" d="M1 34 13 4h9L10 34zm19 0L32 4h9L29 34z"/><path fill="#143caa" d="M13 4h9l7 30h-9z"/></svg>Никсар</div><nav>'+Object.entries(sections).filter(([k])=>allowed(k)).map(([k,[t,i]])=>({products:'<small>Склад</small>',cash:'<small>Финансы</small>',reports:'<small>Управление</small>'}[k]||'')+btn('nav:'+k,t,i,k===page?'active':'')).join('')+'</nav><button class="profile" data-a="nav:settings"><b class="avatar">' +esc(current.name.slice(0,1).toUpperCase())+'</b><span>'+esc(current.name)+'<em>'+esc(db.role)+'</em></span>'+ico('chevron-right')+'</button>';
 $('header').innerHTML=btn('menu','Меню','menu','icon burger')+'<button class="search" data-a="search">'+ico('search')+'Поиск по магазину<kbd>⌘ K</kbd></button><div class="spacer"></div><span class="demo">Демо</span>'+btn('alerts','Уведомления','bell','icon bell'+(low().length?' dot':''))+btn('nav:settings',db.store,'store','store')+btn('exit','Выйти','log-out','icon');
}
function navigate(k){if(!allowed(k))return;page=k;supplyVendorFilter=quarterFilter=customerFilter=minAmount=maxAmount=warehouseFilter=fromDate=toDate=sellerFilter=filter=query='';sort=-1;offset=0;document.body.classList.remove('open');dlg.close();draw();window.scrollTo(0,0)}
function draw(){
 if(!allowed(page))page='sales';
 shell();document.title='Никсар · '+sections[page][0];
 let dash=['home','reports'].includes(page),k=dash?'sales':page;
 $('#view').innerHTML='<div class="heading"><h1>'+sections[page][0]+'</h1><div class="tools">'+(dash?'<label class="period">'+ico('calendar-days')+'<select aria-label="Период" id="period">'+[1,7,14,30].map(n=>'<option value="'+n+'" '+(n===period?'selected':'')+'>'+(n===1?'Сегодня':'Последние '+n+' дней')+'</option>').join('')+'</select></label>':'')+(can(k)&&titles[k]?k==='clients'?btn('new:clients','Подробная карточка','contact','outline'):btn('new:'+k,createNames[k],'plus','primary'):'')+'</div></div><div id="body"></div>';
 if(dash){$('#period').onchange=e=>{period=+e.target.value;draw()};dashboard()}else if(page==='settings')settings();else {listing();if(page==='clients'&&can('clients'))clientEntry()}
}
function line(a,w,h,max,color,id,area=true){
 const pts=a.map((v,i)=>[i*w/(a.length-1),h-v*h/(max||1)]);
 let path='M0 '+pts[0][1];pts.slice(1).forEach(([x,y],i)=>{let mid=(x+pts[i][0])/2;path+=' C'+mid+' '+pts[i][1]+' '+mid+' '+y+' '+x+' '+y});
 return '<defs><linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+color+'" stop-opacity=".2"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></linearGradient></defs>'+(area?'<path d="'+path+' L'+w+' '+h+'H0Z" fill="url(#'+id+')"/>':'')+'<path d="'+path+'" stroke="'+color+'" stroke-width="'+(area?2.7:2)+'" vector-effect="non-scaling-stroke" fill="none" '+(!area?'stroke-dasharray="6 5"':'')+'/>'
}
const colors=['#3565ef','#12b69a','#935bea','#f69a41'];
function dashboard(){
 if(!financial())return;
 const days=Array.from({length:period*2},(_,i)=>date(period*2-i-1)),sets=days.map(d=>db.orders.filter(o=>o.date===d&&done(o))),curr=sets.slice(period).flat(),prev=sets.slice(0,period).flat();
 const metrics=[a=>sum(a,o=>o.total),a=>sum(a,profit),a=>a.length,a=>sum(a,o=>o.total)/(a.length||1)];
 let cards=['Выручка','Валовая прибыль','Продажи','Средний чек'].map((t,i)=>{
 let f=metrics[i],v=f(curr),old=f(prev),diff=old?Math.round((v-old)/Math.abs(old)*1000)/10:null,a=sets.slice(-Math.max(period,2)).map(f);
 return '<article style="--accent:'+colors[i]+'"><div class="metric"><i>'+ico(['wallet','trending-up','shopping-bag','receipt-text'][i])+'</i>'+t+'</div><strong>'+(i===2?v:rub(v))+'</strong><div class="trend"><span class="tag '+(diff<0?'red':'green')+'" title="К предыдущему периоду">'+(diff===null?'—':ico(diff<0?'arrow-down-right':'arrow-up-right')+Math.abs(diff)+'%')+'</span><svg viewBox="0 0 96 32" preserveAspectRatio="none">'+line(a,96,31,Math.max(...a),colors[i],'m'+i)+'</svg></div></article>'
 }).join('');
 let now=sets.slice(period).map(metrics[0]),before=sets.slice(0,period).map(metrics[0]);
 if(period===1){now=[0,...now];before=[0,...before]}
 const step=Math.max(1000,Math.ceil(Math.max(...now,...before)/40000)*10000),max=step*4;
 const chart='<article class="chart"><h2>Динамика выручки</h2><div class="legend"><span>Текущий период</span><span>Предыдущий</span></div><div class="plot">'+[4,3,2,1,0].map(n=>'<div style="top:'+(4-n)*25+'%"><em>'+(n?n*step/1000+' тыс.':'0')+'</em></div>').join('')+'<svg viewBox="0 0 600 200" preserveAspectRatio="none">'+line(before,600,200,max,'#a2b7f9','old',false)+line(now,600,200,max,colors[0],'now')+'</svg>'+now.map((v,i)=>'<span style="left:'+100*i/(now.length-1)+'%;top:'+100*(1-v/max)+'%" title="'+rub(v)+' · ранее '+rub(before[i])+'"></span>').join('')+'</div><div class="axis">'+(period===1?'Сегодня':days.slice(period).filter((d,i)=>i%Math.ceil(period/7)===0||i===period-1&&period===30).map(d=>'<em>'+short(d)+'</em>').join(''))+'</div></article>';
 let parts=pay.map(p=>sum(curr.filter(o=>o.payment===p),o=>o.total)),start=0;
 let ring=parts.map((v,i)=>{let from=start;start+=100*v/(metrics[0](curr)||1);return colors[i]+' '+from+'% '+start+'%'}).join(',');
 let breakdown='<article class="breakdown"><h2>Способы оплаты</h2><div class="ring" style="background:conic-gradient('+(start?ring:'#e6eaf2')+')"><div><strong>'+curr.length+'</strong><em>Продажи</em></div></div>'+parts.map((v,i)=>'<div class="part"><i style="background:'+colors[i]+'"></i>'+pay[i]+'<b>'+rub(v)+'</b></div>').join('')+'</article>';
 $('#body').innerHTML='<div class="cards">'+cards+'</div><div class="graphs">'+chart+breakdown+'</div><article class="panel"><div class="bar"><h2>'+(page==='home'?'Последние заказы':'Продажи по товарам')+'</h2>'+btn(page==='home'?'nav:orders':'export',page==='home'?'Все заказы →':'Скачать CSV','','link')+'</div><div id="grid"></div></article>';
 if(page==='home'){columns=['Заказ','Дата','Клиент','Статус','Оплата','Сумма'];rows=db.orders.slice(0,6).map(orderRow)}
 else{columns=['Товар','Количество','Выручка','Валовая прибыль'];rows=db.products.map(p=>{const a=curr.flatMap(o=>o.items).filter(i=>i.product===p.id);return row('products',p,[p.name,sum(a,i=>i.qty),rub(sum(a,i=>i.qty*i.price-(i.lineDiscount||0))),rub(sum(a,i=>i.qty*(i.price-i.cost)-(i.lineDiscount||0)))])}).sort((a,b)=>b.cells[1]-a.cells[1])}
 grid()
}
function row(k,o,cells,tag=''){return {k,id:o.id,cells,tag}}
function orderRow(o){return row('orders',o,['№ '+o.id,o.date,nameOf('clients',o.client),o.status,o.payment,rub(o.total)],o.status)}
const badge=t=>'<span class="tag '+({'Завершён':'green','В работе':'blue','Отменён':'red','Резерв':'gold','Мало':'red','В наличии':'green','Расход':'red','Приход':'green'}[t]||'blue')+'">'+esc(t)+'</span>';
function listing(){
 let k=page,opts=[],data=db[k]||[];
 switch(k){
 case 'orders':case 'sales':
 columns=['Заказ','Дата','Клиент','Статус','Оплата','Сумма','Продавец'];
 opts=k==='orders'?statuses:pay;
 rows=db.orders.filter(o=>k==='orders'||done(o)).map(o=>{let r=orderRow(o);r.cells.push(nameOf('team',o.seller));r.group=k==='orders'?o.status:o.payment;return r});break;
 case 'units':
 columns=['Код','Товар','Артикул','Склад','Статус','Заказ'];opts=['В наличии','Резерв','Продан',...locations];
 rows=inventory().map(u=>row(k,{id:u.code},[u.code,u.p.name,u.p.sku,u.wh,u.state,u.order||'—'],u.state));break;
 case 'products':
 columns=['Наименование','Артикул','Категория','Основной','Витрина','Цена','Остаток'];opts=['Мало','В наличии',...db.cats.map(c=>c.name)];
 rows=data.map(p=>{let tag=stock(p)<=db.limit?'Мало':'В наличии';return {...row(k,p,[p.name,p.sku,nameOf('cats',p.cat),p.a,p.b,rub(p.price),tag],tag),codes:[...p.bins.a,...p.bins.b]}});break;
 case 'cats':columns=['Категория','Наименований','Всего единиц'];rows=data.map(c=>{let a=db.products.filter(p=>p.cat===c.id);return row(k,c,[c.name,a.length,sum(a,stock)])});break;
 case 'clients':case 'debts':
 opts=types;columns=['Клиент','Тип','Телефон','Скидка','Долг'];rows=db.clients.filter(c=>k==='clients'||balance(c.id)>0).map(c=>row('clients',c,[c.name,c.type,c.phone||'—',c.discount+'%',rub(balance(c.id))],c.type));break;
 case 'supply':columns=['№','Дата','Поставщик','Товар','Шт.','Склад','Сумма'];opts=locations;rows=data.map(o=>row(k,o,[o.id,o.date,nameOf('vendors',o.vendor),nameOf('products',o.product),o.qty,o.wh,rub(o.total)]));break;
 case 'moves':columns=['Товар','Дата','Откуда','Куда','Шт.'];rows=data.map(o=>row(k,o,[nameOf('products',o.product),o.date,o.from,o.to,o.qty]));break;
 case 'vendors':columns=['Поставщик','Телефон','Комментарий','Поставки'];rows=data.map(o=>row(k,o,[o.name,o.phone||'—',o.note||'—',rub(sum(db.supply.filter(t=>t.vendor===o.id),t=>t.total))]));break;
 case 'bank':case 'cash':
 columns=['Назначение','Дата','Тип','Сумма'];opts=['Приход','Расход'];
 rows=data.map(o=>row(k,o,[o.name,o.date,o.kind,rub(o.total)],o.kind));
 if(k==='cash')rows.push(...db.orders.filter(o=>done(o)&&o.payment===pay[1]).map(o=>row('orders',o,['Заказ № '+o.id,o.date,'Приход',rub(o.total)],'Приход')));
 if(k==='bank')rows.push(...db.orders.filter(o=>done(o)&&o.payment===pay[2]).map(o=>row('orders',o,['Заказ № '+o.id,o.date,'Приход',rub(o.total)],'Приход')));
 rows.sort((a,b)=>b.cells[1].localeCompare(a.cells[1]));break;
 case 'team':
 columns=['Имя','Логин','Роль','Вход'];
 if(can('team'))columns.push('Цены и аналитика');
 rows=data.map(o=>{
  const cells=[o.name,o.login||(o.id===1&&!profile?'khamzat':'—'),o.role,o.token?'Ссылка готова':o===current?'Ваш профиль':'—'];
  if(can('team'))cells.push(o.role!=='Продавец'||o.finance===true?'Доступны':'Скрыты');
  return row(k,o,cells,o.role)
 });break;
 case 'log':columns=['Событие','Дата','Сотрудник'];rows=data.map(o=>row(k,o,[o.name,o.date,o.user]));break;
 case 'feedback':columns=['Сообщение','Дата','Тип'];rows=data.map(o=>row(k,o,[o.name,o.date,o.type],o.type));break
 }
 if(!financial()){
  const hidden=new Set(['Цена','Сумма','Скидка','Долг','Поставки']);
  const keep=(_,i)=>!hidden.has(columns[i]);
  for(const r of rows)r.cells=r.cells.filter(keep);
  columns=columns.filter(keep)
 }
 $('#body').innerHTML='<article class="panel"><div class="bar"><input id="query" placeholder="Поиск по таблице" aria-label="Поиск по таблице" value="'+esc(query)+'">'+(opts.length?'<select id="filter" aria-label="Фильтр"><option value="">Все</option>'+options(opts,filter)+'</select>':'')+(['orders','sales','cash','bank','supply','moves'].includes(k)?'<label>С <input type="date" id="fromDate" value="'+fromDate+'"></label><label>По <input type="date" id="toDate" value="'+toDate+'"></label>':'')+(['orders','sales'].includes(k)?'<select id="sellerFilter" aria-label="Продавец"><option value="">Все продавцы</option>'+options(db.team,sellerFilter)+'</select>':'')+(['orders','sales'].includes(k)?'<select id="customerFilter" aria-label="Покупатель"><option value="">Все покупатели</option>'+options(db.clients,customerFilter)+'</select>':'')+(['orders','sales'].includes(k)&&financial()?'<input id="minAmount" type="number" min="0" placeholder="Сумма от" aria-label="Сумма от" value="'+esc(minAmount)+'"><input id="maxAmount" type="number" min="0" placeholder="Сумма до" aria-label="Сумма до" value="'+esc(maxAmount)+'">':'')+(k==='products'?'<select id="warehouseFilter" aria-label="Склад"><option value="">Все склады</option>'+options(locations,warehouseFilter)+'</select>':'')+(k==='supply'?'<select id="supplyVendorFilter" aria-label="Поставщик"><option value="">Все поставщики</option>'+options(db.vendors,supplyVendorFilter)+'</select><select id="warehouseFilter" aria-label="Склад"><option value="">Все склады</option>'+options(locations,warehouseFilter)+'</select>':'')+(k==='bank'?'<select id="quarterFilter" aria-label="Квартал"><option value="">Все кварталы</option>'+options(['1','2','3','4'],quarterFilter)+'</select>':'')+(financial()?btn('export','Скачать CSV','download','outline'):'')+'</div><div id="grid"></div></article>';
 if($('#fromDate')){
 $('#fromDate').onchange=e=>{fromDate=e.target.value;offset=0;grid()};
 $('#toDate').onchange=e=>{toDate=e.target.value;offset=0;grid()};
 }
 for(const [id,set] of [['supplyVendorFilter',v=>supplyVendorFilter=v],['quarterFilter',v=>quarterFilter=v],['customerFilter',v=>customerFilter=v],['minAmount',v=>minAmount=v],['maxAmount',v=>maxAmount=v],['warehouseFilter',v=>warehouseFilter=v]])if($('#'+id))$('#'+id).oninput=e=>{set(e.target.value);offset=0;grid()};
 if($('#sellerFilter'))$('#sellerFilter').onchange=e=>{sellerFilter=e.target.value;offset=0;grid()};
 $('#query').oninput=e=>{query=e.target.value;offset=0;grid()};
 if($('#filter'))$('#filter').onchange=e=>{filter=e.target.value;offset=0;grid()};grid()
}
const num=v=>Number(String(v).replace(/[^\d.-]/g,''));
function grid(){
 visible=rows.filter(r=>(!supplyVendorFilter||find('supply',r.id)?.vendor===+supplyVendorFilter)&&(!quarterFilter||Math.ceil(Number(r.cells[1].slice(5,7))/3)===Number(quarterFilter))&&(!customerFilter||find('orders',r.id)?.client===+customerFilter)&&(!minAmount||find('orders',r.id)?.total>=+minAmount)&&(!maxAmount||find('orders',r.id)?.total<=+maxAmount)&&(!warehouseFilter||(page==='supply'?find('supply',r.id)?.wh===warehouseFilter:find('products',r.id)?.[stockKey(warehouseFilter)]>0))&&(!fromDate||r.cells[1]>=fromDate)&&(!toDate||r.cells[1]<=toDate)&&(!sellerFilter||find('orders',r.id)?.seller===+sellerFilter)&&(!filter||(r.group?r.group===filter:r.cells.includes(filter)))&&(r.cells.join(' ')+' '+(r.codes||[]).join(' ')).toLowerCase().includes(query.trim().toLowerCase()));
 if(sort>=0)visible.sort((a,b)=>{let x=a.cells[sort],y=b.cells[sort];return dir*(String(x).endsWith('₽')?num(x)-num(y):String(x).localeCompare(String(y),'ru',{numeric:true}))});
 if(offset>=visible.length)offset=0;
 let foot=['home','reports'].includes(page)?'':'<div class="bar foot">Записей '+visible.length+' '+(financial()&&['sales','orders','debts','cash','bank','supply'].includes(page)?' · '+rub(sum(visible,r=>(r.tag==='Расход'?-1:1)*num(r.cells[columns.indexOf(page==='debts'?'Долг':'Сумма')]))):'')+'<div class="spacer"></div>'+(offset?btn('prev','Назад'):'')+(visible.length>12?(offset/12+1)+' / '+Math.ceil(visible.length/12):'')+(visible.length>offset+12?btn('next','Далее'):'')+'</div>';
 $('#grid').innerHTML='<div class="scroll"><table><thead><tr>'+columns.map((t,i)=>'<th>'+btn('sort:'+i,t+(sort===i?(dir===1?' ↑':' ↓'):''))+'</th>').join('')+'<th></th></tr></thead><tbody>'+visible.slice(offset,offset+12).map(r=>'<tr data-a="show:'+r.k+':'+r.id+'">'+r.cells.map((v,i)=>'<td>'+(r.tag&&v===r.tag?badge(v):/^\d{4}-\d\d-\d\d$/.test(v)?v.split('-').reverse().join('.'):esc(v))+'</td>').join('')+'<td><div class="rowActions">'+(financial()&&page==='sales'?btn('xlsx:'+r.id,'Excel','download','link'):'')+btn('show:'+r.k+':'+r.id,'Подробнее','chevron-right','icon')+'</div></td></tr>').join('')+'</tbody></table></div>'+(visible.length?'':'<p class="empty">Ничего не найдено</p>')+foot
}
function options(arr,v){return arr.map(x=>{let id=x.id??x;return '<option value="'+esc(id)+'" '+(String(id)===String(v)?'selected':'')+'>'+esc(x.name??x)+'</option>'}).join('')}
function field(n,t,v='',type='text',extra=''){
 return '<label>'+esc(t)+(Array.isArray(type)?'<select required name="'+n+'">'+options(type,v)+'</select>':'<input name="'+n+'" type="'+type+'" value="'+esc(v)+'" '+(type==='number'?'min="0" max="99999999"':'maxlength="120"')+' '+(extra.includes('optional')?'':'required')+' '+extra+'>')+'</label>'
}
function modal(title,html,submit,label='Сохранить'){
 dlg.innerHTML='<div class="bar"><h2>'+esc(title)+'</h2>'+btn('close','Закрыть','x','icon')+'</div>'+(submit?'<form>'+html+'<p class="error" role="alert"></p><button class="primary">'+label+'</button></form>':html);
 if(submit)$('dialog form').onsubmit=e=>{e.preventDefault();let obj=Object.fromEntries(new FormData(e.target));for(let key in obj)obj[key]=obj[key].trim();if([...e.target.querySelectorAll('input[required]')].some(f=>!f.value.trim()))return error('Заполните обязательные поля');submit(obj)};
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
function error(msg){$('.error').textContent=msg}
function add(k,o){o.id=next(k);db[k].unshift(o);return o}
const stockKey=w=>w===locations[0]?'a':'b';
function inviteLink(member){
 const url=new URL('./index.html?v=rights1',location.href);
 url.hash='staff='+member.token;
 return url.href
}
function editMember(id){
 const member=find('team',id)||{};
 const owner=member.id===1;
 const fields=field('name','Имя сотрудника',member.name)+field('role','Роль',member.role||'Продавец',DemoAccess.roles);
 if(owner){
  modal('Профиль владельца',field('name','Имя',member.name)+'<p>Вход владельца остаётся прежним.</p>',a=>{
   member.name=a.name;persist('Обновлён профиль владельца')
  });return
 }
 const explanation=member.token?'Для новой ссылки заново укажите пароль. Старая ссылка продолжит работать со старыми данными.':'Откройте ссылку на устройстве сотрудника. У каждого браузера отдельные демоданные.';
 modal(id?'Настроить вход':'Добавить сотрудника',fields+
 '<label class="financeChoice"><input name="finance" type="checkbox" '+(member.finance===true?'checked':'')+'><span>Показывать цены и аналитику<em>Включает суммы продаж, прибыль, кассу, долги и выгрузки.</em></span></label>'+
 '<label>Логин<input name="username" required maxlength="48" autocomplete="off" autocapitalize="off" value="'+esc(member.login)+'" placeholder="Например, seller01"></label>'+
 '<label>Демопароль<input name="password" type="password" autocomplete="new-password" minlength="8" maxlength="128" required placeholder="От 8 символов"></label>'+
 '<label>Повторите пароль<input name="repeat" type="password" autocomplete="new-password" required maxlength="128"></label>'+
 '<em>Используйте отдельный тестовый пароль. '+explanation+'</em>',async a=>{
  const form=$('dialog form'),submit=form.querySelector('button.primary');
  const login=DemoAccess.normalize(a.username);
  if(!/^[\p{L}\p{N}_.-]{2,48}$/u.test(login))return error('Логин от 2 символов. Допустимы буквы, цифры, точка, дефис и подчёркивание.');
  if(login==='khamzat'||db.team.some(m=>m.id!==member.id&&m.login===login))return error('Логин уже занят');
  const password=form.elements.password.value;
  if(password!==form.elements.repeat.value)return error('Пароли не совпадают');
  submit.disabled=true;submit.textContent='Создаём ссылку…';
  try{
   const uid=member.uid||crypto.randomUUID();
   const finance=a.role==='Продавец'&&a.finance==='on';
   const token=await DemoAccess.create({uid,login,name:a.name,role:a.role,store:db.store,finance},password);
   if(!form.isConnected||!dlg.open)return;
   const data={name:a.name,role:a.role,login,uid,token,finance};
   const saved=id?Object.assign(member,data):add('team',data);
   clearClientFilters();
   persist('Подготовлен вход · '+a.name);
   if(!dlg.open)details('team',saved.id)
  }catch{
   if(form.isConnected){error('Не удалось создать ссылку. Проверьте, что сайт открыт по HTTPS.');submit.disabled=false;submit.textContent='Создать ссылку'}
  }
 },'Создать ссылку');
 const role=$('dialog [name=role]'),choice=$('.financeChoice');
 role.onchange=()=>{choice.hidden=role.value!=='Продавец';choice.querySelector('input').disabled=choice.hidden};
 role.onchange()
}
function edit(k,id){
 if(!can(k))return;
 if(k==='team')return editMember(id);
 let o=id?find(k,id):k==='clients'?{name:$('#clientName')?.value.trim()||''}:{},html='',f=(n,t,type='text',extra='',def='')=>html+=field(n,t,o[n]??def,type,extra);
 if(['orders','sales'].includes(k))return checkout(k);
 if(['products','clients','cats','vendors','team','feedback','bank','cash'].includes(k))f('name',k==='clients'?'Имя клиента или название компании':k==='feedback'?'Сообщение':['cash','bank'].includes(k)?'Назначение':'Название или имя');
 if(k==='products'){f('sku','Артикул');f('cat','Категория',db.cats);f('price','Цена, ₽','number');f('cost','Себестоимость, ₽','number');if(!id){f('a','Основной склад','number','',0);f('b','Витрина','number','',0)}}
 if(k==='clients'){f('type','Тип клиента',types);if(financial())f('discount','Скидка, %','number','',0);f('email','Электронная почта','email','optional');f('address','Адрес','text','optional')}
 if(['vendors','clients'].includes(k)){f('phone','Телефон','tel','optional');f('note','Комментарий','text','optional')}

 if(k==='feedback')f('type','Тип',['Предложение','Замечание']);
 if(['supply','moves'].includes(k)){f('product','Товар',db.products);f('qty','Количество','number','',1)}
 if(k==='supply'){f('vendor','Поставщик',db.vendors);f('wh','Склад',locations)}
 if(k==='moves'){f('from','Откуда',locations);html+=picker()+'<em>При выборе нескольких штук остальные коды подберутся автоматически.</em>'}
 if(['cash','bank'].includes(k)){f('kind','Тип',['Приход','Расход']);f('total','Сумма, ₽','number')}
 modal(id?'Редактирование':createNames[k],html+(k==='moves'?'<p>Перемещение между основным складом и витриной.</p>':''),a=>{
 for(let n of ['product','vendor','qty','cat','price','cost','a','b','discount','total'])if(n in a)a[n]=+a[n];
 if(k==='clients'&&!financial())a.discount=o.discount||0;
 if(a.discount>100||a.qty===0||a.total===0||a.price===0)return error('Проверьте значения. Скидка до 100%, сумма и количество больше нуля.');
 if(k==='products'&&db.products.some(p=>p.id!==o.id&&p.sku.toLowerCase()===a.sku.toLowerCase()))return error('Этот артикул уже занят');
 if(k==='cats'&&db.cats.some(c=>c.id!==o.id&&c.name.toLowerCase()===a.name.toLowerCase()))return error('Категория уже существует');
 if((a.a||0)+(a.b||0)>10000||a.qty>10000)return error('За раз можно добавить до 10 000 экземпляров');
 if(k==='supply'){let p=find('products',a.product);a.total=p.cost*a.qty;a.codes=issue(a.qty);receive(p,stockKey(a.wh),a.codes)}
 if(k==='moves'){let p=find('products',a.product);a.to=locations.find(x=>x!==a.from);if(p[stockKey(a.from)]<a.qty)return error('Недостаточно товара на складе');const first=+$('#pick').value,bin=p.bins[stockKey(a.from)];
 a.codes=first?[first,...bin.filter(c=>c!==first).slice(0,a.qty-1)]:bin.slice(0,a.qty);
 removeCodes(p,stockKey(a.from),a.codes);receive(p,stockKey(a.to),a.codes)}
 if(id)Object.assign(o,a);else add(k,{date:date(),...a});
 if(k==='products'&&!id)initializeUnits();
 if(k==='clients'&&page==='clients')clearClientFilters();
 persist((id?'Изменено':'Добавлено')+' · '+titles[k]+' · '+(a.name||nameOf('products',a.product)))
 })
 if(k==='moves'){cart=[];bindPicker()}
}
function quickClient(name){
 return add('clients',{name,type:types[0],date:date(),phone:'',email:'',address:'',note:'',discount:0})
}
function clearClientFilters(){
 query=filter='';sort=-1;offset=0
}
function clientEntry(){
 $('#body').insertAdjacentHTML('afterbegin','<article class="entry"><form id="quickClient"><label>Имя клиента<input id="clientName" required maxlength="120" placeholder="Введите имя или название компании" autocomplete="off"></label><button class="primary">'+ico('plus')+'Добавить клиента</button></form><em>Достаточно имени. Контакты можно указать в карточке. В демоверсии используйте вымышленные данные.</em></article>');
 const input=$('#clientName');
 input.oninput=()=>input.setCustomValidity('');
 $('#quickClient').onsubmit=e=>{
  e.preventDefault();
  const name=input.value.trim();
  if(!name){input.setCustomValidity('Введите имя клиента');input.reportValidity();return}
  quickClient(name);clearClientFilters();persist('Добавлен клиент · '+name);
  $('#clientName').focus()
 }
}
function clientSelector(){
 const clients=db.clients.filter(c=>c.type!=='Архив');
 return '<div class="customer"><div class="bar"><b>Клиент</b><button type="button" class="link" id="toggleClient">+ Новый клиент</button></div>'+
 '<select aria-label="Клиент" name="client" required>'+options(clients,'')+'</select>'+
 '<label hidden id="customName">Имя нового клиента<input disabled name="newClient" maxlength="120" placeholder="Введите имя" autocomplete="off"><em>Клиент появится в списке после оформления.</em></label></div>'
}
function bindClientSelector(){
 const select=$('dialog [name=client]'),input=$('dialog [name=newClient]'),toggle=$('#toggleClient');
 toggle.onclick=()=>{
  const creating=input.disabled;
  select.disabled=select.hidden=creating;
  input.disabled=$('#customName').hidden=!creating;
  input.required=creating;
  toggle.textContent=creating?'Выбрать из списка':'+ Новый клиент';
  (creating?input:select).focus();renderCart()
 };
 if(!select.options.length)toggle.click()
}
function checkout(k){
 cart=[];
 const productFields='<label>Поиск по артикулу или названию<input type="search" id="skuSearch" placeholder="Например, NK-1050" autocomplete="off"></label>'+
  '<label>Товар<select name="product"></select></label>'+picker()+btn('cart','Добавить','plus','outline');
 const discountFields=!financial()?'<label>Комментарий<textarea name="comment" rows="2" maxlength="500" placeholder="Необязательно"></textarea></label><em id="pieces"></em>':'<div class="discountRow"><label>Скидка на чек<input type="number" id="discount" min="0" step="1" placeholder="0" inputmode="decimal"></label>'+
  '<label>Единица<select id="discountType"><option>₽</option><option>%</option></select></label></div>'+
  '<label>Комментарий<textarea name="comment" rows="2" maxlength="500" placeholder="Необязательно"></textarea></label>'+
  '<div class="summary" aria-live="polite"><div id="amounts"></div><strong id="total"></strong></div>';
 modal(createNames[k],'<div class="checkout"><section>'+field('wh','Склад для добавления','',[...locations,'Оба склада'])+productFields+'<div id="cart"></div></section>'+
  '<section>'+clientSelector()+field('seller','Продавец',current.id,profile?[current]:db.team)+field('payment','Оплата','',pay)+
  (k==='orders'?field('status','Статус','В работе',[statuses[1],statuses[2],statuses[4],statuses[0]]):'')+discountFields+'</section></div>',a=>{
  if(!cart.length)return error('Добавьте товар в заказ');
  const bill=calculateBill();
  if(!bill)return error('Проверьте размер скидки');
  let o={client:+a.client,seller:+a.seller,wh:[...new Set(cart.map(i=>i.wh))].join(', '),status:a.status||statuses[0],payment:a.payment,date:date(),items:cart.map(i=>({...i,sku:find('products',i.product).sku,name:nameOf('products',i.product)})),comment:a.comment,...bill};
  if(o.status==='В работе')for(const i of o.items)delete i.codes;
  if(!changeStock(o,1))return error('Недостаточно товара на выбранном складе');
  if(a.newClient)o.client=quickClient(a.newClient).id;
  add('orders',o);persist('Создан заказ № '+o.id)
 },'Оформить');
 const search=$('#skuSearch'),select=$('dialog [name=product]');
 search.oninput=()=>{
  const q=search.value.trim().toLowerCase();
  const matches=db.products.filter(p=>(p.sku+' '+p.name).toLowerCase().includes(q));
  const exact=matches.find(p=>p.sku.toLowerCase()===q);
  select.innerHTML=options(matches.map(p=>({id:p.id,name:p.sku+' · '+p.name+(financial()?' · '+rub(p.price):'')})),exact?.id)||'<option value="">Ничего не найдено</option>';
  select.disabled=!matches.length;
  $('dialog [data-a=cart]').disabled=select.disabled;
  refreshPicker()
 };
 search.onkeydown=e=>{
  if(e.key==='Enter'){e.preventDefault();if(!select.disabled)addSelected()}
 };
 search.oninput();bindPicker();
 if(k==='orders')$('#cart').insertAdjacentHTML('afterend','<em>Чтобы закрепить коды, выберите «Резерв». Для заказа «В работе» коды назначаются при завершении.</em>');
 $('dialog [name=client]').onchange=renderCart;bindClientSelector();
 if(financial())$('#discount').oninput=calculateBill;
 if(financial())$('#discountType').onchange=()=>{ $('#discount').step=$('#discountType').value==='%'?'0.01':'1';calculateBill() };
 renderCart()
}
function calculateBill(){
 const input=$('#discount'),unit=$('#discountType')?.value||'₽',value=Number(input?.value||0);
 const gross=sum(cart,i=>find('products',i.product).price*i.qty);
 const subtotal=sum(cart,i=>i.qty*i.price);
 const clientDiscount=gross-subtotal;
 if(!financial()){
  $('#pieces').textContent='Товаров в чеке · '+sum(cart,i=>i.qty)+' шт.';
  return {total:subtotal,discount:0,clientDiscount}
 }
 const discount=unit==='%'?Math.round(subtotal*Math.round(value*100)/10000):value;
 input.max=unit==='%'?100:subtotal;
 const invalid=!input.validity.valid;
 const amounts=$('#amounts');
 amounts.textContent='';
 for(const [label,amount] of [['Сумма',gross],['Скидка клиента',-clientDiscount],['Скидка на чек',-discount]]){
  if(label!=='Сумма'&&(!amount||invalid))continue;
  const line=document.createElement('div');line.textContent=label;
  const b=document.createElement('b');b.textContent=rub(amount);line.append(b);amounts.append(line)
 }
 if(invalid){
  $('#total').textContent='Итого —';
  const warning=document.createElement('p');warning.className='error';
  warning.textContent=unit==='%'?'Укажите от 0 до 100%, до двух знаков после запятой.':'Укажите целую сумму от 0 до '+rub(subtotal)+'.';
  amounts.append(warning);return null
 }
 // Allocate whole rubles cumulatively so product reports match the receipt exactly.
 let running=0,allocated=0;
 for(const i of cart){
  running+=i.qty*i.price;
  const target=subtotal?Math.round(discount*running/subtotal):0;
  i.lineDiscount=target-allocated;allocated=target
 }
 const total=subtotal-discount;
 $('#total').textContent='Итого '+rub(total);
 return {total,discount,discountUnit:unit,discountValue:value,clientDiscount}
}
function renderCart(){
 const select=$('dialog [name=client]');let client=select.disabled?null:find('clients',select.value);
 $('#cart').innerHTML=cart.map(i=>{let p=find('products',i.product);i.price=Math.round(p.price*(1-(client?.discount||0)/100));return '<div class="inline"><span>'+esc(p.name)+'<em>'+esc(i.wh)+' · '+esc(p.sku)+(financial()?' · '+rub(i.price):'')+' · '+i.codes.join(', ')+'</em></span>'+btn('minus:'+p.id+':'+locations.indexOf(i.wh),'−')+i.qty+btn('more:'+p.id+':'+locations.indexOf(i.wh),'+')+'</div>'}).join('')||'<em>Выберите товар и нажмите «Добавить»</em>';
 calculateBill()
}
// Each physical copy has one immutable number. Only available copies live in bins.
function issue(count){
 const start=db.nextCode;
 db.nextCode+=count;
 return Array.from({length:count},(_,i)=>start+i)
}
function initializeUnits(){
 db.nextCode??=1000001;
 for(const p of db.products)if(!p.bins)p.bins={a:issue(p.a),b:issue(p.b)};
 for(const o of db.orders)if(done(o)||o.status===statuses[2]){
  for(const item of o.items)item.codes??=issue(item.qty)
 }
}
initializeUnits();
function removeCodes(p,key,codes){
 const chosen=new Set(codes);
 p.bins[key]=p.bins[key].filter(code=>!chosen.has(code));
 p[key]=p.bins[key].length
}
function receive(p,key,codes){
 p.bins[key].push(...codes);p[key]=p.bins[key].length
}
function inventory(){
 const list=[];
 for(const p of db.products)for(const wh of locations)
  for(const code of p.bins[stockKey(wh)])list.push({code,p,wh,state:'В наличии'});
 for(const o of db.orders)if(done(o)||o.status===statuses[2])
  for(const item of o.items)for(const code of item.codes)
   list.push({code,p:find('products',item.product),wh:item.wh||o.wh,state:done(o)?'Продан':'Резерв',order:o.id});
 return list
}
function unitCard(code){
 const unit=inventory().find(u=>u.code===+code);if(!unit)return;
 const {p,state,wh,order}=unit;
 let text='<h3>'+esc(p.name)+'</h3><div class="pair">'+esc(p.sku)+badge(state)+'</div><div class="pair">'+(order?'Склад заказа':'Склад')+'<b>'+wh+'</b></div>';
 if(order)text+=btn('show:orders:'+order,'Заказ № '+order,'shopping-bag','result');
 else if(can('sales'))text+=btn('sellUnit:'+code,'Продать этот экземпляр','shopping-cart','primary');
 text+=btn('show:products:'+p.id,'Карточка товара','package','result');
 for(const m of db.moves)if(m.codes?.includes(+code))text+='<div class="pair">'+m.date+' · '+m.from+' → '+m.to+'</div>';
 for(const s of db.supply)if(s.codes?.includes(+code))text+=btn('show:supply:'+s.id,'Поступление № '+s.id+' · '+s.date,'truck','result');
 modal('Код '+code,text)
}
function chips(codes){
 return '<div class="chips">'+codes.map(code=>btn('unit:'+code,String(code))).join('')+'</div>'
}
function picker(){
 return '<div id="pickers"></div>'
}
function chosenLocations(){
 const choice=$('dialog [name=wh],dialog [name=from]').value;
 return choice==='Оба склада'?locations:[choice]
}
function available(p,wh){
 const used=cart.find(x=>x.product===p.id&&x.wh===wh)?.codes||[];
 return p.bins[stockKey(wh)].filter(c=>!used.includes(c))
}
function refreshPicker(){
 const p=find('products',$('dialog [name=product]').value);
 const warehouses=chosenLocations();
 $('#pickers').innerHTML=warehouses.map((wh,j)=>{
  const codes=p?available(p,wh):[];
  return '<label>'+wh+' · код экземпляра<select id="'+(j?'secondPick':'pick')+'"><option value="">'+(codes.length?'Автовыбор · доступно '+codes.length:'Нет в наличии')+'</option>'+options(codes)+'</select></label>'
 }).join('');
 const button=$('dialog [data-a=cart]');
 if(button)button.innerHTML=ico('plus')+(warehouses.length>1?'Добавить по 1 с каждого склада':'Добавить')
}
function bindPicker(){
 const wh=$('dialog [name=wh],dialog [name=from]');
 $('dialog [name=product]').onchange=refreshPicker;
 wh.onchange=refreshPicker;
 refreshPicker()
}
function addSelected(){
 const p=find('products',$('dialog [name=product]').value);
 if(!p)return;
 const picks=chosenLocations().map((wh,j)=>({wh,code:+$(j?'#secondPick':'#pick').value||available(p,wh)[0]}));
 const missing=picks.find(x=>!x.code);
 if(missing)return error('Нет свободных экземпляров · '+missing.wh);
 for(const x of picks)adjustCart(p.id,1,x.code,x.wh)
}
function adjustCart(product,delta,selected,wh=$('dialog [name=wh]').value){
 const p=find('products',product);
 let item=cart.find(x=>x.product===p.id&&x.wh===wh);
 if(delta>0){
  const codes=available(p,wh),code=selected||codes[0];
  if(!codes.includes(code))return error('Нет свободных экземпляров · '+wh);
  if(!item){item={product:p.id,wh,qty:0,codes:[],cost:p.cost};cart.push(item)}
  item.codes.push(code)
 }else item.codes.pop();
 item.qty=item.codes.length;
 cart=cart.filter(x=>x.qty);
 $('.error').textContent='';
 renderCart();refreshPicker()
}
function changeStock(o,sign){
 if(![statuses[0],statuses[2]].includes(o.status))return true;
 const binKey=i=>stockKey(i.wh||o.wh);
 if(sign<0){
  for(const i of o.items)receive(find('products',i.product),binKey(i),i.codes);
  return true
 }
 for(const i of o.items){
  const bin=find('products',i.product).bins[binKey(i)];
  i.codes??=bin.slice(0,i.qty);
  if(i.codes.length!==i.qty||new Set(i.codes).size!==i.qty||i.codes.some(c=>!bin.includes(c)))return false
 }
 for(const i of o.items)removeCodes(find('products',i.product),binKey(i),i.codes);
 return true
}
function details(k,id){
 if(!allowed(k))return;
 const o=find(k,id),pair=(a,b)=>'<div class="pair"><em>'+esc(a)+'</em><b>'+esc(b)+'</b></div>';
 let html='',actions='';
 if(k==='orders'){
 html=pair('Клиент',nameOf('clients',o.client))+pair('Продавец',nameOf('team',o.seller))+pair('Дата',o.date)+pair('Статус',o.status)+pair('Склад',o.wh)+pair('Оплата',o.payment)+o.items.map(i=>pair((i.name||nameOf('products',i.product))+' · '+(i.wh||o.wh)+' × '+i.qty,financial()?rub(i.price*i.qty):'')+chips(i.codes||[])).join('')+(financial()&&o.clientDiscount?pair('Скидка клиента (учтена в ценах)',rub(o.clientDiscount)):'')+
 (financial()&&o.discount?pair('Скидка на чек'+(o.discountUnit==='%'?' · '+o.discountValue+'%':''),rub(-o.discount)):'')+
 (financial()?pair('Итого',rub(o.total)):'')+(o.comment?'<div class="comment"><em>Комментарий</em>'+esc(o.comment)+'</div>':'');
 if(can(k)&&!done(o)&&o.status!==statuses[3])actions=btn('complete:'+id,'Завершить','check','primary')+btn('cancel:'+id,'Отменить заказ','','outline');
 if(financial())actions+=btn('xlsx:'+o.id,'Скачать Excel','download','outline');
 if(financial())actions+=btn('print','Печать','printer','outline')
 }else{
 const fields={name:'Название',type:'Тип',sku:'Артикул',price:'Цена',cost:'Себестоимость',a:'Основной',b:'Витрина',date:'Дата',role:'Роль',note:'Комментарий',discount:'Скидка, %',address:'Адрес',phone:'Телефон',email:'Почта',total:'Сумма',kind:'Тип',qty:'Количество',from:'Откуда',to:'Куда',wh:'Склад',user:'Сотрудник'};
 if(!financial())for(const key of ['price','cost','total','discount'])delete fields[key];
 for(let [key,t] of Object.entries(fields))if(o[key]!==undefined&&o[key]!=='')html+=pair(t,['total','price','cost'].includes(key)?rub(o[key]):o[key]);
 for(let [field,table] of Object.entries({vendor:'vendors',product:'products',cat:'cats',client:'clients'}))if(o[field])html+=pair(titles[table],nameOf(table,o[field]));
 if(can(k)&&['products','clients','team','cats','vendors'].includes(k))actions=btn('edit:'+k+':'+id,'Изменить','pencil','outline');
 if(k==='clients'&&!financial()){
 html+='<h3>Заказы</h3>'+db.orders.filter(x=>x.client===o.id).map(x=>btn('show:orders:'+x.id,'№ '+x.id+' · '+x.date+' · '+x.status,'','result')).join('')
 }
 if(k==='clients'&&financial()){
 let debt=balance(o.id);html+=pair('Задолженность',rub(debt));
 if(debt>0&&can('cash'))actions+=btn('repay:'+id,'Принять оплату','','primary');
 html+='<h3>Заказы и платежи</h3>'+db.cash.filter(x=>x.client===o.id).map(x=>pair(x.date+' · погашение',rub(x.total))).join('')+db.orders.filter(x=>x.client===o.id).map(x=>btn('show:orders:'+x.id,'№ '+x.id+' · '+x.date+' · '+x.status+' · '+rub(x.total),'','result')).join('')
 }
 if(k==='team'&&o.role==='Продавец'&&can('team'))html+=pair('Цены и аналитика',o.finance?'Доступны':'Скрыты');
 if(k==='team'&&o.login)html+=pair('Логин',o.login);
 if(k==='team'&&o.token&&can('team')){
  html+='<div class="invite"><label>Персональная ссылка<input readonly id="invite" value="'+esc(inviteLink(o))+'"></label>'+btn('copyInvite','Скопировать ссылку','','primary')+'<p>Передайте сотруднику ссылку и логин. Пароль сообщите отдельно. Ссылка не синхронизирует данные и не может быть отозвана в демоверсии.</p></div>'
 }
 if(o.codes)html+='<h3>Коды экземпляров</h3>'+chips(o.codes);
 if(k==='products'){
 html+='<h3>Свободные экземпляры</h3>';
 for(const wh of locations){const codes=o.bins[stockKey(wh)];html+='<p>'+wh+' · '+codes.length+'</p>'+chips(codes)}
 }
 if(k==='cats')html+=db.products.filter(p=>p.cat===o.id).map(p=>btn('show:products:'+p.id,p.name,'package','result')).join('')
 }
 modal((titles[k]||sections[k][0])+' № '+id,'<div class="actions">'+actions+'</div>'+html)
}
function settings(){
 if(profile){
  $('#body').innerHTML='<article class="panel prefs"><h2>'+esc(current.name)+'</h2><p>'+esc(current.login)+' · '+esc(current.role)+'</p><p>Демоверсия. Данные этого профиля хранятся только в этом браузере. Для повторного входа используйте персональную ссылку.</p>'+btn('exit','Выйти','log-out','outline')+'</article>';return
 }
 $('#body').innerHTML='<article class="panel prefs"><h2>Параметры демоверсии</h2><form>'+field('store','Магазин',db.store)+field('limit','Минимальный остаток, шт.',db.limit,'number')+field('role','Проверить интерфейс роли',db.role,['Администратор','Продавец','Кладовщик'])+'<p>Роль меняет доступность операций в макете. Настоящей защиты прав нет. Данные хранятся в этом браузере. Используйте вымышленные сведения.</p><button class="primary">Сохранить</button></form>'+btn('reset','Сбросить демоданные','undo-2','outline')+'</article>';
 $('#body form').onsubmit=e=>{e.preventDefault();let a=Object.fromEntries(new FormData(e.target));db.store=a.store.trim()||'Никсар';db.limit=+a.limit;db.role=a.role;persist('Обновлены настройки')}
}
function search(){
 modal('Поиск по магазину','<input id="global" placeholder="Код экземпляра, товар, артикул, клиент" aria-label="Поиск"><div id="matches"></div>');
 const box=$('#global');box.focus();
 box.oninput=()=>{
 let q=box.value.trim().toLowerCase(),out=[];
 for(let [k,[t,i]] of Object.entries(sections))if(allowed(k)&&t.toLowerCase().includes(q))out.push(btn('nav:'+k,t,i,'result'));
 if(/^\d+$/.test(q))for(const u of inventory().filter(x=>String(x.code).startsWith(q)).slice(0,12))out.push(btn('unit:'+u.code,u.code+' · '+u.p.name+' · '+u.state,'boxes','result'));
 if(q)for(let k of ['products','clients','vendors','team','orders'])for(let o of db[k]){
 let t=o.name||(nameOf('clients',o.client)+(financial()?' · '+rub(o.total):''));
 if([o.id,t,o.sku,o.phone,o.email].join(' ').toLowerCase().includes(q))out.push(btn('show:'+k+':'+o.id,titles[k]+' № '+o.id+' · '+t,sections[k][1],'result'))
 }
 $('#matches').innerHTML=out.slice(0,40).join('')||'<p>Ничего не найдено</p>'
 };box.oninput()
}
async function exportSale(o,button){
 if(!financial()||!o)return;
 const original=button.innerHTML;
 button.disabled=true;button.textContent='Подготовка…';
 try{
  if(!window.ExcelJS)await new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src='exceljs.min.js';script.onload=resolve;script.onerror=reject;document.head.append(script)
  });
  const book=new ExcelJS.Workbook(),sheet=book.addWorksheet('Продажа',{views:[{state:'frozen',ySplit:6}],pageSetup:{orientation:'landscape',paperSize:9,fitToPage:true,fitToWidth:1,fitToHeight:0,printTitlesRow:'1:6'}});
  sheet.columns=[8,32,18,19,25,11,18,18,20].map(width=>({width}));
  const money='#,##0 "₽"';
  function style(row,bg='FFFFFFFF',fg='FF1B2C49',bold=false,height=26){
   row.height=height;
   for(let j=1;j<=9;j++){
    const c=row.getCell(j);
    c.font={name:'Calibri',size:row.number===1?16:11,bold,color:{argb:fg}};
    c.fill={type:'pattern',pattern:'solid',fgColor:{argb:bg}};
    c.alignment={vertical:'middle',wrapText:true,indent:1,horizontal:typeof c.value==='number'||c.formula?'right':'left'}
   }
  }
  function wide(text,bg,fg,bold,height){
   const r=sheet.addRow([text]);sheet.mergeCells(r.number,1,r.number,9);style(r,bg,fg,bold,height)
  }
  const blue='FF2958CF',white='FFFFFFFF',pale='FFEAF1FF',ink='FF193555';
  wide(db.store+'   /   Продажа № '+o.id+'   ·   '+o.date.split('-').reverse().join('.'),ink,white,true,38);
  wide('Клиент    '+nameOf('clients',o.client)+'       •       Продавец    '+nameOf('team',o.seller),pale,ink,true,32);
  wide('Оплата    '+o.payment+'       •       Склады    '+o.wh,pale,ink,false,25);
  wide('Цены указаны с учётом скидки клиента ('+rub(o.clientDiscount||0)+'). Скидка на чек распределена по позициям.',white,ink,false,26);
  sheet.addRow([]).height=6;
  style(sheet.addRow(['№','Наименование','Артикул','Склад','Коды экземпляров','Шт.','Цена, ₽','Скидка на чек, ₽','Сумма, ₽']),blue,white,true,36);
  const warehouses=new Map();
  o.items.forEach((i,index)=>{
   const p=find('products',i.product),wh=i.wh||o.wh,discount=i.lineDiscount||0;
   const net=i.price*i.qty-discount,n=7+index;
   const r=sheet.addRow([index+1,i.name||p.name,i.sku||p.sku,wh,(i.codes||[]).join(', ')||'—',i.qty,i.price,discount,{formula:'F'+n+'*G'+n+'-H'+n,result:net}]);
   style(r,index%2? 'FFF2F6FC':white,ink,false,Math.min(400,Math.max(34,Math.ceil(i.qty/2)*17+8,Math.ceil((i.name||p.name).length/24)*17+8)));
   for(const j of [7,8,9])r.getCell(j).numFmt=money;
   const a=warehouses.get(wh)||[0,0];a[0]+=i.qty;a[1]+=net;warehouses.set(wh,a)
  });
  const last=6+o.items.length;
  sheet.autoFilter='A6:I'+last;
  const total=(col,result)=>({formula:'SUM('+col+'7:'+col+last+')',result});
  const totals=sheet.addRow(['Итого'+(o.discountUnit==='%'&&o.discount?' · скидка '+o.discountValue+'%':''),null,null,null,null,total('F',sum(o.items,i=>i.qty)),null,total('H',o.discount||0),total('I',o.total)]);
  sheet.mergeCells(totals.number,1,totals.number,5);style(totals,pale,ink,true,32);
  for(const j of [8,9])totals.getCell(j).numFmt=money;
  sheet.addRow([]).height=10;
  wide('По складам   /   количество и сумма после скидок',ink,white,true,28);
  for(const [name,[qty,amount]] of warehouses){
   const r=sheet.addRow([name,null,null,null,null,qty,null,null,amount]);
   sheet.mergeCells(r.number,1,r.number,5);style(r,pale,ink);r.getCell(9).numFmt=money
  }
  wide('Комментарий    '+(o.comment||'—'),white,ink,false,Math.min(400,Math.max(34,((o.comment||'').split('\n').length+Math.ceil((o.comment||'').length/110))*18)));
  const data=await book.xlsx.writeBuffer();
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([data],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));
  a.download='Продажа-'+o.id+'-'+o.date+'.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
 }catch(err){
  console.error(err);alert('Не удалось создать файл Excel. Проверьте подключение и повторите попытку.')
 }finally{button.innerHTML=original;button.disabled=false}
}
function download(){
 if(!financial())return;
 const csv=[columns,...visible.map(r=>r.cells)].map(r=>r.map(x=>'"'+String(x).replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"').join(';')).join('\r\n');
 let el=document.createElement('a');el.href=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));el.download=sections[page][0]+'.csv';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),5000)
}
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-a]');if(!target)return;
 const [action,k,id]=target.dataset.a.split(':');
 switch(action){
 case 'menu':document.body.classList.toggle('open');break;
 case 'copyInvite':{
 const input=$('#invite');input.select();
 navigator.clipboard.writeText(input.value).then(()=>target.textContent='Ссылка скопирована',()=>target.textContent='Скопируйте выделенную ссылку');break}
 case 'exit':{
 const ticket=sessionStorage.getItem('niksar-ticket');
 for(const k of ['niksar-demo','niksar-profile','niksar-ticket'])sessionStorage.removeItem(k);
 location.replace('./index.html'+(ticket?'#staff='+ticket:''));break}
 case 'nav':navigate(k);break;
 case 'close':dlg.close();break;
 case 'new':case 'edit':edit(k,id);break;
 case 'sort':dir=sort===+k?-dir:1;sort=+k;offset=0;grid();break;
 case 'next':case 'prev':offset+=action==='next'?12:-12;grid();break;
 case 'show':if(k==='units')unitCard(id);else details(k,id);break;
 case 'unit':unitCard(k);break;
 case 'sellUnit':{
 const u=inventory().find(x=>x.code===+k);checkout('sales');
 $('dialog [name=wh]').value=u.wh;$('dialog [name=product]').value=u.p.id;adjustCart(u.p.id,1,u.code);break}
 case 'xlsx':exportSale(find('orders',k),target);break;
 case 'print':if(financial())window.print();break;
 case 'search':search();break;
 case 'export':download();break;
 case 'alerts':modal('Мало на складе',low().map(p=>btn('show:products:'+p.id,p.name+' · '+stock(p)+' шт.','circle-alert','result')).join('')||'<p>Запасов достаточно</p>');break;
 case 'cart':addSelected();break;
 case 'more':case 'minus':
 adjustCart(k,action==='minus'?-1:1,0,locations[+id]);break;
 case 'complete':case 'cancel':{
 let o=find('orders',k);modal('Заказ № '+k,'<p>'+(action==='cancel'?'Отменить заказ? Резерв вернётся на склад.':financial()?'Подтвердить продажу на '+rub(o.total)+'?':'Подтвердить продажу?')+'</p>',()=>{
 let old=o.status;changeStock(o,-1);o.status=action==='cancel'?statuses[3]:statuses[0];
 if(!changeStock(o,1)){if(old==='В работе')for(const i of o.items)delete i.codes;o.status=old;changeStock(o,1);return error('Недостаточно товара')}
 if(done(o))o.date=date();persist('Заказ № '+k+' · '+o.status)
 },'Подтвердить');break}
 case 'repay':if(!can('cash'))return;modal('Погашение долга',field('total','Наличными, ₽',balance(+k),'number'),a=>{
 if(+a.total<=0||+a.total>balance(+k))return error('Проверьте сумму платежа');
 add('cash',{date:date(),name:'Погашение · '+nameOf('clients',k),client:+k,total:+a.total,kind:'Приход'});persist('Принята оплата · '+rub(+a.total))
 });break;
 case 'reset':if(profile)return;modal('Сбросить демоданные?','<p>Локальные изменения магазина будут удалены. Вернутся исходные примеры.</p>',()=>{db=seed();current=applyProfile();initializeUnits();persist('Демоданные восстановлены')},'Сбросить');break
 }
});
$('#shade').onclick=()=>document.body.classList.remove('open');
document.onkeydown=e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!dlg.open){e.preventDefault();search()}if(e.key==='Escape')document.body.classList.remove('open')};
draw()

}
