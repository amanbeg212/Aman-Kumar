import React, { useRef, useState } from 'react';
import { ArrowUpRight, BookOpen, X } from 'lucide-react';
import { RESEARCH_PUBLICATION } from '../../data/profile';
import { gsap, useGSAP, prefersReducedMotion } from '../../animations/gsapConfig';
import { FloatingCard } from '../FloatingCard/FloatingCard';
import { MagneticButton } from '../MagneticButton/MagneticButton';

export const Research: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('.research-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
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

  const handleReadPublication = () => {
    if (RESEARCH_PUBLICATION.publicationUrl) {
      window.open(RESEARCH_PUBLICATION.publicationUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setModalOpen(true);
  };

  return (
    <section
      id="research"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-10 bg-[#050507] overflow-hidden border-t border-white/[0.06]"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Bespoke Floating 3D Publication Cover */}
        <div className="lg:col-span-5 research-reveal">
          <FloatingCard
            variant="glass"
            floatAmplitude={10}
            floatDuration={5.4}
            floatDelay={0.2}
            idleRotateZ={-0.65}
            tiltStrength={8}
            onClick={handleReadPublication}
            cursorLabel="Read"
            className="p-4 sm:p-5 bg-[#0d0d13]"
          >
            <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-gradient-to-br from-[#13131b] via-[#0a0a0f] to-[#171524] border border-white/[0.1] p-7 sm:p-9 flex flex-col justify-between">
              {/* Architectural Constellation SVG */}
              <svg
                aria-hidden="true"
                viewBox="0 0 320 320"
                className="absolute inset-0 w-full h-full opacity-45 pointer-events-none"
              >
                <g stroke="rgba(255,255,255,0.18)" strokeWidth="0.8" fill="none">
                  <polygon points="160,42 268,125 228,255 92,255 52,125" />
                  <polygon points="160,78 232,140 198,225 122,225 88,140" />
                  <line x1="160" y1="42" x2="160" y2="255" />
                  <line x1="52" y1="125" x2="228" y2="255" />
                  <line x1="268" y1="125" x2="92" y2="255" />
                </g>
                <g stroke="#C8FF2E" strokeWidth="1.2" fill="none">
                  <polyline points="88,140 160,78 232,140 198,225" />
                </g>
                <circle cx="160" cy="78" r="4" fill="#C8FF2E" />
                <circle cx="232" cy="140" r="3.5" fill="#8B5CF6" />
                <circle cx="88" cy="140" r="3.5" fill="#F5F5F7" />
                <circle cx="198" cy="225" r="4" fill="#C8FF2E" />
              </svg>

              <div className="relative z-10 flex items-center justify-between text-xs text-[#a1a1b0]">
                <span className="font-mono-tabular text-[#C8FF2E] font-medium">
                  {RESEARCH_PUBLICATION.publisher}
                </span>
                <span>Peer-Reviewed Paper</span>
              </div>

              <div className="relative z-10 space-y-4 my-auto py-6">
                <p className="text-xs text-[#8B5CF6] font-medium">Research Monograph</p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F5F7] leading-tight">
                  {RESEARCH_PUBLICATION.title}
                </h3>
              </div>

              <div className="relative z-10 pt-4 border-t border-white/[0.1] flex items-center justify-between text-xs text-[#d4d4de]">
                <span>Author · {RESEARCH_PUBLICATION.author}</span>
                <span className="font-mono-tabular text-[#C8FF2E]">IJRPA</span>
              </div>
            </div>
          </FloatingCard>
        </div>

        {/* Research Overview & Details */}
        <div className="lg:col-span-7 space-y-7 research-reveal">
          <div className="flex items-center gap-3 text-xs text-[#a1a1b0]">
            <span className="font-mono-tabular text-[#C8FF2E]">07.</span>
            <span>Research &amp; Publication</span>
            <span aria-hidden="true">·</span>
            <span>{RESEARCH_PUBLICATION.publisher}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F5F5F7] leading-[1.08] [text-wrap:balance]">
            {RESEARCH_PUBLICATION.title}
          </h2>

          <p className="text-sm sm:text-base text-[#8B5CF6] font-medium">
            Published in {RESEARCH_PUBLICATION.publisher} ({RESEARCH_PUBLICATION.publisherFull})
          </p>

          <p className="text-base sm:text-lg text-[#a1a1b0] leading-relaxed max-w-2xl">
            {RESEARCH_PUBLICATION.overview}
          </p>

          <ul className="space-y-3 pt-1">
            {RESEARCH_PUBLICATION.highlights.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm sm:text-base text-[#d4d4de]"
              >
                <span className="font-mono-tabular text-[#C8FF2E] mt-0.5">—</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="pt-3">
            <MagneticButton
              variant="primary"
              onClick={handleReadPublication}
              cursorLabel="Read"
            >
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Read Publication</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Publication Abstract & Details Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="research-modal-title"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/80"
          onClick={() => setModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-[#101016] border border-white/15 p-6 sm:p-8 space-y-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono-tabular text-[#C8FF2E]">
                  {RESEARCH_PUBLICATION.publisher} Publication Summary
                </p>
                <h3
                  id="research-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#F5F5F7] mt-1"
                >
                  {RESEARCH_PUBLICATION.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close publication preview"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-xl bg-white/[0.06] text-[#F5F5F7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#d4d4de] leading-relaxed">
              {RESEARCH_PUBLICATION.overview}
            </p>

            <div className="p-4 rounded-xl bg-[#15151f] border border-white/[0.08] text-xs text-[#a1a1b0] leading-relaxed">
              Publisher: {RESEARCH_PUBLICATION.publisherFull} ({RESEARCH_PUBLICATION.publisher}). Direct PDF/DOI link can be configured in the research data module or requested via{' '}
              <a
                href="mailto:amanbeg212@gmail.com"
                className="text-[#C8FF2E] underline underline-offset-4"
              >
                amanbeg212@gmail.com
              </a>
              .
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-[#C8FF2E] text-[#050507] text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
