import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, relative, sep, extname } from 'node:path';
const root = fileURLToPath(new URL('../dist/', import.meta.url));
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png'};
const PORT=Number(process.env.PORT)||8000;
http.createServer(async (req,res)=>{
  try {
    const name=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
    const path=resolve(root,'.'+(name==='/'?'/index.html':name));
    const rel=relative(root,path);
    if(rel==='..'||rel.startsWith('..'+sep)){res.writeHead(403).end('Forbidden');return}
    const data=await readFile(path);
    res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'}).end(data)
  } catch {res.writeHead(404).end('Not found')}
}).listen(PORT,'127.0.0.1',()=>console.log('Rift Courier: http://127.0.0.1:'+PORT));
