"use client";

import { ArrowUpRight } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/salonData";
import { Reveal, ImageReveal } from "./Reveal";

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onBookService: (serviceId: string) => void;
}

export function ServicesSection({
  onSelectService,
  onBookService,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative bg-[#F6F1E7] text-[#241A1D] py-20 sm:py-28 lg:py-36 border-t border-[#241A1D]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 lg:pb-20 border-b border-[#241A1D]/14 items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#743347] font-medium mb-4">
              Signature Services
            </p>
            <h2 className="font-serif font-light text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[0.98] tracking-[-0.015em]">
              Crafted disciplines.
              <br />
              <span className="italic text-[#743347]">Unhurried results.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-5 lg:pb-1">
            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.75] font-light text-[#241A1D]/78 max-w-[420px] lg:ml-auto">
              Six signature practices led by dedicated specialists. Every
              appointment begins with observation, consultation and custom
              formulation.
            </p>
          </Reveal>
        </div>

        {/* Art-directed alternating editorial service spreads */}
        <div className="divide-y divide-[#241A1D]/12">
          {SERVICES.map((service, index) => {
            const isEven = index % 2 === 0;
            const isWideFeature = index === 5; // Bridal closing feature

            if (isWideFeature) {
              return (
                <article
                  key={service.id}
                  className="py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
                >
                  <div className="lg:col-span-7">
                    <ImageReveal className="overflow-hidden bg-[#E5DCCB]">
                      <div className="aspect-[4/3] sm:aspect-[16/10] overflow-hidden group">
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          className={`w-full h-full object-cover ${
                            service.imagePosition || "object-center"
                          } transition-transform duration-[1100ms] ease-out group-hover:scale-[1.04]`}
                          loading="lazy"
                        />
                      </div>
                    </ImageReveal>
                  </div>
                  <Reveal delay={0.1} className="lg:col-span-5 lg:pl-6">
                    <div className="flex items-center gap-3 mb-5">
                      <span className="font-serif italic text-xl text-[#C66B50]">
                        {service.number}
                      </span>
                      <span className="w-8 h-[1px] bg-[#241A1D]/25" aria-hidden="true" />
                      <span className="text-[10px] tracking-[0.26em] uppercase text-[#6F6358]">
                        {service.duration}
                      </span>
                    </div>
                    <h3 className="font-serif text-[clamp(2rem,3.6vw,3.2rem)] font-light leading-[1.05] tracking-[0.02em] text-[#241A1D]">
                      {service.title}
                    </h3>
                    <p className="mt-2 font-serif italic text-lg sm:text-xl text-[#743347]">
                      {service.subtitle}
                    </p>
                    <p className="mt-5 text-[14.5px] sm:text-[15px] leading-[1.8] font-light text-[#241A1D]/80 max-w-[420px]">
                      {service.description}
                    </p>
                    <p className="mt-5 text-[11px] tracking-[0.18em] uppercase text-[#6F6358]">
                      {service.priceLabel}
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-6">
                      <button
                        type="button"
                        onClick={() => onBookService(service.id)}
                        className="px-6 py-3.5 bg-[#241A1D] hover:bg-[#743347] text-[#F0E9DC] text-[10.5px] tracking-[0.22em] uppercase font-medium transition-colors duration-300 cursor-pointer"
                      >
                        Book This Experience
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectService(service)}
                        className="editorial-link text-[11px] tracking-[0.2em] uppercase text-[#241A1D] hover:text-[#743347] transition-colors cursor-pointer pb-1"
                      >
                        <span>Learn More</span>
                        <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  </Reveal>
                </article>
              );
            }

            return (
              <article
                key={service.id}
                className="py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                {/* Image Column — alternates side & scale for editorial rhythm */}
                <div
                  className={`${
                    isEven
                      ? "lg:col-span-6 lg:order-1"
                      : "lg:col-span-5 lg:col-start-8 lg:order-2"
                  }`}
                >
                  <ImageReveal className="overflow-hidden bg-[#E5DCCB]">
                    <div
                      className={`${
                        index % 3 === 1
                          ? "aspect-[4/4] sm:aspect-[4/5]"
                          : "aspect-[4/5]"
                      } overflow-hidden group cursor-pointer`}
                      onClick={() => onSelectService(service)}
                    >
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        className={`w-full h-full object-cover ${
                          service.imagePosition || "object-center"
                        } transition-transform duration-[1100ms] ease-out group-hover:scale-[1.04]`}
                        loading="lazy"
                      />
                    </div>
                  </ImageReveal>
                </div>

                {/* Text Column */}
                <Reveal
                  delay={0.08}
                  className={`${
                    isEven
                      ? "lg:col-span-5 lg:col-start-8 lg:order-2"
                      : "lg:col-span-6 lg:order-1"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className="font-serif italic text-xl text-[#C66B50]">
                      {service.number}
                    </span>
                    <span className="w-8 h-[1px] bg-[#241A1D]/25" aria-hidden="true" />
                    <span className="text-[10px] tracking-[0.26em] uppercase text-[#6F6358]">
                      {service.duration}
                    </span>
                  </div>

                  <h3 className="font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-light leading-[1.05] tracking-[0.02em] text-[#241A1D]">
                    {service.title}
                  </h3>
                  <p className="mt-2 font-serif italic text-lg sm:text-xl text-[#743347]">
                    {service.subtitle}
                  </p>

                  <p className="mt-5 text-[14.5px] sm:text-[15.5px] leading-[1.8] font-light text-[#241A1D]/80 max-w-[440px]">
                    {service.description}
                  </p>

                  {/* Hairline sample menu preview */}
                  <ul className="mt-7 pt-5 border-t border-[#241A1D]/12 space-y-2.5 max-w-[440px]">
                    {service.highlights.slice(0, 2).map((item) => (
                      <li
                        key={item.name}
                        className="flex items-baseline justify-between gap-4 text-[13px]"
                      >
                        <span className="text-[#241A1D]/85 font-light">
                          {item.name}
                        </span>
                        <span className="text-[#6F6358] text-[12px] shrink-0">
                          {item.price}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-9 flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => onBookService(service.id)}
                      className="px-6 py-3.5 bg-[#241A1D] hover:bg-[#743347] text-[#F0E9DC] text-[10.5px] tracking-[0.22em] uppercase font-medium transition-colors duration-300 cursor-pointer"
                    >
                      Enquire / Book
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="editorial-link text-[11px] tracking-[0.2em] uppercase text-[#241A1D] hover:text-[#743347] transition-colors cursor-pointer pb-1"
                    >
                      <span>Learn More</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
