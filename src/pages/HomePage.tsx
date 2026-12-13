import { ArrowRight, Award, CalendarCheck, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO, CREDENTIALS, SERVICES, TESTIMONIALS } from '../data/brandData';
import type { StageTheme } from '../three/FastLuxuryStage';
import type { PageRoute } from '../components/Navbar';

interface HomePageProps {
  stageTheme: StageTheme;
  onChangeStageTheme: (theme: StageTheme) => void;
  onNavigate: (page: PageRoute) => void;
  onBookService: (serviceTitle: string) => void;
}

const STAGE_PRESETS: Array<{ id: StageTheme; label: string; subtitle: string; swatch: string }> = [
  { id: 'wedding', label: 'Royal Wedding', subtitle: 'Champagne Gold', swatch: '#f5d799' },
  { id: 'gala', label: 'Executive Gala', subtitle: 'Amber & Sapphire', swatch: '#8bb8ff' },
  { id: 'soiree', label: 'Private Soirée', subtitle: 'Nocturnal Rose', swatch: '#f3a683' },
];

export default function HomePage({
  stageTheme,
  onChangeStageTheme,
  onNavigate,
  onBookService,
}: HomePageProps) {
  const featuredServices = [SERVICES[0], SERVICES[1], SERVICES[4], SERVICES[11]];
  const featuredReview = TESTIMONIALS[0];

  return (
    <div className="relative z-10">
      {/* 1. Interactive 3D Hero Stage */}
      <section className="min-h-[92vh] flex flex-col justify-between pt-24 pb-10 px-5 sm:px-8 lg:px-12">
        {/* Top Location Bar */}
        <div className="mx-auto w-full max-w-[1320px] flex items-center justify-end gap-3 text-xs text-[#9e9689] tracking-[0.12em]">
          <span className="hidden sm:inline uppercase">Khanewal · Lahore · Islamabad · Nationwide</span>
        </div>

        {/* Center Brand Stage */}
        <div className="mx-auto w-full max-w-[1100px] text-center my-auto py-8">
          <p className="text-xs sm:text-sm tracking-[0.26em] uppercase text-[#d4af6e] mb-4">
            3D Architectural Event Production
          </p>

          <h1 className="font-display font-medium tracking-[0.05em] leading-[0.96] text-gold-metallic drop-shadow-[0_12px_36px_rgba(0,0,0,0.9)]">
            <span className="block text-[clamp(2.6rem,7vw,5.8rem)]">SIGNATURE EVENTS</span>
            <span className="block mt-2 text-[clamp(1.45rem,3.2vw,2.75rem)] tracking-[0.24em] text-[#f3dfb1]">
              BY ZAIN
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl font-display italic text-xl sm:text-2xl text-[#ece7df]/92">
            &ldquo;{CONTACT_INFO.tagline}&rdquo;
          </p>
          <p className="mx-auto mt-3 max-w-xl text-sm text-[#b9b0a2] leading-relaxed">
            From royal ballroom weddings to monolithic corporate galas — we design your venue in
            3D first, then engineer every chandelier, arch, and floral cue to perfection.
          </p>

          {/* Interactive 3D Stage Atmosphere Switcher */}
          <div className="mt-7 inline-flex flex-wrap items-center justify-center gap-2 border border-[#d4af6e]/25 bg-[#0b0b10]/85 p-1.5">
            <span className="px-2.5 text-[11px] uppercase tracking-[0.14em] text-[#9e9689]">
              3D Stage Mood:
            </span>
            {STAGE_PRESETS.map((preset) => {
              const active = stageTheme === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onChangeStageTheme(preset.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs transition-all cursor-pointer ${
                    active
                      ? 'bg-[#d4af6e] text-[#070709] font-semibold'
                      : 'text-[#ece7df]/80 hover:text-[#f1dca8] hover:bg-[#16161e]'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/30"
                    style={{ backgroundColor: preset.swatch }}
                  />
                  <span>{preset.label}</span>
                </button>
              );
            })}
          </div>

          {/* Primary High-Converting CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('book')}
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#b8904a] via-[#e6c784] to-[#b8904a] px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-[#070709] transition-transform duration-200 hover:brightness-110 active:scale-[0.98] cursor-pointer min-h-[50px] shadow-[0_10px_35px_rgba(212,175,110,0.28)]"
            >
              <CalendarCheck className="w-4 h-4" />
              Book Your Event
            </button>
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex items-center gap-2 border border-[#d4af6e]/45 bg-[#0a0a0e]/80 px-7 py-4 text-xs font-medium tracking-[0.16em] uppercase text-[#f1dca8] transition-colors duration-200 hover:border-[#d4af6e] hover:bg-[#141419] cursor-pointer min-h-[50px]"
            >
              View Signature Productions
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Zero-Risk Guarantee Micro-copy */}
          <p className="mt-4 text-xs text-[#9e9689] flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#d4af6e]" />
            Complimentary 3D stage concept &amp; tailored budget blueprint within 24 hours · Zero obligation
          </p>
        </div>

        {/* Bottom Credentials Strip */}
        <div className="mx-auto w-full max-w-[1320px] grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-6">
          {CREDENTIALS.map((cred) => (
            <div
              key={cred.label}
              className="surface-onyx relative px-4 py-4 sm:px-6 sm:py-5 flex flex-col justify-start border-t-2 border-t-[#d4af6e]/55"
            >
              <span className="font-display text-[1.45rem] sm:text-3xl leading-tight text-gold-metallic font-semibold whitespace-nowrap">
                {cred.value}
              </span>
              <span className="mt-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] text-[#ece7df]">
                {cred.label}
              </span>
              <span className="text-[11px] text-[#9e9689] mt-1 leading-snug">
                {cred.context}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Quick-Select Commission Cards (1-Click to Pre-filled Booking) */}
      <section className="py-16 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#d4af6e] mb-2">
                Select Your Celebration
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#ece7df] font-medium">
                Start With Your Event Discipline
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#f1dca8] hover:text-[#d4af6e] cursor-pointer"
            >
              View All 12 Services <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* All 12 Services Quick-Pick Pills */}
          <div className="mb-7 flex flex-wrap gap-2">
            {SERVICES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onBookService(s.title)}
                className="border border-[#d4af6e]/30 bg-[#0c0c12]/85 px-3.5 py-2 text-xs text-[#ece7df] hover:border-[#d4af6e] hover:bg-[#d4af6e] hover:text-[#070709] transition-colors cursor-pointer"
              >
                {s.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredServices.map((service) => (
              <div
                key={service.id}
                className="group surface-onyx overflow-hidden flex flex-col justify-between transition-colors hover:border-[#d4af6e]/50"
              >
                <div className="relative h-48 overflow-hidden bg-[#0c0c10]">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 bg-[#070709]/85 border border-[#d4af6e]/30 px-2.5 py-1 text-[10px] tracking-[0.16em] text-[#f1dca8]">
                    {service.typicalScale}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-2xl text-[#ece7df] font-medium">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#9e9689] leading-relaxed">
                      {service.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onBookService(service.title)}
                    className="mt-5 w-full inline-flex items-center justify-center gap-2 border border-[#d4af6e]/40 bg-[#121218] py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f1dca8] transition-colors hover:bg-[#d4af6e] hover:text-[#070709] cursor-pointer"
                  >
                    Book {service.title}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Client Proof + Irresistible Booking Banner */}
      <section className="py-12 pb-20 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 surface-onyx p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#d4af6e] text-xs tracking-[0.18em] uppercase mb-4">
                <Award className="w-4 h-4" />
                Client Verdict
              </div>
              <blockquote className="font-display italic text-2xl text-[#ece7df] leading-snug">
                &ldquo;{featuredReview.quote}&rdquo;
              </blockquote>
            </div>
            <div className="mt-6 pt-4 border-t border-[#d4af6e]/15">
              <p className="text-sm font-medium text-[#f1dca8]">{featuredReview.author}</p>
              <p className="text-xs text-[#9e9689]">{featuredReview.event}</p>
            </div>
          </div>

          <div className="lg:col-span-6 surface-onyx-strong p-8 flex flex-col justify-between border-[#d4af6e]/35">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#d4af6e] mb-2">
                Why Reserve Now
              </p>
              <h3 className="font-display text-3xl text-[#ece7df] font-medium">
                Lock Your Preferred Date Before Season Capacity Closes
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#c7bfb2]">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af6e] shrink-0" />
                  Personal creative direction by Zain &amp; senior scenic architects
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af6e] shrink-0" />
                  Custom 3D stage &amp; lighting concept delivered within 24 hours
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af6e] shrink-0" />
                  Instant WhatsApp VIP concierge line upon reservation
                </li>
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('book')}
                className="flex-1 min-w-[220px] bg-gradient-to-r from-[#b8904a] via-[#e6c784] to-[#b8904a] px-6 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-[#070709] hover:brightness-110 cursor-pointer"
              >
                Open Interactive Booking Configurator
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
