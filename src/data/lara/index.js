/* =========================================================
   LARA KNOWLEDGE BASE
   JELAJAH JEPARA

   Seluruh skenario pengetahuan LARA berada dalam satu file.
   Setiap skenario berisi:
   - id
   - category
   - title
   - triggers
   - keywords
   - answer
   - sources
   - related
========================================================= */

/* =========================================================
   REFERENCE SOURCES
========================================================= */

const SOURCE = {
  jeparaTourism: {
    id: "jepara-tourism",
    title: "Destinasi Wisata Kabupaten Jepara",
    publisher: "Pemerintah Kabupaten Jepara",
    url: "https://jepara.go.id/wisata",
  },

  jeparaTourismData: {
    id: "jepara-tourism-data",
    title: "Data Objek Wisata Kabupaten Jepara",
    publisher: "SAMUDRA Kabupaten Jepara",
    url: "https://samudra.jepara.go.id/data/pariwisata/objek-wisata",
  },

  karimunjawa: {
    id: "karimunjawa-national-park",
    title: "Profil Taman Nasional Karimunjawa",
    publisher: "Kementerian Kehutanan",
    url: "https://ksdae.kehutanan.go.id/kawasan-konservasi/100242018/",
  },

  museumKartini: {
    id: "museum-kartini",
    title: "Museum R.A. Kartini Jepara",
    publisher: "Kementerian Kebudayaan",
    url: "https://museum.kemenbud.go.id/museum/profile/museum%2Bra%2Bkartini%2Bjepara",
  },

  ratukalinyamat: {
    id: "ratu-kalinyamat",
    title: "Ratu Kalinyamat dan Sejarah Jepara",
    publisher: "Kabar Jepara",
    url: "https://berita.jepara.go.id/pemkab-jepara-siapkan-10-juta-rupiah-untuk-pemenang-sayembara-menuju-monumen-ratu-kalinyamat/",
  },

  masjidMantingan: {
    id: "masjid-mantingan",
    title: "Pengembangan Kompleks Masjid-Makam Mantingan",
    publisher: "Jurnal Konservasi Cagar Budaya",
    url: "https://borobudur.kemdikbud.go.id/index.php/jurnalkonservasicagarbudaya/article/download/156/135/269",
  },

  perangObor: {
    id: "perang-obor",
    title: "Perang Obor Tegalsambi",
    publisher: "Warisan Budaya Takbenda Indonesia",
    url: "https://budaya.data.kemdikbud.go.id/wbtb/objek/AA001475",
  },

  lomban: {
    id: "lomban",
    title: "Tradisi Lomban Jepara",
    publisher: "Warisan Budaya Takbenda Indonesia",
    url: "https://budaya.data.kemdikbud.go.id/wbtb/objek/AA001474",
  },

  baratan: {
    id: "baratan",
    title: "Ribuan Warga Antusias Meriahkan Tradisi Baratan Kalinyamatan",
    publisher: "Kabar Jepara",
    url: "https://berita.jepara.go.id/ribuan-warga-antusias-meriahkan-tradisi-baratan-kalinyamatan-2026/",
  },

  jembul: {
    id: "jembul-tulakan",
    title: "Empat Jembul Diarak, Sumpah Ratu Kalinyamat Hidup dalam Tradisi Tulakan",
    publisher: "Pemerintah Provinsi Jawa Tengah",
    url: "https://jatengprov.go.id/beritadaerah/empat-jembul-diarak-sumpah-ratu-kalinyamat-hidup-dalam-tradisi-tulakan/",
  },

  ukirJepara: {
    id: "ukir-jepara",
    title: "Ukir Jepara",
    publisher: "Warisan Budaya Takbenda Indonesia",
    url: "https://budaya.data.kemdikbud.go.id/wbtb/objek/AA000522",
  },

  ukirJeparaTravel: {
    id: "ukir-jepara-travel",
    title: "Kerajinan Ukir Jepara: Warisan Seni yang Mendunia",
    publisher: "Indonesia Travel",
    url: "https://www.indonesia.travel/id/id/travel-ideas/culture/jepara-woodcarving",
  },

  tenunTroso: {
    id: "tenun-troso",
    title: "Tenun Troso Khas Jepara",
    publisher: "Indonesia Travel",
    url: "https://www.indonesia.travel/id/id/travel-ideas/culture/tenun-troso",
  },

  pindangSerani: {
    id: "pindang-serani",
    title: "Pindang Serani Telukawur: Cita Rasa Laut yang Menjadi Potensi Kuliner Unggulan Desa",
    publisher: "SMART KARTINI Kabupaten Jepara",
    url: "https://pkk.jepara.go.id/kegiatan/pindang-serani-telukawur-cita-rasa-laut-yang-menjadi-potensi-kuliner-unggulan-desa",
  },

  horokHorok: {
    id: "horok-horok",
    title: "Kuliner Jawa: Horok-horok",
    publisher: "PUI Javanologi Universitas Sebelas Maret",
    url: "https://javanologi.uns.ac.id/2023/04/27/javanologi-explore-kuliner-jawa-horok-horok/",
  },

  bentengPortugis: {
    id: "benteng-portugis",
    title: "Rencana Pembangunan Daerah Kabupaten Jepara",
    publisher: "Pemerintah Kabupaten Jepara",
    url: "https://jepara.go.id/storage/2025/11/PERBUP-NOMOR-9-TAHUN-2022-TENTANG-RENCANA-PEMBANGUNAN-DAERAH-RPD-KAB.-JEPARA-TAHUN-2023-2026_compressed.pdf",
  },

  mantinganResearch: {
    id: "mantingan-research",
    title: "Tanda Visual Surya Majapahit dalam Relief Masjid Mantingan",
    publisher: "Garuda Kemdikbud",
    url: "https://download.garuda.kemdikbud.go.id/article.php?article=1621013&title=TANDA+VISUAL+SURYA+MAJAPAHIT+DALAM+RELIEF+MASJID+SEBAGAI+KONSEP+KOMUNIKASI+VISUAL&val=11259",
  },

  rpdJepara: {
    id: "rpd-jepara",
    title: "Rencana Pembangunan Daerah Kabupaten Jepara Tahun 2023–2026",
    publisher: "Pemerintah Kabupaten Jepara",
    url: "https://jepara.go.id/storage/2025/11/PERBUP-NOMOR-9-TAHUN-2022-TENTANG-RENCANA-PEMBANGUNAN-DAERAH-RPD-KAB.-JEPARA-TAHUN-2023-2026_compressed.pdf",
  },
};


/* =========================================================
   LARA SCENARIOS
========================================================= */

