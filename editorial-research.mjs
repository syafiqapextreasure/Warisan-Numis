const wnh = 'https://warisanumistik.wordpress.com';
const pmg = 'https://www.pmgnotes.com';
const museum = 'https://museum.bnm.gov.my';
const coinCare = 'https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care-coins-medals-medallic-art.html';
const paperCare = 'https://ask.loc.gov/preservation/faq/445765';
const mint = 'https://www.usmint.gov/learn/collecting-basics';
const firstSeries = 'https://www.bnm.gov.my/en/our-roles/banknotes-coins/circulation-commemorative-banknotes-coins/past-currency-series/the-first-series-of-banknotes/';
const bnmSeries = 'https://www.bnm.gov.my/en/our-roles/banknotes-coins/circulation-commemorative-banknotes-coins/past-currency-series/';
const collectorGuide = wnh + '/2019/01/25/panduan-mengumpul-koleksi-duit-lama-syiling-wang-kertas/';

export const articleResearch = {
  'harga-duit-lama-malaysia': {
    sources: [
      ['Bank Negara Malaysia • siri wang kertas terdahulu', 'Bank Negara Malaysia • past currency series', bnmSeries],
      ['PMG • skala gred wang kertas', 'PMG • paper money grading scale', pmg + '/paper-money-grading/grading-scale/'],
      ['PMG • keputusan Lelongan Trigometric 9, 2019', 'PMG • results of Trigometric Auction 9, 2019', pmg + '/news/article/7305/PMG-Notes-Realize-Strong-Results-at-Trigometric-Auction/']
    ],
    graphic: {
      type: 'objects', title: ['Tiga catatan untuk perbandingan harga', 'Three details to record before comparing prices'],
      entries: [
        ['RM', 'Keluaran', 'Issue', 'Catat pengeluar, denominasi, siri atau tahun.', 'Record the issuer, denomination and series or year.'],
        ['VF', 'Keadaan', 'Condition', 'Catat gred, siapa yang memberinya dan kecacatan yang kelihatan.', 'Record the grade, who assigned it and any visible damage.'],
        ['≋', 'Rekod jualan', 'Sale record', 'Simpan tarikh, nombor lot, harga dan maklumat fi.', 'Keep the date, lot number, price and fee information.']
      ]
    },
    sections: [
      ['Kenal pasti wang yang hendak dibandingkan', 'Identify the issue you want to compare', 0, [
        ['Untuk wang kertas, mulakan dengan nama pengeluar dan nilai yang tercetak. Padankan reka bentuk kedua-dua muka dengan siri dalam rujukan Bank Negara Malaysia. Kemudian semak tandatangan dan awalan nombor siri. Untuk syiling lama, catat tahun, denominasi dan reka bentuk pada kedua-dua muka.', 'For a banknote, start with the printed issuer and denomination. Match the design on both sides to a series in the Bank Negara Malaysia reference, then check the signature and serial prefix. For a coin, record the date, denomination and design on each face.']
      ]],
      ['Bandingkan keadaan menggunakan foto', 'Compare condition using photographs', 1, [
        ['Dua wang kertas dengan reka bentuk yang sama boleh berbeza dari segi lipatan, koyak kecil atau kesan kotoran. Semak foto kedua-dua muka dan minta gambar dekat bahagian yang kurang jelas. Jika satu rekod menyatakan gred PMG dan satu lagi hanya menyebut gred penjual, catat perbezaan itu sebelum membandingkan harga.', 'Two notes with the same design can differ in folds, edge tears or staining. Check both faces and ask for a close-up of any unclear area. If one record has a PMG grade and the other carries a seller’s assessment, record that difference before comparing their prices.']
      ]],
      ['Cara membaca keputusan lelongan', 'How to read an auction result', 2, [
        ['Dalam Lelongan Trigometric 9 pada 2019, PMG merekodkan RM11,000 bagi lot 9202, wang kertas Malaysia 100 ringgit keluaran 1967 bergred PMG 63 EPQ. Angka itu merujuk kepada spesimen, gred dan tarikh tersebut. Wang kertas 100 ringgit daripada siri lain memerlukan rekod perbandingan sendiri.', 'At Trigometric Auction 9 in 2019, PMG recorded RM11,000 for lot 9202, a Malaysian 1967 100-ringgit note graded PMG 63 EPQ. That figure belongs to that specimen, grade and sale date. A 100-ringgit note from another series needs its own comparable sales.'],
        ['Untuk rekod sendiri, asingkan harga yang diminta dalam iklan daripada keputusan jualan. Semak sama ada angka lelongan sudah termasuk premium pembeli. Jika hanya satu lot sepadan, simpan rujukannya dan nyatakan bahawa bukti harga masih terhad.', 'In your notes, keep asking prices separate from completed sales. Check whether the auction figure includes the buyer’s premium. If you find only one comparable lot, keep its reference and record that the price evidence is limited.']
      ]]
    ]
  },
  'duit-penjajahan-jepun': {
    sources: [
      ['Australian War Memorial • nota satu dolar, siri kedua', 'Australian War Memorial • second-series one-dollar note', 'https://www.awm.gov.au/collection/C1138218'],
      ['Australian War Memorial • wang kertas blok MO', 'Australian War Memorial • MO block note', 'https://www.awm.gov.au/collection/C1175303'],
      ['Muzium dan Galeri Seni BNM • plat cetakan', 'BNM Museum and Art Gallery • printing plate', museum + '/bnm60th/360vr/files/1stEra/BANANA_PRINTING_PLATE.pdf']
    ],
    graphic: {
      type: 'objects', title: ['Tiga petunjuk pada wang pendudukan', 'Three clues on occupation money'],
      entries: [
        ['M', 'Huruf blok', 'Block letter', 'Contoh MO dalam katalog AWM menandakan penggunaan di Malaya.', 'The MO example in the AWM catalogue indicates use in Malaya.'],
        ['$1', 'Unit mata wang', 'Currency unit', 'Contoh Malaya menggunakan dolar dan sen.', 'Malayan issues used dollars and cents.'],
        ['$10', 'Motif pokok pisang', 'Banana tree motif', 'Motif pada nota ini memberi nama gelaran duit pisang.', 'The motif on this denomination gave rise to the nickname banana money.']
      ]
    },
    sections: [
      ['Mata wang pendudukan', 'Occupation currency', 0, [
        ['Selepas tentera Jepun memasuki Tanah Melayu pada Disember 1941, pentadbiran tentera memperkenalkan wang pendudukan. Australian War Memorial merekodkan bahawa wang ini pada mulanya digunakan pada nilai setara dengan mata wang Negeri-Negeri Selat yang sedia beredar. Dalam keluaran Malaya, unit yang digunakan ialah dolar dan sen. Di wilayah lain, Jepun menggunakan unit tempatan yang berbeza.', 'After Japanese troops entered Malaya in December 1941, the military administration introduced occupation money. The Australian War Memorial records that it was initially used at parity with the existing Straits currency. The Malayan issues used dollars and cents. Different local units were used in other occupied territories.'],
        ['Muzium itu menyimpan wang satu dolar siri kedua yang dikeluarkan pada September 1942 melalui Yokohama Specie Bank, dengan kebenaran kerajaan Jepun. Rekod itu turut menerangkan bahawa jumlah keluaran yang besar menyumbang kepada inflasi yang teruk.', 'The museum holds a second-series one-dollar note issued in September 1942 through the Yokohama Specie Bank with Japanese government authorisation. Its catalogue also describes how extensive issuance contributed to severe inflation.']
      ]],
      ['Cara membaca huruf blok', 'Reading the block letters', 1, [
        ['Cari huruf blok sebelum membuat andaian tentang tempat wang itu digunakan. Pada contoh satu dolar dalam koleksi Australian War Memorial, blok MO bermula dengan M, yang mengenal pasti terbitan untuk Malaya. Huruf blok mengenal pasti kumpulan cetakan atau wilayah keluaran. Sesetengah keluaran tidak mempunyai nombor siri individu.', 'Look for the block letters before assuming where a note circulated. On a one-dollar example in the Australian War Memorial collection, the MO block begins with M, which identifies a Malayan issue. Block letters identify a print group or region of issue. Some issues have no individual serial number.'],
        ['Gelaran duit pisang berasal daripada motif pokok pisang pada wang sepuluh dolar. Gelaran itu juga digunakan bagi wang pendudukan Malaya secara umum, jadi wang yang tiada motif pisang masih boleh tergolong dalam kumpulan yang sama.', 'The nickname banana money comes from the banana tree depicted on the ten-dollar note. The nickname also came to refer to Malayan occupation notes more broadly, so a note without that motif can still belong to the same group.']
      ]],
      ['Dari plat cetakan ke wang kertas', 'From printing plate to banknote', 2, [
        ['Muzium dan Galeri Seni Bank Negara Malaysia mempamerkan plat yang digunakan untuk mencetak wang pendudukan di Malaya dan Hindia Timur Belanda. Bandingkan plat dan wang siap untuk membezakan unsur reka bentuk dengan tanda yang ditambah semasa pengeluaran. Apabila membandingkan contoh daripada koleksi, rekodkan denominasi, huruf blok serta imej hadapan dan belakang.', 'The Bank Negara Malaysia Museum and Art Gallery exhibits plates used to print occupation money for Malaya and the Netherlands East Indies. Comparing a plate with a finished note helps distinguish design features from marks added during production. When comparing examples, record the denomination, block letters and images of both sides.']
      ]]
    ]
  },
  'memahami-gred-wang-kertas': {
    sources: [
      ['PMG • skala penggredan wang kertas', 'PMG • paper money grading scale', pmg + '/paper-money-grading/grading-scale/'],
      ['PMG • panduan membeli wang kertas', 'PMG • banknote buying guide', pmg + '/about/banknote-buying-guide/'],
      ['PMG • semak pensijilan', 'PMG • verify certification', pmg + '/verify/']
    ],
    graphic: {
      type: 'scale', title: ['Empat contoh pada skala PMG', 'Four examples on the PMG scale'],
      entries: [
        ['12', 'Fine', 'Fine', 'Kesan edaran ketara; kertas masih utuh.', 'Considerable circulation; paper remains whole.'],
        ['25', 'Very Fine', 'Very Fine', 'Kesan edaran sederhana dan beberapa lipatan.', 'Modest circulation and multiple folds.'],
        ['40', 'Extremely Fine', 'Extremely Fine', 'Tiga atau lebih lipatan mengikut takrif PMG.', 'Three or more folds under the PMG definition.'],
        ['64', 'Choice Uncirculated', 'Choice Uncirculated', 'Kesan pengendalian mungkin kelihatan; tiada lipatan melalui reka bentuk.', 'Handling may be visible; no folds through the design.']
      ]
    },
    sections: [
      ['Apa yang diterangkan oleh gred?', 'What does a grade describe?', 0, [
        ['Gred ialah cara meringkaskan keadaan fizikal wang kertas. PMG menggunakan skala angka sehingga 70 dan mempertimbangkan ciri seperti lipatan, kesan pengendalian, kedudukan reka bentuk dalam jidar, dan keadaan kertas. Dua wang kertas dengan angka yang sama masih boleh mempunyai rupa yang berbeza kerana jenis dan kedudukan kesan itu berbeza.', 'A grade summarises a banknote’s physical condition. PMG uses a numerical scale up to 70 and considers features such as folds, handling marks, the alignment of the design within the margins and paper condition. Two notes with the same number can still look different because the type and location of the marks vary.'],
        ['Istilah Uncirculated pada label merujuk kepada piawaian keadaan. Pada sesetengah tahap, masih boleh ada kesan pengendalian atau jidar yang kurang seimbang. Rujuk takrif khusus bagi gred yang ditawarkan, terutama apabila membandingkan nombor yang berdekatan.', 'Uncirculated on a label refers to a condition standard. Some grades still allow handling marks or uneven margins. Consult the definition for the grade in question, particularly when comparing nearby numbers.']
      ]],
      ['Periksa foto sebelum menilai', 'Inspect the photos before judging', 1, [
        ['Mula dengan imej hadapan dan belakang yang jelas. Bandingkan kedudukan lipatan, periksa penjuru dan tepi untuk koyakan, kemudian lihat tompok atau bahagian kertas yang kelihatan lebih nipis. Minta foto dekat jika pantulan plastik atau pencahayaan menyembunyikan sesuatu butiran. Jika ada koyakan atau pembaikan, semak sama ada keadaan itu dicatat dalam keterangan atau pada label.', 'Start with clear photos of both sides. Compare the position of folds, check corners and edges for tears, then look for stains or areas where the paper appears thinner. Ask for a close-up if glare from a holder or the lighting obscures a detail. If there is a tear or repair, check whether it appears in the description or on the label.']
      ]],
      ['Penilaian penjual dan sijil bebas', 'Seller assessment and independent certification', 2, [
        ['Jika penjual memberikan gred sendiri, baca penerangan keadaan bersama gred tersebut. Jika penggred bebas mengeluarkan sijil, padankan nombor sijil, keterangan dan imej yang ada dalam rekod penggred dengan item yang anda lihat. Semakan rekod membolehkan anda mengesan ketidakpadanan sebelum membuat keputusan.', 'When a seller supplies a grade, read the condition description alongside it. When an independent grader has issued a certificate, compare the certificate number, description and any images in the grader’s record with the item in front of you. Checking the record can reveal a mismatch before you decide.']
      ]]
    ]
  },
  'menyimpan-koleksi': {
    sources: [
      ['Library of Congress • penyimpanan bahan kertas', 'Library of Congress • storing paper objects', paperCare],
      ['Canadian Conservation Institute • penjagaan syiling', 'Canadian Conservation Institute • coin care', coinCare],
      ['Warisan Numismatic House • panduan koleksi', 'Warisan Numismatic House • collector guide', collectorGuide]
    ],
    graphic: {
      type: 'objects', title: ['Satu ruang untuk setiap bahan', 'A separate enclosure for each material'],
      entries: [
        ['▤', 'Wang kertas', 'Banknotes', 'Sokong helaian dengan sarung poliester gred arkib yang muat.', 'Support each sheet in a well-fitting archival polyester sleeve.'],
        ['◉', 'Syiling', 'Coins', 'Asingkan syiling dalam pemegang lengai bebas PVC.', 'Keep coins separate in inert, PVC-free holders.'],
        ['▣', 'Rekod', 'Records', 'Simpan foto dua muka dan salinan dokumen item.', 'Keep photos of both sides and copies of item documentation.']
      ]
    },
    sections: [
      ['Sokong wang kertas secara rata', 'Support banknotes flat', 0, [
        ['Library of Congress mengesyorkan bekas pelindung yang menyokong helaian, termasuk sarung filem poliester yang cukup kukuh serta folder tanpa asid dan lignin. Pilih saiz yang membolehkan wang kertas dimasukkan tanpa memaksa tepinya. Letakkan sarung rata dalam kotak yang bersesuaian dan gunakan sisipan berasingan untuk maklumat koleksi.', 'The Library of Congress recommends supportive enclosures, including polyester film sleeves stiff enough to support the sheet and acid- and lignin-free folders. Choose a size that accepts the note without forcing its edges. Store the sleeves flat in a suitable box and use a separate insert for collection information.'],
        ['Simpan di tempat yang sejuk, agak kering dan stabil, jauh daripada cahaya terus dan sumber air. Jangan gunakan pita bertampal pada wang kertas. Jika helaian rapuh atau melekat pada sarung lama, dapatkan pandangan konservator sebelum cuba mengasingkannya.', 'Store the collection in a cool, reasonably dry, stable place away from direct light and water sources. Keep adhesive tape off the note. If the paper is fragile or stuck to an old sleeve, consult a conservator before attempting to separate it.']
      ]],
      ['Asingkan syiling dan elakkan PVC', 'Separate coins and avoid PVC', 1, [
        ['Institut Konservasi Kanada mengesyorkan satu pemegang pelindung bagi setiap syiling. Pilih pemegang daripada bahan lengai yang dinyatakan oleh pembekal, seperti polietilena, polipropilena atau poliester gred arkib. Bahan pelembut dalam pemegang PVC boleh merosakkan aloi tembaga dan meninggalkan sisa hijau.', 'The Canadian Conservation Institute recommends an individual protective holder for each coin. Look for a specified inert material such as polyethylene, polypropylene or archival polyester. Plasticisers in PVC holders can damage copper alloys and leave a green residue.'],
        ['Pegang syiling pada tepi dan sediakan alas lembut ketika memeriksanya. Periksa pemegang dari semasa ke semasa. Jika terlihat sisa melekit atau kakisan aktif, asingkan objek yang terjejas dan dapatkan nasihat konservator sebelum membersihkannya.', 'Handle a coin by its edge over a soft surface. Inspect holders periodically. If you see sticky residue or active corrosion, isolate the affected object and seek conservation advice before attempting cleaning.']
      ]],
      ['Simpan rekod bersama koleksi', 'Keep records alongside the collection', 1, [
        ['Beri setiap item nombor inventori dan kaitkan nombor itu dengan foto hadapan serta belakang. Simpan butiran perolehan, keadaan ketika diterima dan lokasi pemegang. Rekod foto membantu mengenal pasti perubahan keadaan dan berguna jika item hilang.', 'Give each item an inventory number and link it to photos of both sides. Keep acquisition details, condition at receipt and holder location. A photo record helps identify changes in condition and can help if an item goes missing.']
      ]]
    ]
  },
  'syiling-kesultanan-melayu': {
    sources: [
      ['Muzium dan Galeri Seni BNM • Works on Metal', 'BNM Museum and Art Gallery • Works on Metal', museum + '/wom/Sultanate.html'],
      ['Muzium dan Galeri Seni BNM • Keringat', 'BNM Museum and Art Gallery • Tales of Our Forefathers', museum + '/forefathers/PerlombonganEN.html'],
      ['ICOMON • kajian koleksi syiling emas dan timah', 'ICOMON • study of gold and tin coin collections', 'https://icomon.mini.icom.museum/wp-content/uploads/sites/20/2018/12/Gold_and_tin_coins_of_the_Malay_States.pdf'],
      ['Jabatan Warisan Negara • objek warisan ketara', 'Department of National Heritage • tangible heritage objects', 'https://www.heritage.gov.my/ms/component/content/article/objek-warisan-ketara.html?Itemid=982&catid=17']
    ],
    graphic: {
      type: 'objects', title: ['Bahan, bentuk dan tanda pengenalan', 'Material, shape and identifying marks'],
      entries: [
        ['Sn', 'Timah', 'Tin', 'Antara nama sejarah ialah pitis, tra, bidur dan tampang.', 'Historical terms include pitis, tra, bidur and tampang.'],
        ['Au', 'Emas', 'Gold', 'Muzium merekodkan istilah kupang, mas dan dinar.', 'The museum records the terms kupang, mas and dinar.'],
        ['◎', 'Motif dan tulisan', 'Motifs and inscriptions', 'Bandingkan kedua-dua muka dengan contoh berkatalog.', 'Compare both sides with catalogued examples.']
      ]
    },
    sections: [
      ['Satu rantau, beberapa tradisi mata wang', 'One region, several monetary traditions', 0, [
        ['Pameran Works on Metal oleh Muzium dan Galeri Seni Bank Negara Malaysia mengenal pasti Kedah sebagai antara pengeluar syiling Kesultanan Melayu yang terawal. Muzium itu menyifatkan tarikh seawal abad ke-13 sebagai anggaran. Melaka, Pahang, Johor dan beberapa negeri lain turut mengeluarkan mata wang. Nama kesultanan dan zaman perlu dikenal pasti secara khusus apabila menerangkan sesuatu objek.', 'The Bank Negara Malaysia Museum and Art Gallery’s Works on Metal exhibition identifies Kedah as one of the earliest coin issuers among the Malay Sultanates. The museum presents the dating as early as the 13th century as an estimate. Melaka, Pahang, Johor and other states also issued currency. Identify the specific sultanate and period when describing an object.']
      ]],
      ['Timah dan emas', 'Tin and gold', 1, [
        ['Timah, yang dikaitkan rapat dengan kegiatan perlombongan tempatan, turut digunakan sebagai wang. Pameran Keringat mencatat nama pitis, tra, bidur dan tampang bagi wang timah, serta kupang, mas dan dinar untuk wang emas. Nama dan bentuk berbeza mengikut keluaran, maka bahan sahaja belum mencukupi untuk mengenal pasti sesebuah syiling.', 'Tin, closely associated with local mining, was also used as money. The Tales of Our Forefathers exhibition records pitis, tra, bidur and tampang among terms for tin currency, and kupang, mas and dinar for gold. Terms and shapes vary by issue, so material alone is insufficient to identify a coin.'],
        ['Kajian koleksi yang diterbitkan melalui ICOMON merekodkan pengeluaran wang timah Kedah untuk kegunaan tempatan sejak awal abad ke-17. Ini merujuk kepada kelompok wang timah dalam kajian tersebut, sementara tarikh awal dalam pameran BNM merangkumi sejarah syiling Kedah yang lebih luas.', 'The collection study published through ICOMON records the production of Kedah tin cash for local use from the early 17th century. That date refers to the group discussed in the study. The earlier date in the BNM exhibit concerns the broader history of Kedah coinage.']
      ]],
      ['Cara membandingkan contoh', 'How to compare examples', 3, [
        ['Syiling emas kijang disenaraikan sebagai objek warisan ketara. Apabila membandingkan satu contoh dengan katalog, lihat gambar kedua-dua muka, catat berat dan bentuk, dan periksa tulisan atau motif yang masih boleh dibaca. Nyatakan butiran yang belum pasti supaya penerangan tidak lebih pasti daripada bukti objek.', 'The gold kijang coin is listed as a tangible heritage object. When comparing an example with a catalogue, look at both sides, note its weight and shape, and check any legible inscription or motif. Record uncertainties so the description reflects the strength of the evidence.']
      ]]
    ]
  },
  'duit-kertas-dunia': {
    sources: [
      ['U.S. Currency Education Program • tanda pengenalan', 'U.S. Currency Education Program • banknote identifiers', 'https://www.uscurrency.gov/denominations/bank-note-identifiers/'],
      ['U.S. Currency Education Program • soalan tentang nota bintang', 'U.S. Currency Education Program • star-note FAQ', 'https://www.uscurrency.gov/about-us/frequently-asked-questions'],
      ['Warisan Numismatic House • awalan dan Federal Reserve Bank', 'Warisan Numismatic House • prefixes and Federal Reserve banks', wnh + '/2023/02/23/duit-kertas-amerika-prefix-dan-federal-reserve-bank/']
    ],
    graphic: {
      type: 'serial', title: ['Cara membaca contoh nombor siri AS', 'How to read a sample US serial number'],
      entries: [
        ['P', 'Huruf siri', 'Series letter', 'P menandakan siri 2017A.', 'P represents series 2017A.'],
        ['B', 'Daerah Rizab Persekutuan', 'Federal Reserve district', 'B sepadan dengan penunjuk B2, New York.', 'B corresponds to B2, New York.'],
        ['00012345', 'Nombor contoh', 'Sample digits', 'Rentetan ini ditunjukkan untuk menerangkan susun atur.', 'These digits demonstrate the layout.'],
        ['★', 'Akhiran bintang', 'Star suffix', 'Menunjukkan nota gantian dalam proses pengeluaran.', 'Identifies a replacement in production.']
      ]
    },
    sections: [
      ['Mula dengan pengeluar, denominasi dan siri', 'Start with issuer, denomination and series', 0, [
        ['Pada wang kertas dunia, sistem nombor siri berbeza mengikut pengeluar. Wang Rizab Persekutuan Amerika menjadi contoh yang berguna kerana tanda pengenalan pada wang tersebut direkodkan secara terbuka. Tahun siri boleh merujuk kepada kelulusan reka bentuk atau pengenalan tandatangan baharu. Tarikh itu membantu mengenal pasti siri, sementara tarikh cetakan bagi sehelai wang memerlukan bukti yang lebih khusus.', 'Serial-number systems vary by issuer. US Federal Reserve notes offer a useful example because their identifiers are publicly documented. A series year can refer to approval of a design or the introduction of a new signature. It identifies a series, while dating the printing of an individual note requires more specific evidence.']
      ]],
      ['Huruf pertama, huruf kedua dan meterai', 'First letter, second letter and seal', 0, [
        ['Contoh grafik menggunakan susun atur yang diterangkan oleh U.S. Currency Education Program bagi wang $5, $10, $20, $50 dan $100 dengan awalan dua huruf. Huruf pertama mengenal pasti siri. Huruf kedua sepadan dengan huruf pada penunjuk daerah; contohnya B2 menunjukkan New York. Wang $1 dan $2 mempunyai meterai daerah tersendiri. Semak denominasi dan reka bentuk dahulu sebelum menggunakan carta awalan.', 'The graphic follows the two-letter prefix layout documented by the U.S. Currency Education Program for $5, $10, $20, $50 and $100 notes. The first letter identifies the series. The second matches the letter in the district indicator, such as B2 for New York. The $1 and $2 notes use a district seal. Check the denomination and design before using a prefix chart.']
      ]],
      ['Bagaimana membaca tanda bintang', 'How to read the star', 1, [
        ['Bintang pada akhir nombor siri menandakan nota gantian yang digunakan dalam proses pengeluaran. Dalam inventori koleksi, catat nombor siri seperti dicetak, termasuk bintang. Untuk keterangan yang lengkap, simpan juga siri, denominasi, keadaan dan foto dua muka.', 'A star at the end of the serial number identifies a replacement note used in production. In a collection inventory, record the serial as printed, including the star. For a fuller description, also keep the series, denomination, condition and photos of both sides.']
      ]]
    ]
  },
  'panduan-koleksi-duit-lama': {
    sources: [
      ['Warisan Numismatic House • panduan mengumpul duit lama', 'Warisan Numismatic House • collecting old money', collectorGuide],
      ['U.S. Mint • mula mengumpul syiling', 'U.S. Mint • get started collecting coins', mint + '/get-started-collecting-coins'],
      ['PMG • panduan membeli wang kertas', 'PMG • banknote buying guide', pmg + '/about/banknote-buying-guide/'],
      ['Bank Negara Malaysia • siri mata wang terdahulu', 'Bank Negara Malaysia • past currency series', bnmSeries]
    ],
    graphic: {
      type: 'timeline', title: ['Dari minat ke inventori pertama', 'From an interest to your first inventory'],
      entries: [
        ['1', 'Tentukan tema', 'Choose a theme', 'Pilih negara, denominasi, siri atau motif.', 'Pick a country, denomination, series or motif.'],
        ['2', 'Semak item', 'Check the item', 'Bandingkan sumber, foto dua muka dan keadaan.', 'Compare references, both sides and condition.'],
        ['3', 'Catat perolehan', 'Record the acquisition', 'Rekodkan asal, foto, harga dan lokasi.', 'Log provenance, photos, price and location.']
      ]
    },
    sections: [
      ['Bina koleksi kecil dengan tema jelas', 'Build a small collection around a theme', 1, [
        ['Mulakan dengan tiga hingga lima item yang menjawab satu minat: misalnya syiling satu negara, satu denominasi merentasi siri, atau perubahan corak wang kertas. U.S. Mint menyenaraikan negara, zaman, kemasan dan tanda kilang sebagai tema lazim. Sasaran kecil membantu anda melihat hubungan antara item, membuat senarai yang belum dijumpai dan menetapkan perbelanjaan awal.', 'Start with three to five objects that answer one interest: coins from one country, a denomination across several series, or changing banknote designs. The U.S. Mint lists country, time period, finish and mint mark among common themes. A small goal helps you see relationships, note gaps and set an initial budget.'],
        ['Bagi koleksi Malaysia, bandingkan imej dan huraian dengan siri mata wang terdahulu yang diterbitkan oleh Bank Negara Malaysia. Mulakan senarai anda dengan denominasi, siri, dan satu ciri yang membezakan setiap contoh.', 'For a Malaysian collection, compare images and descriptions with Bank Negara Malaysia’s past currency series. Start your list with denomination, series and one identifying feature for each example.']
      ]],
      ['Semak satu item sebelum membeli', 'Check an item before buying', 2, [
        ['Padankan denominasi dan siri pada gambar dengan keterangan. Periksa kedua-dua muka, minta gambar dekat bagi kecacatan yang dinyatakan, dan lihat sama ada gred itu diberikan oleh penjual atau penggred bebas. Jika disahkan oleh pihak ketiga, semak maklumat pada label dan nombor pensijilan dengan perkhidmatan penggredan. Catat jumlah yang dipersetujui termasuk penghantaran sebelum membayar.', 'Match the stated denomination and series against the photos. Check both sides, request close-ups of disclosed flaws and identify who assessed the grade. If there is third-party certification, check the label and certification number with the grading service. Record the agreed total including delivery before paying.']
      ]],
      ['Bina rekod sejak item pertama', 'Keep records from the first item', 0, [
        ['Sediakan sarung atau pemegang yang sesuai sebelum menerima item. Gunakan nombor inventori ringkas, kemudian rekod sumber, tarikh perolehan, gambar dan lokasi penyimpanan. Apabila menjumpai varian baharu, gunakan rekod itu untuk menentukan sama ada ia mengisi jurang atau mengulangi item sedia ada.', 'Prepare a suitable sleeve or holder before the item arrives. Use a simple inventory number, then record the source, acquisition date, photos and storage location. When you find another variant, use the record to see whether it fills a gap or duplicates what you own.']
      ]]
    ]
  },
  'duit-kertas-pertama-malaysia': {
    sources: [
      ['Bank Negara Malaysia • siri wang kertas pertama', 'Bank Negara Malaysia • first banknote series', firstSeries],
      ['Bank Negara Malaysia • peralihan pengeluaran wang', 'Bank Negara Malaysia • transition of currency issuance', bnmSeries],
      ['Muzium dan Galeri Seni BNM • galeri wang kertas 1967', 'BNM Museum and Art Gallery • 1967 banknote gallery', museum + '/bnm60th/360vr/files/1stEra/FIRST_SERIES_BANKNOTES.pdf'],
      ['Warisan Numismatic House • duit kertas siri pertama', 'Warisan Numismatic House • first-series banknotes', wnh + '/2021/03/22/duit-kertas-siri-pertama-malaysia/']
    ],
    graphic: {
      type: 'timeline', title: ['Perubahan siri pertama', 'Changes across the first series'],
      entries: [
        ['1967', 'Keluaran pertama', 'Initial issue', 'Lima denominasi: $1, $5, $10, $50 dan $100.', 'Five denominations: $1, $5, $10, $50 and $100.'],
        ['1968', 'Denominasi $1,000', '$1,000 denomination', 'Wang $1,000 dikeluarkan pada 2 September.', 'The $1,000 note was issued on 2 September.'],
        ['1972', 'Ejaan baharu', 'New spelling', 'Ejaan dikemas kini sambil mengekalkan reka bentuk asas.', 'Spelling changed while the basic designs remained.'],
        ['1982', 'Tandatangan baharu', 'New signature', 'Keluaran awal tahun membawa tandatangan Abdul Aziz Taha.', 'Early-year issues carried Abdul Aziz Taha’s signature.']
      ]
    },
    sections: [
      ['Peralihan kepada Bank Negara Malaysia', 'Transition to Bank Negara Malaysia', 1, [
        ['Lembaga Pesuruhjaya Mata Wang Malaya dan British Borneo terus mengeluarkan wang sehingga 12 Jun 1967. Bank Negara Malaysia mengambil alih kuasa pengeluaran dan memperkenalkan wang kertasnya sendiri. Wang Malaya lama tetap beredar bersama wang Malaysia baharu sehingga penarikan taraf wang sah pada 16 Januari 1969, menurut rekod Bank Negara Malaysia.', 'The Board of Commissioners of Currency Malaya and British Borneo continued issuing currency until 12 June 1967. Bank Negara Malaysia took over issuance and introduced its own banknotes. Old Malayan notes circulated alongside the new Malaysian currency until they were demonetised on 16 January 1969, according to Bank Negara Malaysia.']
      ]],
      ['Reka bentuk dan tanda keselamatan', 'Design and security features', 2, [
        ['Potret Yang di-Pertuan Agong pertama tertera di hadapan bersama nilai muka dan tandatangan Gabenor Tun Ismail Mohamed Ali pada keluaran awal. Bahagian belakang memaparkan logo Bank Negara Malaysia dengan corak geometri. Bank Negara Malaysia menerangkan tera air kepala harimau di sebelah kiri dan benang keselamatan di sebelah kanan. Galeri rasmi menunjukkan rupa hadapan dan belakang untuk lima denominasi awal.', 'The front carried a portrait of the first Yang di-Pertuan Agong, with the face value and the signature of Governor Tun Ismail Mohamed Ali on early issues. The reverse showed the Bank Negara Malaysia logo against geometric patterns. BNM describes a tiger-head watermark on the left and a security thread on the right. The official gallery shows both sides of the five original denominations.']
      ]],
      ['Ejaan dan tandatangan sebagai petunjuk', 'Spelling and signatures as clues', 0, [
        ['Selepas sistem ejaan baharu Bahasa Melayu mula digunakan pada Ogos 1972, keluaran siri ini menggunakan ejaan baharu sambil mengekalkan reka bentuk asas. Pada $10, SA-PULOH berubah menjadi SEPULUH. Pada awal 1982, enam denominasi dikeluarkan dengan tandatangan Gabenor ketiga, Tan Sri Abdul Aziz bin Haji Taha. Apabila membandingkan dua wang yang kelihatan serupa, semak denominasi, ejaan dan tandatangan bersama-sama.', 'Following the adoption of the new Malay spelling system in August 1972, issues in this series adopted the updated spellings while keeping the basic designs. On the $10 note, SA-PULOH became SEPULUH. In early 1982, six denominations were issued with the signature of the third governor, Tan Sri Abdul Aziz bin Haji Taha. When comparing two notes that look alike, check denomination, spelling and signature together.']
      ]]
    ]
  }
};
