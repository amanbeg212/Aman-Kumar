import React, { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../animations/gsapConfig';

export const CustomCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer || prefersReducedMotion()) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }

      const targetEl = (e.target as HTMLElement | null)?.closest(
        'a, button, [data-cursor-label], input, textarea',
      ) as HTMLElement | null;

      if (ringRef.current && labelRef.current) {
        const customLabel = targetEl?.getAttribute('data-cursor-label');
        if (customLabel) {
          ringRef.current.style.width = '74px';
          ringRef.current.style.height = '74px';
          ringRef.current.style.borderColor = 'rgba(200, 255, 46, 0.85)';
          ringRef.current.style.backgroundColor = 'rgba(200, 255, 46, 0.14)';
          labelRef.current.textContent = customLabel;
          labelRef.current.style.opacity = '1';
        } else if (targetEl) {
          ringRef.current.style.width = '46px';
          ringRef.current.style.height = '46px';
          ringRef.current.style.borderColor = 'rgba(200, 255, 46, 0.65)';
          ringRef.current.style.backgroundColor = 'rgba(200, 255, 46, 0.06)';
          labelRef.current.style.opacity = '0';
        } else {
          ringRef.current.style.width = '30px';
          ringRef.current.style.height = '30px';
          ringRef.current.style.borderColor = 'rgba(245, 245, 247, 0.35)';
          ringRef.current.style.backgroundColor = 'transparent';
          labelRef.current.style.opacity = '0';
        }
      }
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', onPointerMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[120] w-[30px] h-[30px] rounded-full border border-white/35 flex items-center justify-center transition-[width,height,border-color,background-color] duration-200 will-change-transform"
      >
        <span
          ref={labelRef}
          className="text-[10px] font-semibold tracking-wide text-[#C8FF2E] opacity-0 transition-opacity duration-150 select-none"
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[121] w-1.5 h-1.5 rounded-full bg-[#C8FF2E] will-change-transform"
      />
    </>
  );
};
