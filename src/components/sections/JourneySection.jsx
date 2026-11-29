import { useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Bird,
  CakeSlice,
  Check,
  Coffee,
  Compass,
  Cookie,
  CookingPot,
  Fish,
  Hammer,
  Leaf,
  MapPin,
  Palette,
  ShieldAlert,
  Sparkles,
  Soup,
  TreePine,
  Utensils,
  Waves,
  Wheat,
} from "lucide-react";
import "./JourneySection.css";

const journeys = [
  {
    id: "hayati",
    number: "01",
    label: "FLORA, FAUNA & CONSERVATION",
    title: "Jejak Hayati",
    subtitle: "Mengenal kekayaan alam Jepara dan kehidupan yang perlu dijaga.",
    description:
      "Karimunjawa menyimpan beragam ekosistem, mulai dari hutan tropis, mangrove, hutan pantai, hingga terumbu karang. Di dalamnya hidup berbagai flora dan fauna khas. Namun, perubahan iklim dan aktivitas manusia menghadirkan tantangan bagi keberlangsungan habitat tersebut.",
    icon: Leaf,
    color: "#8ED09A",
    stops: [
      {
        name: "Dewadaru & Kalimosodo",
        detail: "Flora khas hutan tropis Karimunjawa",
        icon: TreePine,
      },
      {
        name: "Hutan Mangrove Kemujan",
        detail: "Rhizophora, Sonneratia, dan Bruguiera",
        icon: TreePine,
      },
      {
        name: "Vegetasi Hutan Pantai",
        detail: "Cemara laut, ketapang, setigi, dan pandan",
        icon: Leaf,
      },
      {
        name: "Elang Laut Dada Putih",
        detail: "Salah satu burung yang hidup di kawasan Karimunjawa",
        icon: Bird,
      },
      {
        name: "Penyu Laut",
        detail: "Penyu sisik, penyu hijau, dan penyu lekang",
        icon: Fish,
      },
      {
        name: "Terumbu Karang & Ikan",
        detail: "Habitat karang dan ratusan spesies ikan karang",
        icon: Waves,
      },
      {
        name: "Ancaman Habitat",
        detail: "Perubahan iklim, aktivitas manusia, dan kerusakan ekosistem",
        icon: ShieldAlert,
      },
    ],
    summary: "7 CATATAN KEHATI",
    fact:
      "Keanekaragaman alam Jepara bukan hanya untuk dinikmati, tetapi juga perlu dijaga keberlangsungannya.",
    note: {
      title: "Apa yang mengancam ekosistemnya?",
      description:
        "Perubahan iklim dan aktivitas manusia menjadi tekanan bagi ekosistem Karimunjawa. Laporan KLHK juga mendokumentasikan kerusakan fisik terumbu karang yang diduga berkaitan dengan praktik perikanan tidak ramah lingkungan dan penggunaan jangkar wisata. Pengurangan sampah, perlindungan mangrove, serta pemulihan terumbu karang menjadi bagian penting upaya konservasi.",
    },
    noteLabel: "ANCAMAN & UPAYA KONSERVASI",
  },
  {
    id: "kriya",
    number: "02",
    label: "ART & CRAFT JOURNEY",
    title: "Jejak Kriya",
    subtitle: "Dari tangan para perajin, lahir karya yang mendunia.",
    description:
      "Jelajahi kreativitas masyarakat melalui ukiran kayu dan kain tenun. Setiap detail menyimpan keterampilan yang diwariskan lintas generasi. Karya-karya ini bukan hanya produk kerajinan, tetapi juga bagian dari identitas masyarakat Jepara.",
    icon: Hammer,
    color: "#E9B56F",
    stops: [
      {
        name: "Sentra Ukir Mulyoharjo",
        detail: "Seni pahat dan patung kayu",
        icon: Hammer,
      },
      {
        name: "Desa Tenun Troso",
        detail: "Tradisi kain tenun",
        icon: Palette,
      },
    ],
    summary: "2 PUSAT KRIYA",
    fact:
      "Setiap karya menyimpan keterampilan, kreativitas, dan identitas masyarakat Jepara.",
  },
  {
    id: "kuliner",
    number: "03",
    label: "LOCAL CULINARY JOURNEY",
    title: "Jejak Kuliner",
    subtitle: "Menyusuri rasa dan tradisi dari dapur khas Jepara.",
    description:
      "Dari hidangan ikan berkuah rempah hingga jajanan tradisional yang kenyal dan minuman penghangat tubuh. Kuliner Jepara menghadirkan perpaduan bahan lokal, kekayaan laut, dan resep yang terus dikenal lintas generasi.",
    icon: CookingPot,
    color: "#F0A77D",
    stops: [
      {
        name: "Pindang Serani",
        detail: "Olahan ikan dengan kuah rempah bercita rasa segar",
        icon: Soup,
      },
      {
        name: "Horok-Horok",
        detail: "Olahan pati bertekstur kenyal berbentuk butiran",
        icon: Wheat,
      },
      {
        name: "Moto Belong",
        detail: "Singkong parut dengan isian pisang",
        icon: Cookie,
      },
      {
        name: "Adon-Adon Coro",
        detail: "Minuman jahe, gula merah, santan, dan rempah",
        icon: Coffee,
      },
      {
        name: "Cetot",
        detail: "Kue basah khas Jepara bertekstur kenyal",
        icon: CakeSlice,
      },
      {
        name: "Lontong Krubyuk",
        detail: "Lontong dengan kuah kaldu dan pelengkap",
        icon: CookingPot,
      },
      {
        name: "Bontosan",
        detail: "Camilan olahan ikan tenggiri khas Jepara",
        icon: Fish,
      },
    ],
    summary: "7 RASA KHAS JEPARA",
    fact:
      "Setiap hidangan membawa cerita tentang bahan lokal, kehidupan pesisir, dan kebiasaan makan masyarakat Jepara.",
  },
];

