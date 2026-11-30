export default function SearchTrigger({ onClick, variant = "desktop" }) {
  const handleClick = () => {
    console.log("Search button clicked");
    onClick?.();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Buka pencarian Jelajah Jepara"
      className={`jj-search-trigger jj-search-trigger--${variant}`}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.5 4.5" />
      </svg>

      {variant === "desktop" && (
        <>
          <span>Cari sesuatu...</span>
          <kbd>⌘ K</kbd>
        </>
      )}
    </button>
  );
}