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

import { getLaraResponse } from "../../services/lara/getLaraResponse";
import "./lara-guide.css";

/* =========================================
   KONFIGURASI LARA
========================================= */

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

/* =========================================
   HELPER
========================================= */

function createMessageId(prefix = "message") {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/* =========================================
   LARA AVATAR
========================================= */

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

/* =========================================
   QUICK QUESTION
========================================= */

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

/* =========================================
   SUMBER INFORMASI
========================================= */

function LaraSources({ sources = [] }) {
  if (!sources.length) return null;

  return (
    <div className="jj-lara__sources">
      <div className="jj-lara__sources-heading">
        <BookOpen size={13} />
        <span>SUMBER INFORMASI</span>
      </div>

      <div className="jj-lara__sources-list">
        {sources.map((source, index) => (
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
              <small>{source.publisher}</small>
            </span>

            <ExternalLink size={13} />
          </a>
        ))}
      </div>
    </div>
  );
}

/* =========================================
   MESSAGE BUBBLE
========================================= */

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

        {message.action && (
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
            {message.suggestions.map((suggestion) => (
              <button
                key={suggestion}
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

/* =========================================
   TYPING INDICATOR
========================================= */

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

/* =========================================
   HEADER CHAT
========================================= */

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

/* =========================================
   LARA GUIDE
========================================= */

export default function LaraGuide() {
  const navigate = useNavigate();
  const location = useLocation();
  const reducedMotion = Boolean(useReducedMotion());

  const [isOpen, setIsOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(true);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const responseTimerRef = useRef(null);

  /* ---------------------------------------
     GREETING
  --------------------------------------- */

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowGreeting(false);
    }, 8500);

    return () => window.clearTimeout(timer);
  }, []);

  /* ---------------------------------------
     AUTO SCROLL
  --------------------------------------- */

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "end",
    });
  }, [messages, isTyping, reducedMotion]);

  /* ---------------------------------------
     AUTO FOCUS
  --------------------------------------- */

  useEffect(() => {
    if (!isOpen) return undefined;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 250);

    return () => window.clearTimeout(timer);
  }, [isOpen]);

  /* ---------------------------------------
     KEYBOARD
  --------------------------------------- */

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

  /* ---------------------------------------
     CLEANUP
  --------------------------------------- */

  useEffect(() => {
    return () => {
      if (responseTimerRef.current) {
        window.clearTimeout(responseTimerRef.current);
      }
    };
  }, []);

  /* ---------------------------------------
     NAVIGASI SECTION
  --------------------------------------- */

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

  /* ---------------------------------------
     RESET CHAT
  --------------------------------------- */

  const handleReset = useCallback(() => {
    if (responseTimerRef.current) {
      window.clearTimeout(responseTimerRef.current);
    }

    setMessages([WELCOME_MESSAGE]);
    setInput("");
    setIsTyping(false);
  }, []);

  /* ---------------------------------------
     SEND MESSAGE
  --------------------------------------- */

  const handleSend = useCallback(
    (value = input) => {
      const question = value.trim();

      if (!question || isTyping) return;

      setShowGreeting(false);

      const userMessage = {
        id: createMessageId("user"),
        role: "user",
        content: question,
      };

      setMessages((current) => [
        ...current.slice(-(MAX_MESSAGES - 2)),
        userMessage,
      ]);

      setInput("");
      setIsTyping(true);

      if (responseTimerRef.current) {
        window.clearTimeout(responseTimerRef.current);
      }

      responseTimerRef.current = window.setTimeout(() => {
        try {
          const result = getLaraResponse(question);

          const assistantMessage = {
            id: createMessageId("lara"),
            role: "assistant",
            content:
              result?.answer ||
              "Maaf, aku belum menemukan informasi yang cukup untuk menjawab pertanyaan tersebut.",
            title: result?.title || null,
            sources: result?.sources || [],
            action: result?.action || null,
            suggestions: result?.suggestions || [],
            responseType: result?.type || "fallback",
          };

          setMessages((current) => [
            ...current.slice(-(MAX_MESSAGES - 2)),
            assistantMessage,
          ]);
        } catch (error) {
          console.error("LARA response error:", error);

          setMessages((current) => [
            ...current,
            {
              id: createMessageId("lara-error"),
              role: "assistant",
              content:
                "Maaf, sepertinya aku sedang mengalami gangguan saat mencari informasi. Coba kirim pertanyaanmu sekali lagi, ya!",
              sources: [],
              suggestions: [
                "Apa saja kuliner khas Jepara?",
                "Ceritakan sejarah Jepara.",
              ],
              responseType: "error",
            },
          ]);
        } finally {
          setIsTyping(false);
          responseTimerRef.current = null;
        }
      }, reducedMotion ? 100 : 550);
    },
    [input, isTyping, reducedMotion],
  );

  /* ---------------------------------------
     FORM SUBMIT
  --------------------------------------- */

  const handleSubmit = (event) => {
    event.preventDefault();
    handleSend();
  };

  /* ---------------------------------------
     OPEN / CLOSE
  --------------------------------------- */

  const toggleGuide = () => {
    setIsOpen((current) => !current);
    setShowGreeting(false);
  };

  return (
    <div className="jj-lara">
      {/* CHAT PANEL */}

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
            aria-live="polite"
          >
            <LaraHeader
              onReset={handleReset}
              onClose={() => setIsOpen(false)}
              reducedMotion={reducedMotion}
            />

            {/* CONVERSATION */}

            <div className="jj-lara__conversation">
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

              {/* QUICK QUESTIONS */}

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

              <div ref={messagesEndRef} />
            </div>

            {/* MESSAGE COMPOSER */}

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

      {/* GREETING BUBBLE */}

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

      {/* FLOATING LAUNCHER */}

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