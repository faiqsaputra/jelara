import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Compass,
  Leaf,
  MapPin,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  Utensils,
  X,
} from "lucide-react";

import "./lara-guide.css";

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
    "Halo! Aku LARA, teman perjalananmu menjelajahi Jepara. 🦅\n\nAku siap membantumu menemukan destinasi menarik, mengenal budaya lokal, hingga mencicipi cerita kuliner khas Jepara.\n\nHari ini kamu ingin menjelajahi apa?",
};

const DESTINATION_DATA = {
  beaches: [
    "Pantai Bandengan",
    "Pantai Kartini",
    "Pantai Blebak",
    "Pantai Bondo",
    "Pantai Pailus",
    "Pantai Ujung Piring",
  ],
  islands: [
    "Pulau Panjang",
    "Karimunjawa",
    "Pulau Mandalika",
    "Menjangan Kecil",
  ],
  nature: [
    "Air Terjun Songgolangit",
    "Desa Wisata Tempur",
    "Bukit Bejagan",
    "Wana Wisata Sreni Indah",
  ],
};

function createDummyResponse(question) {
  const text = question.toLowerCase();

  if (/^(halo|hai|hi|hello|assalamualaikum|selamat)/.test(text)) {
    return {
      content:
        "Halo juga! Senang bisa menemanimu hari ini. 🌊\n\nJepara punya banyak hal menarik untuk ditemukan. Kamu lebih tertarik menjelajahi alam, budaya, kerajinan, atau kuliner?",
      suggestions: [
        "Wisata alam Jepara",
        "Seni ukir Jepara",
        "Kuliner khas Jepara",
      ],
    };
  }

  if (
    /harga tiket|harga masuk|jam buka|jadwal kapal|jadwal buka|cuaca|kondisi sekarang/.test(
      text,
    )
  ) {
    return {
      content:
        "Wah, informasi itu memang penting sebelum memulai perjalanan. Namun, data harga tiket, jadwal operasional, dan kondisi terkini belum tersedia dalam mode demo LARA ini. Aku tidak ingin memberikan informasi yang belum terverifikasi. 😊",
      suggestions: [
        "Rekomendasikan destinasi Jepara",
        "Jelajahi peta Jepara",
      ],
    };
  }

  if (
    /kuliner|makanan|masakan|jajanan|makan khas|pindang|horok|bontosan|adon-adon|moto belong/.test(
      text,
    )
  ) {
    return {
      content:
        "Jepara punya banyak kuliner khas yang menarik untuk dicoba! 🍲\n\nBeberapa di antaranya:\n\n• Pindang Serani, olahan ikan dengan kuah segar berbumbu.\n• Horok-Horok, makanan tradisional berbahan pati.\n• Moto Belong, jajanan berbahan singkong dengan isian pisang.\n• Adon-Adon Coro, minuman tradisional berbahan rempah.\n• Cetot, jajanan tradisional bertekstur kenyal.\n• Lontong Krubyuk dan Bontosan.\n\nKamu bisa menemukan cerita kuliner tersebut di bagian Jejak Kuliner.",
      action: {
        target: "jejak",
        label: "Jelajahi Jejak Kuliner",
      },
      suggestions: [
        "Ceritakan Pindang Serani",
        "Apa itu Horok-Horok?",
        "Jajanan tradisional Jepara",
      ],
    };
  }

  if (
    /flora|fauna|hewan|tumbuhan|burung|elang|penyu|mangrove|terumbu|ekosistem|konservasi|lingkungan/.test(
      text,
    )
  ) {
    return {
      content:
        "Jepara memiliki keanekaragaman ekosistem yang menarik, terutama di kawasan Karimunjawa. 🌿\n\nBeberapa yang bisa kamu kenali:\n\n• Mangrove sebagai bagian dari ekosistem pesisir.\n• Hutan pantai dengan vegetasi khas pesisir.\n• Terumbu karang sebagai habitat berbagai biota laut.\n• Elang laut dada putih yang menjadi salah satu burung khas kawasan pesisir.\n• Penyu laut yang perlu dilindungi keberlangsungannya.\n\nEkosistem ini menghadapi tekanan dari aktivitas manusia dan perubahan lingkungan. Karena itu, menjaga kelestariannya sama pentingnya dengan menikmatinya.",
      action: {
        target: "jejak",
        label: "Jelajahi Jejak Hayati",
      },
      suggestions: [
        "Kenapa mangrove penting?",
        "Apa ancaman terumbu karang?",
        "Flora khas Karimunjawa",
      ],
    };
  }

  if (
    /ukir|ukiran|kriya|kerajinan|troso|tenun|mulyoharjo|mebel|relief/.test(
      text,
    )
  ) {
    return {
      content:
        "Jepara dikenal melalui tradisi kerajinan dan keterampilan masyarakatnya. 🪵\n\nAda dua cerita menarik yang bisa kamu temukan:\n\n• Seni Ukir Jepara, warisan keterampilan yang dikenal melalui detail motif dan keindahan pengerjaannya.\n• Tenun Troso, kerajinan tekstil tradisional dari Desa Troso, Pecangaan.\n\nKeduanya menunjukkan bagaimana kreativitas dan keterampilan lokal menjadi bagian dari identitas Jepara.",
      action: {
        target: "warisan",
        label: "Jelajahi Warisan Jepara",
      },
      suggestions: [
        "Sejarah seni ukir Jepara",
        "Mengenal Tenun Troso",
        "Tradisi budaya Jepara",
      ],
    };
  }

  if (
    /sejarah|kartini|kalinyamat|perang obor|lomban|jembul|tradisi|budaya|tokoh/.test(
      text,
    )
  ) {
    return {
      content:
        "Jepara memiliki perjalanan sejarah dan tradisi yang kaya. ✨\n\nBeberapa cerita yang dapat kamu jelajahi:\n\n• R.A. Kartini, tokoh penting dalam sejarah emansipasi perempuan Indonesia.\n• Ratu Kalinyamat, tokoh sejarah yang berkaitan erat dengan Jepara.\n• Perang Obor, tradisi budaya yang diwariskan masyarakat Tegalsambi.\n• Pesta Lomban, tradisi masyarakat pesisir Jepara.\n• Jembul Tulakan, tradisi budaya dari Desa Tulakan.\n\nSetiap tradisi dan tokoh tersebut memiliki kisah yang menarik untuk dikenali.",
      action: {
        target: "warisan",
        label: "Jelajahi Warisan Jepara",
      },
      suggestions: [
        "Ceritakan Ratu Kalinyamat",
        "Apa itu Perang Obor?",
        "Tradisi Pesta Lomban",
      ],
    };
  }

  if (
    /pulau|karimunjawa|pantai|air terjun|wisata alam|destinasi|tempat wisata|hidden gem|tersembunyi/.test(
      text,
    )
  ) {
    let destinationList = [
      ...DESTINATION_DATA.beaches.slice(0, 3),
      ...DESTINATION_DATA.islands.slice(0, 2),
      ...DESTINATION_DATA.nature.slice(0, 2),
    ];

    let introduction =
      "Jepara memiliki banyak destinasi yang bisa kamu jelajahi, mulai dari wisata pantai hingga kawasan alam.";

    if (/pulau|karimunjawa|laut|snorkeling/.test(text)) {
      destinationList = DESTINATION_DATA.islands;
      introduction =
        "Kalau kamu tertarik dengan wisata kepulauan dan bahari, beberapa destinasi ini bisa masuk daftar perjalananmu.";
    } else if (/pantai|sunset|pasir/.test(text)) {
      destinationList = DESTINATION_DATA.beaches;
      introduction =
        "Untuk menikmati suasana pesisir Jepara, kamu bisa mulai mengenal beberapa pantai berikut.";
    } else if (/air terjun|bukit|gunung|hutan|dataran tinggi/.test(text)) {
      destinationList = DESTINATION_DATA.nature;
      introduction =
        "Jepara juga memiliki lanskap alam selain pantai. Berikut beberapa tempat yang bisa kamu kenali.";
    }

    return {
      content: `${introduction}\n\n${destinationList
        .map((item) => `• ${item}`)
        .join("\n")}\n\nKamu bisa membuka peta interaktif untuk melihat daftar destinasi lainnya.`,
      action: {
        target: "jelajah",
        label: "Buka Peta Jelajah",
      },
      suggestions: [
        "Rekomendasikan wisata pantai",
        "Wisata kepulauan Jepara",
        "Wisata alam tersembunyi",
      ],
    };
  }

  if (/jelajah|peta|mulai|bantu|menu|fitur|website/.test(text)) {
    return {
      content:
        "Aku bisa membantumu menjelajahi empat pengalaman utama JELAJAH JEPARA. 🧭\n\n1. Beranda: mengenal Jepara dan LARA.\n2. Jelajah: menemukan destinasi melalui peta interaktif.\n3. Warisan Jepara: mengenal seni ukir, budaya, dan sejarah.\n4. Jejak Jepara: menelusuri flora-fauna, kerajinan, dan kuliner.\n\nKamu tinggal memilih perjalanan yang ingin dimulai!",
      suggestions: [
        "Jelajahi destinasi",
        "Kenali warisan Jepara",
        "Temukan kuliner khas",
      ],
    };
  }

  return {
    content:
      "Menarik sekali! Aku ingin membantumu menemukan jawabannya. 😊\n\nSaat ini aku masih menggunakan data demonstrasi, jadi informasi yang tersedia berfokus pada destinasi wisata, flora-fauna, seni ukir, budaya, sejarah, dan kuliner Jepara.\n\nCoba tanyakan salah satu topik tersebut, ya!",
    suggestions: [
      "Rekomendasi tempat wisata",
      "Flora dan fauna Jepara",
      "Kuliner khas Jepara",
      "Sejarah dan budaya Jepara",
    ],
  };
}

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

