
// ASH FASHION store logic: routing, cart, wishlist, account, checkout
// Data (products, images) lives in products.js
const CATS=[['mobiles','Mobiles','oneplus_15'],['laptops','Laptops','Hp_envy'],['gadgets','Audio & gadgets','Jbl_headphone'],['appliances','Home appliances','washing_machine'],['furniture','Furniture','sofa.1'],['fashion','Men’s fashion','dress_3']];
const SPEC={mobiles:['5G connectivity','AMOLED display, smooth refresh rate','Fast charging support','1-year brand warranty'],laptops:['Latest-generation processor','Fast SSD storage','Full HD display','1-year brand warranty'],gadgets:['Genuine product with box and bill','Works with phones and laptops','Compact and travel friendly','6-month to 1-year warranty'],appliances:['Energy-efficient design','Free delivery and installation','Brand service support','1-year warranty'],furniture:['Sturdy build, easy assembly','Free delivery','Fabric and wood finish','1-year warranty on manufacturing defects'],fashion:['Soft, breathable fabric','Regular fit','Machine washable','Easy 7-day returns']};
const SZ=['S','M','L','XL'];
const $=s=>document.querySelector(s),inr=n=>'₹'+n.toLocaleString('en-IN');
let mem={};const ld=(k,d)=>{try{const v=localStorage.getItem('ash_'+k);return v?JSON.parse(v):d}catch(e){return mem[k]??d}};
const sv=(k,v)=>{mem[k]=v;try{localStorage.setItem('ash_'+k,JSON.stringify(v))}catch(e){}};
let cart=ld('cart',{}),wish=ld('wish',[]),user=ld('user',null),users=ld('users',[]),orders=ld('orders',[]);
let S={cat:'all',sort:'pop',q:'',max:150000},sz='M',qty=1,tab='login',coupon=false,placed=null,sent=false,msg='';
const byId=id=>P.find(p=>p.id==id),cv=p=>'';
const toast=t=>{const e=$('#toast');e.textContent=t;e.className='s';clearTimeout(toast.t);toast.t=setTimeout(()=>e.className='',1800)};

