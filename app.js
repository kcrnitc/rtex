/* RTEX site behaviour: cart, search, menu, personalization, shop filters, product page, checkout. */
{
const {CONFIG,COLORS,COLL,FIELDS,P,byId,purl,esc,inr,im,fmtDate,waLink,icon,card,SORTS,filterList,CO_FIELDS}=window.RTEX;
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
let toastT;
const toast=msg=>{const t=$('#toast');t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2600)};

/* ============ CART STORE (shared by every page through localStorage) ============ */
const KEY='rtex-cart-v1';
let cart=[];
try{cart=JSON.parse(localStorage.getItem(KEY)||'[]');if(!Array.isArray(cart))cart=[]}catch(e){cart=[]}
cart=cart.filter(l=>byId(l.id)&&l.qty>0);
const listeners=[];
const save=()=>{
 try{localStorage.setItem(KEY,JSON.stringify(cart))}
 catch(e){try{localStorage.setItem(KEY,JSON.stringify(cart.map(l=>l.opts&&l.opts.photo?{...l,opts:{...l.opts,photo:null,photoLost:true}}:l)))}catch(e2){}}
 renderCart();listeners.forEach(f=>f());
};
addEventListener('storage',e=>{if(e.key===KEY){try{cart=JSON.parse(e.newValue||'[]')}catch(x){}renderCart();listeners.forEach(f=>f())}});
const lineKey=(id,color,opts)=>{const o={...opts};delete o.photo;delete o.photoName;return id+'|'+color+'|'+JSON.stringify(o)+(opts.photo?'|'+Date.now():'')};
const addToCart=(id,color,opts={},qty=1)=>{
 const k=lineKey(id,color,opts),ex=cart.find(l=>l.k===k);
 if(ex)ex.qty=Math.min(20,ex.qty+qty);else cart.push({k,id,color,opts,qty});
 save();openCart();
};
const totals=()=>{const sub=cart.reduce((s,l)=>s+byId(l.id).price*l.qty,0);const ship=sub===0||sub>=CONFIG.shipping.freeAbove?0:CONFIG.shipping.flat;return{sub,ship,total:sub+ship,count:cart.reduce((s,l)=>s+l.qty,0)}};
const optsText=o=>{const a=[];if(o.name)a.push('Name: '+o.name);if(o.names)a.push('Names: '+o.names);if(o.date)a.push('Date: '+fmtDate(o.date));if(o.year)a.push('Year: '+o.year);if(o.message)a.push('Message: “'+o.message+'”');if(o.photo||o.photoLost)a.push('Photo: '+(o.photoName||'attached'));return a};
const lineText=l=>{const p=byId(l.id);return `• ${p.name} (${COLORS[l.color]?.[0]||l.color}) × ${l.qty} — ${inr(p.price*l.qty)}`+optsText(l.opts).map(t=>'\n   '+t).join('')};

/* ============ CART DRAWER ============ */
const scrim=$('#scrim'),drawer=$('#drawer');
let lastFocus=null;
function openCart(){lastFocus=document.activeElement;closeSearch();drawer.classList.add('on');scrim.classList.add('on');drawer.setAttribute('aria-hidden','false');$('#cartClose').focus()}
const closeCart=()=>{drawer.classList.remove('on');scrim.classList.remove('on');drawer.setAttribute('aria-hidden','true');lastFocus&&lastFocus.focus&&lastFocus.focus()};
const lineHTML=(l,i)=>{const p=byId(l.id),o=l.opts||{};return `<div class="line"><img src="${o.photo||im(p.imgs[0])}" alt=""><div>
 <a class="n" href="${purl(p.id)}" style="text-decoration:none">${esc(p.name)}</a>
 <div class="o">${esc(COLORS[l.color]?.[0]||'')}${optsText(o).map(t=>' · '+esc(t)).join('')}</div>${o.photoLost?'<div class="warn">Photo needs re-uploading. Please add this item again.</div>':''}
 <div class="r"><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Decrease quantity">−</button><output aria-live="polite">${l.qty}</output><button data-q="${i}" data-d="1" aria-label="Increase quantity">+</button></div><span class="price">${inr(p.price*l.qty)}</span></div>
 <button class="rm" data-rm="${i}">Remove</button></div></div>`};
