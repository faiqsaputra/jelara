import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import LaraAnimation from "../components/mascot/LaraAnimation";
import { CULTURE_MISSIONS } from "../data/cultureQuestData";

import "./CultureQuestPage.css";
import "./CultureQuestPixelSkin.css";

export default function CultureQuestPage() {
  const [selectedMission, setSelectedMission] = useState(null);
  const [step, setStep] = useState("lobby");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isMusicOn, setIsMusicOn] = useState(false);

  const audioRef = useRef(null);

  const mission = CULTURE_MISSIONS.find(
    (item) => item.id === selectedMission
  );

  const question = mission?.questions?.[questionIndex];
  const totalQuestions = mission?.questions?.length ?? 0;

  const score = answers.filter((item) => item.correct).length;

  const progress = totalQuestions
    ? ((questionIndex + (showExplanation ? 1 : 0)) / totalQuestions) * 100
    : 0;

  /* MUSIK */
  useEffect(() => {
    const audio = new Audio("/audio/culture-quest-bgm.mp3");

    audio.loop = true;
    audio.volume = 0.22;
    audio.preload = "auto";

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.currentTime = 0;
      audioRef.current = null;
    };
  }, []);

  /* MEMULAI MISI */
  const startMission = (missionId) => {
    setSelectedMission(missionId);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setShowExplanation(false);
    setStep("intro");
  };

  /* MEMULAI TANTANGAN */
  const beginChallenge = async () => {
    setStep("playing");

    try {
      if (audioRef.current) {
        await audioRef.current.play();
        setIsMusicOn(true);
      }
    } catch (error) {
      console.warn("Musik belum dapat diputar:", error);
      setIsMusicOn(false);
    }
  };

  /* KONTROL MUSIK */
  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsMusicOn(true);
      } catch (error) {
        console.warn("Musik gagal diputar:", error);
        setIsMusicOn(false);
      }

      return;
    }

    audio.pause();
    setIsMusicOn(false);
  };

  /* MEMERIKSA JAWABAN */
  const checkAnswer = () => {
    if (selectedAnswer === null || !question || showExplanation) return;

    const correct = selectedAnswer === question.answer;

    setAnswers((previous) => [
      ...previous,
      {
        questionId: question.id,
        selected: selectedAnswer,
        correct,
      },
    ]);

    setShowExplanation(true);
  };

  /* PERTANYAAN BERIKUTNYA */
  const nextQuestion = () => {
    if (questionIndex + 1 < totalQuestions) {
      setQuestionIndex((previous) => previous + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);

      return;
    }

    setStep("result");
  };

  /* KEMBALI KE LOBBY */
  const resetToLobby = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    setIsMusicOn(false);
    setSelectedMission(null);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setShowExplanation(false);
    setStep("lobby");
  };

  return (
    <main className="culture-quest relative isolate min-h-screen overflow-x-hidden overflow-y-visible bg-[#FFF4E2] pt-24 text-[#063A4A]">
      <div className="cq-container mx-auto w-full max-w-[1280px] px-4 pb-20 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">

          {/* =================================================
              LOBBY
          ================================================= */}

          {step === "lobby" && (
            <motion.div
              key="lobby"
              className="cq-lobby flex flex-col gap-12 lg:gap-16"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >

              {/* HERO */}
              <section className="cq-hero grid grid-cols-1 items-center gap-8 py-5 sm:gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,.9fr)] lg:gap-14 lg:py-9">
                <div className="cq-hero-copy min-w-0 max-w-3xl">

                  <p className="cq-eyebrow inline-flex items-center gap-3">
                    <span className="cq-eyebrow-line shrink-0" />
                    ARSIP PETUALANGAN BUDAYA
                  </p>
                  <button
                    type="button"
                    onClick={toggleMusic}
                    className={`cq-music-toggle col-span-2 row-start-2 inline-flex items-center justify-self-end gap-2 px-3 py-2 text-[8px] font-black tracking-wider sm:col-span-1 sm:col-start-4 sm:row-start-1 sm:text-[9px] ${isMusicOn ? "is-playing" : ""}`}
                    aria-label={isMusicOn ? "Matikan musik" : "Nyalakan musik"}
                    aria-pressed={isMusicOn}
                  >
                    <span className="cq-music-indicator" aria-hidden="true">
                      {isMusicOn ? "♫" : "♪"}
                    </span>

                    <span>{isMusicOn ? "MUSIK AKTIF" : "MUSIK MATI"}</span>
                  </button>

                  <h1 className="mt-5 text-balance">
                    Kenali Jepara.
                    <span>Jaga Warisannya.</span>
                  </h1>

                  <p className="cq-hero-description mt-5 max-w-2xl">
                    Setiap sudut Jepara menyimpan cerita. Telusuri tradisi,
                    kenali karya, dan pahami kearifan masyarakat yang
                    diwariskan dari generasi ke generasi.
                  </p>

                  {/* STATISTIK */}
                  <div className="cq-hero-meta mt-7 grid grid-cols-3 gap-3 sm:gap-7">

                    <div className="flex min-w-0 flex-col gap-1">
                      <strong>{String(CULTURE_MISSIONS.length).padStart(2, "0")}</strong>
                      <span>Misi budaya</span>
                    </div>

                    <div className="flex min-w-0 flex-col gap-1">
                      <strong>
                        {String(
                          CULTURE_MISSIONS.reduce(
                            (total, item) =>
                              total + item.questions.length,
                            0
                          )
                        ).padStart(2, "0")}
                      </strong>
                      <span>Tantangan</span>
                    </div>

                    <div className="flex min-w-0 flex-col gap-1">
                      <strong>01</strong>
                      <span>Tujuan utama</span>
                    </div>

                  </div>
                </div>

                <aside className="cq-hero-guide relative isolate flex min-h-[330px] flex-col items-stretch justify-between gap-4 overflow-hidden bg-[url('/image/hero/jepara-coast-hero.png')] bg-cover bg-center bg-no-repeat p-4 sm:min-h-[390px] sm:p-6">

                  {/* Overlay background */}
                  <div className="pointer-events-none absolute inset-0 z-0 bg-[#FFF4E2]/55" />

                  <div className="cq-guide-topline relative z-10 flex w-full items-center justify-between gap-3">
                    <span>PANDUAN EKSPEDISI</span>
                    <span>01 / JEPARA</span>
                  </div>

                  <div className="cq-guide-mascot relative z-10 flex h-[190px] w-full items-center justify-center sm:h-[230px]">
                    <LaraAnimation />
                  </div>

                  <div className="cq-guide-caption relative z-10 w-full">
                    <p className="cq-guide-name">
                      Kenalan dengan LARA
                    </p>

                    <p>
                      Teman perjalananmu untuk menemukan cerita dan
                      pengetahuan lokal Jepara.
                    </p>
                  </div>

                  <div className="cq-guide-stamp pointer-events-none z-10" aria-hidden="true">
                    JEPARA<br />
                    CULTURE<br />
                    ARCHIVE
                  </div>

                </aside>
              </section>

              {/* =================================================
                  PILIHAN MISI
              ================================================= */}

              <section className="cq-mission-section scroll-mt-24 pt-2">

                <div className="cq-section-heading mb-6 flex flex-col items-start justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end">

                  <div className="min-w-0">

                    <p className="cq-eyebrow inline-flex items-center gap-3">
                      <span className="cq-eyebrow-line shrink-0" />
                      PILIH PERJALANANMU
                    </p>

                    <h2 className="mt-3">
                      Misi yang menantimu.
                    </h2>

                    <p className="cq-section-description mt-2 max-w-xl">
                      Pilih satu cerita. Temukan pengetahuan di baliknya.
                    </p>

                  </div>

                  <div className="cq-section-index hidden shrink-0 flex-col items-end gap-1 sm:flex">
                    <span>FIELD NOTES</span>
                    <strong>
                      01—{String(CULTURE_MISSIONS.length).padStart(2, "0")}
                    </strong>
                  </div>

                </div>

                {/* GRID MISSION */}
                <div className="cq-mission-grid grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                  {CULTURE_MISSIONS.map((item, index) => (
                    <motion.article
                      key={item.id}
                      className="cq-mission-card group flex h-full min-w-0 flex-col overflow-hidden"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -4 }}
                    >

                      {/* GAMBAR MISI */}
                      <div className="cq-card-image relative h-52 shrink-0 overflow-hidden sm:h-56">

                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                        />

                        <span className="cq-card-number">
                          MISSION {item.number}
                        </span>

                        <span className="cq-card-category">
                          {item.category}
                        </span>

                      </div>

                      {/* KONTEN KARTU */}
                      <div className="cq-card-content flex min-h-[205px] flex-1 flex-col p-4 sm:p-5">

                        <p className="cq-card-location">
                          {item.location}
                        </p>

                        <h3>{item.title}</h3>

                        <p className="cq-card-subtitle flex-1">
                          {item.subtitle}
                        </p>

                        {/* FOOTER KARTU */}
                        <div className="cq-card-footer mt-5 flex flex-col items-start justify-between gap-3 pt-4 sm:flex-row sm:items-center">

                          <div className="cq-card-duration flex flex-wrap items-center gap-2">
                            <span>{item.duration}</span>
                            <span className="cq-footer-divider" aria-hidden="true">
                              /
                            </span>
                            <span>{item.questions.length} tantangan</span>
                          </div>

                          <button
                            type="button"
                            onClick={() => startMission(item.id)}
                            className="cq-start-button inline-flex min-h-9 w-full shrink-0 items-center justify-center gap-2 px-3 sm:w-auto"
                          >
                            Mulai misi
                            <span aria-hidden="true">↗</span>
                          </button>

                        </div>
                      </div>

                    </motion.article>
                  ))}

                </div>
              </section>

              {/* CATATAN BUDAYA */}
              <section className="cq-bottom-note grid grid-cols-1 items-start gap-3 py-6 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center md:gap-6">

                <span className="cq-bottom-note-number">
                  CATATAN 001
                </span>

                <p>
                  “Warisan budaya tidak hanya hidup di masa lalu. Ia terus
                  hidup melalui orang-orang yang mengenal, merawat, dan
                  meneruskannya.”
                </p>

                <span className="cq-bottom-note-author md:justify-self-end">
                  JELAJAH JEPARA
                </span>

              </section>

            </motion.div>
          )}

          {/* =================================================
              INTRO MISI
          ================================================= */}

          {step === "intro" && mission && (
            <motion.section
              key="intro"
              className="cq-intro-page min-h-[70svh] py-3 sm:py-5"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >

              <button
                type="button"
                onClick={resetToLobby}
                className="cq-text-back inline-flex min-h-10 items-center gap-2 px-1 text-left text-xs font-extrabold"
              >
                <span aria-hidden="true">←</span>
                Kembali ke daftar misi
              </button>

              <div className="cq-intro-layout mt-5 grid grid-cols-1 items-start gap-7 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] lg:mt-8 lg:items-center lg:gap-12">

                {/* GAMBAR DESTINASI */}
                <div className="cq-intro-image relative h-64 min-w-0 overflow-hidden sm:h-80 lg:h-[460px]">

                  <img
                    src={mission.image}
                    alt={mission.title}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                    className="h-full w-full object-cover"
                  />

                  <span className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5">
                    FIELD DOCUMENTATION / {mission.number}
                  </span>

                </div>

                {/* DETAIL MISI */}
                <div className="cq-intro-content flex min-w-0 flex-col items-stretch">

                  <p className="cq-eyebrow">
                    MISI {mission.number} / {mission.category}
                  </p>

                  <h1 className="mt-4 text-balance">
                    {mission.title}
                  </h1>

                  <p className="cq-intro-subtitle mt-2">
                    {mission.subtitle}
                  </p>

                  <div className="cq-intro-location mt-6 flex flex-col gap-1.5 px-3 py-3">
                    <span>LOKASI PENELUSURAN</span>
                    <strong>{mission.location}</strong>
                  </div>

                  <p className="cq-introduction-text my-5">
                    {mission.introduction}
                  </p>

                  <div className="cq-learning-note p-4 sm:p-5">
                    <span>SEBELUM MEMULAI</span>
                    <p className="mt-2">
                      {mission.learning}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={beginChallenge}
                    className="cq-primary-button mt-6 inline-flex w-full items-center justify-center gap-3 sm:w-auto sm:self-start"
                  >
                    Mulai tantangan
                    <span aria-hidden="true">↗</span>
                  </button>

                </div>
              </div>

            </motion.section>
          )}

          {/* =================================================
              PERMAINAN / KUIS
          ================================================= */}

          {step === "playing" && mission && question && (
            <motion.section
              key={`question-${question.id}`}
              className="cq-playing-page mx-auto w-full max-w-4xl py-4 sm:py-8"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >

              {/* HEADER KUIS */}
              <div className="cq-playing-top flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">

                <button
                  type="button"
                  onClick={resetToLobby}
                  className="cq-text-back inline-flex min-h-10 items-center gap-2 text-xs font-extrabold"
                >
                  <span aria-hidden="true">←</span>
                  Keluar dari misi
                </button>

                <span className="inline-flex max-w-full items-center border border-[#D9B47C] bg-[#FFFAF0] px-3 py-2 text-[8px] font-black tracking-[.12em] text-[#075B75] sm:text-[9px]">
                  FIELD CHALLENGE / {mission.number}
                </span>

              </div>

              {/* PROGRESS */}
              <div className="cq-progress-area my-7 sm:my-9">

                <div className="cq-progress-label mb-3 flex items-center justify-between gap-3">
                  <span>
                    Tantangan {String(questionIndex + 1).padStart(2, "0")}
                    <small>
                      {" "}/ {String(totalQuestions).padStart(2, "0")}
                    </small>
                  </span>

                  <span>{Math.round(progress)}% SELESAI</span>
                </div>

                <div
                  className="cq-progress-track h-3 overflow-hidden"
                  role="progressbar"
                  aria-label="Progres tantangan"
                  aria-valuenow={Math.round(progress)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <motion.div
                    className="cq-progress-fill h-full"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  />
                </div>

              </div>

              {/* QUESTION CARD */}
              <div className="cq-question-card w-full p-4 sm:p-7 lg:p-9">

                <div className="cq-question-heading flex flex-col items-start justify-between gap-2 pb-4 sm:flex-row sm:items-center sm:gap-4">

                  <span>
                    {question.type === "knowledge"
                      ? "UJI PENGETAHUAN"
                      : question.type === "story"
                        ? "TELUSURI CERITA"
                        : "TANTANGAN REFLEKSI"}
                  </span>

                  <span className="max-w-full truncate sm:max-w-[48%] sm:text-right">
                    {mission.title}
                  </span>

                </div>

                <p className="cq-question-number mt-6 sm:mt-8">
                  PERTANYAAN {String(questionIndex + 1).padStart(2, "0")}
                </p>

                <h1 className="mt-2 text-balance">
                  {question.prompt}
                </h1>

                {/* PILIHAN JAWABAN */}
                <div className="cq-answer-list mt-6 grid grid-cols-1 gap-3 sm:mt-8">

                  {question.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrect = index === question.answer;

                    let stateClass = "";

                    if (showExplanation && isCorrect) {
                      stateClass = "is-correct";
                    } else if (showExplanation && isSelected && !isCorrect) {
                      stateClass = "is-wrong";
                    } else if (isSelected) {
                      stateClass = "is-selected";
                    }

                    return (
                      <button
                        type="button"
                        key={`${question.id}-${index}`}
                        disabled={showExplanation}
                        onClick={() => setSelectedAnswer(index)}
                        className={`cq-answer-option flex w-full items-center gap-3 text-left sm:gap-4 ${stateClass}`}
                      >

                        <span className="cq-answer-letter grid shrink-0 place-items-center">
                          {String.fromCharCode(65 + index)}
                        </span>

                        <span className="cq-answer-text min-w-0 flex-1">
                          {option}
                        </span>

                        {showExplanation && isCorrect && (
                          <span className="cq-answer-status shrink-0">
                            BENAR
                          </span>
                        )}

                        {showExplanation && isSelected && !isCorrect && (
                          <span className="cq-answer-status shrink-0">
                            COBA LAGI
                          </span>
                        )}

                      </button>
                    );
                  })}

                </div>

                {/* PENJELASAN */}
                {showExplanation && (
                  <motion.div
                    className="cq-explanation mt-5 p-4 sm:p-5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >

                    <span className="cq-explanation-label">
                      {selectedAnswer === question.answer
                        ? "KAMU MENEMUKAN JEJAKNYA"
                        : "MARI PAHAMI KEMBALI"}
                    </span>

                    <p className="mt-2">
                      {question.explanation}
                    </p>

                  </motion.div>
                )}

                {/* ACTION */}
                <div className="cq-question-actions mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">

                  {!showExplanation ? (
                    <button
                      type="button"
                      onClick={checkAnswer}
                      disabled={selectedAnswer === null}
                      className="cq-primary-button inline-flex w-full items-center justify-center gap-3 sm:w-auto"
                    >
                      Periksa jawaban
                      <span aria-hidden="true">↗</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={nextQuestion}
                      className="cq-primary-button inline-flex w-full items-center justify-center gap-3 sm:w-auto"
                    >
                      {questionIndex + 1 === totalQuestions
                        ? "Lihat hasil misi"
                        : "Lanjutkan perjalanan"}

                      <span aria-hidden="true">↗</span>
                    </button>
                  )}

                </div>

              </div>
            </motion.section>
          )}

          {/* =================================================
              HASIL MISI
          ================================================= */}

          {step === "result" && mission && (
            <motion.section
              key="result"
              className="cq-result-page mx-auto w-full max-w-4xl py-7 sm:py-12"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
            >

              <p className="cq-eyebrow">
                CATATAN EKSPEDISI / SELESAI
              </p>

              <h1 className="mt-4 text-balance">
                Jejak baru ditemukan.
              </h1>

              <p className="cq-result-description mt-3 max-w-2xl">
                Kamu telah menyelesaikan misi {mission.title}. Pengetahuan
                yang kamu dapatkan menjadi bagian dari perjalanan mengenal
                Jepara.
              </p>

              {/* SCORE */}
              <div className="cq-result-score mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

                <div>
                  <span>JAWABAN TEPAT</span>
                  <strong>{score}/{totalQuestions}</strong>
                </div>

                <div>
                  <span>POIN PENGETAHUAN</span>
                  <strong>{score * 100}</strong>
                </div>

              </div>

              {/* ARSIP PENGETAHUAN */}
              <div className="cq-result-archive mt-6 p-4 sm:mt-8 sm:p-6">

                <div className="cq-archive-heading flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
                  <span>ARSIP PENGETAHUAN TERBUKA</span>
                  <span>NO. {mission.number}</span>
                </div>

                <h2 className="mt-5">
                  {mission.title}
                </h2>

                <p className="mt-2">
                  {mission.learning}
                </p>

                {/* SUMBER REFERENSI */}
                <div className="cq-source-list mt-6 grid grid-cols-1 gap-3 border-t border-[#D8C6A7] pt-5">

                  <span>REFERENSI PENGETAHUAN</span>

                  {mission.sources.map((source) => (
                    <a
                      key={source.url}
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="min-w-0">
                        {source.label}
                      </span>

                      <span aria-hidden="true" className="shrink-0">
                        ↗
                      </span>
                    </a>
                  ))}

                </div>
              </div>

              {/* RESULT ACTION */}
              <div className="cq-result-actions mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">

                <button
                  type="button"
                  onClick={resetToLobby}
                  className="cq-secondary-button inline-flex w-full items-center justify-center gap-3 sm:w-auto"
                >
                  <span aria-hidden="true">←</span>
                  Pilih misi lain
                </button>

                <button
                  type="button"
                  onClick={() => startMission(mission.id)}
                  className="cq-primary-button inline-flex w-full items-center justify-center gap-3 sm:w-auto"
                >
                  Ulangi misi
                  <span aria-hidden="true">↗</span>
                </button>

              </div>
            </motion.section>
          )}

        </AnimatePresence>
      </div>
    </main>
  );
}