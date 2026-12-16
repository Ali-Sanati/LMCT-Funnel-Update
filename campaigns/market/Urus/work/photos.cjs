const fs=require("fs"),sharp=require('C:/Users/AliR/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp'),root='../../../../Projects/Lamborghini Urus or $300K/',art='C:/Users/AliR/AppData/Local/Packages/openai.codex_2p2nqsd0c76g0/AC/#!sandbox.{dfdab23a-2acc-4022-8e62-ef2fbaa7b835}/Temp/browser-use/assets/59eb638a-58a4-446c-9901-5a454faf541e/';
(async()=>{
let pics=fs.readdirSync(root).filter(f=>/^Urus-\d+.jpg|^Matte Gray/.test(f)).map(f=>root+f).concat(fs.readdirSync(root+'Bento Grid').filter(x=>x.endsWith('.jpg')).map(x=>root+'Bento Grid/'+x),['../../../../Projects/lmct-white-logo.png']);
if(fs.existsSync(art))pics.push(...fs.readdirSync(art).filter(x=>!x.endsWith('json')).map(f=>art+f))
const items=[];
for(const [i,path] of pics.entries()){
let img=sharp(path),m=await img.metadata().catch(()=>null);if(!m)continue;console.log(i,path.split('/').pop(),m.width,m.height,m.hasAlpha);
items.push({input:await img.resize(345,192,{fit:"contain",background:'#223344'}).png().toBuffer(),left:i%4*350,top:Math.floor(i/4)*198});}
await sharp({create:{width:1400,height:Math.ceil(pics.length/4)*198,channels:3,background:'#fff'}}).composite(items).jpeg({quality:88}).toFile('contact.jpg')
fs.writeFileSync('paths.json',JSON.stringify(pics))
})();