function renderCart(){
 const t=totals();const ct=$('#cartCt');ct.textContent=t.count;ct.hidden=!t.count;$('#cartBtn').setAttribute('aria-label',`Cart, ${t.count} item${t.count===1?'':'s'}`);
 $('#cartLines').innerHTML=cart.length?cart.map(lineHTML).join(''):`<div class="empty" style="margin-top:20px">Your cart is empty.<br><br><a class="btn pri sm" href="shop.html">Browse the shop</a></div>`;
 $('#cartFoot').innerHTML=cart.length?`<div class="tot"><span>Subtotal</span><span class="price">${inr(t.sub)}</span></div><p class="note">${t.sub>=CONFIG.shipping.freeAbove?'Free delivery on this order.':`Delivery ${inr(CONFIG.shipping.flat)}, free above ${inr(CONFIG.shipping.freeAbove)}.`} Made to order, dispatched in <span style="white-space:nowrap">${CONFIG.leadTime}</span>.</p><a class="btn pri" href="checkout.html">Checkout</a><a class="btn wa" target="_blank" rel="noopener" href="${waLink('Hi RTEX! I would like to order:\n'+cart.map(lineText).join('\n')+'\nSubtotal: '+inr(t.sub))}">${icon.wa}Order on WhatsApp</a>`:'';
}
const cartClick=e=>{const q=e.target.closest('[data-q]'),rm=e.target.closest('[data-rm]');
 if(q){const l=cart[+q.dataset.q];if(!l)return;l.qty=Math.max(1,Math.min(20,l.qty+ +q.dataset.d));save()}
 if(rm){cart.splice(+rm.dataset.rm,1);save()}};
drawer.addEventListener('click',cartClick);
$('#cartBtn').addEventListener('click',openCart);$('#cartClose').addEventListener('click',closeCart);scrim.addEventListener('click',()=>{closeCart();closeSearch()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const p=byId(b.dataset.add);addToCart(p.id,p.colors[0],{});toast('Added to cart')});

/* ============ SEARCH ============ */
const sEl=$('#search'),q=$('#q');
const openSearch=()=>{sEl.classList.add('on');sEl.setAttribute('aria-hidden','false');scrim.classList.add('on');setTimeout(()=>q.focus(),60);drawS()};
function closeSearch(){if(!sEl.classList.contains('on'))return;sEl.classList.remove('on');sEl.setAttribute('aria-hidden','true');if(!drawer.classList.contains('on'))scrim.classList.remove('on')}
const drawS=()=>{const v=q.value.trim();const l=v?filterList({c:'all',custom:false,sort:'featured',q:v}):P.filter(p=>p.feat).slice(0,5);
 $('#sres').innerHTML=(v?'':'<p class="note" style="padding:8px 6px">Popular right now</p>')+(l.length?l.map(p=>`<a href="${purl(p.id)}"><img src="${im(p.imgs[0])}" alt=""><span>${esc(p.name)}<small>${COLL[p.c].name}</small></span><span class="price">${inr(p.price)}</span></a>`).join(''):`<p class="note" style="padding:12px 6px">Nothing matches “${esc(v)}”. Try “lamp”, “calendar” or “photo”.</p>`)};
$('#searchBtn').addEventListener('click',openSearch);$('#searchClose').addEventListener('click',closeSearch);
q.addEventListener('input',drawS);
q.addEventListener('keydown',e=>{if(e.key==='Enter'){const v=q.value.trim();try{sessionStorage.setItem('rtex-q',v)}catch(x){}location.href='shop.html'+(v?'?q='+encodeURIComponent(v):'')}});

/* mobile menu */
const links=$('#links'),mb=$('#menuBtn');
const menu=on=>{links.classList.toggle('open',on);mb.setAttribute('aria-expanded',on)};
mb.addEventListener('click',()=>menu(!links.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeSearch();if(drawer.classList.contains('on'))closeCart();menu(false)}});

