import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, Calendar, Check, MapPin, Pencil, Plus, Trash2 } from 'lucide-react';
import { ExperienceEntry, INITIAL_EXPERIENCE } from '../../data/experience';
import { gsap, useGSAP, prefersReducedMotion } from '../../animations/gsapConfig';
import { FloatingCard } from '../FloatingCard/FloatingCard';

const STORAGE_KEY_UPTOSKILL_YEAR = 'aman_portfolio_uptoskill_year';
const STORAGE_KEY_UPTOSKILL_RESP = 'aman_portfolio_uptoskill_resp';

export const Experience: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const spineRef = useRef<HTMLDivElement | null>(null);

  const [entries, setEntries] = useState<ExperienceEntry[]>(() => {
    if (typeof window === 'undefined') return INITIAL_EXPERIENCE;
    try {
      const savedYear = window.localStorage.getItem(STORAGE_KEY_UPTOSKILL_YEAR);
      const savedResp = window.localStorage.getItem(STORAGE_KEY_UPTOSKILL_RESP);
      return INITIAL_EXPERIENCE.map((item) => {
        if (item.id !== 'uptoskill') return item;
        return {
          ...item,
          year: savedYear || item.year,
          responsibilities: savedResp ? JSON.parse(savedResp) : item.responsibilities,
        };
      });
    } catch {
      return INITIAL_EXPERIENCE;
    }
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftYear, setDraftYear] = useState('');
  const [draftResponsibilities, setDraftResponsibilities] = useState<string[]>([]);
  const [newRespInput, setNewRespInput] = useState('');

  useEffect(() => {
    const uptoskill = entries.find((e) => e.id === 'uptoskill');
    if (!uptoskill) return;
    try {
      window.localStorage.setItem(STORAGE_KEY_UPTOSKILL_YEAR, uptoskill.year);
      window.localStorage.setItem(
        STORAGE_KEY_UPTOSKILL_RESP,
        JSON.stringify(uptoskill.responsibilities),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [entries]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              end: 'bottom 75%',
              scrub: 0.8,
            },
          },
        );
      }

      gsap.from('.exp-card-item', {
        y: 44,
        opacity: 0,
        duration: 0.85,
        stagger: 0.22,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  const startEditing = (entry: ExperienceEntry) => {
    setEditingId(entry.id);
    setDraftYear(entry.year === 'Year Editable' ? '' : entry.year);
    setDraftResponsibilities([...entry.responsibilities]);
    setNewRespInput('');
  };

  const saveEditing = (id: string) => {
    setEntries((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        return {
          ...item,
          year: draftYear.trim() || 'Year Editable',
          responsibilities: draftResponsibilities.filter((r) => r.trim().length > 0),
        };
      }),
    );
    setEditingId(null);
  };

  const addResponsibility = () => {
    if (!newRespInput.trim()) return;
    setDraftResponsibilities((prev) => [...prev, newRespInput.trim()]);
    setNewRespInput('');
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 md:py-36 px-6 md:px-10 bg-[#050507] overflow-hidden border-t border-white/[0.06]"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20">
          <div>
            <div className="flex items-center gap-3 text-xs text-[#a1a1b0] mb-4">
              <span className="font-mono-tabular text-[#C8FF2E]">03.</span>
              <span>Career Timeline</span>
              <span aria-hidden="true">·</span>
              <span>Industry Internships</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#F5F5F7] leading-[1.06] [text-wrap:balance]">
              Professional Experience
            </h2>
          </div>

          <p className="text-sm text-[#a1a1b0] max-w-md leading-relaxed">
            Hands-on engineering roles across frontend interface architecture and full-stack product delivery.
          </p>
        </div>

        {/* Timeline Spine + Floating Experience Cards */}
        <div className="relative pl-6 sm:pl-10 md:pl-14">
          {/* Base dim spine */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] bg-white/[0.07]"
          />
          {/* Scroll-animated glowing spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            style={{ transform: 'scaleY(0)' }}
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-[#C8FF2E] via-[#8B5CF6] to-[#C8FF2E] shadow-[0_0_16px_rgba(200,255,46,0.5)]"
          />

          <div className="space-y-12">
            {entries.map((entry, idx) => {
              const isEditing = editingId === entry.id;
              return (
                <div key={entry.id} className="exp-card-item relative">
                  {/* Timeline node marker */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[22px] sm:-left-[30px] md:-left-[46px] top-8 w-4 h-4 rounded-full bg-[#050507] border-2 border-[#C8FF2E] shadow-[0_0_14px_rgba(200,255,46,0.65)]"
                  />

                  <FloatingCard
                    variant="experience"
                    floatAmplitude={idx === 0 ? 7 : 9}
                    floatDuration={idx === 0 ? 4.8 : 5.5}
                    floatDelay={idx * 0.45}
                    idleRotateZ={idx === 0 ? 0.35 : -0.4}
                    tiltStrength={4.5}
                    className="p-6 sm:p-8 md:p-10"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      {/* Left Date & Company Meta */}
                      <div className="lg:col-span-5 space-y-4">
                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#a1a1b0]">
                          <span className="font-mono-tabular text-[#C8FF2E] font-medium">
                            {entry.indexLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              {entry.duration}
                              {entry.yearEditable
                                ? entry.year === 'Year Editable'
                                  ? ' · Year pending'
                                  : ` ${entry.year}`
                                : ''}
                            </span>
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{entry.mode}</span>
                          </span>
                        </div>

                        <div>
                          <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F5F5F7]">
                            {entry.company}
                          </h3>
                          <p className="inline-flex items-center gap-2 text-base font-medium text-[#C8FF2E] mt-1.5">
                            <Briefcase className="w-4 h-4" aria-hidden="true" />
                            <span>{entry.position}</span>
                          </p>
                        </div>

                        <div className="font-mono-tabular text-3xl sm:text-4xl font-bold text-white/15 select-none">
                          {entry.year}
                        </div>

                        {entry.yearEditable && !isEditing && (
                          <button
                            type="button"
                            onClick={() => startEditing(entry)}
                            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-[#a1a1b0] hover:text-[#F5F5F7] bg-white/[0.04] border border-white/[0.08] hover:border-[#C8FF2E]/40 transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Edit Year &amp; Responsibilities</span>
                          </button>
                        )}
                      </div>

                      {/* Right Responsibilities */}
                      <div className="lg:col-span-7">
                        {isEditing ? (
                          <div className="space-y-4 bg-[#0a0a0f] p-5 rounded-xl border border-white/10">
                            <div>
                              <label
                                htmlFor={`year-input-${entry.id}`}
                                className="block text-xs text-[#a1a1b0] mb-1.5"
                              >
                                Internship Year (e.g. 2025 or 2026)
                              </label>
                              <input
                                id={`year-input-${entry.id}`}
                                type="text"
                                value={draftYear}
                                onChange={(e) => setDraftYear(e.target.value)}
                                placeholder="Enter verified year"
                                className="w-full px-3.5 py-2 rounded-lg bg-[#14141c] border border-white/15 text-sm text-[#F5F5F7] focus:outline-none focus:border-[#C8FF2E]"
                              />
                            </div>

                            <div className="space-y-2">
                              <span className="block text-xs text-[#a1a1b0]">
                                Responsibilities
                              </span>
                              {draftResponsibilities.map((resp, rIdx) => (
                                <div key={rIdx} className="flex items-center gap-2">
                                  <input
                                    type="text"
                                    value={resp}
                                    onChange={(e) => {
                                      const next = [...draftResponsibilities];
                                      next[rIdx] = e.target.value;
                                      setDraftResponsibilities(next);
                                    }}
                                    className="flex-1 px-3 py-1.5 rounded-lg bg-[#14141c] border border-white/10 text-sm text-[#F5F5F7] focus:outline-none focus:border-[#C8FF2E]"
                                  />
                                  <button
                                    type="button"
                                    aria-label="Remove responsibility"
                                    onClick={() =>
                                      setDraftResponsibilities((prev) =>
                                        prev.filter((_, i) => i !== rIdx),
                                      )
                                    }
                                    className="p-2 rounded-lg text-[#a1a1b0] hover:text-red-400 bg-white/[0.04] cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              ))}

                              <div className="flex items-center gap-2 pt-1">
                                <input
                                  type="text"
                                  value={newRespInput}
                                  onChange={(e) => setNewRespInput(e.target.value)}
                                  placeholder="Add responsibility..."
                                  className="flex-1 px-3 py-1.5 rounded-lg bg-[#14141c] border border-white/10 text-sm text-[#F5F5F7] focus:outline-none focus:border-[#C8FF2E]"
                                />
                                <button
                                  type="button"
                                  onClick={addResponsibility}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 text-xs text-[#F5F5F7] hover:bg-white/15 cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>Add</span>
                                </button>
                              </div>
                            </div>

                            <div className="flex items-center gap-3 pt-2">
                              <button
                                type="button"
                                onClick={() => saveEditing(entry.id)}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#C8FF2E] text-[#050507] text-xs font-semibold cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>Save Changes</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setEditingId(null)}
                                className="px-4 py-2 rounded-lg bg-white/[0.05] text-xs text-[#a1a1b0] hover:text-[#F5F5F7] cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {entry.responsibilities.map((item, rIdx) => (
                              <li
                                key={rIdx}
                                className="p-3.5 rounded-xl bg-white/[0.025] border border-white/[0.06] text-sm text-[#d4d4de] leading-relaxed"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </FloatingCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
