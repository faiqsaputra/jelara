export const DESTINATION_SCENARIOS = [
  {
    id: "DEST-001",
    category: "destinations",
    title: "Pantai Kartini",

    triggers: [
      "pantai kartini",
      "wisata pantai kartini",
      "dimana pantai kartini",
      "apa itu pantai kartini",
      "ceritakan pantai kartini",
      "lokasi pantai kartini",
    ],

    keywords: [
      "pantai",
      "kartini",
      "kura kura ocean park",
      "dermaga",
      "karimunjawa",
    ],

    answer: `
      Pantai Kartini merupakan salah satu destinasi wisata
      pesisir yang menjadi ikon Kabupaten Jepara.

      Selain menikmati suasana pantai, pengunjung dapat
      mengenal Kura-Kura Ocean Park dan dermaga yang
      menjadi salah satu akses perjalanan menuju Karimunjawa.

      Tempat ini cocok untuk mengenal sisi wisata bahari
      Jepara bersama keluarga.
    `,

    sources: [
      "SRC-001",
      "SRC-002",
    ],

    related: [
      "DEST-002",
      "DEST-003",
    ],
  },
];