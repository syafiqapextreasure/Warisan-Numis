import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import worker from './worker.mjs';
const port=Number(process.env.PORT || 8788);
const root=fileURLToPath(new URL('./public/',import.meta.url));
const env={ASSETS:{async fetch(req){let name;try{name=decodeURIComponent(new URL(req.url).pathname)}catch{return new Response(null,{status:400})}const target=path.resolve(root,'.'+name);if(!target.startsWith(root))return new Response(null,{status:404});try{return new Response(await readFile(target),{headers:{'Content-Type':({'.css':'text/css','.js':'application/javascript','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.ico':'image/x-icon','.woff2':'font/woff2','.svg':'image/svg+xml'})[path.extname(target)]||'application/octet-stream'}})}catch{return new Response('Page not found',{status:404})}}}};
http.createServer(async(req,res)=>{try{const request=new Request('http://127.0.0.1:'+port+req.url,{method:req.method,headers:req.headers});const answer=await worker.fetch(request,env);res.writeHead(answer.status,Object.fromEntries(answer.headers));res.end(req.method==='HEAD'?undefined:Buffer.from(await answer.arrayBuffer()));}catch(err){console.error(err);res.writeHead(500);res.end('Preview error')}}).listen(port,'127.0.0.1',()=>console.log('Preview http://127.0.0.1:'+port+'/ms'));

