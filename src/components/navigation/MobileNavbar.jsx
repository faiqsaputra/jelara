import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  House,
  Compass,
  Landmark,
  Footprints,
  Leaf,
  Hammer,
  Utensils,
  BookOpen,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

import SearchTrigger from "../search/SearchTrigger";
import "./navbar-mobile.css";

const MOBILE_TABS = [
  {
    id: "beranda",
    label: "Beranda",
    path: "/#beranda",
    icon: House,
  },
  {
    id: "tentang-jepara",
    label: "Tentang",
    path: "/#tentang-jepara",
    icon: Landmark,
  },
  {
    id: "jelajah",
    label: "Jelajah",
    path: "/#jelajah",
    icon: Compass,
  },
  {
    id: "warisan",
    label: "Warisan",
    path: "/#warisan",
    icon: Hammer,
  },
];

const MORE_LINKS = [
  {
    id: "kuliner",
    label: "Kuliner Khas",
    description: "Menjelajahi cita rasa Jepara",
    path: "/#kuliner",
    sectionId: "kuliner",
    icon: Utensils,
  },
  {
    id: "jejak",
    label: "Jejak Jepara",
    description: "Mengenal alam dan kehidupan Jepara",
    path: "/#jejak",
    sectionId: "jejak",
    icon: Footprints,
  },
  {
    id: "hayati",
    label: "Flora & Fauna",
    description: "Keanekaragaman hayati Jepara",
    path: "/#jejak",
    sectionId: "jejak",
    icon: Leaf,
  },
  {
    id: "kriya",
    label: "Seni & Kerajinan",
    description: "Ukiran dan karya lokal Jepara",
    path: "/#warisan",
    sectionId: "warisan",
    icon: Hammer,
  },
  {
    id: "budaya",
    label: "Tradisi & Sejarah",
    description: "Mengenal warisan budaya Jepara",
    path: "/#warisan",
    sectionId: "warisan",
    icon: BookOpen,
  },
];

const SECTION_IDS = [
  "beranda",
  "tentang-jepara",
  "jelajah",
  "kuliner",
  "warisan",
  "jejak",
];

const BUBBLE_TRANSITION = {
  type: "spring",
  stiffness: 340,
  damping: 24,
  mass: 0.75,
};

function getHashSection(hash) {
  const sectionId = hash.replace("#", "");
  return SECTION_IDS.includes(sectionId) ? sectionId : null;
}

function openGlobalSearch() {
  window.dispatchEvent(new Event("jj:open-search"));
}

