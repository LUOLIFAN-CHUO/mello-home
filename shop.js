'use strict';
const $ = selector => document.querySelector(selector)
const products = [
  [1,'マッシュルームランプ','照明',6980,'オレンジ','スチール（焼付塗装）｜直径25 × 高さ29cm','丸いシェードが手元をやさしく照らします。ベッドサイドやソファの脇に置いて、おやすみ前の読書のおともに。'],
  [2,'ラウンジチェア','家具',24980,'モスグリーン','スチール（クロムめっき）、布地｜幅72 × 奥行76 × 高さ71cm','なめらかに曲げたパイプに、厚みのあるクッションを合わせました。ゆったりとした座面に腰を下ろすと、自然にひじを預けられます。'],
  [3,'ストライプマグ','食器',1650,'ブルー','陶器（釉薬仕上げ）｜容量350mL','手描きならではの濃淡が楽しめる、青と白のストライプ。大きな持ち手に指がすっと入り、たっぷりのカフェラテも飲みやすい形です。'],
  [4,'チェッククッション','雑貨',3300,'クリームイエロー','綿混生地、ポリエステル｜縦45 × 横45cm','ふっくらとしたパイルで市松模様を織り上げました。中材付きで、カバーは取り外して洗えます。'],
  [5,'コーデュロイソファ','家具',39980,'コバルトブルー','コーデュロイ、高反発ウレタン｜幅92 × 奥行105 × 高さ70cm','低めの座面と厚い背もたれが、体をゆったりと包み込む一人掛けソファ。やわらかな畝の感触に、つい長居したくなります。'],
  [6,'ウェーブベース','雑貨',3850,'チェリーレッド','陶器（つやあり）｜直径16 × 高さ25cm','波打つ口元に花の茎が収まり、一輪でも姿が決まる花瓶です。花のない日も、つややかな赤が棚のアクセントに。'],
  [7,'和紙のテーブルランプ','照明',7980,'オフホワイト','和紙、竹、金属｜直径31 × 高さ38cm','細い竹ひごに張った和紙を通して、やわらかな光が広がります。小さなサイドテーブルにも置きやすい三脚タイプです。'],
  [8,'ガラスのデザートボウル','食器',2200,'アップルグリーン','型押しガラス｜直径13 × 高さ10cm','花びらのような縁が光を受けて、食卓に淡い緑の影を落とします。短い脚で安定感があり、アイスや季節の果物にぴったりです。']
].map(([id,name,cat,price,color,material,desc])=>({id,name,cat,price,color,material,desc}))
const slides = [
  {img:'room',alt:'日差しが入るリビングに置いた青いソファとオレンジのランプ',title:'暮らしに、彩りを。',intro:'毎日を少し楽しくする、家具と雑貨。',wall:'#f9d38d',wash:'#f8dfafdb',shift:'-65vw',spots:[[5,62,48],[1,84.2,37]],items:[5,1,4,6],note:'リビングの主役は、深いブルーの一人掛けソファ。木の床になじむオレンジのランプを添えて、ふたつの色を淡いチェックのクッションでつなぎます。'},
  {img:'breakfast',alt:'青いストライプのマグと緑のガラスの器を並べた食卓',title:'朝を、ゆっくり。',intro:'お気に入りの器で、季節の果物を。',wall:'#bad7e9',wash:'#cbe4f3e0',shift:'-73vw',spots:[[3,53,56],[8,81,36]],items:[3,8,6],note:'窓辺のテーブルに、青と白のマグカップと緑のガラスの器を並べて。朝の光がガラスを通り抜けて、テーブルの上にきらきらと揺れます。'},
  {img:'reading',alt:'窓辺の緑のラウンジチェアと和紙のランプ',title:'窓辺で、読書。',intro:'ひとりの時間に、やさしい灯りを。',wall:'#edbeae',wash:'#f0c6b3e6',shift:'-77vw',spots:[[2,62,57],[7,86.6,28]],items:[2,7,4],note:'椅子を窓に対して少し斜めに置くと、本に直射日光が当たりにくくなります。夕暮れには、隣のテーブルに置いた和紙のランプを灯して。'}
]
const categories = ['すべて','家具','照明','食器','雑貨']
const get = id => products.find(p=>p.id===Number(id))
// ひらがな・カタカナや全角・半角の違いを吸収する
const normalize = text => text.normalize('NFKC').trim().toLowerCase()
  .replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96))
