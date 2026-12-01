/* CBK Icon System — crisp, accessible inline SVG instead of symbol/emoji glyphs */
(()=>{
 const paths={
  arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
  external:'<path d="M7 17 17 7M8 7h9v9"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  spark:'<path d="m12 2 1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2Z"/>',
  location:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  phone:'<path d="M22 16.8v3a2 2 0 0 1-2.2 2A19 19 0 0 1 2.2 4.2 2 2 0 0 1 4.2 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L7.5 10a16 16 0 0 0 6.5 6.5l1.5-1.6a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 1.7 2Z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  close:'<path d="M5 5 19 19M19 5 5 19"/>',
  star:'<path d="m12 2.5 3 6.1 6.7 1-4.8 4.7 1.1 6.7-6-3.2-6 3.2 1.1-6.7-4.8-4.7 6.7-1Z"/>',
  chevronLeft:'<path d="m15 18-6-6 6-6"/>',
  chevronRight:'<path d="m9 18 6-6-6-6"/>',
  play:'<path d="m8 5 11 7-11 7V5Z"/>',
  shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  car:'<path d="m5 17-1 2H2v-7l3-7h14l3 7v7h-2l-1-2Z"/><path d="M2 12h20M7 16h.01M17 16h.01"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  camera:'<rect x="3" y="6" width="18" height="15" rx="2"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8 6 9 3h6l1 3"/>',
  music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  chat:'<path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.1-4.4A8.5 8.5 0 1 1 20 11.5Z"/>',
  bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7V2Z"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
  tools:'<path d="M14 7a5 5 0 0 0-6 6l-5 5a2 2 0 0 0 3 3l5-5a5 5 0 0 0 6-6l-3 3-3-3Z"/>',
  volume:'<path d="M4 9v6h4l5 4V5L8 9H4Zm12-1a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a16 16 0 0 1 0 18M12 3a16 16 0 0 0 0 18"/>'
 };
 const svg=(name)=>'<svg class="cbk-icon cbk-icon-'+name+'" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="'+(name==='star'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(name==='star'?'1.3':'1.8')+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+paths[name]+'</svg>';
 const map={'↗':'external','→':'arrow','✓':'check','✔':'check','✦':'spark','⌖':'location','✆':'phone','✉':'mail','☰':'menu','×':'close','‹':'chevronLeft','›':'chevronRight','▶':'play','🔒':'lock','🔐':'lock','🛡':'shield','🚗':'car','🚘':'car','📷':'camera','📸':'camera','🎵':'music','💬':'chat','⚡':'bolt','📍':'location','⭐':'star','🌟':'star','✅':'check','🗓':'calendar','📅':'calendar','🕒':'clock','⏰':'clock','ℹ':'info','🔧':'tools','🛠':'tools','🔊':'volume','🌐':'globe','➡':'arrow','➜':'arrow','❯':'chevronRight'};
 const symbolPattern=/↗|→|✓|✔|✦|⌖|✆|✉|★|‹|›|▶|🔒|🔐|🛡️?|🚗|🚘|📷|📸|🎵|💬|⚡|📍|⭐|🌟|✅|🗓|📅|🕒|⏰|ℹ|🔧|🛠|🔊|🌐|➡|➜|❯|☰|×/gu;
 function iconize(root){
  if(!root||root.nodeType!==1||root.closest?.('svg,script,style,textarea,option'))return;
  if(root.classList?.contains('hero-rating-stars')&&root.textContent.includes('★')){
   root.innerHTML=Array.from({length:5},()=>svg('star')).join('');root.setAttribute('aria-label','Cinco estrellas');return;
  }
  if(root.classList?.contains('hamburger')){
   const name=root.getAttribute('aria-expanded')==='true'?'close':'menu';
   root.innerHTML=svg(name);return;
  }
  if(root.classList?.contains('whatsapp-float')){root.innerHTML=svg('phone');return;}
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  const nodes=[];let node;
  while((node=walker.nextNode())){
   if(!node.parentElement||node.parentElement.closest('script,style,textarea,option,svg,.hero-rating-stars'))continue;
   if(new RegExp(symbolPattern.source,'u').test(node.nodeValue))nodes.push(node);
  }
  for(const textNode of nodes){
   const str=textNode.nodeValue;
   const re=new RegExp(symbolPattern.source,'gu');let match,last=0;const frag=document.createDocumentFragment();
   while((match=re.exec(str))){
    if(match.index>last)frag.appendChild(document.createTextNode(str.slice(last,match.index)));
    const holder=document.createElement('span');holder.className='cbk-icon-wrap';
    holder.innerHTML=svg(map[match[0]]||map[match[0].replace(/\uFE0F/g,'')]||(match[0]==='★'?'star':'spark'));
    frag.appendChild(holder);last=match.index+match[0].length;
   }
   if(last<str.length)frag.appendChild(document.createTextNode(str.slice(last)));
   textNode.replaceWith(frag);
  }
 }
 if(!document.body)return;
 iconize(document.body);
 const menu=document.querySelector('.hamburger');
 if(menu){
  menu.addEventListener('click',()=>queueMicrotask(()=>iconize(menu)));
 }
 // Keep icons consistent across dynamically generated service cards, configurator and assistant UI.
 // Text changes and new text nodes are handled as well as newly inserted elements.
 const observer=new MutationObserver(records=>{
  observer.disconnect();
  const roots=new Set();
  for(const record of records){
   if(record.type==='characterData'&&record.target.parentElement)roots.add(record.target.parentElement);
   for(const added of record.addedNodes){
    if(added.nodeType===1)roots.add(added);
    else if(added.nodeType===3&&added.parentElement)roots.add(added.parentElement);
   }
  }
  for(const root of roots){if(!root.closest('svg,script,style,textarea,option'))iconize(root);}
  observer.observe(document.body,{childList:true,characterData:true,subtree:true});
 });
 observer.observe(document.body,{childList:true,characterData:true,subtree:true});
})();


/* CBK service catalogue — links generate a prefilled WhatsApp enquiry. */
const items=[
 ['Antirrobo IGLA','Protección','Sistemas IGLA con consulta previa de compatibilidad e instalación profesional.'],
 ['Antirrobo CBK','Protección','Sistema antirrobo CBK con instalación adaptada a tu vehículo. Consulta opciones y compatibilidad.'],
 ['Localizadores GPS','Protección','Consulta de equipos y posibilidades de localización para vehículos.'],
 ['Dashcam','Tecnología','Cámaras a bordo con integración profesional.'],
 ['Pantallas multimedia','Tecnología','Actualización de la experiencia multimedia del coche.'],
 ['CarPlay y Android Auto','Tecnología','Activación e integración sujetas a compatibilidad.'],
 ['Grabado de matrículas','Protección','Grabamos la matrícula en los cristales de tu vehículo como medida visible y disuasoria frente al robo y la reventa.'],
 ['Detectores de radar','Tecnología','Consultas sobre equipamiento dentro de la normativa aplicable en España.'],
 ['Cámaras de marcha atrás','Tecnología','Mejora la visibilidad durante las maniobras.'],
 ['Insonorización','Sonido','Opciones de tratamiento acústico para el interior del vehículo.'],
 ['Equipos de sonido','Sonido','Instalaciones de audio adaptadas al coche y a tus preferencias.']
];
function wa(service){return 'https://wa.me/34722193861?text='+encodeURIComponent('Hola David, quiero información sobre '+service+' para mi vehículo.');}
function safe(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
const serviceSlugs=['antirrobo-igla','antirrobo-cbk','localizadores-gps','dashcam','pantallas-multimedia','carplay-android-auto','grabado-matriculas','detectores-radar','camaras-marcha-atras','insonorizacion','equipos-sonido'];
const serviceImages={
 'Grabado de matrículas':'https://res.cloudinary.com/dvvuwigmy/image/upload/v1796149310/cbk-grabado-matriculas_stocvq.webp',
 'Antirrobo CBK':'https://res.cloudinary.com/pcuis0hp/image/upload/v1794935399/IMG_3230.jpg',
 'Localizadores GPS':'https://res.cloudinary.com/pcuis0hp/image/upload/v1794939897/IMG_3274.jpg',
 'Antirrobo IGLA':'https://res.cloudinary.com/pcuis0hp/image/upload/v1794935120/abcdd7e0-2340-4147-874d-c1b52f324f49.jpg',
 'Dashcam con modo parking':'https://res.cloudinary.com/pcuis0hp/image/upload/v1794935120/2b5d5cdf-5a0a-4ad1-89f0-0c0c8ba3f843.jpg',
 'Dashcam':'https://res.cloudinary.com/pcuis0hp/image/upload/v1794935120/2b5d5cdf-5a0a-4ad1-89f0-0c0c8ba3f843.jpg',
 'Pantallas multimedia':'https://res.cloudinary.com/pcuis0hp/image/upload/v1794935121/3d88b063-aeab-4939-b09d-ce9fa8b5a8e4.jpg',
 'CarPlay y Android Auto':'https://res.cloudinary.com/pcuis0hp/image/upload/v1794935121/00e9b461-92dc-4dcd-b01d-41d1235d849f.jpg',
 'Detectores de radar':'https://res.cloudinary.com/pcuis0hp/image/upload/v1794935121/4ec5845f-7371-49c2-80c2-02a1fb8d9b44.jpg',
 'Cámaras de marcha atrás':'https://res.cloudinary.com/pcuis0hp/image/upload/v1794938635/IMG_3266.jpg',
 'Insonorización':'https://res.cloudinary.com/pcuis0hp/image/upload/v1794938635/IMG_3271.jpg',
 'Equipos de sonido':'https://res.cloudinary.com/pcuis0hp/image/upload/v1794938635/IMG_3269.jpg'
};
const servicePicture=(name,cls)=>serviceImages[name]?'<img class="'+cls+'" src="'+serviceImages[name]+'" alt="'+safe(name)+'" loading="lazy" decoding="async">':'';
/* Service landing heroes reuse the exact photography shown in the catalogue. */
const serviceHero=document.querySelector('.service-page .service-hero');
if(serviceHero){
 const slug=window.location.pathname.split('/').filter(Boolean).pop();
 const imageBySlug={
  'grabado-matriculas':serviceImages['Grabado de matrículas'],
  'sistemas-antirrobo':serviceImages['Sistemas antirrobo'],
  'antirrobo-igla':serviceImages['Antirrobo IGLA'],
  'antirrobo-cbk':serviceImages['Antirrobo CBK'],
  'dashcam':serviceImages['Dashcam con modo parking'],
  'alarmas':serviceImages['Alarmas'],
  'localizadores-gps':serviceImages['Localizadores GPS'],
  'pantallas-multimedia':serviceImages['Pantallas multimedia'],
  'carplay-android-auto':serviceImages['CarPlay y Android Auto'],
  'detectores-radar':serviceImages['Detectores de radar'],
  'camaras-marcha-atras':serviceImages['Cámaras de marcha atrás'],
  'insonorizacion':serviceImages['Insonorización'],
  'equipos-sonido':serviceImages['Equipos de sonido']
 };
 if(imageBySlug[slug]){
  serviceHero.style.setProperty('--service-hero-photo','url("'+imageBySlug[slug]+'")');
  serviceHero.classList.add('service-hero-photo');
 }
}
function serviceCardVisual(name){
 if(name==='Localizadores GPS')return '<div class="gps-card-visual" aria-label="Toyota RAV4 con teléfono móvil mostrando una interfaz ilustrativa de localización"><img class="gps-rav4-photo" src="https://commons.wikimedia.org/wiki/Special:FilePath/Toyota_RAV4_XLE_(facelift)_(front).jpg?width=900" alt="Toyota RAV4" loading="lazy" decoding="async"><div class="gps-phone" aria-hidden="true"><div class="gps-phone-notch"></div><div class="gps-phone-map"><span class="gps-map-road road-a"></span><span class="gps-map-road road-b"></span><span class="gps-map-road road-c"></span><span class="gps-location-pin"></span></div><span class="gps-phone-label">LOCALIZACIÓN</span></div></div>';
 return servicePicture(name,'service-card-image');
}
const cards=document.querySelector('#service-cards');
if(cards&&!cards.children.length)cards.innerHTML=items.slice(0,6).map(function(s,i){return '<a class="card" href="servicios/'+serviceSlugs[i]+'/" aria-label="Descubrir '+safe(s[0])+'"><small>0'+(i+1)+' / '+s[1].toUpperCase()+'</small>'+serviceCardVisual(s[0])+'<div class="card-bottom"><div><h3>'+safe(s[0])+'</h3><p>'+safe(s[2])+'</p></div><span class="go"><svg class="cbk-icon cbk-icon-external" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></span></div></a>';}).join('');
const more=document.querySelector('#other-list');
if(more&&!more.children.length)more.innerHTML=items.slice(6).map(function(s,i){return '<a class="other-row" href="servicios/'+serviceSlugs[i+6]+'/"><small>'+String(i+7).padStart(2,'0')+'</small>'+servicePicture(s[0],'service-row-image')+'<strong>'+safe(s[0])+'</strong><span class="category">'+safe(s[1])+'</span><span><svg class="cbk-icon cbk-icon-external" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></span></a>';}).join('');
const toggle=document.querySelector('.hamburger'),nav=document.querySelector('#main-nav');
if(toggle&&nav){toggle.addEventListener('click',function(){const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Cerrar menú':'Abrir menú');toggle.textContent=open?'×':'☰';});nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Abrir menú');toggle.textContent='☰';});});}

