import {arrangeMuseum,museumProduct} from './museum/catalogue.mjs';
import {admin, publicImage} from './admin.mjs';
import {shop,demoItems} from './shop.mjs';
import {editorial,editorialTitle,hasArticle} from './editorial.mjs';
import {blogHome,posts} from './editorial-content.mjs';
import {museumPage} from './museum/page.mjs';
import {brandName,escape,frame,names,titleCase} from './layout.mjs';
import {pageDescription,structuredData} from './discovery.mjs';
import {signature,snapshot} from './inventory.mjs';
export {Inventory} from './inventory.mjs';
const stockDependentPages=new Set(['item','kategori','arkib-terjual']);
const collectionPages=new Set(['home','koleksi',...stockDependentPages]);
const categories={'duit-kertas':['Duit Kertas Malaysia','Malaysian banknotes'],syiling:['Syiling Malaysia','Malaysian coins'],'wang-dunia':['Wang Dunia','World banknotes'],'buku-aksesori':['Buku & Aksesori','Books and accessories']};
const jsonHeaders={'Cache-Control':'no-store'};
function html(body,status,withAnalytics) {
 if(withAnalytics) body=body.replace('</head>','<script defer src="/analytics.js" data-stream="G-L5Q70MJZ84"></script></head>');
 return new Response(body,{status,headers:{...jsonHeaders,'Content-Type':'text/html; charset=utf-8','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin'}});
}
const live=env=>Boolean(env.SHEET_ENDPOINT && env.SHEET_SECRET && env.INVENTORY);
const phone=env=>/^\d{7,15}$/.test(env.WHATSAPP_NUMBER||'')?'https://wa.me/'+env.WHATSAPP_NUMBER:null;
const stale=s=>!s.verified || Date.now()-s.verified>180000;
const version=s=>String(s.revision)+(stale(s)?'-stale':'');
const slugFor=page=>page==='home'?'':'/'+page;
const generalPages=Object.keys(names).filter(k=>!['kategori','item','artikel'].includes(k));
function sitemap(origin,data) {
 const cataloguePublic=data && !data.demo;
 const pages=generalPages.filter(page=>!['terma','privasi','blog'].includes(page) && (cataloguePublic || !stockDependentPages.has(page)));
 const routes=[...pages.map(slugFor),...posts.map(p=>'/blog/'+p.slug)];
 if(cataloguePublic) routes.push(...Object.keys(categories).map(s=>'/kategori/'+s),...data.items.map(i=>'/item/'+encodeURIComponent(i.sku)));
 const entries=routes.flatMap(route=>{
   const alternates=['ms','en','x-default'].map(lang=>'<xhtml:link rel="alternate" hreflang="'+lang+'" href="'+escape(origin+'/'+(lang==='x-default'?'ms':lang)+route)+'"/>').join('');
   return ['ms','en'].map(lang=>'<url><loc>'+escape(origin+'/'+lang+route)+'</loc>'+alternates+'</url>');
 });
 return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'+entries.join('')+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8'}});
}
async function handler(request,env) {
 const url=new URL(request.url), path=url.pathname;
 const productionHosts=['warisanvault.com','www.warisanvault.com','warisan-numis.mail-82f.workers.dev'];
 const origin=productionHosts.includes(url.hostname)?'https://www.warisanvault.com':env.SITE_ORIGIN?new URL(env.SITE_ORIGIN).origin:url.origin;
 const publicRoute=path==='/' || /^\/(ms|en)(?:\/|$)/.test(path) || ['/sitemap.xml','/robots.txt','/llms.txt'].includes(path);
 if(productionHosts.includes(url.hostname) && url.origin!==origin && ['GET','HEAD'].includes(request.method) && publicRoute){
   return Response.redirect(origin+(path==='/'?'/ms':path)+url.search,301);
 }
 if(path==='/admin'||path.startsWith('/admin/')){
   try{return await admin(request,env)}catch{return Response.json({error:'The catalogue service is unavailable. Check the inventory connection and reload before retrying.'},{status:503,headers:jsonHeaders})}
 }
 if(path.startsWith('/product-media/'))return publicImage(request,env);
 if(path==='/api/inventory/refresh'){
   if(request.method!=='POST'||!live(env))return new Response('',{status:404});
   const {ts,mac}=await request.json().catch(()=>({}));
   if(!/^\d{13}$/.test(ts)||Math.abs(Date.now()-Number(ts))>90000||await signature(env.SHEET_SECRET,'refresh:'+ts)!==mac)return new Response('',{status:403});
   const result=await snapshot(env,true);return Response.json({ok:!result.failed},{status:result.failed?503:200});
 }
 if(!['GET','HEAD'].includes(request.method)) return new Response('',{status:405,headers:{Allow:'GET, HEAD'}});
 if(/^\/(?:(?:ms|en)\/)?blog(?:\.html|\/)?$/.test(path))return Response.redirect(blogHome,301);
 if(path==='/robots.txt')return new Response('User-agent: *\nDisallow: /admin\nDisallow: /api/\nDisallow: /*/beli/\nSitemap: '+origin+'/sitemap.xml\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}});
 if(path==='/llms.txt'){
   const lines=['# '+brandName,'','> Malaysian numismatic catalogue, virtual museum and collecting guides in Bahasa Melayu and English. Prices are in MYR. Consult the item page for current availability.'];
   for(const [lang,label] of [['ms','Bahasa Melayu'],['en','English']]){
     lines.push('','## '+label,'');
     for(const page of ['home','koleksi','galeri/3d','sejarah','blog','soalan-lazim','tentang-kami','hubungi-kami']) lines.push('- ['+names[page][Number(lang==='en')]+']('+(page==='blog'?blogHome:origin+'/'+lang+slugFor(page))+')');
   }
   return new Response(lines.join('\n')+'\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}});
 }
 if(path==='/api/museum'){
   const sku=url.searchParams.get('sku'), en=url.searchParams.get('lang')==='en';
   const data=env.INVENTORY?await snapshot(env,Boolean(sku)):{items:demoItems,demo:true,verified:Date.now()};
   if(data.failed&&!data.verified)return Response.json({error:'Inventory unavailable'},{status:503,headers:jsonHeaders});
   const describe=item=>museumProduct(item,en,!!data.demo,data.failed||stale(data));
   if(sku){
     const item=data.items.find(i=>i.sku===sku);
     return Response.json(item?describe(item):{error:'Item unavailable'},{status:item?200:404,headers:jsonHeaders});
   }
   const rooms=Object.fromEntries(Object.entries(arrangeMuseum(data.items)).map(([key,items])=>[key,items.map(describe)]));
   return Response.json({rooms},{headers:jsonHeaders});
 }
 if(path==='/api/inventory/version'){return Response.json({version:env.INVENTORY?version(await snapshot(env)):'demo'},{headers:jsonHeaders})}
 if(path==='/sitemap.xml'){const data=env.INVENTORY?await snapshot(env):null;return sitemap(origin,data)}
 if(path==='/'||path.endsWith('/')||path.endsWith('.html')){
   url.pathname=path==='/'?'/ms':path.replace(/(?:\.html|\/+)$|^$/,'');return Response.redirect(url,301);
 }
 if(!/^\/(ms|en)(?:\/|$)/.test(path))return env.ASSETS.fetch(request);
 const [,lang,segment='',encodedSlug,...rest]=path.split('/');
 if(segment==='galeri' && encodedSlug===undefined){url.pathname='/'+lang+'/galeri/3d';return Response.redirect(url,301)}
 const production=url.origin==='https://www.warisanvault.com';
 if(segment==='galeri' && encodedSlug==='3d' && !rest.length) return html(museumPage(lang==='en',origin),200,production);
 let slug='';try{slug=decodeURIComponent(encodedSlug||'')}catch{return new Response('Invalid URL',{status:400})}
 const en=lang==='en', tr=(a,b)=>en?b:a, base='/'+lang;
 const alias=segment==='sejarah-wang'&&!slug?'sejarah':segment==='koleksi'&&slug==='duit-kertas-malaysia'?'kategori/duit-kertas':segment==='kategori'&&slug==='duit-kertas-malaysia'?'kategori/duit-kertas':null;
 if(alias&&!rest.length){url.pathname=base+'/'+alias;return Response.redirect(url,301)}
 let page=segment||'home';
 if(page==='blog'&&slug)page='artikel';
 const scoped=['kategori','item','artikel','beli'].includes(page);
 let valid=!rest.length && (scoped?Boolean(slug):!slug) && (Object.hasOwn(names,page)||page==='beli');
 if(page==='artikel')valid=valid&&hasArticle(slug);
 if(page==='kategori')valid=valid&&Object.hasOwn(categories,slug);
 const isShop=collectionPages.has(page);
 const data=valid&&(isShop||page==='beli')&&env.INVENTORY?await snapshot(env,page==='beli'):{items:demoItems,revision:0,verified:Date.now(),demo:true};
 const demo=!!data.demo;
 const items=data.items.map(i=>({...i,title:en?(i.title_en||i.title):i.title,description:en?(i.description_en||i.description):i.description,status:!demo&&stale(data)&&i.status==='AVAILABLE'?'UNKNOWN':i.status}));
 const item=items.find(i=>i.sku===slug);
 if(page==='item'&&!item)valid=false;
 const whatsapp=phone(env);
 let title=(names[page]||['Page','Page'])[+en];
 let content,status=200,shareImage;
 const ctx={en,slug,page,path,origin,items,item,whatsapp,demo,isShop,revision:env.INVENTORY?version(data):'demo',poll:isShop&&!!env.INVENTORY};
 const msg=(head,body,action)=>`<section class="service-message"><h1>${escape(head)}</h1><p>${escape(body)}</p>${action||''}</section>`;
 const back=`<a href="${base}/koleksi">${tr('Lihat koleksi','Browse collection')}</a>`;
 if(!valid){status=404;title=tr('Halaman tidak ditemui','Page not found');content=msg(title,tr('Terokai koleksi atau cari item lain.','Explore the collection or search for another item.'),back)}
 else if(page==='beli'){
   title=tr('Pertanyaan koleksi','Collection enquiry');
   if(demo&&!whatsapp)content=msg(title,tr('Ini ialah paparan contoh. Semak senarai semasa di kedai Warisan Vault Numismatic.','This is a sample collection. See current listings at Warisan Vault Numismatic.'),'<a href="https://www.carousell.com.my/u/wnhnotes89/">Warisan Vault Numismatic · Carousell</a>');
   else if(data.failed||!item||item.status!=='AVAILABLE'||!whatsapp){
     status=data.failed?503:item?409:404;content=msg(title,tr('Pembelian item ini belum dapat disahkan.','We cannot confirm this item for purchase.'),whatsapp?`<a href="${whatsapp}">${tr('Tanya ketersediaan','Ask about availability')}</a>`:back);
   }else if(url.searchParams.get('price')===null||Number(url.searchParams.get('price'))!==item.price){
     content=msg(title,tr('Harga semasa ialah ','The current price is ')+'RM'+item.price.toFixed(2),`<a href="?price=${item.price}">${tr('Teruskan ke WhatsApp','Continue to WhatsApp')}</a>`);
   }else {
     const message=(demo?tr('Salam Warisan Vault Numismatic, saya melihat item ini dalam pratonton katalog. Boleh semak koleksi yang tersedia?','Hello Warisan Vault Numismatic, I saw this item in the catalogue preview. Could you check what is available?'):tr('Salam Warisan Vault Numismatic, saya berminat dengan','Hello Warisan Vault Numismatic, I am interested in'))+' '+item.title+' · '+item.sku+' · '+item.grade+' · RM'+item.price.toFixed(2)+'\n'+origin+base+'/item/'+encodeURIComponent(item.sku)+'\n'+tr('Boleh sahkan stok dan penghantaran?','Please confirm stock and delivery.');
     return new Response(null,{status:302,headers:{Location:whatsapp+'?text='+encodeURIComponent(message),...jsonHeaders}});
   }
 }else if(isShop){content=shop(page,ctx);if(page==='item'){title=item.title;shareImage=item.image}if(page==='kategori')title=categories[slug][+en];}
 else {content=editorial(page,ctx);title=editorialTitle(page,ctx)||title;}
 title=titleCase(title);
 const description=valid?pageDescription(ctx,title):title;
 const structured=valid&&page!=='beli'?structuredData(ctx,title,description):undefined;
 return html(frame({...ctx,metaTitle:title,description,structured,shareImage,noindex:!valid||page==='beli'||(demo&&stockDependentPages.has(page))||['privasi','terma'].includes(page)},content),status,production&&valid&&page!=='beli');
}
export default {fetch:handler,async scheduled(event,env){if(live(env))await snapshot(env,true)}};

