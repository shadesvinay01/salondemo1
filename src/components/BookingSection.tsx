"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Sparkles,
  User,
} from "lucide-react";
import {
  ARTISTS,
  BOOKING_TIME_SLOTS,
  SERVICES,
} from "@/data/salonData";
import { Reveal } from "./Reveal";

const STEPS = [
  { id: 1, label: "Service" },
  { id: 2, label: "Artist" },
  { id: 3, label: "Date" },
  { id: 4, label: "Time" },
  { id: 5, label: "Details" },
  { id: 6, label: "Review" },
];

interface BookingSectionProps {
  initialServiceId?: string | null;
  initialArtistId?: string | null;
}

interface FormDetails {
  fullName: string;
  phone: string;
  email: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
}

function generateUpcomingDates(count = 16) {
  const dates: {
    iso: string;
    dayShort: string;
    dateNum: number;
    monthShort: string;
    fullLabel: string;
    isClosed: boolean;
  }[] = [];

  const now = new Date();
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];

  for (let i = 1; i <= count; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const iso = d.toISOString().split("T")[0];
    const dayIdx = d.getDay();
    dates.push({
      iso,
      dayShort: days[dayIdx],
      dateNum: d.getDate(),
      monthShort: months[d.getMonth()],
      fullLabel: `${days[dayIdx]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`,
      isClosed: dayIdx === 1, // Closed Mondays
    });
  }
  return dates;
}