/* Progressive motion and navigation enhancements */
(function(){
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const header=document.querySelector('.header');
const bar=document.createElement('div');bar.className='scroll-progress';bar.setAttribute('aria-hidden','true');document.body.prepend(bar);
let pending=false;
let lastY=window.scrollY||0;
function updateScroll(){pending=false;const y=window.scrollY||0;header?.classList.toggle('is-scrolled',y>35);if(header){const menuOpen=header.querySelector('#main-nav.open');if(y<90||menuOpen||document.activeElement&&header.contains(document.activeElement)){header.classList.remove('nav-hidden');}else if(y-lastY>5){header.classList.add('nav-hidden');}else if(lastY-y>5){header.classList.remove('nav-hidden');}}lastY=y;const max=document.documentElement.scrollHeight-window.innerHeight;bar.style.transform='scaleX('+(max>0?Math.min(1,y/max):0)+')';}
window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(updateScroll)}},{passive:true});window.addEventListener('resize',updateScroll,{passive:true});updateScroll();
/* The cinematic observer below owns reveal transitions.
   Do not run a second observer or apply duplicate transforms to text. */
if(!reduce&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
 document.querySelectorAll('.card').forEach(card=>{
  let raf=0;card.addEventListener('pointermove',e=>{if(raf)return;raf=requestAnimationFrame(()=>{const r=card.getBoundingClientRect();card.style.setProperty('--spot-x',(e.clientX-r.left)+'px');card.style.setProperty('--spot-y',(e.clientY-r.top)+'px');raf=0})});
  card.addEventListener('pointerleave',()=>{card.style.removeProperty('--spot-x');card.style.removeProperty('--spot-y')});
 });
}
})();

