import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  JEPARA_ACHIEVEMENTS,
  JEPARA_HEROES,
  JEPARA_IDENTITY,
  JEPARA_MONUMENT,
  JEPARA_TIMELINE,
} from "../../data/aboutJeparaData";

import "./AboutJeparaSection.css";

gsap.registerPlugin(ScrollTrigger);

const PAGE_INTERVAL_SECONDS = 20;

function WaveTransition({ position }) {
  return (
    <div
      className={`jj-about__wave-transition jj-about__wave-transition--${position}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 320" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path fill="#C5F0F5" fillOpacity=".65" d="M0 190 C150 135 250 146 365 177 C490 214 610 218 730 178 C850 138 900 75 1015 98 C1130 120 1190 205 1300 213 C1360 217 1410 187 1440 170 L1440 320 L0 320 Z" />
        <path fill="#20B8D5" fillOpacity=".42" d="M0 211 C140 169 250 169 365 192 C490 220 620 230 742 187 C855 147 920 100 1020 121 C1130 145 1210 224 1310 229 C1370 231 1417 204 1440 191 L1440 320 L0 320 Z" />
        <path fill="#075B75" d="M0 224 L40 213.3 C80 203 160 181 240 181.3 C320 181 400 203 480 213.3 C560 224 640 224 720 192 C800 160 880 96 960 106.7 C1040 117 1120 203 1200 224 C1280 245 1360 203 1400 181.3 L1440 160 L1440 320 L0 320 Z" />
        <path d="M0 223 C150 181 205 173 280 181 C380 193 450 223 560 220 C675 216 720 178 820 132 C930 81 1000 108 1100 181 C1190 245 1270 232 1350 196 C1390 179 1416 165 1440 160" fill="none" stroke="#D8F6F0" strokeOpacity=".42" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

export default function AboutJeparaSection() {
  const sectionRef = useRef(null);
  const reducedMotion = Boolean(useReducedMotion());

  const [activeHeroId, setActiveHeroId] = useState("kalinyamat");
  const [activeTimelineIndex, setActiveTimelineIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(PAGE_INTERVAL_SECONDS);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isBookHovered, setIsBookHovered] = useState(false);
  const [isBookFocused, setIsBookFocused] = useState(false);
  const [failedMonumentImage, setFailedMonumentImage] = useState(false);

  const activeHero =
    JEPARA_HEROES.find((hero) => hero.id === activeHeroId) ??
    JEPARA_HEROES[0];

  const activeTimeline = JEPARA_TIMELINE[activeTimelineIndex];

  const autoPlayActive =
    isAutoPlaying &&
    !isBookHovered &&
    !isBookFocused &&
    !reducedMotion;

  const changeTimeline = (index) => {
    const nextIndex =
      (index + JEPARA_TIMELINE.length) % JEPARA_TIMELINE.length;

    setActiveTimelineIndex(nextIndex);
    setSecondsLeft(PAGE_INTERVAL_SECONDS);
  };

  const navigateTimeline = (direction) => {
    changeTimeline(activeTimelineIndex + direction);
  };

  useEffect(() => {
    if (!autoPlayActive) return undefined;

    if (secondsLeft <= 0) {
      setActiveTimelineIndex(
        (current) => (current + 1) % JEPARA_TIMELINE.length,
      );
      setSecondsLeft(PAGE_INTERVAL_SECONDS);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setSecondsLeft((current) => current - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [activeTimelineIndex, autoPlayActive, secondsLeft]);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section || reducedMotion) return undefined;

    const context = gsap.context(() => {
      section.querySelectorAll("[data-about-reveal]").forEach((element) => {
        const direction = element.dataset.aboutReveal;

        const initialPosition = {
          x: direction === "left" ? -30 : direction === "right" ? 30 : 0,
          y: direction === "up" ? 25 : 0,
        };

        gsap.fromTo(
          element,
          { autoAlpha: 0, ...initialPosition },
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      const monumentImage = section.querySelector(
        ".jj-about__monument-image",
      );

      if (monumentImage) {
        gsap.to(monumentImage, {
          yPercent: -3,
          ease: "none",
          scrollTrigger: {
            trigger: monumentImage,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }

      const headingLine = section.querySelector(
        ".jj-about__heading-line",
      );

      if (headingLine) {
        gsap.fromTo(
          headingLine,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            ease: "none",
            scrollTrigger: {
              trigger: headingLine,
              start: "top 90%",
              end: "top 65%",
              scrub: 0.8,
            },
          },
        );
      }
    }, section);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 400);

    return () => {
      window.clearTimeout(refreshTimer);
      context.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="tentang-jepara"
      className="jj-about relative isolate overflow-hidden px-5 pt-[170px] pb-[170px] sm:px-8 sm:pt-[195px] sm:pb-[195px] lg:px-12 lg:pt-[225px] lg:pb-[225px]"
    >
      <WaveTransition position="top" />

      <div className="jj-about__background" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <header data-about-reveal="up" className="jj-about__header">
          <div>
            <span className="jj-about__eyebrow">
              JELAJAH JEPARA / 01
            </span>

            <h2>
              Mengenal tanah
              <span> yang penuh cerita.</span>
            </h2>
          </div>

          <p>
            Sebelum menjelajahi pantai, mengenal karya ukir, dan menyaksikan
            tradisinya, mari mengenal perjalanan panjang tanah yang
            melahirkan semuanya.
          </p>
        </header>

        <div className="jj-about__layout">
          <article data-about-reveal="left" className="jj-about__achievements">
            <div className="jj-about__section-label">
              <span>01</span>
              <span>JEJAK PENCAPAIAN</span>
            </div>

            <h3>
              Lebih dari sekadar
              <span> Kota Ukir.</span>
            </h3>

            <p className="jj-about__card-intro">
              Jepara tumbuh melalui karya, keterampilan, dan identitas
              yang dikenal melampaui batas daerah.
            </p>

            <div className="jj-about__achievement-list">
              {JEPARA_ACHIEVEMENTS.map((item) => (
                <article key={item.id} className="jj-about__achievement">
                  <span className="jj-about__achievement-number">
                    {item.number}
                  </span>

                  <div className="jj-about__achievement-content">
                    <span>{item.label}</span>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>

                    <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
                      {item.detail} <span>↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div className="jj-about__archive-footer">
              LOCAL HERITAGE RECORD / JEPARA
            </div>
          </article>

          <div data-about-reveal="up" className="jj-about__monument">
            <div className="jj-about__monument-heading">
              <span>THE THREE WOMEN OF JEPARA</span>
              <span>MONUMEN TRIJUANG</span>
            </div>

            <div className="jj-about__monument-art">
              <div className="jj-about__monument-halo" aria-hidden="true" />

              <div className="jj-about__monument-placeholder">
                <span>MONUMEN TIGA WANITA PEJUANG</span>
                <small>JEPARA</small>
              </div>

              {!failedMonumentImage && (
                <img
                  src={JEPARA_MONUMENT.image}
                  alt={JEPARA_MONUMENT.imageAlt}
                  loading="lazy"
                  onError={() => setFailedMonumentImage(true)}
                  onLoad={() => ScrollTrigger.refresh()}
                  className="jj-about__monument-image"
                />
              )}
            </div>

            <div className="jj-about__monument-caption">
              <span>{JEPARA_MONUMENT.location}</span>
              <span>JAWA TENGAH · INDONESIA</span>
            </div>

            <div className="jj-about__hero-selector">
              {JEPARA_HEROES.map((hero) => (
                <button
                  key={hero.id}
                  type="button"
                  onClick={() => setActiveHeroId(hero.id)}
                  aria-pressed={activeHeroId === hero.id}
                  className={activeHeroId === hero.id ? "is-active" : ""}
                >
                  <span>{hero.symbol}</span>
                  {hero.name}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeHero.id}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.3 }}
                className="jj-about__hero-story"
              >
                <span>{activeHero.period}</span>
                <h3>{activeHero.name}</h3>
                <strong>{activeHero.identity}</strong>
                <p>{activeHero.description}</p>
              </motion.div>
            </AnimatePresence>

            <span className="jj-about__monument-credit">
              {JEPARA_MONUMENT.imageCredit}
            </span>
          </div>

          <article
            data-about-reveal="right"
            className="jj-about__history"
            onMouseEnter={() => setIsBookHovered(true)}
            onMouseLeave={() => setIsBookHovered(false)}
            onFocusCapture={() => setIsBookFocused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setIsBookFocused(false);
              }
            }}
          >
            <div className="jj-about__section-label">
              <span>02</span>
              <span>LEMBAR SEJARAH</span>
            </div>

            <div className="jj-about__history-heading">
              <div>
                <span>JEJAK WAKTU JEPARA</span>
                <h3>Membuka kembali lembar sejarah.</h3>
              </div>

              <span className="jj-about__book-volume">VOL. 01</span>
            </div>

            <div className="jj-about__book">
              <div className="jj-about__book-topline">
                <span>ARSIP SEJARAH KABUPATEN JEPARA</span>
                <span>COLLECTION / 001</span>
              </div>

              <div className="jj-about__book-spread">
                <div className="jj-about__book-index">
                  <span>LEMBAR</span>
                  <strong>{String(activeTimelineIndex + 1).padStart(2, "0")}</strong>
                  <div className="jj-about__book-index-line" />
                  <span>CATATAN WAKTU</span>
                  <p>
                    Sebuah perjalanan panjang yang membentuk identitas
                    dan kebudayaan Jepara.
                  </p>
                  <small>JELAJAH JEPARA</small>
                </div>

                <AnimatePresence mode="wait">
                  <motion.article
                    key={activeTimeline.id}
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: -16, x: 12 }}
                    animate={{ opacity: 1, rotateY: 0, x: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: 12, x: -8 }}
                    transition={{
                      duration: reducedMotion ? 0.01 : 0.55,
                      ease: [0.22, 0.75, 0.25, 1],
                    }}
                    className="jj-about__book-story"
                    style={{ transformOrigin: "left center" }}
                    aria-live="polite"
                  >
                    <div className="jj-about__book-meta">
                      <span>{activeTimeline.category}</span>
                      <span>JEPARA</span>
                    </div>

                    <span className="jj-about__book-year">
                      {activeTimeline.year}
                    </span>

                    <h4>{activeTimeline.title}</h4>
                    <p>{activeTimeline.description}</p>

                    <a href={activeTimeline.sourceUrl} target="_blank" rel="noopener noreferrer">
                      Buka sumber sejarah <span>↗</span>
                    </a>
                  </motion.article>
                </AnimatePresence>
              </div>

              <div className="jj-about__book-pagination">
                <button type="button" onClick={() => navigateTimeline(-1)} aria-label="Halaman sebelumnya">
                  ←
                </button>

                <div className="jj-about__book-dots">
                  {JEPARA_TIMELINE.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => changeTimeline(index)}
                      aria-label={`Buka halaman ${item.year}`}
                      aria-pressed={activeTimelineIndex === index}
                      className={activeTimelineIndex === index ? "is-active" : ""}
                    />
                  ))}
                </div>

                <span>
                  {String(activeTimelineIndex + 1).padStart(2, "0")} / {String(JEPARA_TIMELINE.length).padStart(2, "0")}
                </span>

                <button type="button" onClick={() => navigateTimeline(1)} aria-label="Halaman berikutnya">
                  →
                </button>
              </div>
            </div>

            <div className="jj-about__book-timer">
              <div className="jj-about__timer-track">
                <span
                  style={{
                    width: `${((PAGE_INTERVAL_SECONDS - secondsLeft) / PAGE_INTERVAL_SECONDS) * 100}%`,
                  }}
                />
              </div>

              <div className="jj-about__timer-footer">
                <span>
                  {reducedMotion
                    ? "ANIMASI OTOMATIS DINONAKTIFKAN"
                    : !isAutoPlaying
                      ? "PUTAR OTOMATIS DINONAKTIFKAN"
                      : isBookHovered || isBookFocused
                        ? "JEDA SAAT MEMBACA"
                        : "HALAMAN BERIKUTNYA"}
                </span>

                <div>
                  <span>{autoPlayActive ? `${secondsLeft} DETIK` : "PAUSED"}</span>

                  <button
                    type="button"
                    onClick={() => {
                      setIsAutoPlaying((current) => !current);
                      setSecondsLeft(PAGE_INTERVAL_SECONDS);
                    }}
                  >
                    {isAutoPlaying ? "JEDA" : "PUTAR"}
                  </button>
                </div>
              </div>
            </div>
          </article>

          <article data-about-reveal="left" className="jj-about__motto">
            <div className="jj-about__section-label">
              <span>03</span>
              <span>SEMBOYAN DAERAH</span>
            </div>

            <span className="jj-about__motto-overline">
              TRUS KARYA TATANING BUMI
            </span>

            <h3>Terus berkarya, membangun bumi.</h3>

            <p>
              Sebuah semboyan yang mengingatkan bahwa kemajuan daerah
              tidak lahir dari satu masa, tetapi dari kerja dan
              pengabdian yang diteruskan setiap generasi.
            </p>

            <div className="jj-about__motto-date">
              <span>10 APRIL</span>
              <span>1549</span>
              <span>HARI JADI JEPARA</span>
            </div>

            <a
              href="https://website.bapenda.jatengprov.go.id/uppd-kab-jepara/page/sejarah"
              target="_blank"
              rel="noopener noreferrer"
            >
              Baca asal-usul semboyan <span>↗</span>
            </a>
          </article>

          <article data-about-reveal="right" className="jj-about__identity">
            <div className="jj-about__section-label">
              <span>04</span>
              <span>JEPARA HARI INI</span>
            </div>

            <span className="jj-about__identity-kicker">
              DIKENAL SEBAGAI
            </span>

            <h3>{JEPARA_IDENTITY.nickname}</h3>

            <p>{JEPARA_IDENTITY.description}</p>

            <div className="jj-about__identity-list">
              {JEPARA_IDENTITY.values.map((value, index) => (
                <div key={value}>
                  <span>0{index + 1}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>

            <a href="#warisan">
              Menjelajahi warisan Jepara <span>↗</span>
            </a>
          </article>
        </div>

        <footer data-about-reveal="up" className="jj-about__closing">
          <span>JELAJAH JEPARA / A STORY THAT CONTINUES</span>
          <p>
            Jepara bukan hanya tempat yang menyimpan sejarah.
            Jepara adalah cerita yang terus ditulis.
          </p>
        </footer>
      </div>

      <WaveTransition position="bottom" />
    </section>
  );
}