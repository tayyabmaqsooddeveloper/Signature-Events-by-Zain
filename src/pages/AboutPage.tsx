import { ArrowRight, Award, CalendarCheck } from 'lucide-react';
import { CREDENTIALS, METHODOLOGY_STEPS, TESTIMONIALS } from '../data/brandData';
import type { PageRoute } from '../components/Navbar';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="relative z-10 pt-28 pb-24 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1320px]">
        <div className="max-w-3xl pb-10 border-b border-[#d4af6e]/20">
          <p className="text-xs tracking-[0.24em] uppercase text-[#d4af6e] mb-3">
            03 · House of Zain
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#ece7df] leading-[1.04]">
            Architectural Precision Meets Unforgettable Emotion
          </h1>
          <p className="mt-4 text-base text-[#b9b0a2] leading-relaxed">
            Founded by Creative Director Zain in 2014, our atelier unites spatial architects,
            scenic engineers, master florists, and theatrical lighting directors to craft
            celebrations that feel like cinema.
          </p>
        </div>

        {/* Credentials */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CREDENTIALS.map((cred) => (
            <div key={cred.label} className="surface-onyx p-6">
              <p className="font-display text-3xl sm:text-4xl text-gold-metallic font-semibold">
                {cred.value}
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#ece7df]">
                {cred.label}
              </p>
              <p className="mt-1 text-xs text-[#9e9689]">{cred.context}</p>
            </div>
          ))}
        </div>

        {/* 3-Step Methodology */}
        <div className="mt-16">
          <p className="text-xs tracking-[0.22em] uppercase text-[#d4af6e] mb-2">
            Our Methodology
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-[#ece7df] font-medium mb-8">
            From 3D Blueprint to Opening Applause
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {METHODOLOGY_STEPS.map((step) => (
              <div key={step.number} className="surface-onyx p-7">
                <span className="font-display text-3xl text-[#d4af6e]">{step.number}</span>
                <h3 className="font-display text-2xl text-[#ece7df] mt-3">{step.title}</h3>
                <p className="mt-3 text-sm text-[#9e9689] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.author} className="surface-onyx-strong p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#d4af6e] mb-4">
                  <Award className="w-4 h-4" />
                  Client Endorsement
                </div>
                <blockquote className="font-display italic text-2xl text-[#ece7df] leading-snug">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </div>
              <div className="mt-6 pt-4 border-t border-[#d4af6e]/15">
                <p className="text-sm font-medium text-[#f1dca8]">{t.author}</p>
                <p className="text-xs text-[#9e9689]">
                  {t.role} · {t.event}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 surface-onyx p-8 flex flex-wrap items-center justify-between gap-6 border-[#d4af6e]/35">
          <div>
            <h3 className="font-display text-3xl text-[#ece7df]">
              Ready to Begin Your Private Consultation?
            </h3>
            <p className="text-sm text-[#9e9689] mt-1">
              Reserve your date and receive a complimentary 3D stage concept within 24 hours.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('book')}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#b8904a] via-[#e6c784] to-[#b8904a] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#070709] hover:brightness-110 cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4" />
            Book Your Event
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
