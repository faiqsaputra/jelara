import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";

const FEATURES = {
  jelajah: {
    number: "01",
    category: "DISCOVER JEPARA",
    title: "Temukan Keindahan Tersembunyi.",
    description: "Jelajahi pantai, pulau, air terjun, dan tempat-tempat menarik yang menyimpan cerita Jepara.",
  },
  ukir: {
    number: "02",
    category: "WOODCARVING HERITAGE",
    title: "Jejak Seni dalam Setiap Pahatan.",
    description: "Mengenal sejarah, motif, proses, dan keahlian para perajin ukir Jepara.",
  },
  budaya: {
    number: "03",
    category: "CULTURAL HERITAGE",
    title: "Cerita yang Hidup dari Generasi ke Generasi.",
    description: "Temukan tradisi, kesenian, tokoh, dan warisan budaya masyarakat Jepara.",
  },
  kuliner: {
    number: "04",
    category: "LOCAL TASTE",
    title: "Cicipi Cerita di Balik Rasa.",
    description: "Mengenal kuliner tradisional dan kekayaan cita rasa khas Jepara.",
  },
  kerajinan: {
    number: "05",
    category: "LOCAL CRAFTSMANSHIP",
    title: "Karya Tangan, Cerita Keahlian.",
    description: "Jelajahi tenun Troso, monel, rotan, dan kreativitas masyarakat lokal.",
  },
  sejarah: {
    number: "06",
    category: "HISTORICAL JOURNEY",
    title: "Menelusuri Jejak Masa Lalu.",
    description: "Mengenal perjalanan sejarah, tokoh, dan peninggalan berharga Jepara.",
  },
  peta: {
    number: "07",
    category: "INTERACTIVE EXPLORATION",
    title: "Jepara dalam Satu Peta.",
    description: "Temukan lokasi destinasi, pusat budaya, kuliner, dan kerajinan melalui peta interaktif.",
  },
  paspor: {
    number: "08",
    category: "EXPLORER JOURNEY",
    title: "Setiap Penemuan Punya Cerita.",
    description: "Kumpulkan pencapaian, lencana, dan progres perjalanan eksplorasimu.",
  },
  koleksi: {
    number: "09",
    category: "MY COLLECTION",
    title: "Simpan Tempat Favoritmu.",
    description: "Kumpulan destinasi dan cerita Jepara yang ingin kamu jelajahi.",
  },
};

export default function FeaturePage() {
  const { feature } = useParams();
  const page = FEATURES[feature];

  if (!page) {
    return (
      <div className="flex min-h-[70svh] flex-col items-center justify-center text-center">
        <h1 className="font-heading text-5xl font-extrabold text-ink">
          404
        </h1>

        <p className="mt-3 font-body text-sm text-ink/60">
          Halaman tidak ditemukan.
        </p>

        <Link
          to="/"
          className="mt-6 rounded-full bg-ocean-900 px-6 py-3 font-heading text-xs font-bold text-white"
        >
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  return (
    <section className="relative flex min-h-[calc(100svh-8rem)] flex-col justify-center overflow-hidden rounded-[28px] bg-gradient-to-br from-ocean-950 via-ocean-900 to-ocean-700 px-6 py-16 text-cream sm:px-10 lg:px-16">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[500px] rounded-full bg-ocean-500/20 blur-[110px]" />

      <div className="relative z-10 max-w-3xl">
        <Link
          to="/"
          className="mb-10 inline-flex items-center gap-2 font-body text-xs font-bold text-aqua-300 transition hover:text-white"
        >
          <ArrowLeft size={15} />
          Kembali ke beranda
        </Link>

        <span className="font-body text-[10px] font-extrabold uppercase tracking-[0.25em] text-aqua-300">
          Chapter {page.number} / {page.category}
        </span>

        <h1 className="mt-6 font-heading text-4xl font-extrabold leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
          {page.title}
        </h1>

        <p className="mt-6 max-w-xl font-body text-sm leading-relaxed text-cream/70 sm:text-base">
          {page.description}
        </p>

        <div className="mt-10 inline-flex items-center gap-2 rounded-full border border-aqua-300/20 bg-aqua-300/10 px-5 py-3 font-body text-[10px] font-bold uppercase tracking-wider text-aqua-300">
          <Compass size={15} />
          Konten sedang dikembangkan
        </div>
      </div>

      <span className="pointer-events-none absolute bottom-5 right-6 font-heading text-[100px] font-extrabold leading-none text-white/[0.035] sm:text-[180px]">
        {page.number}
      </span>
    </section>
  );
}