export const fields = 'sku title_ms title_en price_myr status qty publication image back category grade description description_en country year denomination variant grade_basis certification condition catalogue_ref diameter_mm'.split(' ');
export const uploadPath = /^\/product-media\/[a-f0-9-]{36}\.(?:jpg|png|webp)$/;
export function validImage(value) {
  if (/^\/media\/[\w.-]+$/.test(value) || uploadPath.test(value)) return true;
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password; }
  catch { return false; }
}
export function normalized(row) {
  return Object.fromEntries(fields.map(key=>[key,String(row[key] ?? '').trim()]));
}
export function validated(input) {
  if (!input || typeof input !== 'object') throw Error('Invalid product.');
  const row = normalized(input);
  if (!/^[\w.-]{1,96}$/.test(row.sku) || ['.','..'].includes(row.sku)) throw Error('Use a SKU of 1–96 letters, digits, dots, dashes or underscores.');
  if (fields.some(k=>row[k].length>(['description','description_en','condition'].includes(k)?6000:2048))) throw Error('A field exceeds the length limit.');
  if (!['PUBLISHED','DRAFT','ARCHIVED'].includes(row.publication) || !['AVAILABLE','RESERVED','SOLD'].includes(row.status)) throw Error('Choose a valid visibility and stock status.');
  if (row.image && !validImage(row.image) || row.back && !validImage(row.back)) throw Error('Use an uploaded image, a site media path, or an HTTPS image URL.');
  if (row.price_myr && !/^\d{1,9}(?:\.\d{1,2})?$/.test(row.price_myr) || row.qty && !/^\d{1,8}$/.test(row.qty)) throw Error('Check price and quantity.');
  if (row.publication==='PUBLISHED' && (!row.title_ms || !row.image || Number(row.price_myr)<=0 || (row.status==='AVAILABLE' && Number(row.qty)<1))) throw Error('A visible item needs a Malay title, front photo and price. Available items need a positive quantity.');
  if(row.diameter_mm && (!/^\d{1,3}(?:\.\d{1,3})?$/.test(row.diameter_mm)||Number(row.diameter_mm)<=0))throw Error('Enter a positive coin diameter in millimetres.');
  return row;
}
export async function digest(value) {
  const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));
  return Array.from(new Uint8Array(hash),v=>v.toString(16).padStart(2,'0')).join('');
}
