import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { CONTACT_INFO } from '../data/brandData';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

export function HeroSection({ onBookClick, onExploreClick }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const titleWrap = titleWrapRef.current;
    const sub = subRef.current;
    if (!section || !titleWrap || !sub) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Scroll-driven 3D camera-flythrough perspective zoom on the hero typography
      gsap.to(titleWrap, {
        scale: 1.24,
        yPercent: -18,
        rotateX: 12,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.7,
        },
      });

      gsap.to(sub, {
        yPercent: -35,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: '10% top',
          end: '75% top',
          scrub: 0.6,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative z-10 min-h-[115vh] flex flex-col justify-between pt-28 pb-12 px-5 sm:px-8 lg:px-12 perspective-1600"
    >
      {/* Top quiet architectural context line */}
      <div className="mx-auto w-full max-w-[1320px] flex items-center justify-between text-xs text-[#9e9689] tracking-[0.12em]">
        <span>Bespoke Event Architecture</span>
        <span className="hidden sm:inline">Dubai · London · Riyadh</span>
      </div>

      {/* Central 3D Metallic Brand Stage Typography */}
      <div
        ref={titleWrapRef}
        className="mx-auto w-full max-w-[1200px] text-center my-auto py-14 preserve-3d will-change-transform"
      >
        <p className="text-xs sm:text-sm tracking-[0.26em] uppercase text-[#d4af6e] mb-5">
          Luxury Event Management &amp; Theatrical Production
        </p>

        <h1 className="font-display font-medium tracking-[0.06em] leading-[0.95] text-gold-metallic drop-shadow-[0_14px_40px_rgba(0,0,0,0.85)]">
          <span className="block text-[clamp(2.85rem,7.6vw,6.4rem)]">SIGNATURE EVENTS</span>
          <span className="block mt-2 text-[clamp(1.65rem,3.6vw,3.15rem)] tracking-[0.26em] text-[#f3dfb1]">
            BY ZAIN
          </span>
        </h1>

        <div className="mx-auto mt-7 h-px w-28 bg-gradient-to-r from-transparent via-[#d4af6e] to-transparent" />

        <p className="mx-auto mt-7 max-w-xl font-display italic text-xl sm:text-2xl lg:text-[1.75rem] text-[#ece7df]/92 tracking-[0.02em]">
          &ldquo;{CONTACT_INFO.tagline}&rdquo;
        </p>

        <div ref={subRef} className="mt-10 flex flex-wrap items-center justify-center gap-5">
          <button
            type="button"
            onClick={onBookClick}
            className="bg-gradient-to-r from-[#b8904a] via-[#e6c784] to-[#b8904a] px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-[#070709] transition-transform duration-200 hover:brightness-110 active:scale-[0.98] whitespace-nowrap cursor-pointer min-h-[48px]"
          >
            Reserve Your Event
          </button>
          <button
            type="button"
            onClick={onExploreClick}
            className="border border-[#d4af6e]/45 bg-[#0a0a0e]/75 px-8 py-4 text-xs font-medium tracking-[0.16em] uppercase text-[#f1dca8] transition-colors duration-200 hover:border-[#d4af6e] hover:bg-[#141419]/90 whitespace-nowrap cursor-pointer min-h-[48px]"
          >
            Enter The 3D Showcase
          </button>
        </div>
      </div>

      {/* Bottom Scroll Invitation */}
      <div className="mx-auto w-full max-w-[1320px] flex items-end justify-between text-xs text-[#9e9689]">
        <span className="hidden md:inline tracking-[0.08em]">
          Scroll to travel through the architectural venue
        </span>
        <button
          type="button"
          onClick={onExploreClick}
          className="mx-auto md:mx-0 inline-flex items-center gap-2.5 text-[#d4af6e] hover:text-[#f1dca8] tracking-[0.16em] uppercase text-[11px] py-2 cursor-pointer transition-colors"
        >
          <span>Scroll to Explore</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
        <span className="hidden md:inline tabular-nums tracking-[0.12em]">Chapter 01 / 07</span>
      </div>
    </section>
  );
}
