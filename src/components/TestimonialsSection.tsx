"use client";

import { TESTIMONIALS } from "@/data/salonData";
import { Reveal } from "./Reveal";

export function TestimonialsSection() {
  return (
    <section
      aria-label="Illustrative guest reflections"
      className="relative bg-[#743347] text-[#F0E9DC] py-20 sm:py-24 lg:py-28 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-12 border-b border-[#F0E9DC]/18">
          <div>
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#E5DCCB]/80 mb-3">
              Guest Reflections
            </p>
            <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.4rem)] leading-[1.04]">
              Words left <span className="italic">after the chair.</span>
            </h2>
          </div>
          <p className="text-[10px] tracking-[0.22em] uppercase text-[#E5DCCB]/75">
            Fictional Demo Testimonials — Not Verified Reviews
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.08}
              className={`flex flex-col justify-between ${
                idx !== 0 ? "md:border-l md:border-[#F0E9DC]/15 md:pl-10" : ""
              }`}
            >
              <blockquote className="font-serif italic text-[22px] sm:text-[24px] font-light leading-[1.45] text-[#F0E9DC]">
                “{item.quote}”
              </blockquote>
              <div className="mt-8 pt-5 border-t border-[#F0E9DC]/15">
                <p className="text-[12px] tracking-[0.2em] uppercase font-medium text-[#F0E9DC]">
                  {item.name}
                </p>
                <p className="mt-1 text-[11px] tracking-[0.1em] text-[#E5DCCB]/75">
                  {item.service}
                </p>
                <p className="mt-0.5 text-[10px] tracking-[0.16em] uppercase text-[#E5DCCB]/55">
                  {item.context}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
