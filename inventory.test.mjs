import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.mjs';
import {cleanRows,signature} from './inventory.mjs';
const row={sku:'MY-1',title_ms:'RM5 Malaysia',title_en:'Malaysian RM5',price_myr:25,qty:1,status:'AVAILABLE',publication:'PUBLISHED',image:'/media/owner-rm5-front.webp',private_cost:12};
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

