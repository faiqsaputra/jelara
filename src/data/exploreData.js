import { Landmark, Map, Mountain, Ship, Waves, Droplets, Fish } from "lucide-react";

const createDestination = (id, number, name, category, categoryLabel, district, type, position, image, color, description, highlight, story, extra = {}) => ({
  id, number, name, category, categoryLabel, district, type, position, image, color, description, highlight, story,
  zoom: 13, tags: [], ...extra,
});

export const destinations = [
  createDestination("bandengan", "01", "Pantai Bandengan", "coast", "PESONA BAHARI", "Jepara", "Pantai", [-6.5520, 110.6516], "https://bacotsekali.sgp1.digitaloceanspaces.com/cityawesome/uploads/2022/11/Pantai-Bandengan-Jepara.webp", "#31BBD0", "Hamparan pasir putih dan perairan pesisir untuk menikmati pengalaman wisata bahari.", "Pasir putih, aktivitas bahari, dan panorama pesisir.", "Pantai Bandengan atau Tirta Samudra dikenal dengan pasir putih dan aktivitas wisata baharinya.", { tags: ["Pasir putih", "Bahari"], credit: "CityAwesome", gallery: ["https://bacotsekali.sgp1.digitaloceanspaces.com/cityawesome/uploads/2022/11/Pantai-Bandengan-Jepara.webp", "https://zjglidcehtsqqqhbdxyp.supabase.co/storage/v1/object/public/atourin/images/destination/jepara/pantai-bandengan-profile1670697907.jpeg"] }),

  createDestination("kartini", "02", "Pantai Kartini", "coast", "WISATA PESISIR", "Jepara", "Pantai", [-6.5890, 110.6461], "https://indonesiaexpat.id/wp-content/uploads/2019/09/kura-kura-ocean-park-e1567935362288.jpg", "#31BBD0", "Kawasan wisata pantai yang menjadi salah satu pintu perjalanan menuju pulau-pulau Jepara.", "Dermaga, Kura-Kura Ocean Park, dan wisata keluarga.", "Pantai Kartini dikenal dengan Kura-Kura Ocean Park dan dermaga penyeberangan menuju Pulau Panjang serta Karimunjawa.", { tags: ["Wisata keluarga", "Dermaga"], credit: "Indonesia Expat" }),

  createDestination("panjang", "03", "Pulau Panjang", "island", "EKSPLORASI PULAU", "Perairan Jepara", "Pulau", [-6.57665, 110.63173], "https://superlive.id/storage/superadventure/2018/06/25/0b90067b502f.jpg", "#48A982", "Pulau kecil dengan pasir putih, vegetasi pantai, dan suasana alam yang lebih tenang.", "Jelajah pulau, hutan kecil, dan pantai.", "Perjalanan menuju Pulau Panjang dimulai dari dermaga Pantai Kartini atau Bandengan. Setibanya di pulau, pengunjung dapat menemukan garis pantai berpasir putih, perairan dangkal dengan dasar terumbu karang, serta vegetasi tropis di bagian tengah pulau.", {
    tags: ["Pulau kecil", "Wisata alam"],
    credit: "Superlive",
    zoom: 13,
    funFact: "Pulau Panjang memiliki luas sekitar 19 hektare dan dapat dicapai dengan kapal wisata dari kawasan Pantai Kartini atau Bandengan.",
    learning: "Ekosistem pulau kecil saling terhubung. Pesisir, terumbu karang, vegetasi, dan burung laut memiliki peran masing-masing.",
    gallery: ["https://superlive.id/storage/superadventure/2018/06/25/0b90067b502f.jpg", "https://image.idntimes.com/post/20241030/1000053645-d7a5cfe6be371380223a4ffc73ad4e08-befbfe651a935b816bfbb083a870cf92.jpg", "https://2.bp.blogspot.com/-CZOEDMP90Oc/XnyuL4yM_2I/AAAAAAAAUIc/q51hOxdaMUgSCnXUqrtVZeXvjOLS6pvHACLcBGAsYHQ/s1600/Pulau-Panjang-di-Jepara.jpg"],
    quiz: {
      question: "Mengapa ekosistem Pulau Panjang penting dijaga?",
      options: ["Hanya untuk rekreasi", "Karena pesisir, terumbu karang, vegetasi, dan biota saling terhubung", "Karena seluruh wilayahnya dibangun untuk wisata"],
      answer: 1,
    },
  }),

  createDestination("karimunjawa", "04", "Taman Nasional Karimunjawa", "island", "KEPULAUAN", "Karimunjawa", "Pulau & Taman Laut", [-5.8796, 110.4329], "https://cf.bstatic.com/xdata/images/hotel/max1024x768/672410882.jpg?hp=1&k=028340d7d084d6c67cb07b39a7c4dd1c0ce936a1b7194f0f9ca9a4110e0d8f50b&o=", "#48A982", "Gugusan pulau tropis dengan pantai pasir putih dan kekayaan ekosistem laut.", "Island hopping, snorkeling, diving, dan konservasi.", "Karimunjawa merupakan kawasan taman nasional dengan ekosistem terumbu karang, lamun, mangrove, serta keanekaragaman biota laut.", { tags: ["Taman nasional", "Bahari"], zoom: 12 }),

  createDestination("menjangan-kecil", "05", "Menjangan Kecil", "reef", "TERUMBU KARANG", "Karimunjawa", "Pulau & Snorkeling", [-5.8950, 110.4310], "https://karimunjawa.co.id/wp-content/uploads/2020/03/Ayunan-destinasi-wisata-karimunjawa-Pulau-menjangan-kecil.jpg", "#28A9B9", "Pulau kecil yang dikenal sebagai salah satu lokasi snorkeling dengan terumbu karang dan ikan hias.", "Snorkeling dan pengamatan ekosistem bawah laut.", "Menjangan Kecil menjadi salah satu titik snorkeling populer di kawasan Taman Nasional Karimunjawa.", { tags: ["Snorkeling", "Pulau"], zoom: 14, gallery: ["https://karimunjawa.co.id/wp-content/uploads/2020/03/Ayunan-destinasi-wisata-karimunjawa-Pulau-menjangan-kecil.jpg", "https://i0.wp.com/axyq50owehsv.compat.objectstorage.ap-singapore-1.oraclecloud.com/wordpress/2022/10/Snorkleling-di-Pulau-Menjangan-Kecil.jpg?ssl=1"] }),

  createDestination("puspa-reef", "06", "Puspa Reef", "reef", "UNDERWATER EXPLORATION", "Karimunjawa", "Terumbu Karang", [-5.9005, 110.4370], "https://cruiseweb.com/api/media/file/ports-of-call-karimun-jawa.jpg", "#28A9B9", "Spot bawah laut di sekitar Menjangan Kecil dengan hamparan karang yang menarik untuk diamati.", "Pengamatan terumbu karang dan kehidupan laut.", "Puspa Reef merupakan kawasan taka kecil di antara Menjangan Kecil dan Menjangan Besar.", { tags: ["Terumbu karang", "Diving"], approximate: true, zoom: 14 }),

  createDestination("blebak", "07", "Pantai Blebak", "coast", "PANTAI ALAMI", "Mlonggo", "Pantai", [-6.50057, 110.66954], "https://magelangekspres.disway.id/upload/27c4904e63b39cf585f47ebbd2e8f081.jpeg", "#31BBD0", "Pantai berpasir putih dengan suasana santai dan perairan relatif tenang.", "Pasir putih dan pantai untuk rekreasi santai.", "Pantai Blebak berada di Desa Sekuro, Kecamatan Mlonggo.", { tags: ["Pasir putih", "Keluarga"], credit: "Magelang Ekspres", crowdNote: "Alternatif untuk suasana pantai yang lebih santai.", zoom: 13 }),

  createDestination("empu-rancak", "08", "Pantai Empu Rancak", "coast", "WISATA PESISIR", "Mlonggo", "Pantai", [-6.5020, 110.6960], "https://www.nativeindonesia.com/foto/2023/08/Pantai-Empu-Rancak-1.jpg", "#31BBD0", "Pantai landai dengan pasir putih dan fasilitas gazebo di tepian pantai.", "Pantai landai, kuliner seafood, dan sunset.", "Pantai Empu Rancak berada di Karanggondang, Kecamatan Mlonggo.", { tags: ["Seafood", "Sunset"], credit: "Native Indonesia" }),

  createDestination("pailus", "09", "Pantai Pailus", "coast", "HIDDEN COAST", "Mlonggo", "Pantai", [-6.49587, 110.68760], "https://1.bp.blogspot.com/-5elKV62-EMQ/XCmcLQL9V_I/AAAAAAAAABM/4HN_YKlW8F0CLlb0L1_npSKMIecncCo7gCLcBGAs/s1600/pantai.jpg", "#31BBD0", "Pantai alami dengan pasir putih, pepohonan rindang, dan suasana relatif tenang.", "Pasir putih, memancing, berkemah, dan sunset.", "Pantai Pailus berada di Desa Karanggondang, Kecamatan Mlonggo.", { tags: ["Lebih tenang", "Alami"], crowdNote: "Alternatif pantai untuk pengunjung yang mencari suasana lebih tenang." }),

  createDestination("pungkruk", "10", "Pantai Pungkruk", "coast", "PESISIR & KULINER", "Mlonggo", "Pantai", [-6.54338, 110.65959], "https://jogja.disway.id/upload/51e505162359c8c06fb994fdab3f890b.jpg", "#31BBD0", "Kawasan pesisir yang dikenal dengan suasana dermaga dan wisata kuliner laut.", "Kuliner laut, pemandangan dermaga, dan sunset.", "Pantai Pungkruk berada di Mororejo, Kecamatan Mlonggo.", { tags: ["Kuliner", "Sunset"] }),

  createDestination("teluk-awur", "11", "Pantai Teluk Awur", "coast", "WISATA BAHARI", "Tahunan", "Pantai", [-6.61637, 110.64655], "https://assets.zyrosite.com/cdn-cgi/image/format%3Dauto%2Cw%3D1920%2Cfit%3Dcrop/lPsusn55AyWQTQmG/pantai-0Ua1FHGg26Or9tcv.jpeg", "#31BBD0", "Pantai dengan area pesisir yang teduh dan suasana desa wisata bahari.", "Pesisir, edukasi bahari, dan rekreasi.", "Teluk Awur menjadi kawasan wisata bahari di Kecamatan Tahunan.", { tags: ["Pesisir", "Edukasi"] }),

  createDestination("bondo", "12", "Pantai Bondo / Ombak Mati", "coast", "PESISIR UTARA", "Bangsri", "Pantai", [-6.4750, 110.7040], "https://static.promediateknologi.id/crop/0x0%3A0x0/750x500/webp/photo/p1/04/2024/07/15/Screenshot_20240627_162114_YouTube-4015463441.jpg", "#31BBD0", "Pantai dengan hamparan pasir, garis pesisir, dan suasana laut yang khas.", "Panorama pesisir dan suasana santai.", "Pantai Ombak Mati atau Pantai Bondo berada di Desa Bondo, Kecamatan Bangsri.", { tags: ["Pesisir", "Bangsri"] }),

  createDestination("ujung-piring", "13", "Pantai Ujung Piring", "coast", "SUNSET COAST", "Mlonggo", "Pantai", [-6.5480, 110.6820], "https://image.idn.media/post/20230912/ujung-piring-1-93233619021a832261e49b2d0ca16995-5fbee92f62060bc3ecfaf155a9f7bc61.jpg", "#31BBD0", "Pantai dengan pemandangan senja dan kawasan pesisir yang menarik untuk fotografi.", "Sunset dan suasana pesisir.", "Pantai Ujung Piring dikenal sebagai salah satu lokasi menikmati matahari terbenam di Jepara.", { tags: ["Sunset", "Fotografi"] }),

  createDestination("mandalika", "14", "Pulau Mandalika", "island", "ISLAND ESCAPE", "Donorojo", "Pulau", [-6.3600, 110.9300], "https://cdn.suaranetwork.com/images/2024/11/20/83c1484f68ef.jpg", "#48A982", "Pulau kecil di depan kawasan Benteng Portugis dengan panorama laut utara Jepara.", "Mercusuar, panorama laut, dan suasana pulau alami.", "Pulau Mandalika terletak di lepas pantai Donorojo dan berhadapan dengan kawasan Benteng Portugis.", { tags: ["Pulau kecil", "Laut"], approximate: true, crowdNote: "Data BPS mencatat 372 pengunjung pada 2024.", zoom: 13 }),

  createDestination("benteng", "15", "Benteng Portugis", "heritage", "JEJAK SEJARAH", "Donorojo", "Sejarah & Alam", [-6.3880, 110.9300], "https://ik.imagekit.io/tvlk/blog/2025/01/shutterstock_2538260773.jpg", "#B9854C", "Peninggalan sejarah di atas bukit batu dengan panorama laut dan Pulau Mandalika.", "Reruntuhan benteng, bukit tepi laut, dan panorama.", "Benteng Portugis berada di Desa Banyumanis, Kecamatan Donorojo.", { tags: ["Sejarah", "Pemandangan laut"] }),

  createDestination("tritip", "16", "Gua Tritip", "heritage", "ALAM & SEJARAH", "Donorojo", "Goa & Sejarah", [-6.4070, 110.9220], "https://www.mondes.co.id/wp-content/uploads/2024/10/IMG_20241027_160044_898.jpg", "#B9854C", "Kawasan gua dan formasi batuan alami di pesisir utara Jepara.", "Batuan alami, gua, dan cerita lokal.", "Gua Tritip berada di kawasan Ujungwatu, Kecamatan Donorojo.", { tags: ["Goa", "Alam"], approximate: true, crowdNote: "Data BPS mencatat 518 pengunjung pada 2024." }),

  createDestination("songgolangit", "17", "Air Terjun Songgolangit", "waterfall", "AIR TERJUN", "Kembang", "Air Terjun", [-6.5360, 110.8600], "https://www.wisatakita.com/pariwisata/455/800-Air-Terjun-Songgo-Langit.jpeg", "#5AAB88", "Air terjun tinggi di tengah lingkungan hutan dan perbukitan.", "Air terjun sekitar 80 meter dan panorama alam.", "Air Terjun Songgolangit berada di Desa Bucu, Kecamatan Kembang.", { tags: ["Air terjun", "Hutan"], zoom: 14 }),

  createDestination("banyu-anjlok", "18", "Wadung Kecemplung / Banyu Anjlok", "waterfall", "HIDDEN WATERFALL", "Batealit", "Air Terjun", [-6.63903, 110.84079], "https://assets.pikiran-rakyat.com/crop/0x0%3A0x0/720x0/webp/photo/2025/06/04/3489319356.jpg", "#5AAB88", "Air terjun di kawasan Somosari dengan jalur trekking dan lingkungan perbukitan yang asri.", "Air jernih, trekking, dan suasana lereng Muria.", "Wadung Kecemplung atau Banyu Anjlok berada di Desa Somosari, Kecamatan Batealit.", { tags: ["Trekking", "Air jernih"], crowdNote: "Pilihan wisata alam dengan suasana relatif alami.", zoom: 14 }),

  createDestination("jurang-nganten", "19", "Air Terjun Jurang Nganten", "waterfall", "HIDDEN WATERFALL", "Pakis Aji", "Air Terjun", [-6.5920, 110.8050], "https://imgcdn.espos.id/%40espos/images/2021/07/Air-Terjun-Jurang-Nganten.jpg", "#5AAB88", "Air terjun di kawasan lereng Muria dengan tebing dan vegetasi hijau.", "Air terjun, trekking, dan suasana hutan.", "Air Terjun Jurang Nganten berada di Desa Tanjung, Kecamatan Pakis Aji.", { tags: ["Trekking", "Lereng Muria"], approximate: true, zoom: 14 }),

  createDestination("kedung-ombo", "20", "Air Terjun Kedung Ombo", "waterfall", "WISATA ALAM", "Bangsri", "Air Terjun", [-6.4940, 110.8870], "https://www.nativeindonesia.com/foto/2023/08/air-terjun-kedung-ombo.jpg", "#5AAB88", "Aliran air di tengah pepohonan dan bebatuan alami yang membentuk kolam.", "Kolam alami, aliran sungai, dan hutan.", "Kedung Ombo merupakan salah satu lokasi wisata air terjun di kawasan Jepara.", { tags: ["Air terjun", "Kolam alami"], approximate: true, zoom: 14 }),

  createDestination("tempur", "21", "Desa Wisata Tempur", "highland", "PEGUNUNGAN", "Keling", "Desa Wisata", [-6.4740, 110.9300], "https://static.tripzilla.id/media/30651/conversions/9-2-DesaTempur-By-rafidinata_-w768.webp", "#71A66B", "Desa pegunungan dengan sawah bertingkat, sungai, dan panorama lereng Muria.", "Terasering, sungai, kebun kopi, dan udara sejuk.", "Desa Wisata Tempur berada di Kecamatan Keling. Lanskap perbukitan dan persawahan menjadi daya tarik utamanya.", { tags: ["Pegunungan", "Persawahan"], gallery: ["https://static.tripzilla.id/media/30651/conversions/9-2-DesaTempur-By-rafidinata_-w768.webp", "https://cdn-jpr.jawapos.com/images/32/2024/05/20/IMG-20240520-WA0062-3399226010.jpg", "https://1.bp.blogspot.com/-7367NzNWj4U/XQpXyuIZg3I/AAAAAAAACis/FCvxGsO_NIEK-0v70mnIRAyMbP8tG3q_QCLcBGAs/s1600/tempurbb.jpg"] }),

  createDestination("bejagan", "22", "Bukit Bejagan", "highland", "PANORAMA PERBUKITAN", "Keling", "Bukit", [-6.4560, 110.9340], "https://cdn.idntimes.com/content-images/community/2024/10/1000053682-d7a5cfe6be371380223a4ffc73ad4e08-7e6dd30028ca328782b9f1574fc62248.jpg", "#71A66B", "Panorama perbukitan Muria dari area pandang di kawasan Tempur.", "Gardu pandang, kabut pagi, dan panorama lembah.", "Bukit Bejagan berada di kawasan Duplak, Desa Tempur, Kecamatan Keling.", { tags: ["Bukit", "Gardu pandang"], approximate: true, crowdNote: "Alternatif perjalanan alam bagi pencari panorama pegunungan.", zoom: 14 }),

  createDestination("candi-angin", "23", "Candi Angin", "heritage", "SITUS PEGUNUNGAN", "Keling", "Situs Sejarah", [-6.4300, 110.9500], "https://redaksi.inibaru.id/media/29048/large/normal/3c520aa1-9f75-4ab5-ad21-6cf607442f77__large.jpg", "#B9854C", "Situs batu kuno di kawasan hutan dan perbukitan Muria.", "Situs batu, hutan, dan cerita sejarah lokal.", "Candi Angin berada di kawasan Desa Tempur, Kecamatan Keling.", { tags: ["Situs kuno", "Hutan"], approximate: true, zoom: 14 }),

  createDestination("sreni", "24", "Wana Wisata Sreni Indah", "highland", "HUTAN WISATA", "Nalumsari", "Hutan Pinus", [-6.6900, 110.9100], "https://assets.pikiran-rakyat.com/crop/0x0%3A0x0/720x0/webp/photo/2022/05/05/3330772299.jpg", "#71A66B", "Kawasan hutan dengan pepohonan pinus dan suasana alam yang sejuk.", "Hutan pinus, rekreasi alam, dan fotografi.", "Wana Wisata Sreni merupakan salah satu tujuan wisata alam di Kecamatan Nalumsari.", { tags: ["Hutan pinus", "Alam"], approximate: true }),

  createDestination("akar-seribu", "25", "Akar Seribu Plajan", "highland", "HUTAN & EDUKASI", "Pakis Aji", "Wisata Alam", [-6.5300, 110.7940], "https://redaksi.inibaru.id/nuploads/59/akarseribuplajan1%20%281%29.jpg", "#71A66B", "Kawasan pohon besar dengan akar-akar menjalar yang membentuk lanskap unik.", "Pohon berakar besar, edukasi lingkungan, dan fotografi.", "Akar Seribu berada di Desa Plajan dan dikenal karena bentuk akar pohon yang menjalar.", { tags: ["Hutan", "Fotografi"], approximate: true }),

  createDestination("lemah-abang", "26", "Pantai Lemah Abang", "coast", "HIDDEN COAST", "Kembang", "Pantai", [-6.4740, 110.8420], "https://assets.pikiran-rakyat.com/crop/0x0%3A0x0/720x0/webp/photo/2024/10/01/3950077601.jpg", "#31BBD0", "Pantai dengan karakter pasir gelap dan tanah berwarna kemerahan di kawasan pesisir.", "Kontras tanah merah, pasir gelap, dan panorama senja.", "Pantai Lemah Abang berada di Desa Balong, Kecamatan Kembang.", { tags: ["Pantai alami", "Sunset"], approximate: true }),
];

export const filters = [
  { id: "all", label: "Semua destinasi", icon: Map },
  { id: "coast", label: "Pantai", icon: Waves },
  { id: "island", label: "Pulau", icon: Ship },
  { id: "reef", label: "Terumbu karang", icon: Fish },
  { id: "waterfall", label: "Air terjun", icon: Droplets },
  { id: "highland", label: "Pegunungan", icon: Mountain },
  { id: "heritage", label: "Sejarah", icon: Landmark },
];

export const destinationById = Object.fromEntries(destinations.map((item) => [item.id, item]));

export const routeGroups = [
  ["bandengan", "kartini", "pungkruk", "blebak", "pailus", "empu-rancak", "bondo", "ujung-piring", "lemah-abang", "teluk-awur"],
  ["songgolangit", "kedung-ombo", "banyu-anjlok", "jurang-nganten", "akar-seribu", "tempur", "bejagan", "candi-angin", "sreni"],
  ["benteng", "mandalika", "tritip"],
  ["karimunjawa", "menjangan-kecil", "puspa-reef"],
  ["kartini", "panjang"],
];

export const mapBounds = L_BOUNDS();

function L_BOUNDS() {
  return [[-6.80, 110.25], [-5.74, 111.00]];
}