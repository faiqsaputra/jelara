
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { isNavActive } from "./navigation-data";
import SearchTrigger from "../search/SearchTrigger";

const DESKTOP_LINKS = [
  { id: "beranda", label: "Beranda", path: "/#beranda" },
  { id: "tentang-jepara", label: "Tentang Jepara", path: "/#tentang-jepara" },
  { id: "jelajah", label: "Jelajah", path: "/#jelajah" },
  { id: "kuliner", label: "Kuliner", path: "/#kuliner" },
  { id: "warisan", label: "Warisan Jepara", path: "/#warisan" },
  { id: "jejak", label: "Jejak Jepara", path: "/#jejak" },
];

const SECTION_IDS = DESKTOP_LINKS.map((item) => item.id);

const BUBBLE_TRANSITION = {
  type: "spring",
  stiffness: 350,
  damping: 27,
  mass: 0.7,
};

function getValidHash(hash) {
  let targetId = "";

  try {
    targetId = decodeURIComponent(hash.replace(/^#/, ""));
  } catch {
    return null;
  }

  return SECTION_IDS.includes(targetId) ? targetId : null;
}

function CarvedOrnament() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 76"
      fill="none"
      className="jj-nav-ornament"
    >
      <g stroke="#D9B47C" strokeWidth="1.2" strokeLinecap="round">
        <path d="M2 70C34 68 34 32 63 30C83 28 90 49 76 58C67 64 54 58 58 48C62 40 72 44 70 51Z" />
        <path d="M12 70C38 63 38 42 62 40C76 39 80 52 72 58" />
        <path d="M45 44C37 34 40 19 53 13C56 24 54 33 45 44Z" />
        <path d="M60 37C57 23 67 12 80 11C79 25 72 33 60 37Z" />
        <path d="M86 57C104 38 101 18 119 13C139 7 147 24 136 34C126 43 111 34 116 24" />
        <path d="M96 64C119 51 115 30 134 25" />
        <path d="M130 65C151 51 155 29 176 28C195 27 200 46 187 54C176 60 164 51 172 43" />
        <path d="M146 66C165 54 164 38 181 37" />
        <path d="M205 65C220 49 221 28 240 23C256 19 269 34 260 45C252 54 240 47 245 39" />
        <path d="M217 65C235 48 239 38 254 36" />
        <path d="M266 65C277 54 277 41 290 37" />
      </g>

      <g fill="#D9B47C">
        <circle cx="45" cy="44" r="2" />
        <circle cx="60" cy="37" r="2" />
        <circle cx="130" cy="65" r="2" />
        <circle cx="205" cy="65" r="2" />
      </g>
    </svg>
  );
}

function NavItem({
  item,
  active,
  highlighted,
  onHover,
  onFocus,
  reducedMotion,
}) {
  const selected = highlighted === item.id;

  return (
    <motion.div
      className="jj-nav-item"
      onHoverStart={() => onHover(item.id)}
      onFocusCapture={() => onFocus(item.id)}
      whileHover={reducedMotion ? undefined : { y: -1 }}
      whileTap={reducedMotion ? undefined : { scale: 0.96 }}
      transition={
        reducedMotion
          ? { duration: 0.01 }
          : { type: "spring", stiffness: 400, damping: 22 }
      }
    >
      {selected && (
        <motion.span
          layoutId="jj-nav-indicator"
          className="jj-nav-jelly"
          transition={
            reducedMotion
              ? { duration: 0.01 }
              : BUBBLE_TRANSITION
          }
        />
      )}

      <Link
        to={item.path}
        aria-current={active ? "location" : undefined}
        className={`jj-nav-link ${
          selected || active ? "jj-nav-link-active" : ""
        }`}
      >
        <span>{item.label}</span>

        {active && (
          <motion.span
            layoutId="jj-nav-active-dot"
            className="jj-nav-active-dot"
            transition={
              reducedMotion
                ? { duration: 0.01 }
                : { type: "spring", stiffness: 420, damping: 26 }
            }
          />
        )}
      </Link>

      {selected && (
        <span className="jj-nav-bubbles" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
      )}
    </motion.div>
  );
}

