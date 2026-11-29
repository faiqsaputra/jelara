import { useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Dices,
  Droplets,
  Fish,
  Landmark,
  LocateFixed,
  Map,
  MapPin,
  Minus,
  Mountain,
  Plus,
  Ship,
  TreePine,
  Trees,
  Waves,
} from "lucide-react";

import {
  MapContainer,
  Marker,
  Polyline,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import "./ExploreSection.css";

const destinations = [
  {
    id: "bandengan",
    number: "01",
    name: "Pantai Bandengan",
    category: "coast",
    categoryLabel: "PESONA BAHARI",
    district: "Jepara",
    type: "Pantai",
    description: "Hamparan pasir putih dan perairan pesisir untuk menikmati pengalaman wisata bahari.",
    highlight: "Pasir putih, aktivitas bahari, dan panorama pesisir.",
    story: "Pantai Bandengan atau Tirta Samudra dikenal sebagai salah satu destinasi pesisir Jepara. Pengunjung dapat menikmati pantai, aktivitas air, serta kuliner hasil laut.",
    image: "https://bacotsekali.sgp1.digitaloceanspaces.com/cityawesome/uploads/2022/11/Pantai-Bandengan-Jepara.webp",
    credit: "CityAwesome",
    position: [-6.5520, 110.6516],
    color: "#31BBD0",
    tags: ["Pasir putih", "Wisata bahari"],
    zoom: 13,
  },
  {
    id: "kartini",
    number: "02",
    name: "Pantai Kartini",
    category: "coast",
    categoryLabel: "WISATA PESISIR",
    district: "Jepara",
    type: "Pantai",
    description: "Kawasan wisata pantai yang menjadi salah satu pintu perjalanan menuju pulau-pulau Jepara.",
    highlight: "Dermaga, Kura-Kura Ocean Park, dan wisata keluarga.",
    story: "Pantai Kartini merupakan kawasan wisata pesisir yang dikenal dengan Kura-Kura Ocean Park dan dermaga penyeberangan menuju Pulau Panjang serta Karimunjawa.",
    image: "https://indonesiaexpat.id/wp-content/uploads/2019/09/kura-kura-ocean-park-e1567935362288.jpg",
    credit: "Indonesia Expat",
    position: [-6.5890, 110.6461],
    color: "#31BBD0",
    tags: ["Wisata keluarga", "Dermaga"],
    zoom: 13,
  },
  {
    id: "panjang",
    number: "03",
    name: "Pulau Panjang",
    category: "island",
    categoryLabel: "EKSPLORASI PULAU",
    district: "Perairan Jepara",
    type: "Pulau",
    description: "Pulau kecil dengan pasir putih, vegetasi pantai, dan suasana alam yang lebih tenang.",
    highlight: "Jelajah pulau, hutan kecil, dan pantai.",
    story: "Pulau Panjang berada di perairan sekitar Jepara dan dapat dijangkau menggunakan perahu dari kawasan Pantai Kartini.",
    image: "https://nativeindonesia.com/foto/2023/07/healing-di-pulau-panjang.jpg",
    credit: "Native Indonesia",
    position: [-6.57665, 110.63173],
    color: "#48A982",
    tags: ["Pulau kecil", "Wisata alam"],
    zoom: 13,
  },
  {
    id: "karimunjawa",
    number: "04",
    name: "Taman Nasional Karimunjawa",
    category: "island",
    categoryLabel: "KEPULAUAN",
    district: "Karimunjawa",
    type: "Pulau & Taman Laut",
    description: "Gugusan pulau tropis dengan pantai pasir putih dan kekayaan ekosistem laut.",
    highlight: "Island hopping, snorkeling, diving, dan konservasi.",
    story: "Karimunjawa merupakan kawasan taman nasional dengan ekosistem terumbu karang, lamun, rumput laut, mangrove, serta keanekaragaman biota laut.",
    image: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/672410882.jpg?hp=1&k=028340d7d084d6c67cb07b39a7c4dd1c0ce936a1b7194f0f9ca9a4110e0d8f50b&o=",
    credit: "Booking.com",
    position: [-5.8796, 110.4329],
    color: "#48A982",
    tags: ["Taman nasional", "Bahari"],
    zoom: 12,
  },
  {
    id: "menjangan-kecil",
    number: "05",
    name: "Menjangan Kecil",
    category: "reef",
    categoryLabel: "TERUMBU KARANG",
    district: "Karimunjawa",
    type: "Pulau & Snorkeling",
    description: "Pulau kecil yang dikenal sebagai salah satu lokasi snorkeling dengan terumbu karang dan ikan hias.",
    highlight: "Snorkeling dan pengamatan ekosistem bawah laut.",
    story: "Menjangan Kecil menjadi salah satu titik snorkeling populer di kawasan Taman Nasional Karimunjawa. Terumbu karang dan ikan hias menjadi daya tarik bawah lautnya.",
    image: "https://karimunjawa.co.id/wp-content/uploads/2020/03/Ayunan-destinasi-wisata-karimunjawa-Pulau-menjangan-kecil.jpg",
    credit: "Karimunjawa.co.id",
    position: [-5.8950, 110.4310],
    color: "#28A9B9",
    tags: ["Snorkeling", "Pulau"],
    zoom: 14,
  },
  {
    id: "puspa-reef",
    number: "06",
    name: "Puspa Reef",
    category: "reef",
    categoryLabel: "UNDERWATER EXPLORATION",
    district: "Karimunjawa",
    type: "Terumbu Karang",
    description: "Spot bawah laut di sekitar kawasan Menjangan Kecil dengan hamparan karang yang dapat diamati dari perairan.",
    highlight: "Pengamatan terumbu karang dan kehidupan laut.",
    story: "Puspa Reef merupakan kawasan taka kecil di antara Menjangan Kecil dan Menjangan Besar. Hamparan karangnya dapat terlihat dari permukaan perairan.",
    image: "https://cruiseweb.com/api/media/file/ports-of-call-karimun-jawa.jpg",
    credit: "Cruise Web",
    position: [-5.9005, 110.4370],
    color: "#28A9B9",
    tags: ["Terumbu karang", "Diving"],
    approximate: true,
    zoom: 14,
  },
  {
    id: "blebak",
    number: "07",
    name: "Pantai Blebak",
    category: "coast",
    categoryLabel: "PANTAI ALAMI",
    district: "Mlonggo",
    type: "Pantai",
    description: "Pantai berpasir putih dengan suasana santai dan perairan relatif tenang.",
    highlight: "Pasir putih dan pantai untuk rekreasi santai.",
    story: "Pantai Blebak berada di Desa Sekuro, Kecamatan Mlonggo. Pantai ini dikenal dengan hamparan pasir putih dan suasana pesisir yang nyaman.",
    image: "https://magelangekspres.disway.id/upload/27c4904e63b39cf585f47ebbd2e8f081.jpeg",
    credit: "Magelang Ekspres",
    position: [-6.50057, 110.66954],
    color: "#31BBD0",
    tags: ["Pasir putih", "Keluarga"],
    crowdNote: "Alternatif untuk suasana pantai yang lebih santai.",
    zoom: 13,
  },
  {
    id: "empu-rancak",
    number: "08",
    name: "Pantai Empu Rancak",
    category: "coast",
    categoryLabel: "WISATA PESISIR",
    district: "Mlonggo",
    type: "Pantai",
    description: "Pantai landai dengan pasir putih dan fasilitas gazebo di tepian pantai.",
    highlight: "Pantai landai, kuliner seafood, dan sunset.",
    story: "Pantai Empu Rancak berada di Karanggondang, Kecamatan Mlonggo. Pantainya landai dengan ombak relatif tenang dan tersedia gazebo untuk beristirahat.",
    image: "https://www.nativeindonesia.com/foto/2023/08/Pantai-Empu-Rancak-1.jpg",
    credit: "Native Indonesia",
    position: [-6.5020, 110.6960],
    color: "#31BBD0",
    tags: ["Seafood", "Sunset"],
    zoom: 13,
  },
  {
    id: "pailus",
    number: "09",
    name: "Pantai Pailus",
    category: "coast",
    categoryLabel: "HIDDEN COAST",
    district: "Mlonggo",
    type: "Pantai",
    description: "Pantai alami dengan pasir putih, pepohonan rindang, dan suasana yang relatif tenang.",
    highlight: "Pasir putih, memancing, berkemah, dan sunset.",
    story: "Pantai Pailus berada di Desa Karanggondang, Kecamatan Mlonggo. Sejumlah sumber wisata menggambarkan pantai ini relatif sepi dibandingkan pantai populer di Jepara.",
    image: "https://1.bp.blogspot.com/-5elKV62-EMQ/XCmcLQL9V_I/AAAAAAAAABM/4HN_YKlW8F0CLlb0L1_npSKMIecncCo7gCLcBGAs/s1600/pantai.jpg",
    credit: "Dokumentasi wisata Pantai Pailus",
    position: [-6.49587, 110.68760],
    color: "#31BBD0",
    tags: ["Lebih tenang", "Alami"],
    crowdNote: "Alternatif pantai untuk pengunjung yang mencari suasana lebih tenang.",
    zoom: 13,
  },
  {
    id: "pungkruk",
    number: "10",
    name: "Pantai Pungkruk",
    category: "coast",
    categoryLabel: "PESISIR & KULINER",
    district: "Mlonggo",
    type: "Pantai",
    description: "Kawasan pesisir yang dikenal dengan suasana dermaga dan wisata kuliner laut.",
    highlight: "Kuliner laut, pemandangan dermaga, dan sunset.",
    story: "Pantai Pungkruk berada di Mororejo, Kecamatan Mlonggo. Kawasan ini dikenal sebagai tempat menikmati sajian laut dan suasana pesisir.",
    image: "https://jogja.disway.id/upload/51e505162359c8c06fb994fdab3f890b.jpg",
    credit: "Disway",
    position: [-6.54338, 110.65959],
    color: "#31BBD0",
    tags: ["Kuliner", "Sunset"],
    zoom: 13,
  },
  {
    id: "teluk-awur",
    number: "11",
    name: "Pantai Teluk Awur",
    category: "coast",
    categoryLabel: "WISATA BAHARI",
    district: "Tahunan",
    type: "Pantai",
    description: "Pantai dengan area pesisir yang teduh dan suasana desa wisata bahari.",
    highlight: "Pesisir, edukasi bahari, dan rekreasi.",
    story: "Teluk Awur menjadi kawasan wisata bahari di Kecamatan Tahunan. Kawasan ini juga dikembangkan dengan pendekatan edukasi pesisir.",
    image: "https://assets.zyrosite.com/cdn-cgi/image/format%3Dauto%2Cw%3D1920%2Cfit%3Dcrop/lPsusn55AyWQTQmG/pantai-0Ua1FHGg26Or9tcv.jpeg",
    credit: "Desa Wisata Bahari Teluk Awur",
    position: [-6.61637, 110.64655],
    color: "#31BBD0",
    tags: ["Pesisir", "Edukasi"],
    zoom: 13,
  },
  {
    id: "bondo",
    number: "12",
    name: "Pantai Bondo / Ombak Mati",
    category: "coast",
    categoryLabel: "PESISIR UTARA",
    district: "Bangsri",
    type: "Pantai",
    description: "Pantai dengan hamparan pasir, garis pesisir, dan suasana laut yang khas.",
    highlight: "Panorama pesisir dan suasana santai.",
    story: "Pantai Ombak Mati atau Pantai Bondo berada di Desa Bondo, Kecamatan Bangsri. Kawasan ini menjadi salah satu alternatif wisata pantai di Jepara.",
    image: "https://static.promediateknologi.id/crop/0x0%3A0x0/750x500/webp/photo/p1/04/2024/07/15/Screenshot_20240627_162114_YouTube-4015463441.jpg",
    credit: "Media wisata Pantai Bondo",
    position: [-6.4750, 110.7040],
    color: "#31BBD0",
    tags: ["Pesisir", "Bangsri"],
    zoom: 13,
  },
  {
    id: "ujung-piring",
    number: "13",
    name: "Pantai Ujung Piring",
    category: "coast",
    categoryLabel: "SUNSET COAST",
    district: "Mlonggo",
    type: "Pantai",
    description: "Pantai dengan pemandangan senja dan kawasan pesisir yang menarik untuk fotografi.",
    highlight: "Sunset, dermaga sederhana, dan suasana pesisir.",
    story: "Pantai Ujung Piring dikenal sebagai salah satu lokasi menikmati matahari terbenam di Jepara dengan suasana pesisir yang relatif sederhana.",
    image: "https://image.idn.media/post/20230912/ujung-piring-1-93233619021a832261e49b2d0ca16995-5fbee92f62060bc3ecfaf155a9f7bc61.jpg",
    credit: "IDN Times",
    position: [-6.5480, 110.6820],
    color: "#31BBD0",
    tags: ["Sunset", "Fotografi"],
    crowdNote: "Alternatif untuk menikmati suasana senja di pesisir.",
    zoom: 13,
  },
  {
    id: "mandalika",
    number: "14",
    name: "Pulau Mandalika",
    category: "island",
    categoryLabel: "ISLAND ESCAPE",
    district: "Donorojo",
    type: "Pulau",
    description: "Pulau kecil di depan kawasan Benteng Portugis dengan panorama laut utara Jepara.",
    highlight: "Mercusuar, panorama laut, dan suasana pulau alami.",
    story: "Pulau Mandalika terletak di lepas pantai Donorojo dan berhadapan dengan kawasan Benteng Portugis. Data BPS mencatat 372 pengunjung pada 2024.",
    image: "https://cdn.suaranetwork.com/images/2024/11/20/83c1484f68ef.jpg",
    credit: "Suara Indonesia",
    position: [-6.3600, 110.9300],
    color: "#48A982",
    tags: ["Pulau kecil", "Laut"],
    crowdNote: "372 pengunjung tercatat pada data 2024 BPS Jepara.",
    approximate: true,
    zoom: 13,
  },
  {
    id: "benteng",
    number: "15",
    name: "Benteng Portugis",
    category: "heritage",
    categoryLabel: "JEJAK SEJARAH",
    district: "Donorojo",
    type: "Sejarah & Alam",
    description: "Peninggalan sejarah di atas bukit batu dengan panorama laut dan Pulau Mandalika.",
    highlight: "Reruntuhan benteng, bukit tepi laut, dan panorama.",
    story: "Benteng Portugis berada di Desa Banyumanis, Kecamatan Donorojo. Selain nilai sejarah, letaknya di atas tanjung berbatu menawarkan panorama Laut Jawa.",
    image: "https://ik.imagekit.io/tvlk/blog/2025/01/shutterstock_2538260773.jpg",
    credit: "Traveloka",
    position: [-6.3880, 110.9300],
    color: "#B9854C",
    tags: ["Sejarah", "Pemandangan laut"],
    zoom: 13,
  },
  {
    id: "tritip",
    number: "16",
    name: "Gua Tritip",
    category: "heritage",
    categoryLabel: "ALAM & SEJARAH",
    district: "Donorojo",
    type: "Goa & Sejarah",
    description: "Kawasan gua dan formasi batuan alami di pesisir utara Jepara.",
    highlight: "Batuan alami, gua, dan cerita lokal.",
    story: "Gua Tritip berada di kawasan Ujungwatu, Kecamatan Donorojo. Data BPS mencatat 518 pengunjung pada 2024.",
    image: "https://www.mondes.co.id/wp-content/uploads/2024/10/IMG_20241027_160044_898.jpg",
    credit: "Mondes",
    position: [-6.4070, 110.9220],
    color: "#B9854C",
    tags: ["Goa", "Alam"],
    crowdNote: "518 pengunjung tercatat pada data 2024 BPS Jepara.",
    approximate: true,
    zoom: 13,
  },
  {
    id: "songgolangit",
    number: "17",
    name: "Air Terjun Songgolangit",
    category: "waterfall",
    categoryLabel: "AIR TERJUN",
    district: "Kembang",
    type: "Air Terjun",
    description: "Air terjun tinggi di tengah lingkungan hutan dan perbukitan.",
    highlight: "Air terjun setinggi sekitar 80 meter dan panorama alam.",
    story: "Air Terjun Songgolangit berada di Desa Bucu, Kecamatan Kembang. Pariwisata Jawa Tengah mencatat ketinggiannya sekitar 80 meter.",
    image: "https://www.wisatakita.com/pariwisata/455/800-Air-Terjun-Songgo-Langit.jpeg",
    credit: "WisataKita",
    position: [-6.5360, 110.8600],
    color: "#5AAB88",
    tags: ["Air terjun", "Hutan"],
    zoom: 14,
  },
  {
    id: "banyu-anjlok",
    number: "18",
    name: "Wadung Kecemplung / Banyu Anjlok",
    category: "waterfall",
    categoryLabel: "HIDDEN WATERFALL",
    district: "Batealit",
    type: "Air Terjun",
    description: "Air terjun di kawasan Somosari dengan jalur trekking dan lingkungan perbukitan yang asri.",
    highlight: "Air jernih, trekking, dan suasana lereng Muria.",
    story: "Wadung Kecemplung atau Banyu Anjlok berada di Desa Somosari, Kecamatan Batealit. Pengunjung melewati jalur alami untuk mencapai air terjun.",
    image: "https://assets.pikiran-rakyat.com/crop/0x0%3A0x0/720x0/webp/photo/2025/06/04/3489319356.jpg",
    credit: "Pikiran Rakyat",
    position: [-6.63903, 110.84079],
    color: "#5AAB88",
    tags: ["Trekking", "Air jernih"],
    crowdNote: "Pilihan wisata alam yang suasananya relatif alami.",
    zoom: 14,
  },
  {
    id: "jurang-nganten",
    number: "19",
    name: "Air Terjun Jurang Nganten",
    category: "waterfall",
    categoryLabel: "HIDDEN WATERFALL",
    district: "Pakis Aji",
    type: "Air Terjun",
    description: "Air terjun di kawasan lereng Muria dengan tebing dan vegetasi hijau.",
    highlight: "Air terjun, trekking, dan suasana hutan.",
    story: "Air Terjun Jurang Nganten berada di Desa Tanjung, Kecamatan Pakis Aji. Kawasannya dikenal dengan suasana alam yang asri dan jalur perjalanan menuju air terjun.",
    image: "https://imgcdn.espos.id/%40espos/images/2021/07/Air-Terjun-Jurang-Nganten.jpg",
    credit: "Espos",
    position: [-6.5920, 110.8050],
    color: "#5AAB88",
    tags: ["Trekking", "Lereng Muria"],
    approximate: true,
    zoom: 14,
  },
  {
    id: "kedung-ombo",
    number: "20",
    name: "Air Terjun Kedung Ombo",
    category: "waterfall",
    categoryLabel: "WISATA ALAM",
    district: "Bangsri",
    type: "Air Terjun",
    description: "Aliran air di tengah pepohonan dan bebatuan alami yang membentuk kolam.",
    highlight: "Kolam alami, aliran sungai, dan hutan.",
    story: "Kedung Ombo merupakan salah satu lokasi wisata air terjun di kawasan Jepara dengan suasana vegetasi yang rimbun dan bebatuan alami.",
    image: "https://www.nativeindonesia.com/foto/2023/08/air-terjun-kedung-ombo.jpg",
    credit: "Native Indonesia",
    position: [-6.4940, 110.8870],
    color: "#5AAB88",
    tags: ["Air terjun", "Kolam alami"],
    approximate: true,
    zoom: 14,
  },
  {
    id: "tempur",
    number: "21",
    name: "Desa Wisata Tempur",
    category: "highland",
    categoryLabel: "PEGUNUNGAN",
    district: "Keling",
    type: "Desa Wisata",
    description: "Desa di kawasan pegunungan dengan sawah bertingkat, sungai, dan panorama lereng Muria.",
    highlight: "Terasering, sungai, kebun kopi, dan udara sejuk.",
    story: "Desa Wisata Tempur berada di Kecamatan Keling. Lanskap perbukitan dan persawahan menjadi daya tarik utama kawasan ini.",
    image: "https://static.tripzilla.id/media/30651/conversions/9-2-DesaTempur-By-rafidinata_-w768.webp",
    credit: "TripZilla",
    position: [-6.4740, 110.9300],
    color: "#71A66B",
    tags: ["Pegunungan", "Persawahan"],
    crowdNote: "Alternatif perjalanan alam di kawasan lereng Muria.",
    zoom: 13,
  },
  {
    id: "bejagan",
    number: "22",
    name: "Bukit Bejagan",
    category: "highland",
    categoryLabel: "PANORAMA PERBUKITAN",
    district: "Keling",
    type: "Bukit",
    description: "Panorama perbukitan Muria dari area pandang di kawasan Tempur.",
    highlight: "Gardu pandang, kabut pagi, dan panorama lembah.",
    story: "Bukit Bejagan berada di kawasan Duplak, Desa Tempur, Kecamatan Keling. Tempat ini dikenal dengan panorama perbukitan dan kabut pada pagi hari.",
    image: "https://cdn.idntimes.com/content-images/community/2024/10/1000053682-d7a5cfe6be371380223a4ffc73ad4e08-7e6dd30028ca328782b9f1574fc62248.jpg",
    credit: "IDN Times",
    position: [-6.4560, 110.9340],
    color: "#71A66B",
    tags: ["Bukit", "Gardu pandang"],
    crowdNote: "Pilihan alternatif bagi pencari panorama pegunungan.",
    zoom: 14,
  },
  {
    id: "candi-angin",
    number: "23",
    name: "Candi Angin",
    category: "highland",
    categoryLabel: "SITUS DI PEGUNUNGAN",
    district: "Keling",
    type: "Situs Sejarah",
    description: "Situs batu kuno di kawasan hutan dan perbukitan Muria.",
    highlight: "Situs batu, hutan, dan cerita sejarah lokal.",
    story: "Candi Angin berada di kawasan Desa Tempur, Kecamatan Keling. Situs ini dikenal karena susunan batu kuno dan lokasinya di lingkungan perbukitan.",
    image: "https://redaksi.inibaru.id/media/29048/large/normal/3c520aa1-9f75-4ab5-ad21-6cf607442f77__large.jpg",
    credit: "Inibaru",
    position: [-6.4300, 110.9500],
    color: "#71A66B",
    tags: ["Situs kuno", "Hutan"],
    approximate: true,
    zoom: 14,
  },
  {
    id: "sreni",
    number: "24",
    name: "Wana Wisata Sreni Indah",
    category: "highland",
    categoryLabel: "HUTAN WISATA",
    district: "Nalumsari",
    type: "Hutan Pinus",
    description: "Kawasan hutan dengan pepohonan pinus dan suasana alam yang sejuk.",
    highlight: "Hutan pinus, rekreasi alam, dan fotografi.",
    story: "Wana Wisata Sreni merupakan salah satu tujuan wisata alam di Kecamatan Nalumsari yang menawarkan suasana hutan dan lingkungan hijau.",
    image: "https://assets.pikiran-rakyat.com/crop/0x0%3A0x0/720x0/webp/photo/2022/05/05/3330772299.jpg",
    credit: "Pikiran Rakyat",
    position: [-6.6900, 110.9100],
    color: "#71A66B",
    tags: ["Hutan pinus", "Alam"],
    approximate: true,
    zoom: 13,
  },
  {
    id: "akar-seribu",
    number: "25",
    name: "Akar Seribu Plajan",
    category: "highland",
    categoryLabel: "HUTAN & EDUKASI",
    district: "Pakis Aji",
    type: "Wisata Alam",
    description: "Kawasan pohon besar dengan akar-akar menjalar yang membentuk lanskap unik.",
    highlight: "Pohon berakar besar, edukasi lingkungan, dan fotografi.",
    story: "Akar Seribu berada di Desa Plajan. Kawasan ini dikenal karena bentuk akar pohon yang menjalar dan menjadi daya tarik wisata alam.",
    image: "https://redaksi.inibaru.id/nuploads/59/akarseribuplajan1%20%281%29.jpg",
    credit: "Inibaru",
    position: [-6.5300, 110.7940],
    color: "#71A66B",
    tags: ["Hutan", "Fotografi"],
    approximate: true,
    zoom: 14,
  },
  {
    id: "lemah-abang",
    number: "26",
    name: "Pantai Lemah Abang",
    category: "coast",
    categoryLabel: "HIDDEN COAST",
    district: "Kembang",
    type: "Pantai",
    description: "Pantai dengan karakter pasir gelap dan tanah berwarna kemerahan di kawasan pesisir.",
    highlight: "Kontras tanah merah, pasir gelap, dan panorama senja.",
    story: "Pantai Lemah Abang berada di Desa Balong, Kecamatan Kembang. Karakter pantainya berbeda dari pantai berpasir putih di Jepara.",
    image: "https://assets.pikiran-rakyat.com/crop/0x0%3A0x0/720x0/webp/photo/2024/10/01/3950077601.jpg",
    credit: "Pikiran Rakyat",
    position: [-6.4740, 110.8420],
    color: "#31BBD0",
    tags: ["Pantai alami", "Sunset"],
    crowdNote: "Alternatif untuk pengalaman pesisir dengan lanskap berbeda.",
    zoom: 13,
  },
];

const filters = [
  { id: "all", label: "Semua destinasi", icon: Map },
  { id: "coast", label: "Pantai", icon: Waves },
  { id: "island", label: "Pulau", icon: Ship },
  { id: "reef", label: "Terumbu karang", icon: Fish },
  { id: "waterfall", label: "Air terjun", icon: Droplets },
  { id: "highland", label: "Pegunungan", icon: Mountain },
  { id: "heritage", label: "Sejarah", icon: Landmark },
];

const destinationById = Object.fromEntries(
  destinations.map((destination) => [destination.id, destination]),
);

const routeGroups = [
  ["bandengan", "kartini", "pungkruk", "blebak", "pailus", "empu-rancak", "bondo", "ujung-piring", "lemah-abang", "teluk-awur"],
  ["songgolangit", "kedung-ombo", "banyu-anjlok", "jurang-nganten", "akar-seribu", "tempur", "bejagan", "candi-angin", "sreni"],
  ["goa-tritip", "benteng", "mandalika"],
  ["karimunjawa", "menjangan-kecil", "puspa-reef"],
  ["kartini", "panjang"],
];

const mapBounds = L.latLngBounds(
  [-6.80, 110.25],
  [-5.74, 111.00],
);

function createMarkerIcon(destination, active) {
  return L.divIcon({
    className: "jj-map-marker-host",
    html: `
      <span class="jj-map-marker ${active ? "is-active" : ""}" style="--marker-color:${destination.color}">
        <span class="jj-map-marker__body">
          <span class="jj-map-marker__number">${destination.number}</span>
        </span>
      </span>
    `,
    iconSize: [46, 52],
    iconAnchor: [23, 26],
  });
}

function DestinationMarker({ destination, active, onSelect }) {
  const icon = useMemo(
    () => createMarkerIcon(destination, active),
    [destination, active],
  );

  return (
    <Marker
      position={destination.position}
      icon={icon}
      title={destination.name}
      eventHandlers={{ click: () => onSelect(destination.id) }}
      riseOnHover
    >
      <Tooltip direction="top" offset={[0, -19]} className="jj-map-tooltip">
        {destination.name}
      </Tooltip>
    </Marker>
  );
}

function MapCamera({ active, mapRef }) {
  const map = useMap();
  const initialised = useRef(false);
  const previousId = useRef(active.id);

  useEffect(() => {
    mapRef.current = map;

    map.fitBounds(mapBounds, {
      paddingTopLeft: [50, 75],
      paddingBottomRight: [370, 170],
      maxZoom: 9.6,
      animate: false,
    });

    const timer = window.setTimeout(() => map.invalidateSize(), 150);
    initialised.current = true;

    return () => {
      window.clearTimeout(timer);
      mapRef.current = null;
    };
  }, [map, mapRef]);

  useEffect(() => {
    if (!initialised.current || previousId.current === active.id) return;

    previousId.current = active.id;

    map.flyTo(active.position, active.zoom ?? 12.5, {
      duration: 1.45,
      easeLinearity: 0.22,
    });
  }, [active, map]);

  return null;
}

function MapControls({ mapRef }) {
  const map = useMap();

  return (
    <div className="jj-adventure__map-controls absolute bottom-48 left-5 z-[650] flex flex-col gap-2 sm:bottom-44 sm:left-8">
      <button
        type="button"
        onClick={() => map.zoomIn(1)}
        className="grid h-10 w-10 place-items-center rounded-xl border border-white/30 bg-[#063A4A]/85 text-white shadow-lg backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-[#078FB5]"
        aria-label="Perbesar peta"
      >
        <Plus size={18} />
      </button>

      <button
        type="button"
        onClick={() => map.zoomOut(1)}
        className="grid h-10 w-10 place-items-center rounded-xl border border-white/30 bg-[#063A4A]/85 text-white shadow-lg backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-[#078FB5]"
        aria-label="Perkecil peta"
      >
        <Minus size={18} />
      </button>

      <button
        type="button"
        onClick={() => map.flyToBounds(mapBounds, { padding: [45, 45], duration: 1.3 })}
        className="grid h-10 w-10 place-items-center rounded-xl border border-[#E7C98F]/70 bg-[#FFF5DF] text-[#075B75] shadow-lg transition hover:-translate-y-0.5 hover:bg-white"
        aria-label="Reset tampilan peta"
      >
        <LocateFixed size={18} />
      </button>
    </div>
  );
}

function AdventureRoutes() {
  return (
    <>
      {routeGroups.map((group, index) => {
        const positions = group
          .map((id) => destinationById[id]?.position)
          .filter(Boolean);

        return (
          <div key={`route-${index}`}>
            <Polyline
              positions={positions}
              pathOptions={{
                color: "#082F38",
                weight: 10,
                opacity: 0.32,
                lineCap: "round",
                lineJoin: "round",
                interactive: false,
              }}
            />

            <Polyline
              positions={positions}
              pathOptions={{
                color: "#FFF5D9",
                weight: 6,
                opacity: 0.96,
                dashArray: "2 15",
                lineCap: "round",
                lineJoin: "round",
                className: "jj-map-route",
                interactive: false,
              }}
            />

            <Polyline
              positions={positions}
              pathOptions={{
                color: "#D8A95F",
                weight: 2,
                opacity: 0.95,
                dashArray: "4 16",
                lineCap: "round",
                className: "jj-map-route-highlight",
                interactive: false,
              }}
            />
          </div>
        );
      })}
    </>
  );
}

function PropertyCard({ destination, saved, onSave, onNext }) {
  const CategoryIcon = filters.find((filter) => filter.id === destination.category)?.icon ?? Compass;

  return (
    <article key={destination.id} className="jj-property-card relative isolate overflow-hidden rounded-[27px] border-[7px] border-[#9B683C] bg-[#FFF4DD] shadow-[0_24px_60px_rgba(0,25,35,.32)]">
      <div className="jj-property-card__grain pointer-events-none absolute inset-0" />

      <div className="relative z-10 border-b border-[#D6B982] bg-[#F8E8C8] px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[8px] font-black tracking-[0.12em] text-white" style={{ backgroundColor: destination.color }}>
            <CategoryIcon size={11} />
            {destination.categoryLabel}
          </span>

          <span className="font-mono text-[9px] font-black tracking-wider text-[#906B43]">
            CARD {destination.number}
          </span>
        </div>
      </div>

      <div className="relative z-10 p-4 sm:p-5">
        <div className="jj-property-card__photo relative aspect-[16/9] overflow-hidden rounded-[16px] border-[3px] border-white bg-[#B5D9D2] shadow-[0_5px_14px_rgba(6,58,74,.15)]">
          <img
            src={destination.image}
            alt={destination.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={(event) => event.currentTarget.classList.add("is-broken")}
            className="h-full w-full object-cover transition duration-700 hover:scale-110"
          />

          <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#063A4A]/80 px-2.5 py-1.5 text-[8px] font-extrabold text-white backdrop-blur-md">
            <MapPin size={10} />
            {destination.district}
          </div>

          <span className="absolute right-2.5 top-2.5 rounded-lg border border-white/40 bg-[#FFF4DD]/90 px-2 py-1 text-[7px] font-black tracking-widest text-[#795832]">
            JEPARA
          </span>
        </div>

        <div className="mt-4 text-center">
          <p className="text-[7px] font-black tracking-[0.2em] text-[#A17743]">
            {destination.type.toUpperCase()} DESTINATION
          </p>

          <h3 className="mt-2 font-heading text-[25px] font-black leading-[1.02] tracking-[-0.05em] text-[#063A4A]">
            {destination.name}
          </h3>

          <div className="mx-auto my-3 flex max-w-[190px] items-center gap-2">
            <span className="h-px flex-1 bg-[#CBA56D]" />
            <span className="h-2 w-2 rotate-45 border border-[#B47D45]" />
            <span className="h-px flex-1 bg-[#CBA56D]" />
          </div>

          <p className="text-[11px] leading-[1.75] text-[#5F7775]">
            {destination.description}
          </p>
        </div>

        <div className="mt-4 rounded-xl border border-[#D4B782] bg-[#F5E9CF] px-3 py-3">
          <span className="text-[7px] font-black tracking-[0.17em] text-[#9A7042]">
            KEUNGGULAN DESTINASI
          </span>
          <p className="mt-1.5 text-[10px] font-bold leading-5 text-[#735C3E]">
            {destination.highlight}
          </p>
        </div>

        {destination.crowdNote && (
          <div className="mt-2 flex items-start gap-2 rounded-xl border border-[#A7C9A5]/50 bg-[#E6F0DF] px-3 py-2.5">
            <Compass size={13} className="mt-0.5 shrink-0 text-[#538263]" />
            <p className="text-[9px] font-bold leading-4 text-[#53745E]">
              {destination.crowdNote}
            </p>
          </div>
        )}

        <div className="mt-4 flex flex-wrap justify-center gap-1.5">
          {destination.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-[#D8C5A1] bg-white/70 px-2.5 py-1.5 text-[8px] font-bold text-[#8A7556]">
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-[1fr_44px] gap-2">
          <button
            type="button"
            onClick={onSave}
            className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-3 text-[10px] font-black transition-all duration-300 ${
              saved
                ? "bg-[#DDEEE2] text-[#397A63]"
                : "bg-[#075B75] text-white shadow-lg shadow-[#075B75]/20 hover:-translate-y-0.5 hover:bg-[#078FB5]"
            }`}
          >
            {saved ? <Check size={15} /> : <Bookmark size={15} />}
            {saved ? "Tersimpan" : "Kumpulkan kartu"}
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Destinasi berikutnya"
            className="grid h-11 place-items-center rounded-full border border-[#CBA56D] bg-white text-[#906B43] transition hover:-translate-y-0.5 hover:bg-[#F8E8C8]"
          >
            <ArrowUpRight size={17} />
          </button>
        </div>

        <div className="mt-3 border-t border-dashed border-[#C7A36E] pt-3 text-center">
          <span className="text-[7px] font-black tracking-[0.22em] text-[#AA8B61]">
            JELAJAH JEPARA · ADVENTURE COLLECTION
          </span>
        </div>
      </div>

      <span className="jj-property-card__notch jj-property-card__notch--left" />
      <span className="jj-property-card__notch jj-property-card__notch--right" />
    </article>
  );
}

export default function ExploreSection() {
  const [activeId, setActiveId] = useState("bandengan");
  const [activeFilter, setActiveFilter] = useState("all");
  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("jj-adventure-collection") || "[]");
    } catch {
      return [];
    }
  });
  const [visitedIds, setVisitedIds] = useState([]);
  const [diceValue, setDiceValue] = useState(null);
  const [isRolling, setIsRolling] = useState(false);

  const mapRef = useRef(null);
  const rollTimer = useRef(null);

  const active = destinationById[activeId] ?? destinations[0];
  const isSaved = savedIds.includes(activeId);

  const filteredDestinations = useMemo(
    () => activeFilter === "all"
      ? destinations
      : destinations.filter((destination) => destination.category === activeFilter),
    [activeFilter],
  );

  useEffect(() => {
    localStorage.setItem("jj-adventure-collection", JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => () => window.clearTimeout(rollTimer.current), []);

  const selectDestination = (id) => {
    setActiveId(id);
    setVisitedIds((current) => current.includes(id) ? current : [...current, id]);
  };

  const changeFilter = (filterId) => {
    setActiveFilter(filterId);

    if (filterId !== "all" && active.category !== filterId) {
      const next = destinations.find((destination) => destination.category === filterId);
      if (next) selectDestination(next.id);
    }
  };

  const toggleSaved = () => {
    setSavedIds((current) =>
      current.includes(activeId)
        ? current.filter((id) => id !== activeId)
        : [...current, activeId],
    );
  };

  const goNext = () => {
    const currentIndex = destinations.findIndex((item) => item.id === activeId);
    const next = destinations[(currentIndex + 1) % destinations.length];
    selectDestination(next.id);
  };

  const goPrevious = () => {
    const currentIndex = destinations.findIndex((item) => item.id === activeId);
    const previous = destinations[(currentIndex - 1 + destinations.length) % destinations.length];
    selectDestination(previous.id);
  };

  const rollDice = () => {
    if (isRolling) return;

    setIsRolling(true);
    const result = Math.floor(Math.random() * 6) + 1;
    const currentIndex = destinations.findIndex((item) => item.id === activeId);

    rollTimer.current = window.setTimeout(() => {
      setDiceValue(result);
      selectDestination(destinations[(currentIndex + result) % destinations.length].id);
      setIsRolling(false);
    }, 850);
  };

  const progress = Math.round((visitedIds.length / destinations.length) * 100);

  return (
    <section
      id="jelajah"
      className="jj-adventure relative isolate h-svh min-h-[850px] w-full overflow-hidden bg-[#075B75] scroll-mt-0"
    >
      {/* SATELLITE MAP */}
      <MapContainer
        center={[-6.22, 110.60]}
        zoom={9}
        minZoom={8}
        maxZoom={18}
        zoomControl={false}
        scrollWheelZoom={false}
        doubleClickZoom
        className="jj-adventure__map"
      >
        <TileLayer
          url="https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          maxNativeZoom={19}
          maxZoom={19}
          attribution='Imagery &copy; <a href="https://www.esri.com/" target="_blank" rel="noreferrer">Esri</a>, Maxar, Earthstar Geographics, and the GIS User Community'
        />

        <AdventureRoutes />

        <MapCamera active={active} mapRef={mapRef} />

        {filteredDestinations.map((destination) => (
          <DestinationMarker
            key={destination.id}
            destination={destination}
            active={destination.id === activeId}
            onSelect={selectDestination}
          />
        ))}

        <MapControls mapRef={mapRef} />
      </MapContainer>

      {/* MAP COLOR GRADING */}
      <div className="jj-adventure__map-grade pointer-events-none absolute inset-0 z-[400]" />
      <div className="jj-adventure__wood-frame pointer-events-none absolute inset-[7px] z-[410] rounded-[30px]" />

      {/* SEA FOAM */}
      <div className="jj-adventure__foam pointer-events-none absolute inset-x-0 bottom-0 z-[420]" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => (
          <span
            key={index}
            className="jj-adventure__foam-bubble"
            style={{
              "--bubble-left": `${(index * 17 + 4) % 100}%`,
              "--bubble-delay": `${(index % 7) * 0.7}s`,
              "--bubble-duration": `${4 + (index % 4)}s`,
              "--bubble-size": `${5 + (index % 3) * 3}px`,
            }}
          />
        ))}
      </div>

      {/* FLOATING EXPERIENCE UI */}
      <div className="jj-adventure__content relative z-[500] mx-auto flex h-full w-full max-w-[1700px] flex-col px-5 pb-4 pt-24 sm:px-8 sm:pt-28 lg:px-12">
        <div className="flex min-h-0 flex-1 items-start justify-between gap-5">
          {/* LEFT INTRO */}
          <header className="jj-adventure__intro mt-2 w-[min(360px,38vw)]">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#063A4A]/75 px-3.5 py-2 text-[8px] font-black tracking-[0.17em] text-[#F5D69B] shadow-lg backdrop-blur-xl sm:text-[9px]">
              <Compass size={14} />
              02 / THE LIVING ADVENTURE BOARD
            </div>

            <h2 className="mt-5 font-heading text-4xl font-black leading-[0.98] tracking-[-0.065em] text-white drop-shadow-[0_4px_16px_rgba(0,20,30,.45)] sm:text-5xl lg:text-6xl">
              Jepara,
              <span className="block text-[#F4CA7D]">penuh kejutan.</span>
            </h2>

            <p className="mt-4 max-w-[320px] text-[11px] leading-6 text-white/85 drop-shadow-md sm:text-sm">
              Lempar dadu, pilih petak, dan kumpulkan cerita dari pesisir,
              kepulauan, hingga lereng Muria.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/25 bg-[#063A4A]/65 px-3 py-1.5 text-[8px] font-black tracking-wider text-white/90 backdrop-blur-md">
                16 KECAMATAN
              </span>
              <span className="rounded-full border border-white/25 bg-[#063A4A]/65 px-3 py-1.5 text-[8px] font-black tracking-wider text-white/90 backdrop-blur-md">
                {destinations.length} DESTINASI
              </span>
            </div>

            <div className="mt-5 hidden max-w-[280px] rounded-2xl border border-white/20 bg-[#063A4A]/65 p-3.5 shadow-lg backdrop-blur-xl sm:block">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#F2D49C] text-[#075B75]">
                    <Map size={15} />
                  </span>
                  <span className="text-[9px] font-black text-white">PAPAN PETUALANGAN</span>
                </div>
                <span className="text-[8px] font-black text-[#F2D49C]">
                  {visitedIds.length}/{destinations.length}
                </span>
              </div>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#65D5C5] to-[#F2C879] transition-all duration-700"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <p className="mt-2 text-[8px] text-white/65">
                {progress}% perjalanan telah dijelajahi.
              </p>
            </div>
          </header>

          {/* RIGHT PROPERTY CARD */}
          <aside className="jj-adventure__property-wrap w-[min(355px,34vw)] shrink-0">
            <PropertyCard
              key={active.id}
              destination={active}
              saved={isSaved}
              onSave={toggleSaved}
              onNext={goNext}
            />

            <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-white/25 bg-[#063A4A]/75 px-3.5 py-3 text-white shadow-lg backdrop-blur-xl">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#F2D49C] text-[#075B75]">
                  <Dices size={18} />
                </span>
                <div>
                  <p className="text-[9px] font-black tracking-wider text-[#F2D49C]">LEMpar DADU</p>
                  <p className="mt-0.5 text-[8px] text-white/65">
                    {isRolling ? "Menentukan langkah..." : diceValue ? `Hasil dadu: ${diceValue}` : "Tentukan tujuan berikutnya."}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={rollDice}
                disabled={isRolling}
                className="inline-flex min-h-9 items-center gap-2 rounded-full bg-[#C18A55] px-4 text-[9px] font-black text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#A66A36] disabled:opacity-60"
              >
                <Dices size={14} className={isRolling ? "animate-spin" : ""} />
                {isRolling ? "Rolling" : "Roll"}
              </button>
            </div>
          </aside>
        </div>

        {/* DESTINATION BOARD DOCK */}
        <footer className="jj-adventure__dock mt-auto">
          <div className="rounded-[24px] border border-white/20 bg-[#063A4A]/85 p-3 shadow-[0_18px_45px_rgba(0,20,30,.35)] backdrop-blur-2xl sm:rounded-[27px] sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-[#F2D49C] text-[#075B75]">
                  <Map size={15} />
                </span>
                <div>
                  <p className="text-[8px] font-black tracking-[0.18em] text-[#F2D49C]">
                    DESTINATION PROPERTY DECK
                  </p>
                  <h3 className="mt-0.5 font-heading text-sm font-black text-white">
                    Pilih petak perjalananmu.
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[8px] font-bold text-white/65">
                <Bookmark size={12} />
                {savedIds.length} kartu terkumpul
              </div>
            </div>

            {/* CATEGORY FILTERS */}
            <div className="jj-adventure__filters mb-3 flex gap-2 overflow-x-auto pb-1">
              {filters.map((filter) => {
                const Icon = filter.icon;
                const activeFilterValue = activeFilter === filter.id;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => changeFilter(filter.id)}
                    aria-pressed={activeFilterValue}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-[8px] font-extrabold transition-all duration-200 ${
                      activeFilterValue
                        ? "border-[#F2C879] bg-[#FFF0D4] text-[#063A4A] shadow-[0_0_0_3px_rgba(242,200,121,.12)]"
                        : "border-white/20 bg-white/5 text-white/75 hover:border-white/50 hover:bg-white/10"
                    }`}
                  >
                    <Icon size={12} />
                    {filter.label}
                  </button>
                );
              })}
            </div>

            {/* PHOTO PROPERTY CARDS */}
            <div className="jj-adventure__deck flex gap-2.5 overflow-x-auto pb-1">
              {filteredDestinations.map((destination) => {
                const isActive = destination.id === activeId;
                const isSavedDestination = savedIds.includes(destination.id);

                return (
                  <button
                    key={destination.id}
                    type="button"
                    onClick={() => selectDestination(destination.id)}
                    aria-pressed={isActive}
                    className={`jj-adventure__deck-card group relative flex min-w-[165px] shrink-0 items-center gap-2.5 overflow-hidden rounded-[14px] border p-2 text-left transition-all duration-300 sm:min-w-[190px] ${
                      isActive
                        ? "is-active border-[#F2C879] bg-[#FFF2D7] shadow-[0_0_0_3px_rgba(242,200,121,.13)]"
                        : "border-white/20 bg-white/10 hover:-translate-y-1 hover:border-white/50 hover:bg-white/15"
                    }`}
                  >
                    <span className="relative h-[53px] w-[59px] shrink-0 overflow-hidden rounded-[9px] bg-[#9BC9C1]">
                      <img
                        src={destination.image}
                        alt={destination.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(event) => event.currentTarget.classList.add("is-broken")}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                      />
                      <span className="absolute left-1 top-1 rounded bg-[#063A4A]/85 px-1.5 py-0.5 text-[7px] font-black text-white">
                        {destination.number}
                      </span>
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className={`block truncate text-[7px] font-black tracking-[0.1em] ${isActive ? "text-[#A66A36]" : "text-[#F2D49C]"}`}>
                        {destination.categoryLabel}
                      </span>

                      <span className={`mt-1 block line-clamp-2 text-[9px] font-extrabold leading-tight ${isActive ? "text-[#063A4A]" : "text-white"}`}>
                        {destination.name}
                      </span>

                      <span className={`mt-1 block truncate text-[7px] ${isActive ? "text-[#8F7958]" : "text-white/55"}`}>
                        {destination.district}
                      </span>
                    </span>

                    {isSavedDestination && (
                      <Check size={12} className="shrink-0 text-[#64B889]" />
                    )}

                    {isActive && (
                      <span className="absolute inset-x-2 bottom-0 h-[3px] rounded-full bg-[#D49C4B]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}