"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { assetPath } from "@/lib/assetPath";

interface HeroSectionProps {
  onBook: () => void;
  onExplore: () => void;
}

export function HeroSection({ onBook, onExplore }: HeroSectionProps) {
  const prefersReduced = useReducedMotion();

  const fadeUp = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] lg:min-h-[92vh] bg-[#1B1316] text-[#F0E9DC] overflow-hidden flex items-end lg:items-center pt-[88px] lg:pt-[80px]"
    >
      {/* Full-bleed asymmetric campaign visual */}
      <div className="absolute inset-0">
        <motion.div
          initial={prefersReduced ? false : { scale: 1.06, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full h-full flex justify-end"
        >
          <div className="relative w-full lg:w-[68%] xl:w-[64%] h-full">
            <img
              src={assetPath("/images/hero.jpg")}
              alt="Editorial beauty portrait showcasing sculpted luminous waves in a dark moody studio"
              className="w-full h-full object-cover object-[52%_18%] sm:object-[50%_18%] lg:object-[center_18%]"
              fetchPriority="high"
            />
            {/* Seamless horizontal blend into espresso left canvas (desktop) */}
            <div
              className="hidden lg:block absolute inset-y-0 left-0 w-[48%] bg-gradient-to-r from-[#1B1316] via-[#1B1316]/75 to-transparent"
              aria-hidden="true"
            />
            {/* Subtle warm tonal glaze to harmonize charcoal into espresso */}
            <div
              className="absolute inset-0 bg-[#241A1D]/22 mix-blend-multiply"
              aria-hidden="true"
            />
          </div>
        </motion.div>

        {/* Bottom & top readability scrim for mobile & navbar */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1B1316] via-[#1B1316]/45 to-[#1B1316]/35 lg:via-transparent lg:to-[#1B1316]/25"
          aria-hidden="true"
        />
      </div>

      {/* Vertical editorial caption (desktop far-right edge) */}
      <div
        className="hidden xl:flex absolute right-8 top-1/2 -translate-y-1/2 z-20 items-center gap-4"
        style={{ writingMode: "vertical-rl" }}
        aria-hidden="true"
      >
        <span className="w-[1px] h-14 bg-[#F0E9DC]/30" />
        <span className="text-[10px] tracking-[0.34em] uppercase text-[#E5DCCB]/75">
          Hair · Beauty · Individuality
        </span>
      </div>

      {/* Foreground editorial typography */}
      <div className="relative z-10 w-full mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pb-14 sm:pb-16 lg:pb-14 pt-36 sm:pt-44 lg:pt-14">
        <div className="max-w-2xl lg:max-w-[660px]">
          <motion.div
            {...fadeUp(0.1)}
            className="flex flex-wrap items-center gap-3 sm:gap-4 mb-6 sm:mb-8"
          >
            <span className="w-8 h-[1px] bg-[#C66B50]" aria-hidden="true" />
            <p className="text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#E5DCCB]/90">
              Bandra West · Mumbai
            </p>
            <span className="text-[#A99B8C]/60 hidden sm:inline" aria-hidden="true">
              /
            </span>
            <p className="text-[10px] sm:text-[11px] tracking-[0.26em] uppercase text-[#C66B50] xl:hidden">
              Hair · Beauty · Individuality
            </p>
          </motion.div>

          <motion.h1
            {...fadeUp(0.22)}
            className="font-serif font-light uppercase tracking-[-0.015em] leading-[0.94] text-[#F0E9DC] text-[clamp(2.85rem,7.2vw,6.2rem)]"
          >
            The Art Of
            <br />
            Being
            <br />
            <span className="italic font-light text-[#E5DCCB] tracking-[-0.01em]">
              Unforgettable.
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.38)}
            className="mt-7 sm:mt-8 max-w-[440px] text-[14px] sm:text-[15.5px] leading-[1.7] font-light text-[#E5DCCB]/88"
          >
            Where considered styling meets individual expression. Discover a
            beauty experience designed around you.
          </motion.p>

          <motion.div
            {...fadeUp(0.5)}
            className="mt-9 sm:mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7"
          >
            <button
              type="button"
              onClick={onBook}
              className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#743347] hover:bg-[#C66B50] text-[#F0E9DC] text-[11px] tracking-[0.22em] uppercase font-medium transition-colors duration-300 cursor-pointer"
            >
              <span>Book Your Experience</span>
              <ArrowDownRight className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={onExplore}
              className="editorial-link justify-center sm:justify-start py-2 text-[11px] tracking-[0.22em] uppercase text-[#F0E9DC]/90 hover:text-[#C66B50] transition-colors duration-300 cursor-pointer"
            >
              Explore The House
            </button>
          </motion.div>
        </div>

        {/* Quiet bottom editorial strip */}
        <motion.div
          {...fadeUp(0.62)}
          className="mt-14 lg:mt-20 pt-5 border-t border-[#F0E9DC]/15 flex items-center justify-between gap-4 text-[10px] tracking-[0.24em] uppercase text-[#A99B8C]"
        >
          <span>“Beauty, composed differently.”</span>
          <span className="hidden sm:inline">Scroll To Begin</span>
        </motion.div>
      </div>
    </section>
  );
}
