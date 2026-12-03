/* Bound to the private spreadsheet. Set SHEET_ID, SHEET_SECRET and WORKER_ORIGIN in Script Properties. */
function properties_(){return PropertiesService.getScriptProperties()}
function mac_(s) {
  return Utilities.computeHmacSha256Signature(s, properties_().getProperty('SHEET_SECRET')).map(function(b){return ('0'+((b+256)%256).toString(16)).slice(-2)}).join('');
}
function respond_(body){return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON)}
var inventoryFields_='sku title_ms title_en price_myr status qty publication image back category grade description description_en country year denomination variant grade_basis certification condition catalogue_ref diameter_mm'.split(' ');
function doPost(e) {
  var input=JSON.parse(e.postData.contents),ts=String(input.ts),action=input.action||'read';
  if(['read','admin-list','admin-save'].indexOf(action)<0)return respond_({error:'Unknown action'});
  var message=action==='read'?'read:'+ts:action+':'+ts+':'+String(input.payload);
  if(!/^\d{13}$/.test(ts)||Math.abs(Date.now()-Number(ts))>90000||mac_(message)!==input.mac)return respond_({error:'Unauthorized'});
  var lock=LockService.getScriptLock();
  lock.waitLock(12000);
  try {
    var sheet=SpreadsheetApp.openById(properties_().getProperty('SHEET_ID')).getSheetByName('Products');
    var data=sheet.getDataRange().getValues(),headers=data.shift().map(String);
    var needed=action==='read'?['sku','title_ms','price_myr','status','qty','publication','image']:inventoryFields_.filter(function(k){return k!=='diameter_mm'});
    if(!needed.every(function(k){return headers.indexOf(k)>=0}))return respond_({adminVersion:1,error:'The Products tab is missing required column headers.'});
    var rows=data.map(function(values){
      var row={};inventoryFields_.forEach(function(k){var ix=headers.indexOf(k);if(ix>=0)row[k]=String(values[ix]).trim()});return row;
    });
    if(action==='read')return respond_({rows:rows.filter(function(row){return row.publication==='PUBLISHED'})});
    if(action==='admin-list')return respond_({adminVersion:1,rows:rows.filter(function(row){return row.sku})});
    var edit=JSON.parse(input.payload),prior=-1;
    if(edit.originalSku!==null){
      var matches=rows.reduce(function(arr,r,ix){if(r.sku===edit.originalSku)arr.push(ix);return arr},[]);
      if(matches.length!==1)return respond_({adminVersion:1,conflict:true});
      prior=matches[0];
      if(!edit.expected||!inventoryFields_.every(function(k){return (rows[prior][k]||'')===(edit.expected[k]||'')}))return respond_({adminVersion:1,conflict:true});
    }
    if(rows.some(function(r,i){return i!==prior&&r.sku===edit.row.sku}))return respond_({adminVersion:1,conflict:true});
    if(edit.row.diameter_mm && headers.indexOf('diameter_mm')<0){sheet.getRange(1,headers.length+1).setValue('diameter_mm');headers.push('diameter_mm')}
    var range=sheet.getRange(prior<0?sheet.getLastRow()+1:prior+2,1,1,headers.length);
    var formulas=range.getFormulas()[0];
    var values=headers.map(function(k,i){
      if(inventoryFields_.indexOf(k)<0 || (prior>=0&&rows[prior][k]===edit.row[k]))return formulas[i]||(prior>=0&&data[prior][i]!=null?data[prior][i]:'');
      var v=String(edit.row[k]||'');
      if(v!==''&&(k==='price_myr'||k==='qty'))return Number(v);
      return v.charAt(0)==='='?"'"+v:v;
    });
    range.setValues([values]);SpreadsheetApp.flush();
    return respond_({adminVersion:1,ok:true});
  } finally {lock.releaseLock()}
}
function notifyWorker(e) {
  if(e && e.range && e.range.getSheet().getName()!=='Products')return;
  var ts=String(Date.now()), origin=properties_().getProperty('WORKER_ORIGIN').replace(/\/$/,'');
  UrlFetchApp.fetch(origin+'/api/inventory/refresh',{method:'post',contentType:'application/json',payload:JSON.stringify({ts:ts,mac:mac_('refresh:'+ts)})});
}
function installInventoryTriggers(){
  var book=SpreadsheetApp.openById(properties_().getProperty('SHEET_ID'));
  ScriptApp.getProjectTriggers().filter(function(t){return t.getHandlerFunction()==='notifyWorker'}).forEach(function(t){ScriptApp.deleteTrigger(t)});
  ScriptApp.newTrigger('notifyWorker').forSpreadsheet(book).onEdit().create();
  ScriptApp.newTrigger('notifyWorker').forSpreadsheet(book).onChange().create();
}

