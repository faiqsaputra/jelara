import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CULINARY_DATA, CULINARY_CATEGORIES } from "../../data/culinaryData";
import "./CulinaryGallery.css";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function CulinaryCard({ item, index, onSelect }) {
  return (
    <motion.article
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay: index * 0.06 }}
      className={`jj-culinary-card ${item.featured ? "is-featured" : ""}`}
      onClick={() => onSelect(item)}
    >
      <button
        type="button"
        className="jj-culinary-card-button"
        aria-label={`Lihat cerita ${item.name}`}
        onClick={() => onSelect(item)}
      >
        <div className="jj-culinary-card-image">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onError={(event) => {
              event.currentTarget.style.opacity = "0";
            }}
          />

          <span className="jj-culinary-card-category">
            {item.category}
          </span>

          <span className="jj-culinary-card-number">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="jj-culinary-card-overlay" />
        </div>

        <div className="jj-culinary-card-content">
          <div className="jj-culinary-card-origin">
            <span className="jj-culinary-origin-dot" />
            {item.origin}
          </div>

          <h3>{item.name}</h3>

          <p>{item.description}</p>

          <div className="jj-culinary-card-bottom">
            <span>Jelajahi cerita</span>
            <span className="jj-culinary-card-arrow">↗</span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

function FeaturedCulinary({ item, onSelect }) {
  if (!item) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="jj-culinary-featured"
    >
      <div className="jj-culinary-featured-image">
        <img src={item.image} alt={item.name} loading="lazy" />

        <div className="jj-culinary-featured-overlay" />

        <span className="jj-culinary-featured-label">
          CITA RASA PILIHAN
        </span>
      </div>

      <div className="jj-culinary-featured-content">
        <span className="jj-culinary-eyebrow">
          THE TASTE OF JEPARA
        </span>

        <h3>{item.name}</h3>

        <p>{item.description}</p>

        <button
          type="button"
          onClick={() => onSelect(item)}
          className="jj-culinary-featured-button"
        >
          Kenali kulinernya
          <span>↗</span>
        </button>
      </div>
    </motion.div>
  );
}

function CulinaryDetail({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="jj-culinary-modal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <motion.div
          className="jj-culinary-modal-panel"
          initial={{ opacity: 0, y: 35, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-label={`Informasi ${item.name}`}
        >
          <button
            type="button"
            className="jj-culinary-modal-close"
            onClick={onClose}
            aria-label="Tutup detail kuliner"
          >
            ×
          </button>

          <div className="jj-culinary-modal-image">
            <img src={item.image} alt={item.name} />

            <span>{item.category}</span>
          </div>

          <div className="jj-culinary-modal-content">
            <span className="jj-culinary-eyebrow">
              RASA DAN CERITA DARI JEPARA
            </span>

            <h2>{item.name}</h2>

            <p className="jj-culinary-modal-origin">
              {item.origin}
            </p>

            <p className="jj-culinary-modal-description">
              {item.description}
            </p>

            <div className="jj-culinary-seller">
              <div className="jj-culinary-seller-heading">
                <span className="jj-culinary-seller-icon">⌖</span>

                <div>
                  <span>TEMUKAN KULINER INI</span>
                  <h3>{item.seller}</h3>
                </div>
              </div>

              <p>{item.sellerLocation}</p>

              <span
                className={`jj-culinary-seller-status ${
                  item.sellerStatus === "Perlu konfirmasi penjual"
                    ? "is-unverified"
                    : ""
                }`}
              >
                {item.sellerStatus}
              </span>

              <a
                href={item.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="jj-culinary-maps-button"
              >
                Temukan di Google Maps
                <span>↗</span>
              </a>
            </div>

            <div className="jj-culinary-modal-footer">
              <span>JELAJAH JEPARA</span>
              <span>JEJAK TERUKIR, ALAM BERCERITA.</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function CulinaryGallery() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCulinary, setSelectedCulinary] = useState(null);

  const featuredCulinary = useMemo(
    () => CULINARY_DATA.find((item) => item.featured),
    []
  );

  const filteredCulinary = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return CULINARY_DATA.filter((item) => {
      const matchesCategory =
        activeCategory === "Semua" ||
        item.category === activeCategory;

      const searchableText = [
        item.name,
        item.category,
        item.origin,
        item.description,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !normalizedQuery ||
        searchableText.includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="kuliner" className="jj-culinary-section">
      <div className="jj-culinary-container">
        {/* Section Introduction */}
        <motion.div
          className="jj-culinary-heading"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={reveal}
        >
          <h2>
            Rasa yang Menjadi
            <span> Cerita.</span>
          </h2>

          <p>
            Dari hidangan pesisir hingga jajanan tradisional,
            setiap rasa menyimpan cerita tentang kehidupan dan
            kekayaan budaya Jepara.
          </p>
        </motion.div>

        {/* Featured Culinary */}
        {featuredCulinary && (
          <FeaturedCulinary
            item={featuredCulinary}
            onSelect={setSelectedCulinary}
          />
        )}

        {/* Gallery Heading */}
        <div className="jj-culinary-gallery-heading">
          <div>
            <span className="jj-culinary-eyebrow">
              THE LOCAL FLAVORS
            </span>

            <h3>Kenali kekayaan rasa Jepara</h3>
          </div>

          <span className="jj-culinary-total">
            {CULINARY_DATA.length} CERITA KULINER
          </span>
        </div>

        {/* Search and Categories */}
        <div className="jj-culinary-toolbar">
          <div className="jj-culinary-search">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 4.5 4.5" />
            </svg>

            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Cari makanan khas Jepara..."
              aria-label="Cari kuliner"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Hapus pencarian"
              >
                ×
              </button>
            )}
          </div>

          <div className="jj-culinary-filters">
            {CULINARY_CATEGORIES.map((category) => (
              <button
                type="button"
                key={category}
                onClick={() => setActiveCategory(category)}
                className={
                  activeCategory === category ? "is-active" : ""
                }
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Culinary Grid */}
        <motion.div layout className="jj-culinary-grid">
          <AnimatePresence mode="popLayout">
            {filteredCulinary.length > 0 ? (
              filteredCulinary.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25 }}
                >
                  <CulinaryCard
                    item={item}
                    index={index}
                    onSelect={setSelectedCulinary}
                  />
                </motion.div>
              ))
            ) : (
              <motion.div
                className="jj-culinary-empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <span>Belum ada cerita yang ditemukan.</span>
                <p>
                  Coba gunakan kata kunci atau kategori yang berbeda.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("Semua");
                  }}
                >
                  Tampilkan semua kuliner
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Closing Banner */}
        <div className="jj-culinary-closing">
          <div>
            <span className="jj-culinary-eyebrow">
              DISCOVER THE TASTE
            </span>

            <h3>
              Setiap hidangan punya
              <span> kisah untuk dikenang.</span>
            </h3>

            <p>
              Kenali, cicipi, dan dukung kuliner lokal Jepara.
              Karena menjaga rasa juga berarti menjaga warisan.
            </p>
          </div>

          <span className="jj-culinary-closing-mark">
            RASA JEPARA
          </span>
        </div>
      </div>

      {/* Culinary Detail Modal */}
      <CulinaryDetail
        item={selectedCulinary}
        onClose={() => setSelectedCulinary(null)}
      />
    </section>
  );
}