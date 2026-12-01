import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  Compass,
  ExternalLink,
  Leaf,
  MapPin,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  Utensils,
  X,
} from "lucide-react";

import { getLaraResponse } from "../../services/getLaraResponse";
import "./lara-guide.css";

// Pertanyaan yang bisa langsung dipilih pengguna.

const QUICK_QUESTIONS = [
  {
    id: "destinasi",
    label: "Wisata Jepara",
    icon: Compass,
    question: "Rekomendasikan tempat wisata menarik di Jepara.",
  },
  {
    id: "hayati",
    label: "Flora & Fauna",
    icon: Leaf,
    question: "Apa flora dan fauna khas Jepara?",
  },
  {
    id: "kuliner",
    label: "Kuliner",
    icon: Utensils,
    question: "Apa saja kuliner khas Jepara?",
  },
  {
    id: "warisan",
    label: "Budaya",
    icon: Sparkles,
    question: "Ceritakan seni dan budaya Jepara.",
  },
];

const SECTION_LABELS = {
  beranda: "Beranda",
  jelajah: "Jelajah Destinasi",
  warisan: "Warisan Jepara",
  jejak: "Jejak Jepara",
};

const WELCOME_MESSAGE = {
  id: "welcome",
  role: "assistant",
  content:
    "Halo, Penjelajah! Aku LARA, teman perjalananmu menjelajahi Jepara. 🦅\n\nAku siap membantumu mengenal destinasi, sejarah, budaya, kerajinan, kuliner, hingga kekayaan alam Jepara.\n\nAda cerita apa yang ingin kamu temukan hari ini?",
  suggestions: [],
};

const MAX_MESSAGES = 100;

const FALLBACK_MESSAGE =
  "Maaf, aku belum menemukan informasi yang cukup untuk memastikan jawaban tersebut.\n\nAku tidak ingin memberikan informasi yang keliru. Coba tanyakan hal lain seputar Jepara, ya!";

// Utilitas pesan.

function createMessageId(prefix = "message") {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function normalizeText(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:]+$/g, "")
    .replace(/\s+/g, " ");
}

// Respons percakapan sederhana, tidak perlu mencari ke Knowledge Base.

function getLocalResponse(question) {
  const text = normalizeText(question);

  const greetingPattern =
    /^(hai|halo|hello|hi|hey|hy|assalamualaikum|assalamu alaikum|pagi|selamat pagi|siang|selamat siang|sore|selamat sore|malam|selamat malam)( lara)?$/i;

  if (greetingPattern.test(text)) {
    return {
      type: "greeting",
      title: "Hai, Penjelajah!",
      answer:
        "Hai juga! 👋 Senang bertemu denganmu.\n\nAku LARA, pemandu digital JELAJAH JEPARA. Aku siap menemanimu menemukan tempat menarik, kuliner khas, cerita budaya, dan kekayaan alam Jepara.\n\nHari ini kamu ingin menjelajahi apa?",
      suggestions: QUICK_QUESTIONS.map((item) => item.question),
      sources: [],
    };
  }

  if (/^(apa kabar|gimana kabar|bagaimana kabar|apa kabarmu)( lara)?$/i.test(text)) {
    return {
      type: "greeting",
      title: "Aku baik, terima kasih!",
      answer:
        "Aku baik dan siap menemanimu menjelajahi Jepara! 🦅\n\nBagaimana denganmu? Sudah siap menemukan cerita baru hari ini?",
      suggestions: [
        "Rekomendasikan tempat wisata menarik di Jepara.",
        "Apa saja kuliner khas Jepara?",
      ],
      sources: [],
    };
  }

  if (/^(makasih|makasih ya|terima kasih|terima kasih ya|thanks|thank you)( lara)?$/i.test(text)) {
    return {
      type: "conversation",
      answer:
        "Sama-sama! Senang bisa menemanimu. 😊\n\nJangan ragu untuk bertanya lagi. Masih banyak cerita Jepara yang bisa kita jelajahi bersama!",
      suggestions: [
        "Rekomendasikan tempat wisata menarik di Jepara.",
        "Ceritakan seni dan budaya Jepara.",
      ],
      sources: [],
    };
  }

  return null;
}

// Respons alternatif ketika informasi tidak ditemukan.

function createFallbackResponse(result) {
  const suggestions =
    Array.isArray(result?.suggestions) && result.suggestions.length > 0
      ? result.suggestions
      : QUICK_QUESTIONS.map((item) => item.question);

  return {
    id: createMessageId("lara"),
    role: "assistant",
    content:
      typeof result?.answer === "string" && result.answer.trim()
        ? result.answer
        : FALLBACK_MESSAGE,
    title: result?.title || null,
    sources: Array.isArray(result?.sources) ? result.sources : [],
    action: result?.action || null,
    suggestions,
    responseType: "fallback",
  };
}

