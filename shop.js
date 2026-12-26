'use strict';
const $ = selector => document.querySelector(selector)
const products = [
  [1,'橘子蘑菇台灯','灯具',329,'柑橘橙','烤漆金属 · Ø 25 × 29 cm','圆润的灯罩把光线收在桌面。摆在床边或沙发旁，为晚间阅读留一圈暖光。'],
  [2,'苔绿弯管休闲椅','家具',1299,'苔藓绿','镀铬钢管、织物 · 72 × 76 × 71 cm','弧形钢管托起厚实的软垫，座面宽松，扶手高度刚好让双臂自然垂放。'],
  [3,'蓝调条纹马克杯','餐厨',89,'海盐蓝','釉面陶瓷 · 350 mL','手绘蓝色宽条纹，每一笔都略有不同。圆环杯耳留足握持空间，适合装一杯热拿铁。'],
  [4,'奶油格纹抱枕','家饰',159,'奶油黄','棉混纺、聚酯纤维 · 45 × 45 cm','圈绒织出轻微起伏的格子。靠垫含内芯，枕套可拆洗。'],
  [5,'云朵灯芯绒沙发','家具',1899,'钴蓝色','灯芯绒、高回弹海绵 · 92 × 105 × 70 cm','低矮座面配上宽厚靠背，松软的灯芯绒顺着身体弯曲。适合在窗边坐下，读书或打个盹。'],
  [6,'波浪陶瓷花瓶','家饰',229,'樱桃红','亮釉陶瓷 · Ø 16 × 25 cm','起伏的瓶口自然分开花枝。插上一两枝鲜花，或让光落在空瓶的红色曲面上。'],
  [7,'月白和纸台灯','灯具',369,'月白色','和纸、竹、金属 · Ø 31 × 38 cm','细竹篾撑开轻薄的纸面，柔和散光照亮床头。三脚支架小巧，方便摆在边几上。'],
  [8,'青苹果玻璃甜品碗','餐厨',99,'青苹果绿','压花玻璃 · Ø 13 × 10 cm','花瓣形碗沿映出细碎的绿色光影，短脚底座稳稳托住一球冰淇淋或一小碗樱桃。']
].map(([id,name,cat,price,color,material,desc])=>({id,name,cat,price,color,material,desc}))
const slides = [
  {img:'room',alt:'阳光下的蓝色灯芯绒沙发和橘色台灯',title:'给家添点色',intro:'精选设计家具与日用好物，点亮生活每一角。',wall:'#f9d38d',wash:'#f8dfafdb',shift:'-65vw',spots:[[5,62,48],[1,84.2,37]],items:[5,1,4,6],note:'用钴蓝色单人沙发定下客厅的主色，再用橙色台灯呼应地板的暖调。加一只浅色格纹抱枕，明快的颜色之间也有了过渡。'},
  {img:'breakfast',alt:'蓝色条纹杯配青绿甜品碗',title:'慢享早午餐',intro:'给咖啡和时令水果，挑一对清爽的搭档。',wall:'#bad7e9',wash:'#cbe4f3e0',shift:'-73vw',spots:[[3,53,56],[8,81,36]],items:[3,8,6],note:'蓝白条纹杯和透绿的玻璃碗，都适合摆在靠窗的桌面。让自然光穿过玻璃，桌上就有了细碎的光斑。'},
  {img:'reading',alt:'靠窗的绿色休闲椅与和纸台灯',title:'留一角读书',intro:'一把软椅，一盏暖灯，留住安静的傍晚。',wall:'#edbeae',wash:'#f0c6b3e6',shift:'-77vw',spots:[[2,62,57],[7,86.6,28]],items:[2,7,4],note:'让椅背斜对窗户，白天翻书时就少了直射的光。傍晚打开身旁的纸灯，让柔光慢慢填满角落。'}
]
const categories = ['全部','家具','灯具','餐厨','家饰']
const get = id => products.find(p=>p.id===Number(id))
const money = n => '¥ '+n.toLocaleString('zh-CN')
const icon = (name,cls='')=>`<svg class="icon ${cls}" aria-hidden="true"><use href="#${name}"/></svg>`
const image = p => `<img src="assets/${p.id}.webp" alt="${p.name}" width="623" height="623">`
const action = (op,content,cls='',id='',label='')=>`<button type="button" class="${cls}" data-action="${op}" data-id="${id}" ${label?'aria-label="'+label+'"':''}>${content}</button>`
const load = (name,fallback)=>{try{return JSON.parse(localStorage.getItem('mello.'+name))??fallback}catch{return fallback}}
const save = (name,value)=>{try{localStorage.setItem('mello.'+name,JSON.stringify(value))}catch{}}
const saved = new Set(load('saved',[]))
const cart = load('cart',{})
let slide=0,category=0,expanded=false,stack=[],noticeTimer
const drawer=$('#drawer')
const notice=$('#notice')
function sync(){
  $('#count').textContent=Object.values(cart).reduce((a,b)=>a+b,0)
  $('.tools [data-action=saved]').classList.toggle('has-saved',!!saved.size)
  document.querySelectorAll('.save').forEach(btn=>{
    const id=Number(btn.dataset.id)
    btn.setAttribute('aria-pressed',saved.has(id))
    btn.setAttribute('aria-label',(saved.has(id)?'取消收藏':'收藏')+get(id).name)
  })
}
function inform(text){
  clearTimeout(noticeTimer)
  ;(drawer.open?drawer:document.body).append(notice)
  notice.textContent=text
  notice.classList.add('show')
  noticeTimer=setTimeout(()=>notice.classList.remove('show'),1500)
}
function showSlide(i){
  slide=(i+slides.length)%slides.length
  const s=slides[slide]
  for(const key of ['wall','wash','shift']) $('#home').style.setProperty('--'+key,s[key])
  $('#scene').innerHTML=`<div class="photo"><img fetchpriority="high" src="assets/${s.img}.webp" alt="${s.alt}">${s.spots.map(([id,x,y])=>`<button class="hotspot" data-action="detail" data-id="${id}" aria-label="查看${get(id).name}" style="--x:${x}%;--y:${y}%">${icon('plus')}<span>${get(id).name}　${money(get(id).price)}</span></button>`).join('')}</div>`
  $('#title').innerHTML=s.title+`<svg viewBox="0 0 170 22" preserveAspectRatio="none" aria-hidden="true"><path d="M1 16Q55 -3 162 4Q170 5 168 10Q167 12 160 11Q105 5 4 21Q0 21 1 16" fill="var(--blue)"/></svg>`
  $('#intro').textContent=s.intro
  $('#current').textContent='0'+(slide+1)
  $('.line i').style.transform='translateX('+slide*100+'%)'
}
const favorite=id=>action('favorite',icon('heart'),'iconbtn save',id)
function tiles(list){
  return list.map(p=>`<article class="tile">
    <button class="product" data-action="detail" data-id="${p.id}" aria-label="${p.name}，${money(p.price)}"><span class="box">${image(p)}</span><span class="name">${p.name}</span><span class="price">${money(p.price)}</span></button>
    ${favorite(p.id)}${action('quick',icon('plus'),'iconbtn quick',p.id,'加入购物袋，'+p.name)}
   </article>`).join('')
}
function renderCatalog(){
  $('#goods-title').textContent=expanded?'全部商品':'人气好物'
  $('#filters').innerHTML=categories.map((c,i)=>`<button data-action="filter" data-id="${i}" aria-pressed="${category===i}">${c}</button>`).join('')
  $('#browse').innerHTML=(expanded?'返回精选':'查看全部')+icon('right')
  const list=category?products.filter(p=>p.cat===categories[category]):products.slice(0,expanded?8:4)
  $('#catalog').innerHTML=tiles(list)
  sync()
}
function browse(cat,all){
  closePanel()
  category=cat
  expanded=all
  renderCatalog()
  $('#goods').scrollIntoView()
}
const shipping='订单满 ¥ 199 包邮，未满收取 ¥ 12 运费。商品预计在下单后 2 至 4 个工作日内发出。'
const returns='签收后 7 天内，未使用且配件、包装完整的商品可申请退换。请保留外箱及包装材料。'
const info={
  about:['关于 mello','我们从颜色、触感和使用习惯出发，挑选家具、灯具、餐厨用品和家饰。','你可以按品类寻找一件好物，也可以逛逛空间灵感，看看不同物件搭在一起的样子。'],
  shipping:['配送与退换',shipping,returns],
  care:['养护指南','织物家具与靠垫可用软刷轻扫，污渍用微湿的布轻按，避免用力揉搓。','玻璃和陶瓷请用软海绵清洗，避免温度骤变。灯具请断电并待其冷却后清洁，和纸灯罩只用干软刷除尘。']
}
const menuRow=(op,name,id)=>action(op,name+icon('right'),'row sep',id)
const empty=(symbol,text)=>`<div class="empty">${icon(symbol)}<p>${text}</p>${action('shop','去逛逛'+icon('right'),'primary')}</div>`
const stepper=(id,n)=>`<div class="stepper">${action('decrease',icon('minus'),'iconbtn',id,'减少数量').replace('<button',n===1?'<button disabled':'<button')}<span aria-live="polite">${n}</span>${action('increase',icon('plus'),'iconbtn',id,'增加数量').replace('<button',n>=99?'<button disabled':'<button')}</div>`
const cartRows=(editable)=>Object.keys(cart).map(key=>{
  const p=get(key)
  return `<div class="cart-item">${editable?action('detail',image(p),'',p.id):'<div style="flex:0 0 25%">'+image(p)+'</div>'}<div><div class="row"><strong>${p.name}</strong><span>${money(cart[key]*p.price)}</span></div><small>${p.color}${editable?'':' × '+cart[key]}</small>${editable?'<div class="row">'+stepper(key,cart[key])+action('remove','移除','textbtn',key)+'</div>':''}</div></div>`
}).join('')
function totals(){
 const subtotal=Object.keys(cart).reduce((n,id)=>n+cart[id]*get(id).price,0)
 const shipping=subtotal>=199||!subtotal?0:12
 return {subtotal,shipping,total:subtotal+shipping}
}
const current=()=>stack.at(-1)
function openPanel(type,id=0){
 if(drawer.open)current().scroll=$('.panelbody').scrollTop
 else stack=[]
 stack.push({type,id,scroll:0,qty:1,query:''})
 renderPanel()
}
function closePanel(){
 if(drawer.open)drawer.close()
 stack=[]
}
function renderPanel(keep=false){
 const view=current()
 const {type,id}=view
 const pos=keep?$('.panelbody').scrollTop:view.scroll
 let title='',body='',bottom=''
 const {subtotal,shipping:fee,total}=totals()
 const summary=`<div class="row"><span>商品小计</span><span>${money(subtotal)}</span></div><div class="row"><span>运费</span><span>${fee?money(fee):'免运费'}</span></div>`
 if(type==='menu'){
  title='菜单'
  body=menuRow('home','首页')+menuRow('shop','全部商品')+menuRow('new','新品上架')+menuRow('ideas','空间灵感')+menuRow('about','关于我们')+'<h3>商品分类</h3>'+categories.slice(1).map((cat,i)=>menuRow('category',cat,i+1)).join('')
 }else if(type==='search'){
  title='搜索商品'
  body=`<div class="searchbox">${icon('search')}<input type="search" maxlength="60" placeholder="搜索商品、颜色或材质" id="query" aria-label="搜索商品、颜色或材质" autocomplete="off"></div><div id="results"></div>`
 }else if(type==='saved'||type==='new'){
  title=type==='new'?'新品上架':'我的收藏'
  const list=type==='new'?[6,8,2,1].map(get):[...saved].reverse().map(get)
  body=list.length?'<div class="grid">'+tiles(list)+'</div>':empty('heart','点一下商品上的爱心，把喜欢的好物放在这里。')
 }else if(type==='story'){
  const s=slides[id]
  title=s.title
  body=`<img class="scene-detail" src="assets/${s.img}.webp" alt="${s.alt}"><p>${s.note}</p><div class="grid">${tiles(s.items.map(get))}</div>`
 }else if(info[type]){
  const [head,...paragraphs]=info[type]
  title=head
  body=(type==='about'?'<img class="scene-detail" src="assets/room.webp" alt="mello 家居选物">':'')+paragraphs.map(p=>'<p>'+p+'</p>').join('')
  if(type==='about')bottom=action('shop','浏览全部商品'+icon('right'),'primary')
 }else if(type==='detail'){
  const p=get(id)
  title=p.name
  body=`<img class="hero-detail" src="assets/${p.id}.webp" alt="${p.name}"><div class="row detail-price"><span>${money(p.price)}</span><span>${p.color}</span></div><small>${p.material}</small><p>${p.desc}</p>
  <div class="row sep">数量 ${stepper(id,view.qty)}</div><details><summary>配送与退换</summary><p>${shipping}</p><p>${returns}</p></details>`
  bottom=favorite(id)+action('add','加入购物袋　'+money(p.price*view.qty),'primary',id)
 }else if(type==='cart'){
  title='购物袋'
  body=subtotal?cartRows(true):empty('bag','购物袋还是空的，去看看人气好物吧。')
  if(subtotal){
   body+='<p>'+ (fee?'再选 '+money(199-subtotal)+' 即可免运费':'本单已享免运费')+'</p>'
   bottom=summary+action('checkout','去结算　'+money(total)+icon('right'),'primary')
  }
 }else if(type==='checkout'){
  title='确认订单'
  body=cartRows(false)+`<h3>收货信息</h3><p>仅供体验，请使用虚构信息。不会上传地址、扣款或发货。</p>
   <form id="order"><label>收货人<input required maxlength="30" pattern=".*\\S.*" placeholder="收货人姓名" autocomplete="off"></label>
   <label>手机号码<input required maxlength="11" type="tel" inputmode="numeric" pattern="1[0-9]{10}" placeholder="11 位手机号码" autocomplete="off"></label>
   <label>收货地址<input required maxlength="140" pattern=".*\\S.*" placeholder="省市区、街道和门牌号" autocomplete="off"></label></form>`
  bottom=summary+`<button class="primary" form="order">模拟下单　${money(total)}</button>`
 }else if(type==='done'){
  title='体验完成'
  body=empty('check','已完成模拟下单，没有产生真实交易。')
 }
 document.body.append(notice)
 drawer.innerHTML=`<div class="panelhead">${stack.length>1?action('back',icon('right','flip'),'iconbtn back','','返回'):''}<h2 id="paneltitle">${title}</h2>${action('close',icon('x'),'iconbtn','','关闭')}</div><div class="panelbody">${body}</div>${bottom?'<div class="drawer-actions">'+bottom+'</div>':''}`
 if(!drawer.open)drawer.showModal()
 if(type==='search'){
   const input=$('#query')
   input.value=view.query
   input.oninput=()=>{
     view.query=input.value
     const query=view.query.trim().toLowerCase()
     const matches=products.filter(p=>[p.cat,p.name,p.color,p.material,p.desc].join(' ').toLowerCase().includes(query))
     $('#results').innerHTML=matches.length?'<div class="grid">'+tiles(matches)+'</div>':'<p role="status">没有找到相关商品，试试「灯」或「蓝色」。</p>'
     sync()
   }
   input.oninput()
   input.focus()
 }else if(!keep)drawer.querySelector('[data-action=close]').focus({preventScroll:true})
 $('.panelbody').scrollTop=pos
 sync()
}
function add(id,n){
 cart[id]=Math.min(99,(cart[id]||0)+n)
 save('cart',cart)
 sync()
}
function toggleMenu(open){
 $('#categories').hidden=!open
 $('.dropdown>button').setAttribute('aria-expanded',open)
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-action]')
 const op=btn?.dataset.action,id=Number(btn?.dataset.id)
 if(op!=='categories')toggleMenu(false)
 if(e.target===drawer&&e.clientX<drawer.getBoundingClientRect().left)return closePanel()
 if(!btn)return
 switch(op){
  case 'prev':showSlide(slide-1);break
  case 'next':showSlide(slide+1);break
  case 'collection':openPanel('story',slide);break
  case 'categories':toggleMenu($('#categories').hidden);break
  case 'category':browse(id,true);break
  case 'filter':category=id;renderCatalog();$('#filters [aria-pressed=true]').focus({preventScroll:true});break
  case 'all':browse(0,!expanded);break
  case 'shop':browse(0,true);break
  case 'ideas':case 'home':closePanel();$('#'+op).scrollIntoView();break
  case 'close':closePanel();break
  case 'back':stack.pop();renderPanel();break
  case 'favorite':{
   if(saved.has(id))saved.delete(id);else saved.add(id)
   save('saved',[...saved])
   if(current()?.type==='saved')renderPanel(true)
   sync()
   inform(saved.has(id)?'已加入收藏':'已取消收藏')
   break
  }
  case 'increase':case 'decrease':{
   const change=op==='increase'?1:-1
   if(current().type==='cart'){
    add(id,change)
    renderPanel(true)
   }else{
    const view=current()
    view.qty+=change
    $('.stepper').outerHTML=stepper(id,view.qty)
    $('[data-action=add]').textContent='加入购物袋　'+money(get(id).price*view.qty)
   }
   drawer.querySelector('[data-action='+op+'][data-id="'+id+'"]')?.focus({preventScroll:true})
   break
  }
  case 'remove':delete cart[id];save('cart',cart);renderPanel(true);break
  case 'quick':case 'add':{
   const qty=op==='quick'?1:current().qty
   const capped=(cart[id]||0)+qty>99
   add(id,qty)
   if(op==='add'){
    const index=stack.findIndex(v=>v.type==='cart')
    if(index>=0){stack.length=index+1;renderPanel()}
    else openPanel('cart')
   }
   if(capped||op==='quick')inform(capped?'每件商品最多选购 99 件':'已加入购物袋')
   break
  }
  default:openPanel(op,id||0)
 }
})
document.addEventListener('submit',e=>{
 if(e.target.id!=='order')return
 e.preventDefault()
 Object.keys(cart).forEach(key=>delete cart[key])
 save('cart',cart)
 stack=[{type:'done',scroll:0}]
 renderPanel()
})
drawer.addEventListener('cancel',()=>{stack=[]})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')toggleMenu(false)
 if(drawer.open||window.scrollY>150)return
 if(e.key==='ArrowLeft')showSlide(slide-1)
 if(e.key==='ArrowRight')showSlide(slide+1)
})
let finger
$('#home').addEventListener('touchstart',e=>finger=e.touches[0],{passive:true})
$('#home').addEventListener('touchend',e=>{
 if(!finger)return
 const dx=e.changedTouches[0].clientX-finger.clientX,dy=e.changedTouches[0].clientY-finger.clientY
 if(Math.abs(dx)>60&&Math.abs(dx)>1.6*Math.abs(dy))showSlide(slide+(dx<0?1:-1))
 finger=null
},{passive:true})
function updateHeader(){
 $('#header').classList.toggle('solid',window.scrollY>18)
 const section=['ideas','goods','home'].find(s=>$('#'+s).getBoundingClientRect().top<innerHeight*.4)
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('here',a.hash==='#'+section))
}
window.addEventListener('scroll',updateHeader,{passive:true})
$('#categories').innerHTML=categories.map((c,i)=>action('category',i===0?'全部商品':c,'',i)).join('')
showSlide(0)
renderCatalog()
updateHeader()
