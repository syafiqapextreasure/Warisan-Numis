import {imageSrcset} from '../responsive-images.mjs';

export function museumProduct(item, en, demo, unverified) {
  const status = unverified && item.status === 'AVAILABLE' ? 'UNKNOWN' : item.status;
  return {
    sku: item.sku, title: en ? item.title_en || item.title : item.title,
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
