<div align="center">

# JELAJAH JEPARA

### Terus Karya, tataning bumi

Platform eksplorasi digital interaktif untuk mengenal Jepara melalui kekayaan alam, budaya, sejarah, seni, kuliner, dan cerita lokal.

**Discover · Explore · Experience Jepara**

</div>

---

## Tentang JELAJAH JEPARA

**JELAJAH JEPARA** merupakan platform eksplorasi digital yang dikembangkan untuk memperkenalkan berbagai potensi dan identitas Kabupaten Jepara melalui pengalaman digital yang interaktif dan visual.

Platform ini dirancang sebagai ruang eksplorasi yang menghubungkan pengguna dengan berbagai cerita tentang Jepara. Tidak hanya berfokus pada destinasi wisata, JELAJAH JEPARA juga mengangkat kekayaan budaya, warisan seni ukir, kerajinan lokal, kuliner, sejarah, hingga kehidupan masyarakat.

Melalui pendekatan visual storytelling dan interaksi digital, pengguna dapat mengenal Jepara secara lebih dekat dalam satu perjalanan eksplorasi yang terintegrasi.

## Visi Platform

Membangun pengalaman eksplorasi digital yang interaktif, informatif, dan menarik untuk memperkenalkan identitas serta kekayaan lokal Jepara kepada masyarakat luas.

## Tujuan

- Memperkenalkan potensi alam dan destinasi menarik di Jepara.
- Mendokumentasikan dan memperkenalkan warisan budaya serta sejarah lokal.
- Meningkatkan apresiasi terhadap seni ukir dan kerajinan khas Jepara.
- Memperkenalkan keragaman kuliner dan cerita masyarakat lokal.
- Menghadirkan media eksplorasi digital yang mudah diakses dan menarik bagi generasi muda.

## Ruang Eksplorasi

JELAJAH JEPARA mengangkat berbagai kategori utama:

| Kategori | Deskripsi |
|---|---|
| Alam & Wisata | Eksplorasi pantai, perbukitan, lanskap alam, dan destinasi menarik Jepara. |
| Hidden Gems | Menemukan tempat-tempat menarik yang belum banyak dikenal. |
| Seni Ukir | Mengenal sejarah, karakteristik, proses, dan warisan seni ukir Jepara. |
| Budaya & Tradisi | Mengenal tradisi, kesenian, dan identitas budaya masyarakat Jepara. |
| Sejarah | Menelusuri perjalanan sejarah dan tokoh-tokoh penting Jepara. |
| Kuliner | Menjelajahi makanan khas dan kekayaan cita rasa lokal. |
| Kerajinan Lokal | Mengenal berbagai produk kerajinan dan kreativitas masyarakat. |
| Peta Jepara | Membantu pengguna mengenali persebaran lokasi dan destinasi eksplorasi. |

## Pengalaman Pengguna

JELAJAH JEPARA dikembangkan dengan pendekatan interactive digital experience.

### 1. Immersive Landing Page
Halaman utama dirancang sebagai pintu masuk eksplorasi dengan komposisi visual ilustratif, tipografi ekspresif, dan elemen interaktif.

### 2. Interactive Navigation
Navigasi responsif yang menyesuaikan perangkat pengguna, dilengkapi transisi, indikator halaman aktif, dan micro-interactions.

### 3. Visual Storytelling
Informasi disajikan melalui kombinasi visual, narasi, dan konten yang membantu pengguna memahami setiap objek eksplorasi.

### 4. Responsive Experience
Antarmuka menyesuaikan berbagai ukuran layar, baik desktop maupun perangkat mobile.

### 5. Exploration Journey
Pengguna dapat memulai dari landing page dan melanjutkan eksplorasi melalui halaman detail setiap kategori.

## Identitas Visual

Identitas visual JELAJAH JEPARA terinspirasi dari perpaduan karakter pesisir, kehidupan alam, dan warisan seni ukir Jepara.

**Palet warna utama:**

| Warna | Hex | Penggunaan |
|---|---|---|
| Ocean Deep | `#063A4A` | Warna dasar dan elemen utama. |
| Ocean Blue | `#075B75` | Navigasi dan elemen interaktif. |
| Aqua | `#75D9E8` | Aksen visual dan elemen air. |
| Teak Wood | `#C18A55` | Inspirasi material kayu dan ukiran. |
| Golden Cream | `#D9B47C` | Aksen dekoratif. |
| Coral | `#F17A50` | Aksen tindakan dan tombol. |
| Cream | `#FFF4E2` | Latar dan elemen visual terang. |

