import { museumDialog } from './dialog.mjs';
import { brandName as brand, brandShareImage, entranceAlt, escape } from '../layout.mjs';

export function museumPage(en,origin='https://www.warisanvault.com') {
  const t = (ms, english) => en ? english : ms;
  const lang = en ? 'en' : 'ms';
  const title=t('Muzium 3D Duit Lama Malaysia','Malaysian Numismatic 3D Museum')+' | '+brand;
  const description=t('Lawati muzium maya Warisan Vault Numismatic. Terokai wang kertas lama Malaysia, syiling dan sejarah mata wang dalam dewan 3D interaktif.','Walk through the Warisan Vault Numismatic virtual museum to explore Malaysian banknotes, coins and currency history in an interactive 3D hall.');
  const museumUrl=lang=>origin+'/'+lang+'/galeri/3d';
  const url=museumUrl(lang),image=origin+brandShareImage;
  const structured={'@context':'https://schema.org','@type':'WebPage','@id':url+'#webpage',url,name:title,description,inLanguage:lang,image,isPartOf:{'@id':origin+'/#website'},publisher:{'@id':origin+'/#organization'}};
  const icons = {
    exit: '<path d="M14 5h5v14h-5M4 12h11m-4-4 4 4-4 4"/>',
    map: '<path d="m3 5 6-2 6 2 6-2v15l-6 3-6-3-6 3zm6-2v15m6-13v16"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 0 1 5 .8c0 2-2.5 2-2.5 4M12 16.5v.1"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>'
  };
  const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+icons[key]+'</svg>';
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#001a13">
  <title>${escape(title)}</title><meta name="description" content="${escape(description)}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${escape(url)}">
  ${['ms','en','x-default'].map(locale=>`<link rel="alternate" hreflang="${locale}" href="${escape(museumUrl(locale==='x-default'?'ms':locale))}">`).join('')}
  <meta property="og:type" content="website"><meta property="og:site_name" content="${brand}"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:locale" content="${lang}_MY"><meta property="og:locale:alternate" content="${en?'ms':'en'}_MY"><meta property="og:url" content="${escape(url)}"><meta property="og:image" content="${escape(image)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:alt" content="${entranceAlt(en)}">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(title)}"><meta name="twitter:description" content="${escape(description)}"><meta name="twitter:image" content="${escape(image)}"><meta name="twitter:image:alt" content="${entranceAlt(en)}"><link rel="stylesheet" href="/museum/museum.css"><link rel="stylesheet" href="/museum/dialog.css"><link rel="icon" href="/favicon.ico">
  <script type="application/ld+json">${JSON.stringify(structured).replace(/</g,'\\u003c')}</script></head>
  <body><main id="museum" aria-label="${t('Lawatan muzium tiga dimensi','Three-dimensional museum tour')}">
  <div id="stage"><canvas id="hall" tabindex="-1" aria-label="${t('Dewan interaktif. Gunakan W A S D untuk bergerak, seret untuk melihat dan tekan Enter untuk melihat pameran.','Interactive hall. Use W A S D to walk, drag to look and press Enter to inspect exhibits.')}"></canvas></div>
  <header><div class="identity"><img src="/media/warisan-vault-lockup.webp" width="1025" height="186" alt="${brand}"><i></i><span class="experience">${t('Muzium Maya','Virtual Museum')}</span></div><a class="glass exit" href="/${lang}">${icon('exit')} ${t('Keluar','Exit')}</a></header>
  <template id="museum-unavailable">${t('Paparan 3D tidak tersedia pada pelayar ini.','The 3D view is unavailable in this browser.')} <a href="/${lang}/koleksi">${t('Lihat koleksi','Browse the collection')}</a></template>
  <div id="loading" role="status">${t('Membuka dewan…','Opening the hall…')}</div>
  <div id="hud"><div class="location"><p><span></span> ${t('Galeri Numismatik','Numismatic Gallery')}</p><h1>${t('Dewan Warisan','The Heritage Hall')}</h1><div id="hint">${t('WASD untuk berjalan · Seret untuk melihat','WASD to walk · Drag to look')}</div></div>
  <div class="actions"><button id="inspect" class="glass" hidden>${icon('eye')} ${t('Lihat koleksi','View exhibit')}</button><button id="map" class="glass">${icon('map')} ${t('Pelan dewan','Floor plan')}</button><button id="help" class="glass round" aria-label="${t('Panduan kawalan','Controls')}">${icon('help')}</button></div></div>
  <div id="pad" aria-label="${t('Kawalan berjalan','Walking controls')}">${[['forward','↑',t('Maju','Forward')],['left','←',t('Kiri','Left')],['back','↓',t('Undur','Back')],['right','→',t('Kanan','Right')]].map(([key,label,title])=>`<button data-move="${key}" aria-label="${title}">${label}</button>`).join('')}</div>
  ${museumDialog(en)}
  <noscript><style>#loading,#hud,#pad{display:none}</style><p class="failure">${t('Aktifkan JavaScript untuk berjalan dalam dewan.','Enable JavaScript to walk through the hall.')} <a href="/${lang}/koleksi">${t('Lihat koleksi','Browse the collection')}</a></p></noscript>
  </main><script type="module">
    import('/museum/walk.js').catch(() => {
      const status = document.getElementById('loading');
      status.className = 'failure';
      status.replaceChildren(document.getElementById('museum-unavailable').content.cloneNode(true));
    });
  </script></body></html>`;
}
