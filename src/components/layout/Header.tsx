import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';

export const NAV_ITEMS = [
  { label: 'Home', hash: 'home' },
  { label: 'Our Sweets', hash: 'sweets' },
  { label: 'Collections', hash: 'collections' },
  { label: 'Gifting', hash: 'gifting' },
  { label: 'Gallery', hash: 'gallery' },
  { label: 'Enquire', hash: 'enquire' },
] as const;

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileMenu }) => {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (hash: string) => {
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
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFCF6]/96 backdrop-blur-md border-b border-[#EDE2D2] shadow-[0_6px_24px_-16px_rgba(56,40,32,0.16)]'
          : 'bg-[#FFFCF6]/82 backdrop-blur-xs border-b border-transparent'
      }`}
    >
      <div className="site-container flex items-center justify-between gap-4 h-[72px] lg:h-[80px]">
        <Link
          to="/"
          onClick={(e) => {
            if (pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          aria-label="Mahalaxmi Sweets Home"
          className="shrink-0"
        >
          <BrandLogo compact className="lg:hidden" />
          <BrandLogo className="hidden lg:inline-flex" />
        </Link>

        {/* Minimal Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 xl:gap-9">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.hash}
              type="button"
              onClick={() => handleNavClick(item.hash)}
              className={`nav-underline text-[15px] font-medium transition-colors cursor-pointer whitespace-nowrap py-1 ${
                item.hash === 'enquire'
                  ? 'px-6 py-2.5 rounded-full bg-[#8B2332] text-[#FFFCF6] hover:bg-[#6E1B27]'
                  : 'text-[#382820] hover:text-[#8B2332]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => handleNavClick('enquire')}
            className="inline-flex items-center min-h-[38px] px-4 rounded-full bg-[#8B2332] text-[#FFFCF6] text-xs font-medium cursor-pointer"
          >
            Enquire
          </button>
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="w-10 h-10 rounded-full border border-[#EDE2D2] bg-white inline-flex items-center justify-center text-[#382820] hover:text-[#8B2332] cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
