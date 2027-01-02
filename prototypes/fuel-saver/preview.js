const $=s=>document.querySelector('.fs '+s), all=s=>[...document.querySelectorAll('.fs '+s)]
const paths={arrow:'M4 12h16m-7-7 7 7-7 7',check:'M4 12l5 5L20 6',menu:'M3 5h18M3 12h18M3 19h18',pump:'M3 21V4a1 1 0 0 1 1-1h9v18M2 21h13M3 10h10m0 3h2a2 2 0 0 1 2 2v3a2 2 0 0 0 4 0V8l-4-4m2 3v3h2',pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 0-6 0 3 3 0 1 0 6 0',trophy:'M6 3h12v5a6 6 0 0 1-12 0zM6 5H2q0 6 5 6m11-6h4q0 6-5 6m-5 3v6m-4 1h8'}
all('[data-icon]').forEach(i=>i.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3"><path d="'+paths[i.dataset.icon]+'"/></svg>')
const plans=[{name:'Everyday Saver',fee:100,copy:'Wholesale fuel, member grocery prices and Gym access when available.'},{name:'Save & Win',fee:200,copy:'Everyday Saver benefits plus partner discounts and Tokens to allocate to eligible giveaways.'}]
const ranges=all('input'),money=n=>n.toLocaleString('en-AU',{style:'currency',currency:'AUD',maximumFractionDigits:2,minimumFractionDigits:0})
let current=plans[0],frame,last=0
function estimate(){
 const [litres,cents,groceries]=ranges.map(x=>+x.value)
 const weekly=Math.round(litres*cents+100*groceries)/100
 const annual=weekly*52
 all('output').forEach((el,i)=>el.textContent=[litres+' L',cents+'¢/L',money(groceries)][i])
 $('#gross').textContent=money(annual)
 const weeks=Math.ceil(current.fee/weekly)
 $('#weeks').textContent=annual<current.fee?'Not in year one':weeks+(weeks===1?' week':' weeks')
 if(!weekly)$('#weeks').textContent='No savings'
 const goal=annual-current.fee,from=last,start=performance.now()
 cancelAnimationFrame(frame)
 function draw(now){
 const t=matchMedia('(prefers-reduced-motion: reduce)').matches?1:Math.max(0,Math.min(1,(now-start)/240))
 last=from+(goal-from)*(1-(1-t)**3)
 $('#amount').textContent=money(t===1?goal:Math.round(last))
 if(t<1)frame=requestAnimationFrame(draw)
 }
 frame=requestAnimationFrame(draw)
}
function choose(index){
 current=plans[index]
 $('.hero p').textContent=index==1?'Fuel, groceries and Gym access when it opens. Plus partner discounts and giveaway Tokens.':'Wholesale fuel. Member grocery prices. Gym access when it opens.'
 $('.tag').textContent='LMCT+ '+current.name
 $('.result select').value=index
 all('[data-plan]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.plan===String(index)))
 all('[data-name]').forEach(el=>el.textContent=current.name)
 all('[data-price]').forEach(el=>el.textContent=money(current.fee))
 all('[data-action]').forEach(el=>el.textContent='Join '+current.name)
 $('[data-week]').textContent='$'+(current.fee/52).toFixed(2)
 $('#inclusions').textContent=current.copy
 estimate()
}
ranges.forEach(x=>x.oninput=estimate)
all('[data-plan]').forEach(el=>el.onclick=()=>choose(el.dataset.plan))
$('.result select').onchange=e=>choose(e.target.value)
choose(0)
$('#announce').onclick=$('#upcoming').onclick=()=>$('#places').showModal()
$('#demo').onclick=()=>$('#confirmation').showModal()
all('dialog .close,dialog a').forEach(el=>el.onclick=()=>el.closest('dialog').close())
all('[data-video]').forEach(b=>b.onclick=()=>{
 $('iframe').src='https://player.vimeo.com/video/'+b.dataset.video+'?dnt=1&autoplay=1&playsinline=1'
 $('#movie').showModal()
})
$('#movie').onclose=()=>$('iframe').removeAttribute('src')
$('.menu').onclick=()=>$('.menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{if($('nav').classList.contains('open'))$('.menu').click()}
function sticky(){
 const checkout=$('#checkout').getBoundingClientRect()
 $('.sticky').classList.toggle('show',$('.hero .cta').getBoundingClientRect().bottom<0&&(checkout.top>innerHeight||checkout.bottom<0))
}
addEventListener('scroll',sticky,{passive:true})
addEventListener('resize',sticky)
sticky()


const station = $('#station')
const statusText = $('#price-status')
const retry = $('#retry')
let activeRequest

async function loadPrices() {
  activeRequest?.abort()
  const request = new AbortController()
  activeRequest = request
  const timer = setTimeout(() => request.abort(), 10000)
  const preston = station.value === 'PRE'
  $('#station-name').textContent = 'LMCT+ Petrol · ' + (preston ? 'Preston' : 'Edwardstown')
  const cells = all('[data-fuel]')
  cells.forEach(cell => cell.textContent = '—')
  statusText.textContent = 'Loading member prices…'
  retry.hidden = true

  try {
    const url = 'https://api.lmctplus.com/api/v1/gas-stations/prices?station=' + station.value
    const response = await fetch(url, { signal: request.signal, cache: 'no-store' })
    if (!response.ok) throw new Error('Price feed unavailable')
    const { data } = await response.json()
    if (activeRequest !== request) return

    let count = 0
    for (const cell of cells) {
      const fuel = data.find(item => item.short === cell.dataset.fuel)
      const price = Number(fuel?.price)
      if (Number.isFinite(price) && price > 0) {
        cell.textContent = price.toFixed(1)
        count++
      }
    }
    if (!count) throw new Error('Missing prices')
    const time = new Date().toLocaleString('en-AU', {
      timeZone: preston ? 'Australia/Melbourne' : 'Australia/Adelaide',
      timeZoneName: 'short'
    })
    statusText.textContent = 'Prices checked · ' + time + (count < cells.length ? ' · Some grades unavailable' : '')
  } catch {
    if (activeRequest !== request) return
    statusText.textContent = 'Live member prices are temporarily unavailable.'
    retry.hidden = false
  } finally {
    clearTimeout(timer)
  }
}
station.onchange = loadPrices
retry.onclick = loadPrices
loadPrices()

const portraits = $('.portraits')
function rotateInterviews(forward) {
  if (forward) portraits.append(portraits.firstElementChild)
  else portraits.prepend(portraits.lastElementChild)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    portraits.animate([{transform: 'translateX(' + (forward ? 24 : -24) + 'px)',opacity:.72},
      {transform:'translateX(0)',opacity:1}], {duration:240,easing:'ease-out'})
  }
}
const [previousInterview, nextInterview] = all('.reels .step')
previousInterview.onclick = () => rotateInterviews(false)
nextInterview.onclick = () => rotateInterviews(true)
let touchStart
portraits.addEventListener('touchstart', event => {
  touchStart = event.touches[0].clientX
}, {passive:true})
portraits.addEventListener('touchend', event => {
  const distance = touchStart - event.changedTouches[0].clientX
  if (Math.abs(distance) > 50) rotateInterviews(distance > 0)
})
