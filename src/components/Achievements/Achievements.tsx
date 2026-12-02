import React, { useRef, useState } from 'react';
import { Award } from 'lucide-react';
import { HACKATHONS, PROFILE } from '../../data/profile';
import { gsap, useGSAP, prefersReducedMotion } from '../../animations/gsapConfig';
import { FloatingCard } from '../FloatingCard/FloatingCard';

export const Achievements: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [imgError, setImgError] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('.hack-card', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-10 bg-[#07070b] overflow-hidden border-t border-white/[0.06]"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto space-y-14">
        {/* Top Banner Visual + Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-3 text-xs text-[#a1a1b0]">
              <span className="font-mono-tabular text-[#C8FF2E]">06.</span>
              <span>Hackathons &amp; Sprints</span>
              <span aria-hidden="true">·</span>
              <span>Collaborative Engineering</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F5F5F7] leading-[1.06] [text-wrap:balance]">
              Hackathons &amp; Achievements
            </h2>

            <p className="text-base text-[#a1a1b0] max-w-xl leading-relaxed">
              Building working software under tight deadlines across national innovation sprints, frontend challenges, and campus hackathons.
            </p>
          </div>

          <div className="lg:col-span-6">
            <FloatingCard
              variant="achievement"
              floatAmplitude={8}
              floatDuration={5.2}
              floatDelay={0.2}
              idleRotateZ={-0.35}
              className="p-2.5"
            >
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-[#12121a]">
                {!imgError ? (
                  <img
                    src={PROFILE.hackathonBackdrop}
                    alt="Engineering hackathon teams collaborating around monitors at night"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#141420] to-[#0b0b10] flex items-center justify-center">
                    <Award className="w-10 h-10 text-[#C8FF2E]" />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050507]/85 via-[#050507]/25 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#F5F5F7]">
                  <span>Rapid Prototyping &amp; Team Execution</span>
                  <span className="font-mono-tabular text-[#C8FF2E]">2024 – 2026</span>
                </div>
              </div>
            </FloatingCard>
          </div>
        </div>

        {/* Floating Achievement Panels */}
        <div className="flex flex-wrap justify-center gap-6">
          {HACKATHONS.map((hack, idx) => (
            <div
              key={hack.id}
              className="hack-card w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]"
            >
              <FloatingCard
                variant="achievement"
                floatAmplitude={6 + (idx % 3) * 2.5}
                floatDuration={4.2 + idx * 0.45}
                floatDelay={idx * 0.3}
                idleRotateZ={idx % 2 === 0 ? 0.45 : -0.45}
                className="p-6 h-full flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-[#a1a1b0]">
                    <span>{hack.category}</span>
                    <span className="font-mono-tabular text-[#C8FF2E] font-medium">
                      {hack.year}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#F5F5F7] leading-snug">
                    {hack.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#a1a1b0] leading-relaxed">
                    {hack.summary}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-white/[0.07] flex items-center gap-2 text-xs text-[#d4d4de]">
                  <Award className="w-3.5 h-3.5 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Hackathon Participation &amp; Build</span>
                </div>
              </FloatingCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
