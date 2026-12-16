const sharp=require('C:/Users/AliR/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp'),fs=require('fs');
const p='../../../../Projects/';
const dir=p+'Lamborghini Urus or $300K/';
const images=[dir+fs.readdirSync(dir).find(x=>x.includes('confident cash')),p+'Adrian Holding cash.png',p+'lmct_cash_band_2.png',dir+'Kiosk/Lamborghini Urus Giveaway With Cash Fan.png',p+'$1M Entry to Premiume to Elite/single cash.png',p+'RED HOLDEN EVOKE/car images photoshoped/same angle/cash3.png',p+'Lamborghini Urus Cash Prize Badge.png'];
(async()=>{let out=[];for(let i=0;i<images.length;i++){let im=sharp(images[i]);console.log(i,images[i],(await im.metadata()).hasAlpha);out.push({input:await im.resize(280,220,{fit:'contain',background:'#22334a'}).flatten({background:'#22334a'}).png().toBuffer(),left:i%4*280,top:Math.floor(i/4)*220});}
await sharp({create:{width:1120,height:440,channels:3,background:'#22334a'}}).composite(out).png().toFile('cash-options.png');
})();
