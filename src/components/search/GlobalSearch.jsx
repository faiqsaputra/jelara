import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { SEARCH_INDEX, SEARCH_CATEGORIES } from "../../data/searchIndex";
import "./GlobalSearch.css";

export default function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Semua");

  const inputRef = useRef(null);

  const closeSearch = () => {
    setOpen(false);
    setQuery("");
    setCategory("Semua");
  };

  // Menerima perintah pembukaan dari DesktopNavbar dan MobileNavbar.
  useEffect(() => {
    const handleOpenSearch = () => {
      setOpen(true);
    };

    window.addEventListener("jj:open-search", handleOpenSearch);

    return () => {
      window.removeEventListener("jj:open-search", handleOpenSearch);
    };
  }, []);

  // Shortcut keyboard Ctrl + K / Cmd + K dan Escape.
  useEffect(() => {
    const handleKeyDown = (event) => {
      const isShortcut =
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k";

      if (isShortcut) {
        event.preventDefault();
        setOpen(true);
      }

      if (event.key === "Escape") {
        closeSearch();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Fokus otomatis ke input dan kunci scroll halaman.
  useEffect(() => {
    if (!open) return undefined;

    const timeout = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 100);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.clearTimeout(timeout);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // Filter konten berdasarkan kata kunci dan kategori.
  const filteredResults = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return SEARCH_INDEX.filter((item) => {
      const matchesCategory =
        category === "Semua" || item.category === category;

      const searchableText = [
        item.title,
        item.category,
        item.description,
        ...(item.keywords || []),
      ]
        .join(" ")
        .toLowerCase();

      const matchesQuery =
        !normalizedQuery || searchableText.includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  // Kelompokkan hasil berdasarkan kategori.
  const groupedResults = useMemo(() => {
    return filteredResults.reduce((groups, item) => {
      if (!groups[item.category]) {
        groups[item.category] = [];
      }

      groups[item.category].push(item);

      return groups;
    }, {});
  }, [filteredResults]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="jj-search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeSearch();
            }
          }}
        >
          <motion.section
            className="jj-search-panel"
            initial={{ opacity: 0, y: -22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label="Pencarian Jelajah Jepara"
          >
            <div className="jj-search-heading">
              <div>
                <span className="jj-search-eyebrow">
                  JELAJAH JEPARA
                </span>

                <h2>Temukan ceritamu.</h2>
              </div>

              <button
                type="button"
                className="jj-search-close"
                onClick={closeSearch}
                aria-label="Tutup pencarian"
              >
                ESC <span>×</span>
              </button>
            </div>

            <div className="jj-search-input-wrap">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="10.8" cy="10.8" r="6.8" />
                <path d="m16 16 4.5 4.5" />
              </svg>

              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari destinasi, budaya, sejarah, kerajinan..."
                aria-label="Kata kunci pencarian"
              />

              {query && (
                <button
                  type="button"
                  className="jj-search-clear"
                  onClick={() => setQuery("")}
                >
                  Hapus
                </button>
              )}
            </div>

            <div className="jj-search-categories">
              {SEARCH_CATEGORIES.map((item) => (
                <button
                  type="button"
                  key={item}
                  onClick={() => setCategory(item)}
                  className={category === item ? "is-active" : ""}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="jj-search-results">
              <div className="jj-search-results-heading">
                <span>
                  {query ? "HASIL PENCARIAN" : "JELAJAHI KONTEN"}
                </span>

                <span>{filteredResults.length} ditemukan</span>
              </div>

              {filteredResults.length > 0 ? (
                Object.entries(groupedResults).map(([group, items]) => (
                  <div className="jj-search-group" key={group}>
                    <h3>{group}</h3>

                    {items.map((item) => (
                      <Link
                        key={item.id}
                        to={item.path}
                        onClick={closeSearch}
                        className="jj-search-result"
                      >
                        <span className="jj-search-result-marker">
                          {item.title.charAt(0)}
                        </span>

                        <span className="jj-search-result-copy">
                          <strong>{item.title}</strong>
                          <small>{item.description}</small>
                        </span>

                        <span className="jj-search-result-arrow">
                          ↗
                        </span>
                      </Link>
                    ))}
                  </div>
                ))
              ) : (
                <div className="jj-search-empty">
                  <p>Tidak ada cerita yang ditemukan.</p>

                  <span>
                    Coba kata kunci lain atau pilih kategori berbeda.
                  </span>
                </div>
              )}
            </div>

            <div className="jj-search-footer">
              <span>JEJAK TERUKIR, ALAM BERCERITA.</span>
              <span>JELAJAH JEPARA SEARCH</span>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}