import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";

import SplashArtwork from "./SplashArtwork";
import SplashArtworkMobile from "./SplashArtworkMobile";
import "./splash-screen.css";

const ORBIT_BUBBLES = Array.from({ length: 32 }, (_, index) => {
  const angle = (index / 32) * Math.PI * 2;
  const radius = 49;

  return {
    x: 60 + Math.cos(angle) * radius,
    y: 60 + Math.sin(angle) * radius,
    size: index % 5 === 0 ? 2.5 : index % 3 === 0 ? 2 : 1.5,
    delay: index * 0.07,
  };
});

const FLOATING_PARTICLES = Array.from({ length: 14 }, (_, index) => ({
  id: index,
  left: `${4 + index * 7}%`,
  size: 4 + (index % 3) * 3,
  delay: `${index * -1.3}s`,
  duration: `${8 + (index % 4) * 2}s`,
}));

const EXPLORATION_CATEGORIES = [
  "Alam",
  "Budaya",
  "Kuliner",
  "Karya",
];

const EASE_OUT = [0.16, 1, 0.3, 1];

function OceanLoader({ reducedMotion = false }) {
  return (
    <div
      className="flex flex-col items-center gap-2"
      role="status"
      aria-label="Memuat Jelajah Jepara"
    >
      <div className="relative grid size-[84px] place-items-center sm:size-[116px]">
        <svg
          viewBox="0 0 120 120"
          className="absolute inset-0 size-full overflow-visible"
          aria-hidden="true"
        >
          <circle
            cx="60"
            cy="60"
            r="49"
            fill="none"
            stroke="#BDFCF3"
            strokeWidth="0.6"
            strokeDasharray="1 5"
            opacity="0.2"
          />

          {ORBIT_BUBBLES.map((bubble, index) => (
            <motion.circle
              key={`bubble-${index}`}
              cx={bubble.x}
              cy={bubble.y}
              r={bubble.size}
              fill="none"
              stroke={index % 4 === 0 ? "#FFD9A6" : "#C6FFF5"}
              strokeWidth={index % 4 === 0 ? 1 : 0.8}
              initial={{ opacity: 0.25, scale: 0.7 }}
              animate={
                reducedMotion
                  ? { opacity: 0.65, scale: 1 }
                  : {
                      opacity: [0.2, 0.95, 0.2],
                      scale: [0.7, 1.25, 0.7],
                    }
              }
              transition={{
                duration: 2.2 + (index % 4) * 0.3,
                delay: bubble.delay,
                repeat: reducedMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
              style={{
                transformBox: "fill-box",
                transformOrigin: "center",
              }}
            />
          ))}
        </svg>

        <motion.div
          className="absolute inset-0"
          animate={reducedMotion ? { rotate: 0 } : { rotate: 360 }}
          transition={{
            duration: reducedMotion ? 0 : 7,
            ease: "linear",
            repeat: reducedMotion ? 0 : Infinity,
          }}
        >
          <svg
            viewBox="0 0 60 40"
            className="absolute left-1/2 top-0 w-[27px] -translate-x-1/2 -translate-y-1/2 overflow-visible drop-shadow-[0_2px_5px_rgba(0,35,45,0.35)] sm:w-[31px]"
            aria-hidden="true"
          >
            <path
              d="M11 20 Q23 3 44 16 Q51 20 44 24 Q23 37 11 20Z"
              fill="#FFF4E2"
            />

            <path
              d="M12 20 L1 8 L4 20 L1 32Z"
              fill="#F6C78F"
            />

            <path
              d="M27 8 Q29 1 35 5 L37 13Z"
              fill="#C6FFF5"
            />

            <path
              d="M27 32 Q29 39 35 35 L37 27Z"
              fill="#C6FFF5"
            />

            <circle cx="40" cy="18" r="1.8" fill="#07536A" />
          </svg>
        </motion.div>

        <div className="relative z-10 flex flex-col items-center">
          <span className="font-heading text-[10px] font-extrabold tracking-[0.04em] text-[#FFF4E2] sm:text-xs">
            loading
          </span>

          <motion.span
            className="font-body text-[9px] font-bold tracking-[0.12em] text-[#A7EDE9]"
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: [0.35, 1, 0.35] }
            }
            transition={{
              duration: 1.4,
              repeat: reducedMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
          >
            . . .
          </motion.span>
        </div>
      </div>

      <span className="font-body text-[7px] font-extrabold uppercase tracking-[0.2em] text-[#D1F4EA]/75 sm:text-[8px]">
        Ocean of Discoveries
      </span>
    </div>
  );
}

function FloatingParticles({ reducedMotion = false }) {
  if (reducedMotion) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[18] overflow-hidden"
      aria-hidden="true"
    >
      {FLOATING_PARTICLES.map((particle) => (
        <span
          key={particle.id}
          className="absolute bottom-[-20px] rounded-full border border-[#BDFCF3]/50 bg-[#BDFCF3]/10 animate-[screen-bubble_10s_linear_infinite]"
          style={{
            left: particle.left,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDelay: particle.delay,
            animationDuration: particle.duration,
          }}
        />
      ))}
    </div>
  );
}

function BrandIdentity({ reducedMotion = false }) {
  const entrance = {
    duration: reducedMotion ? 0.2 : 1,
    ease: EASE_OUT,
  };

  return (
    <motion.header
      className="absolute inset-x-0 top-[clamp(1.25rem,4svh,3rem)] z-30 mx-auto flex w-full max-w-5xl flex-col items-center px-4 text-center"
      initial={{
        opacity: 0,
        y: reducedMotion ? 0 : -24,
      }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        ...entrance,
        delay: reducedMotion ? 0 : 0.35,
      }}
    >
      <div className="splash-emblem mb-3 inline-flex items-center gap-2.5 rounded-full px-4 py-2 sm:gap-3 sm:px-5">
        <span className="text-sm text-[#F6C987]">✧</span>

        <span className="font-heading text-[8px] font-extrabold uppercase tracking-[0.24em] text-[#FFE4B9] sm:text-[10px] sm:tracking-[0.28em]">
          Laut <span className="text-[#7BE1E5]">·</span> Ukir{" "}
          <span className="text-[#7BE1E5]">·</span> Rasa
        </span>

        <span className="text-sm text-[#F6C987]">✧</span>
      </div>

      <motion.h1
        className="splash-title flex max-w-full flex-wrap justify-center gap-x-2 font-heading text-[clamp(1.9rem,7.2vw,5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.075em] sm:gap-x-3"
        initial={{
          opacity: 0,
          y: reducedMotion ? 0 : 18,
          filter: reducedMotion ? "none" : "blur(8px)",
        }}
        animate={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        }}
        transition={{
          duration: reducedMotion ? 0.2 : 1.1,
          delay: reducedMotion ? 0 : 0.5,
          ease: EASE_OUT,
        }}
      >
        <span>JELAJAH</span>
        <span className="splash-title__accent">JEPARA</span>
      </motion.h1>

      <motion.div
        className="mt-3 flex items-center justify-center gap-2 sm:gap-3"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0.2 : 1,
          delay: reducedMotion ? 0 : 0.85,
          ease: EASE_OUT,
        }}
      >
        <span className="h-px w-5 bg-gradient-to-r from-transparent to-[#D9B47C] sm:w-7" />

        <p className="splash-tagline font-heading text-[10px] font-semibold italic tracking-[0.04em] text-[#FFF0D7] sm:text-sm sm:tracking-[0.06em]">
          Trus Karya Tataning Bumi
        </p>

        <span className="h-px w-5 bg-gradient-to-l from-transparent to-[#D9B47C] sm:w-7" />
      </motion.div>
    </motion.header>
  );
}