/* Premium CBK service dropdown — keeps the native select for form semantics. */
(function(){
 const select=document.querySelector('#quote-form select[name="servicio"]');
 if(!select)return;
 const wrap=document.createElement('div');wrap.className='cbk-service-picker';
 const trigger=document.createElement('button');trigger.type='button';trigger.className='cbk-service-trigger';trigger.setAttribute('aria-haspopup','listbox');trigger.setAttribute('aria-expanded','false');
 const label=document.createElement('span');label.className='cbk-service-selected';
 const chevron=document.createElement('span');chevron.className='cbk-service-chevron';chevron.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
 trigger.append(label,chevron);
 const list=document.createElement('div');list.className='cbk-service-options';list.setAttribute('role','listbox');list.setAttribute('aria-label','Selecciona un servicio');list.hidden=true;
 const choices=Array.from(select.options).filter(o=>o.value);
 const close=()=>{list.hidden=true;trigger.setAttribute('aria-expanded','false');wrap.classList.remove('is-open','open-up')};
 const sync=()=>{label.textContent=select.selectedOptions[0]?.textContent||'Selecciona un servicio';wrap.classList.toggle('has-value',!!select.value);list.querySelectorAll('[role="option"]').forEach(el=>{const active=el.dataset.value===select.value;el.setAttribute('aria-selected',String(active));el.classList.toggle('is-selected',active)})};
 choices.forEach((option,i)=>{const b=document.createElement('button');b.type='button';b.className='cbk-service-option';b.setAttribute('role','option');b.dataset.value=option.value;b.textContent=option.textContent;b.addEventListener('click',()=>{select.value=option.value;select.dispatchEvent(new Event('change',{bubbles:true}));sync();close();trigger.focus()});list.appendChild(b)});
 select.parentNode.insertBefore(wrap,select);wrap.append(select,trigger,list);select.classList.add('cbk-service-native');select.tabIndex=-1;
 trigger.addEventListener('click',()=>{if(!list.hidden){close();return}const bounds=trigger.getBoundingClientRect();const availableBelow=window.innerHeight-bounds.bottom-16;const availableAbove=bounds.top-16;wrap.classList.toggle('open-up',availableBelow<Math.min(310,window.innerHeight*.45)&&availableAbove>availableBelow);list.hidden=false;wrap.classList.add('is-open');trigger.setAttribute('aria-expanded','true')});
 trigger.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(list.hidden)trigger.click();const selected=[...list.children].findIndex(b=>b.dataset.value===select.value);list.children[Math.max(0,Math.min(list.children.length-1,selected+(e.key==='ArrowDown'?1:-1)))].focus()}else if(e.key==='Escape')close()});
 list.addEventListener('keydown',e=>{if(e.key==='Escape'){close();trigger.focus()}if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const a=[...list.children],i=a.indexOf(document.activeElement);a[(i+(e.key==='ArrowDown'?1:-1)+a.length)%a.length].focus()}});
 document.addEventListener('pointerdown',e=>{if(!wrap.contains(e.target))close()});
 select.addEventListener('change',sync);
 select.addEventListener('invalid',()=>{close();trigger.focus()});
 sync();
})();

