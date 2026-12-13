import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO, IMAGES } from '../data/brandData';
import type { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onBookService: (serviceTitle: string) => void;
}

const QUICK_PAGES: Array<{ id: PageRoute; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'All 12 Services' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'about', label: 'About House of Zain' },
  { id: 'book', label: 'Reserve Event' },
  { id: 'contact', label: 'Contact Concierge' },
];

const FEATURED_DISCIPLINES = [
  'Weddings',
  'Mehndi',
  'Nikah / Engagement',
  'Baraat',
  'Walima',
  'Corporate Events',
];

export function Footer({ onNavigate, onBookService }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-[#d4af6e]/25 bg-[#070709]/96 pt-16 pb-8 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#d4af6e]/15">
          {/* Column 1: Brand Logo & Heritage */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer inline-block text-left"
              aria-label="Signature Events by Zain"
            >
              <img
                src={IMAGES.logo}
                alt="Signature Events by Zain"
                loading="lazy"
                decoding="async"
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </button>
            <p className="font-display italic text-lg text-[#f1dca8]">
              &ldquo;{CONTACT_INFO.tagline}&rdquo;
            </p>
            <p className="text-xs text-[#9e9689] leading-relaxed max-w-sm">
              Bespoke 3D architectural event design, royal wedding productions, and corporate galas
              in Khanewal and across Pakistan.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {CONTACT_INFO.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#d4af6e]/25 bg-[#0d0d12] px-3 py-1.5 text-[11px] uppercase tracking-[0.12em] text-[#b9b0a2] hover:border-[#d4af6e] hover:text-[#f1dca8] transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4af6e] mb-4">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm">
              {QUICK_PAGES.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-[#b9b0a2] hover:text-[#f1dca8] transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Signature Services */}
          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4af6e] mb-4">
              Signature Services
            </p>
            <ul className="space-y-2.5 text-sm">
              {FEATURED_DISCIPLINES.map((title) => (
                <li key={title}>
                  <button
                    type="button"
                    onClick={() => onBookService(title)}
                    className="text-[#b9b0a2] hover:text-[#f1dca8] transition-colors cursor-pointer text-left"
                  >
                    {title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Private Concierge */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#d4af6e]">
              Private Concierge
            </p>
            <div className="space-y-2.5 text-xs text-[#b9b0a2]">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#d4af6e] shrink-0 mt-0.5" />
                <span>{CONTACT_INFO.studio}</span>
              </p>
              <a
                href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 hover:text-[#f1dca8] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#d4af6e] shrink-0" />
                <span>{CONTACT_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-[#f1dca8] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#d4af6e] shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </a>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="w-full bg-gradient-to-r from-[#b8904a] via-[#e3c27d] to-[#b8904a] px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#070709] hover:brightness-110 cursor-pointer"
              >
                Reserve Your Event
              </button>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 border border-[#d4af6e]/35 bg-[#0d0d12] px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-[#f1dca8] hover:border-[#d4af6e]"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp Concierge
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#7c756a]">
          <p>
            © {new Date().getFullYear()} {CONTACT_INFO.brandName}. All rights reserved.
          </p>
          <p className="tracking-[0.12em] uppercase">
            Developed by{' '}
            <a
              href="https://www.digitaladvertisers.com.pk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#d4af6e] hover:text-[#f1dca8] underline underline-offset-4 transition-colors"
            >
              Digital Advertisers
            </a>
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-[#d4af6e] hover:text-[#f1dca8] uppercase tracking-[0.14em] cursor-pointer"
          >
            Back to Top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
