# JELAJAH JEPARA

**Jelajah Jepara** adalah website eksplorasi daerah yang memperkenalkan Kabupaten Jepara, Jawa Tengah, melalui destinasi wisata, kekayaan alam, sejarah, seni, kerajinan, kuliner, dan tradisi masyarakatnya. Website ini dirancang sebagai pintu masuk digital bagi pengunjung untuk mengenal Jepara lebih dekat, menemukan tempat yang ingin dikunjungi, serta memahami cerita di balik identitas daerah.

> **Status proyek:** proyek pengembangan website informasi dan eksplorasi daerah. Website ini merupakan inisiatif independen dan bukan portal resmi Pemerintah Kabupaten Jepara.

## Tujuan Website

Jelajah Jepara bertujuan untuk:

- Mengumpulkan informasi dan cerita tentang destinasi serta potensi lokal Jepara dalam satu pengalaman digital.
- Membantu calon pengunjung menemukan referensi wisata alam, bahari, budaya, sejarah, dan kuliner.
- Memperkenalkan warisan budaya dan keterampilan lokal, termasuk seni ukir dan Tenun Troso.
- Menghubungkan pengunjung dengan cerita serta perspektif masyarakat melalui ruang komunitas.
- Menyajikan informasi daerah dengan sumber yang dapat ditelusuri, bukan sekadar deskripsi promosi.

## Cakupan Wilayah dan Konten

Fokus utama website adalah **Kabupaten Jepara, Provinsi Jawa Tengah**, termasuk wilayah kepulauan Karimunjawa. Konten disusun berdasarkan beberapa tema berikut.

| Bagian | Cakupan |
| --- | --- |
| **Beranda** | Pengenalan singkat Jepara dan akses menuju bagian utama website. |
| **Tentang Jepara** | Identitas daerah, tokoh, dan garis waktu sejarah yang relevan dengan Jepara. |
| **Jelajah** | Eksplorasi destinasi, lanskap, dan tempat menarik di Kabupaten Jepara. |
| **Warisan Jepara** | Cerita seni, kerajinan, tradisi, dan peninggalan budaya. |
| **Jejak Jepara** | Kumpulan cerita tematik tentang alam, kriya, dan tradisi. |
| **Komunitas** | Ruang percakapan berdasarkan topik, seperti perjalanan, tanya warga, kuliner, kriya, serta tradisi. |
| **Kuis Buday** | Culture Quest dibuat sebagai petualangan berbasis misi dengan cerita dan tantangan bercabang, bukan kumpulan soal pilihan ganda biasa.

Informasi destinasi, akses, harga, jam operasional, dan agenda dapat berubah. Pengunjung tetap perlu memeriksa informasi terbaru dari pengelola atau instansi terkait sebelum melakukan perjalanan.

## Fitur Utama

- **Eksplorasi destinasi:** membantu pengunjung menelusuri referensi tempat dan potensi wisata Jepara.
- **Cerita warisan budaya:** menyajikan pengenalan seni, kerajinan, tradisi, dan sejarah lokal dengan rujukan.
- **Jelajah tematik:** mengelompokkan cerita berdasarkan tema alam, kriya, dan tradisi.
- **Navigasi responsif:** menyediakan navigasi desktop dan navigasi bawah untuk perangkat mobile.
- **Komunitas:** menyediakan rancangan ruang diskusi berbasis kanal/topik agar pengunjung dapat berbagi pengalaman dan bertanya.

### Catatan status fitur komunitas

Pada tahap prototipe yang terdokumentasi, antarmuka komunitas menggunakan data contoh dan state di sisi browser. Pesan, media, autentikasi, moderasi, dan sinkronisasi lintas perangkat belum boleh dianggap sebagai layanan produksi sampai backend, penyimpanan, kontrol akses, dan pengujian keamanannya benar-benar diterapkan.

## Teknologi yang Digunakan

Website dikembangkan dengan pendekatan frontend berbasis komponen.

