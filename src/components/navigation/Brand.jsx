import { Link } from "react-router";

export default function Brand({ variant = "dark" }) {
  const isLight = variant === "light";

  return (
    <Link
      to="/"
      className={`navbar-brand group flex shrink-0 items-center gap-2.5 ${
        isLight ? "navbar-brand-light" : "navbar-brand-dark"
      }`}
      aria-label="Jelajah Jepara"
    >
      <span className="navbar-brand-mark relative grid size-9 place-items-center rounded-xl border border-[#C18A55]/50 bg-[#075B75]">
        <svg viewBox="0 0 48 48" fill="none" className="size-7">
          <circle cx="24" cy="24" r="20" stroke="#E9BD82" strokeWidth="1" />

          <path
            d="M24 8V40M8 24H40M12.7 12.7L35.3 35.3M35.3 12.7L12.7 35.3"
            stroke="#E9BD82"
            strokeWidth=".8"
            opacity=".45"
          />

          <path
            d="M24 12C17 17 17 21 24 24C31 21 31 17 24 12Z"
            fill="#E9BD82"
          />

          <path
            d="M24 36C17 31 17 27 24 24C31 27 31 31 24 36Z"
            fill="#C18A55"
          />

          <path
            d="M12 24C17 17 21 17 24 24C21 31 17 31 12 24Z"
            fill="#D9A66F"
          />

          <path
            d="M36 24C31 17 27 17 24 24C27 31 31 31 36 24Z"
            fill="#E9BD82"
          />

          <circle cx="24" cy="24" r="3" fill="#FFF4E2" />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span className="font-heading text-[15px] font-extrabold tracking-tight">
          JELAJAH
        </span>

        <span className="mt-1 font-body text-[8px] font-extrabold tracking-[0.28em] text-[#C18A55]">
          JEPARA
        </span>
      </span>
    </Link>
  );
}