const card=p=>`<article class="card"><a href="#product-${p.id}" class="im"><img${cv(p)} src="${IM[p.img]}" alt="${p.name}" loading="lazy"><span class="tag">${p.off}% off</span></a><button class="heart ${wish.includes(p.id)?'on':''}" data-w="${p.id}" aria-label="Save to wishlist">♥</button><div class="cb"><a href="#product-${p.id}" class="nm">${p.name}</a><div class="rt">★ ${p.rating} (${p.rv})</div><div class="pr"><b>${inr(p.price)}</b><s>${inr(p.old)}</s></div><button class="btn sm" data-a="${p.id}">Add to bag</button></div></article>`;
const grid=l=>`<div class="grid">${l.map(card).join('')}</div>`;
const items=()=>Object.keys(cart).map(id=>({p:byId(id),n:cart[id]}));
const totals=()=>{const s=items().reduce((a,i)=>a+i.p.price*i.n,0),d=coupon?Math.round(s*.1):0,sh=s-d>=999||!s?0:79;return{s,d,sh,t:s-d+sh}};
const PAGES={
home:()=>{const hot=[...P].sort((a,b)=>b.rating*b.rv-a.rating*a.rv).slice(0,8),fa=P.filter(p=>p.cat=='fashion').slice(0,4);
return`<div class="hero"><div><h1>Phones, laptops, home and style in one place.</h1><p>Shop genuine brands across six categories, with easy returns and free delivery over ₹999.</p><a class="btn" href="#shop">Explore all products</a> <a class="btn ghost" href="#categories">Browse categories</a></div>
<div class="mos"><img src="${IM.oneplus_15}" alt="OnePlus phone in hand"><img src="${IM['sofa.1']}" alt="Pink sofa in a living room"><img src="${IM.dress_3}" alt="Polo and trousers outfit"></div></div>
<section><h2>Shop by category</h2><div class="cats">${CATS.map(c=>`<button class="cat" data-cat="${c[0]}"><img src="${IM[c[2]]}" alt="${c[1]} category image"><span>${c[1]}</span></button>`).join('')}</div></section>
<section><div class="row"><h2>Trending now</h2><a href="#shop">Explore all</a></div>${grid(hot)}</section>
<section><div class="deal"><div><h2>Refresh your wardrobe</h2><p>Polos, shirts and trouser sets, up to 30% off this week.</p><button class="btn" data-cat="fashion">Explore men’s fashion</button></div><img src="${IM.dress_4}" alt="Pinstripe polo with denim"></div></section>
<section><div class="row"><h2>New in fashion</h2><a href="#shop" data-cat="fashion">Explore collection</a></div>${grid(fa)}</section>
<section class="trust"><div><b>Free delivery</b><span>On orders over ₹999</span></div><div><b>7-day returns</b><span>No questions asked</span></div><div><b>Brand warranty</b><span>On every electronic item</span></div><div><b>Secure payment</b><span>UPI, cards and cash on delivery</span></div></section>`},

shop:()=>{let l=P.filter(p=>(S.cat=='all'||p.cat==S.cat)&&p.price<=S.max&&p.name.toLowerCase().includes(S.q.toLowerCase()));
l.sort({pop:(a,b)=>b.rv-a.rv,lo:(a,b)=>a.price-b.price,hi:(a,b)=>b.price-a.price,rate:(a,b)=>b.rating-a.rating}[S.sort]);
return`<section><h2>${S.q?`Results for “${S.q}”`:'Explore products'}</h2><div class="shop"><aside class="side"><h3>Category</h3>${[['all','All products'],...CATS].map(c=>`<label><input type="radio" name="cat" value="${c[0]}" ${S.cat==c[0]?'checked':''}>${c[1]}</label>`).join('')}<h3>Max price: ${inr(S.max)}</h3><input type="range" id="mx" min="500" max="150000" step="500" value="${S.max}" aria-label="Maximum price"></aside>
<div><div class="bar"><span>${l.length} products</span><select id="so" aria-label="Sort by" style="width:auto"><option value="pop" ${S.sort=='pop'?'selected':''}>Most popular</option><option value="lo" ${S.sort=='lo'?'selected':''}>Price: low to high</option><option value="hi" ${S.sort=='hi'?'selected':''}>Price: high to low</option><option value="rate" ${S.sort=='rate'?'selected':''}>Top rated</option></select></div>${l.length?grid(l):'<div class="empty"><h2>No products found</h2><p>Try a different search or raise the price limit.</p></div>'}</div></div></section>`},

categories:()=>`<section><h2>Explore all categories</h2><div class="cats">${CATS.map(c=>`<button class="cat" data-cat="${c[0]}"><img src="${IM[c[2]]}" alt="${c[1]} category image"><span>${c[1]} (${P.filter(p=>p.cat==c[0]).length})</span></button>`).join('')}</div></section>`,

product:id=>{const p=byId(id);if(!p)return PAGES.shop();const rel=P.filter(x=>x.cat==p.cat&&x.id!=p.id).slice(0,4);
return`<section><div class="pd"><div class="big"><img${cv(p)} src="${IM[p.img]}" alt="${p.name}"></div><div><a href="#shop" data-cat="${p.cat}" class="rt">← ${CATS.find(c=>c[0]==p.cat)[1]}</a><h1>${p.name}</h1><div class="rt">★ ${p.rating} · ${p.rv} reviews</div><p class="price">${inr(p.price)}<s>${inr(p.old)}</s><span class="off">${p.off}% off</span></p>
${p.cat=='fashion'?`<b>Size</b><div class="sz">${SZ.map(s=>`<button data-sz="${s}" class="${s==sz?'on':''}">${s}</button>`).join('')}</div>`:''}
<div class="qty"><button data-pq="-1" aria-label="Fewer">−</button><span>${qty}</span><button data-pq="1" aria-label="More">+</button></div><p><button class="btn" data-a="${p.id}" data-n="${qty}">Add to bag</button> <button class="btn ghost" data-w="${p.id}">${wish.includes(p.id)?'Saved to wishlist':'Save to wishlist'}</button></p>
<h3>Product highlights</h3><ul class="spec">${SPEC[p.cat].map(s=>`<li>${s}</li>`).join('')}</ul></div></div></section><section><h2>You may also like</h2>${grid(rel)}</section>`},

cart:()=>{const it=items(),t=totals();if(!it.length)return`<div class="empty"><h2>Your bag is empty</h2><p>Discover products you’ll love and add them here.</p><a class="btn" href="#shop">Explore products</a></div>`;
return`<section><h2>Shopping bag</h2><div class="two"><div class="box">${it.map(i=>`<div class="line"><img src="${IM[i.p.img]}" alt="${i.p.name}"><div><a href="#product-${i.p.id}" class="nm">${i.p.name}</a><div>${inr(i.p.price)}</div><div class="qty"><button data-q="${i.p.id}:-1" aria-label="Fewer">−</button><span>${i.n}</span><button data-q="${i.p.id}:1" aria-label="More">+</button></div></div><div><b>${inr(i.p.price*i.n)}</b><br><button class="rt" style="border:0;background:none;cursor:pointer;color:#d33" data-rm="${i.p.id}">Remove</button></div></div>`).join('')}</div>
<div class="box sum"><h3>Order summary</h3><div><span>Subtotal</span><span>${inr(t.s)}</span></div>${coupon?`<div class="ok"><span>ASH10 applied</span><span>−${inr(t.d)}</span></div>`:`<div class="f"><div class="c2" style="grid-template-columns:1fr auto"><input id="cp" placeholder="Coupon code (try ASH10)" aria-label="Coupon code"><button class="btn ghost" id="ap">Apply</button></div></div>`}<div><span>Delivery</span><span>${t.sh?inr(t.sh):'Free'}</span></div><div class="t"><span>Total</span><span>${inr(t.t)}</span></div><a class="btn" style="display:block;text-align:center;margin-top:12px" href="#checkout">Continue to checkout</a></div></div></section>`},

checkout:()=>{if(placed)return`<div class="empty narrow"><h2>Order placed</h2><p class="ok">Order ${placed.id} is confirmed.</p><p>We’ll deliver to ${placed.city} in 3 to 5 days. You paid ${inr(placed.total)} by ${placed.pay}.</p><a class="btn" href="#shop" data-clr>Continue shopping</a></div>`;
const it=items(),t=totals();if(!it.length)return PAGES.cart();
return`<section><h2>Checkout</h2><div class="two"><form class="box f" id="co"><h3>Delivery details</h3><div class="c2"><label>Full name<input name="name" required value="${user?user.name:''}"></label><label>Phone<input name="ph" required pattern="[0-9]{10}" title="10-digit mobile number" inputmode="numeric"></label></div><label>Address<textarea name="ad" rows="2" required></textarea></label><div class="c2"><label>City<input name="city" required></label><label>PIN code<input name="pin" required pattern="[0-9]{6}" title="6-digit PIN code" inputmode="numeric"></label></div>
<h3>Payment</h3><div class="pay"><label><input type="radio" name="pay" value="UPI" checked> UPI</label><label><input type="radio" name="pay" value="card"> Card</label><label><input type="radio" name="pay" value="cash on delivery"> Cash on delivery</label></div><button class="btn">Place order · ${inr(t.t)}</button></form>
<div class="box sum"><h3>${it.length} item${it.length>1?'s':''}</h3>${it.map(i=>`<div><span>${i.p.name} × ${i.n}</span><span>${inr(i.p.price*i.n)}</span></div>`).join('')}<div class="t"><span>Total</span><span>${inr(t.t)}</span></div></div></div></section>`},

wishlist:()=>{const l=wish.map(byId).filter(Boolean);return`<section><h2>Saved items</h2>${l.length?grid(l):'<div class="empty"><h2>Nothing saved yet</h2><p>Tap the heart on any product to add it to your saved list.</p><a class="btn" href="#shop">Explore products</a></div>'}</section>`},

account:()=>user?`<section class="narrow"><h2>Hi, ${user.name}</h2><div class="box"><p>${user.email}</p><h3>Your orders</h3>${orders.length?orders.map(o=>`<div class="line" style="grid-template-columns:1fr auto"><span>${o.id} · ${o.n} item${o.n>1?'s':''}</span><b>${inr(o.total)}</b></div>`).join(''):'<p>No orders yet.</p>'}<button class="btn ghost" id="lo">Sign out</button></div></section>`:
`<section class="narrow"><h2>${tab=='login'?'Sign in':'Create account'}</h2><div class="tabs"><button data-tab="login" class="${tab=='login'?'on':''}">Sign in</button><button data-tab="reg" class="${tab=='reg'?'on':''}">Register</button></div><form class="box f" id="au">${tab=='reg'?'<label>Full name<input name="name" required></label>':''}<label>Email<input name="email" type="email" required></label><label>Password<input name="pw" type="password" minlength="6" required></label>${msg?`<p style="color:#d33;margin:0">${msg}</p>`:''}<button class="btn">${tab=='login'?'Sign in':'Create account'}</button><small style="color:var(--mut)">Demo store: details stay in this browser only.</small></form></section>`,

about:()=>`<section class="ab"><div><h2>Everyday things, done right</h2><p>ASH FASHION started with a simple idea: buying a phone, a sofa or a good shirt should feel equally easy. We list genuine products from trusted brands, show honest prices and ship them quickly.</p><p>Every order comes with a 7-day return window and brand warranty on electronics. If something is wrong, our team in Chennai fixes it.</p><a class="btn" href="#shop">Explore products</a></div><img src="${IM.dress_5}" alt="Sage polo with white trousers outfit"></section>`,

contact:()=>`<section class="narrow"><h2>Contact us</h2>${sent?'<div class="box"><p class="ok">Thanks, your message is in. We reply within one working day.</p></div>':`<form class="box f" id="ct"><label>Name<input required></label><label>Email<input type="email" required></label><label>How can we help?<textarea rows="4" required></textarea></label><button class="btn">Send message</button></form>`}<p style="color:var(--mut)">Prefer email? support@ash.example · Mon to Sat, 9am to 6pm.</p></section>`};

