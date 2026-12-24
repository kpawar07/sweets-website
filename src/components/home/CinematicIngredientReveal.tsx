import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import {
  CENTRAL_REVEAL_PRODUCT,
  REVEAL_ELEMENTS,
  type RevealElementConfig,
} from '@/data/ingredientReveal';

interface FloatingIngredientProps {
  item: RevealElementConfig;
  progress: MotionValue<number>;
  isMobile: boolean;
}

const FloatingIngredient: React.FC<FloatingIngredientProps> = ({
  item,
  progress,
  isMobile,
}) => {
  const targetX = isMobile ? item.mobileX : item.desktopX;
  const targetY = isMobile ? item.mobileY : item.desktopY;

  const start = item.emergeStart;
  const settled = start + 0.16;
  const convergeStart = 0.78;
  const convergeEnd = 0.93;

  const x = useTransform(progress, [start, settled, convergeStart, convergeEnd], [
    0,
    targetX,
    targetX,
    0,
  ]);
  const y = useTransform(progress, [start, settled, convergeStart, convergeEnd], [
    0,
    targetY,
    targetY,
    0,
  ]);
  const scale = useTransform(progress, [start, settled, convergeStart, convergeEnd], [
    0.35,
    1,
    1,
    0.4,
  ]);
  const rotate = useTransform(progress, [start, settled, convergeStart, convergeEnd], [
    -item.rotate * 1.6,
    item.rotate,
    item.rotate * 0.4,
    0,
  ]);
  const opacity = useTransform(
    progress,
    [start - 0.01, start + 0.08, convergeStart + 0.04, convergeEnd],
    [0, 1, 1, 0],
  );

  const labelOpacity = useTransform(progress, [0.56, 0.64, 0.76, 0.82], [0, 1, 1, 0]);
  const labelY = useTransform(progress, [0.56, 0.65], [8, 0]);

  const labelPositionClass =
    item.labelSide === 'left'
      ? 'right-full mr-4 top-1/2 -translate-y-1/2 text-right hidden lg:flex'
      : 'left-full ml-4 top-1/2 -translate-y-1/2 text-left hidden lg:flex';

  return (
    <motion.div
      style={{ x, y, scale, rotate, opacity }}
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 will-change-transform pointer-events-none"
    >
      <div className="relative">
        {/* Double champagne gold medallion rim */}
        <div
          className={`${item.sizeClass} rounded-full overflow-hidden border-[2.5px] border-[#C49A45] ring-4 ring-[#FFF1DC]/90 bg-[#FFFFFF] p-1 shadow-[0_22px_46px_-14px_rgba(56,40,32,0.36)]`}
        >
          <img
            src={item.image}
            alt={item.alt}
            loading="lazy"
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        {/* Desktop editorial callout */}
        <motion.div
          style={{ opacity: labelOpacity, y: labelY }}
          className={`absolute flex-col whitespace-nowrap ${labelPositionClass}`}
        >
          <span className="font-serif text-[19px] font-semibold text-[#382820] leading-tight">
            {item.label}
          </span>
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#8B2332] mt-0.5">
            {item.note}
          </span>
          <span
            aria-hidden="true"
            className={`h-[1px] w-10 bg-gradient-to-r from-[#C49A45] to-transparent mt-1.5 ${
              item.labelSide === 'left' ? 'self-end rotate-180' : 'self-start'
            }`}
          />
        </motion.div>

        {/* Compact mobile pill label */}
        <motion.span
          style={{ opacity: labelOpacity }}
          className="lg:hidden absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full bg-[#FFFCF6]/95 border border-[#E7C98B] text-[9px] font-medium text-[#382820] shadow-xs"
        >
          {item.label.split(' ').slice(-1)[0]}
        </motion.span>
      </div>
    </motion.div>
  );
};

/**
 * The Art of Sweetness — Luxury hamper scroll-driven showcase with curved gold
 * connector arcs, corner flourishes, and 6 distinct orbiting mithai medallions.
 */
