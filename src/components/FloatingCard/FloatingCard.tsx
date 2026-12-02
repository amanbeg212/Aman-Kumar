import React, { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../../animations/gsapConfig';

export type FloatingCardVariant =
  | 'glass'
  | 'project'
  | 'tech'
  | 'experience'
  | 'achievement';

interface FloatingCardProps {
  children: React.ReactNode;
  variant?: FloatingCardVariant;
  className?: string;
  floatAmplitude?: number;
  floatDuration?: number;
  floatDelay?: number;
  idleRotateZ?: number;
  tiltStrength?: number;
  interactive?: boolean;
  onClick?: () => void;
  cursorLabel?: string;
}

const VARIANT_CLASSES: Record<FloatingCardVariant, string> = {
  glass:
    'bg-[#101016]/80 border border-white/[0.09] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]',
  project:
    'bg-[#0e0e14]/90 border border-white/[0.1] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.92)]',
  tech:
    'bg-[#12121a]/82 border border-white/[0.08] shadow-[0_18px_45px_-12px_rgba(0,0,0,0.8)]',
  experience:
    'bg-[#0f0f15]/86 border border-white/[0.09] shadow-[0_28px_70px_-18px_rgba(0,0,0,0.88)]',
  achievement:
    'bg-[#111118]/84 border border-white/[0.09] shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85)]',
};

export const FloatingCard: React.FC<FloatingCardProps> = ({
  children,
  variant = 'glass',
  className = '',
  floatAmplitude = 8,
  floatDuration = 4.6,
  floatDelay = 0,
  idleRotateZ = 0.6,
  tiltStrength = 7,
  interactive = true,
  onClick,
  cursorLabel,
}) => {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const floatTweenRef = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      const outer = outerRef.current;
      if (!outer || prefersReducedMotion() || floatAmplitude === 0) return;

      floatTweenRef.current = gsap.to(outer, {
        y: -floatAmplitude,
        rotationZ: idleRotateZ,
        duration: floatDuration,
        delay: floatDelay,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      return () => {
        floatTweenRef.current?.kill();
      };
    },
    { scope: outerRef, dependencies: [floatAmplitude, floatDuration, floatDelay, idleRotateZ] },
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || prefersReducedMotion()) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const card = innerRef.current;
    const sheen = sheenRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotY = (x - 0.5) * 2 * tiltStrength;
    const rotX = -(y - 0.5) * 2 * tiltStrength;

    gsap.to(card, {
      rotateX: rotX,
      rotateY: rotY,
      z: 18,
      scale: 1.018,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });

    if (sheen) {
      sheen.style.opacity = '1';
      sheen.style.background = `radial-gradient(480px circle at ${x * 100}% ${
        y * 100
      }%, rgba(200, 255, 46, 0.11), rgba(139, 92, 246, 0.06) 35%, transparent 70%)`;
    }
  };

  const handleMouseEnter = () => {
    if (!interactive || prefersReducedMotion()) return;
    floatTweenRef.current?.pause();
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    const card = innerRef.current;
    const sheen = sheenRef.current;
    if (card && !prefersReducedMotion()) {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        z: 0,
        scale: 1,
        duration: 0.6,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }
    if (sheen) {
      sheen.style.opacity = '0';
    }
    if (!prefersReducedMotion()) {
      floatTweenRef.current?.resume();
    }
  };

  return (
    <div ref={outerRef} className="perspective-1200 will-change-transform">
      <div
        ref={innerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        data-cursor-label={cursorLabel}
        className={`relative rounded-2xl overflow-hidden transition-[border-color,box-shadow] duration-300 preserve-3d will-change-transform ${
          VARIANT_CLASSES[variant]
        } ${
          interactive
            ? 'hover:border-white/20 hover:shadow-[0_36px_90px_-20px_rgba(0,0,0,0.95)]'
            : ''
        } ${onClick ? 'cursor-pointer' : ''} ${className}`}
      >
        <div
          ref={sheenRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 z-10"
        />
        <div className="relative z-20 h-full">{children}</div>
      </div>
    </div>
  );
};
