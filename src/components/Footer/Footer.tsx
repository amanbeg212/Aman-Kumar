import React from 'react';
import { PROFILE } from '../../data/profile';

export const Footer: React.FC = () => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#050507] border-t border-white/[0.08] py-10 px-6 md:px-10">
      <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-[#a1a1b0]">
        <div className="space-y-1">
          <p className="font-display text-sm font-semibold text-[#F5F5F7]">
            {PROFILE.name}
          </p>
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.email}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => scrollTo('about')}
            className="hover:text-[#F5F5F7] transition-colors cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => scrollTo('skills')}
            className="hover:text-[#F5F5F7] transition-colors cursor-pointer"
          >
            Stack
          </button>
          <button
            type="button"
            onClick={() => scrollTo('experience')}
            className="hover:text-[#F5F5F7] transition-colors cursor-pointer"
          >
            Experience
          </button>
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="hover:text-[#F5F5F7] transition-colors cursor-pointer"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => scrollTo('research')}
            className="hover:text-[#F5F5F7] transition-colors cursor-pointer"
          >
            Research
          </button>
        </div>
      </div>
    </footer>
  );
};
