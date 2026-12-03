import { bnm, channels, posts } from './editorial-content.mjs';
import { imageSrcset, responsiveImageAttributes } from './responsive-images.mjs';

const titles = {
  blog: ['Setiap wang, sebuah cerita.', 'Every note has a story.'],
  galeri: ['Galeri Warisan Numis', 'Warisan Numis Gallery'],
  sejarah: ['Jejak Evolusi Wang Malaysia', 'The Evolution of Malaysian Money'],
  'tentang-kami': ['Menjaga cerita di sebalik setiap wang.', 'Preserving the story behind every note.'],
  'cara-membeli': ['Cara Membeli', 'How to Buy'],
  penghantaran: ['Penghantaran Koleksi', 'Collection Delivery'],
  pemulangan: ['Pemulangan & Pertanyaan Item', 'Returns & Item Enquiries'],
  'soalan-lazim': ['Soalan Lazim', 'Frequently Asked Questions'],
  'hubungi-kami': ['Mari berbual tentang koleksi.', 'Let’s talk about collecting.'],
  privasi: ['Privasi', 'Privacy'],
  terma: ['Terma Penggunaan & Pembelian', 'Terms of Use & Purchase']
};

const intro = {
  blog: ['Kisah, panduan dan vlog dari dunia numismatik.', 'Stories, guides and videos from the world of numismatics.'],
  galeri: ['Terokai sejarah wang melalui ruang pameran maya.', 'Explore the history of money through a virtual exhibition.'],
  sejarah: ['Satu perjalanan melalui zaman, pengeluar dan reka bentuk.', 'A journey through eras, issuers and designs.'],
  'cara-membeli': ['Pilih koleksi. Semak butiran. Hubungi kami.', 'Choose an item. Check the details. Get in touch.'],
  penghantaran: ['Semak butiran penghantaran sebelum membuat bayaran.', 'Check delivery details before paying.'],
  pemulangan: ['Semak keadaan atau beritahu kami jika ada masalah dengan item.', 'Check the condition or tell us if there is an issue with an item.'],
  'soalan-lazim': ['Jawapan untuk membantu anda membeli koleksi.', 'Answers to help you buy with confidence.'],
  privasi: ['Cara maklumat anda mungkin digunakan semasa berhubung dengan Warisan Numis.', 'How information may be used when you contact Warisan Numis.'],
  terma: ['Maklumat tentang paparan koleksi dan pertanyaan pembelian.', 'Information on collection listings and purchase enquiries.']
};

const art = {
  blog: 'blog', sejarah: 'history', 'tentang-kami': 'about', 'cara-membeli': 'buy',
  penghantaran: 'delivery', pemulangan: 'returns', 'soalan-lazim': 'faq', privasi: 'privacy', terma: 'terms'
};

const img = (name) => '/media/ed-' + name + '.webp';
const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]
));
const photo = (name, attrs = '', sizes = '94vw') => {
  const path = img(name);
  return `<img src="${path}"${responsiveImageAttributes(path, sizes)} alt="" ${attrs}>`;
};
const editorialCardSizes = '(max-width: 760px) 46vw, 31vw';
const editorialHalfSizes = '(max-width: 450px) 94vw, 46vw';
const editorialTimelineSizes = '(max-width: 450px) 94vw, 44vw';
function heroArt(name) {
  const path = img(name);
  const small = imageSrcset(path) ? `url('/media/small/ed-${name}.webp')` : `url('${path}')`;
  return ` style="--ed-image-native:url('${path}');--ed-image-phone:${small}"`;
}
const btn = (href, label, strong = false) => `<a class="ed-btn${strong ? ' ed-gold' : ''}" href="${esc(href)}">${label}</a>`;
const panel = (inner, extra = '') => `<div class="ed-panel ${extra}">${inner}</div>`;
const details = (title, text, open = false) => `<details${open ? ' open' : ''}><summary>${title}</summary><p>${text}</p></details>`;
const motif = (title) => `<h2 class="ed-rule">${title}</h2>`;
const symbols = {
  note: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 9h1m10 6h1"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  parcel: '<path d="m3 7 9-4 9 4v10l-9 4-9-4zm0 0 9 4 9-4m-9 4v10m-4.5-16 9 4v4"/>',
  chat: '<path d="M20 11a8 8 0 0 1-8 8H5l1.2-3.6A8 8 0 1 1 20 11Z"/><path d="M8 11h8"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  book: '<path d="M12 6v14m0-14C8 3 5 3 3 4v14c3-1 6 0 9 2 3-2 6-3 9-2V4c-2-1-5-1-9 2Z"/>',
  search: '<circle cx="10" cy="10" r="5.5"/><path d="m14 14 5 5"/>',
  camera: '<rect x="3" y="6" width="18" height="13" rx="2"/><circle cx="12" cy="12.5" r="3"/><path d="m8 6 2-3h4l2 3"/>'
};
const icon = (name) => `<svg class="ed-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>`;

