import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crown,
  Flame,
  Hammer,
  Landmark,
  MapPin,
  RotateCcw,
  Shirt,
  Ship,
  Sparkles,
} from "lucide-react";
import "./HeritageSection.css";

const stories = [
  {
    id: "ukir",
    number: "01",
    category: "craft",
    categoryLabel: "SENI & KRIYA",
    title: "Ukiran Jepara",
    subtitle: "Ketika kayu berubah menjadi karya seni.",
    location: "Mulyoharjo, Jepara",
    period: "Warisan seni lintas generasi",
    description:
      "Di tangan para perajin Jepara, kayu bukan sekadar bahan. Setiap pahatan menghadirkan detail, ketelitian, dan karakter visual yang menjadikan karya ukir Jepara dikenal hingga mancanegara.",
    story:
      "Relief ukir Mulyoharjo memiliki ragam visual seperti flora, fauna, dan makhluk mitologis. Kekayaan bentuk tersebut memperlihatkan kreativitas sekaligus keterampilan para perajin dalam mengolah material kayu.",
    highlight: "Detail, ketelitian, dan kreativitas dalam setiap pahatan.",
    image:
      "https://assets-a1.kompasiana.com/items/album/2020/04/21/gedeleo-20200415-9-5e9e4c7b097f3658300d2a52.png",
    imageAlt: "Karya seni ukir kayu Jepara",
    imageCredit: "Kompasiana",
    icon: Hammer,
    color: "#A86C3B",
    colorLight: "#F1E2CD",
    sourceLabel: "Kajian estetis relief ukir Mulyoharjo",
    sourceUrl: "https://journal.unnes.ac.id/sju/eduart/article/view/40500",
    sourceDetail: "Penelitian seni ukir Jepara",
  },
  {
    id: "troso",
    number: "02",
    category: "craft",
    categoryLabel: "SENI & KRIYA",
    title: "Tenun Troso",
    subtitle: "Benang yang merangkai identitas.",
    location: "Desa Troso, Pecangaan",
    period: "Warisan budaya turun-temurun",
    description:
      "Warna, susunan benang, dan pola yang beragam menjadikan Tenun Troso sebagai bagian dari identitas kriya Jepara. Keterampilan menenun terus diwariskan dan dikembangkan oleh masyarakatnya.",
    story:
      "Tenun Troso merupakan tradisi budaya Jepara yang memiliki keunggulan dalam kualitas dan desain produk. Pemerintah Kabupaten Jepara juga menetapkan perlindungan indikasi geografis melalui keputusan bupati tahun 2024.",
    highlight: "Tradisi menenun yang berkembang melalui kreativitas perajin.",
    image:
      "https://assets-a1.kompasiana.com/items/album/2020/11/19/kkkkl-5fb60bc9c6f0ba61f402b9f2.jpg?t=o&v=1200",
    imageAlt: "Kain tenun tradisional Troso",
    imageCredit: "Kompasiana",
    icon: Shirt,
    color: "#B87552",
    colorLight: "#F4E5D7",
    sourceLabel: "Keputusan Bupati tentang Tenun Troso",
    sourceUrl: "https://jdih.jepara.go.id/produk_hukum/kepbup/SK%20BUPATI%20NO%20100%20TH%202024.pdf",
  },
  {
    id: "perang-obor",
    number: "03",
    category: "tradition",
    categoryLabel: "TRADISI & RITUAL",
    title: "Perang Obor",
    subtitle: "Nyala tradisi dari Tegalsambi.",
    location: "Desa Tegalsambi, Tahunan",
    period: "Tradisi tahunan",
    description:
      "Percikan api yang membelah malam menjadi bagian dari tradisi Perang Obor. Sebuah perayaan budaya yang diwariskan masyarakat Tegalsambi dan terus menarik perhatian pengunjung.",
    story:
      "Perang Obor merupakan tradisi sedekah bumi dan ritual tolak bala yang digelar masyarakat Tegalsambi. Tradisi ini berkaitan dengan cerita rakyat Ki Gemblong dan Kyai Babadan serta dilaksanakan setelah masa panen.",
    highlight: "Tradisi sedekah bumi yang hidup dalam kebersamaan masyarakat.",
    image:
      "https://cdn-jpr.jawapos.com/images/4/2024/06/18/perang-obor-1741763245.jpg",
    imageAlt: "Pertunjukan tradisi Perang Obor Tegalsambi",
    imageCredit: "Jawa Pos Radar Kudus",
    icon: Flame,
    color: "#D46C39",
    colorLight: "#F9E4D5",
    sourceLabel: "Informasi tradisi Perang Obor",
    sourceUrl: "https://jatengprov.go.id/publik/perang-obor-jepara-tradisi-yang-terus-menyala/",
  },
  {
    id: "lomban",
    number: "04",
    category: "tradition",
    categoryLabel: "TRADISI PESISIR",
    title: "Pesta Lomban",
    subtitle: "Syawalan dan kehidupan masyarakat laut.",
    location: "Pelabuhan Kartini, Jepara",
    period: "8 Syawal",
    description:
      "Pesisir Jepara memiliki tradisi perayaan yang melibatkan masyarakat nelayan. Deretan perahu, suasana pelabuhan, dan kebersamaan menjadi bagian dari kemeriahan Pesta Lomban.",
    story:
      "Lomban merupakan warisan budaya takbenda Kabupaten Jepara. Pesta Lomban menjadi puncak pekan Syawalan yang diselenggarakan pada 8 Syawal atau sekitar satu minggu setelah Idulfitri.",
    highlight: "Rasa syukur dan kebersamaan dalam tradisi masyarakat pesisir.",
    image:
      "https://img.antarafoto.com/cache/1200x797/2025/04/07/tradisi-pesta-lomban-di-jepara-1hhfx-dom.jpg",
    imageAlt: "Tradisi Pesta Lomban di kawasan pesisir Jepara",
    imageCredit: "ANTARA Foto",
    icon: Ship,
    color: "#278DA5",
    colorLight: "#DDF0F1",
    sourceLabel: "Inventarisasi Warisan Budaya Lomban",
    sourceUrl: "https://budaya.data.kemdikbud.go.id/wbtb/objek/AA001474",
  },
  {
    id: "jembul",
    number: "05",
    category: "tradition",
    categoryLabel: "TRADISI DESA",
    title: "Jembul Tulakan",
    subtitle: "Syukur yang dirayakan bersama.",
    location: "Desa Tulakan, Donorojo",
    period: "Senin Pahing, bulan Apit",
    description:
      "Arak-arakan Jembul menghadirkan hasil bumi yang disusun menjadi hiasan menjulang. Tradisi ini memperlihatkan bagaimana masyarakat menjaga hubungan dengan sejarah, lingkungan, dan kehidupan desa.",
    story:
      "Jembul Tulakan merupakan tradisi sedekah bumi yang digelar masyarakat Desa Tulakan. Prosesi ini berkaitan dengan rasa syukur atas hasil bumi serta kisah sejarah dan ketokohan Ratu Kalinyamat.",
    highlight: "Sedekah bumi, hasil panen, dan ingatan sejarah lokal.",
    image:
      "https://cdn.beritajejakfakta.id/media/images/2026/04/9NQaqY5Vq2.jpeg?fit=1&height=&location=1&quality=90&width=",
    imageAlt: "Prosesi tradisi Jembul Tulakan",
    imageCredit: "Berita Jejak Fakta",
    icon: Landmark,
    color: "#A98248",
    colorLight: "#F4EBD8",
    sourceLabel: "Inventarisasi Warisan Budaya Jembul Tulakan",
    sourceUrl: "https://budaya.data.kemdikbud.go.id/wbtb/objek/AA001473",
  },
  {
    id: "kartini",
    number: "06",
    category: "history",
    categoryLabel: "TOKOH & SEJARAH",
    title: "R.A. Kartini",
    subtitle: "Gagasan dari Bumi Kartini.",
    location: "Jepara, Jawa Tengah",
    period: "1879–1904",
    description:
      "Dari tanah kelahirannya di Jepara, R.A. Kartini meninggalkan pemikiran tentang pendidikan serta kesempatan bagi perempuan. Kisah dan gagasannya terus dipelajari lintas generasi.",
    story:
      "Museum R.A. Kartini menyimpan benda peninggalan Kartini, keluarganya, serta berbagai koleksi sejarah dan budaya yang ditemukan di Kabupaten Jepara. Museum ini didirikan pada 1975 dan diresmikan pada 21 April 1977.",
    highlight: "Pendidikan, pemikiran, dan semangat membuka kesempatan.",
    image:
      "https://cdn.medcom.id/dynamic/content/2021/04/21/1268168/hv2H4Ic3NP.jpg?w=1024",
    imageAlt: "Potret R.A. Kartini",
    imageCredit: "Medcom.id",
    icon: BookOpen,
    color: "#B16C65",
    colorLight: "#F3E3E1",
    sourceLabel: "Profil Museum R.A. Kartini",
    sourceUrl: "https://museum.kemenbud.go.id/museum/profile/museum%2Bra%2Bkartini%2Bjepara",
  },
  {
    id: "kalinyamat",
    number: "07",
    category: "history",
    categoryLabel: "TOKOH & SEJARAH",
    title: "Ratu Kalinyamat",
    subtitle: "Jepara dan jejak kekuatan maritim.",
    location: "Jepara abad ke-16",
    period: "Abad ke-16",
    description:
      "Sosok penguasa perempuan yang lekat dengan sejarah Jepara sebagai bandar niaga dan kekuatan maritim di pesisir utara Jawa.",
    story:
      "Pada masa pemerintahan Ratu Kalinyamat, Jepara berkembang sebagai bandar niaga utama dan pangkalan angkatan laut. Ia juga dikenal melalui ekspedisi militernya melawan Portugis di Malaka.",
    highlight: "Kepemimpinan perempuan dan sejarah maritim Jepara.",
    image:
      "https://assets.promediateknologi.id/crop/0x0%3A0x0/1200x800/webp/photo/2023/02/02/2475993901.jpeg",
    imageAlt: "Ilustrasi Ratu Kalinyamat",
    imageCredit: "Suara Merdeka",
    icon: Crown,
    color: "#A77C42",
    colorLight: "#F3E9D8",
    sourceLabel: "Sejarah Jepara pada masa Kalinyamat",
    sourceUrl: "https://ppid.bapenda.jatengprov.go.id/uppd-kab-jepara/page/sejarah",
  },
];

