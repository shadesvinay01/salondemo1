"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_ITEMS = [
  { label: "The House", target: "the-house" },
  { label: "Services", target: "services" },
  { label: "The Edit", target: "the-edit" },
  { label: "Our Artists", target: "artists" },
  { label: "Journal", target: "journal" },
];

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onBook: () => void;
}

export function Navbar({ onNavigate, onBook }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 56);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const handleLink = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#F0E9DC]/95 backdrop-blur-md text-[#241A1D] border-b border-[#241A1D]/12"
            : "bg-[#1B1316]/35 backdrop-blur-[2px] text-[#F0E9DC] border-b border-[#F0E9DC]/12 -mb-[72px] lg:-mb-[80px]"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 h-[72px] lg:h-[80px] flex items-center justify-between gap-6">
          {/* Left: Wordmark */}
          <button
            type="button"
            onClick={() => handleLink("hero")}
            className="font-serif text-[20px] sm:text-[23px] tracking-[0.22em] uppercase font-medium whitespace-nowrap cursor-pointer shrink-0 transition-opacity hover:opacity-80"
            aria-label="Maison Élan — return to top"
          >
            Maison Élan
          </button>

          {/* Centre: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8 xl:gap-10"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => handleLink(item.target)}
                className="nav-link text-[11px] tracking-[0.2em] uppercase font-normal whitespace-nowrap cursor-pointer opacity-90 hover:opacity-100 transition-opacity"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right: CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBook();
              }}
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-[10px] xl:text-[11px] tracking-[0.2em] uppercase font-medium border transition-colors duration-300 cursor-pointer whitespace-nowrap ${
                scrolled
                  ? "border-[#241A1D] bg-[#241A1D] text-[#F0E9DC] hover:bg-[#743347] hover:border-[#743347]"
                  : "border-[#F0E9DC]/75 text-[#F0E9DC] hover:bg-[#F0E9DC] hover:text-[#241A1D]"
              }`}
            >
              Book an Appointment
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden w-10 h-10 flex items-center justify-center border border-current/30 hover:border-current transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-[110] lg:hidden flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReduced ? 0.01 : 0.3 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#1B1316]/70"
              aria-hidden="true"
            />
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { x: "100%" }}
              animate={prefersReduced ? { opacity: 1 } : { x: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { x: "100%" }}
              transition={{
                duration: prefersReduced ? 0.01 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative z-10 w-full max-w-sm bg-[#1B1316] text-[#F0E9DC] h-full flex flex-col justify-between px-7 py-7 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#F0E9DC]/15">
                  <span className="font-serif text-xl tracking-[0.22em] uppercase">
                    Maison Élan
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-10 h-10 flex items-center justify-center border border-[#F0E9DC]/25 hover:bg-[#F0E9DC] hover:text-[#1B1316] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>

                <p className="text-[10px] tracking-[0.26em] uppercase text-[#C66B50] mt-8 mb-5">
                  Hair · Beauty · Individuality
                </p>

                <nav aria-label="Mobile links" className="flex flex-col">
                  {NAV_ITEMS.map((item, idx) => (
                    <button
                      key={item.target}
                      type="button"
                      onClick={() => handleLink(item.target)}
                      className="flex items-baseline justify-between py-4 border-b border-[#F0E9DC]/12 text-left group cursor-pointer"
                    >
                      <span className="font-serif text-3xl font-light text-[#F0E9DC] group-hover:text-[#C66B50] transition-colors">
                        {item.label}
                      </span>
                      <span className="text-[10px] tracking-[0.2em] text-[#A99B8C]">
                        0{idx + 1}
                      </span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => handleLink("gifts")}
                    className="flex items-baseline justify-between py-4 border-b border-[#F0E9DC]/12 text-left group cursor-pointer"
                  >
                    <span className="font-serif text-3xl font-light text-[#F0E9DC] group-hover:text-[#C66B50] transition-colors">
                      Gifts &amp; Memberships
                    </span>
                    <span className="text-[10px] tracking-[0.2em] text-[#A99B8C]">
                      06
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLink("contact")}
                    className="flex items-baseline justify-between py-4 border-b border-[#F0E9DC]/12 text-left group cursor-pointer"
                  >
                    <span className="font-serif text-3xl font-light text-[#F0E9DC] group-hover:text-[#C66B50] transition-colors">
                      Visit &amp; Contact
                    </span>
                    <span className="text-[10px] tracking-[0.2em] text-[#A99B8C]">
                      07
                    </span>
                  </button>
                </nav>
              </div>

              <div className="pt-8 space-y-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBook();
                  }}
                  className="w-full py-4 px-5 bg-[#743347] hover:bg-[#C66B50] text-[#F0E9DC] text-[11px] tracking-[0.22em] uppercase font-medium flex items-center justify-center gap-2 transition-colors duration-300 cursor-pointer"
                >
                  <span>Book Your Experience</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
                <div className="text-[11px] text-[#A99B8C] leading-relaxed">
                  <p className="uppercase tracking-[0.18em] text-[#E5DCCB]/80">
                    14 Pali Hill Lane, Bandra West
                  </p>
                  <p className="mt-1">Tue–Sun · 10:00 AM – 8:00 PM (Sample Demo)</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