export default function JourneySection() {
  const [activeId, setActiveId] = useState("hayati");

  const active = journeys.find((journey) => journey.id === activeId) ?? journeys[0];
  const ActiveIcon = active.icon;

  const scrollToExplore = () => {
    document.getElementById("jelajah")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const scrollToTop = () => {
    document.getElementById("beranda")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="perjalanan"
      className="jj-journey relative isolate overflow-hidden px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="jj-journey__background absolute inset-0 -z-20" />
      <div className="jj-journey__texture pointer-events-none absolute inset-0 -z-10" />

      <div className="jj-journey__orb jj-journey__orb--one" />
      <div className="jj-journey__orb jj-journey__orb--two" />

      <div
        className="jj-journey__bubbles pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        {Array.from({ length: 14 }, (_, index) => (
          <span
            key={index}
            className="jj-journey__bubble"
            style={{
              "--bubble-x": `${(index * 19 + 5) % 100}%`,
              "--bubble-delay": `${(index % 6) * 0.9}s`,
              "--bubble-duration": `${6 + (index % 4)}s`,
              "--bubble-size": `${5 + (index % 4) * 3}px`,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-[1480px]">
        {/* INTRO */}
        <header
          data-scroll-reveal
          className="mb-11 grid gap-7 lg:grid-cols-[1fr_.65fr] lg:items-end"
        >
          <div>
            <div className="jj-journey__eyebrow">
              <Compass size={15} />
              <span>04 / YOUR JOURNEY CONTINUES</span>
            </div>

            <h2 className="mt-6 max-w-3xl font-heading text-4xl font-black leading-[0.98] tracking-[-0.065em] text-white sm:text-5xl lg:text-7xl">
              Perjalananmu,
              <span className="block text-[#F4CA7D]">
                caramu bercerita.
              </span>
            </h2>
          </div>

          <div className="max-w-md lg:justify-self-end">
            <p className="text-sm leading-7 text-white/75 sm:text-base">
              Tidak ada satu cara untuk mengenal Jepara. Temukan kekayaan
              alamnya, karya para perajin, hingga cita rasa kuliner khas
              yang membentuk kehidupan masyarakatnya.
            </p>

            <div className="mt-5 flex items-center gap-3 text-[10px] font-extrabold text-[#F2D49C]">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-white/20 bg-white/10">
                <MapPin size={15} />
              </span>
              <span>Temukan perjalanan yang paling menarik bagimu.</span>
            </div>
          </div>
        </header>

        {/* JOURNEY SELECTOR */}
        <div data-scroll-reveal className="grid gap-3 md:grid-cols-3">
          {journeys.map((journey) => {
            const Icon = journey.icon;
            const isActive = journey.id === activeId;

            return (
              <button
                key={journey.id}
                type="button"
                onClick={() => setActiveId(journey.id)}
                aria-pressed={isActive}
                className={`jj-journey__choice group relative overflow-hidden rounded-[22px] border p-5 text-left transition-all duration-500 sm:p-6 ${
                  isActive
                    ? "is-active border-white/60 bg-white/15 shadow-[0_15px_35px_rgba(0,20,30,.2)]"
                    : "border-white/15 bg-white/[0.06] hover:-translate-y-1 hover:border-white/40 hover:bg-white/10"
                }`}
                style={{ "--journey-accent": journey.color }}
              >
                <div className="jj-journey__choice-glow" />

                <div className="relative z-10 flex items-start justify-between gap-3">
                  <span className={`jj-journey__choice-icon ${isActive ? "is-active" : ""}`}>
                    <Icon size={22} />
                  </span>

                  <span className="font-mono text-[10px] font-black tracking-widest text-white/40">
                    {journey.number}
                  </span>
                </div>

                <div className="relative z-10 mt-7">
                  <span
                    className="text-[8px] font-black tracking-[0.19em]"
                    style={{ color: journey.color }}
                  >
                    {journey.label}
                  </span>

                  <h3 className="mt-2 font-heading text-2xl font-black tracking-tight text-white">
                    {journey.title}
                  </h3>

                  <p className="mt-2 max-w-sm text-[11px] leading-6 text-white/60">
                    {journey.subtitle}
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex items-center justify-between">
                  <span className="text-[8px] font-black tracking-widest text-white/55">
                    {journey.summary}
                  </span>

                  <span className={`jj-journey__choice-arrow ${isActive ? "is-active" : ""}`}>
                    <ArrowUpRight size={16} />
                  </span>
                </div>

                <span
                  className="absolute bottom-0 left-5 right-5 h-[3px] rounded-full transition-all duration-500"
                  style={{
                    backgroundColor: journey.color,
                    opacity: isActive ? 1 : 0,
                    transform: isActive ? "scaleX(1)" : "scaleX(.2)",
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* SELECTED JOURNEY */}
        <div
          data-scroll-reveal
          className="jj-journey__feature relative mt-6 overflow-hidden rounded-[30px] border border-white/20 bg-white/[0.09] shadow-[0_25px_70px_rgba(0,20,30,.2)] backdrop-blur-2xl sm:rounded-[36px]"
        >
          <div className="jj-journey__feature-orb" />

          <div
            key={active.id}
            className="jj-journey__feature-content grid gap-8 p-6 sm:p-9 lg:grid-cols-[.9fr_1.1fr] lg:gap-14 lg:p-12 xl:p-14"
          >
            {/* LEFT: JOURNEY STORY */}
            <div className="flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-[15px] border border-white/20"
                    style={{
                      color: active.color,
                      backgroundColor: `${active.color}20`,
                    }}
                  >
                    <ActiveIcon size={22} />
                  </span>

                  <div>
                    <span className="block text-[8px] font-black tracking-[0.17em] text-white/45">
                      SELECTED JOURNEY
                    </span>

                    <span className="mt-1 block text-[10px] font-extrabold text-white/90">
                      {active.label}
                    </span>
                  </div>
                </div>

                <p
                  className="mt-9 text-[10px] font-black tracking-[0.18em]"
                  style={{ color: active.color }}
                >
                  {active.number} / YOUR NEXT ADVENTURE
                </p>

                <h3 className="mt-3 font-heading text-4xl font-black leading-[.98] tracking-[-.06em] text-white sm:text-5xl lg:text-6xl">
                  {active.title}
                  <span className="jj-journey__title-dot">.</span>
                </h3>

                <p className="mt-5 max-w-lg text-sm leading-7 text-white/75">
                  {active.description}
                </p>
              </div>

              <div className="mt-9 rounded-[20px] border border-white/15 bg-white/[0.06] p-4 sm:p-5">
                <span className="flex items-center gap-2 text-[8px] font-black tracking-[0.18em] text-[#F2D49C]">
                  <Sparkles size={13} />
                  SEBUAH CERITA UNTUK DIBAWA PULANG
                </span>

                <p className="mt-3 font-heading text-lg font-bold leading-snug text-white/90">
                  “{active.fact}”
                </p>

                <div className="mt-4 flex items-center gap-2 text-[9px] font-bold text-white/50">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: active.color }}
                  />
                  JELAJAH JEPARA · TRAVEL COLLECTION
                </div>
              </div>
            </div>

            {/* RIGHT: JOURNEY TIMELINE */}
            <div className="relative flex flex-col justify-center">
              <div className="mb-6 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[8px] font-black tracking-[0.19em] text-white/45">
                    {active.id === "hayati"
                      ? "FLORA, FAUNA & ENVIRONMENT"
                      : active.id === "kuliner"
                        ? "LOCAL FOOD COLLECTION"
                        : "YOUR JOURNEY STOPS"}
                  </span>

                  <h4 className="mt-2 font-heading text-xl font-black text-white sm:text-2xl">
                    {active.id === "hayati"
                      ? "Kenali kekayaan alamnya."
                      : active.id === "kuliner"
                        ? "Kenali cita rasa lokalnya."
                        : "Tempat yang akan kamu temukan."}
                  </h4>
                </div>

                <span className="shrink-0 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[8px] font-black text-white/75">
                  {active.stops.length} CATATAN
                </span>
              </div>

              <div className="jj-journey__timeline">
                {active.stops.map((stop, index) => {
                  const Icon = stop.icon;
                  const isLast = index === active.stops.length - 1;

                  return (
                    <div
                      key={`${active.id}-${stop.name}`}
                      className="jj-journey__stop"
                      style={{ "--stop-delay": `${index * 100}ms` }}
                    >
                      <div className="jj-journey__stop-marker">
                        <span>{String(index + 1).padStart(2, "0")}</span>
                        {!isLast && <i />}
                      </div>

                      <div className="jj-journey__stop-card group">
                        <span
                          className="jj-journey__stop-icon"
                          style={{
                            color: active.color,
                            backgroundColor: `${active.color}19`,
                          }}
                        >
                          <Icon size={18} />
                        </span>

                        <div className="min-w-0 flex-1">
                          <h5 className="text-xs font-black text-white sm:text-sm">
                            {stop.name}
                          </h5>

                          <p className="mt-1 text-[9px] leading-5 text-white/50">
                            {stop.detail}
                          </p>
                        </div>

                        <ArrowRight
                          size={14}
                          className="shrink-0 text-white/25 transition group-hover:translate-x-1 group-hover:text-white/75"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CONSERVATION NOTE */}
              {active.note && (
                <div className="jj-journey__conservation-note mt-5 rounded-[18px] border border-[#E8B77B]/30 bg-[#F2C879]/[0.09] p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-[8px] font-black tracking-[0.16em] text-[#F2C879]">
                    <ShieldAlert size={14} />
                    {active.noteLabel}
                  </div>

                  <h5 className="mt-3 font-heading text-sm font-black text-white">
                    {active.note.title}
                  </h5>

                  <p className="mt-2 text-[10px] leading-6 text-white/65">
                    {active.note.description}
                  </p>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
                <div>
                  <span className="text-[8px] font-black tracking-[0.16em] text-white/45">
                    PILIHAN PERJALANAN
                  </span>

                  <p className="mt-1 text-[10px] font-bold text-white/80">
                    {active.title} · {active.stops.length} catatan perjalanan
                  </p>
                </div>

                <button
                  type="button"
                  onClick={scrollToExplore}
                  className="group inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[10px] font-black text-[#063A4A] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                  style={{ backgroundColor: active.color }}
                >
                  Lihat di peta
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* FINAL INVITATION */}
        <div
          data-scroll-reveal
          className="jj-journey__closing relative mt-16 overflow-hidden rounded-[30px] border border-white/15 bg-[#063A4A]/65 px-6 py-12 text-center shadow-[0_20px_50px_rgba(0,20,30,.15)] backdrop-blur-xl sm:px-10 sm:py-16"
        >
          <div className="jj-journey__closing-ornament jj-journey__closing-ornament--left" />
          <div className="jj-journey__closing-ornament jj-journey__closing-ornament--right" />

          <h3 className="mx-auto mt-6 max-w-3xl font-heading text-3xl font-black leading-[1.05] tracking-[-0.06em] text-white sm:text-5xl lg:text-6xl">
            Jepara bukan hanya untuk dikunjungi.
            <span className="block text-[#F4CA7D]">
              Jepara untuk dikenang.
            </span>
          </h3>

          <p className="mx-auto mt-5 max-w-xl text-xs leading-7 text-white/65 sm:text-sm">
            Ada banyak tempat untuk ditemukan, karya untuk dikagumi,
            kekayaan alam untuk dijaga, dan cita rasa untuk dibawa pulang.
            Perjalananmu bersama Jepara masih terus berlanjut.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={scrollToExplore}
              className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F2C879] px-6 text-xs font-black text-[#063A4A] shadow-lg transition hover:-translate-y-1 hover:bg-[#FFE0A3]"
            >
              Mulai menjelajah
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 bg-white/[0.07] px-6 text-xs font-bold text-white transition hover:-translate-y-1 hover:bg-white/15"
            >
              <ArrowUp size={15} />
              Kembali ke awal
            </button>
          </div>
        </div>

        {/* BRAND FOOTER */}
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
          <div>
            <p className="font-heading text-lg font-black tracking-tight text-white">
              JELAJAH JEPARA<span className="text-[#F2C879]">.</span>
            </p>

            <p className="mt-1 text-[9px] text-white/45">
              Jejak Terukir, Alam Bercerita.
            </p>
          </div>

          <div className="flex items-center gap-2 text-[9px] font-bold text-white/50">
            <Compass size={13} className="text-[#F2C879]" />
            SEBUAH PERJALANAN MENGENAL JEPARA
          </div>
        </footer>
      </div>
    </section>
  );
}