function MobileHeader({ reducedMotion, communityActive }) {
  return (
    <motion.header
      initial={reducedMotion ? false : { opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reducedMotion ? 0.01 : 0.65,
        delay: reducedMotion ? 0 : 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="jj-mobile-topbar"
    >
      <Link
        to="/"
        aria-label="Jelajah Jepara, kembali ke beranda"
        className="jj-mobile-top-logo"
      >
        <img
          src="/images/logo.svg"
          alt="Jelajah Jepara"
          draggable="false"
        />
      </Link>

      <div className="jj-mobile-header-actions">
        <SearchTrigger
          onClick={openGlobalSearch}
          variant="mobile"
        />

        <Link
          to="/komunitas"
          aria-current={communityActive ? "page" : undefined}
          className={`jj-mobile-start-button ${communityActive ? "is-active" : ""}`}
        >
          <span>Join Komunitas</span>
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </motion.header>
  );
}

function ActiveBubble({ children, reducedMotion }) {
  return (
    <motion.span
      layoutId="jj-mobile-active-bubble"
      className="jj-mobile-active-bubble"
      transition={reducedMotion ? { duration: 0.01 } : BUBBLE_TRANSITION}
    >
      {children}
      <span className="jj-mobile-bubble-shine" />
    </motion.span>
  );
}

function MobileTab({ item, active, reducedMotion }) {
  const Icon = item.icon;

  return (
    <motion.div
      className="jj-mobile-tab-wrapper"
      whileTap={reducedMotion ? undefined : { scale: 0.92 }}
    >
      <Link
        to={item.path}
        aria-label={item.label}
        aria-current={active ? "location" : undefined}
        className={`jj-mobile-tab ${active ? "is-active" : ""}`}
      >
        <span className="jj-mobile-tab-icon">
          {active ? (
            <ActiveBubble reducedMotion={reducedMotion}>
              <Icon size={21} strokeWidth={2.1} />
            </ActiveBubble>
          ) : (
            <Icon size={20} strokeWidth={1.8} />
          )}
        </span>

        <span className="jj-mobile-tab-label">{item.label}</span>
      </Link>
    </motion.div>
  );
}

function MoreTab({ open, activeRoute, onClick, reducedMotion }) {
  const selected = open || activeRoute;

  return (
    <motion.button
      type="button"
      whileTap={reducedMotion ? undefined : { scale: 0.92 }}
      onClick={onClick}
      aria-label={open ? "Tutup menu lainnya" : "Buka menu lainnya"}
      aria-expanded={open}
      className={`jj-mobile-tab ${selected ? "is-active" : ""}`}
    >
      <span className="jj-mobile-tab-icon">
        {selected ? (
          <ActiveBubble reducedMotion={reducedMotion}>
            {open ? (
              <X size={21} strokeWidth={2.1} />
            ) : (
              <Menu size={21} strokeWidth={2.1} />
            )}
          </ActiveBubble>
        ) : (
          <Menu size={20} strokeWidth={1.8} />
        )}
      </span>

      <span className="jj-mobile-tab-label">
        {open ? "Tutup" : "Lainnya"}
      </span>
    </motion.button>
  );
}

function MoreMenuPanel({ activeSection, onClose, reducedMotion }) {
  return (
    <>
      <motion.button
        type="button"
        aria-label="Tutup menu tambahan"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reducedMotion ? 0.01 : 0.2 }}
        onClick={onClose}
        className="jj-mobile-menu-backdrop"
      />

      <motion.section
        initial={
          reducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 24, scale: 0.96 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={
          reducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 18, scale: 0.97 }
        }
        transition={
          reducedMotion
            ? { duration: 0.01 }
            : {
                type: "spring",
                stiffness: 320,
                damping: 28,
              }
        }
        aria-label="Menu tambahan"
        className="jj-mobile-more-panel"
      >
        <div className="jj-mobile-more-heading">
          <div>
            <span className="jj-mobile-more-eyebrow">
              TEMUKAN LEBIH BANYAK
            </span>

            <h3>Jelajahi sisi lain Jepara</h3>

            <p>Setiap sudut punya cerita untuk ditemukan.</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="jj-mobile-more-close"
            aria-label="Tutup menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="jj-mobile-more-grid">
          {MORE_LINKS.map((item, index) => {
            const Icon = item.icon;
            const active = activeSection === item.sectionId;

            return (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: reducedMotion ? 0 : index * 0.055,
                  duration: reducedMotion ? 0.01 : 0.25,
                }}
              >
                <Link
                  to={item.path}
                  onClick={onClose}
                  aria-current={active ? "location" : undefined}
                  className={`jj-mobile-more-card ${active ? "is-active" : ""}`}
                >
                  <span className="jj-mobile-more-icon">
                    <Icon size={19} />
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-bold text-[#174B55]">
                      {item.label}
                    </span>

                    <span className="mt-1 block text-[10px] text-[#71858A]">
                      {item.description}
                    </span>
                  </span>

                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-[#B68A50]"
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="jj-mobile-more-footer">
          <span>JELAJAH JEPARA</span>
          <span>JEJAK TERUKIR, ALAM BERCERITA.</span>
        </div>
      </motion.section>
    </>
  );
}

export default function MobileNavbar() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();

  const [moreOpen, setMoreOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(
    () => getHashSection(location.hash) || "beranda"
  );

  const isHomePage = location.pathname === "/";
  const communityActive = location.pathname.startsWith("/komunitas");
  const activeMore = isHomePage && ["kuliner", "jejak"].includes(activeSection);
  const closeMore = () => setMoreOpen(false);

  useEffect(() => {
    if (!isHomePage) {
      setActiveSection("");
      return undefined;
    }

    let animationFrame = null;

    const updateActiveSection = () => {
      const activationLine = window.innerHeight * 0.4;
      let currentSection = "beranda";

      SECTION_IDS.forEach((id) => {
        const element = document.getElementById(id);
        if (!element) return;

        if (element.getBoundingClientRect().top <= activationLine) {
          currentSection = id;
        }
      });

      const isAtPageBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;

      if (isAtPageBottom) {
        currentSection = SECTION_IDS[SECTION_IDS.length - 1];
      }

      setActiveSection((previous) =>
        previous === currentSection ? previous : currentSection
      );
    };

    const scheduleUpdate = () => {
      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }

      animationFrame = requestAnimationFrame(updateActiveSection);
    };

    scheduleUpdate();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);

    return () => {
      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }

      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, [isHomePage, location.hash, location.pathname]);

  useEffect(() => {
    setMoreOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!moreOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMoreOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [moreOpen]);

  useEffect(() => {
    if (!moreOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [moreOpen]);

  return (
    <>
      <MobileHeader
        reducedMotion={reducedMotion}
        communityActive={communityActive}
      />

      <AnimatePresence>
        {moreOpen && (
          <MoreMenuPanel
            key="more-menu-panel"
            activeSection={activeSection}
            onClose={closeMore}
            reducedMotion={reducedMotion}
          />
        )}
      </AnimatePresence>

      <motion.nav
        initial={reducedMotion ? false : { opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0.01 : 0.7,
          delay: reducedMotion ? 0 : 0.18,
          ease: [0.22, 1, 0.36, 1],
        }}
        aria-label="Navigasi utama mobile"
        className="jj-mobile-bottom-nav"
      >
        <div className="jj-mobile-bottom-decoration" aria-hidden="true" />

        {MOBILE_TABS.map((item) => (
          <MobileTab
            key={item.id}
            item={item}
            active={isHomePage && activeSection === item.id}
            reducedMotion={reducedMotion}
          />
        ))}

        <MoreTab
          open={moreOpen}
          activeRoute={activeMore}
          onClick={() => setMoreOpen((value) => !value)}
          reducedMotion={reducedMotion}
        />
      </motion.nav>
    </>
  );
}