/* ============ PERSONALIZATION FIELDS (shared) ============ */
const PHOTOS={};
const readPhoto=file=>new Promise((res,rej)=>{
 if(!file||!/^image\//.test(file.type))return rej(new Error('Please choose an image file (JPG or PNG).'));
 if(file.size>15*1024*1024)return rej(new Error('That image is over 15 MB. Please choose a smaller one.'));
 const r=new FileReader();r.onerror=()=>rej(new Error('Could not read that file.'));
 r.onload=()=>{const i=new Image();i.onload=()=>{const m=900,s=Math.min(1,m/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);c.getContext('2d').drawImage(i,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.82))};i.onerror=()=>rej(new Error('Could not open that image.'));i.src=r.result};
 r.readAsDataURL(file);
});
const fieldsHTML=(p,fid)=>{
 const yr=new Date().getFullYear();
 const colors=`<fieldset class="fld" style="border:0;padding:0;margin:0"><span>Colour</span><div class="swatches">${p.colors.map((c,i)=>`<label><input type="radio" name="color" value="${c}"${i===0?' checked':''}><span><i style="background:${COLORS[c][1]}"></i>${COLORS[c][0]}</span></label>`).join('')}</div></fieldset>`;
 const pair=[],rest=[];
 p.custom.forEach(k=>{const d=FIELDS[k],req=p.req.includes(k),lab=((p.labels&&p.labels[k])||d.l)+(req?' *':''),id=`${fid}-${k}`;let h;
  if(d.t==='file')h=`<div class="fld" data-f="photo"><span>${lab}</span><label class="drop" for="${id}"><input type="file" id="${id}" name="photo" accept="image/*"><span class="pvw">${icon.up}</span><span class="t">Upload a photo<br><small>JPG or PNG. Clear, well-lit photos work best.</small></span></label></div>`;
  else if(d.t==='textarea')h=`<label class="fld" data-f="${k}"><span>${lab}</span><textarea id="${id}" name="${k}" maxlength="${d.max}" placeholder="${d.ph}"></textarea></label>`;
  else if(d.t==='year')h=`<label class="fld" data-f="${k}"><span>${lab}</span><select id="${id}" name="${k}"><option value="">Choose a year</option>${Array.from({length:8},(_,i)=>yr-2+i).map(y=>`<option>${y}</option>`).join('')}</select></label>`;
  else h=`<label class="fld" data-f="${k}"><span>${lab}</span><input id="${id}" name="${k}" type="${d.t}"${d.max?` maxlength="${d.max}"`:''}${d.ph?` placeholder="${d.ph}"`:''}></label>`;
  (['date','year','name','names'].includes(k)?pair:rest).push(h)});
 return colors+(pair.length?`<div class="two">${pair.join('')}</div>`:'')+rest.join('')+(p.custom.length?'':'<p class="note">This piece is not personalized. Choose a colour and add it to your cart.</p>');
};
const bindPhoto=(form,fid,after)=>{
 const inp=$('input[type=file]',form);if(!inp)return;
 inp.addEventListener('change',async()=>{const f=inp.files[0],box=inp.closest('.fld');box.classList.remove('bad');$('.ferr',box)?.remove();
  try{const data=await readPhoto(f);PHOTOS[fid]={data,name:f.name};$('.pvw',box).innerHTML=`<img src="${data}" alt="Uploaded photo preview">`;$('.t',box).innerHTML=`${esc(f.name)}<br><small>Tap to change</small>`;after&&after()}
  catch(err){box.insertAdjacentHTML('beforeend',`<span class="ferr">${esc(err.message)}</span>`);box.classList.add('bad')}});
};
const readFields=(form,p,fid,check=true)=>{
 const o={};let ok=true;
 if(check){$$('.fld',form).forEach(x=>x.classList.remove('bad'));$$('.fld .ferr',form).forEach(x=>x.remove())}
 p.custom.forEach(k=>{if(k==='photo'){if(PHOTOS[fid]){o.photo=PHOTOS[fid].data;o.photoName=PHOTOS[fid].name}}else{const el=form.elements[k];const v=el?el.value.trim():'';if(v)o[k]=v}});
 if(check)p.req.forEach(k=>{if(!o[k]){ok=false;const box=$(`.fld[data-f="${k}"]`,form);if(box){box.classList.add('bad');box.insertAdjacentHTML('beforeend',`<span class="ferr">${k==='photo'?'Please upload a photo.':'Please fill this in.'}</span>`)}}});
 const color=(form.querySelector('input[name=color]:checked')||{}).value||p.colors[0];
 return{ok,o,color};
};
const pageBase=()=>location.href.split(/[?#]/)[0].replace(/[^/]*$/,'');
const enquiryText=(p,color,o)=>`Hi RTEX! I'd like to personalize:\n${p.name} (${COLORS[color][0]}) — ${inr(p.price)}\n`+optsText(o).join('\n')+(o.photo?'\n(I will share the photo in this chat.)':'')+`\nLink: ${pageBase()}${purl(p.id)}`;

/* ============ PAGE: home (shadow scene toggle, also on collections page) ============ */
const lb=$('#lightBtn');
if(lb){let on=true;lb.addEventListener('click',()=>{on=!on;const s=$('#scene');$('.pj',s).style.opacity=on?1:0;$('.cut',s).setAttribute('fill',on?'#ffd28a':'#1b120b');lb.textContent=on?'Switch the lamp off':'Switch the lamp on';lb.setAttribute('aria-pressed',on)})}

/* ============ PAGE: shop + collection pages ============ */
const shopGrid=$('#shopGrid');
if(shopGrid){
 const fixed=document.body.dataset.coll||'';
 let qv='';try{qv=new URLSearchParams(location.search).get('q')||sessionStorage.getItem('rtex-q')||'';sessionStorage.removeItem('rtex-q')}catch(e){}
 const st={c:fixed||'all',custom:false,sort:'featured',q:qv};
 const bar=$('#shopBar'),sq=$('#shopQ');sq.value=st.q;
 const chips=[['all','All'],['moments','Moments'],['glow','Glow'],['shadows','Shadows']];
 bar.innerHTML=(fixed?'':chips.map(([v,t])=>`<button class="chip" data-c="${v}" aria-pressed="${st.c===v}">${t}</button>`).join(''))
  +`<button class="chip" data-cu aria-pressed="false">Personalizable only</button><label class="sr" for="shop-sort">Sort by</label><select id="shop-sort">${SORTS.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select>`;
 const draw=()=>{const l=filterList(st);$('#shopCount').textContent=`${l.length} piece${l.length===1?'':'s'}${st.q?` for “${st.q}”`:''}`;shopGrid.innerHTML=l.length?l.map(card).join(''):`<div class="empty">No pieces match. <button class="rm" id="clr">Clear filters</button></div>`;
  const cl=$('#clr');if(cl)cl.onclick=()=>{st.q='';st.custom=false;st.c=fixed||'all';sq.value='';$$('.chip',bar).forEach(x=>x.setAttribute('aria-pressed','cu' in x.dataset?false:x.dataset.c===st.c));draw()}};
 bar.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;if('cu' in b.dataset){st.custom=!st.custom;b.setAttribute('aria-pressed',st.custom)}else{st.c=b.dataset.c;$$('.chip[data-c]',bar).forEach(x=>x.setAttribute('aria-pressed',x===b))}draw()});
 bar.addEventListener('change',e=>{if(e.target.tagName==='SELECT'){st.sort=e.target.value;draw()}});
 sq.addEventListener('input',()=>{st.q=sq.value.trim();draw()});
 draw();
}