// Avatar LARA.

function LaraAvatar({ size = "normal", reducedMotion = false }) {
  const [frame, setFrame] = useState(1);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    if (reducedMotion || imageFailed) return undefined;

    const timer = window.setInterval(() => {
      setFrame((current) => (current % 8) + 1);
    }, 170);

    return () => window.clearInterval(timer);
  }, [reducedMotion, imageFailed]);

  return (
    <span className={`jj-lara__avatar jj-lara__avatar--${size}`}>
      {imageFailed ? (
        <Compass size={size === "large" ? 31 : 20} />
      ) : (
        <img
          src={`/images/rowing/frame-${String(frame).padStart(2, "0")}.png`}
          alt="LARA, pemandu virtual Jepara"
          draggable="false"
          onError={() => setImageFailed(true)}
        />
      )}
    </span>
  );
}

// Kartu pertanyaan cepat.

function QuickQuestion({ item, onClick }) {
  const Icon = item.icon;

  return (
    <button
      type="button"
      className="jj-lara__quick-card"
      onClick={() => onClick(item.question)}
    >
      <span className="jj-lara__quick-icon">
        <Icon size={16} />
      </span>

      <span>{item.label}</span>

      <ArrowUpRight size={14} className="jj-lara__quick-arrow" />
    </button>
  );
}

// Daftar sumber informasi.

function LaraSources({ sources = [] }) {
  const validSources = sources.filter(
    (source) => source?.url && source?.title,
  );

  if (!validSources.length) return null;

  return (
    <div className="jj-lara__sources">
      <div className="jj-lara__sources-heading">
        <BookOpen size={13} />
        <span>SUMBER INFORMASI</span>
      </div>

      <div className="jj-lara__sources-list">
        {validSources.map((source, index) => (
          <a
            key={source.id || `${source.url}-${index}`}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="jj-lara__source-item"
          >
            <span className="jj-lara__source-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <span className="jj-lara__source-info">
              <strong>{source.title}</strong>
              <small>{source.publisher || "Sumber informasi"}</small>
            </span>

            <ExternalLink size={13} />
          </a>
        ))}
      </div>
    </div>
  );
}

// Tampilan pesan.

