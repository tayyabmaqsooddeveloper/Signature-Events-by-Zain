import { useEffect, useState } from 'react';
import { ArrowRight, CalendarCheck, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CONTACT_INFO, IMAGES } from '../data/brandData';

export type PageRoute = 'home' | 'services' | 'portfolio' | 'about' | 'book' | 'contact';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_LINKS: Array<{ id: PageRoute; number: string; label: string }> = [
  { id: 'home', number: '01', label: 'Home' },
  { id: 'services', number: '02', label: 'Services' },
  { id: 'portfolio', number: '03', label: 'Portfolio' },
  { id: 'about', number: '04', label: 'About' },
  { id: 'contact', number: '05', label: 'Contact' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled || activePage !== 'home'
            ? 'bg-[#070709]/92 border-b border-[#d4af6e]/20'
            : 'bg-gradient-to-b from-[#070709]/85 to-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 md:h-20 max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            aria-label="Signature Events by Zain Home"
            className="shrink-0 transition-opacity hover:opacity-90 cursor-pointer flex items-center"
          >
            <img
              src={IMAGES.logo}
              alt="Signature Events by Zain"
              className="h-10 sm:h-12 w-auto object-contain"
            />
          </button>

          {/* Primary Navigation */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className={`group relative py-2 text-[13px] font-medium tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                    isActive ? 'text-[#f1dca8]' : 'text-[#ece7df]/78 hover:text-[#f1dca8]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-px bg-[#d4af6e] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Primary Action + Mobile Menu */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('book')}
              className={`hidden sm:inline-flex items-center gap-2 justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer min-h-[40px] ${
                activePage === 'book'
                  ? 'border border-[#d4af6e] bg-[#161410] text-[#f1dca8]'
                  : 'bg-gradient-to-r from-[#b8904a] via-[#e3c27d] to-[#b8904a] text-[#070709] hover:brightness-110 active:scale-[0.98]'
              }`}
            >
              Book Now
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden items-center justify-center w-11 h-11 text-[#f1dca8] border border-[#d4af6e]/35 bg-[#0c0c10]/90 hover:border-[#d4af6e] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Animated Slide-In Side Drawer (Mobile) */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#040406]/80 backdrop-blur-sm"
            />

            {/* Side Drawer Panel */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 w-[85vw] max-w-[360px] bg-[#09090d] border-l border-[#d4af6e]/30 shadow-[-20px_0_60px_rgba(0,0,0,0.85)] flex flex-col justify-between overflow-y-auto"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-[#d4af6e]/18">
                <img
                  src={IMAGES.logo}
                  alt="Signature Events by Zain"
                  className="h-9 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 flex items-center justify-center border border-[#d4af6e]/35 text-[#f1dca8] hover:bg-[#d4af6e] hover:text-[#070709] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Staggered Navigation Links */}
              <nav className="px-6 py-6 flex-1 flex flex-col gap-1.5" aria-label="Mobile navigation">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#d4af6e] mb-2">
                  Navigation
                </p>
                {NAV_LINKS.map((link, idx) => {
                  const isActive = activePage === link.id;
                  return (
                    <motion.button
                      key={link.id}
                      type="button"
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.08 + idx * 0.045,
                        duration: 0.28,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      onClick={() => handleLinkClick(link.id)}
                      className={`group flex items-center justify-between py-3.5 px-3 border-b border-[#d4af6e]/12 text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#d4af6e]/10 text-[#f1dca8] border-l-2 border-l-[#d4af6e]'
                          : 'text-[#ece7df] hover:bg-[#13131a] hover:text-[#f1dca8]'
                      }`}
                    >
                      <span className="flex items-center gap-3.5">
                        <span className="text-[11px] font-medium tracking-[0.16em] text-[#d4af6e]">
                          {link.number}
                        </span>
                        <span className="font-display text-2xl tracking-[0.03em]">{link.label}</span>
                      </span>
                      <ArrowRight
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isActive
                            ? 'text-[#d4af6e] translate-x-0'
                            : 'text-[#9e9689] -translate-x-1 group-hover:translate-x-0 group-hover:text-[#d4af6e]'
                        }`}
                      />
                    </motion.button>
                  );
                })}
              </nav>

              {/* Drawer Footer CTA & Direct Concierge */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.26, duration: 0.28 }}
                className="p-6 border-t border-[#d4af6e]/18 bg-[#07070a] space-y-3"
              >
                <button
                  type="button"
                  onClick={() => handleLinkClick('book')}
                  className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#b8904a] via-[#e3c27d] to-[#b8904a] px-6 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-[#070709] hover:brightness-110 active:scale-[0.98] transition-transform cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Reserve Your Event
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-1.5 border border-[#d4af6e]/30 bg-[#0d0d13] py-2.5 text-[11px] text-[#ece7df] hover:border-[#d4af6e]"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#d4af6e]" />
                    Call Now
                  </a>
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 border border-[#d4af6e]/30 bg-[#0d0d13] py-2.5 text-[11px] text-[#f1dca8] hover:border-[#d4af6e]"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#d4af6e]" />
                    WhatsApp
                  </a>
                </div>
              </motion.div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
