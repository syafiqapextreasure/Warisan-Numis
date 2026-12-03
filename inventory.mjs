import { ManagedCatalogue } from './managed-catalogue.mjs';
import { validImage } from './catalog-fields.mjs';
const encoder = new TextEncoder();
const validSku = /^[\w.-]{1,96}$/;
export async function signature(secret, message) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), {name:'HMAC',hash:'SHA-256'}, false, ['sign']);
  const result = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
  return Array.from(new Uint8Array(result), byte => byte.toString(16).padStart(2,'0')).join('');
}
export function cleanRows(rows) {
  if (!Array.isArray(rows)) throw Error('Invalid inventory');
  const items = [], seen = new Set();
  for (const row of rows) {
    if (row.publication !== 'PUBLISHED') continue;
    const sku = String(row.sku || '').trim();
    if (!validSku.test(sku)) continue;
    if (seen.has(sku)) throw Error('Duplicate published SKU');
    seen.add(sku);
    const price = Number(row.price_myr), qty = Number(row.qty);
    if (!row.title_ms || !validImage(String(row.image || '')) || !Number.isFinite(price) || price <= 0) continue;
    const valid = ['AVAILABLE','RESERVED','SOLD'].includes(row.status);
    const status = valid && (row.status !== 'AVAILABLE' || (qty > 0 && Number.isInteger(qty))) ? row.status : 'UNKNOWN';
    const item = {sku, title:String(row.title_ms), title_en:String(row.title_en || row.title_ms), price: Math.round(price*100)/100, qty, status, image:String(row.image)};
    for (const field of ['category','grade','description','description_en','country','year','denomination','variant','grade_basis','certification','condition','catalogue_ref','diameter_mm']) item[field] = String(row[field] ?? '');
    if (validImage(String(row.back || ''))) item.back = String(row.back);
    items.push(item);
  }
  return items;
}
export async function fetchSource(env) {
  const ts = String(Date.now()), mac = await signature(env.SHEET_SECRET, 'read:'+ts);
  const response = await fetch(env.SHEET_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'}, body:JSON.stringify({ts,mac}),signal:AbortSignal.timeout(12000)});
  if (!response.ok) throw Error('Source temporarily unavailable');
  const data = await response.json();
  return cleanRows(data.rows);
}
// One object serialises source refreshes for the entire collection, including cron and edit events.
export class Inventory {
  constructor(state,env){
    this.state=state; this.env=env; this.pending=null;
    this.db=state.storage.sql;
    this.db.exec('CREATE TABLE IF NOT EXISTS catalogue (id INTEGER PRIMARY KEY, value TEXT NOT NULL)');
    this.db.exec('CREATE TABLE IF NOT EXISTS sync (id INTEGER PRIMARY KEY, verified INTEGER, revision INTEGER)');
  }
  async read(force) {
    const header=this.db.exec('SELECT verified,revision FROM sync WHERE id=1').toArray()[0];
    const prior=header && {...header,items:this.db.exec('SELECT value FROM catalogue ORDER BY id').toArray().map(r=>JSON.parse(r.value))};
    if (!force && prior && Date.now()-prior.verified<15000) return prior;
    if (!this.pending) this.pending = this.refresh(prior).finally(()=>{this.pending=null});
    return this.pending;
  }
  async refresh(prior) {
    try {
      const items=await fetchSource(this.env), verified=Date.now();
      const same=prior && JSON.stringify(items)===JSON.stringify(prior.items);
      const snapshot={items,verified,revision:same?prior.revision:verified};
      this.state.storage.transactionSync(()=>{
        if(!same){
          this.db.exec('DELETE FROM catalogue');
          for(let i=0;i<items.length;i++)this.db.exec('INSERT INTO catalogue(id,value) VALUES (?,?)',i,JSON.stringify(items[i]));
        }
        this.db.exec('INSERT OR REPLACE INTO sync(id,verified,revision) VALUES(1,?,?)', verified,snapshot.revision);
      });
      return snapshot;
    } catch {
      if(prior) return {...prior,failed:true};
      return {items:[],failed:true,verified:0,revision:0};
    }
  }
  get managed() { return this.catalogue ??= new ManagedCatalogue(this.state); }
  async media(req) {
    this.db.exec('CREATE TABLE IF NOT EXISTS image_parts(part INTEGER PRIMARY KEY, data BLOB)');
    if(req.method==='PUT'){
      const file=new Uint8Array(await req.arrayBuffer());
      this.state.storage.transactionSync(()=>{
        for(let i=0;i<file.length;i+=250000)this.db.exec('INSERT INTO image_parts VALUES(?,?)',i,file.slice(i,i+250000).buffer);
      });
      return new Response(null,{status:201});
    }
    if(!this.db.exec('SELECT part FROM image_parts LIMIT 1').toArray().length)return new Response(null,{status:404});
    if(req.method==='HEAD')return new Response(null);
    return new Response(new Blob(this.db.exec('SELECT data FROM image_parts ORDER BY part').toArray().map(x=>x.data)));
  }
  async fetch(req){
    const path=new URL(req.url).pathname;
    if(path==='/media')return this.media(req);
    if(['/login-attempt','/new-session','/session','/end-session'].includes(path)){
      const {ip,token}=await req.json(),now=Date.now();
      this.db.exec('CREATE TABLE IF NOT EXISTS admin_sessions(token TEXT PRIMARY KEY, expires INTEGER)');
      this.db.exec('CREATE TABLE IF NOT EXISTS login_limits(ip TEXT PRIMARY KEY, attempts INTEGER, expires INTEGER)');
      if(path==='/login-attempt'){
        this.db.exec('DELETE FROM login_limits WHERE expires<=?',now);
        this.db.exec('DELETE FROM admin_sessions WHERE expires<=?',now);
        this.db.exec('INSERT INTO login_limits VALUES(?,1,?) ON CONFLICT(ip) DO UPDATE SET attempts=attempts+1',ip,now+600000);
        const count=this.db.exec('SELECT attempts FROM login_limits WHERE ip=?',ip).one().attempts;
        return new Response(null,{status:count>8?429:200});
      }
      if(path==='/new-session'){
        this.db.exec('DELETE FROM login_limits WHERE ip=?',ip);
        this.db.exec('INSERT INTO admin_sessions VALUES(?,?)',token,now+8*3600000);
      }else if(path==='/end-session')this.db.exec('DELETE FROM admin_sessions WHERE token=?',token);
      else if(!this.db.exec('SELECT token FROM admin_sessions WHERE token=? AND expires>?',token,now).toArray().length)return new Response(null,{status:401});
      return new Response(null);
    }
    if(path==='/manage-list')return Response.json({rows:this.managed.list(),demo:!this.managed.stateInfo().released,source:'worker'});
    if(path==='/manage-save')return new Response(null,{status:this.managed.save(await req.json())?200:409});
    if(path==='/after-sheet-write'){if(this.pending)await this.pending;return Response.json(await this.read(true))}
    if(!['/refresh','/read'].includes(path))return new Response(null,{status:404});
    if(this.env.SHEET_ENDPOINT&&this.env.SHEET_SECRET)return Response.json(await this.read(path==='/refresh'));
    const {revision,released}=this.managed.stateInfo();
    const rows=this.managed.list().filter(row=>Boolean(row._example)===!released);
    return Response.json({items:cleanRows(rows),revision,verified:Date.now(),demo:!released});
  }
}
export async function snapshot(env,force=false){
  const stub=env.INVENTORY.get(env.INVENTORY.idFromName('warisan-numis'));
  return (await stub.fetch('https://internal/'+(force?'refresh':'read'))).json();
}

