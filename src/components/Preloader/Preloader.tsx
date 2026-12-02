import React, { useRef, useState } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../../animations/gsapConfig';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const subtitleRef = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState(0);

  useGSAP(
    () => {
      if (prefersReducedMotion()) {
        onComplete();
        return;
      }

      const counter = { val: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      tl.fromTo(
        titleRef.current,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.55, ease: 'power4.out' },
      )
        .fromTo(
          subtitleRef.current,
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.4, ease: 'power3.out' },
          '-=0.35',
        )
        .to(
          counter,
          {
            val: 100,
            duration: 0.95,
            ease: 'power2.inOut',
            onUpdate: () => setPercent(Math.round(counter.val)),
          },
          '-=0.3',
        )
        .to(
          barRef.current,
          {
            scaleX: 1,
            duration: 0.95,
            ease: 'power2.inOut',
          },
          '<',
        )
        .to(containerRef.current, {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.65,
          ease: 'power4.inOut',
          delay: 0.08,
        });
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      aria-label="Loading portfolio"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      className="fixed inset-0 z-[100] bg-[#050507] flex flex-col justify-between p-6 sm:p-10 md:p-14"
    >
      <div className="flex items-center justify-between">
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="text-[#C8FF2E]"
        >
          <polygon
            points="18,2 34,11 34,25 18,34 2,25 2,11"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <polygon
            points="18,9 26,24 10,24"
            stroke="#F5F5F7"
            strokeWidth="1.4"
          />
        </svg>

        <button
          type="button"
          onClick={onComplete}
          className="text-xs text-[#a1a1b0] hover:text-[#F5F5F7] transition-colors cursor-pointer whitespace-nowrap"
        >
          Skip Intro
        </button>
      </div>

      <div className="max-w-3xl">
        <div className="overflow-hidden">
          <div
            ref={titleRef}
            className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#F5F5F7]"
          >
            Aman Kumar
          </div>
        </div>
        <div className="overflow-hidden mt-3">
          <div
            ref={subtitleRef}
            className="text-sm sm:text-base text-[#a1a1b0] flex items-center gap-3"
          >
            <span>Full Stack Developer</span>
            <span aria-hidden="true">·</span>
            <span>MERN Stack &amp; Interactive Web</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-end justify-between">
          <span className="text-xs text-[#a1a1b0]">Preparing Spatial Environment</span>
          <span className="font-mono-tabular text-3xl sm:text-5xl font-medium text-[#C8FF2E]">
            {String(percent).padStart(3, '0')}%
          </span>
        </div>
        <div className="h-[2px] w-full bg-white/10 overflow-hidden">
          <div
            ref={barRef}
            style={{ transform: 'scaleX(0)' }}
            className="h-full w-full origin-left bg-gradient-to-r from-[#8B5CF6] via-[#C8FF2E] to-[#C8FF2E]"
          />
        </div>
      </div>
    </div>
  );
};
