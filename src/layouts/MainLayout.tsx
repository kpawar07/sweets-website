import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { Footer } from '@/components/layout/Footer';
import { SITE_CONFIG } from '@/config/site';

export const MainLayout: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsapp = SITE_CONFIG.contact.whatsappNumber;

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFCF6] text-[#382820]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:px-4 focus:py-2 focus:bg-[#8B2332] focus:text-[#FFFCF6] focus:rounded-full"
      >
        Skip to main content
      </a>

      <Header onOpenMobileMenu={() => setMenuOpen(true)} />
      <main id="main-content" className="flex-1 w-full">
        <Outlet />
      </main>
      <Footer />

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-5 z-40 w-11 h-11 rounded-full bg-[#FFFFFF] border border-[#C49A45] text-[#8B2332] shadow-md hover:bg-[#FFF1DC] inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4.5 h-4.5" />
        </button>
      )}

      {whatsapp.length >= 10 && (
        <a
          href={`https://wa.me/${whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Mahalaxmi Sweets on WhatsApp"
          className="fixed bottom-6 left-5 z-40 w-12 h-12 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
        >
          <MessageCircle className="w-6 h-6" />
        </a>
      )}
    </div>
  );
};
