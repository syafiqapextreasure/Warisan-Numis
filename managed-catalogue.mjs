import {demoItems} from './shop.mjs';
import {normalized,validated} from './catalog-fields.mjs';

export class ManagedCatalogue {
  constructor(state) {
    this.state=state;
    this.db=state.storage.sql;
    this.db.exec('CREATE TABLE IF NOT EXISTS managed_products(sku TEXT PRIMARY KEY, doc TEXT, version TEXT)');
    this.db.exec('CREATE TABLE IF NOT EXISTS managed_state(id INTEGER PRIMARY KEY, revision INTEGER, released INTEGER)');
    if (!this.db.exec('SELECT 1 FROM managed_state').toArray().length) {
      state.storage.transactionSync(()=>{
        for (const item of demoItems) {
          const row={...normalized({...item,title_ms:item.title,title_en:item.title,price_myr:item.price,qty:item.status==='AVAILABLE'?1:0,publication:'PUBLISHED'}),_example:true};
          this.db.exec('INSERT INTO managed_products VALUES(?,?,?)',row.sku,JSON.stringify(row),crypto.randomUUID());
        }
        this.db.exec('INSERT INTO managed_state VALUES(1,1,0)');
      });
    }
  }
  list() {
    return this.db.exec('SELECT doc,version FROM managed_products ORDER BY rowid').toArray().map(x=>({...JSON.parse(x.doc),_version:x.version}));
  }
  stateInfo(){return this.db.exec('SELECT revision,released FROM managed_state WHERE id=1').one()}
  save({row:input,originalSku,version}) {
    const row={...validated(input),_example:input._example===true};
    return this.state.storage.transactionSync(()=>{
      const prior=typeof originalSku==='string' && this.db.exec('SELECT version FROM managed_products WHERE sku=?',originalSku).toArray()[0];
      if ((originalSku!==null && (!prior || prior.version!==version)) ||
          (originalSku!==row.sku && this.db.exec('SELECT 1 FROM managed_products WHERE sku=?',row.sku).toArray().length)) return false;
      if(prior) this.db.exec('UPDATE managed_products SET sku=?,doc=?,version=? WHERE sku=?',row.sku,JSON.stringify(row),crypto.randomUUID(),originalSku);
      else this.db.exec('INSERT INTO managed_products VALUES(?,?,?)',row.sku,JSON.stringify(row),crypto.randomUUID());
      this.db.exec('UPDATE managed_state SET revision=revision+1,released=MAX(released,?) WHERE id=1',Number(!row._example && row.publication==='PUBLISHED'));
      return true;
    });
  }
}