function MessageBubble({
  message,
  onSuggestion,
  onNavigate,
  reducedMotion,
}) {
  const isAssistant = message.role === "assistant";

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0.01 : 0.25 }}
      className={`jj-lara__message-row ${isAssistant ? "is-assistant" : "is-user"}`}
    >
      {isAssistant && (
        <LaraAvatar size="small" reducedMotion={reducedMotion} />
      )}

      <div className="jj-lara__message-content">
        {message.title && (
          <span className="jj-lara__message-title">
            {message.title}
          </span>
        )}

        <div className="jj-lara__bubble">
          {message.content}
        </div>

        {message.action?.target && (
          <button
            type="button"
            className="jj-lara__action"
            onClick={() => onNavigate(message.action.target)}
          >
            <MapPin size={14} />
            {message.action.label}
            <ArrowUpRight size={14} />
          </button>
        )}

        {isAssistant && (
          <LaraSources sources={message.sources} />
        )}

        {message.suggestions?.length > 0 && (
          <div className="jj-lara__suggestions">
            {message.suggestions.map((suggestion, index) => (
              <button
                key={`${message.id}-suggestion-${index}`}
                type="button"
                onClick={() => onSuggestion(suggestion)}
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// Indikator ketika LARA sedang memproses pesan.

function TypingIndicator({ reducedMotion }) {
  return (
    <div className="jj-lara__message-row is-assistant">
      <LaraAvatar size="small" reducedMotion={reducedMotion} />

      <div className="jj-lara__typing">
        <span />
        <span />
        <span />
        <small>LARA sedang mencari informasi</small>
      </div>
    </div>
  );
}

// Header percakapan.

function LaraHeader({ onReset, onClose, reducedMotion }) {
  return (
    <>
      <header className="jj-lara__header">
        <div className="jj-lara__identity">
          <div className="jj-lara__header-avatar">
            <LaraAvatar size="header" reducedMotion={reducedMotion} />
            <span className="jj-lara__online-dot" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2>LARA</h2>

              <span className="jj-lara__status">
                Pemandu Jepara
              </span>
            </div>

            <p>Teman perjalananmu menemukan cerita.</p>
          </div>
        </div>

        <div className="jj-lara__header-actions">
          <button
            type="button"
            onClick={onReset}
            aria-label="Mulai percakapan baru"
            title="Percakapan baru"
          >
            <RotateCcw size={16} />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup LARA"
            title="Tutup"
          >
            <X size={19} />
          </button>
        </div>
      </header>

      <div className="jj-lara__subheader">
        <span>
          <Sparkles size={14} />
          SENANG MENEMANIMU MENJELAJAH
        </span>

        <span className="jj-lara__knowledge-badge">
          KNOWLEDGE BASE
        </span>
      </div>
    </>
  );
}

// Komponen utama LARA.

export default function LaraGuide() {
  const navigate = useNavigate();
  const location = useLocation();
  const reducedMotion = Boolean(useReducedMotion());

  const [isOpen, setIsOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(true);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);

  const conversationRef = useRef(null);
  const inputRef = useRef(null);

  // Mencegah permintaan ganda dan respons lama masuk ke percakapan baru.
  const isSendingRef = useRef(false);
  const requestIdRef = useRef(0);

  // Menghilangkan bubble sapaan otomatis.

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowGreeting(false);
    }, 8500);

    return () => window.clearTimeout(timer);
  }, []);

  // Menggulir isi percakapan tanpa menggeser halaman utama.

  useEffect(() => {
    if (!isOpen) return;

    const conversation = conversationRef.current;

    if (!conversation) return;

    conversation.scrollTo({
      top: conversation.scrollHeight,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [messages, isTyping, isOpen, reducedMotion]);

  // Fokus otomatis ke kolom pesan.

  useEffect(() => {
    if (!isOpen) return undefined;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 250);

    return () => window.clearTimeout(timer);
  }, [isOpen]);

  // Menutup panel dengan tombol Escape.

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Mengabaikan respons yang masih berjalan ketika komponen dilepas.

  useEffect(() => {
    return () => {
      requestIdRef.current += 1;
      isSendingRef.current = false;
    };
  }, []);

  // Navigasi menuju bagian website.

  const handleNavigate = useCallback(
    (target) => {
      if (!Object.hasOwn(SECTION_LABELS, target)) return;

      setIsOpen(false);

      navigate({
        pathname: "/",
        hash: `#${target}`,
      });

      if (location.pathname === "/") {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            document.getElementById(target)?.scrollIntoView({
              behavior: reducedMotion ? "auto" : "smooth",
              block: "start",
            });
          });
        });
      }
    },
    [navigate, location.pathname, reducedMotion],
  );

  // Memulai percakapan baru.

  const handleReset = useCallback(() => {
    requestIdRef.current += 1;
    isSendingRef.current = false;

    setMessages([WELCOME_MESSAGE]);
    setInput("");
    setIsTyping(false);
  }, []);

  // Mengirim dan memproses pesan.

  const handleSend = useCallback(
    async (value = input) => {
      const question = value.trim();

      if (!question || isSendingRef.current) return;

      isSendingRef.current = true;

      const currentRequestId = ++requestIdRef.current;

      setShowGreeting(false);
      setInput("");
      setIsTyping(true);

      const userMessage = {
        id: createMessageId("user"),
        role: "user",
        content: question,
      };

      setMessages((current) => (
        [...current, userMessage].slice(-MAX_MESSAGES)
      ));

      try {
        // Memberi jeda singkat agar indikator mengetik terlihat.
        await new Promise((resolve) => {
          window.setTimeout(resolve, reducedMotion ? 80 : 450);
        });

        if (currentRequestId !== requestIdRef.current) return;

        // Cek sapaan sebelum menggunakan Knowledge Base.
        let result = getLocalResponse(question);

        // Pertanyaan lainnya diproses oleh sistem pengetahuan LARA.
        if (!result) {
          const rawResult = await getLaraResponse(question);

          result =
            typeof rawResult === "string"
              ? { answer: rawResult }
              : rawResult ?? {};

          // Periksa apakah jawaban berasal dari fallback.
          if (
            result.type === "fallback" ||
            !result.answer ||
            !String(result.answer).trim()
          ) {
            result = createFallbackResponse(result);
          }
        }

        if (currentRequestId !== requestIdRef.current) return;

        const assistantMessage = {
          id: createMessageId("lara"),
          role: "assistant",
          content: result.answer,
          title: result.title || null,
          sources: Array.isArray(result.sources) ? result.sources : [],
          action: result.action || null,
          suggestions: Array.isArray(result.suggestions)
            ? result.suggestions
            : [],
          responseType: result.type || "knowledge",
        };

        setMessages((current) => (
          [...current, assistantMessage].slice(-MAX_MESSAGES)
        ));
      } catch (error) {
        console.error("LARA response error:", error);

        if (currentRequestId !== requestIdRef.current) return;

        setMessages((current) => [
          ...current,
          {
            id: createMessageId("lara-error"),
            role: "assistant",
            title: "Sepertinya ada gangguan.",
            content:
              "Maaf, aku sedang mengalami kendala saat mencari informasi. Coba kirim pertanyaanmu sekali lagi, ya!",
            sources: [],
            suggestions: [
              "Apa saja kuliner khas Jepara?",
              "Ceritakan sejarah Jepara.",
            ],
            responseType: "error",
          },
        ].slice(-MAX_MESSAGES));
      } finally {
        if (currentRequestId === requestIdRef.current) {
          setIsTyping(false);
          isSendingRef.current = false;
        }
      }
    },
    [input, reducedMotion],
  );

  // Pengiriman melalui formulir.

  const handleSubmit = (event) => {
    event.preventDefault();
    handleSend();
  };

  // Membuka dan menutup LARA.

  const toggleGuide = () => {
    setIsOpen((current) => !current);
    setShowGreeting(false);
  };

  return (
    <div className="jj-lara">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            key="lara-panel"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 25, scale: 0.94 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.96 }
            }
            transition={{
              duration: reducedMotion ? 0.01 : 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="jj-lara__panel"
            aria-label="Percakapan dengan LARA"
          >
            <LaraHeader
              onReset={handleReset}
              onClose={() => setIsOpen(false)}
              reducedMotion={reducedMotion}
            />

            <div
              ref={conversationRef}
              className="jj-lara__conversation"
              aria-live="polite"
              aria-relevant="additions"
            >
              <div className="jj-lara__date">
                PERCAKAPAN DENGAN LARA
              </div>

              {messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  onSuggestion={handleSend}
                  onNavigate={handleNavigate}
                  reducedMotion={reducedMotion}
                />
              ))}

              {messages.length === 1 && (
                <div className="jj-lara__quick-area">
                  <span className="jj-lara__quick-heading">
                    COBA TANYAKAN
                  </span>

                  <div className="jj-lara__quick-grid">
                    {QUICK_QUESTIONS.map((item) => (
                      <QuickQuestion
                        key={item.id}
                        item={item}
                        onClick={handleSend}
                      />
                    ))}
                  </div>
                </div>
              )}

              {isTyping && (
                <TypingIndicator reducedMotion={reducedMotion} />
              )}
            </div>

            <form
              className="jj-lara__composer"
              onSubmit={handleSubmit}
            >
              <div className="jj-lara__input-wrap">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Tanyakan sesuatu tentang Jepara..."
                  maxLength={500}
                  disabled={isTyping}
                  aria-label="Tulis pesan untuk LARA"
                />

                <motion.button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  whileTap={reducedMotion ? undefined : { scale: 0.9 }}
                  aria-label="Kirim pesan"
                >
                  <Send size={17} />
                </motion.button>
              </div>

              <div className="jj-lara__composer-footer">
                <span>
                  <MessageCircle size={12} />
                  Pemandu digital JELAJAH JEPARA
                </span>

                <span>{input.length}/500</span>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isOpen && showGreeting && (
          <motion.button
            type="button"
            initial={{ opacity: 0, x: 18, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12, scale: 0.95 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.35 }}
            className="jj-lara__greeting"
            onClick={() => {
              setIsOpen(true);
              setShowGreeting(false);
            }}
          >
            <span className="jj-lara__greeting-sparkle">
              <Sparkles size={13} />
            </span>

            <span>
              <strong>Halo, aku LARA!</strong>
              <small>Temukan cerita menarik di Jepara.</small>
            </span>

            <ArrowUpRight size={17} />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        className={`jj-lara__launcher ${isOpen ? "is-open" : ""}`}
        onClick={toggleGuide}
        whileHover={reducedMotion ? undefined : { y: -4, scale: 1.04 }}
        whileTap={reducedMotion ? undefined : { scale: 0.92 }}
        aria-label={isOpen ? "Tutup LARA" : "Buka asisten virtual LARA"}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <X size={25} />
        ) : (
          <>
            <span className="jj-lara__launcher-ring" />
            <LaraAvatar size="large" reducedMotion={reducedMotion} />
            <span className="jj-lara__launcher-status" />
          </>
        )}
      </motion.button>
    </div>
  );
}