/* ============ PAGE: personalize studio ============ */
const zform=$('#zform');
if(zform){
 const zP=P.filter(p=>p.custom.length),zSel=$('#z-product');
 zSel.innerHTML=zP.map(p=>`<option value="${p.id}">${esc(p.name)} — ${inr(p.price)}</option>`).join('');
 let start='couple-silhouette-lamp';try{const v=new URLSearchParams(location.search).get('product');if(zP.some(p=>p.id===v))start=v}catch(e){}
 zSel.value=start;
 const zDraw=()=>{
  const p=byId(zSel.value),r=readFields(zform,p,'z',false),o=r.o,ph=PHOTOS.z;
  const nm=o.names||o.name||'Your name here',sub=[fmtDate(o.date),o.year].filter(Boolean).join(' · ')||'Add a date';
  $('#zPrev').innerHTML=`<img class="bgp" src="${im(p.imgs[0])}" alt="${esc(p.name)}"><div class="plq">${ph&&p.custom.includes('photo')?`<img class="ph" src="${ph.data}" alt="">`:`<i class="sw2" style="background:${COLORS[r.color][1]}"></i>`}<div><div class="nm">${esc(nm)}</div><div class="dt">${esc(sub)} · ${COLORS[r.color][0]}</div>${o.message?`<div class="ms">“${esc(o.message)}”</div>`:''}</div></div>`;
  $('#zWa').href=waLink(enquiryText(p,r.color,o));$('#zLink').href=purl(p.id);
 };
 const zBuild=()=>{const p=byId(zSel.value);delete PHOTOS.z;$('#zFields').innerHTML=fieldsHTML(p,'z');bindPhoto(zform,'z',zDraw);$('#zErr').textContent='';zDraw()};
 zSel.addEventListener('change',zBuild);
 zform.addEventListener('input',e=>{if(e.target!==zSel)zDraw()});
 zform.addEventListener('change',e=>{if(e.target.name==='color')zDraw()});
 zform.addEventListener('submit',e=>{e.preventDefault();const p=byId(zSel.value),r=readFields(zform,p,'z');if(!r.ok){$('#zErr').textContent='A few details are missing above.';return}$('#zErr').textContent='';addToCart(p.id,r.color,r.o);toast('Added to cart')});
 zBuild();
}

