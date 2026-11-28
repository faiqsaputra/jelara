import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Compass,
  Landmark,
  Palette,
  Utensils,
  Waves,
} from "lucide-react";
import LaraAnimation from "../mascot/LaraAnimation";
import "./HeroSection.css";

const discoveries = [
  {
    id: "bahari",
    title: "Pantai Kartini",
    category: "PESONA BAHARI",
    short: "Gerbang wisata pesisir Jepara",
    description: "Kenali kawasan pesisir Jepara yang menjadi salah satu titik perjalanan menuju Pulau Panjang dan Karimunjawa.",
    detail: "Nikmati suasana laut, dermaga, dan pengalaman wisata pesisir yang menjadi bagian dari identitas maritim Jepara.",
    image: "https://assets.pikiran-rakyat.com/crop/0x0%3A0x0/720x0/webp/photo/2023/12/11/535616353.jpg",
    icon: Waves,
    number: "01",
    color: "#64D1DC",
  },
  {
    id: "ukir",
    title: "Seni Ukir Jepara",
    category: "WARISAN KRIYA",
    short: "Karya dari tangan para perajin",
    description: "Jelajahi seni ukir yang menjadi identitas kreativitas dan keterampilan masyarakat Jepara.",
    detail: "Setiap pahatan menghadirkan detail, ketelitian, dan karakter ornamen yang menjadikan ukiran Jepara dikenal luas.",
    image: "https://www.indonesia.travel/contentassets/9f792d7904cb4822a9c89758bc93c556/jepara-woodcarving.jpg",
    icon: Palette,
    number: "02",
    color: "#E5B36D",
  },
  {
    id: "kartini",
    title: "Museum R.A. Kartini",
    category: "JEJAK SEJARAH",
    short: "Mengenal kisah Bumi Kartini",
    description: "Telusuri jejak sejarah dan pemikiran R.A. Kartini dari tanah kelahirannya.",
    detail: "Museum R.A. Kartini menjadi salah satu tempat untuk mengenal perjalanan hidup, gagasan, dan warisan sejarah Kartini.",
    image: "https://jogja.disway.id/upload/ef2dc3fae0e3e01ef22bcf23d99a63ed.jpg",
    icon: BookOpen,
    number: "03",
    color: "#F5A58A",
  },
  {
    id: "kuliner",
    title: "Pindang Serani",
    category: "RASA LOKAL",
    short: "Cita rasa khas pesisir Jepara",
    description: "Kenali salah satu hidangan ikan berkuah segar yang lekat dengan kuliner Jepara.",
    detail: "Perpaduan ikan, rempah, tomat, dan rasa segar menjadikan Pindang Serani salah satu sajian yang patut dicoba.",
    image: "https://asset.kompas.com/crops/iGpIP1J_GDP0WOr8q8YeRyatIS8%3D/0x0%3A1000x667/1200x800/data/photo/2021/04/01/606524664d387.jpg",
    icon: Utensils,
    number: "04",
    color: "#A6C78B",
  },
];

const bubbles = Array.from({ length: 15 }, (_, index) => ({
  left: `${(index * 17 + 6) % 100}%`,
  delay: `${(index % 6) * 0.8}s`,
  duration: `${4 + (index % 4)}s`,
  size: `${5 + (index % 4) * 2}px`,
}));

