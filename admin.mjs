import { digest,normalized,validated,uploadPath } from './catalog-fields.mjs';
import { signature } from './inventory.mjs';
import { adminPage } from './admin-ui.mjs';

const LIMIT=5*1024*1024;
const privateHeaders={'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','X-Frame-Options':'DENY','Referrer-Policy':'same-origin','X-Robots-Tag':'noindex, nofollow'};
const json=(body,status=200)=>Response.json(body,{status,headers:privateHeaders});
const redirect=(to,headers={})=>new Response(null,{status:303,headers:{...privateHeaders,Location:to,...headers}});
const stub=(env,name)=>env.INVENTORY.get(env.INVENTORY.idFromName(name));
const store=(env,path,payload)=>stub(env,'warisan-numis').fetch('https://internal/'+path,payload?{method:'POST',body:JSON.stringify(payload)}:undefined);
async function limitedBody(request,max) {
  if(Number(request.headers.get('content-length'))>max) throw Error('File or form too large.');
  const reader=request.body?.getReader();if(!reader)return new Uint8Array();
  const parts=[];let length=0;
  for(;;){const {done,value}=await reader.read();if(done)break;length+=value.length;if(length>max){await reader.cancel();throw Error('File or form too large.')}parts.push(value)}
  const out=new Uint8Array(length);let at=0;for(const part of parts){out.set(part,at);at+=part.length}return out;
}
function raster(bytes) {
  const match=(a,offset=0)=>a.every((c,i)=>bytes[offset+i]===c);
  if(match([255,216,255]))return 'jpg';
  if(match([137,80,78,71,13,10,26,10]))return 'png';
  if(match([82,73,70,70])&&match([87,69,66,80],8))return 'webp';
}
const mime={jpg:'image/jpeg',png:'image/png',webp:'image/webp'};
export async function publicImage(request,env) {
  const path=new URL(request.url).pathname;
  if(!env.INVENTORY||!uploadPath.test(path)||!['HEAD','GET'].includes(request.method))return new Response(null,{status:404});
  const object=stub(env,'media:'+path);
  const response=await object.fetch('https://internal/media',{method:request.method});
  if(!response.ok)return new Response(null,{status:404});
  return new Response(response.body,{headers:{'Content-Type':mime[path.split('.').pop()],'Cache-Control':'public, max-age=31536000, immutable','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'"}})
}
async function credentialMatches(env,username,password) {
  const [salt,expected]=env.ADMIN_VERIFIER.split('.');
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(password),'PBKDF2',false,['deriveBits']);
  const bits=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new TextEncoder().encode(salt),iterations:100000},key,256);
  const actual=Array.from(new Uint8Array(bits),b=>b.toString(16).padStart(2,'0')).join('');
  let diff=actual.length^(expected||'').length;
  for(let i=0;i<actual.length;i++)diff|=actual.charCodeAt(i)^(expected||'').charCodeAt(i);
  return diff===0 && username==='warisannumus';
}
async function sheetAdmin(env,action,data={}) {
  const ts=String(Date.now()),payload=JSON.stringify(data),mac=await signature(env.SHEET_SECRET,action+':'+ts+':'+payload);
  const response=await fetch(env.SHEET_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({ts,action,payload,mac}),signal:AbortSignal.timeout(18000)});
  if(!response.ok)throw Error('Sheet unavailable.');
  const result=await response.json();
  if(!result.adminVersion)throw Error('Update the private Apps Script web app to enable editing.');
  return result;
}
async function sheetRows(env) {
  const result=await sheetAdmin(env,'admin-list');
  if(!Array.isArray(result.rows))throw Error('Unable to read private inventory.');
  return Promise.all(result.rows.map(async input=>{const row=normalized(input);return {...row,_version:await digest(JSON.stringify(row))}}));
}
export async function admin(request,env) {
  const {pathname,origin,protocol}=new URL(request.url);
  if(!env.ADMIN_VERIFIER || !env.INVENTORY)return json({error:'Admin sign-in has not been configured.'},503);
  if(protocol!=='https:'&&!['localhost','127.0.0.1','[::1]'].includes(new URL(request.url).hostname))return json({error:'Use HTTPS.'},403);
  const local=protocol!=='https:',cookie=local?'wn_admin':'__Host-wn_admin';
  const cookieValue=request.headers.get('Cookie')?.split(';').map(x=>x.trim()).find(x=>x.startsWith(cookie+'='))?.slice(cookie.length+1);
  const token=cookieValue && /^[a-f\d-]{36}$/.test(cookieValue)?await digest(env.ADMIN_VERIFIER+cookieValue):'';
  const cookieLine=(value,age)=>cookie+'='+value+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+age+(local?'':'; Secure');
  if(!['GET','HEAD'].includes(request.method)&&request.headers.get('Origin')!==origin)return json({error:'Open the editor on this site and try again.'},403);
  if(pathname==='/admin/login'&&request.method==='POST'){
    const ip=await digest(env.ADMIN_VERIFIER+':'+(request.headers.get('CF-Connecting-IP')||'local'));
    if(!(await store(env,'login-attempt',{ip})).ok)return json({error:'Too many attempts. Try again in 10 minutes.'},429);
    const data=new URLSearchParams(new TextDecoder().decode(await limitedBody(request,4096)));
    if(!await credentialMatches(env,data.get('username')||'',data.get('password')||''))return redirect('/admin?error=1');
    const session=crypto.randomUUID();
    await store(env,'new-session',{ip,token:await digest(env.ADMIN_VERIFIER+session)});
    return redirect('/admin',{'Set-Cookie':cookieLine(session,8*3600)});
  }
  const signed=!!token&&(await store(env,'session',{token})).ok;
  if((pathname==='/admin'||pathname==='/admin/')&&request.method==='GET')return new Response(adminPage(signed),{headers:{...privateHeaders,'Content-Type':'text/html;charset=utf-8','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' https: blob: data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'" }});
  if(!signed)return json({error:'Please sign in.'},401);
  if(pathname==='/admin/logout'&&request.method==='POST'){await store(env,'end-session',{token});return redirect('/admin',{'Set-Cookie':cookieLine('',0)})}
  const sheet=!!(env.SHEET_ENDPOINT&&env.SHEET_SECRET);
  if(pathname==='/admin/products' && request.method==='GET'){
    if(sheet)return json({rows:await sheetRows(env),source:'sheet',demo:false});
    return json(await (await store(env,'manage-list')).json());
  }
  if(pathname==='/admin/products' && request.method==='PUT'){
    let input,row;
    try{input=JSON.parse(new TextDecoder().decode(await limitedBody(request,65000)));row=validated(input.row)}catch(e){return json({error:e.message},400)}
    const {originalSku,version}=input;
    if(originalSku!==null && (typeof originalSku!=='string'||typeof version!=='string'))return json({error:'Missing product revision.'},400);
    let ok;
    if(sheet){
      const prior=originalSku===null?null:(await sheetRows(env)).find(x=>x.sku===originalSku);
      if(originalSku!==null&&prior?._version!==version)return json({error:'The product changed. Reload the editor.'},409);
      const result=await sheetAdmin(env,'admin-save',{row,originalSku,expected:prior?normalized(prior):null});
      if(result.error && !result.conflict)return json({error:result.error},400);
      ok=result.ok===true;
      if(ok)await store(env,'after-sheet-write');
    }else ok=(await store(env,'manage-save',{row:{...row,_example:input.row._example===true},originalSku,version})).ok;
    return ok?json({ok:true}):json({error:'This SKU already exists or the item changed. Reload the editor.'},409);
  }
  if(pathname==='/admin/images'&&request.method==='POST'){
    let data;try{data=await limitedBody(request,LIMIT)}catch{return json({error:'Choose an image of 5 MiB or less.'},413)}
    const ext=raster(data);if(!ext || mime[ext]!==request.headers.get('Content-Type')?.split(';')[0])return json({error:'Choose a JPEG, PNG or WebP image.'},415);
    const url='/product-media/'+crypto.randomUUID()+'.'+ext;
    const result=await stub(env,'media:'+url).fetch('https://internal/media',{method:'PUT',body:data});
    if(!result.ok)throw Error('Image storage unavailable.');
    return json({url},201);
  }
  return json({error:'Page not found.'},404);
}
