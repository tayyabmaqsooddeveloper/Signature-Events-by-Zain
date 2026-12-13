import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { IMAGES, METHODOLOGY_STEPS, TESTIMONIALS } from '../data/brandData';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const story = storyRef.current;
    const steps = stepsRef.current;
    if (!section || !story || !steps) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        story,
        { rotateX: 9, y: 65, opacity: 0.2 },
        {
          rotateX: 0,
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 85%',
            end: 'top 35%',
            scrub: 0.8,
          },
        },
      );

      const stepCards = Array.from(steps.querySelectorAll<HTMLElement>('.method-step-3d'));
      stepCards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 55 + i * 16, rotateY: i % 2 === 0 ? -8 : 8, opacity: 0.2 },
          {
            y: 0,
            rotateY: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              end: 'top 52%',
              scrub: 0.75,
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 py-28 lg:py-40 px-5 sm:px-8 lg:px-12 perspective-1600"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Brand Story Header + Editorial Portrait Split */}
        <div
          ref={storyRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch preserve-3d will-change-transform"
        >
          <div className="lg:col-span-7 surface-onyx p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
            <p className="text-xs tracking-[0.22em] uppercase text-[#d4af6e] mb-4">
              05. About The House of Zain
            </p>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] leading-[1.06] text-[#ece7df] font-medium">
              Crafted Like Haute Couture. Directed Like Cinema.
            </h2>

            <p className="mt-7 text-[15px] sm:text-base leading-[1.8] text-[#ece7df]/84 max-w-[62ch]">
              Founded by creative director Zain, our studio bridges architectural spatial design and
              live theatrical production. We do not rent generic backdrops or recycle templates—every
              proscenium arch, mirrored catwalk, floral chandelier, and candlelit tablescape is
              imagined exclusively for one night and one family or institution.
            </p>

            <p className="mt-5 text-[15px] sm:text-base leading-[1.8] text-[#9e9689] max-w-[62ch]">
              Our ateliers in Dubai and London bring together scenic architects, lighting programmers,
              botanical sculptors, and senior show callers who take total accountability for every
              structural calculation and every guest emotion.
            </p>

            <div className="mt-9 pt-7 border-t border-[#d4af6e]/18 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-[#9e9689]">
              <span className="text-[#f1dca8] font-display text-lg italic">
                &ldquo;Luxury is never loud—it is felt in the proportion of a room and the stillness of light.&rdquo;
              </span>
              <span>Zain · Creative Director &amp; Founder</span>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[340px] lg:min-h-full border border-[#d4af6e]/25 bg-[#0b0b0f] overflow-hidden">
            {!imgError ? (
              <img
                src={IMAGES.privateSoiree}
                alt="Intimate twilight estate dining pavilion designed by Signature Events by Zain"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-[#1d170f] via-[#0e0e12] to-[#070709] flex items-center justify-center p-8">
                <span className="font-display text-2xl text-[#d4af6e]">The House of Zain</span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#070709]/88 via-transparent to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-7">
              <p className="text-xs tracking-[0.18em] uppercase text-[#d4af6e]">Atelier Philosophy</p>
              <p className="mt-1 font-display text-2xl text-[#ece7df]">
                Bespoke Spatial Direction Across 14 Cities
              </p>
            </div>
          </div>
        </div>

        {/* 3-Step Atelier Methodology */}
        <div
          ref={stepsRef}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 preserve-3d"
        >
          {METHODOLOGY_STEPS.map((step) => (
            <div
              key={step.number}
              className="method-step-3d surface-onyx p-7 sm:p-9 will-change-transform"
            >
              <p className="font-display text-3xl text-gold-metallic tabular-nums">{step.number}.</p>
              <h3 className="mt-4 font-display text-2xl text-[#ece7df]">{step.title}</h3>
              <p className="mt-3 text-sm leading-[1.75] text-[#9e9689]">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Attributable Client Testimonials */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.author}
              className="surface-onyx p-8 sm:p-10 flex flex-col justify-between"
            >
              <p className="font-display italic text-xl sm:text-2xl leading-[1.5] text-[#ece7df]/92">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-7 pt-5 border-t border-[#d4af6e]/16 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                <div>
                  <span className="text-[#f1dca8] font-medium text-sm">{item.author}</span>
                  <span className="text-[#9e9689]"> · {item.role}</span>
                </div>
                <span className="text-[#9e9689] tabular-nums">{item.event}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
