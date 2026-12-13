import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Check, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/brandData';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: PortfolioCategory[] = ['All', 'Weddings', 'Corporate', 'Private', 'Stage'];

interface PortfolioSectionProps {
  onCommissionSimilar: (categoryTitle: string) => void;
}

export function PortfolioSection({ onCommissionSimilar }: PortfolioSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const filteredItems = useMemo(
    () =>
      activeCategory === 'All'
        ? PORTFOLIO_ITEMS
        : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  // Horizontal & undulating vertical 3D motion synced with vertical scroll
  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const frames = Array.from(track.querySelectorAll<HTMLElement>('.portfolio-frame-3d'));
      frames.forEach((frame, i) => {
        const yFrom = i % 2 === 0 ? 55 : -35;
        const rotYFrom = i % 2 === 0 ? 11 : -11;
        gsap.fromTo(
          frame,
          { y: yFrom, rotateY: rotYFrom, scale: 0.93 },
          {
            y: i % 2 === 0 ? -18 : 18,
            rotateY: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              end: 'bottom 20%',
              scrub: 0.85,
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, [activeCategory]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, filteredItems.length]);

  const scrollRail = (direction: -1 | 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const step = Math.max(320, rail.clientWidth * 0.72);
    rail.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const activeLightboxItem: PortfolioItem | null =
    lightboxIndex !== null ? filteredItems[lightboxIndex] ?? null : null;

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="relative z-10 py-28 lg:py-40 px-5 sm:px-8 lg:px-12 perspective-1600"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#d4af6e] mb-4">
              04. Signature Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] text-[#ece7df] font-medium">
              Floating Cinema Gallery of Past Productions
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-4">
            {/* Functional Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter portfolio productions"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#0b0b0f]/92 border border-[#d4af6e]/20"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`px-4 py-2 text-xs font-medium tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[40px] ${
                      isSelected
                        ? 'bg-[#d4af6e] text-[#070709] font-semibold'
                        : 'text-[#ece7df]/75 hover:text-[#f1dca8]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Horizontal Gallery Navigation Buttons */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Scroll gallery left"
                className="inline-flex items-center justify-center w-11 h-11 border border-[#d4af6e]/30 bg-[#0b0b0f]/90 text-[#ece7df] hover:border-[#d4af6e] hover:text-[#f1dca8] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Scroll gallery right"
                className="inline-flex items-center justify-center w-11 h-11 border border-[#d4af6e]/30 bg-[#0b0b0f]/90 text-[#ece7df] hover:border-[#d4af6e] hover:text-[#f1dca8] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal 3D Floating Cinema Frames Rail */}
        <div
          ref={railRef}
          className="overflow-x-auto pb-8 pt-6 -mx-5 px-5 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'thin' }}
        >
          <div
            ref={trackRef}
            className="flex gap-7 lg:gap-10 w-max items-center preserve-3d"
          >
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                className="portfolio-frame-3d snap-center w-[84vw] sm:w-[460px] lg:w-[540px] shrink-0 group surface-onyx overflow-hidden transition-transform duration-300 hover:-translate-y-2 will-change-transform"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="block w-full text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#d4af6e]"
                >
                  {/* Cinema Frame Viewport */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0e0e13]">
                    {!imgErrors[item.id] ? (
                      <img
                        src={item.image}
                        alt={`${item.title} — ${item.location}`}
                        referrerPolicy="no-referrer"
                        onError={() => setImgErrors((prev) => ({ ...prev, [item.id]: true }))}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-106"
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-[#1d170f] via-[#0e0e12] to-[#070709] flex items-center justify-center p-8">
                        <span className="font-display text-2xl text-[#d4af6e]">{item.title}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f]/90 via-transparent to-transparent" />
                    <span className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 bg-[#070709]/80 border border-[#d4af6e]/35 text-[#f1dca8] opacity-80 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>

                  {/* Clean Unboxed Metadata + Editorial Title */}
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#9e9689] tabular-nums">
                      <span className="text-[#d4af6e]">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.guests}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.year}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl sm:text-3xl text-[#ece7df] group-hover:text-[#f1dca8] transition-colors">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#9e9689] line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Screen Production Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040406]/92 p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-lightbox-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="surface-onyx-strong w-full max-w-5xl max-h-[90vh] overflow-y-auto grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[380px] bg-[#0b0b0f]">
                <img
                  src={activeLightboxItem.image}
                  alt={activeLightboxItem.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="text-xs text-[#9e9689] tabular-nums">
                      <span className="text-[#d4af6e]">{activeLightboxItem.category}</span>
                      {' · '}
                      {activeLightboxItem.year}
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(null)}
                      aria-label="Close production preview"
                      className="inline-flex items-center justify-center w-10 h-10 border border-[#d4af6e]/25 text-[#ece7df] hover:border-[#d4af6e] transition-colors cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <h3
                    id="portfolio-lightbox-title"
                    className="mt-3 font-display text-3xl sm:text-4xl text-[#ece7df]"
                  >
                    {activeLightboxItem.title}
                  </h3>

                  <p className="mt-2 text-xs text-[#9e9689] tabular-nums">
                    {activeLightboxItem.location} · {activeLightboxItem.guests}
                  </p>

                  <p className="mt-5 text-sm sm:text-[15px] leading-[1.75] text-[#ece7df]/82">
                    {activeLightboxItem.summary}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#d4af6e]/16">
                    <p className="text-xs tracking-[0.16em] uppercase text-[#9e9689] mb-3">
                      Production Highlights
                    </p>
                    <ul className="space-y-2.5">
                      {activeLightboxItem.highlights.map((hl) => (
                        <li key={hl} className="flex items-center gap-2.5 text-sm text-[#ece7df]/88">
                          <Check className="w-4 h-4 text-[#d4af6e] shrink-0" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#d4af6e]/16 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredItems.length) % filteredItems.length,
                        )
                      }
                      aria-label="Previous production"
                      className="inline-flex items-center justify-center w-10 h-10 border border-[#d4af6e]/25 text-[#ece7df] hover:border-[#d4af6e] cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                      }
                      aria-label="Next production"
                      className="inline-flex items-center justify-center w-10 h-10 border border-[#d4af6e]/25 text-[#ece7df] hover:border-[#d4af6e] cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const cat =
                        activeLightboxItem.category === 'Weddings'
                          ? 'Wedding Planning'
                          : activeLightboxItem.category === 'Corporate'
                            ? 'Corporate Events'
                            : activeLightboxItem.category === 'Stage'
                              ? 'Stage Design & Production'
                              : 'Private Parties';
                      setLightboxIndex(null);
                      onCommissionSimilar(cat);
                    }}
                    className="bg-gradient-to-r from-[#b8904a] via-[#e6c784] to-[#b8904a] px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#070709] hover:brightness-110 transition-all cursor-pointer min-h-[44px]"
                  >
                    Commission Similar Event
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
