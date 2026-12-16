// Run with Node from any working directory. No third-party build dependencies.
const fs=require('node:fs'), path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const write=(f,x)=>fs.writeFileSync(path.join(__dirname,f),x);
const plans=JSON.parse(read('offers.json'));
const icons={
 down:'<path d="M12 4v16m-7-7 7 7 7-7"/>',
 right:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 left:'<path d="M20 12H4m7-7-7 7 7 7"/>',
 arrow:'<path d="M6 18 18 6M6 6h12v12"/>',
 chevron:'<path d="m6 9 6 6 6-6"/>',
 tick:'<path d="m5 12 4 4L19 6" stroke-width="3"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M7 3v4m10-4v4M7 14h2m3 0h1m3 0h1M7 17h2m3 0h1"/>',
 ticket:'<g transform="rotate(-22 12 12)"><path d="M2 7a1.5 1.5 0 0 1 1.5-1.5h17A1.5 1.5 0 0 1 22 7v3a2 2 0 0 0 0 4v3a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 17v-3a2 2 0 0 0 0-4z"/><path d="M15 6v1.5m0 3.5v2m0 3.5V18"/></g>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 live:'<path d="M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14M8 8a6 6 0 0 0 0 8m8-8a6 6 0 0 1 0 8"/><circle fill="currentColor" cx="12" cy="12" r="1.8"/>',
 photos:'<rect x="6" y="3" width="15" height="14" rx="2"/><path d="m7 15 4-4 2 2 4-5 4 5M3 8v10a3 3 0 0 0 3 3h10"/><circle cx="10.5" cy="7.5" r="1" fill="currentColor"/>',
 phone:'<path d="M4 3h4l2 5-2.5 2a15 15 0 0 0 6.5 6.5l2-2.5 5 2v4a2 2 0 0 1-2 2A19 19 0 0 1 2 5a2 2 0 0 1 2-2Z"/>',
 close:'<path d="M5 5l14 14m0-14L5 19"/>',
 shield:'<path d="M12 2 3.5 5v6c0 5.2 4.1 9.1 8.5 11 4.4-1.9 8.5-5.8 8.5-11V5z"/><path d="m8.5 11.5 2.5 2.6 4.8-5"/>',
 compare:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11m6-11v11"/>',
 plus:'<path d="M5 12h14m-7-7v14"/>',
 zoom:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.3"/>'
};
function svg(id){
 if(!icons[id])throw Error(id);
 return '<svg class="lu-icon lu-'+id+'" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[id]+'</svg>';
}
function matrix(label,rows){
 return '<table><caption>'+label+'</caption><thead><tr><th scope="col">Benefit</th>'+plans.map(p=>'<th scope="col">'+p.name+'</th>').join('')+'</tr></thead><tbody>'+
 rows.map(([name,value])=>'<tr><th scope="row">'+name+'</th>'+plans.map(p=>'<td>'+value(p)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
}
const benefits=matrix('Membership benefits',[
 ['Wholesale petrol access',p=>p.days+' days'],['Wholesale market access',p=>p.days+' days'],
 ['Partner offers available',p=>p.partners+'%'],['Petrol station shop discount',p=>p.discount+'%'],
 ['Free coffee',p=>'Every '+p.coffee],['Invitations to events &amp; games',p=>p.invite]
]);
const tokens=matrix('Rewards Tokens earned while your package is active',[
 ['Per 50 L of fuel',p=>p.tokens],['Per A$20 at the petrol shop',p=>p.tokens],['Per A$20 at the market',p=>p.tokens]
]);
const cards=plans.map((p,i)=>read('option.html').replace(/@@(\w+)/g,(_,k)=>k==='checked'?(i===0?'checked':''):p[k])).join('\n');
const body=read('campaign.html').replace('<!-- OFFERS -->',()=>read('selector.html'))
 .replace('<!-- OPTIONS -->',()=>cards).replace('<!-- ACCESS -->',()=>benefits).replace('<!-- TOKENS -->',()=>tokens)
 .replace(/@@(\w+)/g,(_,k)=>plans[0][k]).replace(/\{icon:(\w+)\}/g,(_,ic)=>svg(ic));
const css=read('campaign.css')+'\n'+read('details.css')+'\n'+read('giveaway.css'),js=read('campaign.js');
const fragment='<style>\n'+css+'\n</style>\n'+body+'\n<script>\n'+js+'\n</script>';
write('ClickFunnels-1-fragment.html',fragment);
const mime={webp:'image/webp',png:'image/png',woff2:'font/woff2'};
const offline=fragment.replace(/assets\/([\w-]+)\.(webp|woff2|png)/g,(filename,_,ext)=>'data:'+mime[ext]+';base64,'+fs.readFileSync(path.join(__dirname,filename)).toString('base64'));
const html='<!doctype html>\n<html lang="en-AU"><head>\n<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="robots" content="noindex,nofollow"><title>Win a Lamborghini Urus Performante or $300,000 cash | LMCT+ preview</title><style>body{margin:0;background:#07142d}</style>\n</head><body>\n'+offline+'\n<!--\n'+read('Font-Licences.txt')+'\n-->\n</body></html>';
write('../LMCT-Urus-300K-Preview.html',html);
console.log('Built standalone HTML ('+(Buffer.byteLength(html)/1048576).toFixed(2)+' MiB) and CF1 fragment.');

