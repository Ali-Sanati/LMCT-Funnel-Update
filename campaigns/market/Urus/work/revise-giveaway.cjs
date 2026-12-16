const fs=require('node:fs');
const base='../Source/';
const read=name=>fs.readFileSync(base+name,'utf8');
const save=(name,content)=>fs.writeFileSync(base+name,content);
let page=read('campaign.html');
const start=page.indexOf('  <header'),end=page.indexOf('    <!-- OFFERS -->');
page=page.slice(0,start)+`  <header class="lu-head lu-wrap">
    <a class="lu-logo" href="#lu-top" aria-label="LMCT+ giveaway home"><img width="600" height="100" src="assets/lmct.png" alt="LMCT+"></a>
    <span class="giveaway-mast">Major giveaway</span>
    <nav aria-label="Giveaway"><a href="#lu-packages">Packages {icon:down}</a><a href="#lu-prize">Prizes</a><a href="#lu-faq">FAQs</a></nav>
  </header>
  <main>
    <section class="lu-hero" aria-labelledby="lu-title">
      <h1 id="lu-title" class="lu-sr">Win Adrian’s Lamborghini Urus Performante or $300,000 cash</h1>
      <div class="prize-duel">
        <div class="car-poster">
          <img class="poster-urus" data-photo="Exterior" src="assets/hero.webp" width="2160" height="1440" fetchpriority="high" alt="Adrian’s matte grey Lamborghini Urus Performante">
          <div class="car-title" aria-hidden="true"><span>Win Adrian’s Lamborghini</span><strong>Urus Performante</strong></div>
          <button class="lu-show" type="button" data-gallery="Exterior" aria-haspopup="dialog">{icon:photos}<span>View gallery</span></button>
        </div>
        <span class="poster-or" aria-hidden="true">or</span>
        <div class="cash-poster">
          <img class="poster-adrian" src="assets/adrian-cash.webp" alt="Adrian holding a fan of Australian banknotes" fetchpriority="high">
          <div class="cash-title" aria-hidden="true"><span>Take the cash</span><strong>$300,000</strong></div>
        </div>
      </div>
      <div class="draw-bar">
        <div class="lu-wrap">
          <div class="draw-date">{icon:calendar}<div><small>Draw night</small><b>17 December 2026</b></div></div>
          <div class="draw-times"><span>Entries close <b>8pm AEDT</b></span><span>Facebook Live <b>8:30pm AEDT</b></span></div>
          <a class="lu-btn lu-go" href="#lu-packages">Enter from A$@@price {icon:down}</a>
        </div>
      </div>
    </section>
`+page.slice(end);
page=page.replace('First prize gives you the choice of Adrian Portelli’s 2024 Lamborghini Urus Performante or $300,000 in cash.','<q>Whenever I’m back in Australia, this is my daily driver.</q><cite>Adrian Portelli on his 2024 Urus Performante</cite>'.replace('I’m',"I'm"));
page=page.replace('<div class="lu-places">',`<section class="cash-feature" aria-labelledby="cash-heading">
          <div class="cash-feature-copy">
            <span class="cash-kicker">First prize · Cash option</span>
            <h2 id="cash-heading">$300,000 cash</h2>
            <p>Win the draw and the choice is yours. Take the Urus, or choose $300,000 paid into your account.</p>
            <a class="cash-link" href="#lu-packages">Choose your package {icon:right}</a>
          </div>
          <img src="assets/cash-stacks.webp" loading="lazy" alt="Stacks of Australian banknotes">
        </section>
        <div class="lu-places">`);
save('campaign.html',page);
let builder=read('assemble.cjs');save('assemble.cjs',builder.replace("read('details.css'),js","read('details.css')+'\\n'+read('giveaway.css'),js"));

