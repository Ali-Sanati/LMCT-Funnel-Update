'use strict';
const $ = (query, parent = document) => parent.querySelector(query);
const $$ = (query, parent = document) => [...parent.querySelectorAll(query)];
const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const modal = $('#popup');
const content = $('.content',modal);
const closing = Date.parse('2026-12-17T09:00:00Z');
const closed = () => Date.now() >= closing;
function show(mode, html){
  modal.className=mode;
  content.innerHTML=html;
  if(!modal.open) modal.showModal();
  modal.scrollTop=0;
  if(mode!=='viewer') $('.dismiss').focus({preventScroll:true});
}
$('.dismiss').onclick=()=>modal.close();
modal.addEventListener('click',e=>{
  const r=modal.getBoundingClientRect();
  if(e.target===modal && (e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))modal.close();
});
function tick(){
  let seconds=Math.max(0,Math.ceil((closing-Date.now())/1000));
  const times=[Math.floor(seconds/86400),Math.floor(seconds/3600)%24,Math.floor(seconds/60)%60,seconds%60];
  $$('.digits b').forEach((el,i)=>{
    const value=String(times[i]).padStart(2,'0');
    if(el.textContent!==value){
      el.textContent=value;
      if(!reduced.matches)el.animate([{opacity:.65,translate:'0 -3px'},{opacity:1,translate:'0 0'}],{duration:210});
    }
  });
  if(seconds===0){
    clearInterval(timer);
    $('.live span').textContent='Giveaway closed';
    $('.live i')?.remove();
    $('#ends').textContent='Entries closed';
    $$('.enter span').forEach(el=>el.textContent='View packages');
    document.dispatchEvent(new Event('giveaway:closed'));
  }
}
const timer=setInterval(tick,1000);tick();
const nav=$('nav'),toggle=$('.toggle');
function setNav(open){
  nav.classList.toggle('open',open);
  toggle.setAttribute('aria-expanded',String(open));
  toggle.innerHTML=icon(open?'close':'menu');
}
toggle.onclick=()=>setNav(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.composedPath().includes(toggle)&&nav.classList.contains('open'))setNav(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){setNav(false);toggle.focus()}
  if(modal.open && modal.classList.contains('viewer')){
    if(e.key==='ArrowRight')slide(1);
    if(e.key==='ArrowLeft')slide(-1);
  }
});
$$('.switch button').forEach(btn=>btn.onclick=()=>{
  $('.visual').classList.toggle('show-cash',btn.dataset.prize==='cash');
  $$('.switch button').forEach(b=>b.setAttribute('aria-pressed',b===btn));
});
const photos=[
  ['https://images.clickfunnels.com/b0/45c4cb94e845fdba1cae474e758fd3/Urus-14-1-.jpg', 'Lamborghini Urus Performante'],
  ['https://images.clickfunnels.com/f6/42d0f4a82b4960b6a844c59bd75cde/Adrian-s-Personal-Lambo-PERSONALLY-OWNED-BY-ADRIAN-.jpg', 'Front view of Adrian’s Lamborghini'],
  ['https://images.clickfunnels.com/6f/a47cd9e400411897d01061ce865e4a/23-Inch-Pelope-Wheels-DIAMOND-FINISHED-BLACK-WHEELS-.jpg', '23-inch Pelope wheels and yellow calipers'],
  ['https://images.clickfunnels.com/db/2b3d57081a425bbcfbf7382d60f40b/4-Seats-EXCLUSIVE-LUXURY-INTERIOR-Alcantara-massage-seats-and-B-O-audio-.jpg', 'Four-seat Alcantara interior'],
  ['https://images.clickfunnels.com/ae/6e3e7d0c1842a8a42255a902ffcac5/Full-Matt-CARBON-FIBRE-PACKAGE-Carbon-bonnet-roof-and-exterior-.jpg', 'Matte carbon fibre bonnet'],
  ['https://images.clickfunnels.com/c4/42d745e13e403b84549682843e1d4e/490kW-4.0L-TWIN-TURBO-V8-666-PS-850Nm-torque-.jpg', '4.0L twin-turbo V8 engine bay'],
  ['https://images.clickfunnels.com/03/851884f39240c1a3a81f6215e056b4/Urus-34-1-.jpg', 'Rear three-quarter view with titanium Akrapovič exhaust']
];
let current=0;
const thumbs=()=>photos.map(([src,label],i)=>`<button data-src="${i}" aria-label="View ${label}" aria-pressed="${current===i}"><img src="${src}" alt="" loading="lazy"></button>`).join('');
function selectPhoto(i){
  current=i;
  const [src,label]=photos[current];
  const image=$('.viewer .big');
  image.src=src;
  image.alt=label;
  if(!reduced.matches)image.animate([{opacity:.35},{opacity:1}],{duration:320});
  $$('.thumbs button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.src===current));
  $('.viewer #modal-title').textContent=label;
}
const slide=step=>selectPhoto((current+step+photos.length)%photos.length);
document.addEventListener('click',e=>{
  const thumb=e.target.closest('[data-src]');
  if(thumb)selectPhoto(+thumb.dataset.src);
});
$$('[data-gallery]').forEach(trigger=>trigger.onclick=event=>{
  const photo=photos.findIndex(([src])=>src===trigger.getAttribute('href'));
  if(photo!==-1){
    if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    current=photo;
  }
  show('viewer',`<img class="big" src="${photos[current][0]}" alt="${photos[current][1]}">
    <div class="row"><div><h2 id="modal-title" aria-live="polite">${photos[current][1]}</h2></div><div class="arrows">
      <button class="prev" aria-label="Previous photo">${icon('next')}</button><button class="next" aria-label="Next photo">${icon('next')}</button>
    </div></div><div class="thumbs">${thumbs()}</div>`);
  $('.viewer .prev').onclick=()=>slide(-1);
  $('.viewer .next').onclick=()=>slide(1);
  let start;
  $('.big').onpointerdown=e=>{start=e.clientX};
  $('.big').onpointerup=e=>{if(Math.abs(e.clientX-start)>42)slide(e.clientX<start?1:-1)};
  $('.big').ondragstart=e=>e.preventDefault();
});
