import { responsiveImageAttributes } from './responsive-images.mjs';

// The ranges group the collection. Board formation and issue dates are given in the descriptions.
export const moneyEras = [
  {
    id: 'sultan', art: 'timeline-sultanates', date: ['1400–1825', '1400–1825'], title: ['Duit Kesultanan Melayu', 'Money of the Malay Sultanates'],
    detail: ['Menurut Muzium Bank Negara Malaysia, Kedah dipercayai antara kesultanan Melayu terawal yang mengeluarkan syiling untuk edaran. Kemudian, negeri seperti Melaka, Johor dan Pahang turut mengeluarkan syiling masing-masing.', 'Bank Negara Malaysia’s museum traces some of the earliest Malay sultanate coinage to Kedah. Melaka, Johor and Pahang later issued coins of their own. The issuing state gives a collector a first clue to a coin’s history.'],
    source: 'https://museum.bnm.gov.my/wom/Sultanate.html', publisher: 'Muzium Bank Negara Malaysia',
    story: 'syiling-kesultanan-melayu'
  },
  {
    id: 'colonial', art: 'colonial', date: ['1826–1935', '1826–1935'], title: ['Straits Settlements', 'Straits Settlements'],
    detail: ['Pada 1898, kerajaan Negeri-Negeri Selat mendapat kuasa untuk mengeluarkan wang kertas. Pada not lima dolar bertarikh 10 Julai 1916, jata dan janji pembayaran di Singapura mengenal pasti pihak yang mengeluarkannya.', 'In 1898 the Straits Settlements government gained authority to issue notes. A five-dollar note dated 10 July 1916 bears its coat of arms and a promise to pay the bearer in Singapore. Both details help identify the issuer.'],
    source: 'https://www.roots.gov.sg/Collection-Landing/listing/1116966', publisher: 'National Museum of Singapore'
  },
  {
    id: 'british-malaya', art: 'timeline-british-malaya', date: ['1935–1941', '1935–1941'],
    title: ['Board of Commissioners of Currency of British Malaya', 'Board of Commissioners of Currency of British Malaya'],
    detail: ['Lembaga Pesuruhjaya Mata Wang Malaya ditubuhkan pada 1938. Potret Raja George VI dan nama lembaga pada wang kertas lima dolar membantu mengenal pasti keluaran sebelum pendudukan Jepun.', 'The Board of Commissioners of Currency, Malaya was formed in 1938. The portrait of King George VI and the board’s name on this five-dollar note help identify the pre-occupation issue.'],
    publisher: 'Warisan Numismatic House', source: 'https://warisanumistik.wordpress.com/2016/02/04/board-of-commisioners-of-currency-malaya-wang-kertas-pertama-di-tanah-melayu-2/'
  },
  {
    id: 'occupation', art: 'timeline-occupation', date: ['1942–1945', '1942–1945'], title: ['Duit Penjajahan Jepun', 'Japanese Occupation Currency'],
    detail: ['Di Tanah Melayu dan Singapura, pentadbiran tentera Jepun mengeluarkan wang untuk kegunaan semasa pendudukan. Selepas Jepun menyerah kalah pada 1945, mata wang zaman British kembali digunakan.', 'The Japanese military administration issued currency for use in occupied Malaya and Singapore. After the surrender in 1945, British colonial currency returned to use.'],
    source: 'https://biblioasia.nlb.gov.sg/all-sections/vol-18-issue-2-jul-to-sep-2022-national-library-japanese-occupation-collection-english/', publisher: 'National Library Singapore',
    story: 'duit-penjajahan-jepun'
  },
  {
    id: 'postwar', art: 'timeline-postwar', date: ['1945–1966', '1945–1966'],
    title: ['Board of Commissioners of Currency Malaya, Sarawak & British Borneo', 'Board of Commissioners of Currency Malaya, Sarawak & British Borneo'],
    detail: ['Selepas perang, mata wang Malaya kembali digunakan. Lembaga Mata Wang Malaya dan British Borneo ditubuhkan pada 1952. Wang kertas lima dolar dalam gambar bertarikh 21 Mac 1953 dan memaparkan potret Ratu Elizabeth II.', 'Malayan currency returned after the war. The Board of Commissioners of Currency, Malaya and British Borneo was established in 1952. The five-dollar note pictured here is dated 21 March 1953 and bears the portrait of Queen Elizabeth II.'],
    publisher: 'Warisan Numismatic House', source: 'https://warisanumistik.wordpress.com/2018/10/19/duit-kertas-board-of-commissioner-of-currency-malaya-british-borneo-part-1-tanah-melayu-singapore/'
  },
  {
    id: 'bank', art: 'current', date: ['1967–Kini', '1967–Present'], title: ['Bank Negara Malaysia', 'Bank Negara Malaysia'],
    detail: ['Bank Negara Malaysia mengambil alih tugas mengeluarkan mata wang daripada Lembaga Pesuruhjaya Mata Wang Malaya dan British Borneo. Wang kertas lama dan baharu beredar bersama sehingga wang lama dimansuhkan pada 16 Januari 1969.', 'Bank Negara Malaysia took over currency issuance from the Board of Commissioners of Currency, Malaya and British Borneo. Old and new notes circulated together until the old notes were demonetised on 16 January 1969.'],
    source: 'https://www.bnm.gov.my/en/our-roles/banknotes-coins/circulation-commemorative-banknotes-coins/past-currency-series/', publisher: 'Bank Negara Malaysia',
    story: 'duit-kertas-pertama-malaysia'
  }
];

export function eraNavigation(en, prefix = '') {
  const locale = Number(en);
  const cards = moneyEras.map(era => {
    const src = '/media/ed-' + era.art + '.webp';
    const title = era.title[locale].replaceAll('&', '&amp;');
    return `<a href="${prefix}#era-${era.id}" data-money-era><img src="${src}"${responsiveImageAttributes(src, '(max-width: 520px) 28vw, (max-width: 1300px) 31vw, 16vw')} loading="lazy" decoding="async" alt=""><span><small>${era.date[locale]}</small><strong>${title}</strong></span></a>`;
  });
  return `<nav class="currency-periods" aria-label="${en ? 'Choose a currency period' : 'Pilih zaman mata wang'}">${cards.join('')}</nav>`;
}
