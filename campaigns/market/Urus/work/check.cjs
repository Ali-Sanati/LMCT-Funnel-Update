const {chromium}=require('C:/Users/AliR/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const {pathToFileURL}=require('node:url'), path=require('node:path'),assert=require('node:assert/strict');
const url=pathToFileURL(path.resolve('../LMCT-Urus-300K-Preview.html')).href;
const errors=[];
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Users/AliR/AppData/Local/ms-playwright/chromium_headless_shell-1228/chrome-headless-shell-win64/chrome-headless-shell.exe',headless:true});
try{
const ctx=await browser.newContext({offline:true,reducedMotion:'reduce',hasTouch:true});
ctx.setDefaultTimeout(3200);
ctx.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
const pg=await ctx.newPage();pg.on('pageerror',e=>errors.push(e.message));
await pg.goto(url);await pg.evaluate(()=>document.fonts.ready);
async function snap(name){await pg.screenshot({path:name+'.png',animations:'disabled'});}
for(const [width,height] of [[390,844],[768,1024],[1440,900],[320,640],[360,780],[375,812],[430,932],[460,820],[560,900],[700,960],[760,860],[820,1180],[980,800],[1024,768],[1280,800],[1536,864],[1920,1080],[2560,1440]]){
 await pg.setViewportSize({width,height});
 await pg.evaluate(()=>scrollTo(0,0));
 const r=await pg.evaluate(()=>{let $=s=>document.querySelector(s),h=$('h1');return {overflow:document.body.scrollWidth-innerWidth,wrap:Math.round(h.offsetHeight/parseFloat(getComputedStyle(h).lineHeight)),hero:$('.lu-hero').offsetHeight,choices:Math.round($('fieldset').getBoundingClientRect().bottom),clipped:[...document.querySelectorAll('.lu-pass,.lu-includes,.lu-wrap,.lu-choice,.lu-head,.lu-time')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.className)}});
 console.log(width,r.overflow,r.wrap,r.hero,r.choices,r.clipped.join(','));
 if(r.overflow||r.wrap>2||r.clipped.length)errors.push([width,r]);
 if([320,390,430,700,768,1440,1024,1920].includes(width))await snap('test'+width);
}
for(const [width,height] of [[390,844],[1440,900],[320,640],[768,1024],[430,932]]){
 await pg.setViewportSize({width,height});
 const $=s=>pg.locator(s);
 await pg.evaluate(()=>scrollTo(0,0));
 await $(width<760?'nav a[href="#lu-packages"]':'.lu-go').click();
 assert.ok(Math.abs((await $('.lu-offer').boundingBox()).y)<2);
 for(const [key,price,days,entries] of [['Entry',20,3,2],['Premium',50,10,10],['Elite',100,21,30]]){
   await $('.lu-choice').filter({hasText:key}).locator('.lu-pass').tap();
   assert.equal(await $('input:checked').getAttribute('value'),key.toLowerCase());
   await $('[data-review]').click();
   await $('.lu-checkout').waitFor({state:'visible'});
   for(const [k,v] of Object.entries({price,days,entries,name:key})){
     for(const val of await $('[data-out="'+k+'"]').allTextContents())assert.equal(val,String(v));
   }
   if(key==='Elite'&&[390,1440,320].includes(width))await snap('review'+width);
   if(key==='Entry')await pg.keyboard.press('Escape');else await $('.lu-sheet .lu-btn').click();
   await $('.lu-checkout').waitFor({state:'hidden'});
   assert.ok(await $('[data-review]').evaluate(el=>el===document.activeElement));
 }
 await $('.lu-compare summary').click();
 await $('.lu-compare summary').evaluate(el=>el.scrollIntoView());
 if([390,320,1440].includes(width))await snap('compare'+width);
 if(await pg.evaluate(()=>document.body.scrollWidth>innerWidth||[...document.querySelectorAll('th,td')].some(el=>el.scrollWidth>el.clientWidth+1)))errors.push([width,'table overflow']);
 await $('.lu-compare summary').click();
 await $('.lu-eligibility a').click();
 assert.equal(await $('#lu-eligibility').getAttribute('open'),'');
 await $('#lu-eligibility summary').click();
 await $('.lu-return a').click();
 assert.ok(Math.abs((await $('.lu-offer').boundingBox()).y)<2);
 assert.equal(await $('input:checked').getAttribute('value'),'elite');
 await pg.evaluate(()=>scrollTo(0,0));
 await $('.lu-show').click();
 for(let i=0;i<10;i++){
   await $('[data-current]').evaluate(el=>el.decode());assert.equal(await $('[data-count]').textContent(),(i+1)+' / 10');
   if(i===1 && width===390)await snap('gallery');
   await pg.keyboard.press('ArrowRight');
 }
 await pg.keyboard.press('ArrowLeft');assert.equal(await $('[data-count]').textContent(),'10 / 10');
 await $('.lu-gallery [data-close]').click();
 for(const trigger of await $('.lu-grid button').all()){
   await trigger.click();assert.equal(await $('#lu-caption').textContent(),await trigger.getAttribute('data-gallery'));
   await pg.keyboard.press('Escape');
 }
 for(const toggle of await $('.lu-answers summary,.lu-more summary').all()){
   await toggle.evaluate(el=>el.scrollIntoView({block:'center'}));
   await toggle.click();assert.ok(await toggle.evaluate(e=>e.parentElement.open));await toggle.click();
 }
 console.log('Flows OK',width);
}
const page=await browser.newPage({javaScriptEnabled:false,offline:true,viewport:{width:390,height:844}});
await page.goto(url);assert.equal(await page.locator('.lu-choice:visible').count(),3);
await page.locator('.lu-compare summary').click();assert.equal(await page.locator('table:visible').count(),2);
console.log('No-JS comparison OK');
const cf=await browser.newPage({offline:true,viewport:{width:390,height:844}});
cf.setDefaultTimeout(4500);
cf.on('pageerror',e=>errors.push(e.message));
const src=require('fs').readFileSync('../Source/ClickFunnels-1-fragment.html','utf8');
const base=pathToFileURL(path.resolve('../Source')+path.sep).href;
require('fs').writeFileSync('frame.html','<!doctype html><html lang="en"><head><base href="'+base+'"><meta name="viewport" content="width=device-width"><style>body{margin:0}h1{font-size:12px}button{font-family:Arial} .row{max-width:none}</style></head><body><form id="cfAR"><input type="radio" checked hidden name="purchase[product_id]" value="dummy"><div class="row">'+src+'</div></form></body></html>');
await cf.goto(pathToFileURL(path.resolve('frame.html')).href+'?utm_source=test&ref=sample');
await cf.evaluate(()=>document.fonts.ready);
await cf.locator('input[value="entry"]').focus();await cf.keyboard.press('ArrowRight');
assert.equal(await cf.locator('.lu-recap [data-out="name"]').textContent(),'Premium');
await cf.locator('[data-review]').click();await cf.locator('.lu-checkout[open]').waitFor();await cf.keyboard.press('Escape');
assert.ok(await cf.locator('input[value="dummy"]').isChecked());
assert.ok(cf.url().endsWith('?utm_source=test&ref=sample'));
await cf.locator('.lu-head a[href="#lu-faq"]').click();
await cf.waitForFunction(()=>Math.abs(document.querySelector('.lu-faq').getBoundingClientRect().top)<2);
await cf.locator('.lu-return a').click();
await cf.waitForFunction(()=>Math.abs(document.querySelector('.lu-offer').getBoundingClientRect().top)<2);
assert.equal(await cf.locator('.lu-recap [data-out=price]').textContent(),'50');
assert.equal(await cf.locator('img[data-photo="Exterior"]').evaluate(el=>el.naturalWidth),2160);
assert.ok(cf.url().endsWith('?utm_source=test&ref=sample'));
console.log('Scoped fragment, radio keyboard input, navigation with motion, query string and mock host form isolation OK');
console.log('Errors',JSON.stringify(errors));assert.equal(errors.length,0);
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
