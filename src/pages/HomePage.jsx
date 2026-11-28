import { Link } from "react-router";
import { ArrowUpRight, Compass, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <div className="relative isolate min-h-[calc(100svh-8rem)] overflow-hidden rounded-[28px] bg-gradient-to-br from-ocean-950 via-ocean-900 to-ocean-700 text-cream">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[500px] rounded-full bg-ocean-500/20 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 size-[500px] rounded-full bg-aqua-300/15 blur-[120px]" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:24px_24px]" />

      <section className="relative z-10 flex min-h-[calc(100svh-8rem)] flex-col justify-center px-6 py-16 sm:px-10 lg:px-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-4 py-2 backdrop-blur-xl">
            <Sparkles size={13} className="text-aqua-300" />

            <span className="font-body text-[9px] font-extrabold uppercase tracking-[0.2em] text-aqua-300">
              Interactive Nusantara Exploration
            </span>
          </div>

          <h1 className="mt-8 font-heading text-5xl font-extrabold leading-[0.95] tracking-[-0.065em] sm:text-7xl lg:text-8xl">
            Discover
            <span className="block text-aqua-300">
              Jepara.
            </span>
            <span className="mt-2 block text-cream/90">
              Endless Stories.
            </span>
          </h1>

          <p className="mt-7 max-w-xl font-body text-sm leading-relaxed text-cream/70 sm:text-base">
            Satu perjalanan untuk mengenal keindahan alam,
            kekayaan budaya, seni ukir, kuliner, sejarah,
            dan karya masyarakat Jepara.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/jelajah"
              className="group inline-flex items-center gap-3 rounded-full bg-coral-500 px-6 py-3.5 font-heading text-xs font-extrabold text-white shadow-lg shadow-coral-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              Mulai Jelajah

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              to="/peta"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.07] px-6 py-3.5 font-heading text-xs font-bold text-white transition duration-300 hover:bg-white/[0.14]"
            >
              <Compass size={16} />
              Explore Map
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}