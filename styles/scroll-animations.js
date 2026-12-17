(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver'in window))return;
const main=document.querySelector('main');if(!main)return;
const mobile=matchMedia('(max-width: 760px)').matches;
const rules=[
 // hero + page intro
 ['.hero-content > *','up'],['.page-intro .container > *, .page-intro > *','up'],
 ['.comfort-inner > *','up'],
 // about
 ['.about-photos > *','left'],['.about-copy > *','up'],
 // headings
 ['.section-heading > *, .center-heading > *','up'],
 // grids
 ['.room-grid > *, .amenities-grid > *, .x-grid > *, .dp-stat-grid > *, .dp-explore-grid > *, .dp-amenity-items > *, .dp-contact-cards > *','up'],
 ['.gallery-grid > *, .dp-gallery-mosaic > *','zoom'],
 ['.image-note','up'],
 // x sections (eyebrow + h2 / image + text)
 ['.x > .eyebrow, .x > h2, .x > div > *','up'],['.x > img','zoom'],
 // visit
 ['.visit-section > div:not(.location-card) > *','left'],['.location-card','right'],
 // split layouts
 ['.dp-extra:not(.is-reverse) .dp-extra-media','left'],['.dp-extra.is-reverse .dp-extra-media','right'],
 ['.dp-extra-copy > *','up'],
 ['.dp-editorial-heading > *','up'],['.dp-editorial-pics > *','zoom'],
 ['.dp-stats > div:first-child > *','up'],
 ['.dp-video-copy > *','up'],['.dp-video-frame','zoom'],
 ['.dp-explore-heading > *','up'],
 ['.dp-room-photo','left'],['.dp-room-info > *','up'],
 ['.dp-note-image','left'],['.dp-room-note > div:not(.dp-note-image) > *','up'],
 ['.dp-amenity-photo','left'],['.dp-amenity-text > *','up'],
 ['.dp-icon-intro > *','up'],
 ['.dp-gallery-intro > div > *','up'],['.dp-gallery-intro > img','zoom'],
 ['.dp-contact-hero > div > *','up'],['.dp-contact-hero > img','zoom'],
 ['.dp-quote-band > *','up'],
 ['.connect-head > *','up'],['.connect-qr','left'],['.connect-links > *','up'],['.contact-details > *','up'],['.booking-panel','right']
];
const altSel='.connect-links > *, .room-grid > *, .amenities-grid > *, .x-grid > *, .dp-stat-grid > *, .dp-explore-grid > *, .dp-amenity-items > *, .dp-contact-cards > *, .gallery-grid > *, .dp-gallery-mosaic > *';
const mediaSel='.connect-qr, img, figure, picture, .about-photos > *, .dp-extra-media, .dp-room-photo, .dp-note-image, .dp-amenity-photo, .dp-video-frame, .dp-editorial-pics > *, .gallery-grid > *, .dp-gallery-mosaic > *';
const tagged=new Set();
const tag=(el,fx)=>{if(tagged.has(el)||el.closest('header,footer,.dock,.whatsapp-float')||getComputedStyle(el).display==='none')return;if(mobile){
  // mobile: photo right se aati hai, content left se; cards/gallery ek left ek right
  const kids=el.parentElement?[...el.parentElement.children]:[];
  if(el.matches(altSel))fx=kids.indexOf(el)%2?'right':'left';
  else if(el.matches(mediaSel)||el.tagName==='IMG')fx='right';
  else if(el.matches('.booking-panel'))fx='right';
  else fx='left';
 }
 el.setAttribute('data-anim',fx);tagged.add(el)};
rules.forEach(([sel,fx])=>main.querySelectorAll(sel).forEach(el=>tag(el,fx)));
// fallback: jo kuch tag nahi hua, uske direct children bhi up animate honge
main.querySelectorAll(':scope > section, :scope > div').forEach(sec=>{
 if(sec.classList.contains('home-hero'))return;
 const box=sec.querySelector(':scope > .container')||sec;
 [...box.children].forEach(el=>{
  if(['SCRIPT','STYLE'].includes(el.tagName))return;
  if(tagged.has(el)||el.querySelector('[data-anim]')||el.closest('[data-anim]'))return;
  tag(el,'up');
 });
});
// ek hi element par do baar animation na ho (parent + child)
tagged.forEach(el=>{if(el.parentElement&&el.parentElement.closest('[data-anim]')){el.removeAttribute('data-anim');tagged.delete(el)}});

const io=new IntersectionObserver(entries=>{
 const vis=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.target.compareDocumentPosition(b.target)&2?1:-1);
 vis.forEach((e,i)=>{
  const el=e.target;io.unobserve(el);
  el.style.setProperty('--anim-delay',Math.min(i,6)*90+'ms');
  el.setAttribute('data-anim-in','');
  // animation khatam hote hi attributes hata do, taaki hover effects wapas normal chalein
  el.addEventListener('animationend',()=>{el.removeAttribute('data-anim');el.removeAttribute('data-anim-in');el.style.removeProperty('--anim-delay')},{once:true});
 });
},{threshold:.1,rootMargin:'0px 0px -6% 0px'});
tagged.forEach(el=>io.observe(el));
})();
