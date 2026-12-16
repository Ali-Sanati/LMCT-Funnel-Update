const fs = require('node:fs'), path = require('node:path');
const read = f => fs.readFileSync(f,'utf8');
const dir = '../Source';
const imageDir = dir+'/assets';
fs.mkdirSync(imageDir,{recursive:true});
const offers=[
  {key:'entry',name:'Entry',price:20,days:3,entries:2,partners:40,discount:5,coffee:'10th',invite:'Standard',tokens:1},
  {key:'premium',name:'Premium',price:50,days:10,entries:10,partners:70,discount:7.5,coffee:'7th',invite:'VIP',tokens:5},
  {key:'elite',name:'Elite',price:100,days:21,entries:30,partners:100,discount:10,coffee:'5th',invite:'Priority VIP',tokens:15}
];
async function prep(){
 const sharp=require('C:/Users/AliR/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp'),pics=require('./paths.json');
 const images={hero:[2,2160,89],side:[3,1440],cockpit:[6,1440],seats:[15,1440],motor:[16,1440],wheels:[13,1440],rear:[12,1440],front:[17,1440],detail:[10,1440],carbon:[19,1580],portrait:[4,900]};
 for(let [slug,[idx,width,quality=81]] of Object.entries(images)){
  let img=sharp(pics[idx]).resize({width});
  await img.webp({quality,effort:5}).toFile(imageDir+'/'+slug+'.webp');
 }
 for(const [slug,n] of [['holly',33],['liam',32],['naomi',28]]){
  await sharp(pics[n]).extract({left:50,top:39,width:466,height:337}).webp({quality:89}).toFile(imageDir+'/'+slug+'.webp')
 }
 await sharp(pics[25]).resize(600).png({palette:true}).toFile(imageDir+'/lmct.png');
 const barlow=read('../../LMCT_Market_Sydney_Design_Preview.html').match(/data:font\/woff2;base64,([a-zA-Z0-9+/=]+)/)[1];
 fs.writeFileSync(imageDir+'/barlow.woff2',Buffer.from(barlow,'base64'));
 fs.copyFileSync('mont.woff2',imageDir+'/montserrat.woff2');
 fs.writeFileSync(dir+'/Font-Licences.txt',read('barlow-OFL.txt')+'\n'+read('mont-OFL.txt'));
 fs.writeFileSync(dir+'/offers.json',JSON.stringify(offers,null,2));
}
if(process.argv.includes('--prep')){prep().catch(e=>{console.error(e);process.exit(1)})}
else require('../Source/assemble.cjs')
