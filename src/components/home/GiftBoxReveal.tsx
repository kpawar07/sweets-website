import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

/**
 * Unbox the Sweetness — Immersive scroll-controlled gift box photographic reveal.
 *
 * Uses existing local WebP photography (no heavy WebGL/Three.js/video):
 *   - Exterior/presentation layer: /images/gifting/diwali-gifting-boxs.webp
 *   - Revealed hamper interior:    /images/gifting/gift-hamper.webp
 *   - Close-up sweets focus:       /images/categories/mix-milk-sweets.webp
 *
 * Scroll progression:
 *   0–20%:  Stage 1 — The First Impression
 *   20–40%: Stage 2 — The Anticipation & focus
 *   40–65%: Stage 3 — The Unboxing (layered photographic clip-path + lid lift)
 *   65–85%: Stage 4 — The Product Reveal (cinematic zoom into sweets)
 *   85–100%: Stage 5 — Seamless transition into collections
 */
export const GiftBoxReveal: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  // Visual transforms mapped to GPU-friendly properties only
  const outerScale = useTransform(smooth, [0, 0.35, 0.62], [0.92, 1.02, 1.08]);
  const outerY = useTransform(smooth, [0, 0.38, 0.65], [16, 0, -28]);
  const outerOpacity = useTransform(smooth, [0, 0.42, 0.64], [1, 1, 0]);
  const lidLiftY = useTransform(smooth, [0.36, 0.64], ['0%', '-18%']);

  // Photographic reveal mask from center outward simulating unboxing
  const innerClip = useTransform(
    smooth,
    [0.34, 0.62],
    ['inset(14% 12% 14% 12% round 20px)', 'inset(0% 0% 0% 0% round 16px)'],
  );
  const innerOpacity = useTransform(smooth, [0.32, 0.56, 0.86], [0, 1, 1]);
  const innerScale = useTransform(smooth, [0.34, 0.68, 0.92], [1.08, 1.0, 1.04]);

  // Final sweets close-up sheen layer
  const sweetsOpacity = useTransform(smooth, [0.64, 0.82, 1], [0, 0.95, 1]);
  const sweetsScale = useTransform(smooth, [0.62, 0.95], [1.06, 1.0]);

  // Subtle gold ornament ring & ambient shadow
  const ornamentOpacity = useTransform(smooth, [0.16, 0.42, 0.72], [0.25, 0.9, 0.4]);
  const ornamentScale = useTransform(smooth, [0.16, 0.65], [0.94, 1.06]);
  const shadowScale = useTransform(smooth, [0, 0.45, 0.8], [0.85, 1.02, 0.95]);
  const progressBarScaleX = useTransform(smooth, [0, 1], [0, 1]);

  // Staged narrative captions
  const stage1Opacity = useTransform(smooth, [0, 0.08, 0.19, 0.26], [1, 1, 1, 0]);
  const stage1Y = useTransform(smooth, [0, 0.26], [0, -16]);

  const stage2Opacity = useTransform(smooth, [0.2, 0.28, 0.39, 0.46], [0, 1, 1, 0]);
  const stage2Y = useTransform(smooth, [0.2, 0.3, 0.46], [18, 0, -16]);

  const stage3Opacity = useTransform(smooth, [0.42, 0.5, 0.62, 0.69], [0, 1, 1, 0]);
  const stage3Y = useTransform(smooth, [0.42, 0.52, 0.69], [18, 0, -16]);

  const stage4Opacity = useTransform(smooth, [0.65, 0.73, 0.84, 0.9], [0, 1, 1, 0]);
  const stage4Y = useTransform(smooth, [0.65, 0.75, 0.9], [18, 0, -14]);

  const stage5Opacity = useTransform(smooth, [0.86, 0.93, 1], [0, 1, 1]);
  const stage5Y = useTransform(smooth, [0.86, 0.95], [16, 0]);

  const scrollToCollections = () => {
    document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Graceful static alternative for prefers-reduced-motion
  if (prefersReducedMotion) {
    return (
      <section
        id="unbox"
        aria-label="Unbox the Sweetness showcase"
        className="py-16 sm:py-24 bg-[#FFF1DC]/55 border-b border-[#EDE2D2]"
      >
        <div className="site-container space-y-8 text-center">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#8B2332] font-medium">
              Unbox the Sweetness
            </p>
            <h2
              className="font-serif font-semibold text-[#382820] mt-2"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
            >
              Some Moments Deserve Something Extraordinary.
            </h2>
            <p className="text-sm sm:text-base text-[#78675B] mt-3 max-w-xl mx-auto leading-relaxed">
              Beautifully presented gift boxes opening to reveal traditional Indian mithai crafted
              for unforgettable celebrations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <img
              src="/images/gifting/diwali-gifting-boxs.webp"
              alt="Curated gift box exterior from Mahalaxmi Sweets"
              className="w-full aspect-[4/3] object-cover rounded-2xl border border-[#E7C98B]/70 shadow-md"
            />
            <img
              src="/images/gifting/gift-hamper.webp"
              alt="Assorted traditional sweets inside a festive hamper"
              className="w-full aspect-[4/3] object-cover rounded-2xl border border-[#E7C98B]/70 shadow-md"
            />
          </div>
          <button
            type="button"
            onClick={scrollToCollections}
            className="inline-flex items-center gap-2 min-h-[46px] px-7 rounded-full bg-[#8B2332] text-[#FFFCF6] text-xs font-medium tracking-wide hover:bg-[#6E1B27] transition-colors cursor-pointer"
          >
            <span>Explore Collection</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#E7C98B]" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      id="unbox"
      ref={containerRef}
      aria-label="Unbox the Sweetness interactive scroll story"
      className="relative h-[240vh] md:h-[290vh] bg-gradient-to-b from-[#FFFCF6] via-[#FFF1DC]/65 to-[#FFF1DC] border-b border-[#EDE2D2]"
    >
      <div className="sticky top-[72px] lg:top-[80px] h-[calc(100svh-72px)] lg:h-[calc(100svh-80px)] min-h-[540px] flex flex-col justify-center overflow-hidden">
        {/* Subtle champagne gold ornamental backdrop ring */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: ornamentOpacity, scale: ornamentScale }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(640px,88vw)] h-[min(640px,88vw)] rounded-full border border-[#C49A45]/25"
        />
        <motion.div
          aria-hidden="true"
          style={{ opacity: ornamentOpacity }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(760px,96vw)] h-[min(760px,96vw)] rounded-full border border-dashed border-[#E7C98B]/30"
        />

        <div className="site-container relative z-10 w-full flex flex-col items-center">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#8B2332] font-medium mb-3">
            <Sparkles className="w-3 h-3 text-[#C49A45]" aria-hidden="true" />
            <span>Unbox the Sweetness</span>
          </div>

          {/* Staged Headlines (overlapping neatly with opacity transitions) */}
          <div className="relative w-full max-w-2xl min-h-[96px] sm:min-h-[112px] flex items-center justify-center text-center mb-4 sm:mb-6">
            <motion.div style={{ opacity: stage1Opacity, y: stage1Y }} className="absolute inset-x-0">
              <h2
                className="font-serif font-semibold text-[#382820] leading-[1.08]"
                style={{ fontSize: 'clamp(1.75rem, 3.8vw, 3rem)' }}
              >
                Some Moments Deserve Something Extraordinary.
              </h2>
            </motion.div>

            <motion.div style={{ opacity: stage2Opacity, y: stage2Y }} className="absolute inset-x-0">
              <h2
                className="font-serif font-semibold text-[#382820] leading-[1.08]"
                style={{ fontSize: 'clamp(1.75rem, 3.8vw, 3rem)' }}
              >
                Beautifully Presented.{' '}
                <span className="italic text-[#8B2332]">Thoughtfully Crafted.</span>
              </h2>
            </motion.div>

            <motion.div style={{ opacity: stage3Opacity, y: stage3Y }} className="absolute inset-x-0">
              <h2
                className="font-serif font-semibold text-[#382820] leading-[1.08]"
                style={{ fontSize: 'clamp(1.75rem, 3.8vw, 3rem)' }}
              >
                Open a Box of Happiness.
              </h2>
            </motion.div>

            <motion.div style={{ opacity: stage4Opacity, y: stage4Y }} className="absolute inset-x-0">
              <h2
                className="font-serif font-semibold text-[#382820] leading-[1.08]"
                style={{ fontSize: 'clamp(1.75rem, 3.8vw, 3rem)' }}
              >
                Tradition in <span className="italic text-[#8B2332]">Every Bite.</span>
              </h2>
            </motion.div>

            <motion.div style={{ opacity: stage5Opacity, y: stage5Y }} className="absolute inset-x-0">
              <h2
                className="font-serif font-semibold text-[#382820] leading-[1.08]"
                style={{ fontSize: 'clamp(1.75rem, 3.8vw, 3rem)' }}
              >
                Discover Our Sweet Collection
              </h2>
            </motion.div>
          </div>

          {/* Photographic Reveal Stage */}
          <div className="relative w-full max-w-[780px] aspect-[16/10] sm:aspect-[16/9.4]">
            {/* Realistic ambient ground shadow */}
            <motion.div
              aria-hidden="true"
              style={{ scaleX: shadowScale }}
              className="absolute -bottom-5 left-[10%] right-[10%] h-7 rounded-[100%] bg-[#382820]/18 blur-xl pointer-events-none"
            />

            <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#E7C98B]/80 bg-[#FFFFFF] p-1.5 sm:p-2 shadow-[0_28px_70px_-30px_rgba(56,40,32,0.3)]">
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#FFF1DC]">
                {/* Layer 1: Exterior gift box / packaging (lifts & fades cleanly) */}
                <motion.div
                  style={{ scale: outerScale, y: outerY, opacity: outerOpacity }}
                  className="absolute inset-0 will-change-transform"
                >
                  <motion.img
                    style={{ y: lidLiftY }}
                    src="/images/gifting/diwali-gifting-boxs.webp"
                    alt="Mahalaxmi Sweets ornate festive gift box"
                    loading="eager"
                    className="w-full h-full object-cover will-change-transform"
                  />
                </motion.div>

                {/* Layer 2: Open hamper reveal via smooth clip-path expansion */}
                <motion.div
                  style={{
                    opacity: innerOpacity,
                    clipPath: innerClip,
                    scale: innerScale,
                  }}
                  className="absolute inset-0 will-change-transform"
                >
                  <img
                    src="/images/gifting/gift-hamper.webp"
                    alt="Assorted sweets revealed inside the gift hamper"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Layer 3: Intimate sweets close-up for Stage 4 & 5 */}
                <motion.div
                  style={{ opacity: sweetsOpacity, scale: sweetsScale }}
                  className="absolute inset-0 will-change-transform"
                >
                  <img
                    src="/images/categories/mix-milk-sweets.webp"
                    alt="Close-up assortment of traditional Indian mithai"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#382820]/30 via-transparent to-transparent" />
                </motion.div>
              </div>
            </div>
          </div>

          {/* Bottom scroll cue & seamless Stage 5 CTA */}
          <div className="mt-6 sm:mt-8 flex flex-col items-center gap-3 min-h-[54px]">
            <motion.div style={{ opacity: stage5Opacity, y: stage5Y }}>
              <button
                type="button"
                onClick={scrollToCollections}
                className="inline-flex items-center gap-2 min-h-[44px] px-7 rounded-full bg-[#8B2332] text-[#FFFCF6] text-xs font-medium tracking-wide hover:bg-[#6E1B27] transition-colors shadow-sm cursor-pointer"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E7C98B]" />
              </button>
            </motion.div>

            {/* Minimal scroll progress hairline */}
            <div className="w-40 sm:w-52 h-[2px] bg-[#E7C98B]/45 rounded-full overflow-hidden">
              <motion.div
                style={{ scaleX: progressBarScaleX, transformOrigin: 'left center' }}
                className="h-full bg-[#8B2332]"
              />
            </div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#78675B]">
              Scroll to reveal
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
