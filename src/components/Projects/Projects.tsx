import React, { useRef, useState } from 'react';
import { ArrowUpRight, Code2, ExternalLink, Layers, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../../data/projects';
import { gsap, useGSAP, prefersReducedMotion } from '../../animations/gsapConfig';
import { FloatingCard } from '../FloatingCard/FloatingCard';
import { MagneticButton } from '../MagneticButton/MagneticButton';

export const Projects: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [linkNotice, setLinkNotice] = useState<{ project: string; kind: string } | null>(
    null,
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      const mm = gsap.matchMedia();

      // Desktop pinned horizontal storytelling track
      mm.add('(min-width: 1024px)', () => {
        const track = trackRef.current;
        if (!track) return;

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 120);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            end: () => `+=${Math.max(900, getScrollDistance())}`,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  const handleExternalAction = (
    project: ProjectItem,
    url: string | null,
    kind: 'GitHub Repository' | 'Live Demo',
  ) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    setLinkNotice({ project: project.title, kind });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 lg:py-0 lg:min-h-screen flex flex-col justify-center bg-[#07070b] overflow-hidden border-t border-white/[0.06]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/3 w-[640px] h-[640px] rounded-full bg-[radial-gradient(circle,rgba(200,255,46,0.06),transparent_65%)]"
      />

      {/* Section Header */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-10 pt-4 lg:pt-20 pb-8 lg:pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 text-xs text-[#a1a1b0] mb-3">
            <span className="font-mono-tabular text-[#C8FF2E]">04.</span>
            <span>Selected Works</span>
            <span aria-hidden="true">·</span>
            <span>Interactive Showcases</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F5F5F7] leading-[1.05]">
            Featured Projects
          </h2>
        </div>

        <span className="hidden lg:inline-block text-xs text-[#a1a1b0]">
          Scroll to glide horizontally across builds
        </span>
      </div>

      {/* Horizontal Track on Desktop, Vertical Stack on Mobile/Tablet */}
      <div className="relative z-10 w-full overflow-hidden lg:overflow-visible px-6 md:px-10 lg:px-0">
        <div
          ref={trackRef}
          className="flex flex-col lg:flex-row gap-10 lg:gap-12 lg:pl-10 lg:pr-24 items-stretch"
        >
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className="w-full lg:w-[78vw] xl:w-[68vw] shrink-0"
            >
              <FloatingCard
                variant="project"
                floatAmplitude={idx % 2 === 0 ? 7 : 10}
                floatDuration={4.8 + idx * 0.45}
                floatDelay={idx * 0.35}
                idleRotateZ={idx % 2 === 0 ? 0.35 : -0.35}
                tiltStrength={4.5}
                cursorLabel="Explore"
                className="p-5 sm:p-7 md:p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
                  {/* Large Floating Project Screenshot */}
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="lg:col-span-7 relative aspect-[16/10] rounded-xl overflow-hidden bg-[#12121a] border border-white/[0.08] group cursor-pointer"
                  >
                    {!failedImages[project.id] ? (
                      <img
                        src={project.image}
                        alt={`${project.title} web application preview`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#14141f] to-[#0b0b10]">
                        <Layers className="w-8 h-8 text-[#C8FF2E] mb-3" />
                        <span className="font-display text-xl font-semibold text-[#F5F5F7]">
                          {project.title}
                        </span>
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#050507]/70 via-transparent to-transparent opacity-80"
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#F5F5F7]">
                      <span className="font-mono-tabular text-[#C8FF2E]">
                        Project {project.index}
                      </span>
                      <span className="inline-flex items-center gap-1 opacity-85 group-hover:opacity-100">
                        <span>Inspect details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  {/* Editorial Info & Actions */}
                  <div className="lg:col-span-5 space-y-5">
                    <div className="text-xs text-[#a1a1b0] flex items-center gap-2">
                      <span className="font-mono-tabular text-[#C8FF2E]">
                        {project.index}
                      </span>
                      <span aria-hidden="true">/</span>
                      <span>{project.subtitle}</span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-[#F5F5F7] tracking-tight">
                      {project.title}
                    </h3>

                    <p className="text-sm sm:text-base text-[#a1a1b0] leading-relaxed">
                      {project.description}
                    </p>

                    {/* Clean unboxed technology list */}
                    <div className="text-xs text-[#d4d4de] leading-relaxed">
                      {project.technologies.map((tech, tIdx) => (
                        <React.Fragment key={tech}>
                          <span>{tech}</span>
                          {tIdx < project.technologies.length - 1 && (
                            <span className="mx-2 text-[#a1a1b0]/50" aria-hidden="true">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <MagneticButton
                        variant="primary"
                        onClick={() => setSelectedProject(project)}
                        className="px-4 py-2.5 text-xs"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </MagneticButton>

                      <MagneticButton
                        variant="secondary"
                        onClick={() =>
                          handleExternalAction(
                            project,
                            project.githubUrl,
                            'GitHub Repository',
                          )
                        }
                        className="px-4 py-2.5 text-xs"
                      >
                        <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </MagneticButton>

                      <MagneticButton
                        variant="ghost"
                        onClick={() =>
                          handleExternalAction(project, project.liveUrl, 'Live Demo')
                        }
                        className="px-4 py-2.5 text-xs"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </MagneticButton>
                    </div>
                  </div>
                </div>
              </FloatingCard>
            </article>
          ))}
        </div>
      </div>

      {/* Project Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-black/80"
          onClick={() => setSelectedProject(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0e0e14] border border-white/15 p-6 sm:p-8 shadow-2xl space-y-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-[#C8FF2E] font-mono-tabular">
                  Project {selectedProject.index} · {selectedProject.subtitle}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#F5F5F7] mt-1"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-xl bg-white/[0.06] text-[#F5F5F7] hover:bg-white/[0.12] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#14141c] border border-white/[0.08]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <p className="text-base text-[#d4d4de] leading-relaxed">
                {selectedProject.description}
              </p>

              <div className="p-4 rounded-xl bg-[#14141c] border border-white/[0.08]">
                <p className="text-xs text-[#8B5CF6] font-medium mb-1">
                  Architecture Overview
                </p>
                <p className="text-sm text-[#a1a1b0] leading-relaxed">
                  {selectedProject.architectureHighlight}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-[#F5F5F7] mb-3">
                  Key Capabilities
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs sm:text-sm text-[#d4d4de]"
                    >
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Honest URL Notice Modal (avoids inventing fake repo/demo URLs) */}
      {linkNotice && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/75"
          onClick={() => setLinkNotice(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-[#101016] border border-white/15 p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-lg font-semibold text-[#F5F5F7]">
                {linkNotice.project} · {linkNotice.kind}
              </h3>
              <button
                type="button"
                aria-label="Close notice"
                onClick={() => setLinkNotice(null)}
                className="p-1.5 rounded-lg bg-white/[0.06] text-[#F5F5F7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[#a1a1b0] leading-relaxed">
              The verified external URL for this {linkNotice.kind.toLowerCase()} has not been attached yet. You can reach Aman directly at{' '}
              <a
                href="mailto:amanbeg212@gmail.com"
                className="text-[#C8FF2E] underline underline-offset-4"
              >
                amanbeg212@gmail.com
              </a>{' '}
              for source access or a live walkthrough.
            </p>
            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={() => setLinkNotice(null)}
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