/* Lead qualification: no third-party collection, no storage, WhatsApp handoff */
(function(){
const form=document.getElementById('quote-form');
if(!form)return;
const q=new URLSearchParams(window.location.search).get('servicio');
if(q){const select=form.elements.namedItem('servicio');if(select&&Array.from(select.options).some(o=>o.value===q))select.value=q;}
form.addEventListener('submit',function(event){
event.preventDefault();if(!form.reportValidity())return;
const data=new FormData(form),get=k=>String(data.get(k)||'').trim();
const year=Number(get('anio'));
if(!Number.isInteger(year)||year<1980||year>new Date().getFullYear()+1){form.elements.namedItem('anio').setCustomValidity('Introduce un año válido');form.reportValidity();return;}
form.elements.namedItem('anio').setCustomValidity('');
const msg=['Hola David, quiero asesoramiento para mi coche.','', 'Nombre: '+get('nombre'),'Vehículo: '+get('marca')+' '+get('modelo')+' ('+year+')','Servicio: '+get('servicio'),get('mensaje')?'Consulta: '+get('mensaje'):''].filter(Boolean).join('\n');
const url='https://wa.me/34722193861?text='+encodeURIComponent(msg);
window.cbkTrack?.('whatsapp_click');window.location.assign(url);
});
})();


