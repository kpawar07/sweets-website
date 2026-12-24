import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SeoMeta } from '@/components/common/SeoMeta';
import { SectionHeading } from '@/components/common/SectionHeading';
import { MithaiImage } from '@/components/common/MithaiImage';
import { CinematicIngredientReveal } from '@/components/home/CinematicIngredientReveal';
import { GalleryLightbox } from '@/components/home/GalleryLightbox';
import { ProductDetailModal } from '@/components/home/ProductDetailModal';
import { ContactSection } from '@/components/home/ContactSection';
import {
  GALLERY_ITEMS,
  GIFTING_HIGHLIGHTS,
  HERO_FEATURE_IMAGE,
  SHOWCASE_ITEMS,
  SWEET_COLLECTIONS,
} from '@/data/collections';
import { SITE_CONFIG } from '@/config/site';
import type { CollectionSlug, EnquiryType, ShowcaseItem } from '@/types';

const FILTER_TABS: Array<{ key: 'all' | CollectionSlug; label: string }> = [
  { key: 'all', label: 'All Signature' },
  { key: 'kaju-katri', label: 'Kaju Sweets' },
  { key: 'dryfruit-sweets', label: 'Dry Fruit' },
  { key: 'milk-sweets', label: 'Milk Sweets' },
  { key: 'pedas', label: 'Pedas' },
  { key: 'bengali-sweets', label: 'Bengali' },
  { key: 'laddu', label: 'Laddus' },
  { key: 'namkeen-farsan', label: 'Namkeen' },
  { key: 'gifting', label: 'Gifting' },
];

