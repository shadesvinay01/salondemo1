"use client";

import { ArrowUpRight } from "lucide-react";
import { ARTISTS, type ArtistItem } from "@/data/salonData";
import { Reveal, ImageReveal } from "./Reveal";

interface ArtistsSectionProps {
  onSelectArtist: (artist: ArtistItem) => void;
}

export function ArtistsSection({ onSelectArtist }: ArtistsSectionProps) {
  return (
    <section
      id="artists"
      className="relative bg-[#E5DCCB] text-[#241A1D] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 lg:pb-20 border-b border-[#241A1D]/14 items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#743347] font-medium mb-4">
              The Artists Behind The Art
            </p>
            <h2 className="font-serif font-light text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.015em]">
              Quiet masters of
              <br />
              <span className="italic text-[#743347]">craft &amp; proportion.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.75] font-light text-[#241A1D]/78 max-w-[420px] lg:ml-auto">
              A small, dedicated house of four specialists. Each artist works
              with one guest at a time — trading volume for focus and lasting
              rapport.
            </p>
          </Reveal>
        </div>

        {/* Staggered Editorial Portrait Grid */}
        <div className="mt-14 lg:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-14">
          {ARTISTS.map((artist, idx) => (
            <Reveal
              key={artist.id}
              delay={idx * 0.08}
              className={`flex flex-col ${idx % 2 === 1 ? "lg:mt-10" : ""}`}
            >
              <button
                type="button"
                onClick={() => onSelectArtist(artist)}
                className="text-left group cursor-pointer flex flex-col h-full"
              >
                <ImageReveal className="overflow-hidden bg-[#D9CEBC]">
                  <div className="aspect-[3/4] overflow-hidden relative">
                    <img
                      src={artist.image}
                      alt={artist.imageAlt}
                      className={`w-full h-full object-cover ${
                        artist.imagePosition || "object-top"
                      } transition-transform duration-[1100ms] ease-out group-hover:scale-[1.045] sepia-[0.08] contrast-[1.03]`}
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0 bg-[#241A1D]/0 group-hover:bg-[#241A1D]/12 transition-colors duration-500"
                      aria-hidden="true"
                    />
                  </div>
                </ImageReveal>

                <div className="pt-5 flex flex-col flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-[26px] font-normal text-[#241A1D] leading-tight group-hover:text-[#743347] transition-colors">
                      {artist.name}
                    </h3>
                    <span className="text-[10px] tracking-[0.2em] text-[#6F6358]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1 text-[10px] tracking-[0.22em] uppercase text-[#743347] font-medium">
                    {artist.role}
                  </p>
                  <p className="mt-3.5 text-[13.5px] leading-[1.7] font-light text-[#241A1D]/78 flex-1">
                    {artist.shortBio}
                  </p>
                  <div className="mt-5 pt-4 border-t border-[#241A1D]/14 flex items-center justify-between text-[10.5px] tracking-[0.22em] uppercase text-[#241A1D] group-hover:text-[#743347] transition-colors">
                    <span>View Portfolio</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        <p className="mt-14 text-[10.5px] tracking-[0.2em] uppercase text-[#6F6358]">
          * Fictional artist profiles curated for the Maison Élan demonstration experience.
        </p>
      </div>
    </section>
  );
}