| Teknologi serta Peran |
| --- | --- |
| **React** | Membangun antarmuka menggunakan komponen yang dapat digunakan kembali. |
| **Vite** | Menjalankan server pengembangan dan proses build frontend. |
| **Tailwind CSS v4** | Styling utama untuk layout, warna, tipografi, spacing, dan responsivitas. |
| **Vanilla CSS** | Styling tambahan untuk kebutuhan khusus yang kurang praktis ditangani dengan utility class, seperti keyframe atau efek visual tertentu. |
| **React Router** (`react-router`) | Mengatur navigasi dan routing halaman. |
| **Motion** (`motion/react`) | Animasi antarmuka dan transisi komponen. |
| **GSAP + ScrollTrigger** | Animasi berbasis scroll dan interaksi pada bagian tertentu. |
| **Lucide React** | Ikon antarmuka. |

Versi paket yang terpasang dapat dilihat pada `package.json` dan lockfile proyek. Daftar di atas menjelaskan teknologi yang digunakan dalam implementasi frontend, bukan klaim bahwa seluruh fitur backend telah tersedia.

## Penggunaan AI Secara Terukur

AI digunakan sebagai **alat bantu dalam proses pengembangan dan produksi materi**, bukan sebagai sumber kebenaran tunggal atau pengganti verifikasi manusia.

| Area penggunaan | Penggunaan AI | Batasan dan pemeriksaan |
| --- | --- | --- |
| Pengembangan kode | Membantu eksplorasi solusi, penyusunan komponen awal, penelusuran error, dan saran refactoring. | Kode ditinjau, dijalankan, dan diuji oleh pengembang. Saran AI tidak langsung dianggap benar atau aman. |
| UI/UX dan penulisan | Membantu mencari alternatif layout, memperbaiki microcopy, dan menyusun draf deskripsi. | Keputusan desain mengikuti kebutuhan website. Informasi faktual diperiksa terhadap sumber yang dapat ditelusuri. |
| Materi visual | Membantu membuat konsep atau ilustrasi pendukung untuk kebutuhan visual tertentu. | Gambar generatif tidak diperlakukan sebagai foto dokumentasi, bukti sejarah, atau representasi autentik suatu lokasi. Aset perlu diberi keterangan yang sesuai dan diperiksa hak penggunaannya. |
| Riset konten | Membantu mengelompokkan topik dan menyusun pertanyaan riset. | Klaim sejarah, data statistik, status warisan budaya, alamat, harga, dan informasi perjalanan harus diperiksa melalui sumber primer atau lembaga yang berwenang. |

### Prinsip pengendalian penggunaan AI

1. **Human-in-the-loop:** keputusan akhir atas kode, desain, dan konten tetap berada pada pengembang/editor manusia.
2. **Verifikasi fakta:** informasi daerah tidak diterbitkan hanya karena dihasilkan oleh AI. Setiap klaim penting harus memiliki rujukan yang dapat diperiksa.
3. **Tidak mengarang data:** angka kunjungan, tanggal sejarah, lokasi, harga, jam buka, dan status penetapan tidak boleh ditebak. Jika belum dapat dipastikan, informasi ditandai belum terverifikasi atau tidak ditampilkan.
4. **Pemisahan ilustrasi dan dokumentasi:** visual generatif tidak boleh disajikan seolah-olah merupakan foto asli destinasi, artefak, tokoh, atau kegiatan budaya.
5. **Tidak mengklaim fitur AI yang belum ada:** website ini tidak dinyatakan memiliki chatbot, rekomendasi otomatis, atau sistem keputusan berbasis AI untuk pengunjung kecuali fitur tersebut benar-benar dikembangkan dan diuji.
6. **Perlindungan data:** data pribadi, kredensial, token, dan informasi sensitif tidak dimasukkan ke prompt layanan AI eksternal.

## Sumber Informasi dan Referensi

Sumber berikut menjadi titik awal rujukan konten daerah. Setiap halaman atau materi yang mengambil fakta dari sumber eksternal sebaiknya mencantumkan sumber spesifik dan tanggal akses/pembaruan.

### Pemerintah dan statistik daerah