export const HomePage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | CollectionSlug>('all');
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('General Enquiry');

  const featuredCollections = SWEET_COLLECTIONS.filter((c) => c.featured);

  const visibleItems = useMemo(() => {
    if (activeFilter === 'all') return SHOWCASE_ITEMS.filter((i) => i.isSignature);
    return SHOWCASE_ITEMS.filter((i) => i.collection === activeFilter);
  }, [activeFilter]);

  const jumpToEnquire = (type: EnquiryType) => {
    setEnquiryType(type);
    document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SeoMeta
        title={SITE_CONFIG.siteTitle}
        description={SITE_CONFIG.metaDescription}
        canonicalPath="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Brand',
          name: SITE_CONFIG.brandName,
          slogan: SITE_CONFIG.tagline,
          description: SITE_CONFIG.metaDescription,
        }}
      />

      {/* 1. CINEMATIC EDITORIAL HERO */}
      <section
        id="home"
        className="relative pt-[84px] lg:pt-[92px] bg-silk-ivory overflow-hidden border-b border-[#EDE2D2]"
      >
        <div className="site-container py-8 sm:py-12 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 text-center lg:text-left order-2 lg:order-1">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF1DC] border border-[#E7C98B]/80 text-[#8B2332] text-xs font-medium uppercase tracking-[0.22em]"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C49A45]" aria-hidden="true" />
                <span>Mahalaxmi Sweets</span>
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="font-serif font-semibold text-[#382820] mt-5 leading-[1.04]"
                style={{ fontSize: 'clamp(2.85rem, 5.8vw, 4.75rem)' }}
              >
                Sweetness,
                <span className="block italic text-[#8B2332] mt-1">Beautifully Crafted.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="mt-5 text-base sm:text-[17px] text-[#78675B] leading-relaxed max-w-md mx-auto lg:mx-0"
              >
                Discover a delightful collection of traditional Indian sweets and thoughtfully
                curated gifts for life’s sweetest moments.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3.5"
              >
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('sweets')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-8 rounded-full bg-[#8B2332] text-[#FFFCF6] text-sm sm:text-[15px] font-medium tracking-wide hover:bg-[#6E1B27] transition-colors shadow-sm cursor-pointer"
                >
                  <span>Explore Our Sweets</span>
                  <ArrowRight className="w-4 h-4 text-[#E7C98B]" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('gifting')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center justify-center min-h-[50px] px-8 rounded-full border border-[#C49A45] bg-[#FFFFFF] text-[#382820] text-sm sm:text-[15px] font-medium hover:bg-[#FFF1DC] transition-colors cursor-pointer"
                >
                  Discover Gifting
                </button>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="mt-7 text-xs uppercase tracking-[0.24em] text-[#78675B]"
              >
                {SITE_CONFIG.tagline}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="lg:col-span-7 order-1 lg:order-2"
            >
              <div className="rounded-[26px] overflow-hidden border border-[#E7C98B]/80 bg-[#FFFFFF] p-2.5 shadow-[0_28px_70px_-30px_rgba(56,40,32,0.25)]">
                <div className="aspect-[16/10] sm:aspect-[16/9.5] rounded-[18px] overflow-hidden bg-[#FFF1DC]">
                  <picture>
                    <source media="(max-width: 640px)" srcSet={HERO_FEATURE_IMAGE.mobile} />
                    <img
                      src={HERO_FEATURE_IMAGE.desktop}
                      alt={HERO_FEATURE_IMAGE.alt}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </picture>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. CINEMATIC SCROLL-DRIVEN PRODUCT & INGREDIENT REVEAL */}
      <CinematicIngredientReveal />

      {/* 3. EXPLORE OUR SWEET COLLECTIONS */}
      <section id="collections" className="py-16 sm:py-24 bg-[#FFFCF6] border-b border-[#EDE2D2]">
        <div className="site-container">
          <SectionHeading
            eyebrow="Our Showroom"
            title="Explore Our Sweet Collections"
            description="Timeless Indian mithai, dry fruit creations, crisp savouries, and curated gifting assortments."
          />

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {featuredCollections.map((col) => (
              <Link
                key={col.slug}
                to={`/collection/${col.slug}`}
                className="group flex flex-col bg-[#FFFFFF] border border-[#EDE2D2] hover:border-[#C49A45] rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_14px_34px_-18px_rgba(56,40,32,0.2)]"
              >
                <div className="p-2.5 pb-0">
                  <div className="arch-frame overflow-hidden aspect-square bg-[#FFF1DC]/55">
                    <MithaiImage
                      src={col.image}
                      alt={col.imageAlt}
                      fallbackLabel={col.name}
                      className="w-full h-full object-cover arch-frame transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="p-4 text-center flex-1 flex flex-col">
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#382820] group-hover:text-[#8B2332] transition-colors">
                    {col.shortName}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#78675B] mt-1 leading-relaxed flex-1">
                    {col.tagline}
                  </p>
                  <span className="mt-3 inline-flex items-center justify-center gap-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#8B2332]">
                    Explore <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE SWEETS (PRODUCT SHOWCASE — NO PRICING OR CART) */}
      <section id="sweets" className="py-16 sm:py-24 bg-editorial-jaali border-b border-[#EDE2D2]">
        <div className="site-container">
          <SectionHeading
            eyebrow="Curated Catalogue"
            title="Our Signature Sweets"
            description="Browse our signature confections by category and discover tasting notes and occasions."
          />

          <div
            className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 justify-start lg:justify-center"
            role="tablist"
            aria-label="Filter signature sweets"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`shrink-0 min-h-[40px] px-4 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#8B2332] text-[#FFFCF6] border-[#8B2332]'
                      : 'bg-[#FFFFFF] text-[#382820] border-[#EDE2D2] hover:border-[#C49A45] hover:text-[#8B2332]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <motion.div
            layout
            className="mt-9 grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {visibleItems.map((item) => (
                <motion.article
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.24 }}
                  className="group flex flex-col bg-[#FFFFFF] border border-[#EDE2D2] hover:border-[#C49A45] rounded-2xl overflow-hidden transition-shadow duration-300 hover:shadow-[0_14px_34px_-18px_rgba(56,40,32,0.18)]"
                >
                  <div className="aspect-[4/3] bg-[#FFF1DC]/55 overflow-hidden">
                    <MithaiImage
                      src={item.image}
                      alt={item.imageAlt}
                      fallbackLabel={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#8B2332] font-medium">
                      {item.collectionLabel}
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#382820] mt-1 leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#78675B] mt-2 leading-relaxed flex-1">
                      {item.shortDescription}
                    </p>
                    <div className="mt-4 pt-3 border-t border-[#F4ECDE] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8B2332] hover:text-[#6E1B27] cursor-pointer"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          jumpToEnquire(
                            item.collection === 'gifting' ? 'Festive Gifting' : 'Product Enquiry',
                          )
                        }
                        className="text-xs font-medium text-[#78675B] hover:text-[#382820] underline underline-offset-4 cursor-pointer"
                      >
                        Enquire
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 5. PREMIUM PRODUCT STORYTELLING (EDITORIAL ALTERNATING) */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF] border-b border-[#EDE2D2]">
        <div className="site-container space-y-16 sm:space-y-22">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center"
          >
            <div className="arch-frame overflow-hidden border border-[#E7C98B]/75 bg-[#FFF1DC]/40 p-2 max-w-lg mx-auto w-full">
              <MithaiImage
                src="/images/categories/kaju-katri.webp"
                alt="Silky diamond-cut Kaju Katri"
                className="w-full aspect-[4/3] object-cover arch-frame"
              />
            </div>
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#8B2332] font-medium">
                Signature Craft
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#382820] leading-tight">
                Delicate Texture. Timeless Elegance.
              </h2>
              <p className="text-sm sm:text-[15px] text-[#78675B] leading-relaxed">
                From the quiet sheen of diamond-cut Kaju Katri to the comforting warmth of slow-set
                milk sweets and golden laddus, every confection is presented to celebrate Indian
                craftsmanship and warmth.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center"
          >
            <div className="space-y-4 order-2 lg:order-1">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#8B2332] font-medium">
                Abundant Gifting
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#382820] leading-tight">
                Curated for Life’s Brightest Celebrations
              </h2>
              <p className="text-sm sm:text-[15px] text-[#78675B] leading-relaxed">
                Pair rich dry fruit sweets, aromatic savouries, and classic mithai inside refined
                gifting assortments suited for weddings, festivals, and gracious hospitality.
              </p>
              <button
                type="button"
                onClick={() => jumpToEnquire('Festive Gifting')}
                className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full border border-[#C49A45] text-[#382820] text-xs font-medium hover:bg-[#FFF1DC] transition-colors cursor-pointer"
              >
                <span>Enquire About Gifting</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#8B2332]" />
              </button>
            </div>
            <div className="rounded-2xl overflow-hidden border border-[#E7C98B]/75 bg-[#FFF1DC]/40 p-2 order-1 lg:order-2 max-w-lg mx-auto w-full">
              <MithaiImage
                src="/images/categories/dryfruit-sweets.webp"
                alt="Assorted dry fruit mithai presentation"
                className="w-full aspect-[4/3] object-cover rounded-xl"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 6. GIFTING COLLECTIONS */}
      <section id="gifting" className="py-16 sm:py-24 bg-warm-cream border-b border-[#EDE2D2]">
        <div className="site-container">
          <SectionHeading
            eyebrow="Gifting Collections"
            title="Beautiful Gifts. Sweeter Celebrations."
            description="Thoughtful gifting assortments tailored for weddings, seasonal festivals, corporate appreciation, and family gatherings."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {GIFTING_HIGHLIGHTS.map((gift) => (
              <article
                key={gift.id}
                className="group grid grid-cols-1 sm:grid-cols-12 bg-[#FFFFFF] border border-[#E7C98B]/60 rounded-2xl overflow-hidden shadow-xs"
              >
                <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#FFF1DC]/60">
                  <MithaiImage
                    src={gift.image}
                    alt={gift.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-center">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#8B2332] font-medium">
                    {gift.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#382820] mt-1">
                    {gift.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#78675B] mt-2 leading-relaxed">
                    {gift.description}
                  </p>
                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => jumpToEnquire(gift.enquiryType)}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-5 rounded-full bg-[#8B2332] text-[#FFFCF6] text-xs font-medium hover:bg-[#6E1B27] transition-colors cursor-pointer"
                    >
                      <span>Enquire About Gifting</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#E7C98B]" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INTERACTIVE PRODUCT PHOTOGRAPHY GALLERY */}
      <section id="gallery" className="py-16 sm:py-24 bg-[#FFFCF6]">
        <div className="site-container">
          <SectionHeading
            eyebrow="Gallery"
            title="A Glimpse of Sweetness"
            description="Explore close-up mithai textures, festive gifting boxes, and signature assortments. Select any image to view full-screen."
          />

          <div className="mt-11 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-square rounded-2xl overflow-hidden border border-[#EDE2D2] bg-[#FFF1DC]/40 text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#C49A45]"
                aria-label={`View ${item.title}`}
              >
                <MithaiImage
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#382820]/75 via-[#382820]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#E7C98B]">
                    {item.category}
                  </span>
                  <span className="font-serif text-lg font-semibold text-[#FFFCF6] leading-tight">
                    {item.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. OPTIONAL SUPABASE ENQUIRY SECTION */}
      <ContactSection selectedEnquiryType={enquiryType} />

      <ProductDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onEnquire={jumpToEnquire}
      />
      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </>
  );
};
