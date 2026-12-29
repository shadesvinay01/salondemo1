"use client";

import { ArrowUpRight } from "lucide-react";

interface AnnouncementBarProps {
  onExplore: () => void;
}

export function AnnouncementBar({ onExplore }: AnnouncementBarProps) {
  return (
    <div className="relative z-50 bg-[#1B1316] text-[#F0E9DC] border-b border-[#F0E9DC]/10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 py-2.5 flex items-center justify-center gap-3 text-center">
        <p className="text-[10px] sm:text-[11px] tracking-[0.22em] uppercase font-light text-[#E5DCCB]">
          <span className="hidden sm:inline">
            Introducing the New Season — Discover Our Signature Experiences
          </span>
          <span className="sm:hidden">
            New Season — Signature Experiences
          </span>
        </p>
        <span className="text-[#A99B8C]/60" aria-hidden="true">
          |
        </span>
        <button
          type="button"
          onClick={onExplore}
          className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#C66B50] hover:text-[#F0E9DC] transition-colors duration-300 cursor-pointer shrink-0"
        >
          <span>Explore</span>
          <ArrowUpRight className="w-3 h-3" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