/* CBK / CINEMATIC SCROLL — progressive enhancement, all pages */
(function(){
'use strict';
const media=window.matchMedia('(prefers-reduced-motion: reduce)');
if(media.matches||!('IntersectionObserver' in window))return;
const selectors=[
 '.stats-inner>div','.statement .wrap>*','.section-title','.split>*',
 '.services .card','.other-services .other-row','.priority-grid>*',
 '.warranty-grid>div','.config-promo-visual','.highlight .wrap>*',
 '.about-grid>*','.about-intro>*','.about-story-grid>*','.about-specialty-heading','.about-specialty-grid>*','.about-service-panel>*','.about-endnote>*','.works .work','.process-grid>div','.faq-grid>*',
 '.quote-grid>*','.contact-grid>*','.map-embed-card',
 '.service-detail-grid>*','.service-faq .service-detail-grid>*',
 '.related-grid>a','.final-cta-inner>*',
 '.config-hero .wrap>*','.config-main','.config-sidebar>*',
 '.config-hero-tags>span','.service-hero .wrap>*'
];
const seen=new Set(),targets=[];
for(const selector of selectors){
 for(const node of document.querySelectorAll(selector)){
  if(seen.has(node)||node.closest('.config-step[hidden]'))continue;
  // Avoid nested reveal containers: parent reveals take precedence.
  if(targets.some(parent=>parent.contains(node)))continue;
  seen.add(node);targets.push(node);
 }
}
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(!entry.isIntersecting)continue;
  entry.target.classList.add('cbk-visible');
  observer.unobserve(entry.target);
 }
},{threshold:0.08,rootMargin:'0px 0px -35px 0px'});
let index=0;
for(const el of targets){
 const rect=el.getBoundingClientRect();
 // Above-the-fold elements should never disappear while the page loads.
 if(rect.top<window.innerHeight*.88){continue;}
 const side=(index++%2===0)?'left':'right';
 el.dataset.cbkSide=side;
 el.classList.add('cbk-reveal');
 el.style.setProperty('--cbk-delay',((index-1)%3)*85+'ms');
 observer.observe(el);
}
document.documentElement.classList.add('motion-ready');
const stop=()=>{observer.disconnect();document.querySelectorAll('.cbk-reveal').forEach(el=>el.classList.add('cbk-visible'));};
media.addEventListener?.('change',e=>{if(e.matches)stop();});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&media.matches)stop();});
})();


