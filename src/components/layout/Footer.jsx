import { Link } from "react-router";
import { ArrowUpRight, CheckCircle2, MapPin } from "lucide-react";
import "./footer.css";

const FOOTER_CATEGORIES = [
  "Wisata",
  "Kuliner",
  "Seni Ukir",
  "Tradisi",
  "Alam",
];

const FOOTER_LINKS = [
  { label: "Tentang Jepara", path: "/#tentang-jepara" },
  { label: "Jelajah", path: "/#jelajah" },
  { label: "Warisan", path: "/#warisan" },
  { label: "Jejak", path: "/#jejak" },
  { label: "Komunitas", path: "/komunitas" },
];

const BUBBLES = [
  "left-[7%] size-[13px]",
  "left-[18%] size-[29px] [animation-delay:2s]",
  "left-[34%] size-[10px] [animation-delay:4s]",
  "left-[58%] size-[20px] [animation-delay:1s]",
  "left-[76%] size-[34px] [animation-delay:3s]",
  "left-[89%] size-[14px] [animation-delay:5s]",
  "left-[95%] size-[25px] [animation-delay:2.5s]",
  "left-[47%] size-[16px] [animation-delay:6s]",
];

function FooterBubbles() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {BUBBLES.map((bubble, index) => (
        <span
          key={index}
          className={`jj-footer-bubble absolute bottom-[-50px] rounded-full border border-[#20B8D5]/25 bg-[#75D9E8]/10 shadow-[inset_0_0_8px_rgba(255,255,255,0.4)] ${bubble}`}
        />
      ))}
    </div>
  );
}

function FooterBrand() {
  return (
    <div className="max-w-[400px]">
      <Link to="/" className="inline-flex max-w-[245px]" aria-label="Jelajah Jepara">
        <img src="/images/logo.svg" alt="Jelajah Jepara" className="block h-auto w-full object-contain" />
      </Link>

      <p className="mt-7 max-w-[340px] text-[13px] leading-[1.7] text-[#71858A] max-md:mt-5 max-md:text-xs">
        Menjelajahi keindahan, mengenal budaya, dan menemukan cerita dari setiap sudut Kabupaten Jepara.
      </p>

      <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4 max-[420px]:flex-col">
        <div className="flex flex-col gap-1">
          <span className="text-[9px] font-bold tracking-[0.09em] text-[#8A9B9B]">
            LOKASI
          </span>
          <strong className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#183B45]">
            <MapPin size={13} />
            Jepara, Jawa Tengah
          </strong>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-[9px] font-bold tracking-[0.09em] text-[#8A9B9B]">
            RUANG KOMUNITAS
          </span>
          <Link
            to="/komunitas"
            className="text-[11px] font-bold text-[#183B45] transition-colors hover:text-[#075B75]"
          >
            Berbagi cerita bersama penjelajah
          </Link>
        </div>
      </div>
    </div>
  );
}

function FooterCTA() {
  return (
    <div className="flex flex-col items-end text-right max-md:items-start max-md:text-left">
      <span className="inline-flex items-center gap-2 text-[9px] font-extrabold tracking-[0.2em] text-[#A47C45]">
        <span className="h-px w-4 bg-[#D9B47C]" />
        TEMUKAN CERITA BARU
      </span>

      <h2 className="mt-3 max-w-[390px] font-[Bricolage_Grotesque] text-[clamp(23px,2vw,27px)] font-extrabold leading-[1.2] tracking-[-0.045em] text-[#063A4A]">
        Jepara lebih dekat,{" "}
        <span className="text-[#AE8248]">setiap sudut punya cerita.</span>
      </h2>

      <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5 max-md:justify-start max-[420px]:w-full">
        <Link
          to="/#jelajah"
          className="inline-flex min-h-[42px] items-center justify-center gap-3 rounded-full bg-[#075B75] px-4 text-xs font-extrabold text-white transition-all hover:-translate-y-0.5 hover:bg-[#063A4A] max-[420px]:min-h-10 max-[420px]:px-3 max-[420px]:text-[11px]"
        >
          <span>Mulai Jelajah</span>
          <span className="grid size-6 place-items-center rounded-full bg-[#C5F0F5] text-[#063A4A]">
            <ArrowUpRight size={15} />
          </span>
        </Link>

        <Link
          to="/komunitas"
          className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#075B75]/15 bg-white/70 px-4 text-xs font-extrabold text-[#075B75] transition-all hover:-translate-y-0.5 hover:border-[#75D9E8] hover:bg-[#C5F0F5] max-[420px]:min-h-10 max-[420px]:px-3 max-[420px]:text-[11px]"
        >
          Join Komunitas
        </Link>
      </div>
    </div>
  );
}

function FooterCategories() {
  return (
    <div className="flex flex-wrap justify-end gap-2 max-md:justify-start">
      {FOOTER_CATEGORIES.map((category) => (
        <span
          key={category}
          className="inline-flex min-h-[25px] items-center whitespace-nowrap rounded-full border border-[#075B75]/15 bg-white/75 px-3 text-[10px] font-bold text-[#075B75] max-[420px]:min-h-[23px] max-[420px]:px-2.5 max-[420px]:text-[9px]"
        >
          {category}
        </span>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative z-2 w-full overflow-hidden rounded-tr-[48px] border-t border-[#075B75]/10 bg-[#FFF4E2] text-[#183B45] max-md:rounded-tr-[34px]">
      <div
        className="absolute left-0 top-0 z-10 h-1 w-full bg-[linear-gradient(90deg,#063A4A_0%,#075B75_22%,#20B8D5_48%,#75D9E8_68%,#D9B47C_88%,#E8C77E_100%)]"
        aria-hidden="true"
      />

      <FooterBubbles />

      <div className="relative z-2 mx-auto w-[min(100%-64px,1216px)] max-md:w-[min(100%-40px,560px)] max-[420px]:w-[calc(100%-32px)]">
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(300px,380px)] items-center gap-20 py-12 max-lg:gap-12 max-md:grid-cols-1 max-md:gap-9 max-md:py-9">
          <FooterBrand />
          <FooterCTA />
        </div>

        <div className="flex min-h-[62px] items-center justify-between gap-5 border-y border-[#075B75]/10 max-md:flex-col max-md:items-start max-md:gap-4 max-md:py-4">
          <div className="flex items-center gap-3 text-[11px] font-extrabold text-[#183B45] max-[420px]:items-start max-[420px]:text-[10px]">
            <CheckCircle2 size={14} className="shrink-0 text-[#075B75]" />
            <span>
              Mengenal Jepara melalui alam, budaya, dan masyarakatnya
            </span>
          </div>

          <FooterCategories />
        </div>

        <div className="flex min-h-12 items-center justify-between gap-5 max-md:flex-col max-md:items-start max-md:gap-3 max-md:py-4">
          <p className="text-[10px] text-[#8B9B9C] max-[420px]:text-[9px]">
            © {new Date().getFullYear()} Jelajah Jepara. Seluruh hak dilindungi.
          </p>

          <nav
            className="flex flex-wrap items-center justify-end gap-5 max-md:justify-start max-[420px]:gap-4"
            aria-label="Navigasi footer"
          >
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className="text-[10px] text-[#718B90] transition-colors hover:text-[#075B75]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}