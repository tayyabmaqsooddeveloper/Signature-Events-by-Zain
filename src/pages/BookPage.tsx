import { type FormEvent, useEffect, useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  Crown,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { BUDGET_RANGES, CONTACT_INFO, SERVICES } from '../data/brandData';

interface BookPageProps {
  preselectedEventType: string;
}

type PackageTierId = 'signature' | 'royal' | 'imperial';

const PACKAGE_TIERS: Array<{
  id: PackageTierId;
  name: string;
  badge: string;
  tagline: string;
  inclusions: string[];
}> = [
  {
    id: 'signature',
    name: 'Signature Atelier',
    badge: 'Most Popular',
    tagline: 'Bespoke venue styling, floral architecture & full lighting direction',
    inclusions: ['Custom 3D Stage & Floorplan', 'Couture Floral & Table Styling', '24h Producer Turnaround'],
  },
  {
    id: 'royal',
    name: 'Royal Production',
    badge: 'Flagship',
    tagline: 'Monumental arches, crystal chandeliers, live show calling & AV rig',
    inclusions: ['Full Proscenium Stage Build', 'Timecoded DMX Lighting & Sound', 'On-Site Show Director Team'],
  },
  {
    id: 'imperial',
    name: 'Imperial Multi-Day',
    badge: 'Bespoke Estate',
    tagline: 'Turnkey multi-day destination or palace takeover directed by Zain',
    inclusions: ['Personal Direction by Zain', 'Multi-Venue Architectural Builds', 'VIP Guest Concierge & Security'],
  },
];

const QUICK_GUEST_OPTIONS = ['100', '250', '500', '1000'];

interface BookingFormState {
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  tier: PackageTierId;
  eventDate: string;
  eventLocation: string;
  guests: string;
  budget: string;
  requirements: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  eventDate?: string;
  eventLocation?: string;
  guests?: string;
}

export default function BookPage({ preselectedEventType }: BookPageProps) {
  const [form, setForm] = useState<BookingFormState>({
    fullName: '',
    phone: '',
    email: '',
    eventType: preselectedEventType || SERVICES[0].title,
    tier: 'royal',
    eventDate: '',
    eventLocation: '',
    guests: '250',
    budget: BUDGET_RANGES[2],
    requirements: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedEventType) {
      setForm((prev) => ({ ...prev, eventType: preselectedEventType }));
      setSubmittedRefId(null);
    }
  }, [preselectedEventType]);

  const activeTier = PACKAGE_TIERS.find((t) => t.id === form.tier) ?? PACKAGE_TIERS[1];

  const updateField = <K extends keyof BookingFormState>(key: K, value: BookingFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (form.phone.replace(/\D/g, '').length < 7) next.phone = 'Please enter a valid phone / WhatsApp number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (!form.eventDate) next.eventDate = 'Please select your preferred event date.';
    if (form.eventLocation.trim().length < 2) next.eventLocation = 'Please enter the city or venue.';
    const guestCount = Number(form.guests);
    if (!form.guests || Number.isNaN(guestCount) || guestCount < 10) {
      next.guests = 'Minimum 10 guests.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const code = `SEZ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRefId(code);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Signature Events by Zain! Priority Reservation ${submittedRefId ?? ''}\n• Package: ${activeTier.name}\n• Event: ${form.eventType}\n• Date: ${form.eventDate}\n• Location: ${form.eventLocation}\n• Guests: ${form.guests}\n• Budget: ${form.budget}\n• Name: ${form.fullName}`,
  )}`;

  const inputBase =
    'w-full bg-[#09090e] border px-4 py-3 text-sm text-[#ece7df] placeholder:text-[#7c756a] transition-colors focus:outline-none focus:border-[#d4af6e] min-h-[46px]';

  return (
    <div className="relative z-10 pt-28 pb-24 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1320px]">
        {/* Top Conversion Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-[#d4af6e]/20">
          <div>
            <p className="text-xs tracking-[0.24em] uppercase text-[#d4af6e] mb-2">
              Priority Commission Desk
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#ece7df] leading-[1.03]">
              Reserve Your Event &amp; Free 3D Concept
            </h1>
          </div>
          <div className="flex items-center gap-2.5 border border-[#d4af6e]/30 bg-[#0e0e14]/90 px-4 py-2.5 text-xs text-[#f1dca8]">
            <Clock className="w-4 h-4 text-[#d4af6e]" />
            <span>Only 4 priority dates remaining for Q4 2026</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Interactive Configurator & Form */}
          <div className="lg:col-span-7">
            {submittedRefId ? (
              <div className="surface-onyx-strong p-8 sm:p-11 border-[#d4af6e]/50">
                <div className="inline-flex items-center gap-2 bg-[#d4af6e]/15 border border-[#d4af6e]/40 px-3.5 py-1.5 text-xs tracking-[0.16em] uppercase text-[#f1dca8] mb-5">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af6e]" />
                  Priority Reservation Confirmed
                </div>

                <h2 className="font-display text-3xl sm:text-4xl text-[#ece7df] font-medium">
                  Thank You, {form.fullName}. Your Date Request Is Locked.
                </h2>
                <p className="mt-3 text-sm text-[#b9b0a2] leading-relaxed">
                  Reference ID:{' '}
                  <span className="text-[#f1dca8] font-semibold tracking-wider">{submittedRefId}</span>.
                  Our senior architectural producer is preparing your complimentary 3D stage concept
                  and budget blueprint.
                </p>

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs border-y border-[#d4af6e]/18 py-5">
                  <div>
                    <span className="text-[#9e9689] uppercase block">Tier</span>
                    <span className="text-[#ece7df] font-medium mt-1 block">{activeTier.name}</span>
                  </div>
                  <div>
                    <span className="text-[#9e9689] uppercase block">Event</span>
                    <span className="text-[#ece7df] font-medium mt-1 block">{form.eventType}</span>
                  </div>
                  <div>
                    <span className="text-[#9e9689] uppercase block">Date &amp; Guests</span>
                    <span className="text-[#ece7df] font-medium mt-1 block">
                      {form.eventDate} · {form.guests}
                    </span>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-4">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#b8904a] via-[#e6c784] to-[#b8904a] px-7 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-[#070709] hover:brightness-110"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Brief Directly to Zain on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRefId(null)}
                    className="inline-flex items-center gap-2 border border-[#d4af6e]/40 px-5 py-4 text-xs uppercase tracking-[0.14em] text-[#f1dca8] hover:border-[#d4af6e] cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Modify Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="surface-onyx-strong p-6 sm:p-9 space-y-8" noValidate>
                {/* Step 1: Production Tier */}
                <div>
                  <label className="block text-xs tracking-[0.18em] uppercase text-[#d4af6e] mb-3">
                    1. Choose Your Production Tier
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {PACKAGE_TIERS.map((tier) => {
                      const selected = form.tier === tier.id;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => updateField('tier', tier.id)}
                          className={`text-left p-4 border transition-all cursor-pointer ${
                            selected
                              ? 'border-[#d4af6e] bg-[#181510]'
                              : 'border-[#d4af6e]/20 bg-[#0b0b10] hover:border-[#d4af6e]/50'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] uppercase tracking-[0.14em] text-[#d4af6e]">
                              {tier.badge}
                            </span>
                            {selected && <Crown className="w-3.5 h-3.5 text-[#f1dca8]" />}
                          </div>
                          <p className="font-display text-xl text-[#ece7df] mt-1">{tier.name}</p>
                          <p className="text-[11px] text-[#9e9689] mt-1 leading-snug">{tier.tagline}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Event Details */}
                <div className="space-y-5">
                  <p className="text-xs tracking-[0.18em] uppercase text-[#d4af6e]">
                    2. Event Specifications
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="eventType" className="block text-xs text-[#b9b0a2] mb-1.5">
                        Event Discipline
                      </label>
                      <select
                        id="eventType"
                        value={form.eventType}
                        onChange={(e) => updateField('eventType', e.target.value)}
                        className={`${inputBase} border-[#d4af6e]/25`}
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="eventDate" className="block text-xs text-[#b9b0a2] mb-1.5">
                        Preferred Event Date *
                      </label>
                      <input
                        id="eventDate"
                        type="date"
                        value={form.eventDate}
                        onChange={(e) => updateField('eventDate', e.target.value)}
                        className={`${inputBase} ${errors.eventDate ? 'border-red-400' : 'border-[#d4af6e]/25'}`}
                      />
                      {errors.eventDate && <p className="mt-1 text-xs text-red-400">{errors.eventDate}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="eventLocation" className="block text-xs text-[#b9b0a2] mb-1.5">
                        City / Venue *
                      </label>
                      <input
                        id="eventLocation"
                        type="text"
                        placeholder="e.g. Dubai · Atlantis Royal / Lahore"
                        value={form.eventLocation}
                        onChange={(e) => updateField('eventLocation', e.target.value)}
                        className={`${inputBase} ${errors.eventLocation ? 'border-red-400' : 'border-[#d4af6e]/25'}`}
                      />
                      {errors.eventLocation && (
                        <p className="mt-1 text-xs text-red-400">{errors.eventLocation}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="guests" className="block text-xs text-[#b9b0a2] mb-1.5">
                        Estimated Guests *
                      </label>
                      <div className="flex gap-2">
                        <input
                          id="guests"
                          type="number"
                          min={10}
                          value={form.guests}
                          onChange={(e) => updateField('guests', e.target.value)}
                          className={`${inputBase} ${errors.guests ? 'border-red-400' : 'border-[#d4af6e]/25'}`}
                        />
                        <div className="hidden sm:flex gap-1">
                          {QUICK_GUEST_OPTIONS.map((g) => (
                            <button
                              key={g}
                              type="button"
                              onClick={() => updateField('guests', g)}
                              className={`px-2.5 text-xs border cursor-pointer ${
                                form.guests === g
                                  ? 'border-[#d4af6e] bg-[#d4af6e] text-[#070709] font-semibold'
                                  : 'border-[#d4af6e]/25 text-[#b9b0a2] hover:border-[#d4af6e]'
                              }`}
                            >
                              {g}
                            </button>
                          ))}
                        </div>
                      </div>
                      {errors.guests && <p className="mt-1 text-xs text-red-400">{errors.guests}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="customBudget" className="block text-xs text-[#b9b0a2] mb-2">
                      Estimated Investment Range (Select or Enter Custom PKR)
                    </label>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {BUDGET_RANGES.map((range) => {
                        const selected = form.budget === range;
                        return (
                          <button
                            key={range}
                            type="button"
                            onClick={() => updateField('budget', range)}
                            className={`px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                              selected
                                ? 'border-[#d4af6e] bg-[#d4af6e]/18 text-[#f1dca8] font-medium'
                                : 'border-[#d4af6e]/20 bg-[#09090e] text-[#9e9689] hover:text-[#ece7df]'
                            }`}
                          >
                            {range}
                          </button>
                        );
                      })}
                    </div>
                    <input
                      id="customBudget"
                      type="text"
                      placeholder="Or type your own custom budget (e.g. PKR 500,000)"
                      value={form.budget}
                      onChange={(e) => updateField('budget', e.target.value)}
                      className={`${inputBase} border-[#d4af6e]/25`}
                    />
                  </div>
                </div>

                {/* Step 3: Contact Details */}
                <div className="space-y-4">
                  <p className="text-xs tracking-[0.18em] uppercase text-[#d4af6e]">
                    3. Your Private Contact
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="fullName" className="block text-xs text-[#b9b0a2] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        placeholder="Your full name"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        className={`${inputBase} ${errors.fullName ? 'border-red-400' : 'border-[#d4af6e]/25'}`}
                      />
                      {errors.fullName && <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs text-[#b9b0a2] mb-1.5">
                        WhatsApp / Phone *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+971 / +92 / +44..."
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        className={`${inputBase} ${errors.phone ? 'border-red-400' : 'border-[#d4af6e]/25'}`}
                      />
                      {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs text-[#b9b0a2] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        className={`${inputBase} ${errors.email ? 'border-red-400' : 'border-[#d4af6e]/25'}`}
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="requirements" className="block text-xs text-[#b9b0a2] mb-1.5">
                      Vision, Theme or Special Requests (Optional)
                    </label>
                    <textarea
                      id="requirements"
                      rows={3}
                      placeholder="Tell us about your dream stage, floral palette, entertainment, or multi-day schedule..."
                      value={form.requirements}
                      onChange={(e) => updateField('requirements', e.target.value)}
                      className={`${inputBase} border-[#d4af6e]/25 resize-y`}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#b8904a] via-[#e6c784] to-[#b8904a] px-8 py-4 text-xs font-semibold tracking-[0.18em] uppercase text-[#070709] hover:brightness-110 active:scale-[0.99] transition-transform cursor-pointer min-h-[54px] shadow-[0_10px_35px_rgba(212,175,110,0.28)]"
                >
                  <CalendarCheck className="w-4 h-4" />
                  Lock My Date &amp; Request Free 3D Concept
                </button>
              </form>
            )}
          </div>

          {/* Right 5 Cols: Live Commission Summary & Guarantees */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="surface-onyx-strong p-7 border-[#d4af6e]/35">
              <div className="flex items-center justify-between border-b border-[#d4af6e]/18 pb-4">
                <span className="text-xs uppercase tracking-[0.18em] text-[#d4af6e]">
                  Live Commission Summary
                </span>
              </div>

              <div className="mt-5 space-y-3.5 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#9e9689]">Production Tier</span>
                  <span className="text-[#f1dca8] font-medium text-right">{activeTier.name}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#9e9689]">Discipline</span>
                  <span className="text-[#ece7df] text-right">{form.eventType}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#9e9689]">Guest Scale</span>
                  <span className="text-[#ece7df] text-right">{form.guests || '—'} Guests</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#9e9689]">Investment</span>
                  <span className="text-[#ece7df] text-right">{form.budget}</span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#d4af6e]/18">
                <p className="text-xs uppercase tracking-[0.14em] text-[#d4af6e] mb-3">
                  Included In {activeTier.name}
                </p>
                <ul className="space-y-2 text-xs text-[#c7bfb2]">
                  {activeTier.inclusions.map((inc) => (
                    <li key={inc} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af6e] shrink-0" />
                      {inc}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="surface-onyx p-6 space-y-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#d4af6e] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-[#ece7df]">Zero-Obligation 3D Concept</p>
                  <p className="text-xs text-[#9e9689] mt-0.5">
                    Receive a custom 3D stage moodboard &amp; itemized budget blueprint before any commitment.
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-[#d4af6e]/15 flex items-center justify-between gap-3">
                <span className="text-xs text-[#9e9689]">Prefer instant chat?</span>
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#f1dca8] hover:text-[#d4af6e]"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Concierge
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