Identitas desain menggabungkan pendekatan modern dengan inspirasi ornamen ukiran Jepara, menciptakan pengalaman digital yang cerah, elegan, dan memiliki karakter lokal.

## Teknologi

Project ini menggunakan teknologi web modern untuk membangun antarmuka yang modular, responsif, dan interaktif.

| Teknologi | Penggunaan |
|---|---|
| React | Pengembangan komponen dan antarmuka. |
| Vite | Development server dan build tooling. |
| JavaScript | Logika aplikasi dan interaksi. |
| Tailwind CSS v4 | Styling utama dan responsive layout. |
| Vanilla CSS | Detail visual, tekstur, dan animasi khusus. |
| Motion | Animasi komponen dan transisi antarmuka. |
| GSAP | Fondasi pengembangan animasi dan scroll storytelling. |
| React Router | Navigasi dan pengelolaan halaman. |
| Lucide React | Ikon antarmuka. |

## Struktur Project

```text
jelajah-jepara/
│
├── public/
│   ├── images/
│   │   ├── logo.png
│   │   ├── logo.svg
│   │   └── jelajah-jepara-logo.png
│   │
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── animations/
│   │   └── gsap.js
│   │
│   ├── assets/
│   │   └── hero.png
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   └── MainLayout.jsx
│   │   │
│   │   ├── loading/
│   │   │   ├── SplashArtwork.jsx
│   │   │   ├── SplashArtworkMobile.jsx
│   │   │   ├── SplashScreen.jsx
│   │   │   └── splash-screen.css
│   │   │
│   │   └── navigation/
│   │       ├── Brand.jsx
│   │       ├── DesktopNavbar.jsx
│   │       ├── MobileNavbar.jsx
│   │       ├── Navbar.jsx
│   │       ├── navigation-data.js
│   │       ├── navbar.css
│   │       └── navbar-mobile.css
│   │
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── FeaturePage.jsx
│   │   └── NotFoundPage.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Instalasi dan Penggunaan

### Persyaratan

Pastikan perangkat telah memiliki:

- Node.js
- npm
- Git

### 1. Clone Repository

```bash
git clone git@github.com:faiqsaputra/jelajah-jepara.git
```

### 2. Masuk ke Direktori Project

```bash
cd jelajah-jepara
```

### 3. Instalasi Dependencies

```bash
npm install
```

### 4. Jalankan Development Server

```bash
npm run dev
```

Aplikasi dapat diakses melalui alamat lokal yang ditampilkan oleh Vite, biasanya:

```text
http://localhost:5173
```

### 5. Build Project

```bash
npm run build
```

### 6. Jalankan Linter

```bash
npm run lint
```

## Pengembangan

Pengembangan JELAJAH JEPARA dilakukan secara bertahap dengan fokus pada:

- Penyempurnaan pengalaman eksplorasi pada landing page.
- Pengembangan halaman detail setiap kategori.
- Integrasi konten dan informasi lokal Jepara.
- Pengembangan visual storytelling dan interaksi.
- Penyempurnaan animasi serta responsivitas antarmuka.
- Pengembangan fitur peta dan eksplorasi lokasi.

## Status Project

**Development in Progress**

JELAJAH JEPARA saat ini berada dalam tahap pengembangan fondasi antarmuka dan pengalaman pengguna. Struktur aplikasi, sistem navigasi responsif, identitas visual, dan komponen awal telah dikembangkan sebagai dasar untuk membangun pengalaman eksplorasi yang lebih lengkap.

## Kontribusi

Pengembangan project ini terbuka terhadap masukan, ide, dan kontribusi yang dapat membantu memperkaya informasi serta pengalaman eksplorasi Jepara.

Kontribusi dapat diarahkan pada pengembangan antarmuka, dokumentasi, konten lokal, maupun penyempurnaan fitur platform.

---

<div align="center">

**JELAJAH JEPARA**

*Terus Karya, tataning bumi*

Dibangun untuk mengenal, menjelajahi, dan merayakan kekayaan Jepara.

</div>
