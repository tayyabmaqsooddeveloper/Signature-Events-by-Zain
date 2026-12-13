import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMAGES } from '../data/brandData';

gsap.registerPlugin(ScrollTrigger);

export function IntroductionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textPlaneRef = useRef<HTMLDivElement>(null);
  const mediaPlaneRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const textPlane = textPlaneRef.current;
    const mediaPlane = mediaPlaneRef.current;
    if (!section || !textPlane || !mediaPlane) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        textPlane,
        { rotateY: 10, rotateX: 6, z: -120, y: 70, opacity: 0.25 },
        {
          rotateY: 0,
          rotateX: 0,
          z: 0,
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 88%',
            end: 'center 52%',
            scrub: 0.8,
          },
        },
      );

      gsap.fromTo(
        mediaPlane,
        { rotateY: -12, y: 90, scale: 0.92, opacity: 0.35 },
        {
          rotateY: 0,
          y: -24,
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            end: 'bottom 20%',
            scrub: 0.9,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="introduction"
      ref={sectionRef}
      className="relative z-10 py-28 lg:py-40 px-5 sm:px-8 lg:px-12 perspective-1600"
    >
      <div className="mx-auto max-w-[1320px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        {/* Left: 3D Perspective Editorial Narrative */}
        <div
          ref={textPlaneRef}
          className="lg:col-span-6 flex flex-col justify-center surface-onyx p-8 sm:p-12 lg:p-14 preserve-3d will-change-transform"
        >
          <p className="text-xs tracking-[0.22em] uppercase text-[#d4af6e] mb-5">
            01. The Atelier Introduction
          </p>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.06] text-[#ece7df] font-medium">
            Architecture, Light, and Ceremony Composed as One
          </h2>

          <p className="mt-7 text-[15px] sm:text-base leading-[1.78] text-[#ece7df]/80 max-w-[58ch]">
            Signature Events by Zain is a multidisciplinary luxury event house founded on a singular
            principle: grand celebrations deserve the spatial precision of haute architecture and the
            emotional resonance of cinema.
          </p>

          <p className="mt-5 text-[15px] sm:text-base leading-[1.78] text-[#9e9689] max-w-[58ch]">
            From sovereign royal weddings and international executive summits to private twilight
            estate dinners, every column, chandelier, floral halo, and lighting cue is authored in 3D
            long before the doors open to your guests.
          </p>

          <div className="mt-10 pt-8 border-t border-[#d4af6e]/18 grid grid-cols-3 gap-6">
            <div>
              <p className="font-display text-2xl sm:text-3xl text-gold-metallic tabular-nums">3D CAD</p>
              <p className="mt-1 text-xs text-[#9e9689]">Spatial Pre-Visualization</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl text-gold-metallic tabular-nums">In-House</p>
              <p className="mt-1 text-xs text-[#9e9689]">Scenic &amp; Floral Fabrication</p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl text-gold-metallic tabular-nums">24/7</p>
              <p className="mt-1 text-xs text-[#9e9689]">Dedicated Show Direction</p>
            </div>
          </div>
        </div>

        {/* Right: Elevated 3D Architectural Photography Frame */}
        <div
          ref={mediaPlaneRef}
          className="lg:col-span-6 relative min-h-[380px] lg:min-h-[540px] border border-[#d4af6e]/25 bg-[#0c0c10] overflow-hidden preserve-3d will-change-transform"
        >
          {!imgError ? (
            <img
              src={IMAGES.heroGrandWedding}
              alt="Grand royal wedding ballroom stage with brushed gold arches, crystal chandeliers, and cascading white orchids"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-[#191510] via-[#0c0c10] to-[#070709] flex items-center justify-center p-8 text-center">
              <span className="font-display text-2xl text-[#d4af6e]">Grand Royal Ballroom Stage</span>
            </div>
          )}

          {/* Measured contrast scrim for bottom editorial caption */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/92 via-[#070709]/25 to-transparent pointer-events-none" />

          <div className="absolute bottom-0 inset-x-0 p-7 sm:p-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-display text-2xl text-[#f3dfb1]">The Sovereign Ballroom</p>
              <p className="mt-1 text-xs text-[#ece7df]/75">
                Brushed Champagne Proscenium · Mirrored Obsidian Deck · Five Crystal Chandeliers
              </p>
            </div>
            <span className="text-xs text-[#d4af6e] tabular-nums tracking-[0.14em] whitespace-nowrap shrink-0">
              DUBAI · 2026
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
