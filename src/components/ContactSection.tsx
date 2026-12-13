import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/brandData';

interface ContactSectionProps {
  onBackToTop: () => void;
  onBookClick: () => void;
}

export function ContactSection({ onBackToTop, onBookClick }: ContactSectionProps) {
  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Signature Events by Zain, I would like to schedule a private event consultation.',
  )}`;

  return (
    <footer
      id="contact"
      className="relative z-10 pt-24 pb-12 px-5 sm:px-8 lg:px-12 border-t border-[#d4af6e]/20 bg-gradient-to-b from-[#070709]/80 via-[#070709]/95 to-[#050507]"
    >
      <div className="mx-auto max-w-[1320px]">
        {/* Cinematic Glowing Golden Finale Statement */}
        <div className="text-center max-w-4xl mx-auto py-12 lg:py-16">
          <p className="text-xs tracking-[0.26em] uppercase text-[#d4af6e] mb-5">
            07. Private Concierge &amp; Contact
          </p>

          <h2 className="font-display text-4xl sm:text-6xl lg:text-[4.6rem] leading-[1.02] font-medium text-gold-metallic drop-shadow-[0_0_32px_rgba(212,175,110,0.28)]">
            Let Us Author Your Unforgettable Evening
          </h2>

          <p className="mt-6 font-display italic text-xl sm:text-2xl text-[#ece7df]/85">
            &ldquo;{CONTACT_INFO.tagline}&rdquo;
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#b8904a] via-[#e6c784] to-[#b8904a] px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-[#070709] hover:brightness-110 transition-all whitespace-nowrap min-h-[48px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Concierge</span>
            </a>

            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2 border border-[#d4af6e]/45 bg-[#0a0a0e]/85 px-8 py-4 text-xs font-medium tracking-[0.16em] uppercase text-[#f1dca8] hover:border-[#d4af6e] transition-colors whitespace-nowrap cursor-pointer min-h-[48px]"
            >
              <span>Schedule Consultation</span>
            </button>
          </div>
        </div>

        {/* Contact Columns */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#d4af6e]/18 pt-12">
          <div className="surface-onyx p-7">
            <div className="flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#d4af6e]">
              <Phone className="w-3.5 h-3.5" />
              <span>Direct Line</span>
            </div>
            <a
              href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
              className="mt-3 block font-display text-2xl text-[#ece7df] hover:text-[#f1dca8] transition-colors tabular-nums"
            >
              {CONTACT_INFO.phone}
            </a>
            <p className="mt-2 text-xs text-[#9e9689]">{CONTACT_INFO.hours}</p>
          </div>

          <div className="surface-onyx p-7">
            <div className="flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#d4af6e]">
              <Mail className="w-3.5 h-3.5" />
              <span>Atelier Email</span>
            </div>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="mt-3 block font-display text-xl sm:text-2xl text-[#ece7df] hover:text-[#f1dca8] transition-colors break-all"
            >
              {CONTACT_INFO.email}
            </a>
            <p className="mt-2 text-xs text-[#9e9689]">Press, Private Commissions &amp; Corporate RFPs</p>
          </div>

          <div className="surface-onyx p-7">
            <div className="flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#d4af6e]">
              <MapPin className="w-3.5 h-3.5" />
              <span>Design Studios</span>
            </div>
            <p className="mt-3 font-display text-2xl text-[#ece7df]">{CONTACT_INFO.studio}</p>
            <p className="mt-2 text-xs text-[#9e9689]">Worldwide destination production available</p>
          </div>
        </div>

        {/* Quiet Editorial Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-[#d4af6e]/14 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-[#9e9689]">
          <p className="tabular-nums">
            &copy; {new Date().getFullYear()} {CONTACT_INFO.brandName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            {CONTACT_INFO.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#ece7df]/75 hover:text-[#f1dca8] transition-colors tracking-[0.08em]"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onBackToTop}
            className="inline-flex items-center gap-2 text-[#d4af6e] hover:text-[#f1dca8] tracking-[0.14em] uppercase transition-colors cursor-pointer py-1"
          >
            <span>Return to Stage</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