function draw(){const h=(location.hash||'#home').slice(1),pg=h.startsWith('product-')?'product':h,id=h.startsWith('product-')?+h.slice(8):0;
$('#app').innerHTML=(PAGES[pg]||PAGES.home)(id);$('#cn').textContent=Object.values(cart).reduce((a,b)=>a+b,0);$('#wn').textContent=wish.length;$('#acc').textContent=user?user.name.split(' ')[0]:'Sign in';
document.querySelectorAll('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')=='#'+pg))}
const go=h=>{if(location.hash=='#'+h)draw();else location.hash=h};
addEventListener('hashchange',()=>{if(location.hash!='#checkout')placed=null;sz='M';qty=1;msg='';sent=false;draw();scrollTo(0,0)});
const cnt=()=>{$('#cn').textContent=Object.values(cart).reduce((a,b)=>a+b,0);$('#wn').textContent=wish.length};const add=(id,n=1)=>{cart[id]=(cart[id]||0)+n;sv('cart',cart);toast('Added to bag');cnt()};
document.addEventListener('click',e=>{const t=e.target.closest('[data-a],[data-w],[data-cat],[data-q],[data-rm],[data-sz],[data-pq],[data-tab],[data-clr],#ap,#lo,#go');if(!t)return;const d=t.dataset;
if(d.a)add(d.a,+d.n||1);else if(d.w){const i=+d.w;wish=wish.includes(i)?wish.filter(x=>x!=i):[...wish,i];sv('wish',wish);const on=wish.includes(i);toast(on?'Saved to wishlist':'Removed from wishlist');if(location.hash=='#wishlist')return draw();t.classList.toggle('on',on);if(t.classList.contains('btn'))t.textContent=on?'Saved to wishlist':'Save to wishlist';cnt()}
else if(d.cat){S.cat=d.cat;S.q='';go('shop')}else if(d.q){const[i,n]=d.q.split(':');cart[i]+=+n;if(cart[i]<1)delete cart[i];sv('cart',cart);draw()}
else if(d.rm){delete cart[d.rm];sv('cart',cart);draw()}else if(d.sz){sz=d.sz;draw()}else if(d.pq){qty=Math.max(1,qty+ +d.pq);draw()}else if(d.tab){tab=d.tab;msg='';draw()}
else if(t.id=='ap'){if($('#cp').value.trim().toUpperCase()=='ASH10'){coupon=true;draw()}else toast('Coupon not valid')}else if(t.id=='lo'){user=null;sv('user',null);draw()}
else if(t.id=='go'){S.q=$('#q').value;S.cat='all';go('shop')}else if('clr' in d){placed=null}});
$('#q').addEventListener('keydown',e=>{if(e.key=='Enter')$('#go').click()});
document.addEventListener('change',e=>{const t=e.target;if(t.name=='cat'){S.cat=t.value;draw()}else if(t.id=='mx'){S.max=+t.value;draw()}else if(t.id=='so'){S.sort=t.value;draw()}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,v=Object.fromEntries(new FormData(f));
if(f.id=='co'){const t=totals(),o={id:'AF'+Date.now().toString().slice(-7),n:Object.values(cart).reduce((a,b)=>a+b,0),total:t.t};orders=[o,...orders];sv('orders',orders);placed={...o,city:v.city,pay:v.pay};cart={};sv('cart',cart);coupon=false;draw();scrollTo(0,0)}
else if(f.id=='au'){if(tab=='reg'){if(users.some(u=>u.email==v.email)){msg='That email is already registered.';return draw()}users.push(v);sv('users',users);user=v}else{const u=users.find(u=>u.email==v.email&&u.pw==v.pw);if(!u){msg='Email or password is incorrect.';return draw()}user=u}sv('user',user);msg='';go('account')}
else if(f.id=='ct'){sent=true;draw()}});
draw();
