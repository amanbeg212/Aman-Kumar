import React, { useMemo, useRef, useState } from 'react';
import { Cpu, Database, Layers, Server, Terminal, Wrench } from 'lucide-react';
import {
  SKILL_CATEGORIES,
  SkillCategory,
  TECH_STACK,
  TechNode,
} from '../../data/skills';
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '../../animations/gsapConfig';
import { FloatingCard } from '../FloatingCard/FloatingCard';

const CATEGORY_ICONS: Record<Exclude<SkillCategory, 'All'>, React.ReactNode> = {
  Frontend: <Layers className="w-4 h-4" aria-hidden="true" />,
  Backend: <Server className="w-4 h-4" aria-hidden="true" />,
  Database: <Database className="w-4 h-4" aria-hidden="true" />,
  'CS & Languages': <Cpu className="w-4 h-4" aria-hidden="true" />,
  Tools: <Wrench className="w-4 h-4" aria-hidden="true" />,
};

export const Skills: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const clusterRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hasEnteredRef = useRef(false);
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');
  const [selectedNode, setSelectedNode] = useState<TechNode>(TECH_STACK[3]); // React.js default focus

  const filteredNodes = useMemo(() => {
    if (activeCategory === 'All') return TECH_STACK;
    return TECH_STACK.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Initial viewport-triggered sequential alternating slide-in
  useGSAP(
    () => {
      const cards = cardRefs.current.filter((el): el is HTMLDivElement => el !== null);
      if (cards.length === 0) return;

      if (prefersReducedMotion()) {
        gsap.set(cards, { clearProps: 'all', opacity: 1 });
        hasEnteredRef.current = true;
        return;
      }

      gsap.set(cards, {
        x: (index: number) => (index % 2 === 0 ? -48 : 48),
        opacity: 0,
        scale: 0.92,
      });

      const tween = gsap.to(cards, {
        x: 0,
        opacity: 1,
        scale: 1,
        duration: 0.65,
        stagger: 0.16,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          id: 'skills-cards-entrance',
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
          onEnter: () => {
            hasEnteredRef.current = true;
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { scope: sectionRef },
  );

  // Sequential alternating slide-in when filtering categories after entrance
  useGSAP(
    () => {
      if (!hasEnteredRef.current) return;
      const cards = cardRefs.current.filter((el): el is HTMLDivElement => el !== null);
      if (cards.length === 0) return;

      if (prefersReducedMotion()) {
        gsap.set(cards, { clearProps: 'all', opacity: 1 });
        return;
      }

      gsap.fromTo(
        cards,
        {
          x: (index: number) => (index % 2 === 0 ? -44 : 44),
          opacity: 0,
          scale: 0.92,
        },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.16,
          ease: 'power3.out',
          clearProps: 'transform',
          overwrite: 'auto',
        },
      );
    },
    { scope: clusterRef, dependencies: [activeCategory] },
  );

  const handleCategoryChange = (cat: SkillCategory) => {
    hasEnteredRef.current = true;
    ScrollTrigger.getById('skills-cards-entrance')?.kill();
    setActiveCategory(cat);
    const firstMatch =
      cat === 'All' ? TECH_STACK[0] : TECH_STACK.find((item) => item.category === cat);
    if (firstMatch) setSelectedNode(firstMatch);
  };

  // Keep refs array aligned with currently rendered cards
  cardRefs.current = [];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-10 bg-[#07070b] overflow-x-clip border-t border-white/[0.06]"
    >
      {/* Orbital background geometry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[920px] h-[920px] rounded-full border border-white/[0.04]" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full border border-[#8B5CF6]/10" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full border border-[#C8FF2E]/10" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <div className="flex items-center gap-3 text-xs text-[#a1a1b0] mb-4">
              <span className="font-mono-tabular text-[#C8FF2E]">02.</span>
              <span>Technology Universe</span>
              <span aria-hidden="true">·</span>
              <span>Interactive Ecosystem</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F5F5F7] leading-[1.06] [text-wrap:balance]">
              Stack &amp; Engineering Core
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#101016] border border-white/[0.08]"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#C8FF2E] text-[#050507] shadow-sm'
                      : 'text-[#a1a1b0] hover:text-[#F5F5F7] hover:bg-white/[0.04]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Spatial Skill Cards Constellation (settles statically after entrance) */}
          <div
            ref={clusterRef}
            className="lg:col-span-8 flex flex-wrap gap-3.5 sm:gap-4 items-center"
          >
            {filteredNodes.map((node, index) => {
              const isSelected = selectedNode.id === node.id;
              const verticalOffset =
                index % 3 === 0 ? 'lg:mt-0' : index % 3 === 1 ? 'lg:mt-5' : 'lg:-mt-3';
              const glowClass =
                node.accent === 'violet'
                  ? 'hover:shadow-[0_14px_38px_-10px_rgba(139,92,246,0.34)]'
                  : 'hover:shadow-[0_14px_38px_-10px_rgba(200,255,46,0.26)]';

              return (
                <div
                  key={node.id}
                  ref={(el) => {
                    if (el) cardRefs.current.push(el);
                  }}
                  className={`tech-orbit-node will-change-transform ${verticalOffset}`}
                >
                  <div
                    className={`rounded-2xl transition-all duration-300 ease-out hover:-translate-y-1.5 ${glowClass}`}
                  >
                    <FloatingCard
                      variant="tech"
                      floatAmplitude={0}
                      idleRotateZ={0}
                      tiltStrength={10}
                      onClick={() => setSelectedNode(node)}
                      cursorLabel="Inspect"
                      className={`px-4 py-3.5 transition-colors ${
                        isSelected
                          ? 'border-[#C8FF2E]/60 bg-[#171722]'
                          : 'hover:border-white/25'
                      }`}
                    >
                      <div
                        onMouseEnter={() => setSelectedNode(node)}
                        className="flex items-center gap-3"
                      >
                        <span
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-lg ${
                            node.accent === 'lime'
                              ? 'bg-[#C8FF2E]/12 text-[#C8FF2E]'
                              : node.accent === 'violet'
                              ? 'bg-[#8B5CF6]/15 text-[#b794ff]'
                              : 'bg-white/[0.06] text-[#F5F5F7]'
                          }`}
                        >
                          {CATEGORY_ICONS[node.category]}
                        </span>
                        <div>
                          <div className="font-display text-sm sm:text-base font-semibold text-[#F5F5F7] whitespace-nowrap">
                            {node.name}
                          </div>
                          <div className="text-[11px] text-[#a1a1b0] whitespace-nowrap">
                            {node.category}
                          </div>
                        </div>
                      </div>
                    </FloatingCard>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Focused Node Telemetry / Inspector Panel */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <FloatingCard
              variant="glass"
              floatAmplitude={6}
              floatDuration={5.2}
              floatDelay={0.3}
              idleRotateZ={-0.4}
              className="p-6 sm:p-7"
            >
              <div className="flex items-center justify-between text-xs text-[#a1a1b0] pb-4 border-b border-white/[0.08]">
                <span className="inline-flex items-center gap-2 text-[#C8FF2E] font-medium">
                  <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                  Selected Technology
                </span>
                <span className="font-mono-tabular">
                  {filteredNodes.length} Active Nodes
                </span>
              </div>

              <div className="py-6 space-y-4">
                <div className="text-xs text-[#8B5CF6] font-medium">
                  {selectedNode.category}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F5F7]">
                  {selectedNode.name}
                </h3>
                <p className="text-sm sm:text-base text-[#a1a1b0] leading-relaxed">
                  {selectedNode.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-[#a1a1b0]">
                <span>Orbit Layer 0{selectedNode.orbitRing}</span>
                <span>Hover or tap any node to inspect</span>
              </div>
            </FloatingCard>
          </div>
        </div>
      </div>
    </section>
  );
};
