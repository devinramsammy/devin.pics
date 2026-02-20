"use client";

import { useEffect, useCallback, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { img } from "@/lib/r2";

interface PhotoLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  photo: { src: string; alt: string } | null;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

export function PhotoLightbox({
  isOpen,
  onClose,
  photo,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: PhotoLightboxProps) {
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const [swipeOffset, setSwipeOffset] = useState(0);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    },
    [isOpen, onClose, onPrev, onNext]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
    const diff = touchEndX.current - touchStartX.current;
    setSwipeOffset(diff * 0.3);
  }, []);

  const handleTouchEnd = useCallback(() => {
    const diff = touchEndX.current - touchStartX.current;
    const threshold = 50;
    if (diff > threshold) {
      onPrev();
    } else if (diff < -threshold) {
      onNext();
    }
    setSwipeOffset(0);
  }, [onPrev, onNext]);

  return (
    <AnimatePresence>
      {isOpen && photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={onClose} />

          {/* Top bar */}
          <div className="relative z-10 flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
            <span className="font-body text-xs sm:text-sm tracking-[0.2em] text-cream/40 tabular-nums">
              {currentIndex + 1} / {totalCount}
            </span>
            <button
              onClick={onClose}
              className="w-10 h-10 flex items-center justify-center
                         text-cream/50 hover:text-cream active:text-cream transition-colors
                         rounded-full hover:bg-white/5 active:bg-white/10"
              aria-label="Close"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Photo area */}
          <div className="relative z-10 flex-1 flex items-center justify-center min-h-0 px-2 sm:px-12 md:px-20">
            {/* Desktop side arrows */}
            <button
              onClick={(e) => { e.stopPropagation(); onPrev(); }}
              className="hidden md:flex absolute left-4 lg:left-8 z-20 w-12 h-12 items-center justify-center
                         text-cream/30 hover:text-cream transition-colors
                         rounded-full hover:bg-white/5"
              aria-label="Previous photo"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); onNext(); }}
              className="hidden md:flex absolute right-4 lg:right-8 z-20 w-12 h-12 items-center justify-center
                         text-cream/30 hover:text-cream transition-colors
                         rounded-full hover:bg-white/5"
              aria-label="Next photo"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>

            {/* Image */}
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1, x: swipeOffset }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-w-full max-h-full p-1.5 sm:p-2 bg-white/95 rounded-sm shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={img(photo.src)}
                alt={photo.alt}
                width={1200}
                height={800}
                className="max-w-[88vw] sm:max-w-[85vw] md:max-w-[75vw] max-h-[70vh] sm:max-h-[78vh] w-auto h-auto object-contain rounded-[1px]"
                draggable={false}
                priority
              />
            </motion.div>
          </div>

          {/* Mobile bottom nav */}
          <div className="relative z-10 flex md:hidden items-center justify-center gap-6 px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <button
              onClick={(e) => { e.stopPropagation(); onPrev(); }}
              className="w-12 h-12 flex items-center justify-center
                         text-cream/50 active:text-cream transition-colors
                         rounded-full bg-white/[0.06] active:bg-white/10"
              aria-label="Previous photo"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); onNext(); }}
              className="w-12 h-12 flex items-center justify-center
                         text-cream/50 active:text-cream transition-colors
                         rounded-full bg-white/[0.06] active:bg-white/10"
              aria-label="Next photo"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
