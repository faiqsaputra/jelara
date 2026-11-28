import { Link } from "react-router";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[70svh] flex-col items-center justify-center rounded-[28px] bg-sky-100 px-6 text-center">
      <span className="font-heading text-7xl font-extrabold tracking-tighter text-ocean-700">
        404
      </span>

      <div className="mt-5 grid size-14 place-items-center rounded-2xl bg-ocean-900/10 text-ocean-900">
        <Compass size={27} />
      </div>

      <h1 className="mt-5 font-heading text-2xl font-extrabold text-ink">
        Perjalanan Belum Ditemukan
      </h1>

      <p className="mt-3 max-w-sm font-body text-sm leading-relaxed text-ink/60">
        Sepertinya halaman yang kamu cari belum tersedia
        dalam perjalanan eksplorasi Jepara.
      </p>

      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-ocean-900 px-6 py-3 font-heading text-xs font-bold text-white transition hover:-translate-y-1 hover:bg-ocean-700"
      >
        <ArrowLeft size={15} />
        Kembali ke Beranda
      </Link>
    </section>
  );
}