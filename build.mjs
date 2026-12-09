// Builds every RTEX page from shared.js. Run: node build.mjs
import fs from 'node:fs';
import vm from 'node:vm';
const ctx={};vm.createContext(ctx);vm.runInContext(fs.readFileSync(new URL('./shared.js',import.meta.url),'utf8'),ctx);
const R=ctx.RTEX;
const {CONFIG,COLORS,COLL,P,POL,STATES,CO_FIELDS,purl,curl,esc,inr,im,pos,waLink,icon,sceneSVG,card,collCard,productLD}=R;
const out=(f,html)=>fs.writeFileSync(new URL('./'+f,import.meta.url),html);

const SEARCH_META='Online storefront for RTEX, a lifestyle and gifting brand selling 3D-printed personalized calendars, designer lamps and shadow projection lamps. Visitors browse separate pages for the shop, each collection and each product, personalize items with names, dates, photos and messages, and keep a cart that leads to a checkout prepared for an Indian payment gateway. Warm ivory, navy and muted gold boutique e-commerce site, like a premium D2C home decor shop.';

const NAV=[['index.html','home','Home'],['shop.html','shop','Shop'],['collections.html','collections','Collections'],['about.html','about','About Us'],['contact.html','contact','Contact']];

const layout=({file,title,desc,nav,body,ld,bodyAttr='',ogImg='img/hero-trio.jpg'})=>`<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="claude:search" content="${esc(SEARCH_META)}">
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${file}">
<meta property="og:type" content="${ld&&ld['@type']==='Product'?'product':'website'}">
<meta property="og:site_name" content="RTEX">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${ogImg}">
<meta name="theme-color" content="#172B40">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23172B40'/%3E%3Ctext x='32' y='43' font-family='Arial' font-size='30' font-weight='600' text-anchor='middle' fill='%23F7F5F0'%3ER%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"RTEX","slogan":"Made to Mean More.","description":"Premium 3D-printed lifestyle products and personalized gifting."}</script>
${ld?`<script type="application/ld+json">${JSON.stringify(ld).replace(/</g,'\\u003c')}</script>`:''}
</head>
<body${bodyAttr}>
<a class="skip" href="#main">Skip to content</a>
<header class="nav">
  <div class="wrap">
    <a class="logo" href="index.html" aria-label="RTEX home">RTEX<i>.</i></a>
    <ul class="links" id="links">
${NAV.map(([h,k,t])=>`      <li><a href="${h}"${k===nav?' aria-current="page"':''}>${t}</a></li>`).join('\n')}
    </ul>
    <div class="tools">
      <button class="ico" id="searchBtn" aria-label="Search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg></button>
      <button class="ico" id="cartBtn" aria-label="Cart"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg><span class="ct" id="cartCt" hidden>0</span></button>
      <button class="ico" id="menuBtn" aria-label="Menu" aria-expanded="false" aria-controls="links"><svg viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></svg></button>
    </div>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="band foot">
  <div class="wrap">
    <div class="fcols">
      <div>
        <a class="logo" href="index.html">RTEX<i>.</i></a>
        <p class="tagl">Made to Mean More.</p>
        <p style="font-size:15px;max-width:36ch">Premium 3D-printed calendars, lamps and personalized gifts, designed and made in India.</p>
        <div class="soc"><a href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/></svg></a><a href="${esc(waLink('Hi RTEX! I have a question.'))}" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4l-4.4 1.5 1.5-4.3A8.5 8.5 0 1 1 20.5 11.6z"/></svg></a></div>
      </div>
      <div><h4>Quick links</h4><ul><li><a href="index.html">Home</a></li><li><a href="shop.html">Shop all</a></li><li><a href="personalize.html">Personalize</a></li><li><a href="index.html#reviews">Reviews</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div><h4>Shop by collection</h4><ul>${Object.keys(COLL).map(k=>`<li><a href="${curl(k)}">${COLL[k].name}</a></li>`).join('')}<li><a href="collections.html">All collections</a></li></ul></div>
      <div><h4>About RTEX</h4><ul><li><a href="about.html">Our story</a></li><li><a href="shipping-policy.html">Shipping policy</a></li><li><a href="returns.html">Returns and refunds</a></li><li><a href="privacy.html">Privacy policy</a></li><li><a href="terms.html">Terms and conditions</a></li></ul></div>
      <div><h4>Contact</h4><ul><li><a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a></li><li style="white-space:nowrap"><a href="tel:${CONFIG.tel}">${esc(CONFIG.phone)}</a></li><li><a href="${esc(waLink('Hi RTEX! I have a question.'))}" target="_blank" rel="noopener">WhatsApp us</a></li><li><a href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener">Instagram ${esc(CONFIG.igHandle)}</a></li></ul></div>
    </div>
    <div class="fb"><span>© <span class="yr">2026</span> RTEX. All rights reserved.</span><span>Designed and 3D-printed to order in India.</span></div>
  </div>
</footer>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Cart" aria-hidden="true">
  <div class="dh"><h2>Your cart</h2><button class="ico" id="cartClose" aria-label="Close cart"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
  <div class="dl" id="cartLines"></div>
  <div class="df" id="cartFoot"></div>
</aside>
<div class="search" id="search" role="dialog" aria-label="Search products" aria-hidden="true">
  <div class="sbox"><label class="sr" for="q">Search products</label><input id="q" type="search" placeholder="Search lamps, calendars, gifts…" autocomplete="off"><button class="ico" id="searchClose" aria-label="Close search"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
  <div class="sres" id="sres"></div>
</div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="shared.js"></script>
<script src="app.js"></script>
</body>
</html>
`;
const crumbs=(...a)=>`<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${a.map(([t,h])=>` / ${h?`<a href="${h}">${t}</a>`:t}`).join('')}</nav>`;
const pageTitle=t=>`<h1 class="ptitle">${t}</h1>`;

