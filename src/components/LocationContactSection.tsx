"use client";

import { useState } from "react";
import { ArrowUpRight, Check, MapPin, MessageCircle, Phone, Mail } from "lucide-react";
import { BRAND_INFO } from "@/data/salonData";
import { Reveal } from "./Reveal";

interface ContactErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function LocationContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General Enquiry");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: ContactErrors = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 8) {
      next.message = "Please share a short note about how we can help.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello Maison Élan (Demo Enquiry), I would like to learn more about your signature services."
  )}`;

  return (
    <section
      id="contact"
      className="relative bg-[#E5DCCB] text-[#241A1D] py-20 sm:py-28 lg:py-36 border-t border-[#241A1D]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Location, Hours, Map Placeholder */}
          <Reveal className="lg:col-span-6 space-y-10">
            <div>
              <p className="text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#743347] font-medium mb-4">
                Visit &amp; Contact
              </p>
              <h2 className="font-serif font-light text-[clamp(2.4rem,4.8vw,4rem)] leading-[1.02] tracking-[-0.015em]">
                Step inside
                <br />
                <span className="italic text-[#743347]">the House.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-[#241A1D]/14 text-[14px]">
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#743347] mb-2.5 flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} />
                  Address
                </p>
                <p className="leading-relaxed text-[#241A1D]/88">
                  {BRAND_INFO.address}
                </p>
                <p className="mt-1.5 text-[11px] text-[#6F6358] italic">
                  {BRAND_INFO.addressNote}
                </p>
              </div>

              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#743347] mb-2.5">
                  Hours
                </p>
                <ul className="space-y-2 text-[13.5px]">
                  {BRAND_INFO.hours.map((row) => (
                    <li key={row.days} className="flex flex-col">
                      <span className="text-[#241A1D]/90 font-medium">
                        {row.days}
                      </span>
                      <span className="text-[#6F6358] font-light">
                        {row.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-5 pt-4 border-t border-[#241A1D]/14 text-[13px]">
              <span className="inline-flex items-center gap-2 text-[#241A1D]/85">
                <Phone className="w-3.5 h-3.5 text-[#743347]" strokeWidth={1.5} />
                {BRAND_INFO.phoneDisplay}
              </span>
              <span className="inline-flex items-center gap-2 text-[#241A1D]/85">
                <Mail className="w-3.5 h-3.5 text-[#743347]" strokeWidth={1.5} />
                {BRAND_INFO.email}
              </span>
            </div>

            {/* WhatsApp Demo CTA */}
            <div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3.5 border border-[#241A1D] hover:bg-[#241A1D] hover:text-[#F0E9DC] text-[#241A1D] text-[10.5px] tracking-[0.22em] uppercase font-medium transition-colors duration-300"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                <span>WhatsApp Concierge (Demo Link)</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </a>
            </div>

            {/* Bespoke Architectural Map Placeholder */}
            <div className="relative aspect-[16/9] w-full bg-[#F0E9DC] border border-[#241A1D]/14 overflow-hidden">
              <svg
                viewBox="0 0 640 360"
                className="w-full h-full object-cover"
                aria-label="Stylised neighbourhood map placeholder for Maison Élan sample address"
                role="img"
              >
                <rect width="640" height="360" fill="#F0E9DC" />
                {/* Architectural street grid */}
                <g stroke="#C9BFAE" strokeWidth="1.5" fill="none">
                  <path d="M0 78 L640 120" />
                  <path d="M0 185 L640 162" />
                  <path d="M0 280 L640 248" />
                  <path d="M120 0 L150 360" />
                  <path d="M290 0 L265 360" />
                  <path d="M455 0 L425 360" />
                  <path d="M565 0 L585 360" />
                </g>
                {/* Pali Hill curve */}
                <path
                  d="M60 320 Q 240 210 330 168 T 590 60"
                  stroke="#743347"
                  strokeOpacity="0.28"
                  strokeWidth="8"
                  fill="none"
                />
                {/* Block silhouettes */}
                <g fill="#E5DCCB">
                  <rect x="165" y="102" width="84" height="58" />
                  <rect x="305" y="182" width="102" height="54" />
                  <rect x="468" y="128" width="76" height="44" />
                  <rect x="172" y="205" width="70" height="48" />
                </g>
                {/* Labels */}
                <g fill="#6F6358" fontSize="10" letterSpacing="2" fontFamily="sans-serif">
                  <text x="165" y="80">PALI HILL ROAD</text>
                  <text x="455" y="290">CARTER ROAD</text>
                  <text x="38" y="172">16TH ROAD</text>
                </g>
                {/* Salon pin */}
                <circle cx="330" cy="168" r="22" fill="#743347" fillOpacity="0.14" />
                <circle cx="330" cy="168" r="7" fill="#743347" />
                <circle cx="330" cy="168" r="2.5" fill="#F0E9DC" />
                <text
                  x="330"
                  y="138"
                  textAnchor="middle"
                  fill="#241A1D"
                  fontSize="11"
                  fontWeight="600"
                  letterSpacing="2.8"
                  fontFamily="serif"
                >
                  MAISON ÉLAN
                </text>
              </svg>
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[9.5px] tracking-[0.2em] uppercase text-[#6F6358] bg-[#F0E9DC]/90 px-3 py-1.5 border border-[#241A1D]/10">
                <span>Sample Location Map</span>
                <span>19.06° N, 72.83° E (Demo)</span>
              </div>
            </div>
          </Reveal>

          {/* Right: Editorial Contact Form */}
          <Reveal delay={0.12} className="lg:col-span-6 lg:pt-8">
            <div className="bg-[#F6F1E7] border border-[#241A1D]/12 p-7 sm:p-11">
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#C66B50] mb-2">
                Direct Note
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#241A1D] mb-3">
                Write to our concierge
              </h3>
              <p className="text-[13.5px] leading-relaxed font-light text-[#6F6358] mb-8">
                Questions about colour consultations, bridal dates, gift folios
                or press collaborations? Send a demo enquiry below.
              </p>

              {submitted ? (
                <div className="py-10 border-y border-[#241A1D]/12 space-y-4">
                  <div className="inline-flex items-center gap-2 text-[#743347] text-[10.5px] tracking-[0.24em] uppercase font-medium">
                    <Check className="w-4 h-4" strokeWidth={1.8} />
                    <span>Demo Message Received</span>
                  </div>
                  <p className="font-serif text-2xl font-light text-[#241A1D]">
                    Thank you, {name.split(" ")[0]}.
                  </p>
                  <p className="text-[14px] leading-relaxed text-[#6F6358] font-light">
                    This is a front-end demonstration — connect an email or CRM
                    endpoint to receive live salon enquiries automatically.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-2 editorial-link text-[11px] tracking-[0.2em] uppercase text-[#241A1D] cursor-pointer pb-1"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[10.5px] tracking-[0.22em] uppercase text-[#241A1D] mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Full name"
                      className={`w-full px-4 py-3.5 bg-transparent border text-[14px] text-[#241A1D] placeholder:text-[#A99B8C] focus:outline-none focus:border-[#743347] ${
                        errors.name ? "border-[#9B2C2C]" : "border-[#241A1D]/25"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-[12px] text-[#9B2C2C]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[10.5px] tracking-[0.22em] uppercase text-[#241A1D] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@example.com"
                        className={`w-full px-4 py-3.5 bg-transparent border text-[14px] text-[#241A1D] placeholder:text-[#A99B8C] focus:outline-none focus:border-[#743347] ${
                          errors.email ? "border-[#9B2C2C]" : "border-[#241A1D]/25"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-[12px] text-[#9B2C2C]">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-[10.5px] tracking-[0.22em] uppercase text-[#241A1D] mb-2"
                      >
                        Subject
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-4 py-3.5 bg-[#F6F1E7] border border-[#241A1D]/25 text-[14px] text-[#241A1D] focus:outline-none focus:border-[#743347]"
                      >
                        <option>General Enquiry</option>
                        <option>Bridal Suite Consultation</option>
                        <option>Colour Assessment</option>
                        <option>Gift Folio Request</option>
                        <option>Press &amp; Collaborations</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[10.5px] tracking-[0.22em] uppercase text-[#241A1D] mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message)
                          setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Tell us about your hair goals, event date or enquiry..."
                      className={`w-full px-4 py-3.5 bg-transparent border text-[14px] text-[#241A1D] placeholder:text-[#A99B8C] focus:outline-none focus:border-[#743347] resize-none ${
                        errors.message ? "border-[#9B2C2C]" : "border-[#241A1D]/25"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-[12px] text-[#9B2C2C]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-4 bg-[#241A1D] hover:bg-[#743347] text-[#F0E9DC] text-[10.5px] tracking-[0.22em] uppercase font-medium transition-colors duration-300 cursor-pointer"
                  >
                    Send Demo Enquiry
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
