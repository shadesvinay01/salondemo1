"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MoveHorizontal, ArrowUpRight } from "lucide-react";
import { TRANSFORMATIONS } from "@/data/salonData";
import { Reveal } from "./Reveal";

interface TransformationSectionProps {
  onBookService: (serviceId: string) => void;
}

export function TransformationSection({
  onBookService,
}: TransformationSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [position, setPosition] = useState(52); // percentage 0-100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const active = TRANSFORMATIONS[activeIndex];

  const updateFromClientX = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, raw)));
  }, []);

  useEffect(() => {
    if (!isDragging) return;
    const onMove = (e: PointerEvent) => {
      updateFromClientX(e.clientX);
    };
    const onUp = () => setIsDragging(false);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [isDragging, updateFromClientX]);

  const handleTabChange = (idx: number) => {
    setActiveIndex(idx);
    setPosition(52);
  };

  return (
    <section
      id="the-edit"
      className="relative bg-[#1B1316] text-[#F0E9DC] py-20 sm:py-28 lg:py-36 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-[#F0E9DC]/14 items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#C66B50] font-medium mb-4">
              The Transformation Edit
            </p>
            <h2 className="font-serif font-light text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.015em]">
              Before &amp; after,
              <br />
              <span className="italic text-[#E5DCCB]">considered closely.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-[14px] sm:text-[15px] leading-[1.75] font-light text-[#E5DCCB]/78 max-w-[440px] lg:ml-auto">
              Drag the divider to compare tone, warmth and reflected finish.
              Illustrative demo simulation built on aligned photography —
              designed to be paired directly with a salon’s real client archive.
            </p>
          </Reveal>
        </div>

        {/* Category Tabs */}
        <div
          className="flex gap-2 sm:gap-8 overflow-x-auto no-scrollbar pt-8 pb-10 border-b border-[#F0E9DC]/10"
          role="tablist"
          aria-label="Transformation categories"
        >
          {TRANSFORMATIONS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabChange(idx)}
                className={`relative pb-3 text-left shrink-0 transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? "text-[#F0E9DC]"
                    : "text-[#A99B8C] hover:text-[#E5DCCB]"
                }`}
              >
                <span className="text-[10px] tracking-[0.24em] uppercase block mb-1 text-[#C66B50]">
                  0{idx + 1} · {item.category}
                </span>
                <span className="font-serif text-xl sm:text-2xl font-light">
                  {item.title}
                </span>
                {isActive && (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C66B50]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Comparison Area */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Slider Canvas */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                setIsDragging(true);
                updateFromClientX(e.clientX);
              }}
              className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden select-none touch-none bg-[#241A1D] cursor-ew-resize border border-[#F0E9DC]/12"
            >
              {/* AFTER Layer (Full Base) */}
              <img
                src={active.image}
                alt={`${active.imageAlt} — after warm gloss demo preview`}
                draggable={false}
                style={{ filter: active.afterFilter }}
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
              />

              {/* BEFORE Layer (Clipped cleanly to slider position — zero squishing!) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <img
                  src={active.image}
                  alt={`${active.imageAlt} — before unstyled demo preview`}
                  draggable={false}
                  style={{ filter: active.beforeFilter }}
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </div>

              {/* Labels */}
              <span className="pointer-events-none absolute top-4 left-4 z-10 px-3 py-1.5 bg-[#1B1316]/75 backdrop-blur-[2px] text-[9.5px] sm:text-[10px] tracking-[0.22em] uppercase text-[#E5DCCB] border border-[#F0E9DC]/18">
                Before
              </span>
              <span className="pointer-events-none absolute top-4 right-4 z-10 px-3 py-1.5 bg-[#743347]/85 backdrop-blur-[2px] text-[9.5px] sm:text-[10px] tracking-[0.22em] uppercase text-[#F0E9DC] border border-[#F0E9DC]/18">
                After
              </span>

              {/* Divider Line & Draggable Handle */}
              <div
                className="absolute inset-y-0 z-20 pointer-events-none"
                style={{ left: `${position}%` }}
              >
                <div className="w-[1.5px] h-full bg-[#F0E9DC]/90 -translate-x-1/2 shadow-[0_0_12px_rgba(27,19,22,0.5)]" />
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-none bg-[#F0E9DC] text-[#241A1D] border border-[#241A1D]/20 flex items-center justify-center shadow-lg">
                  <MoveHorizontal className="w-4 h-4" strokeWidth={1.6} />
                </div>
              </div>

              {/* Accessible invisible range input for keyboard users */}
              <input
                type="range"
                min={4}
                max={96}
                value={Math.round(position)}
                onChange={(e) => setPosition(Number(e.target.value))}
                aria-label={`Compare before and after for ${active.title}`}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30 lg:hidden"
              />
            </div>

            {/* Keyboard slider bar + honest illustrative note */}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[10px] tracking-[0.18em] uppercase text-[#A99B8C]">
              <span>Illustrative Demo Preview · Simulated Tone &amp; Finish</span>
              <span className="text-[#E5DCCB]/75">
                Drag Divider · {Math.round(position)}% Before
              </span>
            </div>
          </div>

          {/* Editorial Details Column */}
          <Reveal delay={0.08} className="lg:col-span-5 lg:pl-4 space-y-7">
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#C66B50] mb-3">
                {active.subtitle}
              </p>
              <h3 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-light leading-[1.08] text-[#F0E9DC]">
                {active.title}
              </h3>
              <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.8] font-light text-[#E5DCCB]/82">
                {active.description}
              </p>
            </div>

            {/* Before / After notes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-[#F0E9DC]/12">
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#A99B8C] mb-1.5">
                  {active.beforeLabel}
                </p>
                <p className="text-[13px] leading-relaxed text-[#E5DCCB]/75 font-light">
                  {active.beforeCaption}
                </p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#C66B50] mb-1.5">
                  {active.afterLabel}
                </p>
                <p className="text-[13px] leading-relaxed text-[#F0E9DC]/90 font-light">
                  {active.afterCaption}
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-[#F0E9DC]/12 flex items-center justify-between text-[12px] text-[#A99B8C]">
              <span>
                Artist: <strong className="text-[#F0E9DC] font-normal">{active.artistName}</strong>
              </span>
              <span>Duration: {active.duration}</span>
            </div>

            <button
              type="button"
              onClick={() => onBookService(active.serviceId)}
              className="inline-flex items-center gap-3 px-7 py-4 bg-[#743347] hover:bg-[#C66B50] text-[#F0E9DC] text-[10.5px] tracking-[0.22em] uppercase font-medium transition-colors duration-300 cursor-pointer"
            >
              <span>Request Similar Consultation</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
