"use client";

import { ArrowUpRight } from "lucide-react";
import { JOURNAL_ARTICLES, type JournalArticle } from "@/data/salonData";
import { Reveal, ImageReveal } from "./Reveal";

interface JournalSectionProps {
  onSelectArticle: (article: JournalArticle) => void;
}

export function JournalSection({ onSelectArticle }: JournalSectionProps) {
  const [lead, second, third, fourth, fifth] = JOURNAL_ARTICLES;

  return (
    <section
      id="journal"
      className="relative bg-[#F6F1E7] text-[#241A1D] py-20 sm:py-28 lg:py-36 border-t border-[#241A1D]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-[#241A1D]/14 items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#743347] font-medium mb-4">
              The Journal
            </p>
            <h2 className="font-serif font-light text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.015em]">
              Notes on colour,
              <br />
              <span className="italic text-[#743347]">form &amp; ritual.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.75] font-light text-[#241A1D]/78 max-w-[420px] lg:ml-auto">
              Editorial essays written from the chairs and worktables of Maison
              Élan — perspectives on lasting style, care and understated beauty.
            </p>
          </Reveal>
        </div>

        {/* Magazine Grid Row 1: Asymmetric Lead Story + Two Stacked Stories */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#241A1D]/12">
          {/* Lead Feature */}
          <Reveal className="lg:col-span-7">
            <article className="group h-full flex flex-col">
              <button
                type="button"
                onClick={() => onSelectArticle(lead)}
                className="text-left cursor-pointer flex flex-col h-full"
              >
                <ImageReveal className="overflow-hidden bg-[#E5DCCB]">
                  <div className="aspect-[16/10] sm:aspect-[4/3] overflow-hidden">
                    <img
                      src={lead.image}
                      alt={lead.imageAlt}
                      className="w-full h-full object-cover object-center transition-transform duration-[1100ms] ease-out group-hover:scale-[1.035]"
                      loading="lazy"
                    />
                  </div>
                </ImageReveal>

                <div className="pt-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-[10px] tracking-[0.24em] uppercase text-[#743347]">
                    <span>{lead.issue}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lead.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#6F6358]">{lead.readTime}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-light leading-[1.06] text-[#241A1D] group-hover:text-[#743347] transition-colors">
                    {lead.title}
                  </h3>
                  <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.8] font-light text-[#241A1D]/80 max-w-xl">
                    {lead.excerpt}
                  </p>
                  <div className="mt-6 pt-4 border-t border-[#241A1D]/12 flex items-center justify-between text-[10.5px] tracking-[0.22em] uppercase text-[#241A1D] group-hover:text-[#743347] transition-colors">
                    <span>Read Editorial</span>
                    <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </div>
                </div>
              </button>
            </article>
          </Reveal>

          {/* Right Column: Two Varied Aspect Stories */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10 lg:border-l lg:border-[#241A1D]/12 lg:pl-10">
            {[second, third].map((article, idx) => (
              <Reveal key={article.id} delay={0.08 * (idx + 1)}>
                <article className="group">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="w-full text-left cursor-pointer"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-[#E5DCCB]">
                      <img
                        src={article.image}
                        alt={article.imageAlt}
                        className="w-full h-full object-cover object-center transition-transform duration-[1100ms] ease-out group-hover:scale-[1.04]"
                        loading="lazy"
                      />
                    </div>
                    <div className="pt-4">
                      <div className="flex items-center gap-2.5 text-[10px] tracking-[0.24em] uppercase text-[#743347]">
                        <span>{article.issue}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#6F6358]">{article.readTime}</span>
                      </div>
                      <h3 className="mt-2 font-serif text-[26px] sm:text-[28px] font-light leading-[1.12] text-[#241A1D] group-hover:text-[#743347] transition-colors">
                        {article.title}
                      </h3>
                      <p className="mt-2.5 text-[13.5px] leading-[1.7] font-light text-[#6F6358]">
                        {article.excerpt}
                      </p>
                      <span className="mt-3.5 inline-flex items-center gap-1.5 text-[10.5px] tracking-[0.22em] uppercase text-[#241A1D] group-hover:text-[#743347] transition-colors">
                        <span>Read Article</span>
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </span>
                    </div>
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Magazine Grid Row 2: Two Horizontal Editorial Strips */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          {[fourth, fifth].map((article, idx) => (
            <Reveal key={article.id} delay={0.08 * idx}>
              <article className="group h-full">
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="w-full h-full grid grid-cols-1 sm:grid-cols-12 gap-6 items-center text-left cursor-pointer"
                >
                  <div className="sm:col-span-5 aspect-[4/3] sm:aspect-[4/5] overflow-hidden bg-[#E5DCCB]">
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      className="w-full h-full object-cover object-center transition-transform duration-[1100ms] ease-out group-hover:scale-[1.045]"
                      loading="lazy"
                    />
                  </div>
                  <div className="sm:col-span-7 flex flex-col">
                    <div className="flex items-center gap-2.5 text-[10px] tracking-[0.24em] uppercase text-[#743347]">
                      <span>{article.issue}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.category}</span>
                    </div>
                    <h3 className="mt-2.5 font-serif text-[26px] sm:text-[30px] font-light leading-[1.12] text-[#241A1D] group-hover:text-[#743347] transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-[1.7] font-light text-[#6F6358]">
                      {article.excerpt}
                    </p>
                    <div className="mt-5 flex items-center gap-4 text-[10px] tracking-[0.2em] uppercase text-[#241A1D] group-hover:text-[#743347] transition-colors">
                      <span className="inline-flex items-center gap-1.5">
                        Read Essay
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </span>
                      <span className="text-[#A99B8C]">{article.readTime}</span>
                    </div>
                  </div>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
