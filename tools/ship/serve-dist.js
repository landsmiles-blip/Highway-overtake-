const http=require('http'),fs=require('fs'),p=require('path');const root=p.resolve(process.argv[2]);
const T={'.html':'text/html','.js':'text/javascript','.json':'application/json','.mp3':'audio/mpeg','.ogg':'audio/ogg','.png':'image/png','.txt':'text/plain','.md':'text/plain'};
http.createServer((q,r)=>{let f=p.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith(p.sep))f+='index.html';
if(!f.startsWith(root)||!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':T[p.extname(f)]||'application/octet-stream','Access-Control-Allow-Origin':'*'});fs.createReadStream(f).pipe(r)}).listen(5503,'::',()=>console.log('serving on 5503'));