function MessageBubble({ message, onSuggestion, onNavigate, reducedMotion }) {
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
        <div className="jj-lara__bubble">{message.content}</div>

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

function TypingIndicator({ reducedMotion }) {
  return (
    <div className="jj-lara__message-row is-assistant">
      <LaraAvatar size="small" reducedMotion={reducedMotion} />

      <div className="jj-lara__typing">
        <span />
        <span />
        <span />
        <small>LARA sedang berpikir</small>
      </div>
    </div>
  );
}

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

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowGreeting(false);
    }, 8500);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "end",
    });
  }, [messages, isTyping, reducedMotion]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 250);

    return () => window.clearTimeout(timer);
  }, [isOpen]);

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

  useEffect(() => {
    return () => {
      if (responseTimerRef.current) {
        window.clearTimeout(responseTimerRef.current);
      }
    };
  }, []);

  const handleNavigate = (target) => {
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
  };

  const handleSend = (value = input) => {
    const question = value.trim();

    if (!question || isTyping) return;

    setShowGreeting(false);

    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: question,
    };

    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsTyping(true);

    if (responseTimerRef.current) {
      window.clearTimeout(responseTimerRef.current);
    }

    responseTimerRef.current = window.setTimeout(() => {
      const result = createDummyResponse(question);

      setMessages((current) => [
        ...current,
        {
          id: `lara-${Date.now()}`,
          role: "assistant",
          ...result,
        },
      ]);

      setIsTyping(false);
    }, reducedMotion ? 150 : 700);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleSend();
  };

  const handleReset = () => {
    if (responseTimerRef.current) {
      window.clearTimeout(responseTimerRef.current);
    }

    setMessages([WELCOME_MESSAGE]);
    setInput("");
    setIsTyping(false);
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
            <header className="jj-lara__header">
              <div className="jj-lara__identity">
                <div className="jj-lara__header-avatar">
                  <LaraAvatar size="header" reducedMotion={reducedMotion} />
                  <span className="jj-lara__online-dot" />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2>LARA</h2>
                    <span className="jj-lara__status">Pemandu Jepara</span>
                  </div>
                  <p>Teman perjalananmu menemukan cerita.</p>
                </div>
              </div>

              <div className="jj-lara__header-actions">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Mulai percakapan baru"
                  title="Percakapan baru"
                >
                  <RotateCcw size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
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
              <span className="jj-lara__demo-badge">DEMO</span>
            </div>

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

              {isTyping && <TypingIndicator reducedMotion={reducedMotion} />}

              <div ref={messagesEndRef} />
            </div>

            <form className="jj-lara__composer" onSubmit={handleSubmit}>
              <div className="jj-lara__input-wrap">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Tanyakan sesuatu kepada LARA..."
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
                  <Sparkles size={12} />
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
        onClick={() => {
          setIsOpen((current) => !current);
          setShowGreeting(false);
        }}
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