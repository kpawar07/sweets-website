import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SeoMeta } from '@/components/common/SeoMeta';
import { MithaiImage } from '@/components/common/MithaiImage';
import { ProductDetailModal } from '@/components/home/ProductDetailModal';
import { SHOWCASE_ITEMS, SWEET_COLLECTIONS } from '@/data/collections';
import type { EnquiryType, ShowcaseItem } from '@/types';

export const CollectionPage: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem | null>(null);

  const collection = SWEET_COLLECTIONS.find((c) => c.slug === slug);
  const items = collection
    ? SHOWCASE_ITEMS.filter((i) => i.collection === collection.slug)
    : [];

  const handleEnquire = (_type: EnquiryType) => {
    navigate('/');
    window.setTimeout(() => {
      document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  if (!collection) {
    return (
      <div className="pt-32 pb-20 site-container text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#382820]">Collection Not Found</h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-[#8B2332] text-[#FFFCF6] text-xs font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoMeta
        title={`${collection.name} | Mahalaxmi Sweets`}
        description={collection.description}
        canonicalPath={`/collection/${collection.slug}`}
      />

      <section className="pt-28 sm:pt-32 pb-12 bg-warm-cream border-b border-[#EDE2D2]">
        <div className="site-container">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8B2332] hover:underline mb-5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Showcase
          </Link>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#8B2332] font-medium">
                {collection.tagline}
              </p>
              <h1
                className="font-serif font-semibold text-[#382820]"
                style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.3rem)' }}
              >
                {collection.name}
              </h1>
              <p className="text-sm sm:text-base text-[#78675B] max-w-xl leading-relaxed">
                {collection.description}
              </p>
            </div>
            <div className="md:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#E7C98B]/70 bg-[#FFFFFF] p-2 max-w-sm md:ml-auto">
                <MithaiImage
                  src={collection.image}
                  alt={collection.imageAlt}
                  className="w-full aspect-[4/3] object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="site-container py-14 sm:py-18">
        {items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col bg-[#FFFFFF] border border-[#EDE2D2] hover:border-[#C49A45] rounded-2xl overflow-hidden transition-shadow hover:shadow-md"
              >
                <div className="aspect-[4/3] bg-[#FFF1DC]/55 overflow-hidden">
                  <MithaiImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h2 className="font-serif text-2xl font-semibold text-[#382820]">{item.name}</h2>
                  <p className="text-sm text-[#78675B] mt-2 leading-relaxed flex-1">
                    {item.shortDescription}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#8B2332] hover:underline self-start cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="text-center max-w-lg mx-auto py-12 bg-[#FFF1DC]/45 border border-[#EDE2D2] rounded-2xl px-6">
            <h2 className="font-serif text-2xl font-semibold text-[#382820]">
              Explore More Assortments
            </h2>
            <p className="text-sm text-[#78675B] mt-2 leading-relaxed">
              Send an optional enquiry to ask about our seasonal selections in this collection.
            </p>
            <button
              type="button"
              onClick={() => handleEnquire('Product Enquiry')}
              className="mt-6 inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-[#8B2332] text-[#FFFCF6] text-xs font-medium cursor-pointer"
            >
              Enquire Now
              <ArrowRight className="w-3.5 h-3.5 text-[#E7C98B]" />
            </button>
          </div>
        )}
      </section>

      <ProductDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onEnquire={handleEnquire}
      />
    </>
  );
};
