import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_PILLARS, SERVICES, type ServiceCategory } from '../data/brandData';

interface ServicesPageProps {
  onBookService: (serviceTitle: string) => void;
}

const SERVICE_CATEGORIES: Array<'All' | ServiceCategory> = [
  'All',
  'Wedding & Cultural',
  'Pre-Wedding',
  'Baby Welcome',
  'Corporate',
];

export default function ServicesPage({ onBookService }: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceCategory>('All');

  const filteredServices =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <div className="relative z-10 pt-28 pb-24 px-5 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1320px]">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-10 border-b border-[#d4af6e]/20">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.24em] uppercase text-[#d4af6e] mb-3">
              01 · 12 Signature Event Services
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#ece7df] leading-[1.04]">
              Bespoke Celebrations &amp; Production
            </h1>
            <p className="mt-4 text-base text-[#b9b0a2] leading-relaxed">
              From Mehndi, Dholki, Baat Pakki, Nikah, Baraat &amp; Walima to Bride/Groom To Be,
              Baby Welcomes, and Corporate Galas — select any service to book with a free 3D concept.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SERVICE_CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#d4af6e] bg-[#d4af6e] text-[#070709] font-semibold'
                      : 'border-[#d4af6e]/25 bg-[#0b0b10] text-[#b9b0a2] hover:text-[#f1dca8]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 12 Services Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group surface-onyx overflow-hidden flex flex-col justify-between transition-colors hover:border-[#d4af6e]/50"
            >
              <div className="h-52 relative overflow-hidden bg-[#0c0c10]">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    service.imagePosition ?? 'object-center'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10] via-transparent to-transparent" />
                <span className="absolute top-3 left-3 bg-[#070709]/85 border border-[#d4af6e]/35 px-2.5 py-1 text-[10px] tracking-[0.16em] text-[#f1dca8]">
                  {service.number} · {service.category}
                </span>
                <span className="absolute bottom-3 right-3 bg-[#070709]/85 border border-[#d4af6e]/25 px-2.5 py-1 text-[10px] tracking-[0.12em] text-[#ece7df]">
                  {service.typicalScale}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl text-[#ece7df] font-medium">
                    {service.title}
                  </h2>
                  <p className="mt-1 text-xs text-[#d4af6e]">{service.subtitle}</p>
                  <p className="mt-2.5 text-xs text-[#b9b0a2] leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-[#ece7df]/85">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af6e] shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onBookService(service.title)}
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#b8904a] via-[#e3c27d] to-[#b8904a] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#070709] hover:brightness-110 cursor-pointer"
                >
                  Book {service.title}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* 4 Experience Pillars */}
        <div className="mt-20 pt-14 border-t border-[#d4af6e]/20">
          <p className="text-xs tracking-[0.24em] uppercase text-[#d4af6e] mb-2">
            Production Standards
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-[#ece7df] font-medium mb-8">
            Four Pillars of Execution
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EXPERIENCE_PILLARS.map((pillar) => (
              <div key={pillar.number} className="surface-onyx p-6 flex flex-col justify-between">
                <div>
                  <span className="text-xs tracking-[0.18em] text-[#d4af6e]">{pillar.number}</span>
                  <h3 className="font-display text-2xl text-[#ece7df] mt-2">{pillar.title}</h3>
                  <p className="mt-2 text-xs text-[#9e9689] leading-relaxed">{pillar.description}</p>
                </div>
                <p className="mt-5 pt-3 border-t border-[#d4af6e]/15 text-xs font-medium text-[#f1dca8]">
                  {pillar.metric}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
