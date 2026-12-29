"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import type { ReactNode } from "react";

interface EditorialModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  eyebrow?: string;
  children: ReactNode;
  variant?: "drawer" | "modal";
  maxWidthClass?: string;
}

export function EditorialModal({
  isOpen,
  onClose,
  title,
  eyebrow,
  children,
  variant = "drawer",
  maxWidthClass = "max-w-2xl",
}: EditorialModalProps) {
  const prefersReduced = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className={`fixed inset-0 z-[100] flex ${
            variant === "drawer"
              ? "justify-end"
              : "items-center justify-center p-4 sm:p-6"
          }`}
          role="dialog"
          aria-modal="true"
          aria-label={title || eyebrow || "Editorial panel"}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.35 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B1316]/65 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 0 }
                : variant === "drawer"
                ? { x: "100%" }
                : { opacity: 0, y: 20, scale: 0.985 }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : variant === "drawer"
                ? { x: 0 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : variant === "drawer"
                ? { x: "100%" }
                : { opacity: 0, y: 12, scale: 0.985 }
            }
            transition={{
              duration: prefersReduced ? 0.01 : 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`relative z-10 w-full ${maxWidthClass} bg-[#F0E9DC] text-[#241A1D] overflow-y-auto shadow-2xl ${
              variant === "drawer"
                ? "h-full border-l border-[#241A1D]/15"
                : "max-h-[90vh] border border-[#241A1D]/15"
            }`}
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 sm:px-10 py-5 bg-[#F0E9DC]/95 backdrop-blur-sm border-b border-[#241A1D]/12">
              <div className="min-w-0">
                {eyebrow && (
                  <p className="text-[10px] tracking-[0.26em] uppercase text-[#743347] font-medium">
                    {eyebrow}
                  </p>
                )}
                {title && (
                  <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#241A1D] leading-tight truncate mt-0.5">
                    {title}
                  </h3>
                )}
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close panel"
                className="w-10 h-10 flex items-center justify-center border border-[#241A1D]/20 text-[#241A1D] hover:bg-[#241A1D] hover:text-[#F0E9DC] transition-colors duration-300 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Content */}
            <div className="px-6 sm:px-10 py-8 sm:py-10">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
