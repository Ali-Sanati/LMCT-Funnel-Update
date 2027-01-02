const fs = require('node:fs')
process.chdir(__dirname)
const read = file => fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'')
const page = read('index.html')
  .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style>')
  .replace('<script src="preview.js" defer></script>','')
  .replace('</body>',()=>'<script>'+read('preview.js')+'</script></body>')
  .replace(/media\/[\w-]+\.(png|jpg|woff2|ttf)/g,(path,ext)=>{
    const mime = {ttf:'font/ttf',png:'image/png',jpg:'image/jpeg',woff2:'font/woff2'}[ext]
    return 'data:'+mime+';base64,'+fs.readFileSync(path).toString('base64')
  })
fs.writeFileSync('Fuel-Saver-Preview.html',page)
