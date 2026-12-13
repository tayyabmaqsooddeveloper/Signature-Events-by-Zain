import { CalendarCheck, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/brandData';
import type { PageRoute } from '../components/Navbar';

interface ContactPageProps {
  onNavigate: (page: PageRoute) => void;
}

export default function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <div className="relative z-10 pt-28 pb-24 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1320px]">
        <div className="max-w-3xl pb-10 border-b border-[#d4af6e]/20">
          <p className="text-xs tracking-[0.24em] uppercase text-[#d4af6e] mb-3">
            04 · Private Concierge
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#ece7df] leading-[1.04]">
            Direct Atelier Concierge
          </h1>
          <p className="mt-4 text-base text-[#b9b0a2] leading-relaxed">
            Connect directly with Zain&apos;s production desk in Khanewal for private consultations,
            custom 3D stage concepts, and event bookings across Pakistan.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <a
            href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="surface-onyx-strong p-7 hover:border-[#d4af6e] transition-colors flex flex-col justify-between"
          >
            <div>
              <MessageCircle className="w-7 h-7 text-[#d4af6e] mb-4" />
              <h2 className="font-display text-2xl text-[#ece7df]">WhatsApp Priority Line</h2>
              <p className="mt-2 text-xs text-[#9e9689]">
                Fastest response for urgent dates, destination weddings &amp; VIP bookings.
              </p>
            </div>
            <p className="mt-6 text-sm font-medium text-[#f1dca8]">{CONTACT_INFO.phone} →</p>
          </a>

          <a
            href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}
            className="surface-onyx p-7 hover:border-[#d4af6e] transition-colors flex flex-col justify-between"
          >
            <div>
              <Phone className="w-7 h-7 text-[#d4af6e] mb-4" />
              <h2 className="font-display text-2xl text-[#ece7df]">Direct Telephone</h2>
              <p className="mt-2 text-xs text-[#9e9689]">
                Speak with a senior producer during atelier hours.
              </p>
            </div>
            <p className="mt-6 text-sm font-medium text-[#f1dca8]">{CONTACT_INFO.phone} →</p>
          </a>

          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="surface-onyx p-7 hover:border-[#d4af6e] transition-colors flex flex-col justify-between"
          >
            <div>
              <Mail className="w-7 h-7 text-[#d4af6e] mb-4" />
              <h2 className="font-display text-2xl text-[#ece7df]">Concierge Email</h2>
              <p className="mt-2 text-xs text-[#9e9689]">
                Share RFPs, architectural floorplans, or corporate gala briefs.
              </p>
            </div>
            <p className="mt-6 text-sm font-medium text-[#f1dca8] break-all">{CONTACT_INFO.email} →</p>
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="surface-onyx p-7 flex items-start gap-4">
            <MapPin className="w-6 h-6 text-[#d4af6e] shrink-0 mt-1" />
            <div>
              <h3 className="font-display text-2xl text-[#ece7df]">Atelier Studios</h3>
              <p className="mt-1 text-sm text-[#b9b0a2]">{CONTACT_INFO.studio}</p>
            </div>
          </div>

          <div className="surface-onyx p-7 flex items-start gap-4">
            <Clock className="w-6 h-6 text-[#d4af6e] shrink-0 mt-1" />
            <div>
              <h3 className="font-display text-2xl text-[#ece7df]">Consultation Hours</h3>
              <p className="mt-1 text-sm text-[#b9b0a2]">{CONTACT_INFO.hours}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 surface-onyx-strong p-8 flex flex-wrap items-center justify-between gap-6 border-[#d4af6e]/35">
          <div>
            <h3 className="font-display text-3xl text-[#ece7df]">
              Want to Lock Your Event Date Immediately?
            </h3>
            <p className="text-sm text-[#9e9689] mt-1">
              Use our interactive booking desk to get a free 3D stage concept in 24 hours.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('book')}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#b8904a] via-[#e6c784] to-[#b8904a] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#070709] hover:brightness-110 cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4" />
            Go to Booking Page
          </button>
        </div>
      </div>
    </div>
  );
}
