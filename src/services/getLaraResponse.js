import { matchScenario } from "../data/lara/matchScenario.js";
import { LARA_FALLBACK } from "../data/lara/fallback.js";
import { LARA_SOURCES } from "../data/lara/sources.js";
import { LARA_SCENARIOS } from "../data/lara/index.js";

/* =========================================
   DEFAULT FALLBACK
========================================= */

const DEFAULT_FALLBACK =
  "Maaf, aku belum menemukan informasi yang cukup untuk memastikan jawaban tersebut.\n\nAku tidak ingin memberikan informasi yang keliru. Coba tanyakan hal lain seputar Jepara, ya!";

/* =========================================
   FALLBACK RESPONSE
========================================= */

function getFallbackResponse() {
  const fallback = LARA_FALLBACK?.uncertain;

  const answer =
    typeof fallback === "string"
      ? fallback
      : fallback?.answer;

  return {
    type: "fallback",
    title: "Informasi Belum Tersedia",
    answer: answer?.trim() || DEFAULT_FALLBACK,
    sources: [],
    suggestions: [
      "Apa saja wisata menarik di Jepara?",
      "Apa kuliner khas Jepara?",
      "Ceritakan budaya Jepara.",
    ],
  };
}

/* =========================================
   SOURCE RESOLVER
========================================= */

function findSourceById(sourceId) {
  if (Array.isArray(LARA_SOURCES)) {
    return LARA_SOURCES.find(
      (source) => source.id === sourceId
    );
  }

  if (LARA_SOURCES?.[sourceId]) {
    return LARA_SOURCES[sourceId];
  }

  return Object.values(LARA_SOURCES || {}).find(
    (source) => source?.id === sourceId
  );
}

function resolveSources(rawSources = []) {
  if (!Array.isArray(rawSources)) {
    return [];
  }

  return rawSources
    .map((item) => {
      // Mendukung sumber berupa ID
      if (typeof item === "string") {
        return findSourceById(item);
      }

      // Mendukung sumber berupa object langsung
      if (item && typeof item === "object") {
        return item;
      }

      return null;
    })
    .filter((source) => source?.url)
    .map((source, index) => ({
      id: source.id || `lara-source-${index}`,
      title:
        source.title ||
        source.label ||
        "Referensi informasi",
      publisher:
        source.publisher ||
        source.organization ||
        source.author ||
        "Sumber informasi",
      url: source.url,
    }));
}

/* =========================================
   CONVERSATION INTENT
========================================= */

function normalizeText(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const GREETINGS = [
  "hai",
  "halo",
  "hello",
  "hi",
  "hey",
  "apa kabar",
  "selamat pagi",
  "selamat siang",
  "selamat sore",
  "selamat malam",
];

const THANKS = [
  "terima kasih",
  "makasih",
  "thanks",
  "thank you",
];

function getConversationResponse(question) {
  const normalized = normalizeText(question);

  if (GREETINGS.includes(normalized)) {
    return {
      type: "greeting",
      title: "Halo, Penjelajah!",
      answer:
        "Halo! Aku LARA, pemandu digital Jelajah Jepara. Senang menemanimu mengenal Jepara lebih dekat. Kita bisa menjelajahi destinasi wisata, sejarah, tradisi, seni ukir, kuliner, hingga kekayaan alam Jepara. Ada cerita apa yang ingin kamu temukan hari ini?",
      sources: [],
      suggestions: [
        "Apa wisata menarik di Jepara?",
        "Apa kuliner khas Jepara?",
        "Ceritakan tentang R.A. Kartini.",
      ],
    };
  }

  if (THANKS.includes(normalized)) {
    return {
      type: "conversation",
      title: "Sama-sama!",
      answer:
        "Sama-sama, Penjelajah! Semoga informasi tadi bermanfaat. Masih ada cerita Jepara lainnya yang ingin kamu cari tahu?",
      sources: [],
      suggestions: [
        "Jelajahi budaya Jepara",
        "Rekomendasi kuliner Jepara",
        "Wisata Karimunjawa",
      ],
    };
  }

  return null;
}

/* =========================================
   MAIN LARA RESPONSE
========================================= */

export function getLaraResponse(question) {
  try {
    // Validasi pertanyaan
    if (
      typeof question !== "string" ||
      !question.trim()
    ) {
      return getFallbackResponse();
    }

    // Periksa sapaan dan percakapan sederhana
    const conversation = getConversationResponse(question);

    if (conversation) {
      return conversation;
    }

    // Validasi knowledge base
    if (
      !Array.isArray(LARA_SCENARIOS) ||
      LARA_SCENARIOS.length === 0
    ) {
      console.error("[LARA] Knowledge base kosong.");
      return getFallbackResponse();
    }

    console.log("[LARA] Pertanyaan:", question);
    console.log(
      "[LARA] Total skenario:",
      LARA_SCENARIOS.length
    );

    // Cari seluruh kategori dalam satu knowledge base
    const result = matchScenario(
      question,
      LARA_SCENARIOS
    );

    console.log("[LARA] Matching result:", result);

    // Skenario tidak ditemukan
    if (!result?.scenario) {
      console.warn(
        "[LARA] Tidak ditemukan skenario yang cocok:",
        question
      );

      return getFallbackResponse();
    }

    const scenario = result.scenario;

    // Validasi jawaban
    const answer =
      typeof scenario.answer === "string"
        ? scenario.answer.trim()
        : "";

    if (!answer) {
      console.warn(
        "[LARA] Jawaban skenario kosong:",
        scenario.id || scenario.title
      );

      return getFallbackResponse();
    }

    // Proses sumber informasi
    const sources = resolveSources(
      scenario.sources || []
    );

    if (
      scenario.sources?.length > 0 &&
      sources.length === 0
    ) {
      console.warn(
        "[LARA] Referensi belum berhasil dipetakan:",
        scenario.id,
        scenario.sources
      );
    }

    // Respons akhir
    return {
      type:
        sources.length > 0
          ? "answer"
          : "answer_unverified",

      title: scenario.title || null,

      answer,

      category: scenario.category || null,

      sources,

      suggestions: Array.isArray(scenario.related)
        ? scenario.related
        : [],

      action: scenario.action || null,
    };

  } catch (error) {
    console.error("[LARA] Response error:", error);

    return {
      type: "error",
      title: "Terjadi Gangguan",
      answer:
        "Maaf, aku mengalami kendala saat mencari informasi. Silakan coba kembali.",
      sources: [],
      suggestions: [
        "Apa kuliner khas Jepara?",
        "Ceritakan sejarah Jepara.",
      ],
    };
  }
}

/* =========================================
   KNOWLEDGE BASE STATISTICS
========================================= */

export function getLaraKnowledgeStats() {
  return {
    totalScenarios: LARA_SCENARIOS.length,

    categories: LARA_SCENARIOS.reduce(
      (result, scenario) => {
        const category = scenario.category || "uncategorized";

        result[category] = (result[category] || 0) + 1;

        return result;
      },
      {}
    ),

    totalSources: Array.isArray(LARA_SOURCES)
      ? LARA_SOURCES.length
      : Object.keys(LARA_SOURCES || {}).length,
  };
}