/* ---------- shared blocks ---------- */
const WHY=`<div class="why">
      <div><svg viewBox="0 0 36 36"><circle cx="18" cy="7" r="2.5"/><path d="M16.8 9.3L9 31M19.2 9.3L27 31M11.5 24h13"/></svg><h3>Thoughtfully Designed</h3><p>Every piece starts as a sketch and is refined until it earns a place on your desk or shelf.</p></div>
      <div><svg viewBox="0 0 36 36"><path d="M6 12l12-6 12 6-12 6z"/><path d="M6 18l12 6 12-6M6 24l12 6 12-6"/></svg><h3>Precision 3D Printing</h3><p>Fine layer heights and tuned materials give clean edges, even light and a finish that lasts.</p></div>
      <div><svg viewBox="0 0 36 36"><path d="M5 25c4-1 6-12 9-12s-2 12 1 12 4-6 6-6 1 4 4 4 3-1 5-1.5"/><path d="M5 31h26"/></svg><h3>Personalized Creations</h3><p>Names, dates, photos and messages are built into the design, not stuck on afterwards.</p></div>
      <div><svg viewBox="0 0 36 36"><rect x="5" y="13" width="26" height="6" rx="1"/><path d="M7.5 19v12h21V19M18 13v18M18 13c-3-6-9-6-9-2.5S18 13 18 13zM18 13c3-6 9-6 9-2.5S18 13 18 13z"/></svg><h3>Perfect for Gifting</h3><p>Packed to arrive ready to give, with room for a handwritten note on request.</p></div>
    </div>`;
const PROJ=(head='Turn Memories Into Light.')=>`<section class="band proj" aria-labelledby="h-proj">
  <div class="wrap proj-in">
    <div>
      <p class="eyebrow">RTEX Shadows</p>
      <h2 id="h-proj">${head}</h2>
      <p>Some memories deserve more than a photograph. Our shadow lamps are cut so the light passing through them draws your picture, names and date across the walls around you.</p>
      <div class="vs">
        <div><b>Shadow projection</b><span>Precise cut-outs throw the image onto walls and ceiling. The whole room becomes the picture.</span></div>
        <div><b>Lithophane lamp</b><span>The image sits on the lamp's own surface, made by varying its thickness. You see it only on the shade.</span></div>
      </div>
      <div class="ctas"><button class="btn pri" id="lightBtn" aria-pressed="true">Switch the lamp off</button><a class="btn ghost" href="shadows.html">Shop RTEX Shadows</a></div>
    </div>
    <div class="scene" id="scene" role="img" aria-label="Illustration of a cube shadow lamp in a dark room corner projecting names, a date and hearts onto both walls">${sceneSVG(true,'','','main')}</div>
  </div>
</section>`;
const shopTools=`<div class="toolbar"><div class="s"><label class="sr" for="shopQ">Search the shop</label><input id="shopQ" type="search" placeholder="Search products"></div><span class="count" id="shopCount"></span></div><div class="bar" id="shopBar" style="margin-bottom:28px"></div>`;