const keywords = {
  1:'テーブルライト 卓上ライト オレンジ色 橙', 2:'イス 緑', 3:'マグカップ 青 縞',
  4:'黄 インテリア', 5:'青 ソファー 1人掛け', 6:'花びん フラワーベース 赤',
  7:'ライト 卓上ライト 白', 8:'緑 デザートカップ'
}
const freeShippingAt = 11000
const shippingCost = 660
const yen = n => '¥'+n.toLocaleString('ja-JP')
const money = n => yen(n)+'（税込）'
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
  const count=Object.values(cart).reduce((a,b)=>a+b,0)
  $('#count').textContent=count
  $('.tools [data-action=cart]').setAttribute('aria-label',`カート（${count}点）`)
  $('.tools [data-action=saved]').classList.toggle('has-saved',!!saved.size)
  document.querySelectorAll('.save').forEach(btn=>{
    const id=Number(btn.dataset.id)
    btn.setAttribute('aria-pressed',saved.has(id))
    btn.setAttribute('aria-label',get(id).name+(saved.has(id)?'をお気に入りから削除':'をお気に入りに追加'))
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
  $('#scene').innerHTML=`<div class="photo"><img fetchpriority="high" src="assets/${s.img}.webp" alt="${s.alt}">${s.spots.map(([id,x,y])=>`<button class="hotspot" data-action="detail" data-id="${id}" aria-label="${get(id).name}の詳細を見る" style="--x:${x}%;--y:${y}%">${icon('plus')}<span>${get(id).name}　${money(get(id).price)}</span></button>`).join('')}</div>`
  $('#title').innerHTML=s.title+`<svg viewBox="0 0 170 22" preserveAspectRatio="none" aria-hidden="true"><path d="M1 16Q55 -3 162 4Q170 5 168 10Q167 12 160 11Q105 5 4 21Q0 21 1 16" fill="var(--blue)"/></svg>`
  $('#intro').innerHTML=s.intro.replace(/、(.+)$/,'、<span>$1</span>')
  $('#current').textContent='0'+(slide+1)
  $('.line i').style.transform='translateX('+slide*100+'%)'
}
const addLabel = price => `カートに入れる<span>${money(price)}</span>`
const favorite=id=>action('favorite',icon('heart'),'iconbtn save',id)
function tiles(list){
  return list.map(p=>`<article class="tile">
    <button class="product" data-action="detail" data-id="${p.id}" aria-label="${p.name}、${money(p.price)}"><span class="box">${image(p)}</span><span class="name">${p.name}</span><span class="price">${money(p.price)}</span></button>
    ${favorite(p.id)}${action('quick',icon('plus'),'iconbtn quick',p.id,p.name+'をカートに入れる')}
   </article>`).join('')
}
function renderCatalog(){
  $('#goods-title').textContent=expanded?'すべての商品':'人気のアイテム'
  $('#filters').innerHTML=categories.map((c,i)=>`<button data-action="filter" data-id="${i}" aria-pressed="${category===i}">${c}</button>`).join('')
  $('#browse').innerHTML=(expanded?'人気商品に戻る':'すべて見る')+icon('right')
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
const shipping = `送料は全国一律${money(shippingCost)}です。商品合計が${money(freeShippingAt)}以上で送料無料となります。発送の目安はご注文から2〜4営業日です。`
const returns = '返品・交換は、未使用で付属品や外箱がそろっている場合に限り、商品到着後7日以内に承ります。'
const demo = 'ポートフォリオ用のデモサイトです。実際の注文・決済・配送は行いません。'
const info={
  about:['melloについて','色や手触りに心が弾む、毎日使いたくなる家具や雑貨。mello は、そんな暮らしの道具を集めた架空のインテリアショップです。','どんな色を合わせようか迷ったら、お部屋のコーディネートをのぞいてみてください。写真の「＋」から気になるアイテムの詳細をご覧いただけます。',demo],
  shipping:['配送・返品・交換',demo,shipping,returns],
  care:['お手入れ方法','布張りの家具やクッションは、やわらかいブラシでほこりを払います。汚れが気になるときは、固く絞った布でこすらずに軽く押さえてください。','ガラスや陶器は急な温度変化を避け、やわらかいスポンジで洗ってください。照明は電源を切り、十分に冷めてからお手入れを。和紙のシェードには乾いたやわらかいブラシをお使いください。']
}
const menuRow=(op,name,id)=>action(op,name+icon('right'),'row sep',id)
const empty=(symbol,text)=>`<div class="empty">${icon(symbol)}<p>${text}</p>${action('shop','商品を見る'+icon('right'),'primary')}</div>`
const stepper=(id,n)=>`<div class="stepper">${action('decrease',icon('minus'),'iconbtn',id,'数量を減らす').replace('<button',n===1?'<button disabled':'<button')}<span aria-live="polite">${n}</span>${action('increase',icon('plus'),'iconbtn',id,'数量を増やす').replace('<button',n>=99?'<button disabled':'<button')}</div>`
const cartRows=(editable)=>Object.keys(cart).map(key=>{
  const p=get(key)
  return `<div class="cart-item">${editable?action('detail',image(p),'',p.id):'<div style="flex:0 0 25%">'+image(p)+'</div>'}<div><div class="row"><strong>${p.name}</strong><span>${money(cart[key]*p.price)}</span></div><small>${p.color}${editable?'':' × '+cart[key]}</small>${editable?'<div class="row">'+stepper(key,cart[key])+action('remove','削除','textbtn',key)+'</div>':''}</div></div>`
}).join('')
function totals(){
 const subtotal=Object.keys(cart).reduce((n,id)=>n+cart[id]*get(id).price,0)
 const shipping=subtotal>=freeShippingAt||!subtotal?0:shippingCost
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
 const summary=`<div class="row"><span>商品小計</span><span>${money(subtotal)}</span></div><div class="row"><span>送料</span><span>${fee?money(fee):'無料'}</span></div>`
 if(type==='menu'){
  title='メニュー'
  body=menuRow('home','ホーム')+menuRow('shop','商品一覧')+menuRow('new','新着商品')+menuRow('ideas','お部屋のコーディネート')+menuRow('about','melloについて')+'<h3>カテゴリー</h3>'+categories.slice(1).map((cat,i)=>menuRow('category',cat,i+1)).join('')
 }else if(type==='search'){
  title='商品を検索'
  body=`<div class="searchbox">${icon('search')}<input type="search" maxlength="60" placeholder="商品名・色・素材で検索" id="query" aria-label="商品名・色・素材で検索" autocomplete="off"></div><div id="results"></div>`
 }else if(type==='saved'||type==='new'){
  title=type==='new'?'新着商品':'お気に入り'
  const list=type==='new'?[6,8,2,1].map(get):[...saved].reverse().map(get)
  body=list.length?'<div class="grid">'+tiles(list)+'</div>':empty('heart','気になる商品のハートを押すと、ここに表示されます。')
 }else if(type==='story'){
  const s=slides[id]
  title=s.title
  body=`<img class="scene-detail" src="assets/${s.img}.webp" alt="${s.alt}"><p>${s.note}</p><div class="grid">${tiles(s.items.map(get))}</div>`
 }else if(info[type]){
  const [head,...paragraphs]=info[type]
  title=head
  body=(type==='about'?'<img class="scene-detail" src="assets/room.webp" alt="青いソファとオレンジのランプのあるリビング">':'')+paragraphs.map(p=>'<p>'+p+'</p>').join('')
  if(type==='about')bottom=action('shop','すべての商品を見る'+icon('right'),'primary')
 }else if(type==='detail'){
  const p=get(id)
  title=p.name
  body=`<img class="hero-detail" src="assets/${p.id}.webp" alt="${p.name}"><div class="row detail-price"><span>${money(p.price)}</span><span>${p.color}</span></div><small>${p.material}</small><p>${p.desc}</p>
  <div class="row sep">数量 ${stepper(id,view.qty)}</div><details><summary>配送・返品・交換</summary><p>${shipping}</p><p>${returns}</p><p>${demo}</p></details>`
  bottom=favorite(id)+action('add',addLabel(p.price*view.qty),'primary',id)
 }else if(type==='cart'){
  title='カート'
  body=subtotal?cartRows(true):empty('bag','カートに商品が入っていません。')
  if(subtotal){
   body+=`<p>${fee?'あと'+yen(freeShippingAt-subtotal)+'で送料無料です。':'このご注文は送料無料です。'}</p><small>${demo}</small>`
   bottom=summary+action('checkout','レジに進む<span>'+money(total)+'</span>'+icon('right'),'primary')
  }
 }else if(type==='checkout'){
  title='ご注文内容の確認'
  body=cartRows(false)+`<h3>お届け先</h3><p>${demo} 架空の情報を入力してください。入力内容は送信・保存されません。</p>
   <form id="order" novalidate autocomplete="off">
    <label>お名前<input required name="fullName" maxlength="50" placeholder="例　山田 太郎"></label>
    <label>郵便番号<input required name="postal" maxlength="9" type="text" inputmode="numeric" placeholder="例　123-4567"></label>
    <label>都道府県<select required name="prefecture"><option value="">選択してください</option>${prefectures.map(name=>`<option>${name}</option>`).join('')}</select></label>
    <label>市区町村<input required name="city" maxlength="60" placeholder="例　千代田区"></label>
    <label>町名・番地<input required name="street" maxlength="100" placeholder="例　丸の内1-2-3"></label>
    <label>建物名・部屋番号（任意）<input name="building" maxlength="100" placeholder="例　メロウハイツ 101号室"></label>
    <label>電話番号<input required name="phone" type="tel" maxlength="15" placeholder="例　090-1234-5678"></label>
   </form>`
  bottom=summary+`<button class="primary" form="order">注文を体験する<span>${money(total)}</span></button>`
 }else if(type==='done'){
  title='ご注文体験の完了'
  body=empty('check','ご利用ありがとうございました。デモのため、実際のご注文やお支払いは発生していません。')
 }
 document.body.append(notice)
 drawer.innerHTML=`<div class="panelhead">${stack.length>1?action('back',icon('right','flip'),'iconbtn back','','戻る'):''}<h2 id="paneltitle">${title}</h2>${action('close',icon('x'),'iconbtn','','閉じる')}</div><div class="panelbody">${body}</div>${bottom?'<div class="drawer-actions">'+bottom+'</div>':''}`
 if(!drawer.open)drawer.showModal()
 if(type==='search'){
   const input=$('#query')
   input.value=view.query
   input.oninput=()=>{
     view.query=input.value
     const query=normalize(view.query).split(/\s+/)
     // 商品の属性を優先し、該当がないときだけ説明文も検索する
     const search=includeDescription=>products.filter(p=>{
       const text=normalize([p.cat,p.name,p.color,p.material,keywords[p.id],includeDescription?p.desc:''].join(' '))
       return query.every(word=>text.includes(word))
     })
     const direct=search(false)
     const matches=direct.length?direct:search(true)
     $('#results').innerHTML=matches.length?'<div class="grid">'+tiles(matches)+'</div>':'<p role="status">該当する商品がありません。「ランプ」や「ブルー」で検索してみてください。</p>'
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
   inform(saved.has(id)?'お気に入りに追加しました':'お気に入りから削除しました')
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
    $('[data-action=add]').innerHTML=addLabel(get(id).price*view.qty)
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
   if(capped||op==='quick')inform(capped?'同じ商品は99点までです':'カートに入れました')
   break
  }
  default:openPanel(op,id||0)
 }
})
const prefectures = [
 '北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県',
 '茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県',
 '新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県',
 '三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県',
 '鳥取県','島根県','岡山県','広島県','山口県',
 '徳島県','香川県','愛媛県','高知県',
 '福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'
]

// 番号の表記ゆれを整え、国内の固定電話・携帯電話・IP電話の形式を確認する
function validPhone(value){
 const digits=value.replaceAll('-','')
 if(/^0[5789]0/.test(digits))return /^0[5789]0(-?)\d{4}\1\d{4}$/.test(value)
 return /^0[1-9]\d{8}$/.test(digits) && (/^\d+$/.test(value)||/^0\d{1,4}-\d{1,4}-\d{4}$/.test(value))
}

function orderError(name,value){
 switch(name){
  case 'fullName':
   return /^[\p{L}\p{M} ・.'’\-]+$/u.test(value)&&/\p{L}/u.test(value)?'':'お名前を入力してください。数字や絵文字は使えません。'
  case 'postal':
   return /^\d{3}-?\d{4}$/.test(value)?'':'郵便番号は7桁で入力してください（例 123-4567）。'
  case 'prefecture':
   return prefectures.includes(value)?'':'都道府県を選択してください。'
  case 'city':
   return /\p{L}/u.test(value)?'':'市区町村を入力してください。'
  case 'street':
   return /[\p{L}\d]/u.test(value)?'':'町名・番地を入力してください。'
  case 'phone':
   return validPhone(value)?'':'国内の電話番号を市外局番から10桁または11桁で入力してください。'
 }
}

function validateOrder(form){
 let firstError
 for(const field of form.querySelectorAll('[required]')){
  let value=field.value.normalize('NFKC').trim()
  if(field.name==='postal'||field.name==='phone')value=value.replace(/[ー−‐‑–]/g,'-')
  const message=orderError(field.name,value)
  field.parentElement.querySelector('.error')?.remove()
  if(!message)continue
  const error=document.createElement('small')
  error.className='error'
  error.id=field.name+'-error'
  error.textContent=message
  field.setAttribute('aria-invalid','true')
  field.setAttribute('aria-describedby',error.id)
  field.after(error)
  field.oninput=()=>{
   field.removeAttribute('aria-invalid')
   field.removeAttribute('aria-describedby')
   error.remove()
  }
  firstError??=field
 }
 firstError?.focus()
 return !firstError
}

document.addEventListener('submit',e=>{
 if(e.target.id!=='order')return
 e.preventDefault()
 if(!validateOrder(e.target))return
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
$('#categories').innerHTML=categories.map((c,i)=>action('category',i===0?'商品一覧':c,'',i)).join('')
showSlide(0)
renderCatalog()
updateHeader()
