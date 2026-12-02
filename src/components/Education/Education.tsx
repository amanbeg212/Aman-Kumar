import React, { useRef } from 'react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION } from '../../data/profile';
import { gsap, useGSAP, prefersReducedMotion } from '../../animations/gsapConfig';
import { FloatingCard } from '../FloatingCard/FloatingCard';

export const Education: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('.edu-panel', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.18,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative py-24 md:py-32 px-6 md:px-10 bg-[#050507] overflow-hidden border-t border-white/[0.06]"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 text-xs text-[#a1a1b0] mb-4">
              <span className="font-mono-tabular text-[#C8FF2E]">05.</span>
              <span>Academic Foundation</span>
              <span aria-hidden="true">·</span>
              <span>Milestones</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F5F5F7] leading-[1.06]">
              Education
            </h2>
          </div>

          <p className="text-sm text-[#a1a1b0] max-w-md leading-relaxed">
            Combining core computer science rigor with business systems architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {EDUCATION.map((item, idx) => (
            <div
              key={item.id}
              className={`edu-panel ${
                idx === 0 ? 'lg:col-span-7' : 'lg:col-span-5 lg:mt-10'
              }`}
            >
              <FloatingCard
                variant="glass"
                floatAmplitude={idx === 0 ? 7 : 10}
                floatDuration={idx === 0 ? 4.6 : 5.3}
                floatDelay={idx * 0.4}
                idleRotateZ={idx === 0 ? 0.35 : -0.45}
                className="p-7 sm:p-9 h-full flex flex-col justify-between"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#C8FF2E]/10 text-[#C8FF2E]">
                      <GraduationCap className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono-tabular text-lg sm:text-xl font-semibold text-[#C8FF2E]">
                      {item.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F5F7] leading-tight">
                      {item.degree}
                    </h3>
                    <p className="text-base text-[#d4d4de] mt-2">{item.institution}</p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-white/[0.08] text-xs sm:text-sm text-[#a1a1b0]">
                  {item.focus}
                </div>
              </FloatingCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
