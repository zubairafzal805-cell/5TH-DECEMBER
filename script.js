const screens=[...document.querySelectorAll('.screen')];
const fill=document.querySelector('.fill');
let current=0;
function showScreen(n){current=(n+screens.length)%screens.length;screens.forEach((s,i)=>s.classList.toggle('active',i===current));if(fill)fill.style.width=((current+1)/screens.length*100)+'%';window.scrollTo({top:0,behavior:'smooth'});}
document.querySelectorAll('.next').forEach(b=>b.addEventListener('click',()=>showScreen(current+1)));
document.querySelectorAll('.back').forEach(b=>b.addEventListener('click',()=>showScreen(current-1)));
const restart=document.querySelector('.restart');if(restart)restart.addEventListener('click',()=>showScreen(0));

// Use the portrait images already embedded in index.html. No external images folder is needed.
const captions=['Soft & graceful','Quiet elegance','A little sunshine','Playful mood','Classic charm','Calm & lovely','One more for the collection'];
const cards=[...document.querySelectorAll('.gallery-card')];
const portraitSources=cards.map(card=>card.querySelector('img')?.getAttribute('src')||'');
let photo=0;
const featured=document.getElementById('featured');
const photoNumber=document.getElementById('photo-number');
const caption=document.getElementById('photo-caption');
const dots=document.getElementById('photo-dots');
for(let i=0;i<portraitSources.length;i++){const d=document.createElement('button');d.setAttribute('aria-label','Show portrait '+(i+1));d.addEventListener('click',()=>setPhoto(i));dots.appendChild(d);}
function setPhoto(n){if(!portraitSources.length)return;photo=(n+portraitSources.length)%portraitSources.length;featured.src=portraitSources[photo];if(photoNumber)photoNumber.textContent='PORTRAIT '+String(photo+1).padStart(2,'0');if(caption)caption.textContent=(captions[photo]||'A little portrait')+' — a little frame, kept with appreciation.';[...dots.children].forEach((d,i)=>d.classList.toggle('active',i===photo));}
document.querySelector('.prev-photo')?.addEventListener('click',()=>setPhoto(photo-1));
document.querySelector('.next-photo')?.addEventListener('click',()=>setPhoto(photo+1));
setPhoto(0);
const lightbox=document.getElementById('lightbox');
cards.forEach((card,index)=>card.addEventListener('click',()=>{const n=Number(card.dataset.photo)-1;const img=document.getElementById('lightbox-img');img.src=portraitSources[n]||portraitSources[index];document.getElementById('lightbox-caption').textContent=captions[n]||'A little portrait';lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');}));
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');}
document.querySelector('.close-lightbox')?.addEventListener('click',closeLightbox);
lightbox?.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});
