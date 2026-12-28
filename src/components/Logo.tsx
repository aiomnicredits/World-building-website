import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', className = '' }) => {
  const isLight = variant === 'light';
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span
        className={`relative flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
          isLight
            ? 'bg-white/14 border border-white/20 text-white'
            : 'bg-[#0F1F1B] text-[#F8F6F1]'
        }`}
      >
        <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" aria-hidden="true">
          <path d="M4.5 22V11l5.5-3v14H4.5z" fill="currentColor" opacity="0.85" />
          <path d="M11.5 22V7l5.5 3v12h-5.5z" fill="currentColor" />
          <path d="M18.5 22V12.2l5-2.7V22h-5z" fill="currentColor" opacity="0.7" />
          <circle cx="22.5" cy="6.5" r="2.6" fill="#E86A33" />
        </svg>
      </span>
      <span
        className={`text-[15.5px] font-extrabold uppercase tracking-[-0.02em] ${
          isLight ? 'text-white' : 'text-[#0F1F1B]'
        }`}
      >
        World<span className="font-semibold opacity-75"> Building</span>
      </span>
    </span>
  );
};
