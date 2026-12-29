"use client";

import { ArrowUpRight } from "lucide-react";
import { Reveal, ImageReveal } from "./Reveal";
import { assetPath } from "@/lib/assetPath";

interface TheHouseSectionProps {
  onOpenPhilosophy: () => void;
}

export function TheHouseSection({ onOpenPhilosophy }: TheHouseSectionProps) {
  return (
    <section
      id="the-house"
      className="relative bg-[#F0E9DC] text-[#241A1D] py-20 sm:py-28 lg:py-36 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Subtle eyebrow line */}
        <Reveal className="flex items-center gap-4 mb-12 lg:mb-16">
          <span className="text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#743347] font-medium">
            The House
          </span>
          <span className="flex-1 h-[1px] bg-[#241A1D]/12" aria-hidden="true" />
          <span className="text-[10px] tracking-[0.24em] uppercase text-[#6F6358]">
            Concept 01
          </span>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Asymmetric Editorial Interior Visual */}
          <div className="lg:col-span-6 lg:pr-4">
            <ImageReveal className="relative overflow-hidden bg-[#E5DCCB]">
              <div className="aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/5] overflow-hidden">
                <img
                  src={assetPath("/images/the-house.jpg")}
                  alt="Maison Élan boutique salon interior with arched natural daylight windows and sculptural styling stations"
                  className="w-full h-full object-cover object-center transition-transform duration-[1200ms] ease-out hover:scale-[1.03] sepia-[0.14] contrast-[1.03]"
                  loading="lazy"
                />
              </div>
            </ImageReveal>
            <div className="mt-4 flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#6F6358]">
              <span>Pali Hill Atelier · Daylight Floor</span>
              <span>Mumbai</span>
            </div>
          </div>

          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 lg:pt-12 flex flex-col justify-between">
            <Reveal delay={0.1}>
              <p className="text-[11px] tracking-[0.26em] uppercase text-[#C66B50] mb-5">
                An Expression Of Individuality
              </p>

              <h2 className="font-serif font-light text-[clamp(2.5rem,5vw,4.35rem)] leading-[1.02] tracking-[-0.015em] text-[#241A1D]">
                Not simply a salon.
                <br />
                <span className="italic text-[#743347]">A point of view.</span>
              </h2>

              <p className="mt-8 text-[15px] sm:text-[16.5px] leading-[1.8] font-light text-[#241A1D]/82 max-w-[520px]">
                At Maison Élan, beauty is approached as an art of individuality.
                From considered colour to expressive styling, every experience
                is shaped by creativity, craftsmanship and attention to detail.
              </p>

              <p className="mt-5 text-[14px] sm:text-[15px] leading-[1.8] font-light text-[#6F6358] max-w-[500px]">
                An expression of individuality. A celebration of craftsmanship.
                A more considered approach to beauty — housed inside a calm,
                sunlit creative studio free from hurried chairs and noisy
                routines.
              </p>

              <div className="mt-10 pt-8 border-t border-[#241A1D]/12 grid grid-cols-2 sm:grid-cols-3 gap-6 max-w-[540px]">
                <div>
                  <p className="font-serif text-3xl sm:text-4xl font-light text-[#241A1D]">
                    06
                  </p>
                  <p className="mt-1 text-[10px] tracking-[0.2em] uppercase text-[#6F6358]">
                    Atelier Disciplines
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl sm:text-4xl font-light text-[#241A1D]">
                    1:1
                  </p>
                  <p className="mt-1 text-[10px] tracking-[0.2em] uppercase text-[#6F6358]">
                    Dedicated Sessions
                  </p>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <p className="font-serif text-3xl sm:text-4xl font-light text-[#241A1D]">
                    Tue–Sun
                  </p>
                  <p className="mt-1 text-[10px] tracking-[0.2em] uppercase text-[#6F6358]">
                    By Appointment
                  </p>
                </div>
              </div>

              <div className="mt-10">
                <button
                  type="button"
                  onClick={onOpenPhilosophy}
                  className="editorial-link text-[11px] tracking-[0.22em] uppercase font-medium text-[#241A1D] hover:text-[#743347] transition-colors cursor-pointer pb-1"
                >
                  <span>Discover Our Philosophy</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