export const CinematicIngredientReveal: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    restDelta: 0.001,
  });

  const centerScale = useTransform(smooth, [0, 0.18, 0.42, 0.72, 0.9, 1], [
    0.94, 1.03, 0.94, 0.91, 1.04, 1.0,
  ]);
  const centerShadowScale = useTransform(smooth, [0, 0.3, 0.65, 0.92], [0.9, 1.04, 0.92, 1.08]);

  const exteriorOpacity = useTransform(smooth, [0, 0.14, 0.32], [1, 1, 0]);
  const exteriorY = useTransform(smooth, [0.14, 0.34], ['0%', '-10%']);
  const exteriorScale = useTransform(smooth, [0, 0.32], [1, 1.07]);

  const hamperClip = useTransform(
    smooth,
    [0.14, 0.34],
    ['inset(10% 10% 10% 10% round 24px)', 'inset(0% 0% 0% 0% round 18px)'],
  );
  const hamperOpacity = useTransform(smooth, [0.12, 0.28], [0, 1]);

  const haloScale = useTransform(smooth, [0.22, 0.68, 0.92], [0.85, 1.1, 0.9]);
  const haloOpacity = useTransform(smooth, [0.18, 0.62, 0.92], [0.3, 0.9, 0.35]);
  const linesOpacity = useTransform(smooth, [0.5, 0.62, 0.77, 0.84], [0, 0.7, 0.7, 0]);
  const captionOpacity = useTransform(smooth, [0.32, 0.46, 0.84, 0.92], [0, 1, 1, 0]);

  const progressScaleX = useTransform(smooth, [0, 1], [0, 1]);

  const s1Opacity = useTransform(smooth, [0, 0.12, 0.18], [1, 1, 0]);
  const s2Opacity = useTransform(smooth, [0.16, 0.22, 0.32, 0.38], [0, 1, 1, 0]);
  const s3Opacity = useTransform(smooth, [0.36, 0.43, 0.56, 0.61], [0, 1, 1, 0]);
  const s4Opacity = useTransform(smooth, [0.59, 0.65, 0.77, 0.82], [0, 1, 1, 0]);
  const s5Opacity = useTransform(smooth, [0.8, 0.85, 0.92, 0.95], [0, 1, 1, 0]);
  const s6Opacity = useTransform(smooth, [0.93, 0.97, 1], [0, 1, 1]);
  const s6Y = useTransform(smooth, [0.93, 0.99], [14, 0]);

  const scrollToCollections = () => {
    document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (prefersReducedMotion) {
    return (
      <section
        id="art-of-sweetness"
        className="py-16 sm:py-24 bg-warm-cream border-b border-[#EDE2D2]"
      >
        <div className="site-container text-center space-y-8">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs uppercase tracking-[0.26em] text-[#8B2332] font-semibold">
              The Art of Sweetness
            </p>
            <h2
              className="font-serif font-semibold text-[#382820] mt-3 leading-tight"
              style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)' }}
            >
              Beautiful Ingredients. Timeless Flavours.
            </h2>
          </div>
          <div className="max-w-xl mx-auto rounded-3xl overflow-hidden border-2 border-[#C49A45] bg-[#FFFFFF] p-2.5 shadow-xl">
            <img
              src={CENTRAL_REVEAL_PRODUCT.image}
              alt={CENTRAL_REVEAL_PRODUCT.alt}
              className="w-full aspect-[4/3] object-cover rounded-2xl"
            />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 max-w-5xl mx-auto pt-2">
            {REVEAL_ELEMENTS.map((el) => (
              <div key={el.id} className="flex flex-col items-center">
                <img
                  src={el.image}
                  alt={el.alt}
                  className="w-24 h-24 rounded-full object-cover border-2 border-[#C49A45] shadow-md"
                />
                <span className="font-serif text-base font-semibold text-[#382820] mt-2.5">
                  {el.label}
                </span>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={scrollToCollections}
            className="inline-flex items-center gap-2 min-h-[48px] px-8 rounded-full bg-[#8B2332] text-[#FFFCF6] text-sm font-medium cursor-pointer"
          >
            <span>Explore Our Collections</span>
            <ArrowRight className="w-4 h-4 text-[#E7C98B]" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      id="art-of-sweetness"
      ref={containerRef}
      aria-label="The Art of Sweetness interactive hamper reveal"
      className="relative h-[280vh] md:h-[340vh] border-b border-[#EDE2D2]"
      style={{
        background:
          'radial-gradient(ellipse 72% 58% at 50% 52%, #FCEFD4 0%, #FFFCF6 64%, #FFF6E6 100%)',
      }}
    >
      <div className="sticky top-[72px] lg:top-[80px] h-[calc(100svh-72px)] lg:h-[calc(100svh-80px)] min-h-[600px] flex flex-col justify-between py-7 sm:py-9 overflow-hidden">
        {/* Top Editorial Title — Full Width, Zero Overlap */}
        <div className="site-container w-full relative z-30 flex flex-col items-center text-center gap-3 shrink-0">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFFFF]/92 border border-[#E7C98B] text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#8B2332] font-medium shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#C49A45]" aria-hidden="true" />
            <span>The Art of Sweetness</span>
          </div>

          <div className="relative w-full max-w-5xl h-[54px] sm:h-[64px] flex items-center justify-center">
            <motion.h2
              style={{ opacity: s1Opacity, fontSize: 'clamp(1.75rem, 3.6vw, 3.1rem)' }}
              className="absolute inset-x-0 font-serif font-semibold text-[#382820] leading-[1.12] px-2 text-center"
            >
              Every Sweet Has a Story.
            </motion.h2>
            <motion.h2
              style={{ opacity: s2Opacity, fontSize: 'clamp(1.75rem, 3.6vw, 3.1rem)' }}
              className="absolute inset-x-0 font-serif font-semibold text-[#382820] leading-[1.12] px-2 text-center"
            >
              Open a World of <span className="italic text-[#8B2332]">Elegance.</span>
            </motion.h2>
            <motion.h2
              style={{ opacity: s3Opacity, fontSize: 'clamp(1.75rem, 3.6vw, 3.1rem)' }}
              className="absolute inset-x-0 font-serif font-semibold text-[#382820] leading-[1.12] px-2 text-center"
            >
              Discover What Makes It Special.
            </motion.h2>
            <motion.h2
              style={{ opacity: s4Opacity, fontSize: 'clamp(1.75rem, 3.6vw, 3.1rem)' }}
              className="absolute inset-x-0 font-serif font-semibold text-[#382820] leading-[1.12] px-2 text-center"
            >
              Beautiful Ingredients.{' '}
              <span className="italic text-[#8B2332]">Timeless Flavours.</span>
            </motion.h2>
            <motion.h2
              style={{ opacity: s5Opacity, fontSize: 'clamp(1.75rem, 3.6vw, 3.1rem)' }}
              className="absolute inset-x-0 font-serif font-semibold text-[#382820] leading-[1.12] px-2 text-center"
            >
              Many Flavours. One Beautiful Creation.
            </motion.h2>
            <motion.h2
              style={{ opacity: s6Opacity, fontSize: 'clamp(1.75rem, 3.6vw, 3.1rem)' }}
              className="absolute inset-x-0 font-serif font-semibold text-[#382820] leading-[1.12] px-2 text-center"
            >
              Tradition, <span className="italic text-[#8B2332]">Crafted to Perfection.</span>
            </motion.h2>
          </div>
        </div>

        {/* Central Stage */}
        <div className="relative flex-1 flex items-center justify-center w-full px-4 my-1">
          {/* Layered champagne gold ornamental halo rings */}
          <motion.div
            aria-hidden="true"
            style={{ scale: haloScale, opacity: haloOpacity }}
            className="pointer-events-none absolute w-[min(620px,88vw)] h-[min(620px,88vw)] rounded-full border border-[#C49A45]/30"
          />
          <motion.div
            aria-hidden="true"
            style={{ scale: haloScale, opacity: haloOpacity }}
            className="pointer-events-none absolute w-[min(860px,96vw)] h-[min(860px,96vw)] rounded-full border border-dashed border-[#C49A45]/35"
          />

          {/* Delicate curved gold SVG connector arcs linking hamper to 6 medallions */}
          <motion.svg
            aria-hidden="true"
            style={{ opacity: linesOpacity }}
            viewBox="0 0 1000 440"
            className="hidden lg:block pointer-events-none absolute w-[960px] h-[440px] z-[5]"
            fill="none"
          >
            <path d="M295 160 Q 210 100 105 84" stroke="#C49A45" strokeWidth="1.2" strokeDasharray="4 4" />
            <path d="M275 220 Q 170 220 65 220" stroke="#C49A45" strokeWidth="1.2" strokeDasharray="4 4" />
            <path d="M295 280 Q 210 340 105 356" stroke="#C49A45" strokeWidth="1.2" strokeDasharray="4 4" />
            <path d="M705 160 Q 790 100 895 84" stroke="#C49A45" strokeWidth="1.2" strokeDasharray="4 4" />
            <path d="M725 220 Q 830 220 935 220" stroke="#C49A45" strokeWidth="1.2" strokeDasharray="4 4" />
            <path d="M705 280 Q 790 340 895 356" stroke="#C49A45" strokeWidth="1.2" strokeDasharray="4 4" />
          </motion.svg>

          {/* Luxury Framed Hamper Centerpiece with Gold Corner Flourishes */}
          <div className="relative z-10 w-[min(280px,68vw)] sm:w-[min(420px,50vw)] lg:w-[500px]">
            {/* Corner ornaments */}
            <span aria-hidden="true" className="hidden sm:block absolute -top-2.5 -left-2.5 w-7 h-7 border-t-2 border-l-2 border-[#C49A45] rounded-tl-xl pointer-events-none" />
            <span aria-hidden="true" className="hidden sm:block absolute -top-2.5 -right-2.5 w-7 h-7 border-t-2 border-r-2 border-[#C49A45] rounded-tr-xl pointer-events-none" />
            <span aria-hidden="true" className="hidden sm:block absolute -bottom-2.5 -left-2.5 w-7 h-7 border-b-2 border-l-2 border-[#C49A45] rounded-bl-xl pointer-events-none" />
            <span aria-hidden="true" className="hidden sm:block absolute -bottom-2.5 -right-2.5 w-7 h-7 border-b-2 border-r-2 border-[#C49A45] rounded-br-xl pointer-events-none" />

            <motion.div
              aria-hidden="true"
              style={{ scaleX: centerShadowScale }}
              className="absolute -bottom-6 left-[6%] right-[6%] h-9 rounded-[100%] bg-[#382820]/24 blur-2xl pointer-events-none"
            />

            <motion.div
              style={{ scale: centerScale }}
              className="relative aspect-[16/10.5] rounded-[24px] overflow-hidden border-[3px] border-[#E7C98B] bg-[#FFFFFF] p-2 shadow-[0_32px_80px_-28px_rgba(56,40,32,0.36)] will-change-transform"
            >
              <div className="relative w-full h-full rounded-[16px] overflow-hidden bg-[#FFF1DC]">
                {/* Revealed Festive Hamper */}
                <motion.div
                  style={{ opacity: hamperOpacity, clipPath: hamperClip }}
                  className="absolute inset-0 will-change-transform"
                >
                  <img
                    src={CENTRAL_REVEAL_PRODUCT.image}
                    alt={CENTRAL_REVEAL_PRODUCT.alt}
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Opening Dry Fruit Mithai Showcase */}
                <motion.div
                  style={{ opacity: exteriorOpacity, y: exteriorY, scale: exteriorScale }}
                  className="absolute inset-0 will-change-transform"
                >
                  <img
                    src={CENTRAL_REVEAL_PRODUCT.exteriorImage}
                    alt="Mahalaxmi Sweets assorted dry fruit mithai hamper"
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Tasteful centerpiece badge beneath hamper */}
            <motion.div
              style={{ opacity: captionOpacity }}
              className="hidden sm:flex justify-center mt-4"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#FFFFFF]/92 border border-[#E7C98B] text-[11px] font-medium tracking-[0.16em] uppercase text-[#382820] shadow-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B2332]" />
                {CENTRAL_REVEAL_PRODUCT.title}
              </span>
            </motion.div>
          </div>

          {/* Six Distinct Orbiting Medallions */}
          {REVEAL_ELEMENTS.map((item) => (
            <FloatingIngredient
              key={item.id}
              item={item}
              progress={smooth}
              isMobile={isMobile}
            />
          ))}
        </div>

        {/* Bottom Progress & Seamless Scene 6 CTA */}
        <div className="site-container w-full relative z-30 flex flex-col items-center gap-2.5 min-h-[72px] justify-end">
          <motion.div style={{ opacity: s6Opacity, y: s6Y }} className="flex flex-col items-center">
            <button
              type="button"
              onClick={scrollToCollections}
              className="inline-flex items-center gap-2 min-h-[48px] px-8 rounded-full bg-[#8B2332] text-[#FFFCF6] text-sm font-medium tracking-wide hover:bg-[#6E1B27] transition-colors shadow-md cursor-pointer"
            >
              <span>Explore Our Collections</span>
              <ArrowRight className="w-4 h-4 text-[#E7C98B]" />
            </button>
          </motion.div>

          <div className="w-48 sm:w-64 h-[2.5px] bg-[#E7C98B]/45 rounded-full overflow-hidden">
            <motion.div
              style={{ scaleX: progressScaleX, transformOrigin: 'left center' }}
              className="h-full bg-[#8B2332]"
            />
          </div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#78675B]">
            Scroll to explore the craft
          </p>
        </div>
      </div>
    </section>
  );
};
