
export const CULTURE_MISSIONS = [
  {
    id: "perang-obor",
    number: "01",
    category: "Tradisi",
    title: "Misteri Api Tegalsambi",
    subtitle: "Menelusuri cerita di balik Perang Obor",
    location: "Desa Tegalsambi, Tahunan",
    duration: "5 menit",
    difficulty: "Pemula",
    color: "orange",
    image: "/images/quiz/perang-obor.jpg",
    introduction:
      "Saat malam tiba, nyala obor menerangi Desa Tegalsambi. Masyarakat mempertahankan sebuah tradisi yang diwariskan dari generasi ke generasi. Namun, apa sebenarnya makna di balik tradisi tersebut?",
    learning:
      "Perang Obor merupakan tradisi sedekah bumi masyarakat Tegalsambi yang berkaitan dengan legenda Ki Gemblong dan Kyai Babadan. Tradisi ini menjadi bagian dari ungkapan rasa syukur dan harapan akan keselamatan.",
    questions: [
      {
        id: "obor-1",
        type: "knowledge",
        prompt: "Di desa manakah tradisi Perang Obor berlangsung?",
        options: [
          "Desa Tegalsambi",
          "Desa Troso",
          "Desa Bandengan",
          "Desa Tempur"
        ],
        answer: 0,
        explanation:
          "Perang Obor merupakan tradisi masyarakat Desa Tegalsambi, Kecamatan Tahunan, Kabupaten Jepara."
      },
      {
        id: "obor-2",
        type: "story",
        prompt:
          "Dalam legenda Perang Obor, siapa tokoh yang dikisahkan menggembalakan ternak milik Kyai Babadan?",
        options: [
          "Ki Gemblong",
          "Mbah Senu",
          "Ki Ageng Mantingan",
          "Ratu Kalinyamat"
        ],
        answer: 0,
        explanation:
          "Ki Gemblong dikisahkan sebagai penggembala ternak milik Kyai Babadan. Cerita ini menjadi bagian dari legenda yang melatarbelakangi tradisi Perang Obor."
      },
      {
        id: "obor-3",
        type: "reflection",
        prompt:
          "Jika kamu ingin mengenalkan Perang Obor kepada teman dari luar Jepara, pendekatan mana yang paling tepat?",
        options: [
          "Menjelaskan sejarah dan makna tradisinya",
          "Hanya memperlihatkan foto kobaran api",
          "Menyebutnya sebagai pertunjukan hiburan",
          "Menceritakan cara membuat obor saja"
        ],
        answer: 0,
        explanation:
          "Mengenalkan tradisi perlu disertai konteks sejarah, cerita masyarakat, dan nilai yang diwariskan. Dokumentasi visual dapat membantu, tetapi tidak cukup jika berdiri sendiri."
      }
    ],
    sources: [
      {
        label: "Warisan Budaya Takbenda: Perang Obor Tegalsambi",
        url: "https://budaya.data.kemdikbud.go.id/wbtb/objek/AA001475"
      },
      {
        label: "Pemerintah Provinsi Jawa Tengah: Perang Obor Jepara",
        url: "https://jatengprov.go.id/publik/perang-obor-jepara-tradisi-yang-terus-menyala/"
      }
    ],
    badge: "Penjaga Tradisi"
  },
  {
    id: "tenun-troso",
    number: "02",
    category: "Kerajinan",
    title: "Rahasia Benang Troso",
    subtitle: "Menyusuri cerita di balik helai kain",
    location: "Desa Troso, Pecangaan",
    duration: "5 menit",
    difficulty: "Pemula",
    color: "purple",
    image: "/images/quiz/tenun-troso.jpg",
    introduction:
      "Seutas benang, alat tenun, dan ketekunan perajin membentuk kain dengan karakter khas. Di Desa Troso, kegiatan menenun bukan hanya menghasilkan produk, tetapi juga menjadi bagian dari identitas masyarakat.",
    learning:
      "Tenun Troso berkembang sebagai keterampilan masyarakat Desa Troso. Proses pembuatannya menggunakan Alat Tenun Bukan Mesin (ATBM), sementara sejumlah motifnya mengambil inspirasi dari lingkungan dan kehidupan masyarakat setempat.",
    questions: [
      {
        id: "troso-1",
        type: "knowledge",
        prompt: "Tenun Troso berasal dari desa mana di Kabupaten Jepara?",
        options: [
          "Desa Troso",
          "Desa Tegalsambi",
          "Desa Plajan",
          "Desa Mantingan"
        ],
        answer: 0,
        explanation:
          "Tenun Troso merupakan kerajinan khas Desa Troso, Kecamatan Pecangaan, Kabupaten Jepara."
      },
      {
        id: "troso-2",
        type: "knowledge",
        prompt: "Alat apa yang digunakan dalam proses pembuatan Tenun Troso secara tradisional?",
        options: [
          "Alat Tenun Bukan Mesin",
          "Mesin cetak digital",
          "Mesin bordir komputer",
          "Mesin pemintal otomatis"
        ],
        answer: 0,
        explanation:
          "ATBM atau Alat Tenun Bukan Mesin digunakan dalam proses pembuatan kain Tenun Troso."
      },
      {
        id: "troso-3",
        type: "reflection",
        prompt:
          "Seorang perajin muda ingin mengembangkan motif baru. Bagaimana cara menjaga identitas Tenun Troso?",
        options: [
          "Mengembangkan desain dengan tetap memahami karakter dan asal-usul Troso",
          "Menghilangkan seluruh unsur lokal agar terlihat modern",
          "Menggunakan nama Troso tanpa memperhatikan proses dan kualitas",
          "Menyalin seluruh motif dari daerah lain"
        ],
        answer: 0,
        explanation:
          "Inovasi dapat berjalan berdampingan dengan pelestarian. Identitas lokal, kualitas, proses, dan asal produk perlu tetap diperhatikan."
      }
    ],
    sources: [
      {
        label: "Bappeda Jepara: Tenun Troso dan Indikasi Geografis",
        url: "https://bappeda.jepara.go.id/tenun-troso-jepara-mendapat-pengakuan-sertifikat-indikasi-geografis-dari-kemenkum/"
      },
      {
        label: "Indonesia Travel: Tenun Troso Khas Jepara",
        url: "https://www.indonesia.travel/id/id/travel-ideas/culture/tenun-troso"
      }
    ],
    badge: "Sahabat Perajin"
  },
  {
    id: "pesta-lomban",
    number: "03",
    category: "Kearifan Pesisir",
    title: "Jejak Laut Jepara",
    subtitle: "Memahami tradisi masyarakat pesisir",
    location: "Pesisir Kabupaten Jepara",
    duration: "5 menit",
    difficulty: "Pemula",
    color: "blue",
    image: "/images/quiz/pesta-lomban.jpg",
    introduction:
      "Bagi masyarakat pesisir Jepara, laut bukan hanya ruang untuk mencari penghidupan. Laut juga memiliki tempat dalam tradisi, kebersamaan, dan kehidupan sosial masyarakat. Salah satunya dikenal melalui Pesta Lomban.",
    learning:
      "Pesta Lomban merupakan tradisi masyarakat Jepara yang berkaitan dengan kehidupan nelayan dan perayaan Syawalan. Tradisi ini menjadi salah satu bentuk ekspresi budaya masyarakat pesisir.",
    questions: [
      {
        id: "lomban-1",
        type: "knowledge",
        prompt: "Pesta Lomban dikenal sebagai tradisi masyarakat Jepara yang erat kaitannya dengan kehidupan siapa?",
        options: [
          "Masyarakat nelayan",
          "Pengrajin mebel",
          "Petani perkebunan",
          "Penambang batu"
        ],
        answer: 0,
        explanation:
          "Pesta Lomban memiliki hubungan erat dengan masyarakat nelayan dan kehidupan pesisir Jepara."
      },
      {
        id: "lomban-2",
        type: "knowledge",
        prompt: "Pesta Lomban menjadi bagian dari perayaan apa di Jepara?",
        options: [
          "Syawalan",
          "Sedekah laut tahunan bulan Muharam",
          "Perayaan panen padi",
          "Festival kerajinan kayu"
        ],
        answer: 0,
        explanation:
          "Pesta Lomban dikenal sebagai bagian dari tradisi Syawalan masyarakat Jepara."
      },
      {
        id: "lomban-3",
        type: "reflection",
        prompt:
          "Apa tindakan yang menunjukkan penghargaan terhadap budaya pesisir Jepara?",
        options: [
          "Mempelajari tradisi dan menjaga lingkungan laut",
          "Menganggap tradisi hanya sebagai tontonan",
          "Membuang sampah ke laut setelah perayaan",
          "Mengabaikan cerita masyarakat nelayan"
        ],
        answer: 0,
        explanation:
          "Menghargai budaya pesisir berarti memahami tradisinya sekaligus menjaga lingkungan yang menjadi bagian penting kehidupan masyarakat."
      }
    ],
    sources: [
      {
        label: "Warisan Budaya Takbenda: Lomban",
        url: "https://budaya.data.kemdikbud.go.id/wbtb/objek/AA001474"
      },
      {
        label: "Kementerian Agama Kabupaten Jepara: Pesta Lomban",
        url: "https://jepara.kemenag.go.id/kirab-kerbau-awali-tradisi-pesta-lomban-jepara/"
      }
    ],
    badge: "Penjaga Pesisir"
  },
    {
    id: "baratan-kalinyamatan",
    number: "04",
    category: "Tradisi",
    title: "Cahaya Baratan Kalinyamatan",
    subtitle: "Menelusuri tradisi menjelang bulan suci",
    location: "Kalinyamatan, Jepara",
    duration: "5 menit",
    difficulty: "Pemula",
    color: "orange",
    image: "/images/quiz/baratan.jpg",
    introduction:
      "Ketika malam menjelang Ramadan, suasana Kalinyamatan menjadi lebih meriah. Lampion, obor, dan kirab budaya menjadi bagian dari tradisi Baratan yang terus dijaga masyarakat Jepara.",
    learning:
      "Baratan Kalinyamatan merupakan tradisi untuk menyambut bulan Ramadan sekaligus mengenang Ratu Kalinyamat dan Sultan Hadirin. Rangkaian acaranya meliputi doa bersama dan kirab yang diikuti berbagai tokoh serta simbol budaya. Nasi Puli juga menjadi bagian dari tradisi ini sebagai simbol saling memaafkan sebelum berpuasa.",
    questions: [
      {
        id: "baratan-1",
        type: "knowledge",
        prompt: "Tradisi Baratan Kalinyamatan dilaksanakan untuk menyambut bulan apa?",
        options: ["Ramadan", "Muharam", "Syawal", "Maulid"],
        answer: 0,
        explanation:
          "Baratan Kalinyamatan merupakan tradisi masyarakat Jepara dalam menyambut datangnya bulan Ramadan."
      },
      {
        id: "baratan-2",
        type: "knowledge",
        prompt: "Apa yang menjadi bagian menarik dari kirab Baratan?",
        options: [
          "Lampion, obor, dan tokoh-tokoh kirab",
          "Balapan perahu nelayan",
          "Pertunjukan kembang api di laut",
          "Pawai kendaraan bermotor"
        ],
        answer: 0,
        explanation:
          "Kirab Baratan menghadirkan tokoh Ratu Kalinyamat, prajurit, dayang, lampion, dan obor."
      },
      {
        id: "baratan-3",
        type: "reflection",
        prompt: "Apa nilai yang dapat dipelajari dari tradisi Baratan?",
        options: [
          "Kebersamaan dan saling memaafkan",
          "Persaingan antardesa",
          "Mengutamakan kemeriahan acara",
          "Menghindari kegiatan masyarakat"
        ],
        answer: 0,
        explanation:
          "Tradisi Baratan menjadi ruang kebersamaan masyarakat. Nasi Puli yang disajikan juga memiliki makna saling memaafkan sebelum Ramadan."
      }
    ],
    sources: [
      {
        label: "Pemerintah Provinsi Jawa Tengah: Tradisi Budaya Baratan Kalinyamatan",
        url: "https://visitjawatengah.jatengprov.go.id/id/event/tradisi-budaya-baratan-kalinyamatan"
      },
      {
        label: "Kabar Jepara: Ribuan Warga Antusias Meriahkan Tradisi Baratan Kalinyamatan",
        url: "https://berita.jepara.go.id/ribuan-warga-antusias-meriahkan-tradisi-baratan-kalinyamatan-2026/"
      }
    ],
    badge: "Penjaga Cahaya Tradisi"
  },

  {
    id: "jembul-tulakan",
    number: "05",
    category: "Tradisi",
    title: "Misteri Jembul Tulakan",
    subtitle: "Mengungkap makna di balik arak-arakan hasil bumi",
    location: "Desa Tulakan, Donorojo",
    duration: "5 menit",
    difficulty: "Menengah",
    color: "green",
    image: "/images/quiz/jembul-tulakan.jpg",
    introduction:
      "Arak-arakan membawa bangunan hias berisi hasil bumi dan makanan melewati jalan desa. Masyarakat Tulakan menyebutnya Jembul, sebuah tradisi yang menyimpan cerita sejarah dan rasa syukur.",
    learning:
      "Jembul Tulakan merupakan bagian dari tradisi sedekah bumi masyarakat Desa Tulakan. Tradisi ini berkaitan dengan kisah Ratu Kalinyamat dan sumpahnya setelah kehilangan Sultan Hadlirin. Jembul Lanang berisi hasil bumi, sedangkan Jembul Wadon membawa nasi dan lauk-pauk.",
    questions: [
      {
        id: "jembul-1",
        type: "knowledge",
        prompt: "Di desa mana tradisi Jembul Tulakan dilaksanakan?",
        options: [
          "Desa Tulakan",
          "Desa Troso",
          "Desa Tegalsambi",
          "Desa Kriyan"
        ],
        answer: 0,
        explanation:
          "Jembul Tulakan merupakan tradisi masyarakat Desa Tulakan, Kecamatan Donorojo, Kabupaten Jepara."
      },
      {
        id: "jembul-2",
        type: "story",
        prompt: "Kisah tokoh sejarah siapa yang berkaitan dengan asal-usul tradisi Jembul Tulakan?",
        options: [
          "Ratu Kalinyamat",
          "R.A. Kartini",
          "Ratu Shima",
          "Dewi Lanjar"
        ],
        answer: 0,
        explanation:
          "Tradisi Jembul Tulakan berkaitan dengan kisah laku spiritual dan sumpah Ratu Kalinyamat."
      },
      {
        id: "jembul-3",
        type: "knowledge",
        prompt: "Apa yang biasanya dibawa dalam Jembul Lanang?",
        options: [
          "Hasil bumi dan jajanan",
          "Alat musik modern",
          "Peralatan nelayan",
          "Kain tenun"
        ],
        answer: 0,
        explanation:
          "Jembul Lanang berisi hasil bumi dan jajanan, sedangkan Jembul Wadon membawa nasi serta lauk-pauk."
      }
    ],
    sources: [
      {
        label: "Kabar Jepara: Empat Jembul Diarak, Tulakan Rayakan Sedekah Bumi",
        url: "https://berita.jepara.go.id/empat-jembul-diarak-sumpah-ratu-kalinyamat-hidup-dalam-tradisi-tulakan/"
      },
      {
        label: "Kabar Jepara: Jembul Tulakan yang Terinspirasi Laku Ratu Kalinyamat",
        url: "https://berita.jepara.go.id/jembul-tulakan-yang-terinspirasi-laku-ratu-kalinyamat-dipadati-ribuan-warga-bupati-harap-jadi-magnet-wisata-budaya/"
      }
    ],
    badge: "Penjaga Warisan Leluhur"
  },

  {
    id: "jejak-kartini",
    number: "06",
    category: "Tokoh & Sejarah",
    title: "Jejak R.A. Kartini",
    subtitle: "Mengenal perjuangan dari tanah kelahirannya",
    location: "Museum R.A. Kartini, Jepara",
    duration: "5 menit",
    difficulty: "Pemula",
    color: "purple",
    image: "/images/quiz/kartini.jpg",
    introduction:
      "Nama R.A. Kartini dikenal sebagai bagian penting dari sejarah Indonesia. Jepara menyimpan jejak kehidupannya melalui museum yang menghadirkan berbagai koleksi dan cerita tentang perjuangannya.",
    learning:
      "Museum R.A. Kartini Jepara didirikan untuk mengenang jasa dan perjuangan Kartini sebagai perintis emansipasi perempuan Indonesia. Museum ini juga menyimpan koleksi peninggalan Kartini, keluarganya, serta benda-benda bersejarah dari wilayah Jepara.",
    questions: [
      {
        id: "kartini-1",
        type: "knowledge",
        prompt: "Apa tujuan utama didirikannya Museum R.A. Kartini di Jepara?",
        options: [
          "Mengenang jasa dan perjuangan R.A. Kartini",
          "Menyimpan koleksi kendaraan kerajaan",
          "Menjadi pusat perdagangan kain",
          "Menampilkan sejarah perkembangan kapal"
        ],
        answer: 0,
        explanation:
          "Museum R.A. Kartini didirikan untuk mengenang jasa, pengabdian, dan perjuangan Kartini sebagai perintis emansipasi perempuan Indonesia."
      },
      {
        id: "kartini-2",
        type: "knowledge",
        prompt: "Pada tanggal berapa Museum R.A. Kartini Jepara diresmikan?",
        options: [
          "21 April 1977",
          "17 Agustus 1945",
          "10 April 1549",
          "30 Maret 1975"
        ],
        answer: 0,
        explanation:
          "Museum R.A. Kartini dibangun pada 30 Maret 1975 dan diresmikan pada 21 April 1977."
      },
      {
        id: "kartini-3",
        type: "reflection",
        prompt: "Bagaimana generasi muda dapat meneruskan semangat perjuangan Kartini?",
        options: [
          "Mengembangkan pengetahuan dan membuka kesempatan belajar bagi semua",
          "Membatasi kesempatan pendidikan",
          "Menghindari perubahan dalam masyarakat",
          "Mengabaikan sejarah perjuangan perempuan"
        ],
        answer: 0,
        explanation:
          "Semangat Kartini dapat diteruskan melalui pendidikan, keberanian berpikir, dan kesempatan yang setara untuk berkembang."
      }
    ],
    sources: [
      {
        label: "Kementerian Kebudayaan: Museum R.A. Kartini Jepara",
        url: "https://museum.kemenbud.go.id/museum/profile/museum%2Bra%2Bkartini%2Bjepara"
      },
      {
        label: "Visit Jawa Tengah: Museum R.A. Kartini",
        url: "https://visitjawatengah.jatengprov.go.id/id/regency/kabupaten-jepara/destinasi-wisata/museum-ra-kartini"
      }
    ],
    badge: "Sahabat Kartini"
  },

  {
    id: "masjid-mantingan",
    number: "07",
    category: "Arsitektur & Sejarah",
    title: "Rahasia Relief Mantingan",
    subtitle: "Membaca cerita pada dinding bersejarah",
    location: "Desa Mantingan, Jepara",
    duration: "5 menit",
    difficulty: "Menengah",
    color: "orange",
    image: "/images/quiz/masjid-mantingan.jpg",
    introduction:
      "Tidak semua cerita sejarah ditulis di atas kertas. Sebagian diabadikan melalui ukiran dan relief pada bangunan. Masjid Mantingan menjadi salah satu peninggalan Jepara yang menyimpan keunikan tersebut.",
    learning:
      "Masjid Mantingan merupakan peninggalan sejarah yang didirikan pada 1559 Masehi. Bangunan ini memiliki panel-panel relief dengan beragam motif hias. Kompleks Mantingan juga berkaitan dengan Ratu Kalinyamat dan suaminya, Pangeran Hadiri.",
    questions: [
      {
        id: "mantingan-1",
        type: "knowledge",
        prompt: "Pada tahun berapa Masjid Mantingan didirikan berdasarkan prasasti pada mihrabnya?",
        options: ["1559 Masehi", "1632 Masehi", "1750 Masehi", "1945 Masehi"],
        answer: 0,
        explanation:
          "Pendirian Masjid Mantingan ditunjukkan oleh candrasengkala pada mihrab yang merujuk pada tahun 1559 Masehi."
      },
      {
        id: "mantingan-2",
        type: "knowledge",
        prompt: "Apa keunikan yang dapat ditemukan pada bagian dinding Masjid Mantingan?",
        options: [
          "Panel-panel relief dengan beragam motif hias",
          "Lukisan modern pada kaca",
          "Hiasan lampu neon",
          "Relief kendaraan tradisional"
        ],
        answer: 0,
        explanation:
          "Dinding Masjid Mantingan memiliki panel relief dengan motif sulur, bunga, geometris, dan berbagai bentuk hias lainnya."
      },
      {
        id: "mantingan-3",
        type: "story",
        prompt: "Tokoh sejarah siapa yang berkaitan dengan kompleks Masjid dan Makam Mantingan?",
        options: [
          "Ratu Kalinyamat dan Pangeran Hadiri",
          "R.A. Kartini dan Sosrokartono",
          "Sultan Agung dan Pangeran Diponegoro",
          "Ki Hajar Dewantara dan Dewi Sartika"
        ],
        answer: 0,
        explanation:
          "Kompleks Mantingan berkaitan dengan Ratu Kalinyamat dan suaminya, Pangeran Hadiri, yang dikenal sebagai Adipati Jepara."
      }
    ],
    sources: [
      {
        label: "Kemendikdasmen: Album Peninggalan Sejarah dan Purbakala",
        url: "https://repositori.kemendikdasmen.go.id/7690/"
      },
      {
        label: "Kemendikdasmen: Hasil Pemugaran dan Temuan Benda Cagar Budaya",
        url: "https://repositori.kemendikdasmen.go.id/8157/1/HASIL%20PEMUGARAN%20DAN%20TEMUAN%20BENDA%20CAGAR%20BUDAYA%20PJP%20I.pdf"
      }
    ],
    badge: "Penjelajah Sejarah"
  },

  {
    id: "macan-kurung",
    number: "08",
    category: "Seni & Kerajinan",
    title: "Macan Kurung",
    subtitle: "Mengungkap keunikan ukiran dari sebongkah kayu",
    location: "Jepara",
    duration: "5 menit",
    difficulty: "Menengah",
    color: "purple",
    image: "/images/quiz/macan-kurung.jpg",
    introduction:
      "Kayu yang awalnya terlihat biasa dapat berubah menjadi karya seni yang menakjubkan. Salah satu karya khas Jepara adalah Macan Kurung, ukiran yang menunjukkan ketelitian dan kemampuan artistik perajinnya.",
    learning:
      "Macan Kurung merupakan salah satu bentuk seni ukir khas Jepara. Keunikannya terletak pada proses pembentukan figur yang rumit dari sebongkah kayu utuh. Karya ini memperlihatkan keterampilan, ketelitian, dan kreativitas para pengukir Jepara.",
    questions: [
      {
        id: "macan-1",
        type: "knowledge",
        prompt: "Bahan utama yang digunakan untuk membuat karya Macan Kurung adalah?",
        options: [
          "Sebongkah kayu utuh",
          "Lembaran kain tenun",
          "Batu bata dan semen",
          "Lempengan kaca"
        ],
        answer: 0,
        explanation:
          "Keunikan Macan Kurung terletak pada keterampilan membentuk ukiran dari sebongkah kayu utuh."
      },
      {
        id: "macan-2",
        type: "knowledge",
        prompt: "Macan Kurung merupakan bagian dari warisan seni apa di Jepara?",
        options: [
          "Seni ukir kayu",
          "Seni lukis kaca",
          "Seni anyaman rotan",
          "Seni batik tulis"
        ],
        answer: 0,
        explanation:
          "Macan Kurung merupakan salah satu karya yang menunjukkan kekhasan seni ukir kayu Jepara."
      },
      {
        id: "macan-3",
        type: "reflection",
        prompt: "Apa langkah yang dapat dilakukan generasi muda untuk menjaga seni ukir Jepara?",
        options: [
          "Belajar dari perajin dan mengembangkan karya tanpa menghilangkan identitas lokal",
          "Menghentikan proses pewarisan keterampilan",
          "Menganggap ukiran sebagai produk yang tidak bernilai",
          "Menyalin karya tanpa menghargai pembuatnya"
        ],
        answer: 0,
        explanation:
          "Regenerasi perajin dan inovasi yang tetap menghargai karakter lokal merupakan bagian penting dalam menjaga keberlanjutan seni ukir."
      }
    ],
    sources: [
      {
        label: "Indonesia Travel: Kerajinan Ukir Jepara",
        url: "https://www.indonesia.travel/id/id/travel-ideas/culture/jepara-woodcarving"
      },
      {
        label: "Kabar Jepara: Pameran TATAH dan Seni Ukir Macan Kurung",
        url: "https://berita.jepara.go.id/buka-pameran-tatah-menteri-kebudayaan-ajak-generasi-muda-lestarikan-ukir-jepara/"
      }
    ],
    badge: "Sahabat Pengukir"
  },

  {
    id: "benteng-portugis",
    number: "09",
    category: "Sejarah",
    title: "Misteri Benteng Portugis",
    subtitle: "Menyusuri jejak sejarah di pesisir utara Jepara",
    location: "Desa Banyumanis, Donorojo",
    duration: "5 menit",
    difficulty: "Menengah",
    color: "blue",
    image: "/images/quiz/benteng-portugis.jpg",
    introduction:
      "Di kawasan pesisir utara Jepara terdapat sebuah benteng yang menyimpan cerita hubungan politik dan pertahanan pada masa lampau. Selain memiliki nilai sejarah, kawasan ini juga menawarkan panorama laut yang menarik.",
    learning:
      "Benteng Portugis berada di Desa Banyumanis, Kecamatan Donorojo. Benteng ini dibangun pada 1632 oleh Kerajaan Mataram pada masa Sultan Agung dengan kerja sama Portugis dalam menghadapi VOC Belanda.",
    questions: [
      {
        id: "benteng-1",
        type: "knowledge",
        prompt: "Di kecamatan mana Benteng Portugis berada?",
        options: [
          "Donorojo",
          "Tahunan",
          "Pecangaan",
          "Kalinyamatan"
        ],
        answer: 0,
        explanation:
          "Benteng Portugis berada di Desa Banyumanis, Kecamatan Donorojo, Kabupaten Jepara."
      },
      {
        id: "benteng-2",
        type: "story",
        prompt: "Pada masa pemerintahan siapa Benteng Portugis dibangun?",
        options: [
          "Sultan Agung Hanyokrokusumo",
          "Ratu Shima",
          "R.A. Kartini",
          "Sultan Trenggono"
        ],
        answer: 0,
        explanation:
          "Benteng Portugis dibangun pada 1632 pada masa pemerintahan Sultan Agung dari Kerajaan Mataram."
      },
      {
        id: "benteng-3",
        type: "reflection",
        prompt: "Saat mengunjungi kawasan Benteng Portugis, tindakan mana yang menunjukkan sikap menghargai situs sejarah?",
        options: [
          "Menjaga kebersihan dan tidak merusak bangunan bersejarah",
          "Mencoret permukaan bangunan",
          "Mengambil bagian bangunan sebagai suvenir",
          "Membuang sampah di sekitar kawasan"
        ],
        answer: 0,
        explanation:
          "Situs bersejarah merupakan bagian dari warisan bersama. Pengunjung perlu menjaga kebersihan dan tidak merusak bagian bangunannya."
      }
    ],
    sources: [
      {
        label: "Visit Jawa Tengah: Benteng Portugis",
        url: "https://visitjawatengah.jatengprov.go.id/id/destinasi-wisata/benteng-portugis"
      },
      {
        label: "SISPARNA Kementerian Pariwisata: Benteng Portugis",
        url: "https://sisparnas.kemenpar.go.id/p/4042"
      }
    ],
    badge: "Penjelajah Masa Lalu"
  },

  {
    id: "karimunjawa",
    number: "10",
    category: "Alam & Konservasi",
    title: "Surga Bahari Karimunjawa",
    subtitle: "Mengenal kekayaan ekosistem laut Jepara",
    location: "Kepulauan Karimunjawa, Jepara",
    duration: "5 menit",
    difficulty: "Pemula",
    color: "blue",
    image: "/images/quiz/karimunjawa.jpg",
    introduction:
      "Air laut yang jernih, pantai berpasir putih, dan kehidupan bawah laut menjadikan Karimunjawa salah satu kekayaan alam Jepara. Namun, keindahan ini juga menyimpan tanggung jawab besar untuk menjaga ekosistemnya.",
    learning:
      "Taman Nasional Karimunjawa merupakan kawasan konservasi yang memiliki berbagai ekosistem, seperti hutan tropis dataran rendah, hutan pantai, mangrove, dan terumbu karang. Keberagaman ekosistem tersebut menjadi habitat bagi berbagai jenis satwa.",
    questions: [
      {
        id: "karimun-1",
        type: "knowledge",
        prompt: "Karimunjawa dikenal sebagai kawasan konservasi dengan status apa?",
        options: [
          "Taman Nasional",
          "Kawasan Industri",
          "Cagar Pertanian",
          "Kawasan Perdagangan"
        ],
        answer: 0,
        explanation:
          "Kepulauan Karimunjawa dan perairan sekitarnya merupakan kawasan Taman Nasional Karimunjawa."
      },
      {
        id: "karimun-2",
        type: "knowledge",
        prompt: "Ekosistem apa saja yang dapat ditemukan di kawasan Taman Nasional Karimunjawa?",
        options: [
          "Mangrove dan terumbu karang",
          "Gurun pasir dan tundra",
          "Padang salju dan hutan pinus",
          "Sabana kering dan gurun batu"
        ],
        answer: 0,
        explanation:
          "Karimunjawa memiliki ekosistem hutan tropis, hutan pantai, mangrove, dan terumbu karang."
      },
      {
        id: "karimun-3",
        type: "reflection",
        prompt: "Ketika snorkeling di Karimunjawa, tindakan mana yang paling tepat?",
        options: [
          "Tidak menginjak atau merusak terumbu karang",
          "Mengambil karang untuk dijadikan suvenir",
          "Membuang sampah ke laut",
          "Mengejar dan menyentuh satwa laut"
        ],
        answer: 0,
        explanation:
          "Terumbu karang merupakan bagian penting dari ekosistem laut. Pengunjung perlu menjaga jarak dan menghindari tindakan yang dapat merusaknya."
      }
    ],
    sources: [
      {
        label: "Kementerian Kehutanan: Profil Taman Nasional Karimunjawa",
        url: "https://ksdae.kehutanan.go.id/kawasan-konservasi/100242018/"
      }
    ],
    badge: "Sahabat Laut"
  },

  {
    id: "rasa-jepara",
    number: "11",
    category: "Kuliner",
    title: "Rasa Khas Bumi Kartini",
    subtitle: "Mencicipi cerita di balik kuliner tradisional",
    location: "Kabupaten Jepara",
    duration: "5 menit",
    difficulty: "Pemula",
    color: "orange",
    image: "/images/quiz/pindang-serani.jpg",
    introduction:
      "Warisan Jepara tidak hanya ditemukan dalam bangunan dan tradisi, tetapi juga dalam makanan. Pindang Serani dan horog-horog menjadi contoh kuliner yang menyimpan cerita kehidupan masyarakat setempat.",
    learning:
      "Pindang Serani dikenal sebagai makanan khas Jepara yang berkaitan dengan kehidupan masyarakat nelayan. Sementara itu, horog-horog memiliki sejarah sebagai makanan pengganti beras pada masa pendudukan Jepang dan hingga kini masih menjadi bagian dari identitas kuliner Jepara.",
    questions: [
      {
        id: "rasa-1",
        type: "knowledge",
        prompt: "Pindang Serani dikenal sebagai kuliner khas yang berkaitan erat dengan kehidupan masyarakat siapa?",
        options: [
          "Nelayan",
          "Petani teh",
          "Penambang",
          "Peternak kuda"
        ],
        answer: 0,
        explanation:
          "Pindang Serani merupakan makanan khas Jepara yang memiliki hubungan dengan kehidupan masyarakat nelayan."
      },
      {
        id: "rasa-2",
        type: "knowledge",
        prompt: "Menurut catatan budaya Jepara, horog-horog pernah digunakan sebagai pengganti makanan pokok apa?",
        options: [
          "Beras",
          "Jagung",
          "Sagu",
          "Singkong"
        ],
        answer: 0,
        explanation:
          "Horog-horog dikenal pernah menjadi makanan pengganti beras pada masa pendudukan Jepang."
      },
      {
        id: "rasa-3",
        type: "reflection",
        prompt: "Bagaimana cara terbaik memperkenalkan kuliner tradisional Jepara kepada wisatawan?",
        options: [
          "Mengenalkan rasa sekaligus cerita asal-usul makanannya",
          "Hanya menunjukkan kemasan makanan",
          "Mengubah nama makanan agar terdengar asing",
          "Mengabaikan cerita dan tradisi kuliner"
        ],
        answer: 0,
        explanation:
          "Kuliner merupakan bagian dari identitas daerah. Cerita asal-usul dan hubungan makanan dengan kehidupan masyarakat dapat memperkaya pengalaman wisatawan."
      }
    ],
    sources: [
      {
        label: "Kabar Jepara: Enam Warisan Budaya Jepara Lolos Sidang WBTB Indonesia 2025",
        url: "https://berita.jepara.go.id/enam-warisan-budaya-jepara-lolos-sidang-wbtb-indonesia-2025/"
      }
    ],
    badge: "Petualang Rasa"
  },

  {
    id: "batik-jepara",
    number: "12",
    category: "Wastra",
    title: "Cerita di Balik Batik Jepara",
    subtitle: "Menemukan identitas lokal pada setiap motif",
    location: "Kabupaten Jepara",
    duration: "5 menit",
    difficulty: "Menengah",
    color: "purple",
    image: "/images/quiz/batik-jepara.jpg",
    introduction:
      "Setiap motif batik dapat menyimpan cerita tentang lingkungan, tradisi, dan kehidupan masyarakat. Di Jepara, perkembangan batik juga memiliki hubungan dengan kiprah R.A. Kartini dalam memperkenalkan keterampilan membatik.",
    learning:
      "Batik Jepara merupakan bagian dari warisan budaya daerah. Pemerintah Kabupaten Jepara menyebutkan bahwa Kartini mengajarkan keterampilan membatik kepada putri-putri Jepara. Motif batik Jepara terus berkembang dengan membawa cerita, lingkungan, tradisi, dan identitas masyarakat.",
    questions: [
      {
        id: "batik-1",
        type: "story",
        prompt: "Tokoh siapa yang dikaitkan dengan pengajaran keterampilan membatik kepada putri-putri Jepara?",
        options: [
          "R.A. Kartini",
          "Ratu Shima",
          "Ratu Kalinyamat",
          "Dewi Sartika"
        ],
        answer: 0,
        explanation:
          "Dalam catatan Pemerintah Kabupaten Jepara, R.A. Kartini disebut mengajarkan keterampilan membatik kepada putri-putri Jepara."
      },
      {
        id: "batik-2",
        type: "knowledge",
        prompt: "Apa yang dapat menjadi inspirasi dalam pengembangan motif Batik Jepara?",
        options: [
          "Cerita, lingkungan, tradisi, dan identitas masyarakat",
          "Hanya tren pakaian luar negeri",
          "Desain tanpa hubungan dengan daerah",
          "Pola yang selalu sama tanpa perubahan"
        ],
        answer: 0,
        explanation:
          "Motif batik Jepara berkembang dengan membawa cerita, lingkungan, tradisi, dan identitas masyarakat setempat."
      },
      {
        id: "batik-3",
        type: "reflection",
        prompt: "Bagaimana cara mengembangkan batik lokal agar tetap relevan bagi generasi muda?",
        options: [
          "Mengembangkan desain baru dengan tetap menghargai identitas lokal",
          "Menghilangkan seluruh ciri khas daerah",
          "Menghentikan kegiatan membatik",
          "Menyalin motif tanpa memahami maknanya"
        ],
        answer: 0,
        explanation:
          "Kreativitas desain dapat membuat batik lebih dekat dengan generasi muda selama nilai dan identitas lokal tetap dihargai."
      }
    ],
    sources: [
      {
        label: "Kabar Jepara: Enam Warisan Budaya Jepara Lolos Sidang WBTB Indonesia 2025",
        url: "https://berita.jepara.go.id/enam-warisan-budaya-jepara-lolos-sidang-wbtb-indonesia-2025/"
      },
      {
        label: "Kabar Jepara: Pelestari Batik Jepara Terima Penghargaan di OCTOFEST",
        url: "https://berita.jepara.go.id/pelestari-batik-jepara-terima-penghargaan-di-octofest/"
      }
    ],
    badge: "Sahabat Wastra"
  },

  {
    id: "kentrung-jepara",
    number: "13",
    category: "Seni Pertunjukan",
    title: "Suara Tradisi Kentrung",
    subtitle: "Mengenal seni tutur yang diwariskan lintas generasi",
    location: "Kabupaten Jepara",
    duration: "5 menit",
    difficulty: "Menengah",
    color: "orange",
    image: "/images/quiz/kentrung.jpg",
    introduction:
      "Sebelum cerita dinikmati melalui layar digital, masyarakat memiliki cara tersendiri untuk menyampaikan kisah dan pesan kehidupan. Kentrung Jepara menjadi salah satu kesenian yang menjaga tradisi tutur melalui pertunjukan.",
    learning:
      "Kentrung Jepara merupakan seni tradisi yang memadukan seni tutur dan musik. Kesenian ini telah ditetapkan sebagai Warisan Budaya Takbenda Indonesia pada 2023 dan dipandang sebagai salah satu media pewarisan nilai budaya serta pendidikan moral.",
    questions: [
      {
        id: "kentrung-1",
        type: "knowledge",
        prompt: "Kentrung Jepara memadukan dua unsur seni apa?",
        options: [
          "Seni tutur dan musik",
          "Seni lukis dan tari modern",
          "Seni ukir dan fotografi",
          "Seni film dan animasi"
        ],
        answer: 0,
        explanation:
          "Kentrung Jepara dikenal sebagai kesenian yang menyatukan seni tutur dan musik dalam sebuah pertunjukan."
      },
      {
        id: "kentrung-2",
        type: "knowledge",
        prompt: "Pada tahun berapa Kentrung Jepara ditetapkan sebagai Warisan Budaya Takbenda Indonesia?",
        options: ["2023", "2015", "2018", "2025"],
        answer: 0,
        explanation:
          "Kentrung Jepara ditetapkan sebagai Warisan Budaya Takbenda Indonesia pada 2023."
      },
      {
        id: "kentrung-3",
        type: "reflection",
        prompt: "Apa manfaat memperkenalkan Kentrung kepada generasi muda?",
        options: [
          "Menjaga tradisi tutur dan nilai budaya agar terus diwariskan",
          "Menghilangkan seni pertunjukan tradisional",
          "Menggantikan seluruh cerita lokal",
          "Membatasi kesempatan seniman untuk berkarya"
        ],
        answer: 0,
        explanation:
          "Pengenalan kepada generasi muda membantu menjaga keberlanjutan tradisi dan memberi ruang bagi kesenian untuk berkembang."
      }
    ],
    sources: [
      {
        label: "Warisan Budaya Kementerian Kebudayaan: Kentrung Jepara",
        url: "https://budaya.data.kemdikbud.go.id/wbtb/objek/AA001845"
      },
      {
        label: "Kabar Jepara: Melestarikan Kentrung Jepara di Panggung Pekan Kebudayaan Nasional",
        url: "https://berita.jepara.go.id/melestarikan-kentrung-jepara-di-panggung-pekan-kebudayaan-nasional/"
      }
    ],
    badge: "Penjaga Suara Tradisi"
  },

  {
    id: "emprak-jepara",
    number: "14",
    category: "Seni Pertunjukan",
    title: "Mengenal Seni Emprak",
    subtitle: "Menjaga salah satu kesenian tradisional Jepara",
    location: "Kabupaten Jepara",
    duration: "5 menit",
    difficulty: "Pemula",
    color: "green",
    image: "/images/quiz/emprak.jpg",
    introduction:
      "Warisan budaya tidak selalu hadir dalam bentuk benda. Ada pula kesenian yang hidup melalui pertunjukan dan para pelakunya. Emprak menjadi salah satu kesenian tradisional Jepara yang perlu terus diperkenalkan.",
    learning:
      "Emprak Jepara merupakan salah satu warisan budaya takbenda yang tercatat pada 2023. Pemerintah Kabupaten Jepara bersama para pelaku seni terus mendorong pengenalan dan pelestarian kesenian tradisional ini agar tetap dikenal oleh masyarakat.",
    questions: [
      {
        id: "emprak-1",
        type: "knowledge",
        prompt: "Emprak merupakan bagian dari kekayaan budaya daerah mana?",
        options: [
          "Jepara",
          "Bali",
          "Papua",
          "Sumatera Barat"
        ],
        answer: 0,
        explanation:
          "Emprak Jepara merupakan salah satu kesenian tradisional yang menjadi bagian dari warisan budaya Kabupaten Jepara."
      },
      {
        id: "emprak-2",
        type: "knowledge",
        prompt: "Pada tahun berapa Emprak Jepara ditetapkan sebagai Warisan Budaya Takbenda Indonesia?",
        options: ["2023", "2015", "2019", "2025"],
        answer: 0,
        explanation:
          "Emprak Jepara tercatat sebagai Warisan Budaya Takbenda Indonesia pada 2023."
      },
      {
        id: "emprak-3",
        type: "reflection",
        prompt: "Apa tindakan yang paling tepat untuk membantu menjaga keberadaan seni Emprak?",
        options: [
          "Mendukung pertunjukan dan mengenalkannya kepada generasi muda",
          "Mengabaikan kelompok seni tradisional",
          "Menganggap kesenian lokal tidak penting",
          "Menghentikan kegiatan belajar seni tradisional"
        ],
        answer: 0,
        explanation:
          "Dukungan masyarakat, ruang pertunjukan, dan regenerasi pelaku seni membantu kesenian tradisional tetap hidup."
      }
    ],
    sources: [
      {
        label: "Warisan Budaya Kementerian Kebudayaan: Emprak Jepara",
        url: "https://budaya.data.kemdikbud.go.id/wbtb/objek/AA001854"
      },
      {
        label: "Kabar Jepara: Semangat Sambang Sambung, HUT Hatedu 2026 Dorong Emprak Mendunia",
        url: "https://berita.jepara.go.id/semangat-sambang-sambung-hut-hatedu-2026-dorong-emprak-mendunia/"
      }
    ],
    badge: "Sahabat Seni"
  }
];
