import React, { useRef, useState } from 'react';
import { Compass, Sparkles, Terminal } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { gsap, useGSAP, prefersReducedMotion } from '../../animations/gsapConfig';
import { FloatingCard } from '../FloatingCard/FloatingCard';

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const [imgError, setImgError] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.from('.about-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      if (portraitRef.current) {
        gsap.to(portraitRef.current, {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-10 bg-[#050507] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 spatial-grid-bg opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.12),transparent_68%)]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        <div className="about-reveal flex items-center gap-3 text-xs text-[#a1a1b0] mb-5">
          <span className="font-mono-tabular text-[#C8FF2E]">01.</span>
          <span>About Aman Kumar</span>
          <span aria-hidden="true">·</span>
          <span>Computer Science &amp; Business Systems</span>
        </div>

        <h2 className="about-reveal font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F5F5F7] max-w-4xl leading-[1.06] [text-wrap:balance] mb-14 md:mb-20">
          {PROFILE.aboutHeadline}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Floating 3D Portrait Frame */}
          <div className="lg:col-span-5">
            <div ref={portraitRef}>
              <FloatingCard
                variant="glass"
                floatAmplitude={9}
                floatDuration={5.4}
                floatDelay={0.2}
                idleRotateZ={-0.6}
                tiltStrength={6}
                className="p-3 bg-[#0e0e14]/90"
              >
                <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-[#12121a]">
                  {!imgError ? (
                    <img
                      src={PROFILE.portraitImage}
                      alt="Aman Kumar, Full Stack Developer editorial studio portrait"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#14141e] via-[#0c0c12] to-[#1a1828] text-center">
                      <span className="font-display text-3xl font-bold text-[#C8FF2E]">
                        AK
                      </span>
                      <span className="text-sm text-[#a1a1b0] mt-2">
                        Aman Kumar · Full Stack Developer
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#050507]/90 via-[#050507]/35 to-transparent"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#F5F5F7]">
                    <span className="font-medium">{PROFILE.name}</span>
                    <span className="font-mono-tabular text-[#C8FF2E]">
                      Full Stack Engineer
                    </span>
                  </div>
                </div>
              </FloatingCard>
            </div>
          </div>

          {/* Editorial Bio + Floating Information Cards */}
          <div className="lg:col-span-7 space-y-10">
            <div className="about-reveal space-y-6">
              <p className="text-xl sm:text-2xl font-medium text-[#F5F5F7] leading-relaxed">
                {PROFILE.aboutSummary}
              </p>

              <div className="space-y-5 text-base sm:text-lg text-[#a1a1b0] leading-relaxed max-w-2xl">
                {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="about-reveal grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4">
              <FloatingCard
                variant="glass"
                floatAmplitude={7}
                floatDuration={4.4}
                floatDelay={0}
                idleRotateZ={0.5}
                className="p-5 h-full"
              >
                <Terminal className="w-5 h-5 text-[#C8FF2E] mb-4" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                  End-to-End Systems
                </h3>
                <p className="text-xs text-[#a1a1b0] mt-2 leading-relaxed">
                  Designing cohesive frontend interfaces connected to resilient REST APIs and databases.
                </p>
              </FloatingCard>

              <FloatingCard
                variant="glass"
                floatAmplitude={10}
                floatDuration={5.2}
                floatDelay={0.5}
                idleRotateZ={-0.7}
                className="p-5 h-full"
              >
                <Sparkles className="w-5 h-5 text-[#8B5CF6] mb-4" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                  Interactive Craft
                </h3>
                <p className="text-xs text-[#a1a1b0] mt-2 leading-relaxed">
                  Blending React, GSAP choreography, and Three.js spatial depth for memorable web products.
                </p>
              </FloatingCard>

              <FloatingCard
                variant="glass"
                floatAmplitude={6}
                floatDuration={4.8}
                floatDelay={1.1}
                idleRotateZ={0.4}
                className="p-5 h-full"
              >
                <Compass className="w-5 h-5 text-[#F5F5F7] mb-4" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold text-[#F5F5F7]">
                  Continuous Growth
                </h3>
                <p className="text-xs text-[#a1a1b0] mt-2 leading-relaxed">
                  Strengthening core CS fundamentals, algorithms, and system design through real builds.
                </p>
              </FloatingCard>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
