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
const spcGrid=document.querySelector('.spc-product-grid');
let spcEmptyState=null;
if(spcGrid){
 spcEmptyState=document.createElement('p');
 spcEmptyState.className='spc-no-results';
 spcEmptyState.hidden=true;
 spcEmptyState.textContent='Aradığınız kriterlere uygun ürün bulunamadı. Ürün kodunu veya arama kelimesini kontrol edin.';
 spcGrid.insertAdjacentElement('afterend',spcEmptyState);
}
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
 if(spcEmptyState)spcEmptyState.hidden=visible!==0;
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


/* Wall panel camera + room try-on preview */
(()=>{
 const modal=document.getElementById('panel-tryon');
 if(!modal)return;
 const fileInput=document.getElementById('tryon-photo');
 const canvas=document.getElementById('tryon-canvas');
 const ctx=canvas.getContext('2d');
 const empty=document.getElementById('tryon-empty');
 const hint=document.getElementById('tryon-hint');
 const previewBtn=document.getElementById('tryon-preview');
 const nameLabel=document.getElementById('tryon-product-name');
 let roomImage=null, textureImage=null, points=[], selectedCode='';
 const panelCards=[...document.querySelectorAll(".spc-product")];
 const getCode=card=>card.querySelector('.spc-product-code strong')?.textContent.trim()||'';
 const getName=card=>card.querySelector('.spc-product-info h4')?.textContent.trim()||getCode(card);
 const openFor=card=>{
  const image=card.querySelector('.spc-product-photo');
  if(!image||!image.getAttribute('src'))return;
   selectedCode=getCode(card);
  textureImage=new Image();
  textureImage.crossOrigin='anonymous';
  textureImage.onload=()=>{if(modal.classList.contains('is-open'))hint.textContent='Ürün görseli hazır. Duvarının dört köşesini seçebilirsin.';};
  textureImage.onerror=()=>{hint.textContent='Ürün görseli yüklenemedi. Biraz sonra tekrar deneyin.';};
  textureImage.src=image?.src||'';
  const type=card.dataset.type==='wallpanel'?'Duvar paneli':card.dataset.type==='walltiles'?'Duvar karosu':'SPC zemin';
  nameLabel.textContent=type+' · '+getName(card)+' · '+selectedCode;
  modal.querySelector('#tryon-title').textContent=type+' ürününü mekânında gör.';
  modal.querySelector('.tryon-heading p').textContent='Mekânının fotoğrafını çek veya galerinden seç. Ardından ürünün uygulanacağı alanın dört köşesine sırayla dokun.';
  points=[];
  drawRoom();
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
 };
 const close=()=>{
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
 };
 panelCards.forEach(card=>{
  const info=card.querySelector('.spc-product-info');
  const productImage=card.querySelector('.spc-product-photo');
   if(!info||!productImage||!productImage.getAttribute('src')||info.querySelector('.spc-tryon-button'))return;
  const button=document.createElement('button');
  button.type='button';button.className='spc-tryon-button';
  button.textContent='📷 Fotoğraf çek · Mekânında dene';
  button.addEventListener('click',()=>openFor(card));
  info.appendChild(button);
 });
 modal.querySelector('.tryon-close').addEventListener('click',close);
 modal.addEventListener('click',e=>{if(e.target===modal)close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('is-open'))close();});
 const showLoadedRoom=(source)=>{
  roomImage=source;points=[];
  const width=source.width||source.naturalWidth;
  const height=source.height||source.naturalHeight;
  if(!width||!height)throw new Error('Fotoğraf boyutları okunamadı.');
  const scale=Math.min(1,1400/width,1000/height);
  canvas.width=Math.max(1,Math.round(width*scale));
  canvas.height=Math.max(1,Math.round(height*scale));
  canvas.style.display='block';empty.style.display='none';
  drawRoom();hint.textContent='Fotoğraf yüklendi. Şimdi duvarın dört köşesine sırayla dokun.';
  previewBtn.disabled=true;
 };
 const loadRoomPhoto=async(file)=>{
  // Modern Android browsers can decode the selected file directly without
  // relying on its filename or a possibly missing MIME type.
  if(typeof createImageBitmap==='function'){
   try{showLoadedRoom(await createImageBitmap(file));return;}catch(error){}
  }
  const objectUrl=URL.createObjectURL(file);
  try{
   await new Promise((resolve,reject)=>{
    const img=new Image();
    img.onload=()=>{try{showLoadedRoom(img);resolve();}catch(error){reject(error);}};
    img.onerror=reject;
    img.src=objectUrl;
   });
  }catch(firstError){
   // Some gallery providers expose temporary content; retry through FileReader.
   const dataUrl=await new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=()=>reject(new Error('Fotoğraf dosyası okunamadı.'));
    reader.readAsDataURL(file);
   });
   await new Promise((resolve,reject)=>{
    const img=new Image();
    img.onload=()=>{try{showLoadedRoom(img);resolve();}catch(error){reject(error);}};
    img.onerror=()=>reject(new Error('Bu fotoğraf biçimi tarayıcıda açılamıyor. JPG veya PNG deneyin.'));
    img.src=dataUrl;
   });
  }finally{URL.revokeObjectURL(objectUrl);}
 };
 fileInput.addEventListener('change',async()=>{
  const file=fileInput.files?.[0];if(!file)return;
  if(file.type&&!file.type.startsWith('image/')){
   hint.textContent='Seçtiğiniz dosya bir fotoğraf değil. JPG veya PNG seçin.';fileInput.value='';return;
  }
  hint.textContent='Fotoğraf yükleniyor…';previewBtn.disabled=true;
  try{await loadRoomPhoto(file);}
  catch(error){
   roomImage=null;points=[];canvas.style.display='none';empty.style.display='block';
   hint.textContent='Fotoğraf açılamadı. Lütfen JPG veya PNG biçiminde başka bir fotoğraf deneyin.';
  }
  fileInput.value='';
 });
 function drawRoom(){
  if(!roomImage)return;
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(roomImage,0,0,canvas.width,canvas.height);
  points.forEach((p,i)=>{
   ctx.beginPath();ctx.arc(p.x,p.y,Math.max(6,canvas.width/110),0,Math.PI*2);
   ctx.fillStyle='#e7bd72';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#102f52';ctx.stroke();
   ctx.fillStyle='#102f52';ctx.font='bold 16px sans-serif';ctx.fillText(String(i+1),p.x+9,p.y-9);
  });
  if(points.length>1){
   ctx.beginPath();ctx.moveTo(points[0].x,points[0].y);points.slice(1).forEach(p=>ctx.lineTo(p.x,p.y));
   if(points.length===4){ctx.closePath();ctx.fillStyle='rgba(231,189,114,.12)';ctx.fill();}
   ctx.strokeStyle='#e7bd72';ctx.lineWidth=3;ctx.stroke();
  }
 }
 canvas.addEventListener('click',e=>{
  if(!roomImage||points.length>=4)return;
  const rect=canvas.getBoundingClientRect();
  points.push({x:(e.clientX-rect.left)*canvas.width/rect.width,y:(e.clientY-rect.top)*canvas.height/rect.height});
  drawRoom();
  hint.textContent=points.length<4?'Duvarın '+(points.length+1)+'. köşesine dokun. Sıra: sol üst, sağ üst, sağ alt, sol alt.':'Alan seçildi. Şimdi “Paneli yerleştir ve dene” butonuna bas.';
  previewBtn.disabled=points.length!==4;
 });
 previewBtn.addEventListener('click',()=>{
  if(!roomImage||points.length!==4)return;
  if(!textureImage?.complete||!textureImage.naturalWidth){hint.textContent='Ürün görseli yükleniyor. Birkaç saniye sonra yeniden deneyin.';return;}
  drawRoom();
  // Apply one complete panel image to the selected wall area.
  // The four-point clipping keeps the image inside the user's wall outline;
  // no repeating pattern or multiple tile copies are generated.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(points[0].x,points[0].y);
  points.slice(1).forEach(p=>ctx.lineTo(p.x,p.y));
  ctx.closePath();
  ctx.clip();
  // Warp one complete product image onto the selected four-corner wall.
  // A fine mesh creates a continuous perspective surface (not four separate panels).
  const imageW=textureImage.naturalWidth,imageH=textureImage.naturalHeight;
  const [tl,tr,br,bl]=points;
  const mesh=24;
  const at=(u,v)=>({
   x:(1-u)*(1-v)*tl.x+u*(1-v)*tr.x+u*v*br.x+(1-u)*v*bl.x,
   y:(1-u)*(1-v)*tl.y+u*(1-v)*tr.y+u*v*br.y+(1-u)*v*bl.y
  });
  const paintTriangle=(a,b,c,A,B,C)=>{
   const det=a.x*(b.y-c.y)+b.x*(c.y-a.y)+c.x*(a.y-b.y);
   if(Math.abs(det)<.0001)return;
   const m11=(A.x*(b.y-c.y)+B.x*(c.y-a.y)+C.x*(a.y-b.y))/det;
   const m12=(A.y*(b.y-c.y)+B.y*(c.y-a.y)+C.y*(a.y-b.y))/det;
   const m21=(A.x*(c.x-b.x)+B.x*(a.x-c.x)+C.x*(b.x-a.x))/det;
   const m22=(A.y*(c.x-b.x)+B.y*(a.x-c.x)+C.y*(b.x-a.x))/det;
   const dx=(A.x*(b.x*c.y-c.x*b.y)+B.x*(c.x*a.y-a.x*c.y)+C.x*(a.x*b.y-b.x*a.y))/det;
   const dy=(A.y*(b.x*c.y-c.x*b.y)+B.y*(c.x*a.y-a.x*c.y)+C.y*(a.x*b.y-b.x*a.y))/det;
   ctx.save();
   ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.lineTo(B.x,B.y);ctx.lineTo(C.x,C.y);ctx.closePath();ctx.clip();
   ctx.setTransform(m11,m12,m21,m22,dx,dy);
   ctx.drawImage(textureImage,0,0);
   ctx.restore();
  };
  ctx.save();ctx.globalAlpha=.88;
  for(let y=0;y<mesh;y++){
   for(let x=0;x<mesh;x++){
    const u0=x/mesh,u1=(x+1)/mesh,v0=y/mesh,v1=(y+1)/mesh;
    const a={x:u0*imageW,y:v0*imageH},b={x:u1*imageW,y:v0*imageH};
    const c={x:u1*imageW,y:v1*imageH},d={x:u0*imageW,y:v1*imageH};
    const A=at(u0,v0),B=at(u1,v0),C=at(u1,v1),D=at(u0,v1);
    paintTriangle(a,b,c,A,B,C);paintTriangle(a,c,d,A,C,D);
   }
  }
  ctx.restore();
  ctx.restore();
  hint.textContent='Tek parça panel önizlemesi hazır. Başka bir panel denemek için pencereyi kapatıp farklı ürün kartını seçebilirsin.';
  previewBtn.disabled=true;
 });
 document.getElementById('tryon-reset').addEventListener('click',()=>{
  points=[];drawRoom();previewBtn.disabled=true;
  hint.textContent=roomImage?'Duvarın dört köşesini yeniden seç.':'Önce duvarının fotoğrafını çek veya galerinden seç.';
 });
})();