- [Pemerintah Kabupaten Jepara – Destinasi Wisata](https://jepara.go.id/wisata) — referensi pengenalan destinasi wisata daerah.
- [BPS Kabupaten Jepara – Banyaknya Pengunjung Obyek Wisata di Kabupaten Jepara, 2024](https://jeparakab.bps.go.id/id/statistics-table/1/MTkzNSMx/banyaknya-pengunjung-obyek-wisata--orang--di-kabupaten-jepara--2024.html) — data statistik kunjungan objek wisata tahun 2024; gunakan sesuai periode datanya.
- [BPS Kabupaten Jepara – Kabupaten Jepara Dalam Angka 2026](https://jeparakab.bps.go.id/id/publication/2026/02/27/c95df725ef75d7cc92a77945/kabupaten-jepara-dalam-angka-2026.html) — publikasi statistik tahunan untuk konteks geografi, pemerintahan, kependudukan, sosial, ekonomi, dan sektor terkait.

### Warisan budaya

- [Kemendikbud – Ukir Jepara](https://budaya.data.kemdikbud.go.id/wbtb/objek/AA000522) — entri Warisan Budaya Takbenda untuk Ukir Jepara, dengan SK penetapan No. 186/M/2015.
- [Kemendikbud – Lomban](https://budaya.data.kemdikbud.go.id/wbtb/objek/AA001474) — entri Warisan Budaya Takbenda untuk tradisi Lomban, dengan SK penetapan No. 1044/P/2020.
- [Kemendikbud – Perang Obor Tegalsambi](https://budaya.data.kemdikbud.go.id/wbtb/objek/AA001475) — entri Warisan Budaya Takbenda untuk Perang Obor Tegalsambi, dengan SK penetapan No. 1044/P/2020.
- [Kemendikbud – Tenun Troso](https://budaya.data.kemdikbud.go.id/wbtb/objek/AA001653) — entri Warisan Budaya Takbenda untuk Tenun Troso, dengan SK penetapan No. 414/P/2022.
- [Garuda Kemdikbud – Spiritualitas Ratu Kalinyamat: Menelusuri Kearifan Lokal Tradisi Baratan di Desa Kriyan, Kalinyamatan, Jepara](https://download.garuda.kemdikbud.go.id/article.php?article=1036118&title=SPIRITUALISME+RATU+KALINYAMAT+MENELUSURI+KEARIFAN+LOKAL+TRADISI+BARATAN+DI+DESA+KRIYAN+KALINYAMATAN+JEPARA&val=14678) — salah satu referensi kajian akademik mengenai Ratu Kalinyamat dan tradisi Baratan.

### Pedoman penggunaan sumber

- Dahulukan dokumen pemerintah, publikasi BPS, basis data kebudayaan resmi, pengelola destinasi, dan publikasi akademik.
- Bedakan data statistik berdasarkan tahun, wilayah, satuan, dan definisi yang digunakan sumber.
- Untuk sejarah dan tradisi, bandingkan lebih dari satu rujukan apabila terdapat perbedaan versi atau penafsiran.
- Cantumkan kredit untuk foto, ilustrasi, peta, dan aset visual sesuai ketentuan pemilik atau lisensinya. Tautan sumber informasi tidak otomatis memberikan izin penggunaan ulang gambar.
- Periksa kembali tautan, status informasi, dan tanggal akses ketika konten diperbarui.

## Menjalankan Proyek Secara Lokal

Pastikan Node.js dan npm sudah terpasang. Dari direktori proyek, jalankan:

```bash
npm install
npm run dev
```

Untuk membuat build produksi:

```bash
npm run build
```

Untuk menjalankan hasil build secara lokal:

```bash
npm run preview
```

Perintah di atas mengasumsikan script standar Vite tersedia di `package.json`. Jika nama script pada proyek berbeda, ikuti konfigurasi yang tercantum di file tersebut.

## Kontribusi dan Pengembangan

Pengembangan konten dan fitur sebaiknya menjaga tiga hal berikut:

- **Akurasi lokal:** setiap informasi daerah memiliki sumber dan konteks yang jelas.
- **Aksesibilitas:** navigasi, teks, warna, dan interaksi dapat digunakan pada perangkat desktop maupun mobile.
- **Transparansi:** status fitur prototipe, materi ilustratif, dan informasi yang belum diverifikasi dijelaskan secara terbuka.

Sebelum mengirim perubahan, jalankan build dan periksa tampilan pada ukuran desktop serta mobile. Untuk perubahan konten, sertakan sumber rujukan dan periksa kembali fakta yang ditambahkan.

---

**Jelajah Jepara — Jejak Terukir, Alam Bercerita.**