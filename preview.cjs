/* Run `node preview.cjs`, then open the printed URL. Changes reload automatically. */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname,'dist');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.pdf':'application/pdf'};
let revision = Date.now();
fs.watch(root,{recursive:true},()=>{revision=Date.now();});
const reload = `<script>let revision;setInterval(async()=>{try{const current=await(await fetch('/__revision',{cache:'no-store'})).text();if(revision&&revision!==current)location.reload();revision=current;}catch{}},1000);</script>`;
const server = http.createServer((req,res)=>{
  let pathname;
  try {pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);} catch {res.writeHead(400);res.end('Invalid URL');return;}
  if(pathname==='/__revision'){res.writeHead(200,{'Content-Type':'text/plain','Cache-Control':'no-store'});res.end(String(revision));return;}
  const file=path.resolve(root,'.'+(pathname==='/'?'/index.html':pathname));
  if(!file.startsWith(root+path.sep)){res.writeHead(403);res.end('Forbidden');return;}
  fs.readFile(file,(err,data)=>{if(err){res.writeHead(404);res.end('Not found');return;}const type=types[path.extname(file)]||'application/octet-stream';res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});const liveDocument=path.basename(file)==='index.html'&&req.headers['sec-fetch-dest']==='document';res.end(liveDocument?data.toString().replace('</body>',reload+'</body>'):data);});
});
server.listen(Number(process.env.PORT)||4173,'127.0.0.1',()=>console.log(`Local: http://127.0.0.1:${server.address().port}`));
