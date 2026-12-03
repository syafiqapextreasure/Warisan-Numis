import { imageSrcset, responsiveImageAttributes } from './responsive-images.mjs';

const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const demoItems = [
 {sku:'CONTOH-0001',title:'RM5 Malaysia',price:25,status:'AVAILABLE',grade:'Fine',category:'Duit Kertas',image:'/media/owner-rm5-front.webp',back:'/media/owner-rm5-back.webp',description:'Contoh wang kertas Malaysia.'},
 {sku:'CONTOH-0002',title:'RM10 Malaysia',price:18,status:'AVAILABLE',grade:'Fine',category:'Duit Kertas',image:'/media/note10.webp'},
 {sku:'CONTOH-0003',title:'Syiling Malaysia',price:12,status:'AVAILABLE',grade:'VF',category:'Syiling',image:'/media/coin.webp'},
 {sku:'CONTOH-0004',title:'Wang Dunia',price:30,status:'AVAILABLE',grade:'Fine',category:'Wang Dunia',image:'/media/world.webp'},
 {sku:'CONTOH-0005',title:'Buku Numismatik',price:45,status:'AVAILABLE',grade:'Baik',category:'Buku & Aksesori',image:'/media/book.webp'},
 {sku:'CONTOH-0006',title:'Album Wang',price:35,status:'AVAILABLE',grade:'Baik',category:'Buku & Aksesori',image:'/media/album.webp'},
 {sku:'CONTOH-0007',title:'RM50 Malaysia',price:70,status:'SOLD',grade:'Very Fine',category:'Duit Kertas',image:'/media/sold-2.webp'},
 {sku:'CONTOH-0008',title:'RM5 Malaysia',price:70,status:'SOLD',grade:'Fine',category:'Duit Kertas',image:'/media/sold-0.webp'},
 {sku:'CONTOH-0009',title:'RM10 Malaysia',price:120,status:'SOLD',grade:'Very Fine',category:'Duit Kertas',image:'/media/sold-1.webp'},
 {sku:'CONTOH-0010',title:'50 Sen Malaysia',price:25,status:'SOLD',grade:'Very Fine',category:'Syiling',image:'/media/sold-3.webp'},
 {sku:'CONTOH-0011',title:'20 Sen Malaysia',price:18,status:'SOLD',grade:'Fine',category:'Syiling',image:'/media/sold-4.webp'},
 {sku:'CONTOH-0012',title:'10 Sen Malaysia',price:12,status:'SOLD',grade:'Good Fine',category:'Syiling',image:'/media/sold-5.webp'}
];
const waIcon = '<svg class="shop-wa" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.4-.2-2.6.7.7-2.5-.3-.4A8 8 0 1 1 12 20Zm4.4-5.8c-.2-.1-1.4-.7-1.6-.7s-.4-.1-.5.2-.6.7-.7.8-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.3 0-.4.1-.5l.4-.5.2-.4c.1-.1 0-.3 0-.4L9.8 8c-.1-.4-.3-.4-.5-.4h-.4c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.2.9 2.4c.1.1 1.6 2.5 3.9 3.5 1.9.8 2.3.6 2.7.6s1.3-.5 1.4-1 .2-.9.2-1-.1-.2-.2-.2Z"/></svg>';
const money = x => Number.isFinite(Number(x)) ? 'RM'+Number(x).toFixed(2) : esc(x);
const catSlug = s => ({'Duit Kertas':'duit-kertas','Syiling':'syiling','Wang Dunia':'wang-dunia','Buku & Aksesori':'buku-aksesori'}[s] || String(s||'').toLowerCase().replace(/[^a-z0-9]+/g,'-'));
const labels = en => en ? {all:'All',notes:'Banknotes',coins:'Coins',world:'World money',access:'Books & accessories',collection:'Explore the collection',selected:'Featured collection',detail:'View details',buy:'Enquire via WhatsApp',sold:'Sold',reserved:'Reserved',available:'Available',sample:'Sample display',grade:'Seller grade',archive:'View sold archive'} : {all:'Semua',notes:'Duit Kertas',coins:'Syiling',world:'Wang Dunia',access:'Buku & Aksesori',collection:'Terokai Koleksi',selected:'Pilihan Koleksi',detail:'Lihat butiran',buy:'Beli melalui WhatsApp',sold:'Terjual',reserved:'Ditempah',available:'Tersedia',sample:'Paparan contoh',grade:'Gred penjual',archive:'Lihat Arkib Terjual'};
function heading(s){return `<h2 class="shop-heading"><img class="heading-flower" src="/media/hero-flower.webp" alt=""> ${s} <img class="heading-flower" src="/media/hero-flower.webp" alt=""></h2>`}
const shopListingSizes = '(max-width: 760px) 46vw, (max-width: 800px) 35vw, 27vw';
const shopFeaturedSizes = '(max-width: 600px) 94vw, (max-width: 800px) 46vw, 31vw';
const shopCategorySizes = '(max-width: 800px) 46vw, 23vw';
const shopProductSizes = '(max-width: 600px) 94vw, (max-width: 800px) 46vw, 56vw';
function sampleCaption(item, en) {
  if (item.image === '/media/owner-rm5-front.webp') return en ? 'Sample photograph' : 'Foto contoh';
  return en ? 'Sample illustration' : 'Ilustrasi contoh';
}
function card(i,en,demo,hidden=false,sizes=shopListingSizes){let l=labels(en),status=(i.status||'').toUpperCase(),statusLabel=status==='SOLD'?l.sold:status==='RESERVED'?l.reserved:status==='AVAILABLE'?l.available:(en?'Enquire':'Tanya');let base=en?'en':'ms';return `<article class="shop-card"${hidden?' hidden':''} data-category="${esc(i.category)}" data-status="${esc(status)}" data-grade="${esc(i.grade||'')}" data-price="${esc(i.price)}" data-search="${esc([i.title,i.sku,i.category,i.grade].join(' ').toLowerCase())}"><a href="/${base}/item/${encodeURIComponent(i.sku)}"><img src="${esc(i.image||'/media/note5.webp')}"${demo ? responsiveImageAttributes(i.image, sizes) : ''} alt="${esc(i.title)}" loading="lazy"></a>${demo?`<em>${sampleCaption(i,en)}</em>`:''}<div class="shop-card-body"><div class="shop-card-title"><h3><a href="/${base}/item/${encodeURIComponent(i.sku)}">${esc(i.title)}</a></h3><span class="shop-badge ${status.toLowerCase()}">${statusLabel}</span></div><p>${l.grade}: ${esc(i.grade||'—')}</p><strong class="shop-price">${status==='SOLD'?(en?'<small>Previous asking price</small> ':'<small>Harga terdahulu</small> '):''}${money(i.price)}</strong>${status==='AVAILABLE'?`<a class="shop-button" href="/${base}/beli/${encodeURIComponent(i.sku)}?price=${encodeURIComponent(i.price)}">${waIcon} &nbsp; ${l.buy}</a>`:''}<a class="shop-detail ${status==='SOLD'?'sold-details':''}" href="/${base}/item/${encodeURIComponent(i.sku)}">${l.detail} ›</a></div></article>`}
const categoryEmblems = {
  'cat-notes': '<rect x="2" y="5" width="20" height="14" rx="1.5"/><circle cx="12" cy="12" r="3.1"/><path d="M3 9a4 4 0 0 0 4-3m10 0a4 4 0 0 0 4 3M3 15a4 4 0 0 1 4 3m10 0a4 4 0 0 1 4-3"/>',
  'cat-coins': '<ellipse cx="12" cy="6.5" rx="9" ry="3.5"/><path d="M3 6.5v11c0 4.8 18 4.8 18 0v-11M3 10c0 4.8 18 4.8 18 0M3 14c0 4.8 18 4.8 18 0"/>',
  'cat-world': '<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M2.5 12h19M4.5 6.4c4 2.6 11 2.6 15 0M4.5 17.6c4-2.6 11-2.6 15 0"/>',
  'cat-accessories': '<path d="m2 8 10-5 10 5-10 5zm0 4 10 5 10-5M2 16l10 5 10-5"/>'
};
function categories(en){let l=labels(en),a=[['duit-kertas','cat-notes',l.notes],['syiling','cat-coins',l.coins],['wang-dunia','cat-world',l.world],['buku-aksesori','cat-accessories',l.access]];return `<div class="shop-categories">${a.map(([slug,img,title])=>`<a href="/${en?'en':'ms'}/kategori/${slug}"><img src="/media/${img}.webp"${responsiveImageAttributes('/media/'+img+'.webp', shopCategorySizes)} alt=""><strong><svg class="category-symbol" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round">${categoryEmblems[img]}</svg>${title} <span>›</span></strong></a>`).join('')}</div>`}
function home(ctx){let {en,items=[],demo}=ctx,l=labels(en),base=en?'en':'ms';let available=items.filter(i=>i.status==='AVAILABLE').slice(0,2),sold=items.find(i=>i.status==='SOLD'),featured=[...available,...(sold?[sold]:[])];if(featured.length<3)featured.push(...items.filter(i=>!featured.includes(i)).slice(0,3-featured.length));return `<section class="shop-home-hero"><div><h1>${en?'Step into history.':'Melangkah ke dalam sejarah.'}</h1><p>${en?'DISCOVER MALAYSIA’S MONETARY HERITAGE':'TEROKAI WARISAN WANG MALAYSIA'}</p><a class="shop-button" href="/${base}/galeri">${en?'ENTER GALLERY':'MASUK GALERI'}</a> <a class="shop-button outline" href="/${base}/koleksi">${en?'VIEW COLLECTION':'LIHAT KOLEKSI'}</a><small>${en?'SCROLL TO EXPLORE':'TATAL UNTUK MENEROKA'}<br>⌄</small></div></section><div class="shop-wrap">${heading(l.collection)}${categories(en)}${heading(l.selected)}<div class="shop-grid featured">${featured.map(i=>card(demo && i.sku==='CONTOH-0002'?{...i,image:'/media/home-note10.webp'}:i,en,demo,false,shopFeaturedSizes)).join('')||`<p>${en?'No items are currently displayed.':'Tiada item dipaparkan buat masa ini.'}</p>`}</div><p class="shop-note">${en?'Availability is confirmed by our team.':'Stok disahkan oleh pasukan kami.'}</p>${heading(en?'The evolution of Malaysian money':'Jejak Evolusi Wang Malaysia')}<div class="shop-era-grid">${(en?['Malay Sultanates','Colonial era','Japanese occupation','Bank Negara era','Today']:['Kesultanan Melayu','Zaman Kolonial','Pendudukan Jepun','Era Bank Negara','Kini']).map((name,j)=>`<a href="/${base}/sejarah#era-${['sultan','colonial','occupation','bank','current'][j]}"><img src="/media/era-${j}.webp"${responsiveImageAttributes('/media/era-'+j+'.webp', '(max-width: 700px) 46vw, 19vw')} alt=""><strong>${name}</strong></a>`).join('')}</div><div class="shop-history"><a class="shop-button" href="/${base}/sejarah">${en?'EXPLORE HISTORY':'TEROKAI SEJARAH'}</a></div><a class="shop-blog-banner" href="/${base}/blog"><img src="/media/blog-banner.webp"${responsiveImageAttributes('/media/blog-banner.webp', '(max-width: 600px) 38vw, 52vw')} alt=""><span><strong>${en?'Every note has a story.':'Setiap wang, sebuah cerita.'}</strong><b>${en?'READ THE BLOG':'BACA BLOG'} →</b></span></a></div>`}
function listing(page, ctx) {
  const { en, items = [], demo } = ctx;
  const l = labels(en), t = (ms, english) => en ? english : ms;
  const base = en ? 'en' : 'ms';
  const sold = page === 'arkib-terjual', category = page === 'kategori';
  const listingSizes = category ? '46vw' : sold ? '(max-width: 800px) 46vw, 31vw' : shopListingSizes;
  const collections = [
    ['Duit Kertas', l.notes, t('Duit Kertas Malaysia', 'Malaysian banknotes')],
    ['Syiling', l.coins, t('Syiling Malaysia', 'Malaysian coins')],
    ['Wang Dunia', l.world, l.world],
    ['Buku & Aksesori', l.access, l.access]
  ];
  const slug = ctx.slug === 'duit-kertas-malaysia' ? 'duit-kertas' : ctx.slug;
  const collection = category && collections.find(([key]) => catSlug(key) === slug);
  const initialCategory = collection ? collection[0] : '';
  const heroTitle = sold
    ? t('Arkib terjual', 'Sold archive')
    : category
      ? collection?.[2] ?? t('Koleksi', 'Collection')
      : t('Temui koleksi pilihan anda.', 'Find your collection.');
  const intro = sold
    ? t('Paparan rujukan. Item di sini tidak lagi tersedia.', 'A reference archive. These items are no longer available.')
    : category && t('Jejak sejarah melalui setiap helaian.', 'A story in every note.');
  const list = items.filter((item) => (item.status === 'SOLD') === sold);
  const grades = [...new Set(list.map((item) => item.grade).filter(Boolean))];
  const choices = [['', l.all], ...collections];
  const itemCount = list.filter((item) => !initialCategory || item.category === initialCategory).length;
  const countTemplate = t('{n} item ditemui', '{n} items found');
  const emptyText = t('Tiada item ditemui. Cuba carian lain.', 'No items found. Try another search.');
  const refineIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16M8 4v4m8 2v4m-6 2v4"/></svg>';
  const searchIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/></svg>';
  const searchLabel = t('Cari koleksi', 'Search collection');
  const filterLabel = t('Tapis Koleksi', 'Filter collection');
  const resultLabel = t('Hasil koleksi', 'Collection results');

  return `
    <section class="shop-list-hero ${sold ? 'sold-hero' : category ? 'category-hero' : ''}">
      <div><p>${t('KOLEKSI WARISAN NUMIS','WARISAN NUMIS COLLECTION')}</p><h1>${heroTitle}</h1>${intro ? `<p>${intro}</p>` : ''}</div>
    </section>
    <div class="shop-wrap shop-collection ${sold ? 'sold-list' : category ? 'category-list' : ''}" data-initial-category="${esc(initialCategory)}" data-count-label="${countTemplate}" data-count-one="${t('1 item ditemui', '1 item found')}">
      <div class="shop-searchbar" hidden>
        <label class="shop-search" for="shop-search">${searchIcon}
          <input id="shop-search" type="search" placeholder="${t('Cari wang atau SKU', 'Search money or SKU')}" aria-label="${searchLabel}" aria-controls="shop-results">
        </label>
        <div class="shop-chips" role="group" aria-label="${t('Tapis mengikut kategori', 'Filter by category')}">
          ${choices.map(([value, label]) => `<button type="button" data-filter="${esc(value)}" aria-pressed="${value === initialCategory}" aria-controls="shop-results">${label}</button>`).join('')}
        </div>
      </div>
      <div class="shop-list-layout">
        <details class="shop-filters" open hidden>
          <summary>${refineIcon}<span>${filterLabel}</span></summary>
          <div class="shop-filter-fields">
            <label for="shop-category">${t('Kategori', 'Category')}
              <select id="shop-category" aria-controls="shop-results">
                ${choices.map(([value, label]) => `<option value="${esc(value)}"${value === initialCategory ? ' selected' : ''}>${label}</option>`).join('')}
              </select>
            </label>
            <label for="shop-grade">${l.grade}
              <select id="shop-grade" aria-controls="shop-results"><option value="">${l.all}</option>${grades.map((grade) => `<option>${esc(grade)}</option>`).join('')}</select>
            </label>
            <label for="shop-max">${t('Harga maksimum (RM)', 'Maximum price (RM)')}
              <input id="shop-max" type="number" min="0" step=".01" inputmode="decimal" placeholder="${t('Semua harga', 'Any price')}" aria-controls="shop-results">
            </label>
            <button id="shop-reset" type="button">${t('Tetapkan semula', 'Reset filters')}</button>
          </div>
        </details>
        <section class="shop-results-section" aria-label="${resultLabel}">
          <div class="shop-results">
            <span id="shop-count" role="status" aria-live="polite" aria-atomic="true">${itemCount === 1 ? t('1 item ditemui', '1 item found') : countTemplate.replace('{n}',itemCount)}</span>
            <label for="shop-sort" hidden>${t('Susun', 'Sort')}
              <select id="shop-sort" aria-controls="shop-results">
                <option value="default">${t('Terbaharu', 'Newest')}</option>
                <option value="low">${t('Harga: rendah ke tinggi', 'Price: low to high')}</option>
                <option value="high">${t('Harga: tinggi ke rendah', 'Price: high to low')}</option>
              </select>
            </label>
          </div>
          <div class="shop-grid" id="shop-results">${list.map((item) => card(item, en, demo, initialCategory && item.category !== initialCategory, listingSizes)).join('')}</div>
          <p id="shop-empty" ${itemCount ? 'hidden' : ''}>${emptyText}</p>
          <p class="shop-archive"><a href="/${base}/${sold ? 'koleksi' : 'arkib-terjual'}">${sold ? t('Lihat Koleksi', 'View collection') : l.archive} ›</a></p>
        </section>
      </div>
      ${category ? `<a class="shop-blog-banner" href="/${base}/blog"><img src="/media/category-banner.webp"${responsiveImageAttributes('/media/category-banner.webp', '(max-width: 600px) 38vw, 52vw')} alt=""><span><strong>${t('Kenali gred sebelum memilih.', 'Understand grades before choosing.')}</strong><b>${t('BACA PANDUAN', 'READ THE GUIDE')} →</b></span></a>${heading(t('Kategori Berkaitan','Related categories'))}${categories(en)}`
        : sold ? `<a class="shop-blog-banner" href="/${base}/koleksi"><img src="/media/category-banner.webp"${responsiveImageAttributes('/media/category-banner.webp', '(max-width: 600px) 38vw, 52vw')} alt=""><span><strong>${t('Masih mencari koleksi pilihan?', 'Still looking for a collection?')}</strong><b>${t('LIHAT KOLEKSI TERSEDIA','VIEW AVAILABLE COLLECTION')} →</b></span></a>${heading(t('Pilihan Lain Yang Masih Tersedia','Other available collections'))}<div class="shop-grid featured">${items.filter((item) => item.status === 'AVAILABLE').slice(0,2).map((item) => card(item,en,demo,false,shopFeaturedSizes)).join('')}</div>` : ''}
      <p class="shop-note">${t('Stok dan penghantaran disahkan melalui WhatsApp.', 'Stock and delivery are confirmed through WhatsApp.')}</p>
    </div>
    <script>${activateCollectionFilters.toString()};activateCollectionFilters();</script>`;
}

function activateCollectionFilters() {
  const collection = document.querySelector('.shop-collection');
  const searchbar = collection.querySelector('.shop-searchbar');
  const refinements = collection.querySelector('.shop-filters');
  const query = collection.querySelector('#shop-search');
  const category = collection.querySelector('#shop-category');
  const grade = collection.querySelector('#shop-grade');
  const maxPrice = collection.querySelector('#shop-max');
  const sort = collection.querySelector('#shop-sort');
  const grid = collection.querySelector('#shop-results');
  const count = collection.querySelector('#shop-count');
  const empty = collection.querySelector('#shop-empty');
  const chips = [...collection.querySelectorAll('[data-filter]')];
  const cards = [...grid.children];
  query.value = new URL(location.href).searchParams.get('q') || '';
  refinements.open = !matchMedia('(max-width: 760px)').matches;

  function update() {
    const term = query.value.toLowerCase().trim();
    const price = maxPrice.validity.valid ? maxPrice.valueAsNumber : NaN;
    let matches = 0;
    for (const card of cards) {
      const show = card.dataset.search.includes(term)
        && (!category.value || card.dataset.category === category.value)
        && (!grade.value || card.dataset.grade === grade.value)
        && (Number.isNaN(price) || Number(card.dataset.price) <= price);
      card.hidden = !show;
      matches += Number(show);
    }
    const message = matches === 1 ? collection.dataset.countOne : collection.dataset.countLabel.replace('{n}', matches);
    if (count.textContent !== message) count.textContent = message;
    empty.hidden = matches > 0;
    for (const chip of chips) chip.setAttribute('aria-pressed', String(chip.dataset.filter === category.value));
  }

  function setOrder() {
    const ordered = [...cards];
    if (sort.value !== 'default') {
      const direction = sort.value === 'low' ? 1 : -1;
      ordered.sort((a, b) => (Number(a.dataset.price) - Number(b.dataset.price)) * direction);
    }
    grid.append(...ordered);
  }

  function syncSearchUrl() {
    const url = new URL(location.href);
    if (query.value.trim()) url.searchParams.set('q', query.value);
    else url.searchParams.delete('q');
    history.replaceState(null, '', url);
  }

  query.addEventListener('input', () => {
    syncSearchUrl();
    update();
  });
  category.addEventListener('change', update);
  grade.addEventListener('change', update);
  maxPrice.addEventListener('input', update);
  sort.addEventListener('change', setOrder);
  for (const chip of chips) {
    chip.addEventListener('click', () => {
      category.value = chip.dataset.filter;
      update();
    });
  }
  collection.querySelector('#shop-reset').addEventListener('click', () => {
    query.value = '';
    category.value = collection.dataset.initialCategory;
    grade.value = '';
    maxPrice.value = '';
    sort.value = 'default';
    syncSearchUrl();
    setOrder();
    update();
  });
  update();
  searchbar.hidden = false;
  refinements.hidden = false;
  sort.closest('label').hidden = false;
}
function product(ctx){let {en,item:i,items=[],demo}=ctx,l=labels(en),base=en?'en':'ms';if(!i)return `<div class="shop-wrap"><h1>${en?'Item not found':'Item tidak ditemui'}</h1><a href="/${base}/koleksi">${l.collection} →</a></div>`;let status=(i.status||'').toUpperCase();return `<section class="shop-product-hero"><h2>${en?'Collection details':'Butiran Koleksi'}</h2><p>${en?'OLD MONEY, OUR SHARED HISTORY':'DUIT LAMA, SEJARAH WARISAN KITA'}</p></section><div class="shop-wrap"><p class="shop-breadcrumb"><a href="/${base}">${en?'Home':'Utama'}</a> / <a href="/${base}/koleksi">${en?'Collection':'Koleksi'}</a> / ${esc(i.title)}</p><div class="shop-product"><div><div class="shop-main-image"><img id="shop-product-image" src="${esc(i.image||'/media/note5.webp')}"${demo ? responsiveImageAttributes(i.image, shopProductSizes) : ''} alt="${esc(i.title)}">${demo?`<em>${sampleCaption(i,en)}</em>`:''}</div><div class="shop-thumbs"><button data-image="${esc(i.image||'/media/note5.webp')}"${demo ? ` data-image-srcset="${imageSrcset(i.image)}"` : ''}>${en?'Front':'Hadapan'}</button>${i.back?`<button data-image="${esc(i.back)}"${demo ? ` data-image-srcset="${imageSrcset(i.back)}"` : ''}>${en?'Back':'Belakang'}</button>`:''}</div></div><div><h1>${esc(i.title)}</h1><p>SKU: ${esc(i.sku)} &nbsp; <span class="shop-badge ${status.toLowerCase()}">${status==='SOLD'?l.sold:status==='RESERVED'?l.reserved:status==='AVAILABLE'?l.available:(en?'Enquire':'Tanya')}</span></p><strong class="shop-product-price">${money(i.price)}</strong><p>${esc(i.grade||'—')} · ${l.grade}</p>${status==='AVAILABLE'?`<a class="shop-button wide" href="/${base}/beli/${encodeURIComponent(i.sku)}?price=${encodeURIComponent(i.price)}">${waIcon} &nbsp; ${l.buy}</a>`:`<p>${status==='SOLD'?(en?'Previous asking price':'Harga terdahulu'):(en?'Availability requires confirmation.':'Ketersediaan perlu disahkan.')}</p>`}<p class="shop-confirm">${en?'Availability and delivery costs are confirmed by our team. Opening WhatsApp does not reserve an item.':'Ketersediaan dan kos penghantaran disahkan oleh pasukan kami. Membuka WhatsApp tidak menempah item.'}</p></div></div>${heading(en?'Collection details':'Butiran Koleksi')}<div class="shop-spec"><div><p><b>SKU</b> ${esc(i.sku)}</p><p><b>${en?'Category':'Jenis'}</b> ${esc(i.category)}</p><p><b>${en?'Grade':'Gred'}</b> ${esc(i.grade||'—')}</p><p><b>${l.grade}</b> ${en?'Assessed by seller':'Dinilai oleh penjual'}</p></div><div><h3>${en?'Condition':'Keadaan & kecacatan'}</h3><p>${esc(i.description||(en?'Please review the photos and enquire for details.':'Sila rujuk foto dan hubungi kami untuk butiran.'))}</p></div></div>${[[en?'Photos and condition':'Foto & keadaan item',en?'Please examine the item photos carefully.':'Sila teliti foto item.'],[en?'Delivery':'Penghantaran',en?'Delivery is confirmed when you enquire.':'Penghantaran disahkan apabila anda bertanya.'],[en?'How to buy':'Cara membeli',en?'Send an enquiry; our team will confirm availability.':'Hantar pertanyaan; pasukan kami akan mengesahkan ketersediaan.']].map(([a,b])=>`<details class="shop-accordion"><summary>${a}</summary><p>${b}</p></details>`).join('')}${heading(en?'Related collection':'Koleksi Berkaitan')}<div class="shop-grid featured">${items.filter(x=>x.sku!==i.sku&&x.status!=='SOLD').slice(0,3).map(x=>card(x,en,demo,false,shopFeaturedSizes)).join('')}</div></div><script>const productImage = document.querySelector('#shop-product-image');
for (const button of document.querySelectorAll('[data-image]')) {
  button.addEventListener('click', () => {
    const srcset = button.dataset.imageSrcset;
    if (srcset) {
      productImage.sizes = '${shopProductSizes}';
      productImage.srcset = srcset;
    } else {
      productImage.removeAttribute('srcset');
      productImage.removeAttribute('sizes');
    }
    productImage.src = button.dataset.image;
  });
}</script>`}
export function shop(page,ctx={}){return page==='home'?home(ctx):page==='item'?product(ctx):listing(page,ctx)}
