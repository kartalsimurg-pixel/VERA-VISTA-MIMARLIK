const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}));const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();const revealTargets=document.querySelectorAll('.manifesto-grid,.projects-head,.shot,.video-feature,.services-title,.service-list article,.materials-photo,.materials-content,.method-head,.method-grid article,.contact-inner');revealTargets.forEach(el=>el.classList.add('reveal'));if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});revealTargets.forEach(el=>observer.observe(el));}else revealTargets.forEach(el=>el.classList.add('visible'));
/* Accessible project image lightbox */
const galleryImages=[...document.querySelectorAll('.mosaic .shot img')];
if(galleryImages.length){
 const lightbox=document.createElement('div');
 lightbox.className='gallery-lightbox';
 lightbox.setAttribute('role','dialog');
 lightbox.setAttribute('aria-modal','true');
 lightbox.setAttribute('aria-label','Proje fotoğrafı galerisi');
 lightbox.innerHTML='<button class="lightbox-close" type="button" aria-label="Kapat">×</button><button class="lightbox-prev" type="button" aria-label="Önceki fotoğraf">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lightbox-next" type="button" aria-label="Sonraki fotoğraf">›</button>';
 document.body.appendChild(lightbox);
 const preview=lightbox.querySelector('img');
 const caption=lightbox.querySelector('figcaption');
 const closeButton=lightbox.querySelector('.lightbox-close');
 let activeIndex=0,returnFocus=null;
 const showImage=index=>{
  activeIndex=(index+galleryImages.length)%galleryImages.length;
  const source=galleryImages[activeIndex];
  preview.src=source.currentSrc||source.src;
  preview.alt=source.alt||'Vera Vista proje fotoğrafı';
  caption.textContent=String(activeIndex+1).padStart(2,'0')+' / '+String(galleryImages.length).padStart(2,'0')+'  ·  '+(source.closest('figure')?.querySelector('figcaption b')?.textContent||'Proje');
 };
 const openLightbox=index=>{
  returnFocus=document.activeElement;
  showImage(index);
  lightbox.classList.add('is-open');
  document.body.style.overflow='hidden';
  closeButton.focus();
 };
 const closeLightbox=()=>{
  lightbox.classList.remove('is-open');
  document.body.style.overflow='';
  if(returnFocus&&typeof returnFocus.focus==='function')returnFocus.focus();
 };
 galleryImages.forEach((img,index)=>{
  img.tabIndex=0;
  img.setAttribute('role','button');
  img.setAttribute('aria-label',(img.alt||'Proje fotoğrafı')+' — büyüt');
  img.addEventListener('click',()=>openLightbox(index));
  img.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();openLightbox(index)}});
 });
 closeButton.addEventListener('click',closeLightbox);
 lightbox.querySelector('.lightbox-prev').addEventListener('click',()=>showImage(activeIndex-1));
 lightbox.querySelector('.lightbox-next').addEventListener('click',()=>showImage(activeIndex+1));
 lightbox.addEventListener('click',event=>{if(event.target===lightbox)closeLightbox()});
 document.addEventListener('keydown',event=>{
  if(!lightbox.classList.contains('is-open'))return;
  if(event.key==='Escape')closeLightbox();
  if(event.key==='ArrowLeft')showImage(activeIndex-1);
  if(event.key==='ArrowRight')showImage(activeIndex+1);
 });
}

/* Compact sticky header after the opening section */
const siteHeader=document.querySelector('.site-header');
const syncHeader=()=>siteHeader?.classList.toggle('is-scrolled',window.scrollY>36);
syncHeader();
window.addEventListener('scroll',syncHeader,{passive:true});
