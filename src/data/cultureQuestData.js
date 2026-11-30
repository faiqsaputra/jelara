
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
  }
];