function AdaptiveArtwork({ reducedMotion = false }) {
  return (
    <motion.div
      className="absolute inset-0 z-[5] size-full"
      initial={{
        opacity: 0,
        scale: reducedMotion ? 1 : 1.035,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: reducedMotion ? 0.2 : 1.8,
        delay: reducedMotion ? 0 : 0.15,
        ease: EASE_OUT,
      }}
    >
      <div className="absolute inset-x-0 bottom-0 top-[12svh] hidden w-full md:block">
        <SplashArtwork />
      </div>

      <div className="absolute inset-x-0 bottom-0 top-[5svh] w-full md:hidden">
        <SplashArtworkMobile />
      </div>
    </motion.div>
  );
}

function LoadingFooter({ reducedMotion = false }) {
  return (
    <motion.footer
      className="absolute inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto flex w-full flex-col items-center sm:bottom-[max(1rem,env(safe-area-inset-bottom))]"
      initial={{
        opacity: 0,
        y: reducedMotion ? 0 : 24,
        scale: reducedMotion ? 1 : 0.92,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      transition={{
        duration: reducedMotion ? 0.2 : 1,
        delay: reducedMotion ? 0 : 1.1,
        ease: EASE_OUT,
      }}
    >
      <p className="mb-1.5 font-heading text-[8px] font-extrabold uppercase tracking-[0.16em] text-[#F7D6A5] sm:mb-2 sm:text-[9px] sm:tracking-[0.2em]">
        Membuka Gerbang Cerita
      </p>

      <OceanLoader reducedMotion={reducedMotion} />

      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3 sm:gap-x-2.5">
        {EXPLORATION_CATEGORIES.map((item, index) => (
          <span
            key={item}
            className="flex items-center gap-2 font-body text-[7px] font-extrabold uppercase tracking-[0.14em] text-[#CFF4EA]/70 sm:text-[8px] sm:tracking-[0.16em]"
          >
            {item}

            {index !== EXPLORATION_CATEGORIES.length - 1 && (
              <span className="size-1 rounded-full bg-[#E9BD82]" />
            )}
          </span>
        ))}
      </div>
    </motion.footer>
  );
}

export default function SplashScreen({ onComplete }) {
  const shouldReduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const duration = shouldReduceMotion ? 1200 : 4800;

    const timer = window.setTimeout(() => {
      onComplete?.();
    }, duration);

    return () => window.clearTimeout(timer);
  }, [onComplete, shouldReduceMotion]);

  return (
    <motion.main
      className="fixed inset-0 z-[1000] isolate min-h-[100svh] w-full overflow-hidden bg-[#063D50] text-[#FFF4E2]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.025,
        filter: "blur(5px)",
      }}
      transition={{
        duration: shouldReduceMotion ? 0.2 : 0.85,
        ease: "easeInOut",
      }}
      aria-label="Jelajah Jepara"
    >
      <div className="absolute inset-0 z-0 bg-[linear-gradient(180deg,#063A4A_0%,#075B75_45%,#087F9A_100%)]" />

      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_50%_48%,rgba(76,220,221,0.24),transparent_55%)]" />

      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_10%_65%,rgba(32,184,213,0.15),transparent_40%),radial-gradient(ellipse_at_90%_65%,rgba(32,184,213,0.15),transparent_40%)]" />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-[15] h-[40svh] bg-gradient-to-b from-[#032F40]/65 via-[#063D50]/20 to-transparent" />

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[30svh] bg-gradient-to-t from-[#032F40]/65 via-[#063D50]/15 to-transparent" />

      <AdaptiveArtwork reducedMotion={shouldReduceMotion} />

      <FloatingParticles reducedMotion={shouldReduceMotion} />

      <BrandIdentity reducedMotion={shouldReduceMotion} />

      <LoadingFooter reducedMotion={shouldReduceMotion} />
    </motion.main>
  );
}