export default function DesktopNavbar() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();

  const [hovered, setHovered] = useState(null);
  const [activeSection, setActiveSection] = useState("beranda");

  const isHomePage = location.pathname === "/";

  // Deteksi section aktif berdasarkan posisi scroll.
  useEffect(() => {
    if (!isHomePage) return undefined;

    let animationFrame = null;

    const updateActiveSection = () => {
      if (animationFrame !== null) return;

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = null;

        const activationLine = window.innerHeight * 0.4;

        const sections = SECTION_IDS.map((id) => {
          const element = document.getElementById(id);

          if (!element) return null;

          return {
            id,
            rect: element.getBoundingClientRect(),
          };
        }).filter(Boolean);

        if (sections.length === 0) return;

        // Cari section yang sedang melewati garis aktivasi.
        const currentSection = sections.find(
          ({ rect }) =>
            rect.top <= activationLine &&
            rect.bottom > activationLine
        );

        if (currentSection) {
          setActiveSection(currentSection.id);
          return;
        }

        // Jika belum memasuki section berikutnya.
        const nextSection = sections
          .filter(({ rect }) => rect.top > activationLine)
          .sort((a, b) => a.rect.top - b.rect.top)[0];

        if (nextSection) {
          setActiveSection(nextSection.id);
          return;
        }

        // Jika sudah melewati seluruh section.
        setActiveSection(sections[sections.length - 1].id);
      });
    };

    // Sinkronisasi berdasarkan hash URL.
    const syncHash = () => {
      const targetId = getValidHash(location.hash);

      if (targetId) {
        setActiveSection(targetId);
      }

      updateActiveSection();
    };

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("hashchange", updateActiveSection);

    syncHash();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, [isHomePage, location.hash]);

  // Sinkronisasi ketika berpindah halaman atau section.
  useEffect(() => {
    setHovered(null);

    if (!isHomePage) return;

    const targetId = getValidHash(location.hash);

    if (targetId) {
      setActiveSection(targetId);
    } else if (!location.hash) {
      setActiveSection("beranda");
    }
  }, [location.pathname, location.hash, isHomePage]);

  // Tentukan navigasi aktif untuk halaman selain beranda.
  const routeActiveItem = DESKTOP_LINKS.find((item) =>
    isNavActive(location.pathname, item.path)
  )?.id;

  const activeItem = isHomePage
    ? activeSection
    : routeActiveItem;

  const highlighted = hovered ?? activeItem;

  return (
    <motion.header
      initial={
        reducedMotion
          ? false
          : { opacity: 0, y: -28, scale: 0.96 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: reducedMotion ? 0.01 : 0.8,
        delay: reducedMotion ? 0 : 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="jj-desktop-header"
    >
      <nav
        aria-label="Navigasi utama"
        onMouseLeave={() => setHovered(null)}
        className="jj-desktop-pill"
      >
        <div className="jj-nav-surface" aria-hidden="true" />

        <CarvedOrnament />

        <Link
          to="/"
          className="jj-nav-logo"
          aria-label="Jelajah Jepara, kembali ke beranda"
        >
          <motion.img
            src="/images/logo.png"
            alt="Jelajah Jepara"
            draggable="false"
            whileHover={
              reducedMotion
                ? undefined
                : { scale: 1.035, rotate: -0.5 }
            }
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 18,
            }}
            className="h-auto w-[154px] object-contain xl:w-[174px]"
          />
        </Link>

        <div className="jj-nav-links">
          {DESKTOP_LINKS.map((item) => (
            <NavItem
              key={item.id}
              item={item}
              active={activeItem === item.id}
              highlighted={highlighted}
              onHover={setHovered}
              onFocus={setHovered}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>

        <SearchTrigger
          onClick={() =>
            window.dispatchEvent(new Event("jj:open-search"))
          }
          variant="desktop"
        />

        <Link to="/komunitas" className="jj-nav-cta group">
          <span>Join Komunitas</span>

          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </nav>
    </motion.header>
  );
}