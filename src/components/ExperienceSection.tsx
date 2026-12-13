import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { CREDENTIALS, EXPERIENCE_PILLARS } from '../data/brandData';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Scroll-driven depth parallax & subtle 3D cinematic frame tilt
      gsap.fromTo(
        frame,
        { rotateY: -8, scale: 0.94, y: 40 },
        {
          rotateY: 3,
          scale: 1.02,
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 0.9,
          },
        },
      );

      // Sync active sensory chapter automatically as user scrolls through the venue section
      ScrollTrigger.create({
        trigger: section,
        start: 'top 50%',
        end: 'bottom 55%',
        onUpdate: (self) => {
          const idx = Math.min(
            EXPERIENCE_PILLARS.length - 1,
            Math.floor(self.progress * EXPERIENCE_PILLARS.length),
          );
          setActiveIndex(idx);
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const current = EXPERIENCE_PILLARS[activeIndex];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative z-10 py-28 lg:py-40 px-5 sm:px-8 lg:px-12 perspective-1600"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 lg:mb-18">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#d4af6e] mb-4">
              03. Our Experience
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] text-[#ece7df] font-medium">
              Step Inside a Living Venue Production
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#9e9689] max-w-md">
            Scroll through the venue or select a chapter to inspect how lighting, floral engineering,
            and monumental staging unite inside every ballroom.
          </p>
        </div>

        {/* Main 2-Column Layered Parallax Venue Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Interactive Chapter Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {EXPERIENCE_PILLARS.map((pillar, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={pillar.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left p-6 transition-all duration-300 cursor-pointer border ${
                    isActive
                      ? 'bg-[#131217]/95 border-[#d4af6e]/65'
                      : 'bg-[#0a0a0e]/78 border-[#d4af6e]/14 hover:border-[#d4af6e]/38'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 text-xs">
                    <span className="tabular-nums tracking-[0.16em] text-[#d4af6e]">
                      {pillar.number}.
                    </span>
                    <span className="text-[#9e9689] tabular-nums">{pillar.metric}</span>
                  </div>
                  <h3
                    className={`mt-2.5 font-display text-2xl transition-colors ${
                      isActive ? 'text-[#f3dfb1]' : 'text-[#ece7df]/85'
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed transition-colors ${
                      isActive ? 'text-[#ece7df]/82' : 'text-[#9e9689]'
                    }`}
                  >
                    {pillar.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Right: 3D Perspective Layered Cinema Frame */}
          <div
            ref={frameRef}
            className="lg:col-span-7 relative min-h-[420px] lg:min-h-[580px] border border-[#d4af6e]/30 bg-[#0b0b0f] overflow-hidden preserve-3d will-change-transform"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.number}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                {!imgErrors[activeIndex] ? (
                  <img
                    src={current.image}
                    alt={current.title}
                    referrerPolicy="no-referrer"
                    onError={() => setImgErrors((prev) => ({ ...prev, [activeIndex]: true }))}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-[#1d170f] via-[#0d0d11] to-[#070709] flex items-center justify-center p-10">
                    <span className="font-display text-3xl text-[#d4af6e]">{current.title}</span>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/94 via-[#070709]/25 to-transparent pointer-events-none" />

            <div className="absolute bottom-0 inset-x-0 p-7 sm:p-10">
              <p className="text-xs tracking-[0.2em] uppercase text-[#d4af6e] tabular-nums">
                Chapter {current.number} · {current.metric}
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl text-[#ece7df]">
                {current.title}
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#ece7df]/80 max-w-2xl">
                {current.description}
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width Quantified Proof Strip Placed Directly Adjacent to Experience Claims */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-[#d4af6e]/20 bg-[#0b0b0f]/90 divide-y lg:divide-y-0 lg:divide-x divide-[#d4af6e]/16">
          {CREDENTIALS.map((metric) => (
            <div key={metric.label} className="p-6 sm:p-8">
              <p className="font-display text-3xl sm:text-4xl text-gold-metallic tabular-nums">
                {metric.value}
              </p>
              <p className="mt-2 text-sm font-medium text-[#ece7df]">{metric.label}</p>
              <p className="mt-1 text-xs text-[#9e9689]">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