const categories = [
  { id: "all", label: "Semua Cerita", count: stories.length },
  { id: "craft", label: "Seni & Kriya", count: 2 },
  { id: "tradition", label: "Tradisi", count: 3 },
  { id: "history", label: "Tokoh & Sejarah", count: 2 },
];

export default function HeritageSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeId, setActiveId] = useState("ukir");
  const [isFlipped, setIsFlipped] = useState(false);
  const [isChanging, setIsChanging] = useState(false);

  const transitionTimer = useRef(null);

  const activeStory = stories.find((story) => story.id === activeId) ?? stories[0];
  const ActiveIcon = activeStory.icon;

  const visibleStories = stories.filter(
    (story) => activeCategory === "all" || story.category === activeCategory,
  );

  useEffect(() => {
    return () => window.clearTimeout(transitionTimer.current);
  }, []);

  const changeStory = (story) => {
    if (story.id === activeId || isChanging) return;

    window.clearTimeout(transitionTimer.current);
    setIsChanging(true);

    transitionTimer.current = window.setTimeout(() => {
      setActiveId(story.id);
      setIsFlipped(false);
      setIsChanging(false);
    }, 360);
  };

  const selectCategory = (categoryId) => {
    setActiveCategory(categoryId);

    if (categoryId !== "all") {
      const firstStory = stories.find((story) => story.category === categoryId);
      if (firstStory) changeStory(firstStory);
    }
  };

  const navigateStory = (direction) => {
    const currentIndex = stories.findIndex((story) => story.id === activeId);
    const nextIndex = (currentIndex + direction + stories.length) % stories.length;

    setActiveCategory("all");
    changeStory(stories[nextIndex]);
  };

  const selectStory = (story) => {
    setActiveCategory("all");
    changeStory(story);
  };

  return (
    <section
      id="cerita"
      className="jj-heritage relative isolate overflow-hidden scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="jj-heritage__background pointer-events-none absolute inset-0 -z-20" />
      <div className="jj-heritage__grain pointer-events-none absolute inset-0 -z-10" />

      <div className="jj-heritage__orb jj-heritage__orb--one" />
      <div className="jj-heritage__orb jj-heritage__orb--two" />
      <div className="jj-heritage__orb jj-heritage__orb--three" />

      <div className="jj-heritage__bubbles pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        {Array.from({ length: 14 }, (_, index) => (
          <span
            key={index}
            className="jj-heritage__bubble"
            style={{
              "--bubble-x": `${(index * 19 + 7) % 100}%`,
              "--bubble-delay": `${(index % 6) * 0.9}s`,
              "--bubble-duration": `${6 + (index % 5)}s`,
              "--bubble-size": `${6 + (index % 4) * 4}px`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-[1480px]">
        {/* SECTION INTRO */}
        <header
          data-scroll-reveal
          className="mb-10 flex flex-col justify-between gap-7 lg:mb-14 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <div className="jj-heritage__eyebrow">
              <Landmark size={15} />
              <span>03 / ART, CULTURE & HERITAGE</span>
            </div>

            <h2 className="mt-6 font-heading text-4xl font-black leading-[0.98] tracking-[-0.065em] text-[#063A4A] sm:text-5xl lg:text-7xl">
              Warisan yang
              <span className="block text-[#c08007]">
                terus bercerita.
              </span>
            </h2>
          </div>

          <div className="max-w-md lg:pb-2">
            <p className="text-sm leading-7 text-[#466B70] sm:text-base">
              Setiap pahatan menyimpan makna. Setiap tradisi memiliki cerita.
              Buka satu per satu warisan yang membentuk karakter Jepara.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <span className="jj-heritage__collection-icon">
                <BookOpen size={16} />
              </span>

              <div>
                <span className="block text-[9px] font-black tracking-[0.15em] text-[#A66A36]">
                  HERITAGE COLLECTION
                </span>
                <span className="text-[10px] font-bold text-[#6F8987]">
                  {stories.length} cerita dari Bumi Kartini
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* CATEGORY FILTER */}
        <div
          data-scroll-reveal
          className="jj-heritage__filters mb-7 flex flex-wrap items-center gap-2"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => selectCategory(category.id)}
                aria-pressed={isActive}
                className={`jj-heritage__filter inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-extrabold transition-all duration-300 ${
                  isActive
                    ? "is-active border-[#075B75] bg-[#075B75] text-white shadow-lg shadow-[#075B75]/15"
                    : "border-white/65 bg-white/35 text-[#527276] backdrop-blur-xl hover:-translate-y-0.5 hover:bg-white/75"
                }`}
              >
                {category.label}

                <span className={`rounded-full px-1.5 py-0.5 text-[8px] ${
                  isActive
                    ? "bg-white/15 text-white"
                    : "bg-[#DDECE7] text-[#63817C]"
                }`}>
                  {category.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* INTERACTIVE FLIP CARD */}
        <div
          data-scroll-reveal
          className={`jj-heritage__feature-shell relative ${isChanging ? "is-changing" : ""}`}
        >
          <div className={`jj-heritage__flip-stage ${isFlipped ? "is-flipped" : ""}`}>
            {/* FRONT */}
            <article className="jj-heritage__face jj-heritage__face--front">
              <div className="jj-heritage__front-photo">
                <img
                  src={activeStory.image}
                  alt={activeStory.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(event) => event.currentTarget.classList.add("is-failed")}
                  className="jj-heritage__main-image"
                />

                <div className="jj-heritage__photo-grade" />

                <div className="jj-heritage__photo-frame" />

                <div className="absolute left-6 top-6 z-20 flex items-center gap-2 rounded-full border border-white/35 bg-[#063A4A]/55 px-3.5 py-2 text-[8px] font-black tracking-[0.15em] text-white shadow-lg backdrop-blur-xl sm:left-9 sm:top-9">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F2C879]" />
                  FEATURED HERITAGE
                </div>

                <span className="absolute right-6 top-6 z-20 rounded-lg border border-white/40 bg-white/80 px-3 py-2 font-mono text-[9px] font-black text-[#075B75] shadow-lg backdrop-blur-xl sm:right-9 sm:top-9">
                  {activeStory.number} / 07
                </span>

                <div className="absolute bottom-7 left-7 right-7 z-20 sm:bottom-10 sm:left-10">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-full border border-white/35 px-3 py-1.5 text-[8px] font-black tracking-[0.15em] text-white backdrop-blur-md"
                      style={{ backgroundColor: `${activeStory.color}CC` }}
                    >
                      {activeStory.categoryLabel}
                    </span>

                    <span className="rounded-full border border-white/35 bg-[#063A4A]/45 px-3 py-1.5 text-[8px] font-bold text-white backdrop-blur-md">
                      {activeStory.location}
                    </span>
                  </div>

                  <h3 className="max-w-2xl font-heading text-4xl font-black leading-[0.98] tracking-[-0.06em] text-white drop-shadow-[0_4px_15px_rgba(0,0,0,.35)] sm:text-5xl lg:text-6xl">
                    {activeStory.title}
                  </h3>

                  <p className="mt-3 max-w-lg text-xs font-semibold leading-6 text-white/90 drop-shadow-md sm:text-sm">
                    {activeStory.subtitle}
                  </p>
                </div>

                <span className="jj-heritage__photo-credit">
                  FOTO: {activeStory.imageCredit}
                </span>
              </div>

              <div className="jj-heritage__front-info relative flex flex-col justify-between p-6 sm:p-9 lg:p-11">
                <div className="jj-heritage__carved-mark">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[9px] font-black tracking-[0.2em] text-[#A66A36]">
                      A STORY FROM JEPARA
                    </span>

                    <span className="jj-heritage__story-icon" style={{ color: activeStory.color }}>
                      <ActiveIcon size={21} />
                    </span>
                  </div>

                  <p className="mt-9 font-heading text-2xl font-black leading-tight tracking-[-0.04em] text-[#063A4A] sm:text-3xl">
                    {activeStory.subtitle}
                  </p>

                  <p className="mt-5 text-sm leading-7 text-[#587176]">
                    {activeStory.description}
                  </p>

                  <div className="jj-heritage__quote mt-7">
                    <span className="text-[8px] font-black tracking-[0.17em] text-[#A66A36]">
                      INTI CERITA
                    </span>
                    <p className="mt-2 font-heading text-lg font-bold leading-snug tracking-tight text-[#075B75]">
                      “{activeStory.highlight}”
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#9EC5C0]/45 pt-5">
                  <div className="flex items-center gap-2 text-[9px] font-bold text-[#718B86]">
                    <MapPin size={13} />
                    {activeStory.location}
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsFlipped(true)}
                    className="jj-heritage__flip-button"
                  >
                    Buka cerita lengkap
                    <RotateCcw size={14} />
                  </button>
                </div>

                <div className="jj-heritage__corner jj-heritage__corner--right" />
              </div>
            </article>

            {/* BACK */}
            <article className="jj-heritage__face jj-heritage__face--back">
              <div className="jj-heritage__back-visual relative hidden overflow-hidden md:block">
                <img
                  src={activeStory.image}
                  alt={activeStory.imageAlt}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#052F3D]/95 via-[#052F3D]/20 to-[#052F3D]/15" />

                <div className="absolute left-7 top-7 rounded-full border border-white/30 bg-[#063A4A]/60 px-3 py-2 text-[8px] font-black tracking-[0.16em] text-white backdrop-blur-xl">
                  HERITAGE ARCHIVE
                </div>

                <div className="absolute bottom-9 left-8 right-8">
                  <span className="text-[9px] font-black tracking-[0.17em] text-[#F2C879]">
                    {activeStory.categoryLabel}
                  </span>

                  <h3 className="mt-3 font-heading text-4xl font-black leading-[1.02] tracking-[-0.055em] text-white">
                    {activeStory.title}
                  </h3>

                  <p className="mt-3 text-xs font-semibold text-white/75">
                    {activeStory.location}
                  </p>
                </div>

                <div className="jj-heritage__back-ornament" />
              </div>

              <div className="jj-heritage__back-info relative flex min-w-0 flex-col justify-between p-6 sm:p-9 lg:p-11">
                <div className="jj-heritage__carved-mark jj-heritage__carved-mark--back">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 text-[9px] font-black tracking-[0.18em] text-[#A66A36]">
                      <BookOpen size={14} />
                      THE STORY BEHIND
                    </span>

                    <span className="font-mono text-[9px] font-black text-[#9C805B]">
                      NO. {activeStory.number}
                    </span>
                  </div>

                  <h3 className="mt-7 font-heading text-3xl font-black leading-tight tracking-[-0.055em] text-[#063A4A] sm:text-4xl">
                    Cerita di balik
                    <span className="block text-[#078FB5]">{activeStory.title}.</span>
                  </h3>

                  <p className="mt-6 text-sm leading-7 text-[#587176]">
                    {activeStory.story}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="jj-heritage__meta">
                      <span><MapPin size={12} /> LOKASI</span>
                      <strong>{activeStory.location}</strong>
                    </div>

                    <div className="jj-heritage__meta">
                      <span><CalendarDays size={12} /> PERIODE</span>
                      <strong>{activeStory.period}</strong>
                    </div>
                  </div>

                  <div className="jj-heritage__back-highlight mt-5">
                    <span className="text-[8px] font-black tracking-[0.15em] text-[#A66A36]">
                      NILAI WARISAN
                    </span>
                    <p className="mt-2 text-xs font-bold leading-6 text-[#557578]">
                      {activeStory.highlight}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#9EC5C0]/45 pt-5">
                  <a
                    href={activeStory.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="jj-heritage__source-link"
                  >
                    Baca referensi
                    <ArrowUpRight size={14} />
                  </a>

                  <button
                    type="button"
                    onClick={() => setIsFlipped(false)}
                    className="jj-heritage__flip-button"
                  >
                    <RotateCcw size={14} />
                    Kembali ke foto
                  </button>
                </div>
              </div>
            </article>

            {/* CURTAIN TRANSITION */}
            <div className="jj-heritage__curtain" aria-hidden="true">
              <span className="jj-heritage__curtain-panel jj-heritage__curtain-panel--left" />
              <span className="jj-heritage__curtain-panel jj-heritage__curtain-panel--right" />
              <span className="jj-heritage__curtain-center">
                <Compass size={25} />
              </span>
            </div>
          </div>

          {/* CARD CONTROLS */}
          <div className="jj-heritage__card-controls flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#69A88B]" />
              <span className="text-[9px] font-black tracking-[0.13em] text-[#547A79]">
                {isFlipped ? "SISI CERITA" : "SISI VISUAL"}
              </span>

              <span className="text-[9px] text-[#8CA29A]">
                · Kartu {activeStory.number} dari 07
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigateStory(-1)}
                disabled={isChanging}
                className="jj-heritage__round-control"
                aria-label="Cerita sebelumnya"
              >
                <ChevronLeft size={17} />
              </button>

              <button
                type="button"
                onClick={() => setIsFlipped((current) => !current)}
                className="jj-heritage__turn-control"
              >
                <RotateCcw size={14} />
                {isFlipped ? "Balik kartu" : "Balik untuk membaca"}
              </button>

              <button
                type="button"
                onClick={() => navigateStory(1)}
                disabled={isChanging}
                className="jj-heritage__round-control"
                aria-label="Cerita berikutnya"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* STORY COLLECTION */}
        <div data-scroll-reveal className="mt-16 sm:mt-20">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-[9px] font-black tracking-[0.2em] text-[#A66A36]">
                <Sparkles size={13} />
                COLLECT THE STORIES
              </div>

              <h3 className="mt-3 font-heading text-2xl font-black tracking-[-0.045em] text-[#063A4A] sm:text-4xl">
                Buka cerita lainnya.
              </h3>
            </div>

            <span className="text-[10px] font-bold text-[#718F8A]">
              {visibleStories.length} cerita tersedia
            </span>
          </div>

          <div className="jj-heritage__story-rail flex gap-4 overflow-x-auto pb-5">
            {visibleStories.map((story, index) => {
              const Icon = story.icon;
              const isActive = activeId === story.id;

              return (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => selectStory(story)}
                  disabled={isChanging}
                  aria-pressed={isActive}
                  className={`jj-heritage__story-card group relative flex min-w-[240px] max-w-[280px] flex-1 flex-col overflow-hidden rounded-[23px] border text-left transition-all duration-500 sm:min-w-[255px] ${
                    isActive
                      ? "is-active border-[#A86C3B]/60 bg-white shadow-[0_15px_35px_rgba(6,58,74,.13)]"
                      : "border-white/70 bg-white/40 backdrop-blur-xl hover:-translate-y-2 hover:border-white hover:bg-white/80 hover:shadow-xl"
                  }`}
                >
                  <div className="jj-heritage__deck-image relative h-[155px] overflow-hidden" style={{ backgroundColor: story.colorLight }}>
                    <img
                      src={story.image}
                      alt={story.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(event) => event.currentTarget.classList.add("is-failed")}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#063A4A]/65 via-transparent to-[#063A4A]/10" />

                    <span className="absolute left-3 top-3 rounded-lg border border-white/50 bg-[#063A4A]/60 px-2.5 py-1.5 font-mono text-[8px] font-black text-white backdrop-blur-md">
                      {story.number}
                    </span>

                    <span className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[8px] font-black tracking-wider text-white">
                      <Icon size={12} />
                      {story.categoryLabel}
                    </span>

                    {isActive && (
                      <span className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full border border-white/50 bg-white/90 text-[#075B75] shadow-lg">
                        <Check size={14} />
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 items-start justify-between gap-3 p-4">
                    <div className="min-w-0">
                      <h4 className="font-heading text-base font-black tracking-tight text-[#063A4A]">
                        {story.title}
                      </h4>

                      <p className="mt-1.5 line-clamp-2 text-[10px] leading-5 text-[#708782]">
                        {story.subtitle}
                      </p>

                      <span className="mt-3 inline-flex items-center gap-1.5 text-[9px] font-bold text-[#A66A36]">
                        <MapPin size={11} />
                        {story.location}
                      </span>
                    </div>

                    <span className={`jj-heritage__deck-arrow ${isActive ? "is-active" : ""}`}>
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* CLOSING ORNAMENT */}
        <div className="jj-heritage__closing mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#A7C9BF]/55 pt-6">
          <div className="flex items-center gap-3">
            <div className="jj-heritage__closing-mark">
              <Landmark size={17} />
            </div>

            <div>
              <span className="block text-[12px] font-black tracking-[0.17em] text-[#075B75]">
                JELAJAH JEPARA
              </span>
              <span className="mt-1 block text-[12px] text-[#78928A]">
                Terus Karya, Tataning Bumi.
              </span>
            </div>
          </div>

          <span className="text-[12px] font-bold tracking-wide text-[#8B9D93]">
            SETIAP WARISAN MEMILIKI CERITA.
          </span>
        </div>
      </div>
    </section>
  );
}