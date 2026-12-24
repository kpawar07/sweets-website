import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import { SeoMeta } from '@/components/common/SeoMeta';

export const NotFoundPage: React.FC = () => (
  <>
    <SeoMeta title="Page Not Found | Mahalaxmi Sweets" noindex />
    <div className="pt-36 pb-24 site-container text-center max-w-md mx-auto">
      <p className="font-serif text-7xl font-semibold text-[#C49A45]">404</p>
      <h1 className="font-serif text-3xl font-semibold text-[#382820] mt-2">Page Not Found</h1>
      <p className="text-sm text-[#78675B] mt-2 leading-relaxed">
        The page you are looking for is unavailable. Return home to explore Mahalaxmi Sweets.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 min-h-[44px] px-7 rounded-full bg-[#8B2332] text-[#FFFCF6] text-xs font-medium hover:bg-[#6E1B27] transition-colors"
      >
        <Home className="w-4 h-4 text-[#E7C98B]" />
        Return Home
      </Link>
    </div>
  </>
);
