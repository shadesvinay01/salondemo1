"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { BRAND_INFO, SERVICES } from "@/data/salonData";
import { assetPath } from "@/lib/assetPath";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onSelectServiceId: (serviceId: string) => void;
  onOpenLegal: (type: "privacy" | "terms") => void;
  onBook: () => void;
}

export function Footer({
  onNavigate,
  onSelectServiceId,
  onOpenLegal,
  onBook,
}: FooterProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[#1B1316] text-[#F0E9DC] pt-20 sm:pt-24 pb-12 overflow-x-clip">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Closing Editorial Statement + Still Life */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-16 sm:pb-20 border-b border-[#F0E9DC]/14 items-center">
          <div className="lg:col-span-7">
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#C66B50] mb-5">
              Maison Élan · Mumbai
            </p>
            <h2 className="font-serif font-light text-[clamp(2.6rem,5.8vw,5.2rem)] leading-[0.95] tracking-[-0.02em] text-[#F0E9DC]">
              Beauty,
              <br />
              <span className="italic text-[#E5DCCB]">composed differently.</span>
            </h2>
            <button
              type="button"
              onClick={onBook}
              className="mt-9 inline-flex items-center gap-3 px-7 py-4 bg-[#743347] hover:bg-[#C66B50] text-[#F0E9DC] text-[10.5px] tracking-[0.22em] uppercase font-medium transition-colors duration-300 cursor-pointer"
            >
              <span>Book Your Experience</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[16/10] sm:aspect-[4/3] overflow-hidden bg-[#241A1D]">
              <img
                src={assetPath("/images/footer-editorial.jpg")}
                alt="Botanical golden serum bottle resting on raw ivory linen beside eucalyptus leaves"
                className="w-full h-full object-cover object-center opacity-90 hover:opacity-100 transition-opacity duration-700"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Navigation Columns + Newsletter */}
        <div className="py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 border-b border-[#F0E9DC]/12">
          {/* Navigate */}
          <div className="lg:col-span-2">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#C66B50] mb-5">
              The House
            </p>
            <ul className="space-y-3 text-[13px] font-light text-[#E5DCCB]/82">
              {[
                { label: "Introduction", id: "the-house" },
                { label: "Services", id: "services" },
                { label: "The Edit", id: "the-edit" },
                { label: "Our Artists", id: "artists" },
                { label: "Journal", id: "journal" },
                { label: "Gifts & Circle", id: "gifts" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#C66B50] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#C66B50] mb-5">
              Disciplines
            </p>
            <ul className="space-y-3 text-[13px] font-light text-[#E5DCCB]/82">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceId(service.id)}
                    className="hover:text-[#C66B50] transition-colors cursor-pointer text-left"
                  >
                    {service.number} — {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#C66B50] mb-5">
              Contact (Sample)
            </p>
            <div className="space-y-3 text-[13px] font-light text-[#E5DCCB]/82 leading-relaxed">
              <p>{BRAND_INFO.address}</p>
              <p>{BRAND_INFO.phoneDisplay}</p>
              <p>{BRAND_INFO.email}</p>
              <p className="text-[11.5px] text-[#A99B8C] pt-2">
                Tue–Fri: 10:00 AM – 8:00 PM
                <br />
                Sat–Sun: 9:30 AM – 8:30 PM
                <br />
                Mon: Closed
              </p>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-4">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#C66B50] mb-5">
              The Seasonal Dispatch
            </p>
            <p className="text-[13px] font-light leading-relaxed text-[#E5DCCB]/78 mb-5">
              Occasional essays on hair health, colour season notes and private
              booking windows. No noise.
            </p>

            {subscribed ? (
              <div className="py-3 px-4 border border-[#C66B50]/40 bg-[#C66B50]/10 text-[12.5px] text-[#F0E9DC] flex items-center gap-2">
                <Check className="w-4 h-4 text-[#C66B50]" strokeWidth={1.8} />
                <span>Subscribed for this demo session.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate>
                <div className="flex flex-col sm:flex-row gap-2">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address for newsletter
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="your@email.com"
                    className="flex-1 px-4 py-3 bg-transparent border border-[#F0E9DC]/25 text-[13px] text-[#F0E9DC] placeholder:text-[#A99B8C] focus:outline-none focus:border-[#C66B50]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#F0E9DC] hover:bg-[#C66B50] text-[#1B1316] hover:text-[#F0E9DC] text-[10.5px] tracking-[0.22em] uppercase font-medium transition-colors cursor-pointer shrink-0"
                  >
                    Join
                  </button>
                </div>
                {error && (
                  <p className="mt-2 text-[11.5px] text-[#E88D72]">{error}</p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Bottom Wordmark & Legal */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[10.5px] tracking-[0.18em] uppercase text-[#A99B8C]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-serif text-base tracking-[0.24em] text-[#F0E9DC]">
              Maison Élan
            </span>
            <span>© 2026 Fictional Demo Concept</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal("privacy")}
              className="hover:text-[#F0E9DC] transition-colors cursor-pointer"
            >
              Privacy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal("terms")}
              className="hover:text-[#F0E9DC] transition-colors cursor-pointer"
            >
              Terms
            </button>
            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="hover:text-[#F0E9DC] transition-colors cursor-pointer"
            >
              Enquire
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
