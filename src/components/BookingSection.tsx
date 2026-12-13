import { type FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, RotateCcw } from 'lucide-react';
import { BUDGET_RANGES, CONTACT_INFO, SERVICES } from '../data/brandData';

interface BookingSectionProps {
  preselectedEventType: string;
}

interface BookingFormState {
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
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
  eventType?: string;
  eventDate?: string;
  eventLocation?: string;
  guests?: string;
  budget?: string;
}

const INITIAL_FORM: BookingFormState = {
  fullName: '',
  phone: '',
  email: '',
  eventType: SERVICES[0].title,
  eventDate: '',
  eventLocation: '',
  guests: '',
  budget: BUDGET_RANGES[2],
  requirements: '',
};

export function BookingSection({ preselectedEventType }: BookingSectionProps) {
  const [form, setForm] = useState<BookingFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRefId, setSubmittedRefId] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedEventType) {
      setForm((prev) => ({ ...prev, eventType: preselectedEventType }));
      setSubmittedRefId(null);
    }
  }, [preselectedEventType]);

  const updateField = <K extends keyof BookingFormState>(key: K, value: BookingFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const cleanDigits = form.phone.replace(/\D/g, '');
    if (cleanDigits.length < 7) {
      next.phone = 'Please enter a valid contact phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.eventType) {
      next.eventType = 'Please select an event discipline.';
    }
    if (!form.eventDate) {
      next.eventDate = 'Please select a preferred event date.';
    }
    if (form.eventLocation.trim().length < 2) {
      next.eventLocation = 'Please enter the city or venue location.';
    }
    const guestCount = Number(form.guests);
    if (!form.guests || Number.isNaN(guestCount) || guestCount < 10) {
      next.guests = 'Please enter an estimated guest count (minimum 10).';
    }
    if (!form.budget) {
      next.budget = 'Please choose an estimated investment range.';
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
  };

  const whatsappBriefUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Signature Events by Zain, I just submitted booking inquiry ${submittedRefId ?? ''} for ${form.eventType} on ${form.eventDate} in ${form.eventLocation} (${form.guests} guests, budget ${form.budget}). Name: ${form.fullName}.`,
  )}`;

  const inputBase =
    'w-full bg-[#09090d] border px-4 py-3.5 text-sm text-[#ece7df] placeholder:text-[#7c756a] transition-colors focus:outline-none focus:border-[#d4af6e] min-h-[48px]';

  return (
    <section
      id="book"
      className="relative z-10 py-28 lg:py-40 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Editorial Consultation Brief */}
        <div className="lg:col-span-5 surface-onyx p-8 sm:p-11">
          <p className="text-xs tracking-[0.22em] uppercase text-[#d4af6e] mb-4">
            06. Book Your Event
          </p>
          <h2 className="font-display text-3xl sm:text-5xl leading-[1.06] text-[#ece7df] font-medium">
            Begin Your Private Production Consultation
          </h2>
          <p className="mt-6 text-[15px] leading-[1.78] text-[#9e9689]">
            We commission a strictly limited number of full-scale celebrations each season to
            guarantee Zain&apos;s personal creative direction on every event. Share your vision and
            our concierge team will respond within 24 hours with a tailored design consultation
            appointment.
          </p>

          <div className="mt-9 pt-7 border-t border-[#d4af6e]/18 space-y-5 text-sm">
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#d4af6e]">
                Private Atelier Consultations
              </p>
              <p className="mt-1 text-[#ece7df]/85">{CONTACT_INFO.studio}</p>
            </div>
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#d4af6e]">
                Direct Concierge Desk
              </p>
              <p className="mt-1 text-[#ece7df]/85 tabular-nums">{CONTACT_INFO.phone}</p>
              <p className="mt-0.5 text-[#9e9689]">{CONTACT_INFO.email}</p>
            </div>
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#d4af6e]">
                Response Commitment
              </p>
              <p className="mt-1 text-[#9e9689]">
                Dedicated senior producer assigned within 24 business hours, including preliminary
                venue feasibility and spatial scope review.
              </p>
            </div>
          </div>
        </div>

        {/* Right Luxury Gold & Black Consultation Form */}
        <div className="lg:col-span-7 surface-onyx-strong p-8 sm:p-11 lg:p-12">
          {submittedRefId ? (
            <div className="py-6">
              <div className="inline-flex items-center gap-3 text-[#d4af6e]">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <span className="text-xs tracking-[0.2em] uppercase font-semibold">
                  Consultation Dossier Registered · {submittedRefId}
                </span>
              </div>

              <h3 className="mt-5 font-display text-3xl sm:text-4xl text-[#ece7df]">
                Thank You, {form.fullName}. Your Date Request Has Been Received.
              </h3>

              <p className="mt-4 text-[15px] leading-relaxed text-[#9e9689]">
                Our senior production concierge has logged your brief for{' '}
                <span className="text-[#f1dca8]">{form.eventType}</span> in{' '}
                <span className="text-[#f1dca8]">{form.eventLocation}</span> on{' '}
                <span className="text-[#f1dca8] tabular-nums">{form.eventDate}</span>. We will reach
                out via email and phone within 24 hours.
              </p>

              <div className="mt-7 p-6 bg-[#08080b] border border-[#d4af6e]/20 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[#9e9689] block">Event Discipline</span>
                  <span className="text-[#ece7df] text-sm mt-0.5 block">{form.eventType}</span>
                </div>
                <div>
                  <span className="text-[#9e9689] block">Preferred Date</span>
                  <span className="text-[#ece7df] text-sm mt-0.5 block tabular-nums">
                    {form.eventDate}
                  </span>
                </div>
                <div>
                  <span className="text-[#9e9689] block">Guest Count</span>
                  <span className="text-[#ece7df] text-sm mt-0.5 block tabular-nums">
                    {form.guests} Guests
                  </span>
                </div>
                <div>
                  <span className="text-[#9e9689] block">Estimated Investment</span>
                  <span className="text-[#ece7df] text-sm mt-0.5 block tabular-nums">
                    {form.budget}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappBriefUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#b8904a] via-[#e6c784] to-[#b8904a] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#070709] hover:brightness-110 transition-all min-h-[46px]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Fast-Track Brief on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRefId(null);
                    setForm(INITIAL_FORM);
                  }}
                  className="inline-flex items-center gap-2 border border-[#d4af6e]/35 px-5 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#ece7df] hover:border-[#d4af6e] hover:text-[#f1dca8] transition-colors cursor-pointer min-h-[46px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Submit Another Event</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* 1. Full Name */}
                <div>
                  <label
                    htmlFor="booking-fullname"
                    className="block text-xs tracking-[0.14em] uppercase text-[#d4af6e] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="booking-fullname"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g. Nadia Al-Mansoor"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`${inputBase} ${
                      errors.fullName ? 'border-rose-400/80' : 'border-[#d4af6e]/25'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-300" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* 2. Phone Number */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs tracking-[0.14em] uppercase text-[#d4af6e] mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+971 50 000 0000"
                    aria-invalid={Boolean(errors.phone)}
                    className={`${inputBase} tabular-nums ${
                      errors.phone ? 'border-rose-400/80' : 'border-[#d4af6e]/25'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-rose-300" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* 3. Email */}
                <div>
                  <label
                    htmlFor="booking-email"
                    className="block text-xs tracking-[0.14em] uppercase text-[#d4af6e] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="booking-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="name@domain.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`${inputBase} ${
                      errors.email ? 'border-rose-400/80' : 'border-[#d4af6e]/25'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-300" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* 4. Event Type */}
                <div>
                  <label
                    htmlFor="booking-type"
                    className="block text-xs tracking-[0.14em] uppercase text-[#d4af6e] mb-2"
                  >
                    Event Type
                  </label>
                  <select
                    id="booking-type"
                    value={form.eventType}
                    onChange={(e) => updateField('eventType', e.target.value)}
                    className={`${inputBase} border-[#d4af6e]/25 cursor-pointer`}
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title} className="bg-[#0a0a0e] text-[#ece7df]">
                        {svc.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* 5. Event Date */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs tracking-[0.14em] uppercase text-[#d4af6e] mb-2"
                  >
                    Event Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    value={form.eventDate}
                    onChange={(e) => updateField('eventDate', e.target.value)}
                    aria-invalid={Boolean(errors.eventDate)}
                    className={`${inputBase} tabular-nums [color-scheme:dark] ${
                      errors.eventDate ? 'border-rose-400/80' : 'border-[#d4af6e]/25'
                    }`}
                  />
                  {errors.eventDate && (
                    <p className="mt-1.5 text-xs text-rose-300" role="alert">
                      {errors.eventDate}
                    </p>
                  )}
                </div>

                {/* 6. Event Location */}
                <div>
                  <label
                    htmlFor="booking-location"
                    className="block text-xs tracking-[0.14em] uppercase text-[#d4af6e] mb-2"
                  >
                    Event Location
                  </label>
                  <input
                    id="booking-location"
                    type="text"
                    required
                    value={form.eventLocation}
                    onChange={(e) => updateField('eventLocation', e.target.value)}
                    placeholder="City or Preferred Venue"
                    aria-invalid={Boolean(errors.eventLocation)}
                    className={`${inputBase} ${
                      errors.eventLocation ? 'border-rose-400/80' : 'border-[#d4af6e]/25'
                    }`}
                  />
                  {errors.eventLocation && (
                    <p className="mt-1.5 text-xs text-rose-300" role="alert">
                      {errors.eventLocation}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* 7. Number of Guests */}
                <div>
                  <label
                    htmlFor="booking-guests"
                    className="block text-xs tracking-[0.14em] uppercase text-[#d4af6e] mb-2"
                  >
                    Number of Guests
                  </label>
                  <input
                    id="booking-guests"
                    type="number"
                    min={10}
                    max={10000}
                    required
                    value={form.guests}
                    onChange={(e) => updateField('guests', e.target.value)}
                    placeholder="e.g. 450"
                    aria-invalid={Boolean(errors.guests)}
                    className={`${inputBase} tabular-nums ${
                      errors.guests ? 'border-rose-400/80' : 'border-[#d4af6e]/25'
                    }`}
                  />
                  {errors.guests && (
                    <p className="mt-1.5 text-xs text-rose-300" role="alert">
                      {errors.guests}
                    </p>
                  )}
                </div>

                {/* 8. Estimated Budget */}
                <div>
                  <label
                    htmlFor="booking-budget"
                    className="block text-xs tracking-[0.14em] uppercase text-[#d4af6e] mb-2"
                  >
                    Estimated Budget
                  </label>
                  <select
                    id="booking-budget"
                    value={form.budget}
                    onChange={(e) => updateField('budget', e.target.value)}
                    className={`${inputBase} tabular-nums border-[#d4af6e]/25 cursor-pointer`}
                  >
                    {BUDGET_RANGES.map((range) => (
                      <option key={range} value={range} className="bg-[#0a0a0e] text-[#ece7df]">
                        {range}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 9. Additional Requirements */}
              <div>
                <label
                  htmlFor="booking-requirements"
                  className="block text-xs tracking-[0.14em] uppercase text-[#d4af6e] mb-2"
                >
                  Additional Requirements
                </label>
                <textarea
                  id="booking-requirements"
                  rows={4}
                  value={form.requirements}
                  onChange={(e) => updateField('requirements', e.target.value)}
                  placeholder="Share architectural themes, floral preferences, entertainment ideas, or multi-day schedule details..."
                  className="w-full bg-[#09090d] border border-[#d4af6e]/25 px-4 py-3.5 text-sm text-[#ece7df] placeholder:text-[#7c756a] transition-colors focus:outline-none focus:border-[#d4af6e] resize-y"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#9e9689]">
                  Strictly confidential. Reviewed personally by our senior directors.
                </p>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-[#b8904a] via-[#e6c784] to-[#b8904a] px-9 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-[#070709] hover:brightness-110 active:scale-[0.99] transition-all whitespace-nowrap cursor-pointer min-h-[48px]"
                >
                  Submit Private Inquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
