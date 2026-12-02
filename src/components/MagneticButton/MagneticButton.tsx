import React from 'react';
import { useMagnetic } from '../../hooks/useMagnetic';

interface MagneticButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  cursorLabel?: string;
  disabled?: boolean;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  variant = 'primary',
  className = '',
  cursorLabel,
  disabled = false,
}) => {
  const magneticRef = useMagnetic<HTMLElement>(0.24);

  const variantStyles =
    variant === 'primary'
      ? 'bg-[#C8FF2E] text-[#050507] hover:bg-[#d6ff5c] font-semibold shadow-[0_10px_30px_-8px_rgba(200,255,46,0.45)]'
      : variant === 'secondary'
      ? 'bg-[#14141c]/90 text-[#F5F5F7] border border-white/15 hover:border-[#C8FF2E]/50 hover:text-white'
      : 'bg-transparent text-[#F5F5F7] border border-white/10 hover:border-white/30';

  const baseStyles = `inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl text-sm tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8FF2E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507] ${variantStyles} ${
    disabled ? 'opacity-50 pointer-events-none' : 'cursor-pointer'
  } ${className}`;

  if (href) {
    return (
      <a
        ref={magneticRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        data-cursor-label={cursorLabel}
        className={baseStyles}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={magneticRef as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      data-cursor-label={cursorLabel}
      className={baseStyles}
    >
      {children}
    </button>
  );
};
