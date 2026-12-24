import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/common/BrandLogo';
import { SWEET_COLLECTIONS } from '@/data/collections';
import { SITE_CONFIG } from '@/config/site';

export const Footer: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const goSection = (hash: string) => {
    if (pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FFFCF6] text-[#382820] border-t border-[#EDE2D2]">
      {/* Delicate ornamental gold divider */}
      <div className="site-container pt-10 pb-2" aria-hidden="true">
        <div className="flex items-center justify-center gap-3">
          <span className="h-[1px] flex-1 max-w-[180px] bg-gradient-to-r from-transparent to-[#C49A45]/70" />
          <span className="h-2 w-2 rotate-45 border border-[#C49A45] bg-[#FFF1DC]" />
          <span className="h-[1px] flex-1 max-w-[180px] bg-gradient-to-l from-transparent to-[#C49A45]/70" />
        </div>
      </div>

      <div className="site-container py-12 lg:py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand column */}
        <div className="lg:col-span-5 space-y-4">
          <Link to="/" aria-label="Mahalaxmi Sweets Home">
            <BrandLogo />
          </Link>
          <p className="text-sm text-[#78675B] leading-relaxed max-w-sm">
            A curated digital showroom celebrating traditional Indian mithai, dry fruit delicacies,
            savoury snacks, and gifting assortments crafted for memorable occasions.
          </p>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#8B2332] font-medium">
            {SITE_CONFIG.tagline}
          </p>
        </div>

        {/* Quick Navigation */}
        <div className="lg:col-span-3">
          <h3 className="font-serif text-lg font-semibold text-[#382820] mb-4">Quick Links</h3>
          <ul className="space-y-2.5 text-sm text-[#78675B]">
            {[
              { label: 'Home', hash: 'home' },
              { label: 'The Art of Sweetness', hash: 'art-of-sweetness' },
              { label: 'Collections', hash: 'collections' },
              { label: 'Our Sweets', hash: 'sweets' },
              { label: 'Gifting', hash: 'gifting' },
              { label: 'Gallery', hash: 'gallery' },
              { label: 'Enquire', hash: 'enquire' },
            ].map((item) => (
              <li key={item.hash}>
                <button
                  type="button"
                  onClick={() => goSection(item.hash)}
                  className="hover:text-[#8B2332] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Product Collections */}
        <div className="lg:col-span-4">
          <h3 className="font-serif text-lg font-semibold text-[#382820] mb-4">
            Product Collections
          </h3>
          <ul className="grid grid-cols-2 gap-2.5 text-sm text-[#78675B]">
            {SWEET_COLLECTIONS.slice(0, 8).map((col) => (
              <li key={col.slug}>
                <Link
                  to={`/collection/${col.slug}`}
                  className="hover:text-[#8B2332] transition-colors"
                >
                  {col.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar — zero placeholder phone/address/social links */}
      <div className="border-t border-[#EDE2D2] bg-[#FFF1DC]/35">
        <div className="site-container py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#78675B]">
          <p>© {new Date().getFullYear()} Mahalaxmi Sweets. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#8B2332] transition-colors">
              Privacy Policy
            </Link>
            <button
              type="button"
              onClick={() => goSection('enquire')}
              className="hover:text-[#8B2332] transition-colors cursor-pointer"
            >
              Send an Enquiry
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