/* ============ PAGE: product ============ */
const pform=$('#pform');
if(pform){
 const p=byId(pform.dataset.id);
 /* gallery */
 const gt=$('#gt'),th=$$('#th button'),n=th.length;
 const cur=()=>Math.round(gt.scrollLeft/Math.max(1,gt.clientWidth));
 const go=i=>{i=Math.max(0,Math.min(n-1,i));gt.scrollTo({left:i*gt.clientWidth,behavior:'smooth'})};
 gt.addEventListener('scroll',()=>{const c=cur();th.forEach((b,i)=>b.setAttribute('aria-current',i===c))},{passive:true});
 th.forEach((b,i)=>b.addEventListener('click',()=>go(i)));
 $('#gp').onclick=()=>go(cur()-1);$('#gn').onclick=()=>go(cur()+1);
 gt.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();go(cur()-1)}if(e.key==='ArrowRight'){e.preventDefault();go(cur()+1)}});
 /* form */
 $('#pfields').innerHTML=fieldsHTML(p,'pp');
 let qty=1;
 const upd=()=>{$('#qv').textContent=qty;$('#pPrice').textContent=inr(p.price*qty);const r=readFields(pform,p,'pp',false);$('#pWa').href=waLink(enquiryText(p,r.color,r.o)+(qty>1?`\nQuantity: ${qty}`:''))};
 $('#qm').onclick=()=>{qty=Math.max(1,qty-1);upd()};$('#qp').onclick=()=>{qty=Math.min(20,qty+1);upd()};
 bindPhoto(pform,'pp',upd);pform.addEventListener('input',upd);pform.addEventListener('change',upd);
 pform.addEventListener('submit',e=>{e.preventDefault();const r=readFields(pform,p,'pp');if(!r.ok){$('#pErr').textContent='Please add the highlighted details.';$('.fld.bad',pform)?.scrollIntoView({block:'center',behavior:'smooth'});return}$('#pErr').textContent='';addToCart(p.id,r.color,r.o,qty);toast('Added to cart')});
 upd();
}

/* ============ PAGE: checkout ============ */
/* Payment gateway adapter. Razorpay flow once a backend exists:
   1. POST the order payload to CONFIG.payments.createOrderUrl. The server re-prices the cart from its own catalogue,
      creates a Razorpay order with the secret key, stores it, and returns {order_id, amount, currency, key_id}.
   2. Load https://checkout.razorpay.com/v1/checkout.js and open Razorpay with those values.
   3. Send razorpay_payment_id, razorpay_order_id and razorpay_signature to CONFIG.payments.verifyUrl.
      Only a server-verified signature (and ideally a webhook) marks an order as paid. The browser never decides that. */
