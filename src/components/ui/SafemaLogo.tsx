import React from 'react';

interface SafemaLogoProps {
  variant?: 'default' | 'light' | 'compact';
  className?: string;
}

export const SafemaLogo: React.FC<SafemaLogoProps> = ({
  variant = 'default',
  className = '',
}) => {
  const isLight = variant === 'light';
  const showWordmark = variant !== 'compact';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <img
        src="/assets/branding/logo.png"
        alt="Logo Safema"
        className="h-9 w-9 rounded-lg object-contain bg-white p-0.5 shadow-xs border border-slate-200/70"
      />
      {showWordmark && (
        <span
          className={`font-heading text-xl font-extrabold tracking-tight lowercase ${
            isLight ? 'text-white' : 'text-[#102B46]'
          }`}
        >
          safema
        </span>
      )}
    </span>
  );
};
