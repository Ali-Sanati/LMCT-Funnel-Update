(function () {
  'use strict';
  var root = document.getElementById('lu-top');
  if (!root || root.hasAttribute('data-lu-ready')) return;
  root.setAttribute('data-lu-ready','');
  function one(selector){ return root.querySelector(selector); }
  function many(selector){ return Array.prototype.slice.call(root.querySelectorAll(selector)); }
  function reduce(){return window.matchMedia('(prefers-reduced-motion: reduce)').matches;}
  var chooser = one('[data-offer]');
  var review = one('.lu-checkout');
  var gallery = one('.lu-gallery');
  var back = one('.lu-return');
  var photos = many('[data-photo]');
  var index = 0;
  one('[data-logo]').src = one('.lu-head img').src;
  function sync() {
    var picked = chooser.querySelector('input[type="radio"]:checked');
    if (!picked) return;
    many('[data-out]').forEach(function (el) {
      el.textContent = picked.getAttribute('data-' + el.getAttribute('data-out'));
    });
  }
  chooser.addEventListener('change',sync);
  window.addEventListener('pageshow',sync);
  sync();
  var trigger, oldOverflow;
  function openPanel(panel,source){
    trigger = source;
    oldOverflow = document.documentElement.style.overflow;
    panel.showModal();
    panel.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
  }
  [review,gallery].forEach(function(panel){
    panel.addEventListener('close',function(){
      document.documentElement.style.overflow=oldOverflow;
      if(trigger) trigger.focus({preventScroll:true});
    });
    panel.addEventListener('click',function(event){
      if(event.target===panel || event.target.closest('[data-close]'))panel.close();
    });
  });
  // Intentionally no CF product selection, funnel popup, payment or analytics in preview.
  one('[data-review]').addEventListener('click',function(){
    sync();
    one('[data-summary-photo]').src=photos[0].src;
    openPanel(review,this);
  });
  function showPhoto(n){
    index=(n+photos.length)%photos.length;
    var img=photos[index],current=one('[data-current]');
    current.src=img.src;
    current.alt=img.alt;
    one('#lu-caption').textContent=img.getAttribute('data-photo');
    one('[data-count]').textContent=(index+1)+' / '+photos.length;
    if (!reduce() && current.animate)current.animate([{opacity:.55},{opacity:1}],{duration:230});
  }
  many('[data-gallery]').forEach(function(btn){
    btn.addEventListener('click',function(){
      showPhoto(photos.findIndex(function(img){return img.getAttribute('data-photo')===btn.getAttribute('data-gallery');}));
      openPanel(gallery,btn);
    });
  });
  many('[data-step]').forEach(function(btn){
    btn.addEventListener('click',function(){showPhoto(index+Number(btn.getAttribute('data-step')));});
  });
  gallery.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault(); showPhoto(index+(e.key==='ArrowRight'?1:-1));}
  });
  var start;
  gallery.addEventListener('touchstart',function(e){start=e.touches.length===1?e.touches[0]:null;},{passive:true});
  gallery.addEventListener('touchend',function(e){
    if (!start) return;
    var dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.3)showPhoto(index+(dx>0?-1:1));
    start=null;
  },{passive:true});
  // Navigation is confined to this block. It never rewrites query strings or CF anchors.
  many('a[href^="#lu-"]').forEach(function(link){
    link.addEventListener('click',function(e){
      if (e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      var target=one(link.getAttribute('href')) || root;
      e.preventDefault();
      if(target.tagName==='DETAILS')target.open=true;
      var focus=target.tagName==='DETAILS'?target.querySelector('summary'):target.querySelector('h1,h2')||target;
      if(focus.tagName!=='SUMMARY') focus.setAttribute('tabindex','-1');
      focus.focus({preventScroll:true});
      target.scrollIntoView({behavior:reduce()?'instant':'smooth',block:'start'});
    });
  });
  var order=one('.lu-order');
  function updateReturn(){
    var passed=order.getBoundingClientRect().bottom<0;
    if(back.hidden===passed) back.hidden=!passed;
  }
  if ('IntersectionObserver' in window){
    var observer=new IntersectionObserver(updateReturn);
    observer.observe(order);
    if(!reduce()){
      var reveals=new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(!entry.isIntersecting)return;
          entry.target.classList.add('lu-arrive');
          reveals.unobserve(entry.target);
        });
      });
      many('.lu-intro,.lu-grid button,.lu-spec,.lu-places,.lu-results,.lu-portraits figure,.lu-faq-photo,.lu-answers h2').forEach(function(node){reveals.observe(node);});
    }
  }
  // Also handle jumps that bypass the entire selector between observer frames.
  var queued=false;
  window.addEventListener('scroll',function(){
    if(!queued){queued=true;window.requestAnimationFrame(function(){queued=false;updateReturn();});}
  },{passive:true});
  window.addEventListener('resize',updateReturn);
  updateReturn();
}());
