import {editorialArticleIntro, editorialFaq} from './editorial.mjs';
import {posts} from './editorial-content.mjs';
import {brandName as brand, brandLogo} from './layout.mjs';

const descriptions = {
  home: ['Terokai koleksi duit lama Malaysia di Warisan Vault Numismatic. Semak harga dalam RM, lawati muzium numismatik 3D dan ikuti sejarah wang Malaysia.', 'Explore Malaysian banknotes and coins at Warisan Vault Numismatic. Browse prices in MYR, walk through the 3D museum and discover Malaysia’s monetary history.'],
  koleksi: ['Semak katalog duit lama, syiling, wang kertas dan aksesori mengikut kategori, harga dalam RM dan status item.', 'Browse banknotes, coins and collecting accessories by category, price in MYR and item status.'],
  'arkib-terjual': ['Lihat item yang telah dijual dan harga terdahulu dalam arkib koleksi.', 'Explore the sold collection archive and earlier catalogue prices.'],
  sejarah: ['Ikuti garis masa sejarah wang Malaysia daripada syiling Kesultanan Melayu hingga ringgit moden.', 'Follow Malaysia’s monetary history from Malay sultanate coinage to the modern ringgit.'],
  blog: ['Baca panduan numismatik, kisah wang Malaysia dan catatan tentang gred serta penjagaan koleksi.', 'Read numismatic guides and stories about Malaysian currency, grading and caring for a collection.'],
  'tentang-kami': ['Kenali Warisan Vault Numismatic, katalog syiling dan wang kertas dengan muzium maya serta panduan numismatik Malaysia.', 'Meet Warisan Vault Numismatic and explore its Malaysian coin and banknote catalogue, virtual museum and collecting guides.'],
  'hubungi-kami': ['Hubungi Warisan Vault Numismatic untuk pertanyaan tentang item, keadaan dan penghantaran.', 'Contact Warisan Vault Numismatic about a catalogue item, its condition or delivery.'],
  'cara-membeli': ['Ketahui cara menyemak harga dan ketersediaan item serta membuat pertanyaan pembelian melalui WhatsApp.', 'Learn how to check the item price and availability and send a purchase enquiry on WhatsApp.'],
  penghantaran: ['Semak cara mengesahkan destinasi, kos dan kaedah penghantaran koleksi dengan penjual.', 'Learn how to confirm the destination, cost and delivery method for a collection item.'],
  pemulangan: ['Ketahui cara menghubungi penjual tentang keadaan koleksi atau masalah dengan item yang diterima.', 'Find out how to contact the seller about an item’s condition or a problem with a delivery.'],
  'soalan-lazim': ['Jawapan tentang harga, gred, foto, ketersediaan, pembelian melalui WhatsApp dan penghantaran koleksi.', 'Find answers about prices, grading, photos, availability, WhatsApp enquiries and delivery.']
};

export function pageDescription({page,en,slug,item}, title) {
  if (page === 'artikel') return editorialArticleIntro(slug,en);
  if (page === 'item' && item) return item.description || [item.title, item.grade, 'RM'+Number(item.price).toFixed(2), brand].filter(Boolean).join(' · ');
  if (page === 'kategori') return en ? 'Browse '+title.toLowerCase()+' in the '+brand+' catalogue. Check prices in MYR and current item status.' : 'Terokai '+title.toLowerCase()+' di '+brand+'. Semak harga dalam RM dan status setiap item.';
  return descriptions[page]?.[Number(en)] || title+' · '+brand;
}

export function structuredData(ctx, title, description) {
  const {origin,path,en,page,item,demo}=ctx;
  const url=origin+path, lang=en?'en':'ms';
  const publisher={'@id':origin+'/#organization'}, website={'@id':origin+'/#website'};
  const organization={...publisher,'@type':'Organization',name:brand,url:origin+'/',logo:{'@type':'ImageObject',url:origin+brandLogo},sameAs:[
    'https://www.instagram.com/warisanumistik/', 'https://www.facebook.com/profile.php?id=100091334702934',
    'https://www.carousell.com.my/u/wnhnotes89/', 'https://www.lazada.com.my/shop/warisan-numismatic-house'
  ]};
  const site={...website,'@type':'WebSite',name:brand,url:origin+'/',inLanguage:['ms','en'],publisher};
  const types={'soalan-lazim':'FAQPage','tentang-kami':'AboutPage','hubungi-kami':'ContactPage',koleksi:'CollectionPage',kategori:'CollectionPage','arkib-terjual':'CollectionPage'};
  const document={'@type':types[page]||'WebPage','@id':url+'#webpage',url,name:title,description,inLanguage:lang,isPartOf:website,publisher};
  const graph=[organization,site,document];
  if(page==='soalan-lazim') document.mainEntity=editorialFaq(en);
  if(page==='artikel'){
    const post=posts.find(entry=>entry.slug===ctx.slug);
    const image=post.videoId?'/media/vlog2-editorial.webp':'/media/ed-'+(post.hero||post.art)+'.webp';
    document.mainEntity={'@id':url+'#article'};
    document.breadcrumb={'@id':url+'#breadcrumb'};
    graph.push({...document.mainEntity,'@type':'BlogPosting',headline:title,description,image:origin+image,inLanguage:lang,url,mainEntityOfPage:{'@id':document['@id']},publisher});
    graph.push({...document.breadcrumb,'@type':'BreadcrumbList',itemListElement:[
      {'@type':'ListItem',position:1,name:'Blog',item:origin+'/'+lang+'/blog'},
      {'@type':'ListItem',position:2,name:title,item:url}
    ]});
  }
  if(page==='item' && item && !demo){
    const product={'@type':'Product','@id':url+'#product',sku:item.sku,name:item.title,description,image:new URL(item.image,origin).href,url};
    if(item.status==='AVAILABLE') product.offers={'@type':'Offer',priceCurrency:'MYR',price:item.price,availability:'https://schema.org/InStock',url,seller:publisher};
    document.mainEntity={'@id':product['@id']};
    graph.push(product);
  }
  return {'@context':'https://schema.org','@graph':graph};
}