/* Animated homepage statistics: count once on entry, preserve formatting */
(()=>{
 const counters=[...document.querySelectorAll('.stat-count[data-count]')];
 if(!counters.length)return;
 const format=(el,n)=>String(n).padStart(Number(el.dataset.pad)||1,'0');
 const finish=el=>{el.textContent=format(el,Number(el.dataset.count));};
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced||!('IntersectionObserver' in window)){counters.forEach(finish);return;}
 let started=false;
 const start=()=>{
  if(started)return;started=true;
  const duration=1650;
  const startedAt=performance.now();
  counters.forEach(el=>{el.textContent=format(el,0);});
  const frame=now=>{
   const t=Math.min((now-startedAt)/duration,1);
   const eased=1-Math.pow(1-t,4);
   counters.forEach(el=>{const end=Number(el.dataset.count);el.textContent=format(el,Math.min(end,Math.round(end*eased)));});
   if(t<1)requestAnimationFrame(frame);else counters.forEach(finish);
  };
  requestAnimationFrame(frame);
 };
 const section=document.querySelector('.stats');
 if(!section)return;
 const io=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){io.disconnect();start();}
 },{threshold:.25});
 io.observe(section);
})();


/* Load the shared AI concierge from the same directory as app.js on all pages. */
(()=>{
 const src=[...document.scripts].find(s=>/\/app\.js(?:\?|$)/.test(s.src))?.src;
 if(!src)return;
 const script=document.createElement('script');
 script.src=new URL('assistant.js?v=20261201-service-first',src).href;
 script.defer=true;
 document.body.appendChild(script);
})();


/* Keep the year field clean while enforcing four numeric digits. */
(function(){
 const year=document.querySelector('#quote-form input[name="anio"]');
 if(!year)return;
 year.addEventListener('input',()=>{
  const clean=year.value.replace(/\\D/g,'').slice(0,4);
  if(year.value!==clean)year.value=clean;
  year.setCustomValidity('');
 });
})();




/* Contextual photography for every service detail; preserve custom IGLA layout. */
(function(){
 const detail=document.querySelector('.service-page .service-detail');
 if(!detail||detail.querySelector('.igla-editorial-image,.cbk-detail-photo'))return;
 const slug=location.pathname.split('/').filter(Boolean).pop();
 const names={'antirrobo-cbk':'Antirrobo CBK','localizadores-gps':'Localizadores GPS','dashcam':'Dashcam','pantallas-multimedia':'Pantallas multimedia','carplay-android-auto':'CarPlay y Android Auto','detectores-radar':'Detectores de radar','camaras-marcha-atras':'Cámaras de marcha atrás','insonorizacion':'Insonorización','equipos-sonido':'Equipos de sonido'};
 const base='https://res.cloudinary.com/pcuis0hp/image/upload/';
 const fallback={'alarmas':base+'v1794935399/IMG_3230.jpg','sistemas-antirrobo':base+'v1795205320/IMG_3361.jpg','inmovilizador-can-bus':base+'v1795205320/IMG_3361.jpg','proteccion-obd':base+'v1794935399/IMG_3230.jpg','seguridad-toyota':base+'v1794935398/IMG_3205.jpg','antirrobo-igla':base+'v1795205320/IMG_3361.jpg'};
 const src=serviceImages[names[slug]]||fallback[slug];
 const copy=detail.querySelector('.service-detail-grid>div');
 if(!src||!copy)return;
 const figure=document.createElement('figure');figure.className='cbk-detail-photo';
 if(slug==='localizadores-gps'){figure.innerHTML=serviceCardVisual('Localizadores GPS');}
 else{const img=document.createElement('img');img.src=src;img.alt='Imagen de referencia: '+(names[slug]||slug.replace(/-/g,' '));img.loading='lazy';img.decoding='async';img.width=800;img.height=500;figure.append(img);}
 copy.append(figure);
 const aside=detail.querySelector('.service-aside');if(aside){aside.classList.add('cbk-detail-aside');aside.style.setProperty('--cbk-detail-image','url("'+src+'")');}
})();

