import {imageSrcset} from '../responsive-images.mjs';

// BNM coin-series diameters in millimetres. One hall unit is one metre.
const earlierSen={5:16.25,10:19.40,20:23.59,50:27.76};
const currentSen={5:17.78,10:18.80,20:20.60,50:22.65};
export function specimenType(item) {
  if(item.category==='Syiling'){
    const words=[item.denomination,item.title,item.title_en].join(' ');
    const sen=words.match(/\b(5|10|20|50)\s*sen\b/i)?.[1];
    const series=(Number(item.year)>=2012 || item.image==='/media/coin.webp')?currentSen:earlierSen;
    const measured=Number(item.diameter_mm);
    const diameterMm=measured>0&&measured<1000?measured:series[sen]||(item.image==='/media/coin.webp'?22.65:24);
    return {kind:'coin',diameterMm};
  }
  const names=[item.title,item.title_en].join(' ');
  if(/\b(album|binder)\b/i.test(names))return {kind:'album'};
  if(/\b(buku|book|catalogue|catalog|katalog|handbook)\b/i.test(names))return {kind:'book'};
  return {kind:'print'};
}
export function museumProduct(item, en, demo, unverified) {
  const status = unverified && item.status === 'AVAILABLE' ? 'UNKNOWN' : item.status;
  return {
    ...specimenType(item), back:item.back||'', sku: item.sku, title: en ? item.title_en || item.title : item.title,
    description: en ? item.description_en || item.description || '' : item.description || '',
    grade: item.grade || '', price: item.price, status, image: item.image, demo,
    texture: imageSrcset(item.image) ? item.image.replace('/media/', '/media/medium/') : item.image
  };
}

// Placement chooses actual records. A photographed object and its label always travel together.
export function arrangeMuseum(items) {
  const notes=items.filter(i=>i.category==='Duit Kertas');
  const coins=items.filter(i=>i.category==='Syiling');
  const other=items.filter(i=>!['Duit Kertas','Syiling'].includes(i.category));
  const currentFirst=list=>[...list.filter(i=>i.status!=='SOLD'), ...list.filter(i=>i.status==='SOLD')];
  return {
    notes:currentFirst(notes).slice(0,3), coins:currentFirst(coins).slice(0,3),
    world:currentFirst(other).slice(0,3), archive:items.filter(i=>i.status==='SOLD').slice(0,8)
  };
}
