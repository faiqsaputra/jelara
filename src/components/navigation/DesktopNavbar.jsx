import { useState } from "react";
import { Link, useLocation } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { isNavActive } from "./navigation-data";

const DESKTOP_LINKS = [
  { id: "beranda", label: "Beranda", path: "/" },
  { id: "jelajah", label: "Jelajah", path: "/jelajah" },
  { id: "ukir", label: "Seni Ukir", path: "/ukir" },
  { id: "budaya", label: "Seni & Budaya", path: "/budaya" },
  { id: "kuliner", label: "Kuliner", path: "/kuliner" },
  { id: "peta", label: "Peta Jepara", path: "/peta" },
];

function CarvedOrnament() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 76"
      fill="none"
      className="jj-nav-ornament"
    >
      <g stroke="#D9B47C" strokeWidth="1.2" strokeLinecap="round">
        <path d="M2 70C34 68 34 32 63 30C83 28 90 49 76 58C67 64 54 58 58 48C62 40 72 44 70 51" />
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

function NavItem({ item, active, highlighted, onHover, onFocus }) {
  const selected = highlighted === item.id;

  return (
    <motion.div
      className="jj-nav-item"
      onHoverStart={() => onHover(item.id)}
      onFocusCapture={() => onFocus(item.id)}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.96 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 22,
      }}
    >
      {selected && (
        <motion.span
          layoutId="jj-nav-indicator"
          className="jj-nav-jelly"
          transition={{
            type: "spring",
            stiffness: 350,
            damping: 27,
            mass: 0.7,
          }}
        />
      )}

      <Link
        to={item.path}
        aria-current={active ? "page" : undefined}
        className={`jj-nav-link ${
          selected || active ? "jj-nav-link-active" : ""
        }`}
      >
        <span>{item.label}</span>

        {active && (
          <motion.span
            layoutId="jj-nav-active-dot"
            className="jj-nav-active-dot"
            transition={{
              type: "spring",
              stiffness: 420,
              damping: 26,
            }}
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

  const activeItem =
    DESKTOP_LINKS.find((item) =>
      isNavActive(location.pathname, item.path)
    )?.id ?? "beranda";

  const highlighted = hovered ?? activeItem;

  return (
    <motion.header
      initial={
        reducedMotion
          ? false
          : {
              opacity: 0,
              y: -28,
              scale: 0.96,
            }
      }
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      transition={{
        duration: 0.8,
        delay: 0.12,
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
                ? {}
                : {
                    scale: 1.035,
                    rotate: -0.5,
                  }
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
            />
          ))}
        </div>

        <Link to="/jelajah" className="jj-nav-cta group">
          <span>Mulai Jelajah</span>

          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </nav>
    </motion.header>
  );
}