/* ---------- HOME ---------- */
const feat=['winter-perpetual-calendar','sculptural-ambient-lamp','couple-silhouette-lamp','photo-calendar'].map(R.byId);
const btsSVG=`<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="300" fill="#E9DFCF"/>${Array.from({length:26},(_,i)=>{const y=296-i*6,w=150-Math.sin(i/26*Math.PI)*36;return `<rect x="${(150-w/2).toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="5" rx="2.5" fill="${i%2?'#D9CBB8':'#E2D5C2'}"/>`}).join('')}<rect x="80" y="134" width="140" height="5" rx="2.5" fill="#B69A6A"/><path d="M196 70h36v40l-10 16h-16l-10-16z" fill="#3A3A3A"/><rect x="190" y="52" width="48" height="20" rx="3" fill="#242424"/><path d="M211 126h6l-3 8z" fill="#c8722e"/><circle cx="214" cy="134" r="3" fill="#ffb066"/></svg>`;
const packSVG=`<svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="300" fill="#D9CBB8"/><ellipse cx="150" cy="262" rx="110" ry="12" fill="#000" opacity=".1"/><rect x="62" y="132" width="176" height="128" fill="#172B40"/><rect x="52" y="104" width="196" height="38" fill="#1f3752"/><rect x="141" y="104" width="18" height="156" fill="#B69A6A"/><path d="M150 104c-18-28-48-30-46-12 1 10 24 12 46 12zM150 104c18-28 48-30 46-12-1 10-24 12-46 12z" fill="none" stroke="#B69A6A" stroke-width="7"/><text x="100" y="128" fill="#F7F5F0" font-family="Manrope,sans-serif" font-size="13" font-weight="600" letter-spacing="4" text-anchor="middle">RTEX</text><rect x="176" y="190" width="48" height="30" rx="2" fill="#F7F5F0" transform="rotate(-6 200 205)"/><text x="200" y="210" fill="#172B40" font-family="Georgia,serif" font-style="italic" font-size="10" text-anchor="middle" transform="rotate(-6 200 205)">for you</text></svg>`;
const igT=[['img','lamp-star-scene','Product photography'],['svg',btsSVG,'Behind the scenes'],['img','cal-photo','Custom orders'],['svg',packSVG,'Packaging'],['img','shadow-family','Customer products'],['img','lamp-twist','New in']];
out('index.html',layout({file:'index.html',nav:'home',title:'RTEX — Made to Mean More',
 desc:'RTEX makes premium 3D-printed personalized calendars, designer lamps and shadow art lamps. Thoughtfully designed gifts, made to mean more.',
 body:`<section class="band hero" aria-labelledby="h-hero">
  <div class="wrap">
    <div class="hero-top">
      <h1 id="h-hero">Make Everyday Moments Meaningful.</h1>
      <div class="hero-copy">
        <p>Discover thoughtfully designed creations, personalized keepsakes and beautiful lighting that bring personality to every space.</p>
        <div class="ctas"><a class="btn pri" href="shop.html">Explore Collection ${icon.arrow}</a><a class="btn ghost" href="about.html">Discover RTEX</a></div>
      </div>
    </div>
    <figure class="hero-pic">
      <img src="img/hero-trio.jpg" alt="A star-shaped shadow lamp, a personalized photo desk calendar and a minimalist dome lamp glowing on a warm wooden shelf" fetchpriority="high">
      <div class="tags"><a class="tag" style="left:15%" href="shadows.html">RTEX Shadows</a><a class="tag" style="left:49%" href="moments.html">RTEX Moments</a><a class="tag" style="left:79%" href="glow.html">RTEX Glow</a></div>
    </figure>
    <nav class="hero-strip" aria-label="Collections">
      <a href="moments.html"><b>Personalized calendars</b><span>from ${inr(699)}</span></a>
      <a href="glow.html"><b>Designer lamps</b><span>from ${inr(799)}</span></a>
      <a href="shadows.html"><b>Shadow art lamps</b><span>from ${inr(999)}</span></a>
    </nav>
  </div>
</section>
<section class="band" aria-labelledby="h-col" style="padding-top:clamp(24px,3vw,40px)">
  <div class="wrap">
    <div class="sechead" style="margin-bottom:0"><div><h2 id="h-col">Three collections</h2><p class="lede" style="margin-top:12px">Desk calendars that carry a name, lamps that warm a room, and shadow lamps that turn a memory into light.</p></div><a class="btn ghost sm" href="collections.html">About the collections</a></div>
    <div class="cols">${Object.keys(COLL).map(collCard).join('')}</div>
  </div>
</section>
<section class="band" aria-labelledby="h-feat" style="background:var(--surf2)">
  <div class="wrap">
    <div class="sechead">
      <div><h2 id="h-feat">Featured pieces</h2><p class="lede" style="margin-top:10px">Made to order in our studio. Most pieces can carry a name, a date or a photo.</p></div>
      <a class="btn ghost sm" href="shop.html">View all products</a>
    </div>
    <div class="grid">${feat.map(card).join('')}</div>
  </div>
</section>
${PROJ()}
<section class="band" aria-labelledby="h-tz">
  <div class="wrap teaser">
    <div class="tz-pic"><img src="img/cal-photo.jpg" alt="Personalized photo desk calendar" loading="lazy"><div class="plq"><i class="sw2" style="background:#6E4B31"></i><div><div class="nm">Aarav &amp; Meera</div><div class="dt">14 Feb 2026 · Walnut</div><div class="ms">“Every day with you”</div></div></div></div>
    <div class="tx">
      <h2 id="h-tz">Your Ideas. Your Personal Touch.</h2>
      <p class="lede">Make every creation uniquely yours. Customize your products with names, photographs, special dates and personal messages.</p>
      <ul class="feat"><li>Names and initials</li><li>Special dates and years</li><li>Your own photograph</li><li>A personal message</li></ul>
      <div class="ctas"><a class="btn pri" href="personalize.html">Start personalizing ${icon.arrow}</a><a class="btn wa" href="${esc(waLink('Hi RTEX! I have an idea for a personalized piece.'))}" target="_blank" rel="noopener">${icon.wa}Ask on WhatsApp</a></div>
    </div>
  </div>
</section>
<section class="band" id="reviews" aria-labelledby="h-rev" style="background:var(--surf2)">
  <div class="wrap">
    ${R.REVIEWS.length?`<div class="sechead" style="margin-bottom:0"><h2 id="h-rev">Customer reviews</h2><a class="btn ghost sm" href="${esc(waLink('Hi RTEX! I would like to share a review of my order.'))}" target="_blank" rel="noopener">Share your review</a></div>
    <div class="revs">${R.REVIEWS.map(r=>{const p=R.byId(r.product);return `<article class="rv"><div class="who">${r.photo?`<img class="av" src="${esc(r.photo)}" alt="" style="object-fit:cover;border:0">`:`<div class="av">${esc((r.name||'?')[0])}</div>`}<div><div class="nm">${esc(r.name)}</div><div class="pr">${esc([r.city,p&&p.name].filter(Boolean).join(' · '))}</div></div></div>
 <div class="stars" aria-label="${r.rating} out of 5 stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div><q>${esc(r.text)}</q></article>`}).join('')}</div>`
    :`<div class="rvinvite"><div><h2 id="h-rev">Customer reviews</h2><p class="lede" style="margin-top:12px">Received an RTEX piece? Tell us how it felt to give or receive it. Send your review and a photo on WhatsApp, or tag ${esc(CONFIG.igHandle)} on Instagram, and we’ll share it here.</p></div>
    <div class="ctas"><a class="btn wa" href="${esc(waLink('Hi RTEX! I would like to share a review of my order.'))}" target="_blank" rel="noopener">${icon.wa}Send a review on WhatsApp</a><a class="btn ghost" href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener">${icon.ig}Tag ${esc(CONFIG.igHandle)}</a></div></div>`}
  </div>
</section>
<section class="band" id="instagram" aria-labelledby="h-ig">
  <div class="wrap">
    <div class="sechead" style="margin-bottom:0"><div><h2 id="h-ig">Discover RTEX on Instagram.</h2><p class="lede" style="margin-top:10px">New pieces, custom orders and behind-the-scenes printing at ${esc(CONFIG.igHandle)}.</p></div><div class="igfollow"><img src="img/instagram-qr.png" alt="QR code for the ${esc(CONFIG.igHandle)} Instagram profile" width="96" height="96"><a class="btn pri" href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener">${icon.ig}Follow ${esc(CONFIG.igHandle)}</a></div></div>
    <div class="ig">${igT.map(([t,v,l])=>`<a href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener" aria-label="${l} on Instagram">${t==='img'?`<img src="${im(v)}" alt="" loading="lazy">`:v}<span>${l}</span></a>`).join('')}</div>
  </div>
</section>`}));

/* ---------- SHOP ---------- */
out('shop.html',layout({file:'shop.html',nav:'shop',title:'Shop all | RTEX',
 desc:'Shop RTEX personalized calendars, designer lamps and shadow art lamps, 3D-printed and made to order in India.',
 ld:{"@context":"https://schema.org","@type":"ItemList",itemListElement:P.map((p,i)=>({"@type":"ListItem",position:i+1,name:p.name,url:purl(p.id)}))},
 body:`<header class="band" style="padding-bottom:24px"><div class="wrap">${crumbs(['Shop'])}${pageTitle('Shop all')}<p class="lede" style="margin-top:12px">Personalized calendars, designer lamps and shadow art lamps, made to order.</p>
 <nav class="hero-strip" aria-label="Collections" style="margin-top:28px">${Object.keys(COLL).map(k=>`<a href="${curl(k)}"><b>${COLL[k].name}</b><span>${COLL[k].cat} · from ${inr(COLL[k].from)}</span></a>`).join('')}</nav></div></header>
<section class="band" style="padding-top:24px"><div class="wrap">${shopTools}<div class="grid" id="shopGrid">${P.map(card).join('')}</div></div></section>`}));

/* ---------- COLLECTION PAGES ---------- */
for(const k of Object.keys(COLL)){const C=COLL[k],list=P.filter(p=>p.c===k);
 out(curl(k),layout({file:curl(k),nav:'shop',title:`${C.name} — ${C.cat} | RTEX`,desc:C.d,bodyAttr:` data-coll="${k}"`,ogImg:im(C.img),
  ld:{"@context":"https://schema.org","@type":"CollectionPage",name:C.name,description:C.d,mainEntity:{"@type":"ItemList",itemListElement:list.map((p,i)=>({"@type":"ListItem",position:i+1,name:p.name,url:purl(p.id)}))}},
  body:`<header class="chead c-${k}"><div class="wrap"><div>${crumbs(['Shop','shop.html'],[C.name])}<span class="eyebrow" style="color:inherit;opacity:.8">Collection ${C.n} · ${C.cat}</span><h1>${C.name}</h1><p class="hl">${C.hl}</p><p style="opacity:.85;max-width:56ch">${C.d}</p><ul class="feat" style="margin-top:18px">${C.f.map(f=>`<li>${f}</li>`).join('')}</ul></div><img src="${im(C.img)}" alt="${C.name}"></div></header>
${k==='shadows'?PROJ('See the light and shadow effect'):''}
<section class="band" style="padding-top:32px"><div class="wrap">${shopTools}<div class="grid" id="shopGrid">${list.map(card).join('')}</div>
<nav class="hero-strip" aria-label="Other collections" style="margin-top:48px">${Object.keys(COLL).filter(x=>x!==k).map(x=>`<a href="${curl(x)}"><b>${COLL[x].name}</b><span>${COLL[x].cat}</span></a>`).join('')}<a href="shop.html"><b>Shop all</b><span>${P.length} pieces</span></a></nav></div></section>`}));
}

/* ---------- PRODUCT PAGES ---------- */
for(const p of P){const C=COLL[p.c];
 const slides=p.caps?p.imgs.map((k,i)=>({k,cap:p.caps[i]})):[...p.imgs.map((k,i)=>({k,cap:i===0?'':(k.startsWith('hero')?'In a room':'Another view')})),{k:p.imgs[0],zoom:1,cap:'Close-up'}];
 if(p.c==='shadows')slides.splice(1,0,{svg:1,cap:'Light on: the projection'});
 const sl=(s,i)=>s.svg?sceneSVG(true,'','','s'+i):`<img src="${im(s.k)}" alt="${esc(p.name)}${s.cap?' — '+s.cap.toLowerCase():''}"${s.zoom?' class="zoom"':''}${pos(s.k)}${i?' loading="lazy"':''}>`;
 const rel=P.filter(x=>x.c===p.c&&x.id!==p.id).concat(P.filter(x=>x.c!==p.c&&x.feat)).slice(0,4);
 out(purl(p.id),layout({file:purl(p.id),nav:'shop',title:`${p.name} — ${inr(p.price)} | ${C.name} | RTEX`,desc:`${p.s} ${C.cat} by RTEX, 3D-printed and made to order. From ${inr(p.price)}.`,ld:productLD(p),ogImg:im(p.imgs[0]),
  body:`<section class="band" style="padding-top:32px"><div class="wrap">${crumbs(['Shop','shop.html'],[C.name,curl(p.c)],[esc(p.name)])}
 <div class="pp">
  <div class="gal"><div class="gmain"><div class="gtrack" id="gt" tabindex="0" aria-label="Product images">${slides.map((s,i)=>`<figure class="gslide" style="margin:0">${sl(s,i)}${s.cap?`<figcaption>${s.cap}</figcaption>`:''}</figure>`).join('')}</div>
   <button class="gnav p" id="gp" aria-label="Previous image">${icon.prev}</button><button class="gnav n" id="gn" aria-label="Next image">${icon.next}</button></div>
   <div class="thumbs" id="th">${slides.map((s,i)=>`<button type="button" aria-label="Image ${i+1}" aria-current="${i===0}">${s.svg?sceneSVG(true,'','','t'+i):`<img src="${im(s.k)}" alt=""${s.zoom?' class="zoom"':''}${pos(s.k)}>`}</button>`).join('')}</div></div>
  <form class="pinfo" id="pform" data-id="${p.id}" novalidate>
   <div><a class="eyebrow" href="${curl(p.c)}" style="text-decoration:none">${C.name} · ${C.cat}</a><h1 style="margin-top:8px">${esc(p.name)}</h1></div>
   <div style="display:flex;gap:14px;align-items:baseline;flex-wrap:wrap"><span class="price big">${inr(p.price)}</span><span class="note">Inclusive of GST · Made to order</span></div>
   <p style="font-size:17px">${esc(p.d)}</p>
   <div id="pfields" style="display:grid;gap:18px"></div>
   <div class="ferr" id="pErr" role="alert"></div>
   <div class="buy"><div class="qty"><button type="button" id="qm" aria-label="Decrease quantity">−</button><output id="qv">1</output><button type="button" id="qp" aria-label="Increase quantity">+</button></div><button class="btn pri" type="submit">Add to cart · <span id="pPrice">${inr(p.price)}</span></button></div>
   <a class="btn wa" id="pWa" href="${esc(waLink('Hi RTEX! I have a question about the '+p.name+'.'))}" target="_blank" rel="noopener">${icon.wa}Personalization enquiry on WhatsApp</a>
   <ul class="feat">${C.f.map(f=>`<li>${f}</li>`).join('')}</ul>
   <div>
    <details class="acc" open><summary>Details and size</summary><div><p>${esc(p.size)}. PLA bioplastic, printed in fine layers${p.c!=='moments'?', with a warm-white USB-powered LED':''}.</p><p>Colours: ${p.colors.map(c=>COLORS[c][0]).join(', ')}.</p></div></details>
    <details class="acc"><summary>Personalization and proofs</summary><div><p>We send a design proof on WhatsApp or email before printing. Nothing is made until you approve it.</p>${p.custom.includes('photo')?'<p>Photos with a clear subject and plain background turn into the cleanest silhouettes.</p>':''}</div></details>
    <details class="acc"><summary>Delivery and returns</summary><div><p>Dispatched in ${CONFIG.leadTime} after proof approval. Delivery ${inr(CONFIG.shipping.flat)}, free above ${inr(CONFIG.shipping.freeAbove)}.</p><p>Personalized pieces can’t be returned unless they arrive damaged. <a href="returns.html">Returns policy</a></p></div></details>
    ${p.c==='shadows'?'<details class="acc"><summary>Shadow projection vs lithophane</summary><div><p>A lithophane shows its picture on the lamp’s own surface. A shadow lamp casts the picture outward: light passes through cut-outs and draws it on the walls around it.</p></div></details>':''}
   </div>
  </form>
 </div></div></section>
 <section class="band" style="background:var(--surf2)"><div class="wrap"><div class="sechead"><h2 style="font-size:30px">You may also like</h2><a class="btn ghost sm" href="${curl(p.c)}">More from ${C.name}</a></div><div class="grid">${rel.map(card).join('')}</div></div></section>`}));
}

/* ---------- PERSONALIZE ---------- */
out('personalize.html',layout({file:'personalize.html',nav:'',title:'Personalize your gift | RTEX',
 desc:'Personalize RTEX calendars and lamps with names, photographs, special dates and messages. Preview your details and order or enquire on WhatsApp.',
 body:`<section class="band" id="personalize" aria-labelledby="h-pz">
  <div class="wrap">
    ${crumbs(['Personalize'])}
    <h1 class="ptitle" id="h-pz">Your Ideas. Your Personal Touch.</h1>
    <p class="lede" style="margin-top:12px">Make every creation uniquely yours. Customize your products with names, photographs, special dates and personal messages.</p>
    <div class="pz">
      <div class="pv" id="zPrev"></div>
      <form class="panel" id="zform" novalidate>
        <label class="fld"><span>Choose a piece</span><select id="z-product"></select></label>
        <div id="zFields" style="display:grid;gap:18px"></div>
        <p class="note">This preview shows your details only. We share a design proof with you before anything is printed. <a id="zLink" href="shop.html">See this product’s page</a></p>
        <div class="ferr" id="zErr" role="alert"></div>
        <div class="row-btns"><button class="btn pri" type="submit">Add to cart</button><a class="btn wa" id="zWa" href="${esc(waLink('Hi RTEX! I have an idea for a personalized piece.'))}" target="_blank" rel="noopener">${icon.wa}Ask on WhatsApp</a></div>
      </form>
    </div>
  </div>
</section>
<section class="band" style="background:var(--surf2)"><div class="wrap"><h2>How personalization works</h2><div class="steps" style="margin-top:28px">
  <div><span class="eyebrow">Step 1</span><b>Add your details</b><p class="note" style="font-size:15px">Choose a piece and add names, a date, a message or a photo.</p></div>
  <div><span class="eyebrow">Step 2</span><b>Approve the proof</b><p class="note" style="font-size:15px">We send a design proof on WhatsApp or email. Nothing is printed until you say yes.</p></div>
  <div><span class="eyebrow">Step 3</span><b>We make and deliver</b><p class="note" style="font-size:15px">Your piece is printed, finished and packed for gifting, then dispatched in ${CONFIG.leadTime}.</p></div></div></div></section>`}));

/* ---------- COLLECTIONS ---------- */
out('collections.html',layout({file:'collections.html',nav:'collections',title:'Collections — Moments, Glow, Shadows | RTEX',
 desc:'Explore RTEX Moments personalized calendars, RTEX Glow designer lamps and RTEX Shadows personalized shadow art lamps.',
 body:`<section class="band"><div class="wrap">${crumbs(['Collections'])}${pageTitle('Collections')}<p class="lede" style="margin:12px 0 40px">Each collection has its own light and its own reason to give.</p>
 <div style="display:grid;gap:24px">${Object.keys(COLL).map((k,i)=>{const C=COLL[k];return `<article class="cband c-${k}${i%2?' flip':''}"><img src="${im(C.img)}" alt="${C.name}" loading="lazy"><div style="display:grid;gap:14px"><span class="eyebrow" style="color:inherit;opacity:.8">Collection ${C.n} · ${C.cat}</span><h2>${C.name}</h2><p style="font-size:18px;font-weight:600">${C.hl}</p><p style="opacity:.85">${C.d}</p><ul class="feat">${C.f.map(f=>`<li>${f}</li>`).join('')}</ul><div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><a class="btn pri" href="${curl(k)}">Shop ${C.name}</a><span>From <b class="price">${inr(C.from)}</b></span></div></div></article>`}).join('')}</div></div></section>
${PROJ('Shadow projection, not lithophane')}`}));

/* ---------- ABOUT ---------- */
out('about.html',layout({file:'about.html',nav:'about',title:'About RTEX — Design That Makes a Difference',
 desc:'RTEX is a creative lifestyle brand combining modern 3D printing with thoughtful design to make personalized gifts, calendars and lamps.',
 body:`<section class="band"><div class="wrap about"><div class="tx">${crumbs(['About Us'])}${pageTitle('Design That Makes a Difference.')}
 <p>RTEX is a creative lifestyle brand built around thoughtful design and meaningful products. We combine modern 3D printing technology with creativity to transform simple ideas into functional, decorative and personalized creations.</p>
 <p>From everyday desk accessories to ambient lighting and memorable gifts, every product is designed to bring something special into your life.</p></div><img src="img/shadow-star-bench.jpg" alt="Star-shaped shadow lamp showing a couple on a bench under a tree, lit warm on a wooden shelf"></div></section>
 <section class="band" style="background:var(--surf2)"><div class="wrap"><h2>Why RTEX?</h2>${WHY}</div></section>
 <section class="band"><div class="wrap"><h2>How a piece is made</h2><div class="steps" style="margin-top:28px">
  <div><span class="eyebrow">Design</span><b>Sketched, then modelled</b><p class="note" style="font-size:15px">Each form is drawn and refined in 3D until the proportions and the light feel right.</p></div>
  <div><span class="eyebrow">Print</span><b>Printed in fine layers</b><p class="note" style="font-size:15px">Printed to order, so your name, date or photo is part of the object from the start.</p></div>
  <div><span class="eyebrow">Finish</span><b>Checked, finished, packed</b><p class="note" style="font-size:15px">Every piece is cleaned, wired and lit before it is packed for gifting.</p></div></div>
  <div class="ctas" style="margin-top:32px"><a class="btn pri" href="shop.html">Explore the shop</a><a class="btn ghost" href="contact.html">Get in touch</a></div></div></section>`}));

/* ---------- CONTACT ---------- */
out('contact.html',layout({file:'contact.html',nav:'contact',title:'Contact RTEX',
 desc:'Contact RTEX on WhatsApp, email or Instagram for orders, custom ideas and gifting.',
 body:`<section class="band"><div class="wrap co"><div style="display:grid;gap:18px;align-content:start">${crumbs(['Contact'])}${pageTitle('Contact')}
 <p class="lede">Questions about an order, a custom idea or bulk gifting? WhatsApp is the fastest way to reach us.</p>
 <ul class="feat" style="grid-template-columns:minmax(0,1fr)"><li>WhatsApp and phone: <a style="white-space:nowrap" href="tel:${CONFIG.tel}">${esc(CONFIG.phone)}</a></li><li>Email: <a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a></li><li>Instagram: <a href="${esc(CONFIG.instagram)}" target="_blank" rel="noopener">${esc(CONFIG.igHandle)}</a></li></ul>
 <div class="row-btns"><a class="btn wa" target="_blank" rel="noopener" href="${esc(waLink('Hi RTEX! I have a question.'))}">${icon.wa}WhatsApp us</a><a class="btn ghost" target="_blank" rel="noopener" href="${esc(CONFIG.instagram)}">${icon.ig}Instagram</a></div>
 <div class="igfollow" style="justify-content:flex-start"><img src="img/instagram-qr.png" alt="QR code for the ${esc(CONFIG.igHandle)} Instagram profile" width="120" height="120"><p class="note">Scan to follow ${esc(CONFIG.igHandle)}</p></div></div>
 <form class="panel" id="ctForm" novalidate><h2 style="font-size:22px;font-weight:600">Send us a message</h2>
  <div class="two"><label class="fld" data-f="n"><span>Your name *</span><input id="ct-n" name="n" autocomplete="name"></label><label class="fld"><span>Phone</span><input id="ct-p" name="p" type="tel" autocomplete="tel"></label></div>
  <label class="fld"><span>About</span><select id="ct-t" name="t"><option>A product question</option><option>A custom idea</option><option>Bulk or corporate gifting</option><option>An existing order</option></select></label>
  <label class="fld" data-f="m"><span>Message *</span><textarea id="ct-m" name="m"></textarea></label>
  <div class="ferr" id="ctErr" role="alert"></div>
  <a class="btn wa" id="ctSend" href="${esc(waLink('Hi RTEX!'))}" target="_blank" rel="noopener">${icon.wa}Send on WhatsApp</a><p class="note">Your message opens in WhatsApp, ready to send to ${esc(CONFIG.phone)}.</p></form></div></section>`}));

/* ---------- CHECKOUT ---------- */
out('checkout.html',layout({file:'checkout.html',nav:'',title:'Checkout | RTEX',desc:'Review your RTEX order and delivery details.',
 body:`<section class="band" style="padding-top:32px"><div class="wrap">${crumbs(['Checkout'])}<h1 class="ptitle" style="margin-bottom:28px">Checkout</h1>
 <div class="co"><form class="panel" id="coForm" novalidate><h2>Contact and delivery</h2>
  <div class="two">${CO_FIELDS.map(([k,l,t,ac])=>`<label class="fld" data-f="${k}"${k==='line1'||k==='line2'?' style="grid-column:1/-1"':''}><span>${l}${/optional/.test(l)?'':' *'}</span>${t==='select'?`<select id="co-${k}" name="${k}" autocomplete="${ac}"><option value="">Choose a state</option>${STATES.map(s=>`<option>${s}</option>`).join('')}</select>`:`<input id="co-${k}" name="${k}" type="${t}" autocomplete="${ac}"${k==='pin'?' inputmode="numeric" maxlength="6"':''}${k==='phone'?' inputmode="tel" placeholder="10-digit mobile"':''}>`}</label>`).join('')}</div>
  <label class="fld"><span>Order notes (optional)</span><textarea id="co-notes" name="notes" placeholder="Gift note, delivery instructions"></textarea></label>
  <h2 style="margin-top:8px">How ordering works</h2>
  <ol class="howto"><li>Check your details and tap <b>Review order</b>.</li><li>Send the order to RTEX on WhatsApp in one tap. Your cart, personalization and address are filled in for you.</li><li>We reply with your design proof, delivery date and UPI or bank payment details. Printing starts once you approve and pay.</li></ol>
  <div class="ferr" id="coErr" role="alert"></div>
  <button class="btn pri" id="payBtn" type="submit">Review order</button>
  <div id="coOut"></div>
 </form><div class="sum" id="coSum"></div></div></div></section>`}));

/* ---------- POLICIES ---------- */
for(const [k,[t,secs]] of Object.entries(POL)){
 out(k+'.html',layout({file:k+'.html',nav:'',title:`${t} | RTEX`,desc:`${t} for RTEX orders.`,
  body:`<section class="band"><div class="wrap prose">${crumbs([t])}${pageTitle(t)}${secs.map(([h,p])=>`<h2>${h}</h2><p>${esc(p)}</p>`).join('')}
  <p style="margin-top:16px">Other policies: ${Object.entries(POL).filter(([x])=>x!==k).map(([x,[tt]])=>`<a href="${x}.html">${tt}</a>`).join(' · ')}</p></div></section>`}));
}
console.log('built',fs.readdirSync(new URL('./',import.meta.url)).filter(f=>f.endsWith('.html')).length,'pages');