const Payments={
 async start(payload){
  if(!CONFIG.payments.enabled)return{status:'not_configured'};
  const r=await fetch(CONFIG.payments.createOrderUrl,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  if(!r.ok)throw new Error('Could not start payment. Please try again.');
  const ord=await r.json();
  await new Promise((res,rej)=>{if(window.Razorpay)return res();const s=document.createElement('script');s.src='https://checkout.razorpay.com/v1/checkout.js';s.onload=res;s.onerror=()=>rej(new Error('Payment window failed to load.'));document.head.appendChild(s)});
  return new Promise(res=>{const rz=new window.Razorpay({key:ord.key_id||CONFIG.payments.keyId,order_id:ord.order_id,amount:ord.amount,currency:ord.currency,name:'RTEX',description:'Order '+payload.ref,
   prefill:{name:payload.customer.name,email:payload.customer.email,contact:payload.customer.phone},theme:{color:'#172B40'},
   handler:async resp=>{const v=await fetch(CONFIG.payments.verifyUrl,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(resp)});res({status:v.ok?'verifying':'verify_failed'})},
   modal:{ondismiss:()=>res({status:'dismissed'})}});rz.open()});
 }
};
const coForm=$('#coForm');
if(coForm){
 const sum=$('#coSum');
 const renderSum=()=>{const t=totals();
  sum.innerHTML=cart.length?`<div class="panel"><h2>Order summary</h2><div>${cart.map(lineHTML).join('')}</div>
   <div class="tot" style="font-size:15px"><span>Subtotal</span><span class="price">${inr(t.sub)}</span></div>
   <div class="tot" style="font-size:15px"><span>Delivery</span><span class="price">${t.ship?inr(t.ship):'Free'}</span></div>
   <div class="tot" style="font-weight:700;border-top:1px solid var(--line);padding-top:12px"><span>Total</span><span class="price">${inr(t.total)}</span></div>
   <p class="note">Prices include GST. Made to order, dispatched in ${CONFIG.leadTime} after proof approval.</p></div>`
  :`<div class="empty">Your cart is empty.<br><br><a class="btn pri sm" href="shop.html">Browse the shop</a></div>`;
  $('#payBtn').disabled=!cart.length};
 listeners.push(renderSum);sum.addEventListener('click',cartClick);renderSum();
 const DK='rtex-co-draft';
 try{const d=JSON.parse(sessionStorage.getItem(DK)||'{}');CO_FIELDS.forEach(([k])=>{if(d[k])coForm.elements[k].value=d[k]})}catch(e){}
 coForm.addEventListener('input',()=>{const d={};CO_FIELDS.forEach(([k])=>d[k]=coForm.elements[k].value);try{sessionStorage.setItem(DK,JSON.stringify(d))}catch(e){}});
 const buildPayload=c=>{const t=totals(),d=new Date(),pad=n=>String(n).padStart(2,'0');
  return{ref:'RTEX-'+d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate())+'-'+pad(d.getHours())+pad(d.getMinutes()),currency:'INR',
   items:cart.map(l=>{const p=byId(l.id),o={...l.opts},hasPhoto=!!o.photo;delete o.photo;return{sku:'RTEX-'+p.id,name:p.name,qty:l.qty,unit_price:p.price,colour:COLORS[l.color][0],personalization:{...o,photo:hasPhoto?'to be uploaded with order':undefined}}}),
   amounts:{subtotal:t.sub,shipping:t.ship,total:t.total,total_paise:t.total*100},customer:{name:c.name,phone:c.phone,email:c.email},
   shipping_address:{line1:c.line1,line2:c.line2,city:c.city,state:c.state,pin:c.pin,country:'IN'},notes:c.notes||''}};
 coForm.addEventListener('submit',async e=>{e.preventDefault();
  const c={};let ok=true;$$('.fld',coForm).forEach(x=>{x.classList.remove('bad');$('.ferr',x)?.remove()});
  const bad=(k,m)=>{ok=false;const b=$(`.fld[data-f="${k}"]`,coForm);b.classList.add('bad');b.insertAdjacentHTML('beforeend',`<span class="ferr">${m}</span>`)};
  CO_FIELDS.forEach(([k])=>c[k]=coForm.elements[k].value.trim());c.notes=coForm.elements.notes.value.trim();
  ['name','line1','city','state'].forEach(k=>{if(!c[k])bad(k,'Required.')});
  if(!/^(\+?91[\s-]?)?[6-9]\d{9}$/.test(c.phone.replace(/\s/g,'')))bad('phone','Enter a valid 10-digit Indian mobile number.');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email))bad('email','Enter a valid email address.');
  if(!/^[1-9]\d{5}$/.test(c.pin))bad('pin','Enter a 6-digit PIN code.');
  if(!cart.length){ok=false;$('#coErr').textContent='Your cart is empty.'}
  if(!ok){if(cart.length)$('#coErr').textContent='Please check the highlighted fields.';$('.fld.bad',coForm)?.scrollIntoView({block:'center',behavior:'smooth'});return}
  $('#coErr').textContent='';
  const payload=buildPayload(c);
  let res;try{res=await Payments.start(payload)}catch(err){$('#coErr').textContent=err.message;return}
  if(res.status==='not_configured'){
   const msg=`Hi RTEX! I would like to place order ${payload.ref.replace('DRAFT-','RTEX-')}:\n`+cart.map(lineText).join('\n')+`\nDelivery: ${payload.amounts.shipping?inr(payload.amounts.shipping):'Free'}\nTotal: ${inr(payload.amounts.total)}\n\nDeliver to: ${c.name}, ${c.line1}${c.line2?', '+c.line2:''}, ${c.city}, ${c.state} ${c.pin}\nPhone: ${c.phone} · Email: ${c.email}`+(c.notes?`\nNotes: ${c.notes}`:'');
   $('#coOut').innerHTML=`<div class="notice"><h3>Your order is ready to send</h3><p>Order ${esc(payload.ref.replace('DRAFT-','RTEX-'))} · ${cart.reduce((s,l)=>s+l.qty,0)} item${cart.reduce((s,l)=>s+l.qty,0)===1?'':'s'} · <b class="price">${inr(payload.amounts.total)}</b>. Send it on WhatsApp and we’ll reply with your design proof, delivery date and payment details.${cart.some(l=>l.opts&&l.opts.photo)?' Please attach your personalization photo in the same chat.':''}</p>
    <div class="row-btns"><a class="btn wa" target="_blank" rel="noopener" href="${waLink(msg)}">${icon.wa}Send order on WhatsApp</a><button type="button" class="btn ghost sm" id="cpy">Copy order details</button></div>
    <p class="note">Prefer email? Paste the copied details into an email to ${esc(CONFIG.email)}.</p></div>`;
   window.RTEX.lastOrderPayload=payload; /* the same order as JSON, ready for a payment gateway later */
   $('#cpy').onclick=async()=>{try{await navigator.clipboard.writeText(msg);toast('Order details copied')}catch(e){toast('Copy is blocked here. Select the text instead.')}};
   $('#coOut').scrollIntoView({block:'nearest',behavior:'smooth'});
  }else if(res.status==='dismissed'){$('#coErr').textContent='Payment window closed. Your cart is saved.'}
  else{$('#coOut').innerHTML=`<div class="notice"><h3>Confirming your payment</h3><p>We’re checking the payment with the bank. You’ll get a confirmation by email once it’s verified.</p></div>`}
 });
}

/* ============ PAGE: contact ============ */
const ct=$('#ctForm');
if(ct){const send=$('#ctSend');
 const upd=()=>{const f=ct.elements,n=f.n.value.trim(),ph=f.p.value.trim();send.href=waLink(`Hi RTEX${n?`, I'm ${n}`:''}${ph?' ('+ph+')':''}.\nTopic: ${f.t.value}\n\n${f.m.value.trim()}`)};
 ct.addEventListener('input',upd);ct.addEventListener('change',upd);upd();
 ct.addEventListener('submit',e=>e.preventDefault());
 send.addEventListener('click',e=>{if(!ct.elements.n.value.trim()||!ct.elements.m.value.trim()){e.preventDefault();$('#ctErr').textContent='Please add your name and a message.'}else $('#ctErr').textContent=''});}

$$('.yr').forEach(x=>x.textContent=new Date().getFullYear());
renderCart();
}
