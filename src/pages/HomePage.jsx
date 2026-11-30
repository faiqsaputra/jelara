import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import HeroSection from "../components/sections/HeroSection";
import AboutJeparaSection from "../components/sections/AboutJeparaSection";
import ExploreSection from "../components/sections/ExploreSection";
import CulinaryGallery from "../components/sections/CulinaryGallery";
import HeritageSection from "../components/sections/HeritageSection";
import JourneySection from "../components/sections/JourneySection";

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const pageRef = useRef(null);
  const { hash, pathname } = useLocation();

  useLayoutEffect(() => {
    const page = pageRef.current;

    if (!page || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const context = gsap.context(() => {
      const progressBar = page.querySelector("[data-scroll-progress]");
      const heroBackground = page.querySelector(".jj-hero__background");

      if (progressBar) {
        gsap.to(progressBar, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: page,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3,
          },
        });
      }

      if (heroBackground) {
        gsap.to(heroBackground, {
          yPercent: 15,
          scale: 1.1,
          ease: "none",
          scrollTrigger: {
            trigger: ".jj-hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }

      gsap.utils.toArray("[data-scroll-reveal]", page).forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 35 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, page);

    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 500);

    return () => {
      window.clearTimeout(timer);
      context.revert();
    };
  }, []);

  useEffect(() => {
    if (!hash || pathname !== "/") return undefined;

    const targetId = decodeURIComponent(hash.slice(1));

    let firstFrame;
    let secondFrame;

    firstFrame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();

      secondFrame = window.requestAnimationFrame(() => {
        const target = document.getElementById(targetId);

        if (!target) return;

        const prefersReducedMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;

        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start",
        });
      });
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);

      if (secondFrame) {
        window.cancelAnimationFrame(secondFrame);
      }
    };
  }, [hash, pathname]);

  return (
    <div ref={pageRef} className="relative min-h-svh w-full overflow-x-clip">
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[200] h-[3px] bg-ocean-950/10"
        aria-hidden="true"
      >
        <span
          data-scroll-progress
          className="block h-full w-full origin-left scale-x-0 bg-gradient-to-r from-teak-700 via-coral-500 to-ocean-500"
        />
      </div>

      <div id="beranda" className="scroll-mt-24">
        <HeroSection />
      </div>

      <AboutJeparaSection />

      <div id="jelajah" className="scroll-mt-24">
        <ExploreSection />
      </div>

      <div id="kuliner" className="scroll-mt-24">
        <CulinaryGallery />
      </div>
      
      <div id="warisan" className="scroll-mt-24">
        <HeritageSection />
      </div>

      <div id="jejak" className="scroll-mt-24">
        <JourneySection />
      </div>
    </div>
  );
}