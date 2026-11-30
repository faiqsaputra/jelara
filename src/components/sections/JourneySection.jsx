import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { JOURNEY_THEMES } from "../../data/journeyData";
import "./JourneySection.css";

gsap.registerPlugin(ScrollTrigger);

const THEME_CODES = {
  hayati: "BIO",
  kriya: "CRAFT",
  tradisi: "CULTURE",
};

const TOTAL_RECORDS = JOURNEY_THEMES.reduce(
  (total, theme) => total + theme.records.length,
  0,
);

const getCompletedCount = (records, completedRecords) =>
  records.filter((record) => completedRecords.includes(record.id)).length;

export default function JourneySection() {
  const sectionRef = useRef(null);
  const reducedMotion = Boolean(useReducedMotion());

  const [activeThemeId, setActiveThemeId] = useState("hayati");
  const [activeRecordIndex, setActiveRecordIndex] = useState(0);
  const [readRecords, setReadRecords] = useState([]);
  const [pledges, setPledges] = useState({});
  const [failedImages, setFailedImages] = useState({});

  const activeTheme =
    JOURNEY_THEMES.find((theme) => theme.id === activeThemeId) ??
    JOURNEY_THEMES[0];

  const activeRecord = activeTheme.records[activeRecordIndex];
  const activePledges = pledges[activeRecord.id] ?? [];

  const totalDiscovered = readRecords.length;
  const globalProgress = TOTAL_RECORDS
    ? (totalDiscovered / TOTAL_RECORDS) * 100
    : 0;

  const themeProgress = getCompletedCount(activeTheme.records, readRecords);
  const actionCount = activeRecord.actions?.length ?? 0;
  const pledgeProgress = actionCount
    ? (activePledges.length / actionCount) * 100
    : 0;

  const isRead = readRecords.includes(activeRecord.id);
  const recordCount = activeTheme.records.length;
  const recordCountLabel = String(recordCount).padStart(2, "0");

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section || reducedMotion) return undefined;

    const context = gsap.context(() => {
      const parallaxElements = section.querySelectorAll(
        "[data-journey-parallax]",
      );

      parallaxElements.forEach((element) => {
        const depth = Number(element.dataset.journeyParallax) || 1;

        gsap.to(element, {
          yPercent: depth * -16,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      });

      const book = section.querySelector(".jj-journey__book");

      if (book) {
        gsap.fromTo(
          book,
          {
            y: 45,
            rotateX: 2,
            transformPerspective: 1500,
          },
          {
            y: 0,
            rotateX: 0,
            ease: "none",
            scrollTrigger: {
              trigger: book,
              start: "top 92%",
              end: "top 35%",
              scrub: 1,
            },
          },
        );
      }

      const progressLine = section.querySelector(
        ".jj-journey__intro-line",
      );

      if (progressLine) {
        gsap.fromTo(
          progressLine,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            ease: "none",
            scrollTrigger: {
              trigger: progressLine,
              start: "top 90%",
              end: "top 60%",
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

  const selectTheme = (themeId) => {
    setActiveThemeId(themeId);
    setActiveRecordIndex(0);
  };

  const changeRecord = (index) => {
    if (index < 0 || index >= recordCount) return;

    setActiveRecordIndex(index);
  };

  const changePage = (direction) => {
    changeRecord(activeRecordIndex + direction);
  };

  const markAsRead = () => {
    setReadRecords((current) =>
      current.includes(activeRecord.id)
        ? current
        : [...current, activeRecord.id],
    );
  };

  const togglePledge = (action) => {
    setPledges((current) => {
      const currentActions = current[activeRecord.id] ?? [];
      const selected = currentActions.includes(action);

      return {
        ...current,
        [activeRecord.id]: selected
          ? currentActions.filter((item) => item !== action)
          : [...currentActions, action],
      };
    });
  };

  const handleImageError = () => {
    setFailedImages((current) => ({
      ...current,
      [activeRecord.id]: true,
    }));
  };

  const scrollToTop = () => {
    document.getElementById("beranda")?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="perjalanan"
      className="jj-journey relative isolate overflow-hidden px-5 py-16 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <div className="jj-journey__background absolute inset-0 -z-30" />

      <div className="relative mx-auto max-w-[1380px]">
        <header data-scroll-reveal className="jj-journey__intro">
          <div>
            <span className="jj-journey__section-number">
              04 / PRESERVING OUR HERITAGE
            </span>

            <h2 className="mt-5 max-w-4xl font-heading text-4xl font-black leading-[0.98] tracking-[-0.065em] text-white sm:text-5xl lg:text-7xl">
              Kekayaan yang diwariskan,
              <span className="block text-[#F4CA7D]">
                tanggung jawab untuk dijaga.
              </span>
            </h2>

            <div className="jj-journey__intro-line" />
          </div>

          <div className="jj-journey__intro-aside">
            <span>SEBUAH CATATAN TENTANG JEPARA</span>

            <p>
              Ada alam yang menghadapi tekanan, keterampilan yang kehilangan
              penerus, dan tradisi yang semakin jarang dipentaskan. Kenali
              cerita di balik kekayaan Jepara dan temukan cara sederhana
              untuk ikut menjaganya.
            </p>

            <div>
              <span>{TOTAL_RECORDS} BERKAS DOKUMENTASI</span>
              <span>{JOURNEY_THEMES.length} TEMA PELESTARIAN</span>
            </div>
          </div>
        </header>

        <div data-scroll-reveal className="jj-journey__progress-panel">
          <div className="jj-journey__progress-heading">
            <div>
              <span>BUKU CATATAN PENJELAJAHAN</span>
              <strong>Progres dokumentasimu</strong>
            </div>

            <strong className="jj-journey__progress-value">
              {Math.round(globalProgress)}%
            </strong>
          </div>

          <div
            className="jj-journey__progress-track"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={TOTAL_RECORDS}
            aria-valuenow={totalDiscovered}
            aria-label="Progres berkas yang telah dipelajari"
          >
            <span style={{ width: `${globalProgress}%` }} />
          </div>

          <div className="jj-journey__progress-footer">
            <span>{totalDiscovered} berkas telah dipelajari</span>
            <span>{TOTAL_RECORDS} berkas tersedia</span>
          </div>
        </div>

        <div data-scroll-reveal className="jj-journey__missions">
          {JOURNEY_THEMES.map((theme) => {
            const selected = activeThemeId === theme.id;
            const completed = getCompletedCount(theme.records, readRecords);
            const progress = theme.records.length
              ? (completed / theme.records.length) * 100
              : 0;

            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => selectTheme(theme.id)}
                aria-pressed={selected}
                className={`jj-journey__mission ${selected ? "is-active" : ""}`}
                style={{ "--mission-accent": theme.accent }}
              >
                <div className="jj-journey__mission-top">
                  <span>{theme.number}</span>
                  <small>{THEME_CODES[theme.id]} / {String(theme.records.length).padStart(2, "0")}</small>
                </div>

                <div className="jj-journey__mission-content">
                  <span>{theme.category}</span>
                  <strong>{theme.title}</strong>
                  <p>{theme.subtitle}</p>
                </div>

                <div className="jj-journey__mission-bottom">
                  <div className="jj-journey__mission-progress">
                    <span>{completed} DARI {theme.records.length} BERKAS</span>
                    <i>
                      <b style={{ width: `${progress}%` }} />
                    </i>
                  </div>

                  <span className="jj-journey__mission-arrow">
                    {selected ? "DIBUKA" : "LIHAT CERITA"} ↗
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div data-scroll-reveal className="jj-journey__book-intro">
          <div>
            <span>ARSIP DOKUMENTASI / 2026</span>
            <h3>Catatan Pelestarian Jepara.</h3>
            <p>
              Telusuri setiap halaman. Temukan cerita di balik warisan
              yang perlu dijaga.
            </p>
          </div>

          <div className="jj-journey__archive-code">
            <span>KOLEKSI AKTIF</span>
            <strong>{activeTheme.coverCode}</strong>
          </div>
        </div>

        <div className="jj-journey__book-wrap" data-scroll-reveal>
          <div
            className="jj-journey__book-shadow"
            data-journey-parallax="0.5"
            aria-hidden="true"
          />

          <div className="jj-journey__book">
            <div className="jj-journey__book-cover-line" />

            <div className="jj-journey__book-toolbar">
              <div>
                <span className="jj-journey__book-status-dot" />
                JELAJAH JEPARA / DOCUMENTATION SERIES
              </div>

              <span>
                {THEME_CODES[activeTheme.id]} / {activeTheme.number}
              </span>
            </div>

            <div className="jj-journey__book-spread">
              <div className="jj-journey__book-page jj-journey__evidence-page">
                <div className="jj-journey__page-top">
                  <span>CATATAN LAPANGAN</span>
                  <span>{activeRecord.number} / {recordCountLabel}</span>
                </div>

                <div className="jj-journey__evidence-photo">
                  <div className="jj-journey__evidence-placeholder">
                    <span>JELAJAH JEPARA</span>
                    <small>Dokumentasi belum tersedia</small>
                  </div>

                  <AnimatePresence mode="wait">
                    {!failedImages[activeRecord.id] && (
                      <motion.img
                        key={activeRecord.id}
                        src={activeRecord.image}
                        alt={activeRecord.imageAlt || activeRecord.title}
                        initial={reducedMotion ? false : { opacity: 0, scale: 1.035 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reducedMotion ? 0.01 : 0.45 }}
                        onError={handleImageError}
                        onLoad={() => ScrollTrigger.refresh()}
                        className="jj-journey__evidence-image"
                      />
                    )}
                  </AnimatePresence>

                  <span className="jj-journey__photo-label">
                    BUKTI VISUAL / {activeRecord.number}
                  </span>

                  <div className="jj-journey__photo-caption">
                    {activeRecord.caption}
                  </div>
                </div>

                <div className="jj-journey__photo-information">
                  <div>
                    <span>DOKUMENTASI</span>
                    <strong>{activeRecord.credit}</strong>
                  </div>

                  <a
                    href={activeRecord.photoSource}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Buka sumber foto"
                  >
                    SUMBER FOTO ↗
                  </a>
                </div>

                <div className="jj-journey__evidence-description">
                  <span>TENTANG DOKUMENTASI</span>
                  <p>
                    Visual ini merupakan dokumentasi dari sumber yang
                    dicantumkan. Kondisi pada foto tidak selalu
                    menggambarkan kondisi terkini seluruh kawasan atau
                    kelompok budaya.
                  </p>
                </div>

                <div className="jj-journey__paper-stamp">
                  <span>JELAJAH</span>
                  <strong>JEPARA</strong>
                  <small>FIELD RECORD</small>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.article
                  key={activeRecord.id}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: -75, x: 12 }}
                  animate={{ opacity: 1, rotateY: 0, x: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, rotateY: 65, x: 8 }}
                  transition={{ duration: reducedMotion ? 0.01 : 0.6, ease: [0.22, 0.75, 0.25, 1] }}
                  className="jj-journey__book-page jj-journey__record-page"
                  style={{ transformOrigin: "left center" }}
                >
                  <div className="jj-journey__page-top">
                    <span>BERKAS KAJIAN / {activeTheme.number}</span>
                    <span>{activeRecord.number} / {recordCountLabel}</span>
                  </div>

                  <div className="jj-journey__record-status">
                    <span />
                    {activeRecord.status}
                  </div>

                  <span className="jj-journey__record-category">
                    {activeTheme.category}
                  </span>

                  <h3>{activeRecord.title}</h3>
                  <p className="jj-journey__record-subtitle">
                    {activeRecord.subtitle}
                  </p>

                  <div className="jj-journey__record-section">
                    <span>01 / MENGENAL OBJEK</span>
                    <p>{activeRecord.overview}</p>
                  </div>

                  <div className="jj-journey__record-section jj-journey__record-finding">
                    <span>02 / TEMUAN DOKUMENTASI</span>
                    <p>{activeRecord.finding}</p>
                  </div>

                  <div className="jj-journey__record-section jj-journey__record-threat">
                    <span>03 / TEKANAN DAN TANTANGAN</span>
                    <p>{activeRecord.pressure}</p>
                  </div>

                  <div className="jj-journey__record-action">
                    <div>
                      <span>04 / LANGKAH PELESTARIAN</span>
                      <small>{activePledges.length} dari {actionCount} dipilih</small>
                    </div>

                    <div className="jj-journey__action-track">
                      <i style={{ width: `${pledgeProgress}%` }} />
                    </div>

                    {activeRecord.actions.map((action, index) => {
                      const selected = activePledges.includes(action);

                      return (
                        <button
                          key={action}
                          type="button"
                          onClick={() => togglePledge(action)}
                          aria-pressed={selected}
                          className={selected ? "is-selected" : ""}
                        >
                          <span className="jj-journey__action-number">
                            {selected ? "✓" : `0${index + 1}`}
                          </span>
                          <span>{action}</span>
                        </button>
                      );
                    })}

                    <p className="jj-journey__action-note">
                      Pilihan ini merupakan komitmen pribadi selama
                      eksplorasi, bukan bukti bahwa tindakan telah
                      dilaksanakan.
                    </p>
                  </div>

                  <div className="jj-journey__record-references">
                    <span>SUMBER KAJIAN</span>

                    {activeRecord.references.map((reference) => (
                      <a
                        key={reference.url}
                        href={reference.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {reference.label}
                        <span>↗</span>
                      </a>
                    ))}
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>

            <div className="jj-journey__book-index">
              <div className="jj-journey__book-index-heading">
                <span>DAFTAR BERKAS</span>
                <span>{themeProgress} / {recordCount} TELAH DIPELAJARI</span>
              </div>

              <div className="jj-journey__book-index-list">
                {activeTheme.records.map((record, index) => {
                  const selected = index === activeRecordIndex;
                  const completed = readRecords.includes(record.id);

                  return (
                    <button
                      key={record.id}
                      type="button"
                      onClick={() => changeRecord(index)}
                      aria-pressed={selected}
                      className={`${selected ? "is-active" : ""} ${completed ? "is-read" : ""}`}
                    >
                      <span>{record.number}</span>
                      <strong>{record.title}</strong>
                      <small>{completed ? "DIBACA" : "BUKA"}</small>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="jj-journey__book-navigation">
              <button
                type="button"
                onClick={() => changePage(-1)}
                disabled={activeRecordIndex === 0}
              >
                <span>←</span>
                BERKAS SEBELUMNYA
              </button>

              <span>
                HALAMAN{" "}
                <strong>
                  {String(activeRecordIndex + 1).padStart(2, "0")} / {recordCountLabel}
                </strong>
              </span>

              <button
                type="button"
                onClick={() => changePage(1)}
                disabled={activeRecordIndex === recordCount - 1}
              >
                BERKAS BERIKUTNYA
                <span>→</span>
              </button>
            </div>

            <div className="jj-journey__book-bottom">
              <div>
                <span className={isRead ? "is-completed" : ""}>
                  {isRead ? "BERKAS SELESAI DIPELAJARI" : "SELESAIKAN BERKAS"}
                </span>

                <p>
                  {isRead
                    ? "Berkas ini sudah tercatat dalam progres penjelajahanmu."
                    : "Tandai setelah membaca dokumentasi dan memahami catatan pelestarian."}
                </p>
              </div>

              <button
                type="button"
                onClick={markAsRead}
                disabled={isRead}
                className={isRead ? "is-completed" : ""}
              >
                {isRead ? "✓ TELAH DIPELAJARI" : "TANDAI SELESAI"}
              </button>
            </div>
          </div>
        </div>

        <section
          data-scroll-reveal
          className="jj-journey__closing relative mt-16 overflow-hidden rounded-[28px] px-6 py-12 text-center sm:px-10 sm:py-16"
        >
          <span className="jj-journey__closing-kicker">
            CERITA JEPARA BERLANJUT BERSAMAMU
          </span>

          <h3 className="relative z-10 mx-auto mt-6 max-w-3xl font-heading text-3xl font-black leading-[1.05] tracking-[-0.06em] text-white sm:text-5xl lg:text-6xl">
            Jepara bukan hanya untuk dikunjungi.
            <span className="block text-[#F4CA7D]">
              Jepara untuk dikenang.
            </span>
          </h3>

          <p className="relative z-10 mx-auto mt-5 max-w-xl text-xs leading-7 text-white/75 sm:text-sm">
            Setiap orang memiliki cerita, pengalaman, dan pengetahuan
            tentang Jepara. Bagikan dokumentasi atau kisah lokal yang perlu
            dikenal lebih luas. Menjaga warisan juga dimulai dari berbagi cerita.
          </p>

          <div className="relative z-10 mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/komunitas" className="jj-journey__community-button">
              BERBAGI CERITA
              <span>↗</span>
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              className="jj-journey__back-button"
            >
              ↑ KEMBALI KE AWAL
            </button>
          </div>
        </section>

        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-6">
          <div>
            <p className="font-heading text-lg font-black tracking-tight text-white">
              JELAJAH JEPARA<span className="text-[#F4CA7D]">.</span>
            </p>
            <p className="mt-1 text-[9px] text-white/55">
              Jejak Terukir, Alam Bercerita.
            </p>
          </div>

          <span className="text-[8px] font-black tracking-[0.13em] text-white/55">
            DOCUMENT · UNDERSTAND · PRESERVE
          </span>
        </footer>
      </div>
    </section>
  );
}