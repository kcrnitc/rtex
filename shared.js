/* RTEX shared data and pure render helpers.
   Used by the browser (app.js) and by build.mjs, which writes the static pages.
   Edit products, prices and settings here, then run: node build.mjs */
(function(G){
const CONFIG={
  whatsapp:'919074794129',     // WhatsApp number with country code, digits only
  instagram:'https://www.instagram.com/rtex_designs/',
  igHandle:'@rtex_designs',
  email:'rtexdesign.clt@gmail.com',
  phone:'+91 90747 94129',
  tel:'+919074794129',
  shipping:{flat:99,freeAbove:1499},
  leadTime:'3–5 working days',
  payments:{provider:'razorpay',enabled:false,createOrderUrl:'/api/orders',verifyUrl:'/api/payments/verify',keyId:''}
};
const COLORS={ivory:['Ivory','#EFE9DD'],sand:['Sand','#D9CBB8'],navy:['Navy','#172B40'],charcoal:['Charcoal','#3A3A3A'],blush:['Blush','#E6CFC4'],walnut:['Walnut','#6E4B31'],gold:['Muted gold','#B69A6A'],red:['White & red','#D62828']};
const COLL={
 moments:{name:'RTEX Moments',n:'01',cat:'Personalized Calendars',hl:'Every Day, Made Personal.',from:699,img:'winter-cal',
  d:'Celebrate the moments that matter. Discover personalized desk calendars and timeless date displays designed to add character to your workspace and make every occasion special.',
  f:['Customizable names','Personalized years and dates','Multiple colour choices','Premium desk-friendly designs']},
 glow:{name:'RTEX Glow',n:'02',cat:'Designer Lamps',hl:'Light Up Your Space.',from:799,img:'lamp-twist',
  d:'Bring warmth and character into your surroundings with uniquely designed ambient lamps. A combination of creative structures, modern aesthetics and beautiful lighting.',
  f:['Unique 3D-printed structures','Warm LED illumination','Multiple design options','Suitable for bedrooms and living spaces']},
 shadows:{name:'RTEX Shadows',n:'03',cat:'Personalized Shadow Art Lamps',hl:'Turn Memories Into Light.',from:999,img:'shadow-couple-tree',
  d:'Some memories deserve more than a photograph. Transform meaningful pictures, silhouettes and special moments into beautiful shadow art. Discover the magic hidden within light.',
  f:['Personalized image or silhouette','Unique shadow projection','Warm LED lighting','Customized gifting options']}
};
const FIELDS={
 name:{l:'Name',t:'text',max:24,ph:'e.g. Ananya'},
 names:{l:'Names',t:'text',max:32,ph:'e.g. Aarav & Meera'},
 date:{l:'Special date',t:'date'},
 year:{l:'Year',t:'year'},
 photo:{l:'Photo',t:'file'},
 message:{l:'Message',t:'textarea',max:120,ph:'A short line, up to 120 characters'}
};
const P=[
 {id:'perpetual-cube-calendar',c:'moments',name:'Personalized Perpetual Cube Calendar',price:699,colors:['ivory','sand','navy'],imgs:['cal-cube-heart','cal-cube-25'],custom:['name','message'],req:[],feat:1,
  s:'Two number cubes and a month block that work for every date, every year, with a name on the base.',
  d:'Turn the cubes each morning and the date is set. The base carries a name or a short line in raised lettering, so it reads as a keepsake rather than a gadget.',size:'Approx. 14 × 6 × 8 cm'},
 {id:'name-year-calendar',c:'moments',name:'Name & Year Desk Calendar',price:849,colors:['ivory','charcoal','sand'],imgs:['cal-cube-27','cal-cube-25'],custom:['name','year','message'],req:['name'],feat:0,
  s:'A cube calendar with a name and a year that matters printed into the stand.',
  d:'Made for anniversaries, a first home or a new desk. Choose the name and the year, and we print both into the stand in a contrasting finish.',size:'Approx. 15 × 6 × 9 cm'},
 {id:'photo-calendar',c:'moments',name:'Personalized Photo Calendar',price:999,colors:['ivory','walnut'],imgs:['cal-photo','hero-trio@52% 50%'],custom:['photo','names','date','message'],req:['photo'],feat:1,
  s:'A flip desk calendar with your photo framed beside the date.',
  d:'A printed photo sits in a 3D-printed frame beside a flip calendar. Add names and a date to mark the year it was made for.',size:'Approx. 18 × 9 × 14 cm'},
 {id:'minimalist-desk-calendar',c:'moments',name:'Minimalist Desk Calendar',price:749,colors:['ivory','charcoal','navy'],imgs:['cal-cube-25','cal-cube-27'],custom:[],req:[],feat:0,
  s:'Clean cube calendar with bold numerals and nothing extra.',
  d:'The simplest piece in the collection: two cubes, a month block and a matte finish that suits any desk.',size:'Approx. 12 × 6 × 9 cm'},
 {id:'minimalist-bedside-lamp',c:'glow',name:'Minimalist Bedside Lamp',price:799,colors:['ivory','sand','blush'],imgs:['lamp-dome','hero-trio@90% 50%'],custom:[],req:[],feat:1,
  s:'A soft dome of warm light for a bedside table or reading nook.',
  d:'A diffused dome shade on a slim stem. The light is warm and even, bright enough to read by and soft enough for the last hour of the day.',size:'Approx. 14 × 14 × 24 cm'},
 {id:'decorative-star-lamp',c:'glow',name:'Decorative Star Lamp',price:1199,colors:['ivory','gold'],imgs:['lamp-star','hero-trio-b@8% 50%'],custom:[],req:[],feat:0,
  s:'A glowing star on a wooden base, made for shelves and kids’ rooms.',
  d:'A thick-walled star that glows from within, set on a wood-finish base. Lovely as a night light or a festive accent.',size:'Approx. 18 × 8 × 20 cm'},
 {id:'geometric-led-lamp',c:'glow',name:'Geometric LED Lamp',price:1099,colors:['ivory','charcoal'],imgs:['lamp-ribbed'],custom:[],req:[],feat:0,
  s:'Fine vertical ribs that break warm LED light into soft lines.',
  d:'A ribbed cylinder printed in one piece. The ribs catch the light and throw fine lines onto nearby surfaces.',size:'Approx. 12 × 12 × 20 cm'},
 {id:'sculptural-ambient-lamp',c:'glow',name:'Sculptural Ambient Lamp',price:1499,colors:['ivory','sand'],imgs:['lamp-twist'],custom:[],req:[],feat:1,
  s:'A twisting open lattice that glows like a lantern.',
  d:'A spiral of open ribbons only possible with 3D printing. The light reads differently from every angle, so it looks like sculpture even when it is off.',size:'Approx. 13 × 13 × 28 cm'},
 {id:'personalized-scene-lamp',c:'glow',name:'Personalized Scene Lamp',price:1399,colors:['ivory','sand'],imgs:['lamp-star-scene'],custom:['name','date','message'],req:['name'],feat:0,
  s:'A star lamp with a mountain scene and a name of your choice.',
  d:'Our star lamp with a cut scene inside. Add a name and a date and we set them into the design beneath the scene.',size:'Approx. 20 × 8 × 20 cm'},
 {id:'couple-silhouette-lamp',c:'shadows',name:'Couple Silhouette Lamp',price:999,colors:['walnut','charcoal'],imgs:['shadow-couple-tree','shadow-star-bench'],custom:['names','date','photo','message'],req:['names'],feat:1,
  s:'Two figures under a tree, with your names and date projected in light.',
  d:'A framed shadow lamp showing a couple beneath a tree. Send a photo and we draw your own silhouettes, or keep the classic design and add your names and date.',size:'Approx. 16 × 6 × 20 cm'},
 {id:'portrait-shadow-lamp',c:'shadows',name:'Personalized Portrait Shadow Lamp',price:1499,colors:['walnut','charcoal'],imgs:['shadow-portrait'],custom:['photo','name','date','message'],req:['photo'],feat:0,
  s:'Your photo turned into a silhouette scene that glows and casts shadow.',
  d:'We trace your photo into a clean silhouette and place it in a scene. Light passing through the cut layers casts the picture across the wall.',size:'Approx. 15 × 6 × 19 cm'},
 {id:'family-memory-lamp',c:'shadows',name:'Family Memory Lamp',price:1799,colors:['walnut','charcoal'],imgs:['shadow-family'],custom:['photo','names','date','message'],req:['photo'],feat:0,
  s:'A family moment from your photo, framed in light.',
  d:'Send a family photo and we turn it into a layered shadow scene with names and a date. Made for anniversaries, new homes and grandparents.',size:'Approx. 22 × 6 × 20 cm'},
 {id:'artistic-shadow-lamp',c:'shadows',name:'Custom Artistic Shadow Lamp',price:1299,colors:['walnut','ivory'],imgs:['shadow-star'],custom:['photo','message'],req:[],feat:0,
  s:'Describe an idea or send a picture and we design the shadow art.',
  d:'For ideas that don’t fit a template: a favourite place, a pet, a symbol. Tell us the idea, add a reference picture if you have one, and we send a design proof.',size:'Approx. 18 × 8 × 20 cm'},
 {id:'winter-perpetual-calendar',c:'moments',name:'Winter Perpetual Calendar',price:1199,colors:['red'],imgs:['winter-cal','winter-cal-drums','winter-cal-scene@50% 62%','winter-cal-tree'],caps:['','Month and date drums','Scene panel','Pleated tree topper'],
  custom:['photo','name','message'],req:[],labels:{photo:'Panel photo (optional)',name:'Name on the base'},feat:1,isNew:1,
  s:'Turning month and date drums, a pleated red tree and an arched winter scene panel.',
  d:'Three drums turn to set the month and the date, so it works every day of every year. A pleated red tree sits on top, and the arched panel holds a snowy winter scene. Swap the scene for a photo of your own, or add a name to the base.',size:'Approx. 22 × 9 × 17 cm'}
];
P.forEach((p,i)=>p.order=i);
const byId=id=>P.find(p=>p.id===id);

const POL={
 'shipping-policy':['Shipping policy',[
  ['Made to order','Every RTEX piece is made after you order. We dispatch within '+CONFIG.leadTime+' of your design proof being approved.'],
  ['Delivery','We deliver across India by tracked courier, usually 3–7 days after dispatch depending on your PIN code. Tracking details are shared on WhatsApp and email.'],
  ['Charges','Delivery costs ₹'+CONFIG.shipping.flat+' per order and is free on orders above ₹'+CONFIG.shipping.freeAbove.toLocaleString('en-IN')+'.']]],
 returns:['Returns and refunds',[
  ['Personalized pieces','Items made with your name, date, photo or message are made only for you and can’t be returned or exchanged unless they arrive damaged or with a defect.'],
  ['Damage in transit','Please record an unboxing video and tell us within 48 hours of delivery. We will replace the piece or refund it in full.'],
  ['Non-personalized pieces','Unused items in original packaging can be returned within 7 days of delivery. Refunds go to the original payment method within 7 working days of the return reaching us.']]],
 privacy:['Privacy policy',[
  ['What we collect','Your name, contact details and delivery address, and any photos or text you send for personalization.'],
  ['How we use it','Only to make, deliver and support your order. Personalization photos are deleted 60 days after delivery unless you ask us to keep them for a re-order.'],
  ['Payments','Card and UPI details are handled by our payment provider and never stored by RTEX.'],
  ['Your choices','Ask us at any time to see, correct or delete your data.']]],
 terms:['Terms and conditions',[
  ['Orders','An order is confirmed only when payment has been received and verified. Prices are in Indian rupees and include GST.'],
  ['Personalization','You confirm you have the right to use any photo or text you send. We may decline designs that are offensive or infringe someone else’s rights.'],
  ['Product appearance','Each piece is printed to order, so small variations in colour and layer texture are natural.'],
  ['Contact','Questions about these terms can be sent to '+CONFIG.email+'.']]]
};
/* Customer reviews shown on the home page. Add real reviews here, newest first, then run: node build.mjs
   e.g. {name:'Customer name',city:'Kozhikode',product:'couple-silhouette-lamp',rating:5,text:'What they said',photo:'img/review-1.jpg'} */
const REVIEWS=[];
const STATES=['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Andaman and Nicobar Islands','Chandigarh','Dadra and Nagar Haveli and Daman and Diu','Delhi','Jammu and Kashmir','Ladakh','Lakshadweep','Puducherry'];
const CO_FIELDS=[['name','Full name','text','name'],['phone','Mobile number','tel','tel'],['email','Email','email','email'],['line1','Address','text','address-line1'],['line2','Apartment, landmark (optional)','text','address-line2'],['city','City','text','address-level2'],['state','State','select','address-level1'],['pin','PIN code','text','postal-code']];

/* ---------- URLs ---------- */
const purl=id=>`product-${id}.html`;
const curl=k=>`${k}.html`;

/* ---------- helpers ---------- */
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const im=k=>'img/'+k.split('@')[0]+'.jpg';
const pos=k=>k.includes('@')?` style="object-position:${k.split('@')[1]}"`:'';
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fmtDate=v=>{if(!v)return'';const[y,m,d]=v.split('-');return `${+d} ${MON[+m-1]} ${y}`};
const waLink=text=>{const n=CONFIG.whatsapp.replace(/\D/g,'');return (n?`https://wa.me/${n}`:'https://wa.me/')+'?text='+encodeURIComponent(text)};
const icon={
 arrow:'<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
 wa:'<svg viewBox="0 0 24 24"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4l-4.4 1.5 1.5-4.3A8.5 8.5 0 1 1 20.5 11.6z"/><path d="M9.2 8.6c.3 2.5 2.6 5 5.3 5.8l1.2-1.2-1.7-1-1 .6c-.9-.5-1.8-1.4-2.3-2.3l.6-1-1-1.7z"/></svg>',
 up:'<svg viewBox="0 0 24 24"><path d="M12 16V5M7 10l5-5 5 5M5 19h14"/></svg>',
 cam:'<svg viewBox="0 0 24 24"><path d="M4 8h3l2-2h6l2 2h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
 prev:'<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
 next:'<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
 ig:'<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/></svg>'
};

/* ---------- shadow projection scene ---------- */
const sceneSVG=(on,l1,l2,id)=>{
 const L=esc(l1||'Aarav & Meera'),D=esc(l2||'14 · 02 · 2026'),g='g'+id;
 const hearts=[[40,70,.8],[250,60,.9],[70,230,1],[230,215,.7],[30,150,.6],[265,140,.7]].map(([x,y,s])=>`<use href="#${g}h" x="${x-11*s}" y="${y-10*s}" width="${22*s}" height="${20*s}"/>`).join('');
 const leaves=Array.from({length:14},(_,i)=>{const a=i/14*Math.PI*2,r=78,x=(450+Math.cos(a)*r).toFixed(1),y=(140+Math.sin(a)*r*.85).toFixed(1);return `<ellipse cx="${x}" cy="${y}" rx="9" ry="3.5" transform="rotate(${(a*57.3+90).toFixed(1)} ${x} ${y})"/>`}).join('');
 const dots=Array.from({length:22},(_,i)=>{const a=i/22*Math.PI*2;return `<circle cx="${(150+Math.cos(a)*120).toFixed(1)}" cy="${(140+Math.sin(a)*92).toFixed(1)}" r="2.4"/>`}).join('');
 return `<svg viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs><radialGradient id="${g}r" cx="300" cy="310" r="340" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffc97a" stop-opacity=".5"/><stop offset=".5" stop-color="#c9772e" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
 <symbol id="${g}h" viewBox="-11 -10 22 20"><path d="M0 9C-10 1-11-4-7.5-7.5-4.5-10-1-8.5 0-6c1-2.5 4.5-4 7.5-1.5C11-4 10 1 0 9Z"/></symbol></defs>
 <polygon points="0,0 300,40 300,310 0,362" fill="#1e1914"/><polygon points="300,40 600,0 600,362 300,310" fill="#17130f"/><polygon points="0,362 300,310 600,362 600,400 0,400" fill="#0e0c0a"/>
 <g class="pj" style="opacity:${on?1:0}">
  <rect width="600" height="400" fill="url(#${g}r)"/>
  <g transform="matrix(1,.1333,0,1,0,0)" fill="#ffd796" opacity=".92">${dots}${hearts}
   <text x="150" y="138" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="30">${L}</text>
   <text x="150" y="172" text-anchor="middle" font-family="Manrope,sans-serif" font-size="15" letter-spacing="3">${D}</text></g>
  <g transform="matrix(1,-.1333,0,1,0,80)" fill="#ffd796" opacity=".9">${leaves}<use href="#${g}h" x="414" y="106" width="72" height="66"/>
   <use href="#${g}h" x="372" y="232" width="20" height="18"/><use href="#${g}h" x="510" y="236" width="24" height="22"/><use href="#${g}h" x="540" y="70" width="16" height="15"/></g>
  <ellipse cx="300" cy="345" rx="150" ry="20" fill="#ffcf86" opacity=".18"/>
 </g>
 <polygon points="262,282 300,268 338,282 300,296" fill="#5a3a22"/>
 <polygon points="262,282 300,296 300,346 262,332" fill="#3b2516"/>
 <polygon points="300,296 338,282 338,332 300,346" fill="#2c1b10"/>
 <g class="cut" fill="${on?'#ffd28a':'#1b120b'}"><path d="M281 318c-7-5-8-9-5.6-11.4 2-1.9 4.4-1 5.6.8 1.2-1.8 3.6-2.7 5.6-.8 2.4 2.4 1.4 6.4-5.6 11.4z"/><path d="M319 318c-7-5-8-9-5.6-11.4 2-1.9 4.4-1 5.6.8 1.2-1.8 3.6-2.7 5.6-.8 2.4 2.4 1.4 6.4-5.6 11.4z"/>
 <circle cx="270" cy="300" r="1.6"/><circle cx="292" cy="304" r="1.6"/><circle cx="308" cy="304" r="1.6"/><circle cx="330" cy="300" r="1.6"/><circle cx="300" cy="282" r="3"/></g>
 </svg>`;
};

/* ---------- cards ---------- */
const dotsHTML=p=>`<span class="dots" aria-label="Colours: ${p.colors.map(c=>COLORS[c][0]).join(', ')}">${p.colors.map(c=>`<i class="dot" style="background:${COLORS[c][1]}" title="${COLORS[c][0]}"></i>`).join('')}</span>`;
const card=p=>`<article class="pc">
 <a class="pim" href="${purl(p.id)}" aria-label="${esc(p.name)}"><img src="${im(p.imgs[0])}" alt="${esc(p.name)}" loading="lazy">${p.isNew?'<span class="badge">New</span>':p.custom.length?'<span class="badge">Personalizable</span>':''}</a>
 <div class="pb"><span class="k">${COLL[p.c].name}</span><h3><a href="${purl(p.id)}">${esc(p.name)}</a></h3><p class="s">${esc(p.s)}</p>
  <div class="meta">${dotsHTML(p)}<span class="price">${inr(p.price)}</span></div>
  <div class="acts">${p.req.length?`<a class="btn pri sm" href="${purl(p.id)}">Personalize</a>`:`<button class="btn pri sm" data-add="${p.id}">Add to cart</button>`}<a class="btn ghost sm" href="${purl(p.id)}">View details</a></div></div></article>`;
const collCard=k=>{const c=COLL[k];return `<article class="ccard c-${k}"><img src="${im(c.img)}" alt="${c.name} — ${c.cat}" loading="lazy"><div class="cb">
 <span class="k">Collection ${c.n} · ${c.cat}</span><h3>${c.name}</h3><p class="hl">${c.hl}</p><p class="d">${c.d}</p>
 <ul>${c.f.map(f=>`<li>${f}</li>`).join('')}</ul>
 <div class="pl">${P.filter(p=>p.c===k).map(p=>`<a href="${purl(p.id)}">${esc(p.name.replace(/^Personalized /,''))}</a>`).join('')}</div>
 <div class="cf"><span>From <span class="price">${inr(c.from)}</span></span><a class="btn pri sm" href="${curl(k)}">Shop ${c.name.split(' ')[1]} ${icon.arrow}</a></div></div></article>`};
const SORTS=[['featured','Featured'],['price-asc','Price: low to high'],['price-desc','Price: high to low'],['newest','Newest'],['name','Name A–Z']];
const filterList=st=>{
 let l=P.filter(p=>(st.c==='all'||p.c===st.c)&&(!st.custom||p.custom.length));
 if(st.q){const w=st.q.toLowerCase().split(/\s+/).filter(Boolean);l=l.filter(p=>{const h=(p.name+' '+p.s+' '+COLL[p.c].name+' '+COLL[p.c].cat).toLowerCase();return w.every(x=>h.includes(x))})}
 const s=st.sort;
 if(s==='price-asc')l.sort((a,b)=>a.price-b.price);else if(s==='price-desc')l.sort((a,b)=>b.price-a.price);else if(s==='newest')l.sort((a,b)=>b.order-a.order);else if(s==='name')l.sort((a,b)=>a.name.localeCompare(b.name));else l.sort((a,b)=>(b.feat-a.feat)||a.order-b.order);
 return l;
};
const productLD=p=>({"@context":"https://schema.org","@type":"Product",name:p.name,description:p.d,sku:'RTEX-'+p.id,brand:{"@type":"Brand",name:"RTEX"},category:COLL[p.c].cat,image:p.imgs.map(im),
 offers:{"@type":"Offer",priceCurrency:"INR",price:p.price,availability:"https://schema.org/MadeToOrder",itemCondition:"https://schema.org/NewCondition",url:purl(p.id)}});

G.RTEX={REVIEWS,CONFIG,COLORS,COLL,FIELDS,P,byId,POL,STATES,CO_FIELDS,purl,curl,esc,inr,im,pos,MON,fmtDate,waLink,icon,sceneSVG,dotsHTML,card,collCard,SORTS,filterList,productLD};
})(typeof window!=='undefined'?window:globalThis);