export function BookingSection({
  initialServiceId = null,
  initialArtistId = null,
}: BookingSectionProps) {
  const prefersReduced = useReducedMotion();
  const upcomingDates = useMemo(() => generateUpcomingDates(16), []);

  const [step, setStep] = useState(() => {
    if (initialServiceId && initialArtistId) return 3;
    if (initialServiceId) return 2;
    return 1;
  });
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId || ""
  );
  const [selectedArtistId, setSelectedArtistId] = useState<string>(
    initialArtistId || "any"
  );
  const [selectedDateIso, setSelectedDateIso] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [details, setDetails] = useState<FormDetails>({
    fullName: "",
    phone: "",
    email: "",
    notes: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [stepError, setStepError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmationRef, setConfirmationRef] = useState<string | null>(null);

  const selectedService = SERVICES.find((s) => s.id === selectedServiceId);
  const selectedArtist =
    selectedArtistId === "any"
      ? null
      : ARTISTS.find((a) => a.id === selectedArtistId);
  const selectedDateObj = upcomingDates.find((d) => d.iso === selectedDateIso);

  const validateDetails = (): boolean => {
    const nextErrors: FormErrors = {};
    if (details.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const cleanPhone = details.phone.replace(/[^\d+]/g, "");
    if (cleanPhone.length < 8) {
      nextErrors.phone = "Please enter a valid phone or WhatsApp number.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(details.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    setStepError("");
    if (step === 1 && !selectedServiceId) {
      setStepError("Please choose a signature service to continue.");
      return;
    }
    if (step === 2 && !selectedArtistId) {
      setStepError("Please select a preferred artist or Any Available Artist.");
      return;
    }
    if (step === 3 && !selectedDateIso) {
      setStepError("Please select an available appointment date.");
      return;
    }
    if (step === 4 && !selectedTime) {
      setStepError("Please choose a preferred time slot.");
      return;
    }
    if (step === 5 && !validateDetails()) {
      return;
    }
    setStep((prev) => Math.min(6, prev + 1));
  };

  const handleBack = () => {
    setStepError("");
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = () => {
    if (isSubmitting || confirmationRef) return;
    if (!validateDetails()) {
      setStep(5);
      return;
    }
    setIsSubmitting(true);
    const refCode = `ME-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmationRef(refCode);
    setIsSubmitting(false);
  };

  const handleReset = () => {
    setStep(1);
    setSelectedServiceId("");
    setSelectedArtistId("any");
    setSelectedDateIso("");
    setSelectedTime("");
    setDetails({ fullName: "", phone: "", email: "", notes: "" });
    setErrors({});
    setStepError("");
    setConfirmationRef(null);
  };

  return (
    <section
      id="booking"
      className="relative bg-[#F0E9DC] text-[#241A1D] py-20 sm:py-28 lg:py-36 border-t border-[#241A1D]/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 lg:pb-16 border-b border-[#241A1D]/14 items-end">
          <Reveal className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <p className="text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#743347] font-medium">
                The Appointment Experience
              </p>
              <span className="px-2.5 py-0.5 border border-[#743347]/40 text-[9px] tracking-[0.22em] uppercase text-[#743347]">
                Demo Request Flow
              </span>
            </div>
            <h2 className="font-serif font-light text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.015em]">
              Reserve your
              <br />
              <span className="italic text-[#743347]">quiet hour.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-[14px] sm:text-[15px] leading-[1.75] font-light text-[#241A1D]/78 max-w-[440px] lg:ml-auto">
              An interactive six-step reservation preview. Submissions generate
              a front-end demo request only — live calendar sync, booking
              storage and SMS/WhatsApp alerts require backend integration.
            </p>
          </Reveal>
        </div>

        {/* Stepper Bar */}
        {!confirmationRef && (
          <div className="mt-10 overflow-x-auto no-scrollbar pb-2">
            <ol
              className="flex items-center min-w-[520px] sm:min-w-0 justify-between gap-2 border-b border-[#241A1D]/12 pb-5"
              aria-label="Booking progress"
            >
              {STEPS.map((s) => {
                const isDone = s.id < step;
                const isCurrent = s.id === step;
                return (
                  <li key={s.id} className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      disabled={s.id > step}
                      onClick={() => s.id < step && setStep(s.id)}
                      className={`inline-flex items-center gap-2.5 transition-colors ${
                        s.id < step ? "cursor-pointer" : "cursor-default"
                      }`}
                    >
                      <span
                        className={`w-7 h-7 flex items-center justify-center text-[10px] tracking-[0.12em] border transition-colors ${
                          isCurrent
                            ? "bg-[#743347] text-[#F0E9DC] border-[#743347]"
                            : isDone
                            ? "bg-[#241A1D] text-[#F0E9DC] border-[#241A1D]"
                            : "border-[#241A1D]/25 text-[#6F6358]"
                        }`}
                      >
                        {isDone ? (
                          <Check className="w-3.5 h-3.5" strokeWidth={2} />
                        ) : (
                          `0${s.id}`
                        )}
                      </span>
                      <span
                        className={`text-[10.5px] tracking-[0.2em] uppercase ${
                          isCurrent
                            ? "text-[#241A1D] font-medium"
                            : isDone
                            ? "text-[#241A1D]/75"
                            : "text-[#6F6358]"
                        }`}
                      >
                        {s.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        {/* Main Split Layout: Form + Live Summary */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Interactive Step Panel */}
          <div className="lg:col-span-8">
            {confirmationRef ? (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#F6F1E7] border border-[#241A1D]/14 p-8 sm:p-12"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#743347] text-[#F0E9DC] text-[10px] tracking-[0.24em] uppercase mb-6">
                  <Sparkles className="w-3 h-3" strokeWidth={1.5} />
                  <span>Demo Request Received</span>
                </div>

                <h3 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.08] text-[#241A1D]">
                  Thank you,{" "}
                  <span className="italic text-[#743347]">
                    {details.fullName.split(" ")[0] || "Guest"}.
                  </span>
                </h3>

                <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.8] font-light text-[#241A1D]/80 max-w-xl">
                  Your sample appointment request has been recorded locally for
                  this interactive demonstration. No actual salon reservation
                  has been booked or charged.
                </p>

                <div className="mt-8 pt-6 border-t border-[#241A1D]/12 grid grid-cols-1 sm:grid-cols-2 gap-6 text-[13px]">
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#6F6358]">
                      Demo Reference
                    </p>
                    <p className="mt-1 font-medium tracking-wide text-[#241A1D]">
                      {confirmationRef}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#6F6358]">
                      Experience
                    </p>
                    <p className="mt-1 text-[#241A1D]">
                      {selectedService?.title}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#6F6358]">
                      Artist
                    </p>
                    <p className="mt-1 text-[#241A1D]">
                      {selectedArtist ? selectedArtist.name : "Any Available Artist"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#6F6358]">
                      Preferred Slot
                    </p>
                    <p className="mt-1 text-[#241A1D]">
                      {selectedDateObj?.fullLabel} · {selectedTime}
                    </p>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-[#E5DCCB]/70 border-l-2 border-[#C66B50] text-[12.5px] leading-relaxed text-[#241A1D]/82">
                  <strong>Production Note:</strong> Real booking storage, live
                  artist calendar blocking, and automated WhatsApp/email
                  confirmations require backend integration (e.g. database +
                  messaging API).
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-8 px-7 py-3.5 bg-[#241A1D] hover:bg-[#743347] text-[#F0E9DC] text-[10.5px] tracking-[0.22em] uppercase font-medium transition-colors cursor-pointer"
                >
                  Start Another Demo Request
                </button>
              </motion.div>
            ) : (
              <div className="bg-[#F6F1E7] border border-[#241A1D]/12 p-6 sm:p-10 min-h-[420px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 14 }}
                    animate={prefersReduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -14 }}
                    transition={{ duration: prefersReduced ? 0.01 : 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* STEP 1: SERVICE */}
                    {step === 1 && (
                      <div>
                        <p className="text-[10px] tracking-[0.26em] uppercase text-[#C66B50] mb-2">
                          Step 01 of 06
                        </p>
                        <h3 className="font-serif text-3xl font-light text-[#241A1D] mb-7">
                          Select a signature service
                        </h3>
                        <div className="divide-y divide-[#241A1D]/12 border-y border-[#241A1D]/12">
                          {SERVICES.map((service) => {
                            const active = selectedServiceId === service.id;
                            return (
                              <button
                                key={service.id}
                                type="button"
                                onClick={() => {
                                  setSelectedServiceId(service.id);
                                  setStepError("");
                                }}
                                className={`w-full py-5 px-4 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[#241A1D] text-[#F0E9DC]"
                                    : "hover:bg-[#E5DCCB]/55 text-[#241A1D]"
                                }`}
                              >
                                <div className="flex items-start gap-4 min-w-0">
                                  <span
                                    className={`font-serif italic text-lg shrink-0 ${
                                      active ? "text-[#C66B50]" : "text-[#743347]"
                                    }`}
                                  >
                                    {service.number}
                                  </span>
                                  <div className="min-w-0">
                                    <p className="text-[12.5px] sm:text-[13px] tracking-[0.16em] uppercase font-medium">
                                      {service.title}
                                    </p>
                                    <p
                                      className={`text-[13px] mt-1 font-light ${
                                        active ? "text-[#E5DCCB]/80" : "text-[#6F6358]"
                                      }`}
                                    >
                                      {service.subtitle}
                                    </p>
                                  </div>
                                </div>
                                <div className="text-right shrink-0">
                                  <p className="text-[12px] font-medium">
                                    {service.priceLabel.replace(" (Demo)", "")}
                                  </p>
                                  <p
                                    className={`text-[10.5px] mt-0.5 ${
                                      active ? "text-[#A99B8C]" : "text-[#6F6358]"
                                    }`}
                                  >
                                    {service.duration}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* STEP 2: ARTIST */}
                    {step === 2 && (
                      <div>
                        <p className="text-[10px] tracking-[0.26em] uppercase text-[#C66B50] mb-2">
                          Step 02 of 06
                        </p>
                        <h3 className="font-serif text-3xl font-light text-[#241A1D] mb-7">
                          Choose your preferred artist
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedArtistId("any");
                              setStepError("");
                            }}
                            className={`p-5 border text-left transition-colors cursor-pointer sm:col-span-2 flex items-center justify-between gap-4 ${
                              selectedArtistId === "any"
                                ? "bg-[#241A1D] text-[#F0E9DC] border-[#241A1D]"
                                : "border-[#241A1D]/18 hover:border-[#743347] text-[#241A1D]"
                            }`}
                          >
                            <div>
                              <p className="text-[12px] tracking-[0.2em] uppercase font-medium">
                                Any Available Artist
                              </p>
                              <p
                                className={`text-[13px] mt-1 font-light ${
                                  selectedArtistId === "any"
                                    ? "text-[#E5DCCB]/80"
                                    : "text-[#6F6358]"
                                }`}
                              >
                                Matched automatically to the earliest opening with a
                                specialist for {selectedService?.title || "your service"}.
                              </p>
                            </div>
                            <span
                              className={`w-6 h-6 border flex items-center justify-center shrink-0 ${
                                selectedArtistId === "any"
                                  ? "border-[#C66B50] bg-[#C66B50] text-[#F0E9DC]"
                                  : "border-[#241A1D]/25"
                              }`}
                            >
                              {selectedArtistId === "any" && (
                                <Check className="w-3.5 h-3.5" strokeWidth={2} />
                              )}
                            </span>
                          </button>

                          {ARTISTS.map((artist) => {
                            const active = selectedArtistId === artist.id;
                            return (
                              <button
                                key={artist.id}
                                type="button"
                                onClick={() => {
                                  setSelectedArtistId(artist.id);
                                  setStepError("");
                                }}
                                className={`p-4 border flex items-center gap-4 text-left transition-colors cursor-pointer ${
                                  active
                                    ? "bg-[#241A1D] text-[#F0E9DC] border-[#241A1D]"
                                    : "border-[#241A1D]/18 hover:border-[#743347] text-[#241A1D]"
                                }`}
                              >
                                <img
                                  src={artist.image}
                                  alt={artist.name}
                                  className="w-16 h-20 object-cover object-top shrink-0"
                                />
                                <div className="min-w-0">
                                  <p className="font-serif text-xl font-normal leading-tight">
                                    {artist.name}
                                  </p>
                                  <p
                                    className={`text-[10px] tracking-[0.16em] uppercase mt-1 ${
                                      active ? "text-[#C66B50]" : "text-[#743347]"
                                    }`}
                                  >
                                    {artist.role}
                                  </p>
                                  <p
                                    className={`text-[11px] mt-1.5 font-light ${
                                      active ? "text-[#A99B8C]" : "text-[#6F6358]"
                                    }`}
                                  >
                                    {artist.signatureLook}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* STEP 3: DATE */}
                    {step === 3 && (
                      <div>
                        <p className="text-[10px] tracking-[0.26em] uppercase text-[#C66B50] mb-2">
                          Step 03 of 06
                        </p>
                        <h3 className="font-serif text-3xl font-light text-[#241A1D] mb-2">
                          Select a preferred date
                        </h3>
                        <p className="text-[13px] text-[#6F6358] mb-7 font-light">
                          Mondays are closed for atelier training &amp; editorial shoots.
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {upcomingDates.map((d) => {
                            const active = selectedDateIso === d.iso;
                            return (
                              <button
                                key={d.iso}
                                type="button"
                                disabled={d.isClosed}
                                onClick={() => {
                                  setSelectedDateIso(d.iso);
                                  setStepError("");
                                }}
                                className={`py-4 px-3 border text-center transition-colors ${
                                  d.isClosed
                                    ? "border-[#241A1D]/10 text-[#A99B8C] bg-[#E5DCCB]/35 cursor-not-allowed line-through"
                                    : active
                                    ? "bg-[#241A1D] text-[#F0E9DC] border-[#241A1D] cursor-pointer"
                                    : "border-[#241A1D]/18 hover:border-[#743347] text-[#241A1D] cursor-pointer"
                                }`}
                              >
                                <span
                                  className={`block text-[10px] tracking-[0.2em] uppercase ${
                                    d.isClosed
                                      ? "text-[#A99B8C]"
                                      : active
                                      ? "text-[#C66B50]"
                                      : "text-[#6F6358]"
                                  }`}
                                >
                                  {d.dayShort}
                                </span>
                                <span className="block font-serif text-3xl font-light my-0.5">
                                  {d.dateNum}
                                </span>
                                <span className="block text-[10px] tracking-[0.18em] uppercase opacity-75">
                                  {d.isClosed ? "Closed" : d.monthShort}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* STEP 4: TIME */}
                    {step === 4 && (
                      <div>
                        <p className="text-[10px] tracking-[0.26em] uppercase text-[#C66B50] mb-2">
                          Step 04 of 06
                        </p>
                        <h3 className="font-serif text-3xl font-light text-[#241A1D] mb-2">
                          Choose an appointment time
                        </h3>
                        <p className="text-[13px] text-[#6F6358] mb-7 font-light">
                          Showing sample openings for{" "}
                          <span className="text-[#241A1D] font-normal">
                            {selectedDateObj?.fullLabel}
                          </span>
                          .
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {BOOKING_TIME_SLOTS.map((slot) => {
                            const active = selectedTime === slot.label;
                            return (
                              <button
                                key={slot.label}
                                type="button"
                                disabled={!slot.available}
                                onClick={() => {
                                  setSelectedTime(slot.label);
                                  setStepError("");
                                }}
                                className={`py-4 px-3 border text-center transition-colors ${
                                  !slot.available
                                    ? "border-[#241A1D]/10 text-[#A99B8C] bg-[#E5DCCB]/35 cursor-not-allowed line-through"
                                    : active
                                    ? "bg-[#743347] text-[#F0E9DC] border-[#743347] cursor-pointer"
                                    : "border-[#241A1D]/18 hover:border-[#743347] text-[#241A1D] cursor-pointer"
                                }`}
                              >
                                <span className="block text-[13px] font-medium tracking-wide">
                                  {slot.label}
                                </span>
                                <span
                                  className={`block text-[10px] tracking-[0.18em] uppercase mt-1 ${
                                    !slot.available
                                      ? "text-[#A99B8C]"
                                      : active
                                      ? "text-[#E5DCCB]"
                                      : "text-[#6F6358]"
                                  }`}
                                >
                                  {slot.available ? slot.period : "Booked"}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* STEP 5: CUSTOMER DETAILS */}
                    {step === 5 && (
                      <div>
                        <p className="text-[10px] tracking-[0.26em] uppercase text-[#C66B50] mb-2">
                          Step 05 of 06
                        </p>
                        <h3 className="font-serif text-3xl font-light text-[#241A1D] mb-7">
                          Your guest details
                        </h3>
                        <div className="space-y-5">
                          <div>
                            <label
                              htmlFor="booking-name"
                              className="block text-[10.5px] tracking-[0.22em] uppercase text-[#241A1D] mb-2"
                            >
                              Full Name *
                            </label>
                            <input
                              id="booking-name"
                              type="text"
                              value={details.fullName}
                              onChange={(e) => {
                                setDetails({ ...details, fullName: e.target.value });
                                if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                              }}
                              placeholder="e.g. Aanya Sharma"
                              className={`w-full px-4 py-3.5 bg-transparent border text-[14.5px] text-[#241A1D] placeholder:text-[#A99B8C] focus:outline-none focus:border-[#743347] transition-colors ${
                                errors.fullName ? "border-[#9B2C2C]" : "border-[#241A1D]/25"
                              }`}
                            />
                            {errors.fullName && (
                              <p className="mt-1.5 text-[12px] text-[#9B2C2C]">
                                {errors.fullName}
                              </p>
                            )}
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                              <label
                                htmlFor="booking-phone"
                                className="block text-[10.5px] tracking-[0.22em] uppercase text-[#241A1D] mb-2"
                              >
                                Phone / WhatsApp *
                              </label>
                              <input
                                id="booking-phone"
                                type="tel"
                                value={details.phone}
                                onChange={(e) => {
                                  setDetails({ ...details, phone: e.target.value });
                                  if (errors.phone) setErrors({ ...errors, phone: undefined });
                                }}
                                placeholder="+91 98000 00000"
                                className={`w-full px-4 py-3.5 bg-transparent border text-[14.5px] text-[#241A1D] placeholder:text-[#A99B8C] focus:outline-none focus:border-[#743347] transition-colors ${
                                  errors.phone ? "border-[#9B2C2C]" : "border-[#241A1D]/25"
                                }`}
                              />
                              {errors.phone && (
                                <p className="mt-1.5 text-[12px] text-[#9B2C2C]">
                                  {errors.phone}
                                </p>
                              )}
                            </div>

                            <div>
                              <label
                                htmlFor="booking-email"
                                className="block text-[10.5px] tracking-[0.22em] uppercase text-[#241A1D] mb-2"
                              >
                                Email Address *
                              </label>
                              <input
                                id="booking-email"
                                type="email"
                                value={details.email}
                                onChange={(e) => {
                                  setDetails({ ...details, email: e.target.value });
                                  if (errors.email) setErrors({ ...errors, email: undefined });
                                }}
                                placeholder="you@example.com"
                                className={`w-full px-4 py-3.5 bg-transparent border text-[14.5px] text-[#241A1D] placeholder:text-[#A99B8C] focus:outline-none focus:border-[#743347] transition-colors ${
                                  errors.email ? "border-[#9B2C2C]" : "border-[#241A1D]/25"
                                }`}
                              />
                              {errors.email && (
                                <p className="mt-1.5 text-[12px] text-[#9B2C2C]">
                                  {errors.email}
                                </p>
                              )}
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="booking-notes"
                              className="block text-[10.5px] tracking-[0.22em] uppercase text-[#241A1D] mb-2"
                            >
                              Consultation Notes (Optional)
                            </label>
                            <textarea
                              id="booking-notes"
                              rows={3}
                              value={details.notes}
                              onChange={(e) =>
                                setDetails({ ...details, notes: e.target.value })
                              }
                              placeholder="Hair history, upcoming occasion, colour references or sensitivities..."
                              className="w-full px-4 py-3.5 bg-transparent border border-[#241A1D]/25 text-[14.5px] text-[#241A1D] placeholder:text-[#A99B8C] focus:outline-none focus:border-[#743347] transition-colors resize-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* STEP 6: REVIEW & SUBMIT */}
                    {step === 6 && (
                      <div>
                        <p className="text-[10px] tracking-[0.26em] uppercase text-[#C66B50] mb-2">
                          Step 06 of 06
                        </p>
                        <h3 className="font-serif text-3xl font-light text-[#241A1D] mb-6">
                          Review your demo request
                        </h3>

                        <dl className="divide-y divide-[#241A1D]/12 border-y border-[#241A1D]/12 text-[14px]">
                          <div className="py-4 flex justify-between gap-4">
                            <dt className="text-[10.5px] tracking-[0.22em] uppercase text-[#6F6358]">
                              Service
                            </dt>
                            <dd className="text-right font-medium text-[#241A1D]">
                              {selectedService?.title} ({selectedService?.duration})
                            </dd>
                          </div>
                          <div className="py-4 flex justify-between gap-4">
                            <dt className="text-[10.5px] tracking-[0.22em] uppercase text-[#6F6358]">
                              Artist
                            </dt>
                            <dd className="text-right text-[#241A1D]">
                              {selectedArtist ? selectedArtist.name : "Any Available Artist"}
                            </dd>
                          </div>
                          <div className="py-4 flex justify-between gap-4">
                            <dt className="text-[10.5px] tracking-[0.22em] uppercase text-[#6F6358]">
                              Date &amp; Time
                            </dt>
                            <dd className="text-right text-[#241A1D]">
                              {selectedDateObj?.fullLabel} · {selectedTime}
                            </dd>
                          </div>
                          <div className="py-4 flex justify-between gap-4">
                            <dt className="text-[10.5px] tracking-[0.22em] uppercase text-[#6F6358]">
                              Guest
                            </dt>
                            <dd className="text-right text-[#241A1D]">
                              {details.fullName}
                              <span className="block text-[12.5px] text-[#6F6358]">
                                {details.phone} · {details.email}
                              </span>
                            </dd>
                          </div>
                          {details.notes && (
                            <div className="py-4 flex justify-between gap-4">
                              <dt className="text-[10.5px] tracking-[0.22em] uppercase text-[#6F6358]">
                                Notes
                              </dt>
                              <dd className="text-right text-[#241A1D]/80 max-w-xs font-light">
                                {details.notes}
                              </dd>
                            </div>
                          )}
                        </dl>

                        <div className="mt-6 p-4 bg-[#E5DCCB]/70 border-l-2 border-[#743347] text-[12px] leading-relaxed text-[#241A1D]/80">
                          This submission is a <strong>DEMO REQUEST</strong> only. No real
                          appointment is scheduled and no payment is taken.
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Inline step validation error */}
                {stepError && (
                  <p className="mt-5 text-[12.5px] text-[#9B2C2C] font-medium" role="alert">
                    {stepError}
                  </p>
                )}

                {/* Navigation Buttons */}
                <div className="mt-10 pt-6 border-t border-[#241A1D]/12 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={step === 1}
                    className={`inline-flex items-center gap-2 px-5 py-3 text-[10.5px] tracking-[0.2em] uppercase border transition-colors ${
                      step === 1
                        ? "border-[#241A1D]/12 text-[#A99B8C] cursor-not-allowed"
                        : "border-[#241A1D]/30 text-[#241A1D] hover:bg-[#241A1D] hover:text-[#F0E9DC] cursor-pointer"
                    }`}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Back</span>
                  </button>

                  {step < 6 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#241A1D] hover:bg-[#743347] text-[#F0E9DC] text-[10.5px] tracking-[0.22em] uppercase font-medium transition-colors cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2.5 px-8 py-3.5 bg-[#743347] hover:bg-[#C66B50] disabled:opacity-60 text-[#F0E9DC] text-[10.5px] tracking-[0.22em] uppercase font-medium transition-colors cursor-pointer"
                    >
                      <span>Submit Demo Request</span>
                      <Check className="w-3.5 h-3.5" strokeWidth={1.8} />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Persistent Live Summary Column */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="bg-[#241A1D] text-[#F0E9DC] p-7 sm:p-8 border border-[#241A1D]">
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#C66B50] mb-2">
                Booking Summary
              </p>
              <h4 className="font-serif text-2xl font-light text-[#F0E9DC] pb-5 border-b border-[#F0E9DC]/14">
                Your Session
              </h4>

              <div className="mt-6 space-y-5 text-[13px]">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-4 h-4 text-[#C66B50] shrink-0 mt-0.5" strokeWidth={1.4} />
                  <div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#A99B8C]">
                      Service
                    </p>
                    <p className="mt-0.5 text-[#F0E9DC]">
                      {selectedService ? selectedService.title : "Not selected yet"}
                    </p>
                    {selectedService && (
                      <p className="text-[11.5px] text-[#A99B8C] mt-0.5">
                        {selectedService.priceLabel} · {selectedService.duration}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <User className="w-4 h-4 text-[#C66B50] shrink-0 mt-0.5" strokeWidth={1.4} />
                  <div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#A99B8C]">
                      Artist
                    </p>
                    <p className="mt-0.5 text-[#F0E9DC]">
                      {selectedArtist ? selectedArtist.name : "Any Available Artist"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CalendarDays className="w-4 h-4 text-[#C66B50] shrink-0 mt-0.5" strokeWidth={1.4} />
                  <div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#A99B8C]">
                      Date
                    </p>
                    <p className="mt-0.5 text-[#F0E9DC]">
                      {selectedDateObj ? selectedDateObj.fullLabel : "Choose a date"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#C66B50] shrink-0 mt-0.5" strokeWidth={1.4} />
                  <div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#A99B8C]">
                      Time
                    </p>
                    <p className="mt-0.5 text-[#F0E9DC]">
                      {selectedTime || "Choose a time slot"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[#F0E9DC]/14 text-[11px] leading-relaxed text-[#A99B8C]">
                <p>
                  No prepayment required in this demo preview. Real salon
                  implementations connect directly to live staff calendars &amp;
                  automated WhatsApp confirmations.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
