import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { BrandLogo } from '@/components/common/BrandLogo';
import { NAV_ITEMS } from './Header';
import { SITE_CONFIG } from '@/config/site';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const handleSelect = (hash: string) => {
    onClose();
    if (pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return;
    }
    window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#382820]/40 backdrop-blur-[2px]"
          />

          <motion.nav
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-[min(320px,86vw)] h-full bg-[#FFFCF6] border-l border-[#EDE2D2] flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#EDE2D2] bg-[#FFF1DC]/55">
              <BrandLogo compact />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="w-9 h-9 rounded-full border border-[#EDE2D2] bg-white inline-flex items-center justify-center text-[#382820] hover:text-[#8B2332] cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.hash}
                  type="button"
                  onClick={() => handleSelect(item.hash)}
                  className="w-full text-left flex items-center min-h-[48px] px-4 rounded-lg font-serif text-xl font-medium text-[#382820] hover:bg-[#FFF1DC] hover:text-[#8B2332] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="p-5 border-t border-[#EDE2D2] bg-[#FFF1DC]/45 text-center">
              <p className="font-serif italic text-base text-[#8B2332]">{SITE_CONFIG.tagline}</p>
            </div>
          </motion.nav>
        </div>
      )}
    </AnimatePresence>
  );
};