export function hasArticle(slug) {
  return posts.some((post) => post.slug === slug);
}

export function editorialTitle(page, { en, slug } = {}) {
  const label = page === 'artikel' ? posts.find((post) => post.slug === slug)?.title : titles[page === 'sejarah-wang' ? 'sejarah' : page];
  return label?.[en ? 1 : 0] ?? (en ? 'Article unavailable' : 'Artikel tidak tersedia');
}

export function editorial(page, { en = false, slug, whatsapp } = {}) {
  if (page === 'sejarah-wang') page = 'sejarah';
  const loc = en ? 1 : 0;
  const t = (ms, english) => en ? english : ms;
  const path = (route) => `/${en ? 'en' : 'ms'}/${route}`;
  const link = (route, label, strong) => btn(path(route), label, strong);
  const read = t('Baca Artikel', 'Read article');
  const collection = () => link('koleksi', t('Lihat Koleksi', 'View collection'), true);
  const contact = () => link('hubungi-kami', t('Hubungi Kami', 'Contact us'), true);
  const chat = (label = t('Tanya melalui WhatsApp', 'Ask on WhatsApp')) => whatsapp
    ? btn(whatsapp, label, true) : link('hubungi-kami#saluran', t('Lihat Saluran Hubungan', 'View contact channels'), true);
  const title = editorialTitle(page, { en, slug });
  const hero = (label = title, desc = intro[page]?.[loc], extra = '') => `<header class="ed-hero ${extra}"${art[page] ? heroArt(art[page]) : ''}><div class="ed-hero-copy">${page === 'blog' ? `<p class="ed-kicker">${t('Jurnal Warisan Numis', 'Warisan Numis journal')}</p>` : ''}<h1>${label}</h1>${desc ? `<p>${desc}</p>` : ''}${['privasi', 'terma'].includes(page) ? `<span class="ed-draft">${t('Draf untuk semakan pemilik', 'Draft for owner review')}</span>` : ''}</div></header>`;
  const callout = (label, text, actions, image = 'portrait') => `<section class="ed-callout ed-panel">${photo(image, 'loading="lazy"', editorialHalfSizes)}<div><h2>${label}</h2>${text ? `<p>${text}</p>` : ''}<div class="ed-actions">${actions}</div></div></section>`;
  const channelLinks = () => `<div class="ed-actions ed-channels" id="saluran">${channels.map(([label, href]) => btn(href, label)).join('')}</div>`;
  const categories = {
    guide: t('Panduan Koleksi', 'Collector guides'),
    history: t('Sejarah Wang', 'Money history'),
    video: t('Video', 'Video')
  };
  const postCard = (post) => {
    const href = post.href ?? path('blog/' + post.slug);
    const label = post.title[loc];
    return `<article class="ed-card ed-panel" data-entry data-kind="${post.kind}"><a class="ed-card-image" href="${href}" aria-label="${label}">${photo(post.art, 'loading="lazy"', editorialCardSizes)}</a><div><p class="ed-kicker">${categories[post.kind] ?? t('Galeri', 'Gallery')}</p><h3><a href="${href}">${label}</a></h3><a class="ed-textlink" href="${href}">${post.href ? t('Lihat Galeri', 'View gallery') : read} <span aria-hidden="true">›</span></a></div></article>`;
  };
  const filter = (placeholder, options) => `<div class="ed-filter" hidden><label class="ed-search">${icon('search')}<input type="search" data-ed-search placeholder="${placeholder}" aria-label="${placeholder}"></label><div class="ed-actions" role="group" aria-label="${t('Tapis mengikut topik', 'Filter by topic')}">${[['all', t('Semua', 'All')], ...options].map(([key, label]) => `<button type="button" class="ed-btn" data-ed-filter="${key}" aria-pressed="${key === 'all'}">${label}</button>`).join('')}</div></div>`;
  const results = () => `<p class="ed-empty" data-ed-empty role="status" hidden>${t('Tiada padanan. Cuba kata carian lain atau pilih Semua.', 'No matches. Try another search term or choose All.')}</p>`;

  function blog() {
    const [feature, ...entries] = posts;
    const gallery = { kind: 'history', art: 'rooms', title: [titles.galeri[0], titles.galeri[1]], href: path('galeri') };
    return `${hero(title, undefined, 'ed-center')}
      <div data-ed-directory>
        ${filter(t('Cari artikel atau video', 'Search articles or videos'), Object.entries(categories))}
        <article data-entry data-kind="video" class="ed-feature ed-panel">${photo('feature', '', '(max-width: 760px) 94vw, 58vw')}<div><p class="ed-kicker">${t('Artikel Pilihan', 'Featured article')}</p><h2>${feature.title[loc]}</h2><p>${feature.intro[loc]}</p>${link('blog/' + feature.slug, read, true)}</div></article>
        ${motif(t('Daripada Arkib Kami', 'From Our Archive'))}
        <div class="ed-grid ed-grid-3">${[...entries.slice(0, 5), gallery, ...entries.slice(5)].map(postCard).join('')}</div>
        ${results()}
      </div>${callout(t('Temui koleksi berkaitan.', 'Discover the collection.'), '', collection())}`;
  }

  function article() {
    const post = posts.find((entry) => entry.slug === slug);
    if (!post) return `${hero()}${link('blog', t('Kembali ke Blog', 'Back to blog'))}`;
    const rubric = post.sections.map((row, i) => `<a href="#bahagian-${i+1}">${row[loc]} <span aria-hidden="true">›</span></a>`).join('');
    const inside = post.sections.map((row, i) => `<section id="bahagian-${i+1}"><h2>${row[loc]}</h2><p>${row[2+loc]}</p>
      ${post.hero && i === 1 ? `<div class="ed-grid ed-grid-2 ed-examples"><figure>${photo('crease', 'loading="lazy"', '(max-width: 760px) 46vw, 32vw')}<figcaption>${t('Contoh lipatan', 'Illustration of a fold')}</figcaption></figure><figure>${photo('tear', 'loading="lazy"', '(max-width: 760px) 46vw, 32vw')}<figcaption>${t('Contoh keadaan tepi', 'Illustration of edge condition')}</figcaption></figure></div>` : ''}</section>`).join('');
    return `<p class="ed-crumb"><a href="${path('blog')}">Blog</a> <span aria-hidden="true">‹</span> ${categories[post.kind]}</p>
      <header class="ed-hero ed-center ed-article-heading"><div class="ed-hero-copy"><p class="ed-kicker">${categories[post.kind]}</p><h1>${post.title[loc]}</h1></div></header>
      <figure class="ed-article-image">${post.kind === 'video' ? '<img src="/media/vlog2-editorial.webp" alt="">' : photo(post.hero ?? post.art)}<figcaption>${post.kind === 'video' ? 'Warisan Numis · ' : ''}${t('Ilustrasi editorial', 'Editorial illustration')}</figcaption></figure>
      <div class="ed-layout"><article class="ed-prose"><p class="ed-lead">${post.intro[loc]}</p>${inside}
      <section class="ed-references"><h2>${t('Rujukan', 'References')}</h2><div class="ed-actions">${btn(post.source, post.kind === 'video' ? t('Tonton di blog asal', 'Watch on the original blog') : t('Buka sumber asal', 'Open the original source'), true)}${post.reference ? btn(post.reference, 'Bank Negara Malaysia') : ''}</div></section></article>
      <aside class="ed-sidebar ed-panel"><h2>${t('Dalam Artikel Ini', 'In This Article')}</h2><nav aria-label="${t('Kandungan artikel', 'Article contents')}">${rubric}</nav></aside></div>
      ${motif(t('Artikel Berkaitan', 'Related Articles'))}<div class="ed-grid ed-grid-2">${posts.filter((entry) => entry !== post).slice(0, 2).map(postCard).join('')}</div>
      <div class="ed-actions ed-justify-center">${link('blog', t('Lihat semua artikel', 'View all articles'), true)}</div>`;
  }

  const rooms = [
    ['notes', 'duit-kertas', 'Duit Kertas', 'Banknotes', 'Lihat reka bentuk dan siri wang kertas Malaysia.', 'Explore the designs and series of Malaysian banknotes.', 'kategori/duit-kertas'],
    ['coinroom', 'syiling', 'Syiling', 'Coins', 'Terokai koleksi syiling dan catatan numismatik.', 'Explore the coin collection and numismatic notes.', 'kategori/syiling'],
    ['historyroom', 'jejak-sejarah', 'Jejak Sejarah', 'Money History', 'Ikuti perubahan wang Malaysia merentasi zaman.', 'Follow Malaysian money across eras.', 'sejarah']
  ];

  function gallery() {
    const hotspots = rooms.map(([, id, ms, english]) => `<a class="ed-hotspot" href="#${id}">${t(ms, english)}</a>`).join('');
    return `${hero(title, undefined, 'ed-center ed-short')}
      <figure class="ed-gallery-photo ed-panel"><div class="ed-gallery-scene">${photo('gallery')}<nav aria-label="${t('Ruang pameran', 'Exhibition rooms')}">${hotspots}</nav></div><figcaption>${t('Ilustrasi galeri maya', 'Virtual gallery illustration')}</figcaption>
        <div class="ed-actions">${btn('#ruang-pameran', t('Lihat Pameran', 'View exhibitions'), true)}${link('koleksi', t('Langkau ke Koleksi', 'Skip to the collection'))}</div></figure>
      <div id="ruang-pameran">${motif(t('Pilih Ruang Pameran', 'Choose an Exhibition Room'))}</div>
      <div class="ed-grid ed-grid-3">${rooms.map(([image, id, ms, english, info, infoEn, route]) => `
        <article id="${id}" class="ed-card ed-room ed-panel">${photo(image, 'loading="lazy"', id === 'jejak-sejarah' ? '(max-width: 450px) 94vw, (max-width: 760px) 46vw, 31vw' : editorialCardSizes)}<div><h3>${t(ms, english)}</h3><p>${t(info, infoEn)}</p>${link(route, t('Terokai', 'Explore'), true)}</div></article>`).join('')}</div>
      ${callout(t('Setiap objek menyimpan cerita.', 'Every object holds a story.'), '', link('sejarah', t('Baca Kisah', 'Read the story')) + collection())}`;
  }

  function history() {
    const chapters = [
      ['sultan', 'Kesultanan Melayu', 'Malay Sultanates', 'Lihat catatan arkib mengenai syiling Kesultanan Melayu.', 'Explore an archive story about coins of the Malay Sultanates.', path('blog/syiling-kesultanan-melayu')],
      ['colonial', 'Zaman Kolonial', 'Colonial Era', 'Ketahui tentang wang yang dikeluarkan oleh lembaga mata wang Malaya dan British Borneo.', 'Learn about currency issued by the Board of Commissioners of Currency Malaya and British Borneo.', bnm],
      ['occupation', 'Pendudukan Jepun', 'Japanese Occupation', 'Wang zaman pendudukan menjadi subjek vlog dan catatan dalam arkib Warisan Numismatic House.', 'Occupation money is the subject of a vlog and stories in the Warisan Numismatic House archive.', path('blog/duit-penjajahan-jepun')],
      ['bank', 'Era Bank Negara', 'Bank Negara Era', 'Pada Jun 1967 Bank Negara Malaysia mula menerbitkan siri wang kertasnya sendiri.', 'In June 1967 Bank Negara Malaysia began issuing its own banknote series.', path('blog/duit-kertas-pertama-malaysia')],
      ['current', 'Kini', 'Today', 'Bandingkan siri lama dan wang edaran melalui rujukan rasmi Bank Negara Malaysia.', 'Compare past series and circulating currency using Bank Negara Malaysia’s reference.', 'https://www.bnm.gov.my/en/our-roles/banknotes-coins']
    ];
    return `${hero(title, undefined, 'ed-center ed-history-hero')}
      <div class="ed-history-strip">${chapters.map(([key]) => photo(key, '', '18vw')).join('')}</div>
      <nav class="ed-era-nav ed-panel" aria-label="${t('Pilih zaman', 'Choose an era')}">${chapters.map(([id, ms, english]) => `<a href="#era-${id}">${icon('note')} ${t(ms, english)}</a>`).join('')}</nav>
      <ol class="ed-timeline">${chapters.map(([image, ms, english, info, infoEn, href]) => `<li id="era-${image}">${photo(image, 'loading="lazy"', editorialTimelineSizes)}${panel(`<h2>${t(ms, english)}</h2><p>${t(info, infoEn)}</p><a class="ed-textlink" href="${href}">${t('Baca Kisah', 'Read the story')} <span aria-hidden="true">›</span></a>`)}</li>`).join('')}</ol>
      <div class="ed-actions ed-justify-center">${link('blog', t('Baca Blog', 'Read the blog'), true)} ${collection()}</div>`;
  }

  function about() {
    return `${hero()}
      <section class="ed-feature ed-panel">${photo('exhibition', '', '(max-width: 760px) 94vw, 47vw')}<div><h2>${t('Daripada minat, menjadi warisan.', 'From a passion to a legacy.')}</h2>
      <p>${t('Warisan Numis menghimpunkan cerita dan koleksi wang lama daripada Warisan Numismatic House.', 'Warisan Numis brings together stories and currency collections from Warisan Numismatic House.')}</p>
      <p>${t('Terokai wang kertas, syiling dan catatan numismatik dalam blog serta galeri kami.', 'Discover banknotes, coins and numismatic articles in our blog and gallery.')}</p></div></section>
      <div class="ed-grid ed-grid-3 ed-values">
      ${panel(icon('search') + `<h3>${t('Jelas tentang keadaan', 'Clear about condition')}</h3><p>${t('Rujuk gambar dan keterangan item sebelum bertanya.', 'Review item photos and descriptions before enquiring.')}</p>`)}
      ${panel(icon('book') + `<h3>${t('Menghargai sejarah', 'An appreciation of history')}</h3><p>${t('Terokai kisah di sebalik koleksi dalam blog dan galeri.', 'Discover the stories behind collections in the blog and gallery.')}</p>`)}
      ${panel(icon('chat') + `<h3>${t('Berhubung secara langsung', 'Speak with us directly')}</h3><p>${t('Hubungi kami untuk bertanya tentang item dan penghantaran.', 'Contact us to ask about items and delivery.')}</p>`)}</div>
      <section class="ed-heritage"><h2>${t('Duit Lama, Sejarah Warisan Kita', 'Old Money, Our Shared Heritage')}</h2></section>
      ${motif(t('Ikuti Warisan Numis', 'Follow Warisan Numis'))}${channelLinks()}
      <section class="ed-about-end"><h2>${t('Temui koleksi. Sambung ceritanya.', 'Discover the collection. Continue the story.')}</h2><div class="ed-actions ed-justify-center">${collection()} ${contact()}</div></section>`;
  }

  const faqGroups = [
    ['buy', 'Pembelian', 'Buying'],
    ['grade', 'Koleksi & Gred', 'Collection & grades'],
    ['ship', 'Penghantaran', 'Delivery'],
    ['return', 'Pemulangan', 'Returns']
  ];
  const faqItems = [
    ['buy', 'Bagaimana cara membeli?', 'How do I buy?', 'Pilih item dalam koleksi dan semak SKU, harga serta keadaan. Gunakan butang WhatsApp pada halaman item untuk memulakan pertanyaan jika tersedia.', 'Choose an item and check its SKU, price and condition. Use the WhatsApp button on the item page to start an enquiry when available.'],
    ['buy', 'Adakah klik WhatsApp menempah item?', 'Does clicking WhatsApp reserve an item?', 'Pertanyaan WhatsApp tidak menempah item. Minta pengesahan ketersediaan dan butiran pembelian sebelum membuat bayaran.', 'A WhatsApp enquiry does not reserve an item. Ask for stock and purchase details to be confirmed before paying.'],
    ['grade', 'Apakah maksud gred penjual?', 'What is a seller-assessed grade?', 'Gred penjual ialah penilaian keadaan yang dibuat oleh penjual. Gred bebas dinyatakan bersama butiran pensijilan apabila disenaraikan.', 'A seller-assessed grade is the seller’s own assessment. An independent grade is shown with certification details when listed.'],
    ['grade', 'Bolehkah saya melihat foto tambahan?', 'Can I see additional photos?', 'Hubungi kami dengan SKU dan nyatakan bahagian yang ingin dilihat dengan lebih jelas.', 'Contact us with the SKU and specify the part you would like to see in more detail.'],
    ['ship', 'Bagaimana kos penghantaran disahkan?', 'How are delivery costs confirmed?', 'Berikan poskod dan SKU semasa bertanya. Minta pilihan, caj dan tarikh anggaran penghantaran sebelum membuat bayaran.', 'Give your postcode and the SKU when you enquire. Ask for delivery options, fees and an estimate before paying.'],
    ['buy', 'Apakah maksud status Terjual?', 'What does Sold mean?', 'Item tidak tersedia untuk dibeli. Harga dalam arkib ialah harga tawaran terdahulu apabila dipaparkan.', 'The item is unavailable for purchase. Any price shown in the archive is a previous asking price.'],
    ['return', 'Apakah yang perlu dibuat jika ada isu?', 'What should I do if there is an issue?', 'Hubungi kami dengan SKU, butiran urusan dan gambar item atau bungkusan yang berkaitan.', 'Contact us with the SKU, transaction details and relevant photos of the item or packaging.']
  ];
  const faq = ([, ms, english, copy, copyEn], open = false) => details(t(ms, english), t(copy, copyEn), open);
  const faqHeading = () => motif(t('Soalan Lazim', 'Frequently Asked Questions'));

  function buy() {
    const steps = [
      ['buyselect', 'Pilih item', 'Choose an item', 'Semak harga, SKU, gambar dan keadaan. Pilih varian yang tepat jika ada.', 'Check the price, SKU, photos and condition. Select a specific variant if offered.'],
      ['buyphone', 'Buka WhatsApp', 'Open WhatsApp', 'Buka pertanyaan daripada halaman item. Pastikan SKU item dan varian yang dipilih betul sebelum menghantar mesej.', 'Start from the item page. Check the SKU and selected variant before sending the message.'],
      ['buydetails', 'Sahkan butiran', 'Confirm the details', 'Sahkan harga, keadaan, ketersediaan, caj penghantaran dan cara pembayaran dengan penjual.', 'Confirm the price, condition, availability, delivery charges and payment instructions with the seller.'],
      ['buyparcel', 'Lengkapkan urusan', 'Complete the purchase', 'Simpan butiran persetujuan dan semak maklumat penghantaran.', 'Keep a record of the agreement and check the delivery details.']
    ];
    return `${hero()}<ol class="ed-timeline ed-timeline-numbered">${steps.map(([image, ms, english, info, infoEn], i) => `<li>${photo(image, 'loading="lazy"', editorialTimelineSizes)}<span aria-hidden="true" class="ed-step-number">${String(i+1).padStart(2,'0')}</span>${panel(`<h2>${t(ms, english)}</h2><p>${t(info, infoEn)}</p>${i === 1 ? chat(t('Buka WhatsApp', 'Open WhatsApp')) : ''}`)}</li>`).join('')}</ol>
      <p class="ed-notice">${icon('chat')} ${t('Pertanyaan WhatsApp tidak menempah item atau melengkapkan pembelian.', 'A WhatsApp enquiry does not reserve an item or complete a purchase.')}</p>
      ${faqHeading()}<div class="ed-details">${[faqItems[1], faqItems[4], faqItems[5]].map((item, i) => faq(item, i === 2)).join('')}</div>
      <div class="ed-actions ed-justify-center">${collection()} ${chat()}</div>`;
  }

  const smallCard = (symbol, label, copy) => panel(`${icon(symbol)}<div><h3>${label}</h3><p>${copy}</p></div>`, 'ed-info-card');
  const process = (steps) => `<ol class="ed-process">${steps.map(([symbol, ms, english]) => `<li>${icon(symbol)}<span>${t(ms, english)}</span></li>`).join('')}</ol>`;
  function delivery() {
    return `${hero()}
      ${motif(t('Destinasi Penghantaran', 'Delivery Destinations'))}
      <div class="ed-grid ed-grid-2">
        ${smallCard('pin', t('Semenanjung Malaysia', 'Peninsular Malaysia'), t('Berikan poskod untuk menyemak pilihan dan caj.', 'Provide your postcode to check options and charges.'))}
        ${smallCard('pin', t('Sabah & Sarawak', 'Sabah & Sarawak'), t('Tanya pilihan penghantaran berdasarkan alamat destinasi.', 'Ask about delivery options for the destination address.'))}
      </div>
      ${motif(t('Proses Penghantaran', 'Delivery Process'))}
      ${process([['pin','Sahkan lokasi','Confirm location'], ['note','Semak kos','Check the cost'], ['parcel','Terima butiran penghantaran','Get delivery details']])}
      <div class="ed-grid ed-grid-2">${panel(`<h2>${t('Apa yang perlu anda sediakan?', 'What should you have ready?')}</h2><ul class="ed-checklist">${[t('Poskod','Postcode'),t('Negeri','State'),t('SKU item yang dipilih','SKU of the selected item')].map((label) => `<li>${icon('check')}${label}</li>`).join('')}</ul>`)}
      <div class="ed-details">${faq(faqItems[4], true)}
        ${details(t('Bagaimana menyemak status penghantaran?', 'How do I check delivery status?'),t('Gunakan nombor penjejakan jika diberi, atau tanya melalui saluran yang digunakan semasa membeli.', 'Use the tracking number if provided, or ask through the channel used for your purchase.'))}
        ${details(t('Bolehkah beberapa item dihantar bersama?', 'Can several items ship together?'),t('Senaraikan SKU untuk semua item supaya pilihan penghantaran boleh disemak.', 'List the SKUs for all items so that delivery options can be checked.'))}</div></div>
      ${callout(t('Semak penghantaran untuk koleksi anda.', 'Check delivery for your collection.'),'',chat())}`;
  }

  function returns() {
    return `${hero()}
      <nav class="ed-actions ed-justify-center" aria-label="${title}">${btn('#keadaan', t('Keadaan Item', 'Item condition'), true)}${btn('#gred', t('Pertanyaan Keadaan', 'Condition enquiries'))}${btn('#pemulangan', t('Permintaan Pemulangan', 'Return requests'))}</nav>
      <section id="pemulangan" class="ed-panel ed-returns-process"><h2>${t('Mulakan dengan butiran yang jelas.', 'Start with clear details.')}</h2>
      ${process([['note','Sediakan SKU','Have the SKU ready'],['chat','Terangkan perkara yang ingin disemak','Describe the issue'],['camera','Sertakan foto yang berkaitan','Include relevant photos'],['check','Semak langkah seterusnya','Check the next steps']])}</section>
      <section id="keadaan">${callout(t('Semak foto dan keterangan item.', 'Check the photos and item description.'), t('Jika keadaan item yang diterima berbeza daripada butiran yang dipersetujui, hubungi kami dengan gambar dan bukti urusan.', 'If the condition of the item you receive differs from what was agreed, contact us with photos and the transaction record.'), '', 'heritage')}</section>
      <section id="gred" class="ed-details">${faq(faqItems[2], true)}${faq(faqItems[3])}${faq(faqItems[6])}</section>
      <div class="ed-actions ed-justify-center">${chat()} ${link('cara-membeli', t('Cara Membeli', 'How to buy'))}</div>`;
  }

  function questions() {
    return `${hero()}
      <div data-ed-directory>${filter(t('Cari soalan anda', 'Search your question'), faqGroups.map(([key, ms, english]) => [key, t(ms, english)]))}
      <div class="ed-layout ed-layout-left"><aside class="ed-sidebar ed-panel"><h2>${t('Kategori Soalan', 'Question Categories')}</h2><nav aria-label="${t('Kategori Soalan', 'Question Categories')}">${faqGroups.map(([key, ms, english]) => `<a href="#soalan-${key}" data-ed-category="${key}">${icon('book')} ${t(ms, english)}</a>`).join('')}</nav></aside>
      <div class="ed-details">${faqItems.map((item, i) => `<div data-entry data-kind="${item[0]}"${faqItems.findIndex(([key]) => key === item[0]) === i ? ` id="soalan-${item[0]}"` : ''}>${faq(item, i < 2)}</div>`).join('')}${results()}</div></div></div>
      ${callout(t('Masih ada pertanyaan?', 'Still have a question?'),t('Hubungi kami untuk pertanyaan khusus tentang koleksi.', 'Get in touch with a question about the collection.'),chat() + link('cara-membeli', t('Lihat Cara Membeli', 'View how to buy')), 'faqcoins')}`;
  }

  function contactPage() {
    return `${hero(title, t('Hubungi Warisan Numis', 'Contact Warisan Numis'), 'ed-center ed-short')}
      <div class="ed-contact-layout">${photo('contact', '', editorialHalfSizes)}<div class="ed-contact-panels">
      ${panel(`${icon('chat')}<h2>${whatsapp ? t('Hubungi melalui WhatsApp', 'Contact us on WhatsApp') : t('Hubungi Warisan Numis', 'Contact Warisan Numis')}</h2><p>${t('Tanya tentang item, keadaan dan penghantaran.', 'Ask about items, condition and delivery.')}</p>${chat(t('Buka WhatsApp', 'Open WhatsApp'))}`,'ed-contact-main')}
      ${panel(`<h3>${t('Contoh pertanyaan', 'Example enquiry')}</h3><blockquote>${t('Salam. Saya ingin menyemak ketersediaan dan keadaan item ini. SKU: [SKU item]. Poskod: [poskod anda].', 'Hello. I would like to check the availability and condition of this item. SKU: [item SKU]. Postcode: [your postcode].')}</blockquote>`)}</div></div>
      <div class="ed-grid ed-grid-3 ed-contact-topics">
      ${smallCard('note',t('Pertanyaan Koleksi', 'Collection enquiries'),link('koleksi',t('Lihat koleksi', 'View collection')))}
      ${smallCard('parcel',t('Penghantaran', 'Delivery'),link('penghantaran',t('Maklumat penghantaran', 'Delivery information')))}
      ${smallCard('chat',t('Bantuan Selepas Pembelian', 'After-purchase support'),link('pemulangan',t('Lihat panduan', 'Read the guide')))}
      </div>${motif(t('Ikuti Kami di Platform Lain', 'Find Us on Other Platforms'))}${channelLinks()}
      <div class="ed-actions ed-justify-center">${collection()}</div>`;
  }

  function policy() {
    const privacy = [
      ['Maklumat yang anda kongsi', 'Information you share', 'Pertanyaan melalui saluran hubungan mungkin mengandungi nama, nombor hubungan dan butiran item yang anda kongsi. Alamat penghantaran diperlukan jika penghantaran dipersetujui.', 'Messages through contact channels may include your name, contact number and details you choose to share. A delivery address is needed if delivery is agreed.'],
      ['Tujuan penggunaan', 'Why it may be used', 'Maklumat tersebut mungkin digunakan untuk menjawab pertanyaan, menyemak item atau mengurus urusan yang telah dipersetujui.', 'This information may be used to reply to enquiries, check item details or arrange an agreed transaction.'],
      ['WhatsApp & perkhidmatan luar', 'WhatsApp & external services', 'Pautan ke WhatsApp dan platform lain membuka perkhidmatan yang mempunyai notis privasi sendiri.', 'Links to WhatsApp and other platforms open services with their own privacy notices.'],
      ['Keselamatan', 'Security', 'Gunakan saluran hubungan yang disenaraikan pada laman ini dan kongsi hanya maklumat yang berkaitan dengan pertanyaan atau urusan anda.', 'Use the contact channels listed on this site and share only information relevant to your enquiry or transaction.'],
      ['Pilihan anda', 'Your choices', 'Jika anda ingin bertanya tentang maklumat yang pernah dikongsi atau meminta pembetulan, gunakan saluran di halaman Hubungi Kami.', 'To ask about information you have shared or request a correction, use the channels on the Contact page.'],
      ['Hubungi kami', 'Contact us', 'Hubungi Warisan Numis untuk pertanyaan tentang maklumat yang anda kongsi.', 'Contact Warisan Numis about information you have shared.']
    ];
    const terms = [
      ['Paparan koleksi', 'Collection listings', 'Rujuk SKU, gambar dan keterangan untuk item atau varian yang anda pilih.', 'Check the SKU, photos and description for your selected item or variant.'],
      ['Harga & ketersediaan', 'Pricing & availability', 'Harga dipaparkan dalam MYR. Sahkan harga dan ketersediaan sebelum membuat bayaran.', 'Prices are shown in MYR. Confirm price and availability before paying.'],
      ['Pertanyaan melalui WhatsApp', 'WhatsApp enquiries', 'Mesej pertanyaan tidak menempah item atau melengkapkan pembelian. Minta butiran persetujuan sebelum membayar.', 'An enquiry message does not reserve an item or complete a purchase. Ask for the agreed details before paying.'],
      ['Keadaan & gred', 'Condition & grading', 'Semak gambar, keadaan dan jenis penilaian. Gred pihak ketiga dirujuk bersama butiran pensijilan jika berkenaan.', 'Check photos, condition and the type of assessment. For independent grades, look for the certification details when applicable.'],
      ['Penghantaran', 'Delivery', 'Sahkan alamat, pilihan penghantaran dan caj sebelum membuat bayaran.', 'Confirm the address, delivery option and charges before paying.'],
      ['Isu & pemulangan', 'Issues & returns', 'Hubungi kami dengan SKU, butiran urusan dan gambar berkaitan jika ada isu dengan item.', 'Contact us with the SKU, transaction details and relevant photos if there is an issue.'],
      ['Hubungi kami', 'Contact us', 'Untuk pertanyaan tentang paparan koleksi atau urusan pembelian, hubungi Warisan Numis.', 'Contact Warisan Numis with questions about collection listings or a purchase.']
    ];
    const sections = page === 'privasi' ? privacy : terms;
    return `${hero()}<div class="ed-layout ed-layout-left ed-legal">
      <aside class="ed-sidebar ed-panel"><h2>${t('Kandungan', 'Contents')}</h2><nav aria-label="${t('Kandungan', 'Contents')}">${sections.map(([ms, english], i) => `<a href="#bahagian-${i+1}"><span class="ed-section-number">${String(i+1).padStart(2,'0')}</span> ${t(ms, english)}</a>`).join('')}</nav></aside>
      <div class="ed-policy-list">${sections.map(([ms, english, copy, copyEn], i) => `<section id="bahagian-${i+1}"><span aria-hidden="true" class="ed-section-number">${String(i+1).padStart(2,'0')}</span><div><h2>${t(ms, english)}</h2><p>${t(copy, copyEn)}</p></div></section>`).join('')}
        <div class="ed-actions">${contact()}</div></div></div>`;
  }
  const pages = {
    blog, artikel: article, galeri: gallery, sejarah: history, 'tentang-kami': about,
    'cara-membeli': buy, penghantaran: delivery, pemulangan: returns, 'soalan-lazim': questions,
    'hubungi-kami': contactPage, privasi: policy, terma: policy
  };
  return `<div class="ed-page ed-page-${esc(page)}"><div class="ed-shell">${pages[page]?.() ?? hero()}</div></div>`;
}

