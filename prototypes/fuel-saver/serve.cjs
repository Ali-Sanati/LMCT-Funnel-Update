const http=require('http'),fs=require('fs')
process.chdir(__dirname)
http.createServer((q,r)=>{
 const f=q.url.split('?')[0].slice(1)||'index.html'
 if(!/^(index\.html|style\.css|preview\.js|media\/[\w-]+\.(png|jpg|woff2|ttf))$/.test(f)||!fs.existsSync(f)){r.writeHead(404);return r.end()}
 r.setHeader('Content-Type',({ttf:'font/ttf',html:'text/html',css:'text/css',js:'text/javascript',jpg:'image/jpeg',png:'image/png',woff2:'font/woff2'})[f.split('.').pop()])
 fs.createReadStream(f).pipe(r)
}).listen(48177,'127.0.0.1')
