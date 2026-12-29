"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { EXPERIENCE_OFFERS, type ExperienceOffer } from "@/data/salonData";
import { Reveal, ImageReveal } from "./Reveal";
import { assetPath } from "@/lib/assetPath";

interface GiftExperienceSectionProps {
  onEnquireOffer: (offer: ExperienceOffer) => void;
}

export function GiftExperienceSection({
  onEnquireOffer,
}: GiftExperienceSectionProps) {
  return (
    <section
      id="gifts"
      className="relative bg-[#F0E9DC] text-[#241A1D] py-20 sm:py-28 lg:py-36 border-t border-[#241A1D]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Feature Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pb-16 lg:pb-24 border-b border-[#241A1D]/14">
          <div className="lg:col-span-6">
            <ImageReveal className="overflow-hidden bg-[#241A1D]">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={assetPath("/images/gift-voucher.jpg")}
                  alt="Handmade deckle-edged ivory gift folio sealed with terracotta wax on dark walnut wood"
                  className="w-full h-full object-cover object-center transition-transform duration-[1100ms] ease-out hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
            </ImageReveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-6 lg:pl-4">
            <p className="text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#743347] font-medium mb-4">
              Memberships &amp; Gift Experiences
            </p>
            <h2 className="font-serif font-light text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[1.02] tracking-[-0.015em]">
              A quiet gesture,
              <br />
              <span className="italic text-[#743347]">wrapped in wax &amp; linen.</span>
            </h2>
            <p className="mt-6 text-[14.5px] sm:text-[15.5px] leading-[1.8] font-light text-[#241A1D]/80 max-w-[490px]">
              Whether gifting an unhurried afternoon to someone you love or
              joining our seasonal private circle, Maison Élan vouchers are
              inscribed by hand and presented in deckle-edged cotton paper.
            </p>
            <p className="mt-4 text-[11px] tracking-[0.18em] uppercase text-[#6F6358]">
              Enquiry only — no online payments configured in this demo
            </p>
          </Reveal>
        </div>

        {/* Three Editorial Offer Columns */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#241A1D]/14">
          {EXPERIENCE_OFFERS.map((offer, idx) => (
            <Reveal
              key={offer.id}
              delay={idx * 0.08}
              className={`py-10 lg:py-2 flex flex-col justify-between ${
                idx === 0
                  ? "lg:pr-10"
                  : idx === 1
                  ? "lg:px-10"
                  : "lg:pl-10"
              }`}
            >
              <div>
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#C66B50] font-medium">
                  {offer.tag}
                </p>
                <h3 className="mt-3 font-serif text-3xl sm:text-[34px] font-light text-[#241A1D] leading-tight">
                  {offer.title}
                </h3>
                <p className="mt-2 text-[12px] tracking-[0.16em] uppercase text-[#743347]">
                  {offer.priceLabel}
                </p>
                <p className="mt-5 text-[14px] leading-[1.8] font-light text-[#241A1D]/80">
                  {offer.description}
                </p>

                <ul className="mt-7 pt-6 border-t border-[#241A1D]/12 space-y-3">
                  {offer.inclusions.map((inc) => (
                    <li
                      key={inc}
                      className="flex items-start gap-2.5 text-[13px] font-light text-[#241A1D]/85"
                    >
                      <Check className="w-3.5 h-3.5 text-[#743347] shrink-0 mt-1" strokeWidth={1.8} />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9">
                <button
                  type="button"
                  onClick={() => onEnquireOffer(offer)}
                  className="editorial-link text-[11px] tracking-[0.22em] uppercase font-medium text-[#241A1D] hover:text-[#743347] transition-colors cursor-pointer pb-1"
                >
                  <span>{offer.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
