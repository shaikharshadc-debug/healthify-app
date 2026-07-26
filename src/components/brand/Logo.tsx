import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', showText = true, className = '' }) => {
  const iconSizes = {
    sm: 'w-8 h-8 rounded-lg',
    md: 'w-10 h-10 rounded-xl',
    lg: 'w-14 h-14 rounded-2xl',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-3xl',
  };

  return (
    <div className={`flex items-center gap-3 select-none cursor-pointer ${className}`}>
      {/* Official Healthify Icon Box */}
      <div
        className={`${iconSizes[size]} logo-gradient-bg flex items-center justify-center shadow-lg logo-glow relative overflow-hidden transition-transform duration-300 hover:scale-105`}
      >
        {/* Heartbeat pulse line SVG */}
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="w-3/4 h-3/4 text-white drop-shadow-md"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 24H15L19 12L25 36L30 18L33 24H42"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Subtle shine effect */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none" />
      </div>

      {/* Brand Text */}
      {showText && (
        <span className={`font-extrabold tracking-wider text-white font-heading ${textSizes[size]}`}>
          HEALTH<span className="logo-gradient-text">IFY</span>
        </span>
      )}
    </div>
  );
};
