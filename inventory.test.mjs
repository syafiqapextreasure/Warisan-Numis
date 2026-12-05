import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.mjs';
import {cleanRows,signature} from './inventory.mjs';
const row={sku:'MY-1',title_ms:'RM5 Malaysia',title_en:'Malaysian RM5',price_myr:25,qty:1,status:'AVAILABLE',publication:'PUBLISHED',image:'/media/owner-rm5-front.webp',private_cost:12};
test('public production aliases keep one search origin and preserve paths and query strings',async()=>{
 for(const host of ['warisanvault.com','warisan-numis.mail-82f.workers.dev']){
   for(const [path,target] of [['/','/ms'],['/en/sejarah?q=ringgit','/en/sejarah?q=ringgit'],['/sitemap.xml','/sitemap.xml']]){
     const res=await worker.fetch(new Request('https://'+host+path),{});
     assert.equal(res.status,301);assert.equal(res.headers.get('location'),'https://www.warisanvault.com'+target);
   }
   assert.equal((await worker.fetch(new Request('https://'+host+'/api/inventory/version'),{})).status,200);
 }
 const sitemap=await (await worker.fetch(new Request('https://www.warisanvault.com/sitemap.xml'),{})).text();
 assert.match(sitemap,/\/ms\/blog\/harga-duit-lama-malaysia/);assert.doesNotMatch(sitemap,/\/item\/CONTOH/);
});
test('both collection landing pages are indexable even with preview stock',async()=>{
 const origin='https://www.warisanvault.com';
 const get=path=>worker.fetch(new Request(origin+path),{});
 const sitemap=await (await get('/sitemap.xml')).text();
 for(const lang of ['ms','en']){
   const base='/'+lang;
   const url=origin+base+'/koleksi';
   const response=await get(base+'/koleksi');
   assert.equal(response.status,200);
   const document=await response.text();
   assert.match(document,/<meta name="robots" content="index,follow/);
   assert.ok(document.includes('<link rel="canonical" href="'+url+'">'));
   assert.ok(sitemap.includes('<loc>'+url+'</loc>'));
   assert.match(document,/id="shop-results" data-nosnippet/);
   for(const page of ['/item/CONTOH-0001','/kategori/syiling','/arkib-terjual']){
     const preview=await get(base+page);
     assert.equal(preview.status,200);
     assert.match(await preview.text(),/<meta name="robots" content="noindex,follow/);
     assert.ok(!sitemap.includes('<loc>'+origin+base+page+'</loc>'));
   }
 }
});
test('only valid public inventory is exposed and missing stock cannot be offered',()=>{
 const [item]=cleanRows([row,{...row,publication:'DRAFT'}]);assert.equal(item.price,25);assert.equal(item.private_cost,undefined);
 for(const update of [{qty:0},{qty:-1},{status:'unexpected'}])assert.equal(cleanRows([{...row,...update}])[0].status,'UNKNOWN');
 assert.throws(()=>cleanRows([row,row]));assert.deepEqual(cleanRows([{...row,image:'invalid',price_myr:0}]),[]);
});
test('buy handoff requires a fresh source, exact current price and available SKU',async()=>{
 let source={items:cleanRows([row]),verified:Date.now(),revision:99};let reads=[];
 const env={WHATSAPP_NUMBER:'60123456789',SHEET_ENDPOINT:'configured',SHEET_SECRET:'fixture',INVENTORY:{idFromName:n=>n,get:()=>({fetch:u=>{reads.push(u);return Response.json(source)}})}};
 const buy=price=>worker.fetch(new Request('https://example.test/ms/beli/MY-1?price='+price),env);
 const good=await buy(25);assert.equal(good.status,302);assert.match(decodeURIComponent(good.headers.get('location')),/MY-1.*RM25.00/s);
 const changed=await buy(18);assert.equal(changed.status,200);assert.match(await changed.text(),/Harga semasa/);
 source.items[0].status='SOLD';assert.equal((await buy(25)).status,409);
 source.failed=true;assert.equal((await buy(25)).status,503);assert.ok(reads.every(u=>u.endsWith('/refresh')));
});
test('edit notification validates the timestamp and signature',async()=>{
 const env={SHEET_SECRET:'fixture',SHEET_ENDPOINT:'configured',INVENTORY:{idFromName:n=>n,get:()=>({fetch:()=>Response.json({items:[],revision:1,verified:Date.now()})})}};
 const notify=(ts,mac)=>worker.fetch(new Request('https://example.test/api/inventory/refresh',{method:'POST',body:JSON.stringify({ts,mac})}),env);
 const ts=String(Date.now());assert.equal((await notify(ts,'incorrect')).status,403);assert.equal((await notify(ts,await signature('fixture','refresh:'+ts))).status,200);
});


test('published admin rows require a price, an image and valid available quantity',async()=>{
 const {validated}=await import('./catalog-fields.mjs');
 const upload='/product-media/60978ee4-586d-4e7c-888b-f1c98972bbe6.webp';
 assert.equal(cleanRows([validated({...row,image:upload})])[0].image,upload);
 assert.throws(()=>validated({...row,qty:0}));
 assert.throws(()=>validated({...row,image:'javascript:invalid'}));
 assert.equal(validated({...row,publication:'DRAFT',image:'',qty:0}).publication,'DRAFT');
});

test('the store switches from examples once, enforces conflicts and removes hidden items',async()=>{
 const {DatabaseSync}=await import('node:sqlite');
 const {Inventory}=await import('./inventory.mjs');
 const sql=new DatabaseSync(':memory:');
 const storage={
   sql:{exec(query,...args){const result=sql.prepare(query).all(...args);return {toArray:()=>result,one:()=>result[0]}}},
   transactionSync(fn){sql.exec('BEGIN');try{const result=fn();sql.exec('COMMIT');return result}catch(e){sql.exec('ROLLBACK');throw e}}
 };
 try{
   const inventory=new Inventory({storage},{});
   const api=(path,data)=>inventory.fetch(new Request('https://internal/'+path,data?{method:'POST',body:JSON.stringify(data)}:{}));
   const view=async()=>(await api('read')).json();
   const rows=async()=>(await(await api('manage-list')).json()).rows;
   assert.equal((await view()).demo,true);
   assert.equal((await api('manage-save',{row,originalSku:null,version:null})).status,200);
   assert.deepEqual((await view()).items.map(x=>x.sku),[row.sku]);
   const saved=(await rows()).find(x=>x.sku===row.sku);
   assert.equal((await api('manage-save',{row:{...row,sku:'NEW-ID'},originalSku:row.sku,version:'old'})).status,409);
   assert.equal((await api('manage-save',{row:{...row,sku:'NEW-ID',publication:'DRAFT'},originalSku:row.sku,version:saved._version})).status,200);
   const publicView=await view();assert.equal(publicView.demo,false);assert.deepEqual(publicView.items,[]);
   assert((await rows()).some(x=>x.sku==='NEW-ID'));
 }finally{sql.close()}
});

test('museum placements and popups use the same SKU when denominations repeat',async()=>{
 let source={verified:Date.now(),revision:1,items:cleanRows([
   {...row,sku:'FIVE-A',category:'Duit Kertas',description:'First note'},
   {...row,sku:'FIVE-B',category:'Duit Kertas',image:'/media/sold-0.webp',price_myr:70,status:'SOLD',description:'Second note'},
   {...row,sku:'HIDDEN',publication:'DRAFT'}
 ])};
 const reads=[];
 const env={INVENTORY:{idFromName:n=>n,get:()=>({fetch:path=>{reads.push(path);return Response.json(source)}})}};
 const api=query=>worker.fetch(new Request('https://example.test/api/museum?lang=en'+query),env);
 const {rooms}=await(await api('')).json();
 assert.deepEqual(rooms.notes.map(i=>[i.sku,i.price]),[['FIVE-A',25],['FIVE-B',70]]);
 assert.equal(rooms.archive[0].sku,'FIVE-B');
 let item=await(await api('&sku=FIVE-B')).json();assert.equal(item.image,'/media/sold-0.webp');assert.equal(item.status,'SOLD');
 source.items[0]={...source.items[0],price:30,status:'RESERVED'};
 item=await(await api('&sku=FIVE-A')).json();assert.equal(item.status,'RESERVED');assert.equal(item.price,30);
 source={...source,failed:true,items:[{...source.items[0],status:'AVAILABLE'}]};
 assert.equal((await(await api('&sku=FIVE-A')).json()).status,'UNKNOWN');
 assert.equal((await api('&sku=FIVE-B')).status,404);
 assert.equal((await api('&sku=HIDDEN')).status,404);
 assert(reads.slice(1).every(path=>path.endsWith('/refresh')));
});

test('museum coins use millimetres and measured sizes override denomination defaults',async()=>{
 const {specimenType}=await import('./museum/catalogue.mjs');
 const {validated}=await import('./catalog-fields.mjs');
 const coin={category:'Syiling',denomination:'50 sen',year:'1999'};
 assert.equal(specimenType(coin).diameterMm,27.76);
 assert.equal(specimenType({...coin,year:'2018'}).diameterMm,22.65);
 assert.equal(specimenType({...coin,diameter_mm:'24.1'}).diameterMm,24.1);
 assert.equal(specimenType({category:'Syiling',title:'10 Sen Malaysia'}).diameterMm,19.40);
 assert.equal(specimenType({category:'Buku & Aksesori',title:'Buku Numismatik'}).kind,'book');
 assert.equal(specimenType({title:'Album Wang'}).kind,'album');
 assert.equal(validated({...row,diameter_mm:'19.4'}).diameter_mm,'19.4');
 assert.throws(()=>validated({...row,diameter_mm:'-10'}));
});
