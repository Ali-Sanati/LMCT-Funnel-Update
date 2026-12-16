(() => {
  'use strict';

  const section = $('#packages');
  const packages = [
    {name:'Entry',price:20,days:3,entries:2,offers:40,discount:5,coffee:'10th',invite:'Standard',tokens:1},
    {name:'Premium',price:50,days:10,entries:10,offers:70,discount:7.5,coffee:'7th',invite:'VIP',tokens:5},
    {name:'Elite',price:100,days:21,entries:30,offers:100,discount:10,coffee:'5th',invite:'Priority VIP',tokens:15}
  ];

  const tokenLabel = p => p.tokens === 1 ? '1 token' : p.tokens + ' tokens';
  const benefits = p => [
    `<b>${p.days} days</b> of wholesale petrol and market access`,
    `Access to <b>${p.offers}%</b> of partner offers`,
    `<b>${p.discount}% off</b> at the petrol station shop`,
    `Every <b>${p.coffee} coffee</b> free`,
    `<b>${p.invite}</b> event and game invitations`,
    `<b>${tokenLabel(p)}</b> per 50 L of fuel or A$20 spent at the petrol shop or market`
  ];
  const list = rows => '<ul>'+rows.map(row=>`<li>${icon('check')}<span>${row}</span></li>`).join('')+'</ul>';
  $('#cards', section).innerHTML = packages.map((p,i)=>`
    <article class="package">
      <div class="ticket-head">
        <h3>${p.name}</h3>${i===2?'<span class="tag">Best value</span>':''}
        <div class="count"><b>${p.entries}</b> Featured draw<br>entries</div>
        <svg class="art" aria-hidden="true"><use href="#ticket"/></svg>
      </div>
      <div class="pricing">
        <div class="price"><strong>A$${p.price}</strong> one-off</div>
        ${list(benefits(p).slice(0,3))}
        <details><summary>More inclusions</summary>${list(benefits(p).slice(3))}</details>
        <button class="btn choose" data-id="${i}">Select ${p.name}</button>
      </div>
    </article>`).join('');
  // Expand all three on wide screens to keep comparison rows and buttons aligned.
  $$('.package details', section).forEach(el => el.addEventListener('toggle',()=>{
    $('summary',el).textContent=el.open?'Fewer inclusions':'More inclusions';
    if(matchMedia('(min-width:761px)').matches) $$('.package details', section).forEach(other=>{other.open=el.open});
  }));

  $('.compare', section).onclick=()=>{
    const rows = [
      ['One-off price',p=>'A$'+p.price],
      ['Featured draw entries',p=>p.entries],
      ['Wholesale petrol and market access',p=>p.days+' days'],
      ['Partner offers available',p=>p.offers+'%'],
      ['Petrol station shop discount',p=>p.discount+'%'],
      ['Free coffee',p=>'Every '+p.coffee],
      ['Event and game invitations',p=>p.invite],
      ['Tokens per qualifying purchase',p=>p.tokens]
    ];
    show('table',`<h2 id="modal-title">Compare packages</h2><table><thead><tr><th scope="col">Inclusion</th>${packages.map(p=>'<th scope="col">'+p.name+'</th>').join('')}</tr></thead>
      <tbody>${rows.map(([label,value])=>'<tr><th scope="row">'+label+'</th>'+packages.map(p=>'<td>'+value(p)+'</td>').join('')+'</tr>').join('')}</tbody></table>
      <p class="fine">Earn tokens separately for every 50 L of fuel or A$20 spent at the petrol shop or market. Your entries go straight into the featured draw.</p>
      <button class="btn lime" id="back">Back to packages</button>`);
    $('#back').onclick=()=>{modal.close();section.scrollIntoView()};
  };
  function review(i){
    if(closed())return;
    show('order',`<h2 id="modal-title">Review your package</h2>
      <p>LMCT+ Lamborghini Urus or A$300,000</p>
      <div class="options" role="group" aria-label="Change package">${packages.map(p=>`<button>${p.name}</button>`).join('')}</div>
      <div class="summary" aria-live="polite"></div>
      <p class="fine">Preview only. No payment will be taken and no entries will be issued.</p>
      <button class="btn lime" id="confirm">Simulate checkout</button>`);
    function update(index){
      i=index;
      const p=packages[i];
      $$('.options button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
      $('.summary').innerHTML=`<h3>${p.entries} featured draw entries</h3>${list(benefits(p))}
        <p class="fine">Access expires after ${p.days} days. No renewal. Tokens are earned separately.</p>
        <div class="total"><span>One-off total</span><b>A$${p.price}</b></div>`;
    }
    $$('.options button').forEach((b,j)=>b.onclick=()=>update(j));
    update(i);
    $('#confirm').onclick=()=>{
      if(closed()){tick();return}
      const p=packages[i];
      show('success',`${icon('check')}<h2 id="modal-title">Checkout preview</h2><p><strong>${p.name} · A$${p.price} one-off</strong></p><div class="receipt">${p.entries} featured draw entries<br>${p.days} days of access</div>
      <p>Simulation complete. No payment was taken and no entries were issued.</p><button class="btn lime">Return to giveaway</button>`);
      $('.success .btn').onclick=()=>modal.close();
      if(!reduced.matches) for(let j=0;j<28;j++){
        const piece=document.createElement('i');
        piece.style.cssText='pointer-events:none;position:absolute;top:20%;left:50%;width:7px;height:12px;background:'+['#0b93ff','#a3e52a','#743af7'][j%3];
        content.append(piece);
        const x=Math.random()*380-190;
        piece.animate([{transform:'translate(0,0)'},{transform:`translate(${x*.7}px,-${Math.random()*65+5}px) rotate(180deg)`,offset:.32},{transform:`translate(${x}px,190px) rotate(510deg)`,opacity:0}],{duration:850+Math.random()*400,easing:'ease-out'}).onfinish=()=>piece.remove();
      }
    };
  }
  $$('.choose', section).forEach(btn=>btn.onclick=()=>review(+btn.dataset.id));

  function closePackages(){
    $$('.choose', section).forEach(button=>{
      button.textContent='Draw closed';
      button.disabled=true;
    });
    if(modal.classList.contains('order'))modal.close();
  }
  document.addEventListener('giveaway:closed',closePackages);
  if(closed())closePackages();
})();
