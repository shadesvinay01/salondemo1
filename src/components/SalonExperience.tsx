"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, Check, Clock, Sparkles } from "lucide-react";
import {
  ARTISTS,
  SERVICES,
  type ArtistItem,
  type ExperienceOffer,
  type JournalArticle,
  type ServiceItem,
} from "@/data/salonData";
import { AnnouncementBar } from "./AnnouncementBar";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { TheHouseSection } from "./TheHouseSection";
import { ServicesSection } from "./ServicesSection";
import { TransformationSection } from "./TransformationSection";
import { ArtistsSection } from "./ArtistsSection";
import { BookingSection } from "./BookingSection";
import { JournalSection } from "./JournalSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { GiftExperienceSection } from "./GiftExperienceSection";
import { LocationContactSection } from "./LocationContactSection";
import { Footer } from "./Footer";
import { EditorialModal } from "./EditorialModal";
import { assetPath } from "@/lib/assetPath";

export function SalonExperience() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedArtist, setSelectedArtist] = useState<ArtistItem | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<JournalArticle | null>(null);
  const [philosophyOpen, setPhilosophyOpen] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState<ExperienceOffer | null>(null);
  const [legalType, setLegalType] = useState<"privacy" | "terms" | null>(null);

  // Gift/Membership enquiry state
  const [offerName, setOfferName] = useState("");
  const [offerEmail, setOfferEmail] = useState("");
  const [offerRecipient, setOfferRecipient] = useState("");
  const [offerError, setOfferError] = useState("");
  const [offerSubmitted, setOfferSubmitted] = useState(false);

  // Booking preselection triggers
  const [preselectServiceId, setPreselectServiceId] = useState<string | null>(null);
  const [preselectArtistId, setPreselectArtistId] = useState<string | null>(null);
  const [bookingKey, setBookingKey] = useState(0);

  // Mobile sticky booking CTA visibility
  const [showMobileBar, setShowMobileBar] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const bookingEl = document.getElementById("booking");
      const footerEl = document.querySelector("footer");
      let hide = y < 520;

      if (bookingEl) {
        const rect = bookingEl.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.75 && rect.bottom > 120) {
          hide = true;
        }
      }
      if (footerEl) {
        const fRect = footerEl.getBoundingClientRect();
        if (fRect.top < window.innerHeight * 0.9) {
          hide = true;
        }
      }
      setShowMobileBar(!hide);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleBookService = useCallback(
    (serviceId: string) => {
      setSelectedService(null);
      setSelectedArtist(null);
      setPreselectServiceId(serviceId);
      setPreselectArtistId(null);
      setBookingKey((k) => k + 1);
      scrollToSection("booking");
    },
    [scrollToSection]
  );

  const handleBookWithArtist = useCallback(
    (artistId: string, preferredServiceId?: string) => {
      setSelectedArtist(null);
      setPreselectArtistId(artistId);
      setPreselectServiceId(preferredServiceId || null);
      setBookingKey((k) => k + 1);
      scrollToSection("booking");
    },
    [scrollToSection]
  );

  const handleSelectServiceById = useCallback((serviceId: string) => {
    const found = SERVICES.find((s) => s.id === serviceId);
    if (found) setSelectedService(found);
  }, []);

  const handleOpenOfferModal = (offer: ExperienceOffer) => {
    setOfferName("");
    setOfferEmail("");
    setOfferRecipient("");
    setOfferError("");
    setOfferSubmitted(false);
    setSelectedOffer(offer);
  };

  const handleOfferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (offerName.trim().length < 2) {
      setOfferError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(offerEmail.trim())) {
      setOfferError("Please enter a valid email address.");
      return;
    }
    setOfferError("");
    setOfferSubmitted(true);
  };

  const serviceLeadArtist = selectedService
    ? ARTISTS.find((a) => a.id === selectedService.leadArtistId)
    : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#F0E9DC] text-[#241A1D] overflow-x-clip">
      <AnnouncementBar onExplore={() => scrollToSection("services")} />
      <Navbar
        onNavigate={scrollToSection}
        onBook={() => scrollToSection("booking")}
      />

      <main className="flex-1">
        <HeroSection
          onBook={() => scrollToSection("booking")}
          onExplore={() => scrollToSection("the-house")}
        />
        <TheHouseSection onOpenPhilosophy={() => setPhilosophyOpen(true)} />
        <ServicesSection
          onSelectService={setSelectedService}
          onBookService={handleBookService}
        />
        <TransformationSection onBookService={handleBookService} />
        <ArtistsSection onSelectArtist={setSelectedArtist} />
        <BookingSection
          key={bookingKey}
          initialServiceId={preselectServiceId}
          initialArtistId={preselectArtistId}
        />
        <JournalSection onSelectArticle={setSelectedArticle} />
        <TestimonialsSection />
        <GiftExperienceSection onEnquireOffer={handleOpenOfferModal} />
        <LocationContactSection />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onSelectServiceId={handleSelectServiceById}
        onOpenLegal={setLegalType}
        onBook={() => scrollToSection("booking")}
      />

      {/* Mobile Sticky Bottom Booking CTA */}
      <div
        className={`fixed bottom-0 inset-x-0 z-30 lg:hidden transition-transform duration-300 ${
          showMobileBar ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="bg-[#1B1316]/96 backdrop-blur-md border-t border-[#F0E9DC]/15 px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-serif text-base tracking-[0.14em] uppercase text-[#F0E9DC] truncate">
              Maison Élan
            </p>
            <p className="text-[9.5px] tracking-[0.18em] uppercase text-[#A99B8C]">
              Reserve Demo Visit
            </p>
          </div>
          <button
            type="button"
            onClick={() => scrollToSection("booking")}
            className="px-5 py-2.5 bg-[#743347] hover:bg-[#C66B50] text-[#F0E9DC] text-[10px] tracking-[0.2em] uppercase font-medium shrink-0 cursor-pointer"
          >
            Book Now
          </button>
        </div>
      </div>

      {/* PHILOSOPHY DRAWER */}
      <EditorialModal
        isOpen={philosophyOpen}
        onClose={() => setPhilosophyOpen(false)}
        eyebrow="The House Philosophy"
        title="Considered Beauty"
      >
        <div className="space-y-8">
          <div className="aspect-[16/10] overflow-hidden bg-[#E5DCCB]">
            <img
              src={assetPath("/images/philosophy.jpg")}
              alt="Ivory wax-sealed stationery envelopes symbolizing Maison Élan craftsmanship"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <p className="font-serif italic text-2xl sm:text-3xl font-light text-[#743347] leading-snug">
            “Beauty, composed differently — an expression of individuality, a
            celebration of craftsmanship, a more considered approach.”
          </p>
          <div className="space-y-4 text-[14.5px] leading-[1.85] font-light text-[#241A1D]/85">
            <p>
              Maison Élan was conceived as an antidote to rushed appointments
              and one-size-fits-all trends. Inside our daylight atelier, every
              service is paced slowly enough for conversation, observation and
              quiet precision.
            </p>
            <p>
              We work with bond-respecting formulas, botanical oils and
              editorial dry-cutting methods that age gracefully between visits —
              so your hair, skin and hands continue to look considered long
              after you leave our chairs.
            </p>
          </div>
          <div className="pt-6 border-t border-[#241A1D]/12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-[12.5px]">
            <div>
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#C66B50] mb-1.5">
                01 · Restraint
              </p>
              <p className="font-light text-[#6F6358]">
                Refining what already makes you distinct rather than masking it.
              </p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#C66B50] mb-1.5">
                02 · Longevity
              </p>
              <p className="font-light text-[#6F6358]">
                Cuts and colour engineered to grow out harmoniously for months.
              </p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.22em] uppercase text-[#C66B50] mb-1.5">
                03 · Stillness
              </p>
              <p className="font-light text-[#6F6358]">
                Unhurried 1:1 sessions inside a calm, architectural setting.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setPhilosophyOpen(false);
              scrollToSection("booking");
            }}
            className="w-full py-4 bg-[#241A1D] hover:bg-[#743347] text-[#F0E9DC] text-[10.5px] tracking-[0.22em] uppercase font-medium transition-colors cursor-pointer"
          >
            Book Your Experience
          </button>
        </div>
      </EditorialModal>

      {/* SERVICE DETAIL DRAWER */}
      <EditorialModal
        isOpen={Boolean(selectedService)}
        onClose={() => setSelectedService(null)}
        eyebrow={selectedService ? `Discipline ${selectedService.number}` : ""}
        title={selectedService?.title}
      >
        {selectedService && (
          <div className="space-y-8">
            <div className="aspect-[16/10] overflow-hidden bg-[#E5DCCB]">
              <img
                src={selectedService.image}
                alt={selectedService.imageAlt}
                className={`w-full h-full object-cover ${
                  selectedService.imagePosition || "object-center"
                }`}
              />
            </div>

            <div>
              <p className="font-serif italic text-xl text-[#743347]">
                {selectedService.subtitle}
              </p>
              <p className="mt-3 text-[14.5px] leading-[1.85] font-light text-[#241A1D]/85">
                {selectedService.editorialNote}
              </p>
              <div className="mt-4 flex flex-wrap gap-5 text-[11px] tracking-[0.2em] uppercase text-[#6F6358]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#743347]" strokeWidth={1.5} />
                  {selectedService.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#743347]" strokeWidth={1.5} />
                  {selectedService.priceLabel}
                </span>
              </div>
            </div>

            {/* Menu */}
            <div className="pt-6 border-t border-[#241A1D]/12">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C66B50] mb-4">
                Indicative Menu (Demo Pricing)
              </p>
              <ul className="divide-y divide-[#241A1D]/10 border-y border-[#241A1D]/10">
                {selectedService.highlights.map((item) => (
                  <li
                    key={item.name}
                    className="py-3.5 flex items-baseline justify-between gap-4"
                  >
                    <div>
                      <p className="text-[14px] text-[#241A1D]">{item.name}</p>
                      <p className="text-[11px] text-[#6F6358]">{item.duration}</p>
                    </div>
                    <span className="text-[13px] font-medium text-[#241A1D] shrink-0">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Process */}
            <div>
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C66B50] mb-4">
                The Ritual Process
              </p>
              <ol className="space-y-3">
                {selectedService.process.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-[13.5px] font-light text-[#241A1D]/82 leading-relaxed"
                  >
                    <span className="font-serif italic text-[#743347] shrink-0">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Lead Artist Link */}
            {serviceLeadArtist && (
              <div className="p-4 bg-[#E5DCCB]/65 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={serviceLeadArtist.image}
                    alt={serviceLeadArtist.name}
                    className="w-12 h-14 object-cover object-top shrink-0"
                  />
                  <div>
                    <p className="text-[9.5px] tracking-[0.22em] uppercase text-[#6F6358]">
                      Lead Specialist
                    </p>
                    <p className="font-serif text-lg text-[#241A1D]">
                      {serviceLeadArtist.name}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedService(null);
                    setSelectedArtist(serviceLeadArtist);
                  }}
                  className="editorial-link text-[10px] tracking-[0.2em] uppercase text-[#743347] cursor-pointer pb-0.5 shrink-0"
                >
                  Profile
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => handleBookService(selectedService.id)}
              className="w-full py-4 bg-[#743347] hover:bg-[#C66B50] text-[#F0E9DC] text-[10.5px] tracking-[0.22em] uppercase font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Book {selectedService.title}</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        )}
      </EditorialModal>

      {/* ARTIST PORTFOLIO DRAWER */}
      <EditorialModal
        isOpen={Boolean(selectedArtist)}
        onClose={() => setSelectedArtist(null)}
        eyebrow={selectedArtist?.role}
        title={selectedArtist?.name}
      >
        {selectedArtist && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 aspect-[3/4] overflow-hidden bg-[#E5DCCB]">
                <img
                  src={selectedArtist.image}
                  alt={selectedArtist.imageAlt}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="sm:col-span-7 space-y-4">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#C66B50]">
                  {selectedArtist.tenure}
                </p>
                <blockquote className="font-serif italic text-xl sm:text-2xl font-light text-[#241A1D] leading-snug">
                  “{selectedArtist.editorialQuote}”
                </blockquote>
                <div className="pt-3 border-t border-[#241A1D]/12 text-[12px] text-[#6F6358]">
                  <span className="uppercase tracking-[0.18em] block text-[10px] text-[#743347] mb-1">
                    Signature Look
                  </span>
                  {selectedArtist.signatureLook}
                </div>
              </div>
            </div>

            <div className="space-y-3 text-[14.5px] leading-[1.85] font-light text-[#241A1D]/85">
              <p>{selectedArtist.fullBio}</p>
              <p className="italic text-[#743347]">{selectedArtist.philosophy}</p>
            </div>

            <div>
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C66B50] mb-3">
                Core Specialties
              </p>
              <div className="flex flex-wrap gap-2">
                {selectedArtist.specialties.map((spec) => (
                  <span
                    key={spec}
                    className="px-3 py-1.5 border border-[#241A1D]/20 text-[11px] tracking-[0.14em] uppercase text-[#241A1D]"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#241A1D]/12">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C66B50] mb-4">
                Selected Portfolio Notes (Demo Archive)
              </p>
              <div className="space-y-4">
                {selectedArtist.portfolioNotes.map((note) => (
                  <div
                    key={note.title}
                    className="pb-4 border-b border-[#241A1D]/10 last:border-b-0"
                  >
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#743347]">
                      {note.category}
                    </p>
                    <p className="font-serif text-xl text-[#241A1D] mt-0.5">
                      {note.title}
                    </p>
                    <p className="text-[13.5px] font-light text-[#6F6358] mt-1">
                      {note.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                handleBookWithArtist(
                  selectedArtist.id,
                  selectedArtist.serviceIds[0]
                )
              }
              className="w-full py-4 bg-[#241A1D] hover:bg-[#743347] text-[#F0E9DC] text-[10.5px] tracking-[0.22em] uppercase font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Request Appointment With {selectedArtist.firstName}</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        )}
      </EditorialModal>

      {/* JOURNAL ARTICLE READING DRAWER */}
      <EditorialModal
        isOpen={Boolean(selectedArticle)}
        onClose={() => setSelectedArticle(null)}
        eyebrow={
          selectedArticle
            ? `${selectedArticle.issue} · ${selectedArticle.category}`
            : ""
        }
        title={selectedArticle?.date}
        maxWidthClass="max-w-3xl"
      >
        {selectedArticle && (
          <article className="space-y-8">
            <div>
              <h2 className="font-serif font-light text-[clamp(2rem,4vw,3.1rem)] leading-[1.06] text-[#241A1D]">
                {selectedArticle.title}
              </h2>
              <p className="mt-4 text-[11px] tracking-[0.2em] uppercase text-[#6F6358]">
                By {selectedArticle.author} · {selectedArticle.readTime}
              </p>
            </div>

            <div className="aspect-[16/10] overflow-hidden bg-[#E5DCCB]">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.imageAlt}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <blockquote className="py-5 border-y border-[#241A1D]/14 font-serif italic text-2xl sm:text-[26px] font-light text-[#743347] leading-snug">
              “{selectedArticle.pullQuote}”
            </blockquote>

            <div className="space-y-5 text-[15.5px] leading-[1.9] font-light text-[#241A1D]/88">
              {selectedArticle.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <div className="p-6 bg-[#E5DCCB]/70 border-l-2 border-[#C66B50]">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#743347] mb-3 font-medium">
                Atelier Notes To Keep
              </p>
              <ul className="space-y-2.5 text-[13.5px] font-light text-[#241A1D]/85">
                {selectedArticle.keyNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <Check
                      className="w-3.5 h-3.5 text-[#743347] shrink-0 mt-1"
                      strokeWidth={1.8}
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 flex justify-between items-center border-t border-[#241A1D]/12">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="editorial-link text-[10.5px] tracking-[0.2em] uppercase text-[#6F6358] hover:text-[#241A1D] cursor-pointer pb-1"
              >
                Return To Journal
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedArticle(null);
                  scrollToSection("booking");
                }}
                className="px-6 py-3 bg-[#241A1D] hover:bg-[#743347] text-[#F0E9DC] text-[10px] tracking-[0.22em] uppercase transition-colors cursor-pointer"
              >
                Book Consultation
              </button>
            </div>
          </article>
        )}
      </EditorialModal>

      {/* GIFT / MEMBERSHIP ENQUIRY MODAL */}
      <EditorialModal
        isOpen={Boolean(selectedOffer)}
        onClose={() => setSelectedOffer(null)}
        variant="modal"
        maxWidthClass="max-w-lg"
        eyebrow={selectedOffer?.tag}
        title={selectedOffer?.title}
      >
        {selectedOffer && (
          <div className="space-y-6">
            <p className="text-[13.5px] leading-relaxed font-light text-[#6F6358]">
              {selectedOffer.description}
            </p>
            <div className="p-3.5 bg-[#E5DCCB]/70 border-l-2 border-[#743347] text-[12px] text-[#241A1D]/80">
              Demo enquiry form only — no payments are processed without a
              configured payment gateway.
            </div>

            {offerSubmitted ? (
              <div className="py-6 space-y-3 border-t border-[#241A1D]/12">
                <p className="inline-flex items-center gap-2 text-[10.5px] tracking-[0.22em] uppercase text-[#743347] font-medium">
                  <Check className="w-4 h-4" strokeWidth={1.8} />
                  <span>Demo Enquiry Recorded</span>
                </p>
                <p className="font-serif text-2xl font-light">
                  Thank you, {offerName.split(" ")[0]}.
                </p>
                <p className="text-[13.5px] text-[#6F6358] font-light">
                  Our demo concierge has captured your interest in{" "}
                  <strong className="font-normal text-[#241A1D]">
                    {selectedOffer.title}
                  </strong>
                  . Live vouchers require backend payment integration.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedOffer(null)}
                  className="mt-4 px-6 py-3 bg-[#241A1D] text-[#F0E9DC] text-[10.5px] tracking-[0.22em] uppercase cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleOfferSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="offer-name"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#241A1D] mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="offer-name"
                    type="text"
                    value={offerName}
                    onChange={(e) => setOfferName(e.target.value)}
                    placeholder="Full name"
                    className="w-full px-4 py-3 bg-transparent border border-[#241A1D]/25 text-[14px] focus:outline-none focus:border-[#743347]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="offer-email"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#241A1D] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="offer-email"
                    type="email"
                    value={offerEmail}
                    onChange={(e) => setOfferEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-transparent border border-[#241A1D]/25 text-[14px] focus:outline-none focus:border-[#743347]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="offer-note"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#241A1D] mb-1.5"
                  >
                    Recipient / Preference (Optional)
                  </label>
                  <input
                    id="offer-note"
                    type="text"
                    value={offerRecipient}
                    onChange={(e) => setOfferRecipient(e.target.value)}
                    placeholder="Recipient name, value or preferred start month"
                    className="w-full px-4 py-3 bg-transparent border border-[#241A1D]/25 text-[14px] focus:outline-none focus:border-[#743347]"
                  />
                </div>
                {offerError && (
                  <p className="text-[12px] text-[#9B2C2C]">{offerError}</p>
                )}
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#743347] hover:bg-[#C66B50] text-[#F0E9DC] text-[10.5px] tracking-[0.22em] uppercase font-medium transition-colors cursor-pointer"
                >
                  Submit Demo Enquiry
                </button>
              </form>
            )}
          </div>
        )}
      </EditorialModal>

      {/* LEGAL MODALS */}
      <EditorialModal
        isOpen={Boolean(legalType)}
        onClose={() => setLegalType(null)}
        variant="modal"
        maxWidthClass="max-w-lg"
        eyebrow="Demo Documentation"
        title={legalType === "privacy" ? "Privacy Notice" : "Terms of Use"}
      >
        <div className="space-y-4 text-[13.5px] leading-[1.85] font-light text-[#241A1D]/82">
          {legalType === "privacy" ? (
            <>
              <p>
                Maison Élan is a fictional luxury salon demonstration website.
                No information entered into the appointment request flow,
                contact form, gift enquiry modal or newsletter input is
                transmitted to an external server or stored permanently.
              </p>
              <p>
                Before deploying for a live salon business, connect secure form
                storage, specify your data retention policy, and list contact
                information for privacy requests.
              </p>
            </>
          ) : (
            <>
              <p>
                All prices, artist biographies, testimonials, contact numbers,
                street addresses and appointment slots presented on this site
                are illustrative sample data created for demonstration purposes
                only.
              </p>
              <p>
                Submitting a booking request generates a front-end confirmation
                reference purely to showcase the client reservation experience.
              </p>
            </>
          )}
        </div>
      </EditorialModal>
    </div>
  );
}
