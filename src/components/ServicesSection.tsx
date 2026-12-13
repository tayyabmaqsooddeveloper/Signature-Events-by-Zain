import { type MouseEvent, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SERVICES, type ServiceItem } from '../data/brandData';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceTitle: string) => void;
}

interface FloatingServiceCardProps {
  service: ServiceItem;
  index: number;
  onInspect: (service: ServiceItem) => void;
}

function FloatingServiceCard({ service, index, onInspect }: FloatingServiceCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [imgError, setImgError] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 10,
      ry: (px - 0.5) * 12,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  // Subtle vertical editorial stagger on desktop to create floating 3D spatial depth
  const verticalOffset = index % 2 === 1 ? 'lg:mt-10' : '';

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onInspect(service)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.hovered
          ? `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(14px)`
          : 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
      }}
      className={`service-card-3d group relative flex flex-col text-left surface-onyx overflow-hidden transition-transform duration-200 ease-out cursor-pointer focus-visible:ring-2 focus-visible:ring-[#d4af6e] ${verticalOffset}`}
    >
      {/* Dynamic champagne specular highlight following cursor */}
      <div
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
        style={{
          opacity: tilt.hovered ? 1 : 0,
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(241,220,168,0.16) 0%, rgba(212,175,110,0.03) 42%, transparent 72%)`,
        }}
      />

      {/* Photography viewport */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0e0e13]">
        {!imgError ? (
          <img
            src={service.image}
            alt={`${service.title} — ${service.subtitle}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-108 ${
              service.imagePosition ?? 'object-center'
            }`}
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-[#1b160f] via-[#0e0e12] to-[#070709] flex items-center justify-center p-6">
            <span className="font-display text-xl text-[#d4af6e]">{service.title}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-[#0c0c10]/20 to-transparent" />
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex items-center justify-between text-xs text-[#9e9689] mb-3">
            <span className="tabular-nums tracking-[0.16em] text-[#d4af6e]">{service.number}.</span>
            <span>{service.typicalScale}</span>
          </div>

          <h3 className="font-display text-2xl sm:text-[1.7rem] leading-tight text-[#ece7df] group-hover:text-[#f1dca8] transition-colors">
            {service.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#9e9689] line-clamp-3">
            {service.description}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#d4af6e]/15 flex items-center justify-between text-xs tracking-[0.12em] uppercase text-[#d4af6e]">
          <span>Explore Discipline</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </button>
  );
}

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.service-card-3d'));
    const ctx = gsap.context(() => {
      cards.forEach((card, i) => {
        const fromRotY = i % 2 === 0 ? -9 : 9;
        gsap.fromTo(
          card,
          {
            y: 80 + (i % 4) * 18,
            rotateX: 11,
            rotateY: fromRotY,
            opacity: 0.15,
          },
          {
            y: 0,
            rotateX: 0,
            rotateY: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              end: 'top 48%',
              scrub: 0.75,
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // Close modal on Escape
  useEffect(() => {
    if (!selectedService) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedService]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative z-10 py-28 lg:py-40 px-5 sm:px-8 lg:px-12 perspective-1600"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 lg:mb-20">
          <p className="text-xs tracking-[0.22em] uppercase text-[#d4af6e] mb-4">
            02. Our Services
          </p>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] text-[#ece7df] font-medium">
            Eight Disciplines of Bespoke Event Architecture
          </h2>
          <p className="mt-5 text-[15px] sm:text-base leading-[1.72] text-[#9e9689] max-w-[60ch]">
            Every celebration is tailored from the ground up. Select any discipline below to inspect
            our production scope and direct inquiry options.
          </p>
        </div>

        {/* 3D Floating Service Cards Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-start"
        >
          {SERVICES.map((service, index) => (
            <FloatingServiceCard
              key={service.id}
              service={service}
              index={index}
              onInspect={setSelectedService}
            />
          ))}
        </div>
      </div>

      {/* Interactive Service Dossier Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040406]/88 p-4 sm:p-8"
            onClick={() => setSelectedService(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="surface-onyx-strong w-full max-w-4xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
            >
              <div className="md:col-span-5 relative min-h-[240px] md:min-h-full bg-[#0d0d12]">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0e]/85 via-transparent to-transparent" />
              </div>

              <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs tracking-[0.2em] uppercase text-[#d4af6e] tabular-nums">
                        {selectedService.number}. Discipline Dossier · {selectedService.typicalScale}
                      </p>
                      <h3
                        id="service-modal-title"
                        className="mt-2 font-display text-3xl sm:text-4xl text-[#ece7df]"
                      >
                        {selectedService.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedService(null)}
                      aria-label="Close service details"
                      className="inline-flex items-center justify-center w-10 h-10 border border-[#d4af6e]/25 text-[#ece7df] hover:border-[#d4af6e] hover:text-[#f1dca8] transition-colors shrink-0 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="mt-5 text-[15px] leading-[1.75] text-[#ece7df]/82">
                    {selectedService.description}
                  </p>

                  <div className="mt-7 pt-6 border-t border-[#d4af6e]/16">
                    <p className="text-xs tracking-[0.18em] uppercase text-[#9e9689] mb-4">
                      Core Production Deliverables
                    </p>
                    <ul className="space-y-3">
                      {selectedService.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-3 text-sm text-[#ece7df]/90">
                          <Check className="w-4 h-4 text-[#d4af6e] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedService.title;
                      setSelectedService(null);
                      onSelectServiceForBooking(title);
                    }}
                    className="bg-gradient-to-r from-[#b8904a] via-[#e6c784] to-[#b8904a] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#070709] hover:brightness-110 transition-all cursor-pointer min-h-[44px]"
                  >
                    Request Proposal for {selectedService.title}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
