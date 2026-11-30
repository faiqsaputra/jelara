import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import LaraAnimation from "../components/mascot/LaraAnimation";
import { CULTURE_MISSIONS } from "../data/cultureQuestData";
import "./CultureQuestPage.css";


export default function CultureQuestPage() {
  const [selectedMission, setSelectedMission] = useState(null);
  const [step, setStep] = useState("lobby");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [showExplanation, setShowExplanation] = useState(false);

  const mission = CULTURE_MISSIONS.find(
    (item) => item.id === selectedMission
  );

  const question = mission?.questions[questionIndex];
  const totalQuestions = mission?.questions.length ?? 0;
  const score = answers.filter((item) => item.correct).length;

  const progress = totalQuestions
    ? ((questionIndex + (showExplanation ? 1 : 0)) / totalQuestions) * 100
    : 0;

  const startMission = (missionId) => {
    setSelectedMission(missionId);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setShowExplanation(false);
    setStep("intro");
  };
  
  const audioRef = useRef(null);
  const [isMusicOn, setIsMusicOn] = useState(false);

  useEffect(() => {
    const audio = new Audio("/audio/culture-quest-bgm.mp3");

    audio.loop = true;
    audio.volume = 0.22;

    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.currentTime = 0;
      audioRef.current = null;
    };
  }, []);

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
    } else {
      audio.pause();
      setIsMusicOn(false);
    }
  };
  const checkAnswer = () => {
    if (selectedAnswer === null || !question) return;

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


  const nextQuestion = () => {
    if (questionIndex + 1 < totalQuestions) {
      setQuestionIndex((previous) => previous + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setStep("result");
    }
  };

  const resetToLobby = () => {
    setSelectedMission(null);
    setQuestionIndex(0);
    setSelectedAnswer(null);
    setAnswers([]);
    setShowExplanation(false);
    setStep("lobby");
  };

  return (
    <main className="culture-quest">
      <header className="cq-header">
        <Link to="/" className="cq-back-home">
          <span className="cq-back-arrow">←</span>
          <span>Kembali ke Jelajah Jepara</span>
        </Link>

        <Link to="/" className="cq-brand">
          <span className="cq-brand-mark">J</span>
          <span>
            JELAJAH
            <small>JEPARA</small>
          </span>
        </Link>

        <div className="cq-header-label">CULTURE QUEST</div>
        <button
          type="button"
          onClick={toggleMusic}
          className={`cq-music-toggle ${isMusicOn ? "is-playing" : ""}`}
          aria-label={isMusicOn ? "Matikan musik" : "Nyalakan musik"}
        >
          <span className="cq-music-indicator">
            {isMusicOn ? "♫" : "♪"}
          </span>
          <span>{isMusicOn ? "MUSIK AKTIF" : "MUSIK MATI"}</span>
        </button>
      </header>

      <div className="cq-container">
        <AnimatePresence mode="wait">
          {step === "lobby" && (
            <motion.div
              key="lobby"
              className="cq-lobby"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              <section className="cq-hero">
                <div className="cq-hero-copy">
                  <p className="cq-eyebrow">
                    <span className="cq-eyebrow-line" />
                    ARSIP PETUALANGAN BUDAYA
                  </p>

                  <h1>
                    Kenali Jepara.
                    <span>Jaga Warisannya.</span>
                  </h1>

                  <p className="cq-hero-description">
                    Setiap sudut Jepara menyimpan cerita. Telusuri tradisi,
                    kenali karya, dan pahami kearifan masyarakat yang
                    diwariskan dari generasi ke generasi.
                  </p>

                  <div className="cq-hero-meta">
                    <div>
                      <strong>03</strong>
                      <span>Misi budaya</span>
                    </div>
                    <div>
                      <strong>09</strong>
                      <span>Tantangan</span>
                    </div>
                    <div>
                      <strong>01</strong>
                      <span>Tujuan utama</span>
                    </div>
                  </div>
                </div>

                <div className="cq-hero-guide">
                  <div className="cq-guide-topline">
                    <span>PANDUAN EKSPEDISI</span>
                    <span>01 / JEPARA</span>
                  </div>

                  <div className="cq-guide-mascot">
                    <LaraAnimation />
                  </div>

                  <div className="cq-guide-caption">
                    <p className="cq-guide-name">Kenalan dengan LARA</p>
                    <p>
                      Teman perjalananmu untuk menemukan cerita dan
                      pengetahuan lokal Jepara.
                    </p>
                  </div>

                  <div className="cq-guide-stamp">JEPARA<br />CULTURE<br />ARCHIVE</div>
                </div>
              </section>

              <section className="cq-mission-section">
                <div className="cq-section-heading">
                  <div>
                    <p className="cq-eyebrow">
                      <span className="cq-eyebrow-line" />
                      PILIH PERJALANANMU
                    </p>
                    <h2>Misi yang menantimu.</h2>
                    <p className="cq-section-description">
                      Pilih satu cerita. Temukan pengetahuan di baliknya.
                    </p>
                  </div>

                  <div className="cq-section-index">
                    <span>FIELD NOTES</span>
                    <strong>01—03</strong>
                  </div>
                </div>

                <div className="cq-mission-grid">
                  {CULTURE_MISSIONS.map((item, index) => (
                    <motion.article
                      key={item.id}
                      className="cq-mission-card"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -5 }}
                    >
                      <div className="cq-card-image">
                        <img
                          src={item.image}
                          alt={item.title}
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                        <span className="cq-card-number">
                          MISSION {item.number}
                        </span>
                        <span className="cq-card-category">
                          {item.category}
                        </span>
                      </div>

                      <div className="cq-card-content">
                        <p className="cq-card-location">{item.location}</p>
                        <h3>{item.title}</h3>
                        <p className="cq-card-subtitle">{item.subtitle}</p>

                        <div className="cq-card-footer">
                          <div className="cq-card-duration">
                            <span>{item.duration}</span>
                            <span className="cq-footer-divider">/</span>
                            <span>{item.questions.length} tantangan</span>
                          </div>

                          <button
                            type="button"
                            onClick={() => startMission(item.id)}
                            className="cq-start-button"
                          >
                            Mulai misi <span>↗</span>
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </section>

              <section className="cq-bottom-note">
                <span className="cq-bottom-note-number">CATATAN 001</span>
                <p>
                  “Warisan budaya tidak hanya hidup di masa lalu. Ia terus
                  hidup melalui orang-orang yang mengenal, merawat, dan
                  meneruskannya.”
                </p>
                <span className="cq-bottom-note-author">JELAJAH JEPARA</span>
              </section>
            </motion.div>
          )}

          {step === "intro" && mission && (
            <motion.section
              key="intro"
              className="cq-intro-page"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              <button
                type="button"
                onClick={resetToLobby}
                className="cq-text-back"
              >
                ← Kembali ke daftar misi
              </button>

              <div className="cq-intro-layout">
                <div className="cq-intro-image">
                  <img
                    src={mission.image}
                    alt={mission.title}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                  <span>FIELD DOCUMENTATION / {mission.number}</span>
                </div>

                <div className="cq-intro-content">
                  <p className="cq-eyebrow">
                    MISI {mission.number} / {mission.category}
                  </p>

                  <h1>{mission.title}</h1>
                  <p className="cq-intro-subtitle">{mission.subtitle}</p>

                  <div className="cq-intro-location">
                    <span>LOKASI PENELUSURAN</span>
                    <strong>{mission.location}</strong>
                  </div>

                  <p className="cq-introduction-text">
                    {mission.introduction}
                  </p>

                  <div className="cq-learning-note">
                    <span>SEBELUM MEMULAI</span>
                    <p>{mission.learning}</p>
                  </div>

                  <button
                    type="button"
                    onClick={beginChallenge}
                    className="cq-primary-button"
                  >
                    Mulai tantangan <span>↗</span>
                  </button>
                </div>
              </div>
            </motion.section>
          )}

          {step === "playing" && mission && question && (
            <motion.section
              key={`question-${question.id}`}
              className="cq-playing-page"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="cq-playing-top">
                <button
                  type="button"
                  onClick={resetToLobby}
                  className="cq-text-back"
                >
                  ← Keluar dari misi
                </button>

                <span>FIELD CHALLENGE / {mission.number}</span>
              </div>

              <div className="cq-progress-area">
                <div className="cq-progress-label">
                  <span>
                    Tantangan {String(questionIndex + 1).padStart(2, "0")}
                    <small> / {String(totalQuestions).padStart(2, "0")}</small>
                  </span>
                  <span>{Math.round(progress)}% SELESAI</span>
                </div>

                <div className="cq-progress-track">
                  <motion.div
                    className="cq-progress-fill"
                    animate={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="cq-question-card">
                <div className="cq-question-heading">
                  <span>
                    {question.type === "knowledge"
                      ? "UJI PENGETAHUAN"
                      : question.type === "story"
                        ? "TELUSURI CERITA"
                        : "TANTANGAN REFLEKSI"}
                  </span>
                  <span>{mission.title}</span>
                </div>

                <p className="cq-question-number">
                  PERTANYAAN {String(questionIndex + 1).padStart(2, "0")}
                </p>

                <h1>{question.prompt}</h1>

                <div className="cq-answer-list">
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
                        key={index}
                        disabled={showExplanation}
                        onClick={() => setSelectedAnswer(index)}
                        className={`cq-answer-option ${stateClass}`}
                      >
                        <span className="cq-answer-letter">
                          {String.fromCharCode(65 + index)}
                        </span>
                        <span className="cq-answer-text">{option}</span>
                        {showExplanation && isCorrect && (
                          <span className="cq-answer-status">BENAR</span>
                        )}
                        {showExplanation && isSelected && !isCorrect && (
                          <span className="cq-answer-status">COBA LAGI</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {showExplanation && (
                  <motion.div
                    className="cq-explanation"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <span className="cq-explanation-label">
                      {selectedAnswer === question.answer
                        ? "KAMU MENEMUKAN JEJAKNYA"
                        : "MARI PAHAMI KEMBALI"}
                    </span>
                    <p>{question.explanation}</p>
                  </motion.div>
                )}

                <div className="cq-question-actions">
                  {!showExplanation ? (
                    <button
                      type="button"
                      onClick={checkAnswer}
                      disabled={selectedAnswer === null}
                      className="cq-primary-button"
                    >
                      Periksa jawaban <span>↗</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={nextQuestion}
                      className="cq-primary-button"
                    >
                      {questionIndex + 1 === totalQuestions
                        ? "Lihat hasil misi"
                        : "Lanjutkan perjalanan"}
                      <span>↗</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.section>
          )}

          {step === "result" && mission && (
            <motion.section
              key="result"
              className="cq-result-page"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p className="cq-eyebrow">CATATAN EKSPEDISI / SELESAI</p>
              <h1>Jejak baru ditemukan.</h1>
              <p className="cq-result-description">
                Kamu telah menyelesaikan misi {mission.title}. Pengetahuan
                yang kamu dapatkan menjadi bagian dari perjalanan mengenal
                Jepara.
              </p>

              <div className="cq-result-score">
                <div>
                  <span>JAWABAN TEPAT</span>
                  <strong>{score}/{totalQuestions}</strong>
                </div>
                <div>
                  <span>POIN PENGETAHUAN</span>
                  <strong>{score * 100}</strong>
                </div>
              </div>

              <div className="cq-result-archive">
                <div className="cq-archive-heading">
                  <span>ARSIP PENGETAHUAN TERBUKA</span>
                  <span>NO. {mission.number}</span>
                </div>

                <h2>{mission.title}</h2>
                <p>{mission.learning}</p>

                <div className="cq-source-list">
                  <span>REFERENSI PENGETAHUAN</span>
                  {mission.sources.map((source) => (
                    <a
                      key={source.url}
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {source.label} <span>↗</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="cq-result-actions">
                <button
                  type="button"
                  onClick={resetToLobby}
                  className="cq-secondary-button"
                >
                  ← Pilih misi lain
                </button>

                <button
                  type="button"
                  onClick={() => startMission(mission.id)}
                  className="cq-primary-button"
                >
                  Ulangi misi <span>↗</span>
                </button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}