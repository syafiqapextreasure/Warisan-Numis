/* Bound to the private spreadsheet. Set SHEET_ID, SHEET_SECRET and WORKER_ORIGIN in Script Properties. */
function properties_(){return PropertiesService.getScriptProperties()}
function mac_(s) {
  return Utilities.computeHmacSha256Signature(s, properties_().getProperty('SHEET_SECRET')).map(function(b){return ('0'+((b+256)%256).toString(16)).slice(-2)}).join('');
}
function respond_(body){return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON)}
function doPost(e) {
  var input=JSON.parse(e.postData.contents), ts=String(input.ts);
  if(!/^\d{13}$/.test(ts)||Math.abs(Date.now()-Number(ts))>90000||mac_('read:'+ts)!==input.mac) return respond_({error:'Unauthorized'});
  var sheet=SpreadsheetApp.openById(properties_().getProperty('SHEET_ID')).getSheetByName('Products');
  var data=sheet.getDataRange().getValues(), headers=data.shift().map(String);
  var fields='sku title_ms title_en price_myr status qty publication image back category grade description description_en country year denomination variant grade_basis certification condition catalogue_ref'.split(' ');
  if(!['sku','title_ms','price_myr','status','qty','publication','image'].every(function(k){return headers.indexOf(k)>=0})) return respond_({error:'Invalid headers'});
  var rows=data.filter(function(row){return row[headers.indexOf('publication')]==='PUBLISHED'}).map(function(row){
    var item={};fields.forEach(function(k){var ix=headers.indexOf(k);if(ix>=0)item[k]=row[ix]});return item;
  });
  return respond_({rows:rows});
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

