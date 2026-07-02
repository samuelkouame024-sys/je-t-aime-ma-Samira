import React from 'react';

interface RoseDrawingSVGProps {
  className?: string;
  size?: number;
}

export const RoseDrawingSVG: React.FC<RoseDrawingSVGProps> = ({
  className = '',
  size = 180,
}) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Background glow behind the rose */}
      <div className="absolute rounded-full bg-rose-600/30 blur-2xl animate-pulse-glow" style={{ width: size, height: size }} />
      
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 drop-shadow-[0_0_15px_rgba(244,63,94,0.6)]"
      >
        <defs>
          <linearGradient id="roseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF0F5" />
            <stop offset="40%" stopColor="#FB7185" />
            <stop offset="80%" stopColor="#E11D48" />
            <stop offset="100%" stopColor="#9F1239" />
          </linearGradient>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE89C" />
            <stop offset="100%" stopColor="#D4AF37" />
          </linearGradient>
          <linearGradient id="stemGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
        </defs>

        {/* Stem */}
        <path
          d="M 100 130 C 95 150, 105 170, 100 190"
          stroke="url(#stemGrad)"
          strokeWidth="4"
          strokeLinecap="round"
          className="rose-path"
        />

        {/* Leaves */}
        <path
          d="M 98 150 C 80 145, 65 150, 70 160 C 80 165, 95 158, 98 150"
          fill="rgba(16, 185, 129, 0.4)"
          stroke="url(#stemGrad)"
          strokeWidth="2"
          className="rose-path"
        />
        <path
          d="M 102 165 C 120 160, 135 165, 130 175 C 120 180, 105 173, 102 165"
          fill="rgba(16, 185, 129, 0.4)"
          stroke="url(#stemGrad)"
          strokeWidth="2"
          className="rose-path"
        />

        {/* Outer Rose Petals */}
        <path
          d="M 100 130 C 60 120, 50 80, 80 60 C 100 50, 120 50, 140 70 C 160 90, 140 130, 100 130 Z"
          fill="url(#roseGrad)"
          stroke="url(#goldGrad)"
          strokeWidth="2"
          className="rose-path"
          opacity="0.9"
        />

        {/* Middle Petals */}
        <path
          d="M 85 95 C 70 75, 90 55, 115 65 C 135 75, 130 105, 105 115 C 85 115, 80 105, 85 95 Z"
          fill="url(#roseGrad)"
          stroke="#FFE89C"
          strokeWidth="1.5"
          className="rose-path"
        />

        {/* Inner Heart Core */}
        <path
          d="M 95 80 C 90 70, 105 65, 110 75 C 115 85, 100 95, 95 80 Z"
          fill="#FFF0F5"
          stroke="url(#roseGrad)"
          strokeWidth="1.5"
          className="rose-path"
        />

        {/* Sparkle highlights */}
        <circle cx="75" cy="70" r="3" fill="#FFF0F5" className="animate-pulse" />
        <circle cx="125" cy="85" r="2" fill="#FFE89C" className="animate-pulse" />
        <circle cx="95" cy="120" r="2.5" fill="#FFF0F5" className="animate-pulse" />
      </svg>
    </div>
  );
};
