import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '@/types';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  const current = activeIndex !== null ? items[activeIndex] : null;

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            if (delta < -45) onChangeIndex((activeIndex + 1) % items.length);
            if (delta > 45) onChangeIndex((activeIndex - 1 + items.length) % items.length);
            touchStartX.current = null;
          }}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#382820]/88 backdrop-blur-sm"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery lightbox"
            className="fixed top-4 right-4 z-50 w-11 h-11 rounded-full bg-[#FFFCF6] text-[#382820] hover:text-[#8B2332] inline-flex items-center justify-center shadow-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous photograph"
            className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 w-11 h-11 rounded-full bg-[#FFFCF6]/95 text-[#382820] hover:bg-[#FFF1DC] inline-flex items-center justify-center shadow-lg cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Next photograph"
            className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 w-11 h-11 rounded-full bg-[#FFFCF6]/95 text-[#382820] hover:bg-[#FFF1DC] inline-flex items-center justify-center shadow-lg cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <motion.figure
            key={current.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 max-w-4xl w-full bg-[#FFFCF6] rounded-2xl overflow-hidden shadow-2xl border border-[#E7C98B]/60 p-2 sm:p-3"
          >
            <img
              src={current.image}
              alt={current.alt}
              className="w-full max-h-[72vh] object-contain rounded-xl bg-[#FFF1DC]/40"
            />
            <figcaption className="px-3 pt-3 pb-1 flex items-center justify-between gap-4">
              <div>
                <p className="font-serif text-lg sm:text-xl font-semibold text-[#382820]">
                  {current.title}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-[#8B2332]">
                  {current.category}
                </p>
              </div>
              <span className="text-xs text-[#78675B]">
                {activeIndex + 1} / {items.length}
              </span>
            </figcaption>
          </motion.figure>
        </div>
      )}
    </AnimatePresence>
  );
};