export default function HeroSection() {
  const [activeId, setActiveId] = useState(discoveries[0].id);

  const active = discoveries.find((item) => item.id === activeId) ?? discoveries[0];
  const ActiveIcon = active.icon;

  const scrollToExplore = () => {
    document.getElementById("jelajah")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section id="beranda" className="jj-hero relative isolate">
      <div className="jj-hero__background" />
      <div className="jj-hero__color-grade" />
      <div className="jj-hero__vignette" />

      <div className="jj-hero__bubbles" aria-hidden="true">
        {bubbles.map((bubble, index) => (
          <span
            key={index}
            className="jj-hero__bubble"
            style={{
              "--bubble-left": bubble.left,
              "--bubble-delay": bubble.delay,
              "--bubble-duration": bubble.duration,
              "--bubble-size": bubble.size,
            }}
          />
        ))}
      </div>

      <div className="jj-hero__inner">
        <div className="jj-hero__main">
          {/* LEFT: BRAND STORY */}
          <div className="jj-hero__intro">
            <div className="jj-hero__eyebrow">
              <Compass size={15} />
              <span>SELAMAT DATANG DI BUMI KARTINI</span>
            </div>

            <p className="jj-hero__pretitle">Sebuah perjalanan untuk mengenal lebih dekat.</p>

            <h1 className="jj-hero__title">
              Jelajahi
              <span>Jepara<span className="jj-hero__title-dot">.</span></span>
            </h1>

            <div className="jj-hero__tagline">
              <span className="jj-hero__tagline-line" />
              <p>Jejak Terukir, Alam Bercerita.</p>
            </div>

            <p className="jj-hero__description">
              Dari pesisir yang memikat hingga karya ukir yang mendunia,
              temukan alam, budaya, sejarah, dan cerita yang membentuk
              identitas Jepara.
            </p>

            <div className="jj-hero__identity">
              <span>ALAM</span>
              <i />
              <span>KRIYA</span>
              <i />
              <span>BUDAYA</span>
              <i />
              <span>SEJARAH</span>
            </div>
          </div>

          {/* CENTER: LARA */}
          <div className="jj-hero__mascot-area">
            <div className="jj-hero__sun" />

            <div className="jj-hero__mascot-glow" />

            <div className="jj-hero__mascot-label">
              <span className="jj-hero__status-dot" />
              Pemandu perjalananmu
            </div>

            <div className="jj-hero__mascot">
              <LaraAnimation
                fps={10}
                autoPlay
                loop
                controls={false}
                interactive
                className="w-full"
              />
            </div>

            <div className="jj-hero__speech">
              <span>Halo, Penjelajah!</span>
              <p>Ayo temukan cerita menarik dari Jepara bersamaku.</p>
            </div>
          </div>

          {/* RIGHT: INTERACTIVE HIGHLIGHT */}
          <aside className="jj-hero__info">
            <div className="jj-hero__info-header">
              <div>
                <span className="jj-hero__info-eyebrow">CATATAN JELAJAH</span>
                <h2>Temukan pesonanya.</h2>
              </div>

              <span className="jj-hero__counter">
                {active.number} / 04
              </span>
            </div>

            <div className="jj-hero__active-detail" key={active.id}>
              <div className="jj-hero__active-image">
                <img src={active.image} alt={active.title} />

                <span className="jj-hero__active-category">
                  {active.category}
                </span>
              </div>

              <div className="jj-hero__active-content">
                <div className="jj-hero__active-icon" style={{ "--active-color": active.color }}>
                  <ActiveIcon size={21} />
                </div>

                <h3>{active.title}</h3>
                <p>{active.detail}</p>
              </div>
            </div>

            <div className="jj-hero__info-divider" />

            <div className="jj-hero__info-footer">
              <span>PILIH IKON JELAJAHAN</span>
              <span>04 CERITA</span>
            </div>

            <div className="jj-hero__quick-list">
              {discoveries.map((item) => {
                const Icon = item.icon;
                const isActive = item.id === activeId;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`jj-hero__quick-item ${isActive ? "is-active" : ""}`}
                    aria-pressed={isActive}
                  >
                    <span className="jj-hero__quick-icon" style={{ "--active-color": item.color }}>
                      <Icon size={16} />
                    </span>

                    <span className="jj-hero__quick-text">
                      <strong>{item.title}</strong>
                      <small>{item.short}</small>
                    </span>

                    <ArrowUpRight size={15} className="jj-hero__quick-arrow" />
                  </button>
                );
              })}
            </div>
          </aside>
        </div>

        {/* PHOTO CARDS */}
        <div className="jj-hero__discoveries">
          <div className="jj-hero__discoveries-heading">
            <div>
              <span>SEPOTONG CERITA JEPARA</span>
              <h2>Kenali ikon-ikon khasnya.</h2>
            </div>

            <p>Pilih foto untuk melihat ceritanya</p>
          </div>

          <div className="jj-hero__photo-grid">
            {discoveries.map((item, index) => {
              const isActive = item.id === activeId;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`jj-hero__photo-card ${isActive ? "is-active" : ""}`}
                  style={{ "--photo-delay": `${index * 100}ms` }}
                  aria-pressed={isActive}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />

                  <span className="jj-hero__photo-overlay" />

                  <span className="jj-hero__photo-number">{item.number}</span>

                  <span className="jj-hero__photo-content">
                    <small>{item.category}</small>
                    <strong>{item.title}</strong>
                  </span>

                  <span className="jj-hero__photo-arrow">
                    <ArrowUpRight size={17} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ANIMATED SCROLL */}
        <button
          type="button"
          onClick={scrollToExplore}
          className="jj-hero__scroll"
          aria-label="Gulir untuk menjelajahi Jepara"
        >
          <span>SCROLL TO EXPLORE</span>

          <span className="jj-hero__scroll-icon">
            <ArrowDown size={17} />
          </span>
        </button>
      </div>
    </section>
  );
}