export const LARA_SCENARIOS = [

  /* =======================================================
     01. GENERAL KNOWLEDGE
  ======================================================= */

  {
    id: "profil-jepara",
    category: "general",
    title: "Mengenal Kabupaten Jepara",

    triggers: [
      "apa itu jepara",
      "jelaskan tentang jepara",
      "ceritakan tentang jepara",
      "profil kabupaten jepara",
      "jepara itu dimana",
      "mengenal jepara",
      "jepara terkenal dengan apa",
    ],

    keywords: [
      "bumi kartini",
      "jawa tengah",
      "ukiran",
      "karimunjawa",
      "tenun troso",
      "kabupaten",
      "kota ukir",
    ],

    answer: `
Jepara merupakan salah satu kabupaten di Provinsi Jawa Tengah yang memiliki identitas kuat dalam bidang sejarah, seni, kerajinan, budaya, dan pariwisata. Daerah ini dikenal luas dengan sebutan Bumi Kartini karena menjadi tempat kelahiran Raden Ajeng Kartini, tokoh yang dikenal melalui perjuangannya dalam memperluas kesempatan pendidikan dan emansipasi perempuan.

Nama Jepara juga sangat erat dengan seni ukir kayu. Keterampilan para pengukir berkembang menjadi salah satu identitas ekonomi dan budaya daerah. Selain itu, Jepara memiliki sentra Tenun Troso yang berada di Kecamatan Pecangaan, serta berbagai tradisi masyarakat seperti Perang Obor, Pesta Lomban, dan Baratan.

Dari sisi pariwisata, Jepara memiliki pilihan destinasi yang beragam. Pengunjung dapat menemukan wisata pantai, kawasan sejarah, desa kerajinan, hingga kawasan konservasi bahari di Taman Nasional Karimunjawa.

Karakter Jepara tidak hanya terbentuk dari satu daya tarik. Sejarah, keterampilan masyarakat, kehidupan pesisir, dan kekayaan alamnya saling melengkapi sehingga menjadikan daerah ini memiliki cerita yang menarik untuk ditelusuri.
    `.trim(),

    sources: [
      SOURCE.jeparaTourism,
      SOURCE.jeparaTourismData,
      SOURCE.ukirJepara,
      SOURCE.tenunTroso,
    ],

    related: [
      "Apa saja tempat wisata populer di Jepara?",
      "Mengapa Jepara dikenal sebagai Kota Ukir?",
      "Siapa R.A. Kartini?",
      "Apa saja tradisi khas masyarakat Jepara?",
    ],
  },


  {
    id: "rekomendasi-wisata-jepara",
    category: "destinations",
    title: "Rekomendasi Wisata di Jepara",

    triggers: [
      "rekomendasi wisata jepara",
      "tempat wisata di jepara",
      "wisata menarik di jepara",
      "destinasi wisata jepara",
      "wisata yang wajib dikunjungi di jepara",
      "jalan jalan di jepara",
      "liburan di jepara",
    ],

    keywords: [
      "pantai",
      "karimunjawa",
      "benteng",
      "museum",
      "air terjun",
      "pulau",
      "wisata sejarah",
    ],

    answer: `
Jepara memiliki beragam destinasi yang dapat disesuaikan dengan minat perjalananmu. Apabila kamu menyukai wisata bahari, Pantai Bandengan dan Pantai Kartini dapat menjadi pilihan untuk menikmati suasana pesisir. Pantai Kartini juga dikenal dengan keberadaan Kura-Kura Ocean Park dan dermaga penyeberangan menuju Karimunjawa.

Untuk perjalanan yang lebih berorientasi pada alam, kamu dapat mempertimbangkan Taman Nasional Karimunjawa yang terkenal dengan ekosistem laut, pantai, mangrove, serta terumbu karangnya. Sementara itu, Air Terjun Songgolangit menawarkan pengalaman wisata alam di wilayah Kecamatan Kembang.

Jika tertarik dengan sejarah, ada Benteng Portugis di Kecamatan Donorojo dan Museum R.A. Kartini di pusat Kabupaten Jepara. Kamu juga dapat mengunjungi kompleks Masjid dan Makam Mantingan untuk melihat peninggalan sejarah dan ragam ornamen ukirnya.

Agar perjalanan lebih bermakna, cobalah menggabungkan beberapa jenis wisata. Misalnya, mengunjungi sentra ukir di Mulyoharjo, melihat koleksi sejarah di Museum Kartini, lalu menikmati suasana pantai. Sebelum berangkat, pastikan kembali informasi akses, jam operasional, biaya, dan kondisi destinasi karena dapat berubah.
    `.trim(),

    sources: [
      SOURCE.jeparaTourism,
      SOURCE.jeparaTourismData,
    ],

    related: [
      "Apa yang menarik dari Pantai Kartini?",
      "Bagaimana keunikan Karimunjawa?",
      "Apa sejarah Benteng Portugis?",
      "Di mana sentra ukir Jepara?",
    ],
  },


  /* =======================================================
     02. DESTINATIONS
  ======================================================= */

  {
    id: "karimunjawa",
    category: "destinations",
    title: "Taman Nasional Karimunjawa",

    triggers: [
      "karimunjawa",
      "wisata karimunjawa",
      "pulau karimunjawa",
      "taman nasional karimunjawa",
      "keindahan karimunjawa",
      "tentang karimunjawa",
    ],

    keywords: [
      "snorkeling",
      "diving",
      "terumbu karang",
      "pantai putih",
      "pulau",
      "laut",
      "wisata bahari",
    ],

    answer: `
Karimunjawa merupakan gugusan kepulauan di Laut Jawa yang secara administratif termasuk wilayah Kabupaten Jepara, Jawa Tengah. Kawasan ini dikenal dengan panorama laut, pantai berpasir putih, pulau-pulau kecil, serta kekayaan ekosistem bawah lautnya.

Kawasan tersebut dikelola sebagai Taman Nasional Karimunjawa. Berdasarkan profil Kementerian Kehutanan, luas kawasannya sekitar 111.622,70 hektare dan sebagian besar merupakan wilayah perairan. Ekosistem yang terdapat di dalamnya meliputi hutan hujan tropis dataran rendah, hutan pantai, hutan mangrove, dan terumbu karang.

Keanekaragaman tersebut menjadikan Karimunjawa penting bukan hanya sebagai destinasi wisata, tetapi juga sebagai kawasan perlindungan habitat berbagai jenis flora dan fauna. Pengunjung dapat mengenal kehidupan bawah laut melalui kegiatan wisata bahari seperti snorkeling dan diving dengan tetap memperhatikan ketentuan konservasi.

Perjalanan ke Karimunjawa membutuhkan perencanaan tersendiri karena akses utamanya menggunakan transportasi laut maupun layanan penerbangan yang tersedia. Jadwal kapal, kondisi cuaca, dan aktivitas penyeberangan dapat berubah. Sebaiknya periksa informasi dari operator dan pengelola sebelum berangkat.

Ketika berwisata, hindari menyentuh atau menginjak terumbu karang, membuang sampah ke laut, serta mengganggu satwa. Menjaga ekosistem merupakan bagian penting dari pengalaman mengunjungi kawasan konservasi ini.
    `.trim(),

    sources: [
      SOURCE.karimunjawa,
      SOURCE.jeparaTourism,
    ],

    related: [
      "Apa saja ekosistem di Karimunjawa?",
      "Bagaimana cara menjaga terumbu karang?",
      "Apa aktivitas wisata yang bisa dilakukan di Karimunjawa?",
      "Bagaimana cara menuju Karimunjawa?",
    ],
  },


  {
    id: "pantai-kartini",
    category: "destinations",
    title: "Pantai Kartini",

    triggers: [
      "pantai kartini",
      "wisata pantai kartini",
      "lokasi pantai kartini",
      "apa yang menarik dari pantai kartini",
      "kura kura ocean park",
    ],

    keywords: [
      "wisata keluarga",
      "dermaga",
      "karimunjawa",
      "pantai jepara",
      "kura kura",
      "ocean park",
    ],

    answer: `
Pantai Kartini merupakan salah satu destinasi pesisir yang cukup dikenal di Kabupaten Jepara. Kawasan ini menjadi salah satu pintu aktivitas wisata bahari karena lokasinya berdekatan dengan dermaga penyeberangan menuju Karimunjawa dan Pulau Panjang.

Salah satu daya tarik yang dikenal pengunjung adalah Kura-Kura Ocean Park. Bangunan berbentuk kura-kura tersebut menjadi ikon kawasan wisata Pantai Kartini dan menjadi tempat rekreasi keluarga. Area pantainya juga dapat digunakan untuk menikmati suasana pesisir, melihat aktivitas perahu, dan menikmati pemandangan laut.

Pantai Kartini dapat menjadi titik awal untuk mengenal wisata bahari Jepara sebelum melanjutkan perjalanan ke pulau-pulau di sekitarnya. Namun, Pantai Kartini dan Karimunjawa merupakan dua destinasi berbeda. Pengunjung yang hendak menyeberang tetap perlu memperhatikan jadwal kapal serta ketentuan perjalanan.

Apabila kamu berencana berkunjung, periksa informasi tiket, jam operasional, dan fasilitas terkini melalui pengelola atau kanal resmi pariwisata Jepara.
    `.trim(),

    sources: [
      SOURCE.jeparaTourism,
      SOURCE.jeparaTourismData,
    ],

    related: [
      "Apa itu Kura-Kura Ocean Park?",
      "Bagaimana cara menuju Karimunjawa?",
      "Apa perbedaan Pantai Kartini dan Pantai Bandengan?",
    ],
  },


  {
    id: "pantai-bandengan",
    category: "destinations",
    title: "Pantai Bandengan",

    triggers: [
      "pantai bandengan",
      "pantai tirta samudra",
      "wisata bandengan",
      "lokasi pantai bandengan",
      "apa yang menarik di bandengan",
    ],

    keywords: [
      "pasir putih",
      "pantai",
      "berenang",
      "banana boat",
      "wisata keluarga",
      "pesisir",
    ],

    answer: `
Pantai Bandengan, yang juga dikenal dengan nama Pantai Tirta Samudra, merupakan salah satu wisata bahari di Kabupaten Jepara. Pantai ini berada di wilayah Kecamatan Jepara dan dikenal dengan kawasan pasir putih serta suasana pesisir yang menjadi daya tarik bagi wisatawan.

Karakter pantainya membuat kawasan ini cocok untuk kegiatan rekreasi seperti menikmati pemandangan laut, bermain di sekitar pantai, dan melakukan aktivitas wisata air yang disediakan oleh pengelola. Berbagai aktivitas dapat berubah mengikuti kondisi cuaca, ombak, dan kebijakan operasional.

Pantai Bandengan juga sering menjadi pilihan untuk liburan keluarga maupun kegiatan kelompok. Kawasan pesisirnya dapat dinikmati dengan bersantai sambil mengenal kehidupan masyarakat yang tinggal di sekitar pantai.

Saat berkunjung, tetap perhatikan batas aman berenang, petunjuk petugas, kondisi gelombang, dan kebersihan kawasan. Jangan meninggalkan sampah atau melakukan kegiatan yang merusak lingkungan pesisir.
    `.trim(),

    sources: [
      SOURCE.jeparaTourism,
      SOURCE.jeparaTourismData,
    ],

    related: [
      "Apa perbedaan Pantai Bandengan dan Pantai Kartini?",
      "Apa saja pantai lain di Jepara?",
      "Apa aktivitas yang bisa dilakukan di Pantai Bandengan?",
    ],
  },


  {
    id: "benteng-portugis",
    category: "destinations",
    title: "Benteng Portugis",

    triggers: [
      "benteng portugis",
      "wisata benteng portugis",
      "sejarah benteng portugis",
      "benteng portugis jepara",
      "lokasi benteng portugis",
    ],

    keywords: [
      "banyumanis",
      "donorojo",
      "sejarah",
      "pertahanan",
      "pantai",
      "situs sejarah",
    ],

    answer: `
Benteng Portugis merupakan salah satu destinasi wisata sejarah di Kabupaten Jepara. Lokasinya berada di Desa Banyumanis, Kecamatan Donorojo, wilayah utara Jepara. Kawasan ini memiliki posisi geografis di tepi pesisir sehingga menawarkan perpaduan antara pengalaman wisata sejarah dan panorama laut.

Keberadaan benteng tersebut berkaitan dengan sejarah hubungan politik dan pertahanan pada masa kerajaan-kerajaan di Jawa. Dalam dokumen perencanaan daerah Kabupaten Jepara, Benteng Portugis dicatat sebagai salah satu objek wisata cagar budaya dan ilmu pengetahuan. Karena itu, tempat ini menarik untuk dikunjungi oleh wisatawan yang ingin mengenal sisi sejarah Jepara selain wisata pantainya.

Ketika berkunjung, kamu dapat memperhatikan lingkungan benteng, posisi kawasan terhadap laut, serta kondisi geografisnya. Hal tersebut membantu memahami mengapa kawasan pesisir memiliki nilai strategis pada masa lalu.

Perlu dibedakan antara nama destinasi dan seluruh riwayat sejarahnya. Untuk memastikan rincian pembangunan, fungsi, dan kronologi benteng, sebaiknya merujuk pada penelitian sejarah atau dokumen resmi yang lebih spesifik. Pengunjung juga perlu menjaga situs dan tidak merusak struktur yang masih tersisa.
    `.trim(),

    sources: [
      SOURCE.bentengPortugis,
      SOURCE.jeparaTourismData,
    ],

    related: [
      "Di mana lokasi Benteng Portugis?",
      "Apa saja wisata sejarah di Jepara?",
      "Apa hubungan Jepara dengan sejarah maritim?",
    ],
  },


  {
    id: "songgolangit",
    category: "destinations",
    title: "Air Terjun Songgolangit",

    triggers: [
      "air terjun songgolangit",
      "songgolangit jepara",
      "wisata songgolangit",
      "lokasi air terjun songgolangit",
    ],

    keywords: [
      "air terjun",
      "kembang",
      "wisata alam",
      "hutan",
      "trekking",
      "pegunungan",
    ],

    answer: `
Air Terjun Songgolangit merupakan salah satu destinasi wisata alam yang berada di Kecamatan Kembang, Kabupaten Jepara. Berbeda dengan wisata pantai yang banyak ditemukan di wilayah pesisir Jepara, destinasi ini menawarkan suasana alam dengan aliran air terjun dan lingkungan hijau.

Kawasan air terjun dapat menjadi pilihan bagi pengunjung yang ingin menikmati suasana alam, fotografi lanskap, maupun perjalanan singkat di lingkungan yang lebih sejuk. Kondisi jalur dan akses menuju lokasi perlu diperhatikan, terutama setelah hujan karena permukaan tanah dapat menjadi licin.

Songgolangit juga memperlihatkan bahwa potensi wisata Jepara tidak hanya terletak pada pantai dan kepulauannya. Wilayah daratan Jepara memiliki bentang alam yang berbeda dan dapat menjadi bagian dari perjalanan wisata yang lebih beragam.

Sebelum berangkat, periksa kondisi akses serta informasi dari pengelola setempat. Selama berada di lokasi, hindari membuang sampah, merusak vegetasi, atau melakukan aktivitas yang membahayakan diri sendiri dan pengunjung lain.
    `.trim(),

    sources: [
      SOURCE.jeparaTourism,
      SOURCE.jeparaTourismData,
    ],

    related: [
      "Apa saja wisata alam di Jepara?",
      "Di kecamatan mana Songgolangit berada?",
      "Apa yang perlu disiapkan sebelum wisata alam?",
    ],
  },


  /* =======================================================
     03. HISTORY
  ======================================================= */

  {
    id: "ra-kartini",
    category: "history",
    title: "Raden Ajeng Kartini",

    triggers: [
      "r a kartini",
      "ra kartini",
      "raden ajeng kartini",
      "r a kartini jepara",
      "sejarah kartini",
      "siapa kartini",
      "perjuangan kartini",
    ],

    keywords: [
      "emansipasi",
      "perempuan",
      "pendidikan",
      "surat",
      "habis gelap terbitlah terang",
      "pahlawan nasional",
    ],

    answer: `
Raden Ajeng Kartini merupakan tokoh penting dalam sejarah Indonesia yang dikenal karena pemikirannya mengenai pendidikan dan kedudukan perempuan dalam masyarakat. Kartini lahir di Jepara pada 21 April 1879. Pengalaman hidup dan pengamatannya terhadap keterbatasan kesempatan pendidikan pada masa itu membentuk gagasan-gagasannya mengenai pentingnya pengetahuan serta kebebasan untuk berkembang.

Pemikiran Kartini dikenal luas melalui surat-surat yang ditulis kepada sahabat dan korespondensinya di Eropa. Surat-surat tersebut kemudian dihimpun dan diterbitkan dalam buku Habis Gelap Terbitlah Terang. Gagasan yang disampaikan di dalamnya masih sering dibahas dalam konteks pendidikan, kesetaraan kesempatan, dan perubahan sosial.

Hubungan Kartini dengan Jepara tetap dapat ditelusuri melalui berbagai tempat bersejarah, termasuk Museum R.A. Kartini. Museum tersebut menyimpan benda-benda peninggalan Kartini dan keluarganya serta koleksi sejarah yang berkaitan dengan Kabupaten Jepara.

Mengenal Kartini tidak cukup hanya mengingat tanggal kelahiran atau peringatan Hari Kartini. Hal yang lebih penting adalah memahami gagasannya tentang pendidikan, keberanian menyampaikan pemikiran, dan kesempatan bagi perempuan untuk berperan dalam kehidupan masyarakat.
    `.trim(),

    sources: [
      SOURCE.museumKartini,
    ],

    related: [
      "Di mana lokasi Museum R.A. Kartini?",
      "Apa isi buku Habis Gelap Terbitlah Terang?",
      "Mengapa Kartini dikenal sebagai tokoh emansipasi?",
    ],
  },


  {
    id: "museum-kartini",
    category: "history",
    title: "Museum R.A. Kartini Jepara",

    triggers: [
      "museum kartini",
      "museum ra kartini",
      "museum r a kartini jepara",
      "koleksi museum kartini",
      "sejarah museum kartini",
    ],

    keywords: [
      "sejarah",
      "koleksi",
      "sosrokartono",
      "peninggalan",
      "wisata edukasi",
      "museum",
    ],

    answer: `
Museum R.A. Kartini Jepara merupakan museum umum yang dikelola oleh Pemerintah Kabupaten Jepara melalui Dinas Pariwisata dan Kebudayaan. Museum ini didirikan untuk mengenang jasa, pengabdian, dan perjuangan Kartini sebagai perintis emansipasi perempuan Indonesia.

Pembangunannya dimulai pada 30 Maret 1975 dan museum tersebut diresmikan pada 21 April 1977. Museum ini tidak hanya menyajikan informasi mengenai Kartini, tetapi juga menyimpan benda-benda peninggalan keluarganya, termasuk peninggalan R.M.P. Sosrokartono, serta berbagai benda kuno hasil temuan di wilayah Jepara.

Dengan koleksi tersebut, museum dapat menjadi tempat belajar untuk memahami hubungan antara tokoh, sejarah keluarga, dan perkembangan daerah. Pengunjung dapat mengenal Jepara dari sudut pandang yang lebih luas, bukan hanya sebagai kawasan wisata pantai atau sentra kerajinan.

Museum ini cocok dikunjungi oleh pelajar, keluarga, maupun wisatawan yang tertarik pada sejarah. Untuk mengetahui jam kunjungan, biaya masuk, dan ketentuan terbaru, periksa informasi langsung dari pengelola museum sebelum datang.
    `.trim(),

    sources: [
      SOURCE.museumKartini,
      SOURCE.jeparaTourism,
    ],

    related: [
      "Siapa R.A. Kartini?",
      "Apa saja koleksi Museum Kartini?",
      "Apa wisata sejarah lain di Jepara?",
    ],
  },


  {
    id: "ratu-kalinyamat",
    category: "history",
    title: "Ratu Kalinyamat",

    triggers: [
      "ratu kalinyamat",
      "siapa ratu kalinyamat",
      "sejarah ratu kalinyamat",
      "retno kencono",
      "ratu kalinyamat jepara",
    ],

    keywords: [
      "pahlawan nasional",
      "sultan hadlirin",
      "jepara abad 16",
      "sejarah maritim",
      "kerajaan demak",
      "kepemimpinan perempuan",
    ],

    answer: `
Ratu Kalinyamat merupakan salah satu tokoh penting dalam sejarah Jepara pada abad ke-16. Nama aslinya dikenal sebagai Retna Kencana. Ia merupakan putri Sultan Trenggana dari Kesultanan Demak dan kemudian menjadi penguasa Jepara.

Dalam berbagai catatan sejarah, Ratu Kalinyamat dikenal sebagai pemimpin perempuan yang memiliki pengaruh dalam kehidupan politik dan maritim kawasan pesisir utara Jawa. Jepara pada masa itu memiliki posisi penting dalam kegiatan perdagangan dan hubungan antarkerajaan.

Kisah kehidupannya juga berkaitan dengan Sultan Hadlirin, suaminya, serta kompleks sejarah Mantingan. Nama Ratu Kalinyamat terus hidup dalam tradisi masyarakat, cerita sejarah, dan berbagai kegiatan kebudayaan di Jepara.

Ratu Kalinyamat telah memperoleh gelar Pahlawan Nasional pada 2023. Pengakuan tersebut memperkuat pentingnya mempelajari peran tokoh perempuan dalam sejarah Indonesia, terutama dalam kepemimpinan, strategi politik, dan perkembangan wilayah pesisir.

Untuk memahami sejarahnya secara lebih utuh, perlu membedakan antara catatan sejarah, sumber tertulis, dan kisah tradisi lisan yang berkembang di masyarakat.
    `.trim(),

    sources: [
      SOURCE.ratukalinyamat,
      SOURCE.jembul,
      SOURCE.museumKartini,
    ],

    related: [
      "Apa hubungan Ratu Kalinyamat dengan Mantingan?",
      "Siapa Sultan Hadlirin?",
      "Apa hubungan Ratu Kalinyamat dengan tradisi Jembul?",
    ],
  },


  {
    id: "masjid-mantingan",
    category: "history",
    title: "Masjid dan Makam Mantingan",

    triggers: [
      "masjid mantingan",
      "makam mantingan",
      "masjid makam mantingan",
      "sejarah mantingan",
      "relief masjid mantingan",
    ],

    keywords: [
      "1559",
      "ratu kalinyamat",
      "sultan hadlirin",
      "ukiran",
      "relief",
      "sejarah islam",
      "arsitektur",
    ],

    answer: `
Kompleks Masjid dan Makam Mantingan merupakan salah satu peninggalan sejarah penting di Kabupaten Jepara. Masjid ini diperkirakan didirikan pada 1559 Masehi berdasarkan candrasengkala yang terdapat pada bagian mihrab. Keberadaannya berkaitan erat dengan perkembangan Jepara pada masa pemerintahan Ratu Kalinyamat.

Salah satu hal yang membuat Masjid Mantingan menarik adalah panel-panel relief pada bagian bangunannya. Relief tersebut memperlihatkan ragam hias yang mempertemukan unsur budaya lokal, pengaruh Hindu-Buddha, Tionghoa, dan tradisi seni Islam. Keberagaman bentuk tersebut menjadi bukti bahwa perkembangan seni dan arsitektur di wilayah pesisir berlangsung melalui perjumpaan berbagai kebudayaan.

Kompleks Mantingan juga memiliki hubungan sejarah dengan Sultan Hadlirin dan Ratu Kalinyamat. Karena itu, tempat ini tidak hanya memiliki fungsi sebagai tempat ibadah dan ziarah, tetapi juga menjadi ruang untuk mempelajari sejarah, seni kriya, dan perkembangan kebudayaan Jepara.

Saat berkunjung, pengunjung sebaiknya menjaga ketenangan, menghormati kegiatan ibadah, serta tidak menyentuh atau merusak relief dan bagian bangunan bersejarah.
    `.trim(),

    sources: [
      SOURCE.masjidMantingan,
      SOURCE.mantinganResearch,
    ],

    related: [
      "Siapa Ratu Kalinyamat?",
      "Mengapa relief Masjid Mantingan unik?",
      "Apa hubungan Masjid Mantingan dengan seni ukir Jepara?",
    ],
  },


  /* =======================================================
     04. CULTURE AND TRADITIONS
  ======================================================= */

  {
    id: "budaya-jepara",
    category: "culture",
    title: "Warisan Budaya Jepara",

    triggers: [
      "budaya jepara",
      "seni budaya jepara",
      "tradisi jepara",
      "warisan budaya jepara",
      "kebudayaan masyarakat jepara",
      "apa saja budaya jepara",
    ],

    keywords: [
      "perang obor",
      "lomban",
      "baratan",
      "jembul",
      "ukir",
      "tenun troso",
      "tradisi",
    ],

    answer: `
Warisan budaya Jepara tumbuh dari kehidupan masyarakat pesisir, sejarah kerajaan, kegiatan keagamaan, serta keterampilan para perajin. Kebudayaan daerah ini tidak hanya terlihat melalui bangunan atau benda bersejarah, tetapi juga melalui tradisi yang terus dilaksanakan dan diwariskan oleh masyarakat.

Beberapa tradisi yang dikenal di Jepara antara lain Perang Obor di Desa Tegalsambi, Pesta Lomban yang berkaitan dengan kehidupan masyarakat nelayan dan perayaan Syawalan, Baratan di wilayah Kalinyamatan, serta Jembul Tulakan di Kecamatan Donorojo. Setiap tradisi memiliki latar belakang, rangkaian kegiatan, dan penafsiran nilai yang berkembang dalam masyarakat.

Selain tradisi, Jepara memiliki warisan keterampilan yang kuat melalui seni ukir kayu dan Tenun Troso. Kedua kerajinan tersebut memperlihatkan bagaimana pengetahuan, teknik, dan kreativitas diwariskan serta dikembangkan oleh generasi berikutnya.

Mempelajari budaya Jepara berarti memahami hubungan antara sejarah, lingkungan, kepercayaan, mata pencaharian, dan kehidupan sosial masyarakatnya. Karena itu, setiap tradisi sebaiknya dipahami berdasarkan konteks lokal dan sumber yang menjelaskannya.
    `.trim(),

    sources: [
      SOURCE.perangObor,
      SOURCE.lomban,
      SOURCE.baratan,
      SOURCE.jembul,
      SOURCE.ukirJepara,
      SOURCE.tenunTroso,
    ],

    related: [
      "Apa makna tradisi Perang Obor?",
      "Apa itu Pesta Lomban?",
      "Bagaimana sejarah Baratan?",
      "Apa keunikan Jembul Tulakan?",
    ],
  },


  {
    id: "perang-obor",
    category: "culture",
    title: "Tradisi Perang Obor Tegalsambi",

    triggers: [
      "perang obor",
      "tradisi perang obor",
      "perang obor tegalsambi",
      "sejarah perang obor",
      "asal usul perang obor",
      "makna perang obor",
    ],

    keywords: [
      "tegalsambi",
      "ki gemblong",
      "kyai babadan",
      "sedekah bumi",
      "obor",
      "tradisi desa",
    ],

    answer: `
Perang Obor merupakan tradisi budaya masyarakat Desa Tegalsambi, Kecamatan Tahunan, Kabupaten Jepara. Tradisi ini dikenal melalui prosesi ketika sejumlah peserta saling berhadapan dengan membawa gulungan atau ikatan pelepah kelapa yang dibakar sebagai obor.

Di balik bentuk pertunjukannya, Perang Obor berkaitan dengan cerita rakyat mengenai Ki Gemblong dan Kyai Babadan. Dalam kisah yang diwariskan masyarakat, Ki Gemblong bertugas menggembalakan ternak milik Kyai Babadan. Konflik yang muncul dalam cerita tersebut kemudian menjadi bagian dari legenda yang menjelaskan asal-usul tradisi.

Perang Obor juga menjadi bagian dari rangkaian sedekah bumi masyarakat Tegalsambi. Tradisi ini mengandung ungkapan rasa syukur dan harapan akan keselamatan serta keberkahan bagi kehidupan warga.

Nilai pentingnya bukan hanya terletak pada atraksi api, tetapi juga pada keterlibatan masyarakat dalam menjaga tradisi, menghormati cerita leluhur, dan memperkuat hubungan sosial. Karena melibatkan api, pelaksanaan tradisi membutuhkan pengaturan keselamatan bagi peserta dan penonton.
    `.trim(),

    sources: [
      SOURCE.perangObor,
    ],

    related: [
      "Siapa Ki Gemblong dalam legenda Perang Obor?",
      "Di mana Perang Obor dilaksanakan?",
      "Apa hubungan Perang Obor dengan sedekah bumi?",
    ],
  },


  {
    id: "pesta-lomban",
    category: "culture",
    title: "Pesta Lomban Jepara",

    triggers: [
      "pesta lomban",
      "lomban jepara",
      "tradisi lomban",
      "sedekah laut jepara",
      "syawalan jepara",
      "kirab lomban",
    ],

    keywords: [
      "nelayan",
      "syawalan",
      "laut",
      "kerbau",
      "masyarakat pesisir",
      "tradisi bahari",
    ],

    answer: `
Pesta Lomban merupakan salah satu tradisi budaya masyarakat Jepara yang erat kaitannya dengan kehidupan pesisir dan masyarakat nelayan. Tradisi ini dikenal sebagai bagian dari perayaan Syawalan, yaitu kegiatan masyarakat setelah menjalani bulan Ramadan dan merayakan Idulfitri.

Lomban berkembang sebagai ruang pertemuan masyarakat pesisir untuk merayakan kebersamaan sekaligus mengungkapkan rasa syukur. Dalam perkembangannya, rangkaian kegiatan dapat mencakup aktivitas di kawasan pantai, kirab, dan kegiatan budaya yang melibatkan masyarakat serta kelompok nelayan.

Tradisi ini menunjukkan bahwa laut memiliki posisi penting dalam kehidupan masyarakat Jepara. Laut bukan hanya menjadi sumber mata pencaharian, tetapi juga menjadi bagian dari identitas sosial dan budaya masyarakat pesisir.

Ketika menyaksikan Pesta Lomban, pengunjung dapat mempelajari hubungan antara tradisi, kehidupan nelayan, dan nilai kebersamaan. Penghormatan terhadap tradisi juga perlu disertai kepedulian terhadap lingkungan laut, terutama dengan menjaga kebersihan kawasan pesisir dan tidak mengganggu aktivitas masyarakat.
    `.trim(),

    sources: [
      SOURCE.lomban,
    ],

    related: [
      "Apa hubungan Lomban dengan Syawalan?",
      "Mengapa Lomban penting bagi masyarakat nelayan?",
      "Apa tradisi budaya pesisir lainnya di Jepara?",
    ],
  },


  {
    id: "baratan-kalinyamatan",
    category: "culture",
    title: "Tradisi Baratan Kalinyamatan",

    triggers: [
      "baratan",
      "tradisi baratan",
      "baratan kalinyamatan",
      "baratan ratu kalinyamat",
      "kirab baratan",
      "sejarah baratan jepara",
    ],

    keywords: [
      "ramadan",
      "lampion",
      "obor",
      "kirab",
      "ratu kalinyamat",
      "kalinyamatan",
      "nisfu syaban",
    ],

    answer: `
Baratan Kalinyamatan merupakan tradisi masyarakat Jepara yang dilaksanakan untuk menyambut datangnya bulan Ramadan. Tradisi ini menjadi salah satu bentuk ekspresi budaya lokal yang menggabungkan kegiatan keagamaan, kirab, dan keterlibatan masyarakat.

Dalam pelaksanaannya, rangkaian kegiatan dapat diawali dengan doa bersama kemudian dilanjutkan dengan kirab budaya. Pada kirab Baratan, masyarakat dapat menjumpai tokoh yang menggambarkan Ratu Kalinyamat, dayang-dayang, prajurit perempuan, lampion, dan obor.

Lampion dan obor menjadi bagian visual yang menonjol dalam prosesi. Selain menghadirkan suasana meriah, keduanya juga dimaknai sebagai simbol pencerahan, semangat, dan optimisme dalam menyambut Ramadan.

Tradisi Baratan memperlihatkan bagaimana cerita sejarah dan nilai keagamaan dapat hadir dalam kegiatan masyarakat masa kini. Pelaksanaannya juga menjadi kesempatan bagi generasi muda untuk mengenal cerita lokal melalui pengalaman langsung, bukan hanya membaca sejarah dari buku.
    `.trim(),

    sources: [
      SOURCE.baratan,
    ],

    related: [
      "Apa hubungan Baratan dengan Ratu Kalinyamat?",
      "Kapan tradisi Baratan dilaksanakan?",
      "Apa saja rangkaian kirab Baratan?",
    ],
  },


  {
    id: "jembul-tulakan",
    category: "culture",
    title: "Tradisi Jembul Tulakan",

    triggers: [
      "jembul tulakan",
      "tradisi jembul",
      "jembul jepara",
      "sejarah jembul tulakan",
      "makna jembul tulakan",
    ],

    keywords: [
      "donorojo",
      "sedekah bumi",
      "ratu kalinyamat",
      "sultan hadlirin",
      "hasil bumi",
      "arak arakan",
    ],

    answer: `
Jembul Tulakan merupakan tradisi masyarakat Desa Tulakan, Kecamatan Donorojo, Kabupaten Jepara. Tradisi ini menjadi bagian dari kegiatan sedekah bumi yang melibatkan warga melalui pembuatan dan arak-arakan jembul, yaitu bentuk hiasan atau bangunan tradisional yang membawa hasil bumi dan makanan.

Tradisi Jembul memiliki hubungan dengan kisah Ratu Kalinyamat setelah wafatnya Sultan Hadlirin. Dalam tradisi lisan masyarakat, kisah pertapaan dan sumpah Ratu Kalinyamat menjadi bagian dari cerita yang menjelaskan latar belakang Jembul Tulakan.

Arak-arakan jembul menjadi ruang kebersamaan masyarakat. Persiapan kegiatan melibatkan warga dan perangkat desa, sedangkan rangkaian prosesi menjadi kesempatan untuk memperlihatkan hasil bumi serta identitas budaya lokal.

Jembul Tulakan memperlihatkan bagaimana cerita sejarah dapat diwariskan melalui tradisi yang masih dijalankan. Ketika mempelajarinya, penting untuk membedakan kisah tradisi lisan dengan bukti sejarah tertulis, sambil tetap menghormati makna yang hidup di masyarakat setempat.
    `.trim(),

    sources: [
      SOURCE.jembul,
    ],

    related: [
      "Apa hubungan Jembul dengan Ratu Kalinyamat?",
      "Di mana tradisi Jembul dilaksanakan?",
      "Apa itu sedekah bumi?",
    ],
  },


  /* =======================================================
     05. CRAFTS AND LOCAL INDUSTRY
  ======================================================= */

  {
    id: "ukir-jepara",
    category: "crafts",
    title: "Seni Ukir Jepara",

    triggers: [
      "ukir jepara",
      "seni ukir jepara",
      "kerajinan ukir jepara",
      "sejarah ukiran jepara",
      "mengapa jepara disebut kota ukir",
      "mebel ukir jepara",
    ],

    keywords: [
      "kayu jati",
      "pengrajin",
      "tatah",
      "relief",
      "mulyoharjo",
      "senenan",
      "motif ukir",
    ],

    answer: `
Seni ukir merupakan salah satu identitas budaya sekaligus kekuatan ekonomi masyarakat Jepara. Kerajinan ini dikenal melalui ketelitian tatahan, kerumitan detail, dan kemampuan perajin mengubah kayu menjadi karya seni serta produk fungsional seperti furnitur, panel dekoratif, dan ornamen bangunan.

Dalam basis data Warisan Budaya Takbenda Indonesia, Ukir Jepara tercatat sebagai warisan budaya dengan penetapan tahun 2015. Seni ukir ini menggunakan berbagai motif, termasuk flora, fauna, geometris, dan ragam hias yang berkembang dari tradisi lokal.

Proses pembuatannya membutuhkan keterampilan dalam memilih bahan, merancang pola, membentuk bidang, dan mengerjakan detail menggunakan peralatan ukir. Kualitas karya tidak hanya ditentukan oleh desain, tetapi juga oleh pengalaman dan ketelitian pengrajin.

Sentra kerajinan dapat ditemukan di beberapa wilayah, termasuk Desa Mulyoharjo, Senenan, dan Tahunan. Mulyoharjo dikenal sebagai salah satu kawasan yang kuat dengan aktivitas seni ukir.

Pelestarian seni ukir membutuhkan regenerasi perajin, pengembangan desain, akses pasar, dan penghargaan terhadap pengetahuan tradisional. Inovasi dapat dilakukan tanpa menghilangkan identitas dan keterampilan yang menjadi ciri khas ukiran Jepara.
    `.trim(),

    sources: [
      SOURCE.ukirJepara,
      SOURCE.ukirJeparaTravel,
    ],

    related: [
      "Di mana sentra ukir Jepara?",
      "Apa itu Macan Kurung?",
      "Bagaimana proses membuat ukiran kayu?",
      "Apa motif khas ukiran Jepara?",
    ],
  },


  {
    id: "tenun-troso",
    category: "crafts",
    title: "Tenun Troso Jepara",

    triggers: [
      "tenun troso",
      "kain troso",
      "kerajinan tenun troso",
      "sejarah tenun troso",
      "sentra tenun troso",
      "motif tenun troso",
    ],

    keywords: [
      "pecangaan",
      "alat tenun bukan mesin",
      "atbm",
      "tenun ikat",
      "kain tradisional",
      "perajin",
      "motif ampel",
      "motif kedawung",
    ],

    answer: `
Tenun Troso merupakan kerajinan tekstil khas Jepara yang berkembang di Desa Troso, Kecamatan Pecangaan. Kain ini dikenal melalui teknik tenun ikat dan ragam motif yang memperlihatkan kreativitas para perajin. Kegiatan menenun telah menjadi bagian dari kehidupan ekonomi dan budaya masyarakat desa secara turun-temurun.

Dalam tradisi lisan masyarakat, terdapat cerita yang menghubungkan awal kegiatan menenun dengan Ki Senu dan Nyi Senu. Namun, cerita asal-usul tersebut perlu dipahami sebagai bagian dari tradisi lisan masyarakat, bukan seluruhnya sebagai fakta sejarah yang telah dibuktikan. Perkembangan kegiatan menenun sebagai sumber penghasilan masyarakat tercatat semakin jelas sejak sekitar 1935.

Salah satu karakter penting Tenun Troso adalah proses pembentukan motif melalui teknik ikat pada benang sebelum ditenun. Benang yang telah dipersiapkan kemudian disusun dan ditenun menggunakan Alat Tenun Bukan Mesin atau ATBM. Proses tersebut memerlukan ketelitian dalam mengatur benang, warna, dan susunan motif.

Motif Troso terus berkembang, mulai dari pola geometris hingga inspirasi flora, fauna, dan lingkungan desa. Beberapa motif yang dikenal antara lain Ampel, Kedawung, Mbelik Boyolali, dan Sicengkir.

Desa Troso dapat menjadi tujuan wisata kerajinan bagi pengunjung yang ingin melihat proses pembuatan kain dan mengenal produk perajin secara langsung. Dengan membeli produk dari perajin atau galeri lokal, pengunjung turut mendukung keberlanjutan usaha kerajinan masyarakat.
    `.trim(),

    sources: [
      SOURCE.tenunTroso,
    ],

    related: [
      "Apa itu ATBM?",
      "Bagaimana proses pembuatan Tenun Troso?",
      "Apa saja motif khas Tenun Troso?",
      "Di mana lokasi Desa Troso?",
    ],
  },


  /* =======================================================
     06. CULINARY
  ======================================================= */

  {
    id: "kuliner-jepara",
    category: "culinary",
    title: "Kuliner Khas Jepara",

    triggers: [
      "kuliner jepara",
      "makanan khas jepara",
      "makanan tradisional jepara",
      "apa saja makanan khas jepara",
      "rekomendasi kuliner jepara",
      "jajanan khas jepara",
    ],

    keywords: [
      "pindang serani",
      "horok horok",
      "adon adon coro",
      "moto belong",
      "bontosan",
      "ikan",
      "makanan tradisional",
    ],

    answer: `
Kuliner Jepara memiliki hubungan erat dengan kondisi geografis dan kehidupan masyarakatnya. Sebagai daerah pesisir, hasil laut menjadi salah satu bahan penting dalam berbagai olahan makanan. Di sisi lain, masyarakat Jepara juga mengembangkan makanan tradisional berbahan hasil pertanian dan bahan pangan lokal.

Pindang Serani merupakan salah satu kuliner yang dikenal melalui olahan ikan dengan kuah segar dan perpaduan bumbu. Hidangan ini memperlihatkan hubungan antara hasil tangkapan laut dengan kreativitas masyarakat dalam mengolah bahan pangan.

Selain itu, Jepara memiliki horok-horok, makanan berbahan pati atau tepung aren yang bertekstur kenyal. Makanan ini dapat dinikmati bersama pecel, bakso, gulai, dan berbagai lauk lainnya. Ada pula Adon-Adon Coro yang dikenal sebagai minuman tradisional berbahan jahe, gula merah, santan, dan rempah-rempah.

Kuliner tradisional bukan sekadar makanan untuk mengenyangkan perut. Di dalamnya terdapat cerita mengenai kondisi alam, kebiasaan makan, ketersediaan bahan baku, dan keterampilan masyarakat. Menjelajahi kuliner Jepara berarti mengenal daerah ini melalui rasa sekaligus sejarah kehidupan masyarakatnya.
    `.trim(),

    sources: [
      SOURCE.pindangSerani,
      SOURCE.horokHorok,
    ],

    related: [
      "Apa itu Pindang Serani?",
      "Apa itu Horok-horok?",
      "Bagaimana rasa Adon-Adon Coro?",
      "Apa hubungan kuliner Jepara dengan kehidupan pesisir?",
    ],
  },


  {
    id: "pindang-serani",
    category: "culinary",
    title: "Pindang Serani",

    triggers: [
      "pindang serani",
      "makanan pindang serani",
      "kuliner pindang serani",
      "resep pindang serani",
      "ikan pindang serani jepara",
    ],

    keywords: [
      "ikan laut",
      "kuah segar",
      "kuliner pesisir",
      "asam",
      "rempah",
      "makanan tradisional",
    ],

    answer: `
Pindang Serani merupakan salah satu kuliner yang dikenal dari Kabupaten Jepara. Hidangan ini menggunakan ikan sebagai bahan utama dan memiliki karakter kuah yang segar dengan perpaduan bumbu serta rempah. Cita rasanya membuat Pindang Serani menjadi salah satu pilihan makanan yang berkaitan erat dengan kehidupan masyarakat pesisir.

Keberadaan hidangan ini juga memperlihatkan hubungan antara hasil tangkapan laut dan kegiatan pengolahan pangan lokal. Ikan yang diperoleh masyarakat dapat diolah menjadi makanan siap saji yang memiliki nilai ekonomi sekaligus menjadi bagian dari identitas kuliner daerah.

Salah satu contoh pengembangan kuliner tersebut dapat ditemukan di Desa Telukawur, Kecamatan Tahunan. Pemerintah desa melalui kegiatan pemberdayaan masyarakat turut memperkenalkan Pindang Serani sebagai potensi kuliner berbasis hasil laut.

Bagi wisatawan, mencicipi Pindang Serani dapat menjadi cara sederhana untuk mengenal karakter kuliner Jepara. Selain rasanya, cerita mengenai bahan baku, masyarakat nelayan, dan pengolahan hasil laut juga menjadi bagian dari pengalaman kuliner tersebut.
    `.trim(),

    sources: [
      SOURCE.pindangSerani,
    ],

    related: [
      "Apa bahan utama Pindang Serani?",
      "Apa kuliner khas Jepara lainnya?",
      "Apa hubungan Pindang Serani dengan masyarakat pesisir?",
    ],
  },


  {
    id: "horok-horok",
    category: "culinary",
    title: "Horok-horok Khas Jepara",

    triggers: [
      "horok horok",
      "horog horog",
      "horok-horok jepara",
      "makanan horok horok",
      "sejarah horok horok",
      "bahan horok horok",
    ],

    keywords: [
      "tepung aren",
      "pati aren",
      "makanan tradisional",
      "pecel",
      "bakso",
      "kuliner jepara",
      "masa pendudukan jepang",
    ],

    answer: `
Horok-horok merupakan makanan tradisional yang sangat lekat dengan identitas kuliner Jepara. Makanan ini dibuat dari pati atau tepung aren yang melalui beberapa tahap pengolahan hingga menghasilkan tekstur kenyal dan bentuk butiran kecil. Warnanya umumnya putih, dengan rasa yang cenderung netral dan sedikit gurih.

Proses pembuatan horok-horok membutuhkan ketelitian karena bahan perlu dipersiapkan, diolah, dan dikukus melalui beberapa tahapan. Hasil akhirnya biasa disajikan sebagai pendamping makanan lain. Masyarakat Jepara mengenalnya sebagai pasangan pecel, bakso, gulai, dan hidangan lainnya.

Horok-horok juga memiliki cerita sejarah pangan. Sejumlah kajian dan tulisan kebudayaan menghubungkannya dengan kondisi pangan masyarakat pada masa sebelum dan selama pendudukan Jepang. Makanan berbahan aren ini menjadi salah satu alternatif pangan ketika akses terhadap beras terbatas. Namun, rincian kronologinya perlu dipahami berdasarkan sumber sejarah dan kajian yang tersedia.

Keunikan horok-horok terletak pada bahan, tekstur, cara penyajian, serta kedekatannya dengan kebiasaan makan masyarakat setempat. Karena itu, mengenalkan horok-horok kepada wisatawan juga berarti memperkenalkan sejarah pangan dan kreativitas masyarakat Jepara dalam mengolah bahan lokal.
    `.trim(),

    sources: [
      SOURCE.horokHorok,
    ],

    related: [
      "Terbuat dari apa Horok-horok?",
      "Bagaimana cara menikmati Horok-horok?",
      "Apa hubungan Horok-horok dengan sejarah pangan Jepara?",
      "Apa makanan tradisional Jepara lainnya?",
    ],
  },


  /* =======================================================
     07. NATURE AND CONSERVATION
  ======================================================= */

  {
    id: "ekosistem-karimunjawa",
    category: "nature",
    title: "Keanekaragaman Ekosistem Karimunjawa",

    triggers: [
      "ekosistem karimunjawa",
      "flora fauna karimunjawa",
      "alam karimunjawa",
      "keanekaragaman hayati karimunjawa",
      "satwa karimunjawa",
      "terumbu karang karimunjawa",
    ],

    keywords: [
      "mangrove",
      "hutan tropis",
      "terumbu karang",
      "ikan karang",
      "penyu sisik",
      "burung laut",
      "konservasi",
      "flora",
      "fauna",
    ],

    answer: `
Taman Nasional Karimunjawa memiliki kekayaan ekosistem yang menjadikannya penting bagi konservasi alam di wilayah Laut Jawa. Kawasan ini tidak hanya terdiri atas perairan dan pantai, tetapi juga mencakup hutan tropis dataran rendah, hutan pantai, hutan mangrove, serta terumbu karang.

Ekosistem mangrove berperan sebagai tempat hidup berbagai organisme dan membantu menjaga kawasan pesisir. Sementara itu, terumbu karang menjadi habitat penting bagi ikan karang serta berbagai biota laut. Keberadaan beberapa tipe ekosistem dalam satu kawasan membuat Karimunjawa memiliki keanekaragaman hayati yang menarik untuk dipelajari.

Profil resmi Taman Nasional Karimunjawa mencatat beragam jenis flora dan fauna, termasuk kelompok burung, rusa, landak, serta berbagai jenis ikan karang. Penyu, khususnya penyu sisik, juga ditetapkan sebagai salah satu satwa prioritas kawasan tersebut.

Kekayaan alam ini membutuhkan pengelolaan yang memperhatikan daya dukung lingkungan. Aktivitas wisata perlu dilakukan dengan cara yang tidak merusak habitat. Hindari mengambil biota laut, menyentuh satwa, menginjak terumbu karang, atau membuang sampah di kawasan konservasi.

Karimunjawa memperlihatkan bahwa keindahan alam dan perlindungan lingkungan perlu berjalan bersama. Wisata yang bertanggung jawab membantu menjaga kawasan agar tetap dapat dinikmati sekaligus dipelajari oleh generasi berikutnya.
    `.trim(),

    sources: [
      SOURCE.karimunjawa,
    ],

    related: [
      "Apa fungsi ekosistem mangrove?",
      "Mengapa terumbu karang harus dilindungi?",
      "Satwa apa saja yang hidup di Karimunjawa?",
      "Bagaimana cara melakukan wisata bahari yang bertanggung jawab?",
    ],
  },

];


/* =========================================================
   KNOWLEDGE BASE UTILITIES
========================================================= */

/**
 * Menghitung jumlah skenario berdasarkan kategori.
 */
export const LARA_KNOWLEDGE_STATS = {
  totalScenarios: LARA_SCENARIOS.length,

  categories: LARA_SCENARIOS.reduce((result, scenario) => {
    result[scenario.category] =
      (result[scenario.category] || 0) + 1;

    return result;
  }, {}),
};


/**
 * Mencari skenario berdasarkan ID.
 */
export function getScenarioById(id) {
  return LARA_SCENARIOS.find(
    (scenario) => scenario.id === id
  ) || null;
}


/**
 * Mengambil daftar skenario berdasarkan kategori.
 */
export function getScenariosByCategory(category) {
  return LARA_SCENARIOS.filter(
    (scenario) => scenario.category === category
  );
}


/**
 * Mengambil seluruh kategori yang tersedia.
 */
export function getLaraCategories() {
  return [
    ...new Set(
      LARA_SCENARIOS.map((scenario) => scenario.category)
    ),
  ];
}


export default LARA_SCENARIOS;