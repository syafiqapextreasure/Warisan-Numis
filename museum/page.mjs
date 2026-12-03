export function museumPage(en) {
  const t = (ms, english) => en ? english : ms;
  const lang = en ? 'en' : 'ms';
  const icons = {
    exit: '<path d="M14 5h5v14h-5M4 12h11m-4-4 4 4-4 4"/>',
    map: '<path d="m3 5 6-2 6 2 6-2v15l-6 3-6-3-6 3zm6-2v15m6-13v16"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 0 1 5 .8c0 2-2.5 2-2.5 4M12 16.5v.1"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>'
  };
  const icon = key => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+icons[key]+'</svg>';
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#16150f"><title>${t('Muzium Maya','Virtual Museum')} · Warisan Numis</title><link rel="stylesheet" href="/museum/museum.css"><link rel="icon" href="/media/warisan-master-emblem.webp"></head>
  <body><main id="museum" aria-label="${t('Lawatan muzium tiga dimensi','Three-dimensional museum tour')}">
  <div id="stage"><canvas id="hall" tabindex="-1" aria-label="${t('Dewan interaktif. Gunakan W A S D untuk bergerak dan seret untuk melihat.','Interactive hall. Use W A S D to walk and drag to look.')}"></canvas></div>
  <header><div class="identity"><img src="/museum/seal.webp" alt=""><span>Warisan Numis</span><i></i><span class="experience">${t('Muzium Maya','Virtual Museum')}</span></div><a class="glass exit" href="/${lang}">${icon('exit')} ${t('Keluar','Exit')}</a></header>
  <template id="museum-unavailable">${t('Paparan 3D tidak tersedia pada pelayar ini.','The 3D view is unavailable in this browser.')} <a href="/${lang}/koleksi">${t('Lihat koleksi','Browse the collection')}</a></template>
  <div id="loading" role="status">${t('Membuka dewan…','Opening the hall…')}</div>
  <div id="hud"><div class="location"><p><span></span> ${t('Galeri Numismatik','Numismatic Gallery')}</p><h1>${t('Dewan Warisan','The Heritage Hall')}</h1><div id="hint">${t('WASD untuk berjalan · Seret untuk melihat','WASD to walk · Drag to look')}</div></div>
  <div class="actions"><button id="inspect" class="glass" hidden>${icon('eye')} ${t('Lihat koleksi','View exhibit')}</button><button id="map" class="glass">${icon('map')} ${t('Pelan dewan','Floor plan')}</button><button id="help" class="glass round" aria-label="${t('Panduan kawalan','Controls')}">${icon('help')}</button></div></div>
  <div id="pad" aria-label="${t('Kawalan berjalan','Walking controls')}">${[['forward','↑',t('Maju','Forward')],['left','←',t('Kiri','Left')],['back','↓',t('Undur','Back')],['right','→',t('Kanan','Right')]].map(([key,label,title])=>`<button data-move="${key}" aria-label="${title}">${label}</button>`).join('')}</div>
  <dialog id="panel" aria-labelledby="panel-title"><div class="panel-head"><h2 id="panel-title"></h2><button class="close" id="close" aria-label="${t('Tutup','Close')}">${icon('close')}</button></div><div id="panel-content"></div></dialog>
  <noscript><style>#loading,#hud,#pad{display:none}</style><p class="failure">${t('Aktifkan JavaScript untuk berjalan dalam dewan.','Enable JavaScript to walk through the hall.')} <a href="/${lang}/koleksi">${t('Lihat koleksi','Browse the collection')}</a></p></noscript>
  </main><script type="module">
    import('/museum/walk.js').catch(() => {
      const status = document.getElementById('loading');
      status.className = 'failure';
      status.replaceChildren(document.getElementById('museum-unavailable').content.cloneNode(true));
    });
  </script></body></html>`;
}
