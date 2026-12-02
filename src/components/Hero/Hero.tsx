import React, { Suspense, lazy, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Layers, Code2, Cpu } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { gsap, useGSAP, prefersReducedMotion } from '../../animations/gsapConfig';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { FloatingCard } from '../FloatingCard/FloatingCard';
import { MagneticButton } from '../MagneticButton/MagneticButton';

const HeroScene = lazy(() => import('../../three/HeroScene'));

interface HeroProps {
  ready: boolean;
}

export const Hero: React.FC<HeroProps> = ({ ready }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollProgressRef = useRef<number>(0);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return;

      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.hero-kicker', {
        y: 22,
        opacity: 0,
        duration: 0.7,
      })
        .from(
          '.hero-name-char',
          {
            yPercent: 115,
            opacity: 0,
            duration: 0.85,
            stagger: 0.032,
          },
          '-=0.45',
        )
        .from(
          '.hero-headline-word',
          {
            yPercent: 110,
            opacity: 0,
            duration: 0.75,
            stagger: 0.05,
          },
          '-=0.55',
        )
        .from(
          '.hero-subcopy',
          {
            y: 20,
            opacity: 0,
            duration: 0.65,
          },
          '-=0.4',
        )
        .from(
          '.hero-cta-group',
          {
            y: 18,
            opacity: 0,
            duration: 0.6,
          },
          '-=0.45',
        )
        .from(
          '.hero-floating-node',
          {
            y: 34,
            opacity: 0,
            scale: 0.94,
            duration: 0.8,
            stagger: 0.14,
          },
          '-=0.5',
        );

      gsap.to(scrollProgressRef, {
        current: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    },
    { scope: sectionRef, dependencies: [ready] },
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const nameTokens = PROFILE.name.toUpperCase().split('');
  const headlineWords = PROFILE.heroHeadline.split(' ');

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-10 px-6 md:px-10 overflow-hidden bg-[#050507]"
    >
      {/* Ambient radial lighting backdrop underneath WebGL */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(139,92,246,0.16),transparent_42%),radial-gradient(circle_at_64%_62%,rgba(200,255,46,0.09),transparent_38%)]"
      />

      {/* Interactive 3D WebGL Scene */}
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_70%_45%,rgba(139,92,246,0.18),#050507_70%)]"
          />
        }
      >
        <HeroScene scrollProgressRef={scrollProgressRef} reducedMotion={reducedMotion} />
      </Suspense>

      {/* Main Editorial Content Layer */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-7 pt-6 lg:pt-0">
          {/* Clean unboxed metadata kicker */}
          <div className="hero-kicker flex flex-wrap items-center gap-3 text-xs sm:text-sm tracking-wide text-[#a1a1b0]">
            <span className="text-[#C8FF2E] font-medium">{PROFILE.rolePrimary}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.roleSecondary}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">2026 Edition</span>
          </div>

          {/* Dominant Expressive Identity */}
          <h1
            aria-label="Aman Kumar"
            className="font-display text-5xl sm:text-7xl lg:text-[5.4rem] xl:text-[6.2rem] font-extrabold tracking-[-0.035em] leading-[0.95] text-[#F5F5F7]"
          >
            <span className="inline-flex flex-wrap">
              {nameTokens.map((char, idx) => (
                <span key={`${char}-${idx}`} className="reveal-mask">
                  <span className="hero-name-char inline-block">
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                </span>
              ))}
            </span>
          </h1>

          {/* Editorial Headline */}
          <p className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-[#F5F5F7]/95 max-w-2xl leading-[1.15] [text-wrap:balance]">
            {headlineWords.map((word, idx) => (
              <span key={`${word}-${idx}`} className="reveal-mask mr-[0.26em]">
                <span className="hero-headline-word inline-block">{word}</span>
              </span>
            ))}
          </p>

          {/* Supporting narrative */}
          <p className="hero-subcopy text-base sm:text-lg text-[#a1a1b0] max-w-xl leading-relaxed">
            {PROFILE.heroSubtext}
          </p>

          {/* Magnetic CTA Actions */}
          <div className="hero-cta-group flex flex-wrap items-center gap-4 pt-2">
            <MagneticButton
              variant="primary"
              onClick={() => scrollToSection('projects')}
              cursorLabel="Explore"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              variant="secondary"
              onClick={() => scrollToSection('contact')}
              cursorLabel="Connect"
            >
              <span>Let&apos;s Connect</span>
            </MagneticButton>
          </div>
        </div>

        {/* Spatial Floating Technology & Identity Cards orbiting the 3D viewport */}
        <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-[480px] flex flex-col sm:flex-row lg:block gap-4 items-stretch lg:pointer-events-auto">
          <div className="hero-floating-node lg:absolute lg:top-6 lg:right-2 lg:w-64">
            <FloatingCard
              variant="glass"
              floatAmplitude={10}
              floatDuration={4.2}
              floatDelay={0}
              idleRotateZ={0.9}
              className="p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-[#C8FF2E] font-medium">Architecture</p>
                  <p className="font-display text-base font-semibold text-[#F5F5F7] mt-1">
                    MERN Stack Systems
                  </p>
                  <p className="text-xs text-[#a1a1b0] mt-1">
                    React · Node.js · Express · MongoDB
                  </p>
                </div>
                <Layers className="w-4 h-4 text-[#C8FF2E] shrink-0 mt-0.5" aria-hidden="true" />
              </div>
            </FloatingCard>
          </div>

          <div className="hero-floating-node lg:absolute lg:bottom-24 lg:left-0 lg:w-64">
            <FloatingCard
              variant="glass"
              floatAmplitude={12}
              floatDuration={5.1}
              floatDelay={0.6}
              idleRotateZ={-0.8}
              className="p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-[#8B5CF6] font-medium">Spatial Web</p>
                  <p className="font-display text-base font-semibold text-[#F5F5F7] mt-1">
                    Three.js &amp; GSAP Motion
                  </p>
                  <p className="text-xs text-[#a1a1b0] mt-1">
                    WebGL Depth · ScrollTrigger · Shaders
                  </p>
                </div>
                <Code2 className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" aria-hidden="true" />
              </div>
            </FloatingCard>
          </div>

          <div className="hero-floating-node lg:absolute lg:bottom-2 lg:right-8 lg:w-60">
            <FloatingCard
              variant="glass"
              floatAmplitude={8}
              floatDuration={4.7}
              floatDelay={1.2}
              idleRotateZ={0.5}
              className="p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-[#a1a1b0]">Academic Focus</p>
                  <p className="font-display text-sm font-semibold text-[#F5F5F7] mt-1">
                    B.Tech CS &amp; Business Systems
                  </p>
                  <p className="font-mono-tabular text-xs text-[#C8FF2E] mt-1">
                    2023 – 2027
                  </p>
                </div>
                <Cpu className="w-4 h-4 text-[#a1a1b0] shrink-0 mt-0.5" aria-hidden="true" />
              </div>
            </FloatingCard>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex items-center justify-between pt-6 border-t border-white/[0.06]">
        <span className="text-xs text-[#a1a1b0]">
          Interactive 3D Canvas · Move cursor to inspect
        </span>

        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="inline-flex items-center gap-2 text-xs text-[#F5F5F7] hover:text-[#C8FF2E] transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
