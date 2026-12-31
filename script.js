const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.main-nav');
const setMenu=(open)=>{
 if(!toggle||!nav)return;
 nav.classList.toggle('open',open);
 toggle.setAttribute('aria-expanded',String(open));
 toggle.setAttribute('aria-label',open?'Menüyü kapat':'Menüyü aç');
};
toggle?.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',event=>{if(event.key==='Escape')setMenu(false)});
document.addEventListener('click',event=>{
 if(!nav?.classList.contains('open'))return;
 if(!nav.contains(event.target)&&!toggle?.contains(event.target))setMenu(false);
});
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();const revealTargets=document.querySelectorAll('.manifesto-grid,.projects-head,.shot,.video-feature,.services-title,.service-list article,.materials-photo,.materials-content,.method-head,.method-grid article,.contact-inner');revealTargets.forEach(el=>el.classList.add('reveal'));if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});revealTargets.forEach(el=>observer.observe(el));}else revealTargets.forEach(el=>el.classList.add('visible'));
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
  if(event.key==='Tab'){
   const controls=[...lightbox.querySelectorAll('button')].filter(el=>!el.disabled);
   const first=controls[0],last=controls[controls.length-1];
   if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
   else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
  }
 });
}

/* Compact sticky header after the opening section */
const siteHeader=document.querySelector('.site-header');
const syncHeader=()=>siteHeader?.classList.toggle('is-scrolled',window.scrollY>36);
syncHeader();
window.addEventListener('scroll',syncHeader,{passive:true});


/* Prepare a structured project brief in WhatsApp without storing form data */
const inquiryForm=document.getElementById('project-inquiry');
inquiryForm?.addEventListener('submit',event=>{
 event.preventDefault();
 if(!inquiryForm.reportValidity())return;
 const data=new FormData(inquiryForm);
 const lines=[
  'Merhaba, VERA VİSTA MİMARLIK ile proje görüşmesi yapmak istiyorum.',
  '',
  'Ad soyad: '+String(data.get('name')||'').trim(),
  'Hizmet konusu: '+String(data.get('service')||'').trim()
 ];
 const location=String(data.get('location')||'').trim();
 const details=String(data.get('details')||'').trim();
 if(location)lines.push('Proje konumu: '+location);
 if(details)lines.push('Proje detayları: '+details);
 const url='https://wa.me/905417665873?text='+encodeURIComponent(lines.join('\n'));
 window.open(url,'_blank','noopener,noreferrer');
});


/* SPC catalogue search and category filters */
const spcFilterButtons=[...document.querySelectorAll('.spc-filter button')];
const spcProducts=[...document.querySelectorAll('.spc-product')];
const spcSearch=document.getElementById('spc-product-search');
const spcCount=document.querySelector('.spc-results-count');
let activeSpcFilter='all';
const updateSpcCatalog=()=>{
 const query=(spcSearch?.value||'').trim().toLocaleLowerCase('tr-TR');
 let visible=0;
 spcProducts.forEach(product=>{
  const categoryMatch=activeSpcFilter==='all'||product.dataset.type===activeSpcFilter;
  const textMatch=!query||product.textContent.toLocaleLowerCase('tr-TR').includes(query);
  const show=categoryMatch&&textMatch;
  product.hidden=!show;
  if(show)visible++;
 });
 if(spcCount)spcCount.textContent=visible+' ürün listeleniyor.';
};
spcFilterButtons.forEach(button=>button.addEventListener('click',()=>{
 activeSpcFilter=button.dataset.filter;
 spcFilterButtons.forEach(item=>{
  const active=item===button;
  item.classList.toggle('is-active',active);
  item.setAttribute('aria-pressed',String(active));
 });
 updateSpcCatalog();
}));
spcSearch?.addEventListener('input',updateSpcCatalog);
updateSpcCatalog();
