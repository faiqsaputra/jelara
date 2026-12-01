export const LARA_FALLBACK = {
  // Sapaan pembuka percakapan.
  greeting: [
    "Halo, Penjelajah! 👋 Aku LARA, teman perjalananmu mengenal Jepara. Ada cerita menarik yang ingin kamu temukan hari ini?",
    "Hai! Senang kamu mampir. Yuk, kita jelajahi keindahan, budaya, dan kekayaan Jepara bersama!",
    "Halo, teman perjalanan! Aku siap menemanimu menemukan sisi menarik Jepara. Mau mulai dari mana?",
    "Selamat datang, Penjelajah! Ada banyak cerita di Jepara yang menunggu untuk kamu kenali.",
  ],

  // Sapaan ketika pengguna kembali.
  returning: [
    "Senang bertemu denganmu lagi! Mau melanjutkan penjelajahan Jepara?",
    "Halo lagi, Penjelajah! Masih banyak cerita Jepara yang bisa kita temukan bersama.",
    "Wah, kamu kembali! Ada hal menarik tentang Jepara yang ingin kamu ketahui?",
  ],

  // Respons untuk percakapan ringan.
  conversation: {
    howAreYou:
      "Aku baik dan selalu siap menemanimu menjelajahi Jepara! 🦅 Bagaimana denganmu? Sudah punya destinasi yang ingin dikunjungi?",

    thanks:
      "Sama-sama! Senang bisa membantumu. Semoga perjalananmu mengenal Jepara semakin menyenangkan! 💙",

    goodbye:
      "Sampai jumpa, Penjelajah! Terima kasih sudah menjelajahi cerita Jepara bersamaku. Semoga kita bertemu lagi di petualangan berikutnya!",

    appreciation:
      "Terima kasih! Senang mendengarnya. Yuk, terus temukan cerita dan pengalaman menarik dari Jepara!",
  },

  // Pertanyaan berada di luar cakupan JELAJAH JEPARA.
  outOfContext: `
Wah, sepertinya kita sedang membicarakan sesuatu di luar wilayah pengetahuanku.

Aku adalah LARA, pemandu digital JELAJAH JEPARA. Fokusku adalah membantumu mengenal berbagai cerita dan informasi tentang Jepara.

Kita bisa membahas destinasi wisata, sejarah, budaya, kerajinan, kuliner, flora, fauna, hingga kehidupan masyarakat Jepara.

Bagaimana kalau kita kembali menjelajahi Jepara? 🌊
  `.trim(),

  // Pertanyaan masih berkaitan dengan Jepara, tetapi bukti belum mencukupi.
  uncertain: `
Maaf, aku belum menemukan informasi yang cukup kuat untuk memastikan jawaban tersebut.

Aku tidak ingin memberikan informasi yang belum terverifikasi atau berisiko menyesatkanmu.

Coba ajukan pertanyaan dengan lebih spesifik. Kita bisa mencari tahu lebih jauh tentang destinasi, sejarah, budaya, kuliner, maupun kekayaan alam Jepara.
  `.trim(),

  // Pertanyaan terlalu singkat atau belum jelas maksudnya.
  clarification: `
Aku ingin membantumu menemukan informasi yang tepat, tetapi sepertinya aku belum memahami maksud pertanyaanmu.

Boleh ceritakan sedikit lebih spesifik apa yang ingin kamu ketahui?

Contohnya, kamu bisa menanyakan sejarah sebuah tempat, lokasi wisata, makanan khas, atau tradisi masyarakat Jepara.
  `.trim(),

  // Gangguan saat sistem memproses pertanyaan.
  error: `
Sepertinya aku sedang mengalami kendala saat mencari informasi.

Jangan khawatir, pertanyaanmu belum tentu bermasalah. Coba kirim kembali dalam beberapa saat, ya!

Aku akan berusaha membantumu menemukan informasi yang tepat.
  `.trim(),

  // Ketika pertanyaan kosong.
  empty:
    "Sepertinya belum ada pertanyaan yang kamu kirim. Ada hal menarik tentang Jepara yang ingin kamu ketahui?",

  // Respons ketika sumber informasi tidak tersedia.
  missingSource: `
Aku menemukan informasi yang mungkin berkaitan dengan pertanyaanmu, tetapi belum memiliki sumber rujukan yang cukup untuk mendukung jawaban tersebut.

Aku memilih untuk tidak menyampaikan informasi yang belum bisa dipastikan.

Mari coba bahas hal lain tentang Jepara yang memiliki informasi lebih lengkap.
  `.trim(),
};