(()=>{'use strict';if(window.cbkAnalyticsReady)return;window.cbkAnalyticsReady=true;
const ID='G-9CXG9XKS4R',KEY='cbk_analytics_v1';let active=false,loaded=false;const read=()=>{try{return localStorage.getItem(KEY)}catch{return null}};const save=v=>{try{localStorage.setItem(KEY,v)}catch{}};
const clean=location.origin+location.pathname;const p=new URLSearchParams(location.search);const campaign={};for(const k of ['source','medium','campaign','id','term','content']){const v=p.get('utm_'+k);if(v&&/^[a-zA-Z0-9_. -]{1,80}$/.test(v))campaign['campaign_'+k]=v;}
let ref='';try{const u=new URL(document.referrer);ref=u.origin+(u.origin===location.origin?u.pathname:'/')}catch{}
function start(){if(active)return;active=true;window['ga-disable-'+ID]=false;window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};if(!loaded){loaded=true;gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});gtag('js',new Date());gtag('config',ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:clean,page_referrer:ref,...campaign});const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s)}else gtag('consent','update',{analytics_storage:'granted'});gtag('event','page_view',{page_location:clean,page_referrer:ref,...campaign});}
function stop(){active=false;window['ga-disable-'+ID]=true;if(loaded)gtag('consent','update',{analytics_storage:'denied'});for(const item of document.cookie.split(';')){const n=item.split('=')[0].trim();if(/^_ga(?:_|$)/.test(n))for(const d of ['',location.hostname,'.cbkaudio.es'])document.cookie=n+'=; Max-Age=0; path=/; SameSite=Lax; Secure'+(d?'; domain='+d:'')}}
const allowed=new Set(['whatsapp_click','phone_click','email_click','assistant_message','configurator_submit','service_click','maps_click']);window.cbkTrack=n=>{if(active&&allowed.has(n))gtag('event',n,{page_location:clean})};
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a||e.defaultPrevented)return;let u;try{u=new URL(a.href,location.href)}catch{return}if(['wa.me','api.whatsapp.com'].includes(u.hostname))cbkTrack('whatsapp_click');else if(u.protocol==='tel:')cbkTrack('phone_click');else if(u.protocol==='mailto:')cbkTrack('email_click');else if(u.origin===location.origin&&u.pathname.startsWith('/servicios/'))cbkTrack('service_click');else if(u.hostname==='maps.app.goo.gl'||(u.hostname==='www.google.com'&&u.pathname.startsWith('/maps')))cbkTrack('maps_click')});
function ui(){const s=document.createElement('style');s.textContent='.cbk-consent{position:fixed;bottom:16px;left:16px;z-index:2147483000;width:min(420px,calc(100% - 32px));box-sizing:border-box;background:#111923;color:#fff;border:1px solid #46505c;border-radius:16px;padding:20px;font:14px/1.5 system-ui;box-shadow:0 12px 40px #0008}.cbk-consent h2{font:700 19px/1.3 system-ui;margin:0 0 8px;color:#fff}.cbk-consent p{margin:0 0 12px;color:#e0e5eb}.cbk-consent-actions{display:flex;gap:8px;flex-wrap:wrap}.cbk-consent button,.cbk-cookie-settings{font:600 13px system-ui;cursor:pointer;border:1px solid #aeb8c4;border-radius:8px;background:#202b38;color:white;padding:10px 14px}.cbk-cookie-settings{margin:8px}.cbk-consent[hidden]{display:none}';document.head.append(s);const box=document.createElement('section');box.className='cbk-consent';box.setAttribute('aria-label','Preferencias de cookies');box.innerHTML='<h2>Preferencias de cookies</h2><p>Si aceptas, Google Analytics medirá visitas e interacciones para mejorar la web. Guardamos tu elección en este navegador. Puedes rechazar las cookies analíticas o cambiar tu elección en cualquier momento.</p><div class="cbk-consent-actions"><button type="button" data-choice="yes">Aceptar analíticas</button><button type="button" data-choice="no">Rechazar analíticas</button></div>';document.body.append(box);box.hidden=!!read();box.addEventListener('click',e=>{const v=e.target.dataset.choice;if(!v)return;save(v);if(v==='yes')start();else stop();box.hidden=true});const b=document.createElement('button');b.type='button';b.className='cbk-cookie-settings';b.textContent='Preferencias de cookies';b.onclick=()=>{box.hidden=false;box.querySelector('button').focus()};(document.querySelector('footer')||document.body).append(b)}
if(read()==='yes')start();else stop();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ui);else ui();
})();