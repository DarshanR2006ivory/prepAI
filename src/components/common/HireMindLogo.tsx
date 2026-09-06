import React from 'react';

interface HireMindLogoProps {
  size?: number;
  showText?: boolean;
  textPosition?: 'right' | 'bottom';
  showTagline?: boolean;
  variant?: 'light' | 'dark';
  className?: string;
  onClick?: () => void;
}

export const HireMindLogo: React.FC<HireMindLogoProps> = ({
  size = 36,
  showText = true,
  textPosition = 'right',
  showTagline = false,
  variant = 'light',
  className = '',
  onClick
}) => {
  const isDark = variant === 'dark';

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center gap-3 select-none ${
        textPosition === 'bottom' ? 'flex-col text-center' : 'flex-row'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Crisp SVG Logo Mark matching official HireMind 'H' Brand Identity */}
      <div
        className={`relative flex items-center justify-center shrink-0 rounded-xl ${
          isDark
            ? 'bg-[#2E2A27] border border-[#44403C]/70 shadow-xs p-1'
            : 'bg-white border border-[#E7E2D9] shadow-xs p-1'
        }`}
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 320 320"
          className="w-full h-full object-contain"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Left Pillar Gradient (Royal Blue to Deep Navy) */}
            <linearGradient id="hm-blue-stem" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0066FF" />
              <stop offset="45%" stopColor="#004AD7" />
              <stop offset="100%" stopColor="#022761" />
            </linearGradient>

            {/* Crossbar 3D Shadow Ribbon */}
            <linearGradient id="hm-blue-fold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#021C4A" />
              <stop offset="60%" stopColor="#00359E" />
              <stop offset="100%" stopColor="#005BEE" />
            </linearGradient>

            {/* Center Person Head Gradient */}
            <linearGradient id="hm-person-head" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#005EE6" />
              <stop offset="100%" stopColor="#003399" />
            </linearGradient>

            {/* Right Pillar & Head Profile Gradient (Bright Turquoise to Deep Cyan Teal) */}
            <linearGradient id="hm-teal-stem" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00D2B4" />
              <stop offset="35%" stopColor="#00B89C" />
              <stop offset="100%" stopColor="#007566" />
            </linearGradient>
          </defs>

          {/* ==================== EMBLEM (Stylized 'H') ==================== */}
          <g transform="translate(14, 18) scale(0.92)">
            {/* LEFT PILLAR OF 'H' */}
            <path
              d="M 22 10
                 L 82 10
                 C 102 10, 114 24, 114 44
                 L 114 265
                 L 22 265
                 Z"
              fill="url(#hm-blue-stem)"
            />

            {/* CROSSBAR FOLD / RIBBON WITH 3D DEPTH */}
            <path
              d="M 22 180
                 C 22 230, 72 265, 114 265
                 L 114 172
                 C 68 168, 38 150, 22 130
                 Z"
              fill="url(#hm-blue-fold)"
            />

            {/* Dynamic swooping bridge arm connecting left pillar to right head profile */}
            <path
              d="M 38 138
                 C 72 162, 120 198, 218 178
                 L 218 138
                 C 155 160, 115 140, 84 110
                 C 64 120, 50 128, 38 138
                 Z"
              fill="#005BEA"
            />

            {/* Secondary arch supporting center person */}
            <path
              d="M 98 156
                 C 128 194, 175 192, 218 174
                 L 218 138
                 C 175 158, 138 150, 110 125
                 C 104 138, 100 148, 98 156
                 Z"
              fill="url(#hm-blue-fold)"
            />

            {/* CENTER PERSON HEAD */}
            <circle cx="162" cy="118" r="30" fill="url(#hm-person-head)" />

            {/* RIGHT PILLAR OF 'H' (HEAD PROFILE & TRUNK) */}
            <path
              d="M 218 174
                 L 218 265
                 L 294 265
                 C 294 265, 294 158, 294 145
                 C 304 145, 322 136, 328 124
                 C 324 116, 318 114, 318 108
                 C 318 104, 324 102, 326 98
                 C 318 94, 312 90, 312 85
                 C 320 82, 335 78, 334 70
                 C 328 62, 318 58, 316 50
                 C 314 36, 306 18, 282 10
                 C 258 2, 226 14, 212 38
                 C 198 62, 204 96, 218 138
                 Z"
              fill="url(#hm-teal-stem)"
            />

            {/* WHITE NEURAL CIRCUIT TREE INSIDE TEAL HEAD PROFILE */}
            <g stroke="#FFFFFF" fill="none" strokeLinecap="round" strokeLinejoin="round">
              {/* Main trunk line */}
              <path
                d="M 244 155
                   C 246 125, 256 102, 264 85"
                strokeWidth="5.5"
              />

              {/* Branch 1 (left node) */}
              <path
                d="M 252 115
                   C 242 105, 232 92, 232 75"
                strokeWidth="4.5"
              />

              {/* Branch 2 (top-left node) */}
              <path
                d="M 260 95
                   C 256 75, 252 62, 256 48"
                strokeWidth="4.5"
              />

              {/* Branch 3 (top-right node) */}
              <path
                d="M 264 85
                   C 274 70, 286 62, 294 55"
                strokeWidth="4.5"
              />

              {/* Branch 4 (forehead node) */}
              <path
                d="M 264 98
                   C 280 98, 294 96, 300 92"
                strokeWidth="4.5"
              />
            </g>

            {/* 4 White Circuit Nodes */}
            <circle cx="232" cy="73" r="8" fill="#FFFFFF" />
            <circle cx="256" cy="46" r="8" fill="#FFFFFF" />
            <circle cx="295" cy="53" r="8" fill="#FFFFFF" />
            <circle cx="302" cy="91" r="8" fill="#FFFFFF" />
          </g>
        </svg>
      </div>

      {/* Typography: "Hire" in Navy/White + "Mind" in Vivid Teal */}
      {showText && (
        <div className={`flex flex-col ${textPosition === 'bottom' ? 'items-center mt-2' : 'justify-center'}`}>
          <div className="flex items-center tracking-tight leading-none">
            <span
              className={`font-black tracking-tight ${
                size >= 56 ? 'text-2xl lg:text-3xl' : size >= 36 ? 'text-lg lg:text-xl' : 'text-base'
              } ${isDark ? 'text-white' : 'text-[#002D6E]'}`}
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Hire
            </span>
            <span
              className={`font-black tracking-tight text-[#00A896] ${
                size >= 56 ? 'text-2xl lg:text-3xl' : size >= 36 ? 'text-lg lg:text-xl' : 'text-base'
              }`}
              style={{ fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif" }}
            >
              Mind
            </span>
          </div>

          {showTagline ? (
            <div className="mt-1.5 flex flex-col items-center select-none">
              {/* Subheading Line 1: Exactly as in the brand image */}
              <span
                className={`text-[9.5px] uppercase tracking-[0.22em] font-bold ${
                  isDark ? 'text-[#E2E8F0]' : 'text-[#1E293B]'
                }`}
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                SMART HIRING BRIGHTER FUTURES
              </span>

              {/* Subheading Line 2: Exactly as in the brand image */}
              <div className="flex items-center justify-center gap-1.5 w-full mt-1">
                <span className={`h-px w-6 sm:w-10 ${isDark ? 'bg-white/25' : 'bg-[#94A3B8]'}`} />
                <span
                  className={`text-[8px] uppercase tracking-[0.2em] font-semibold flex items-center gap-1.5 ${
                    isDark ? 'text-[#CBD5E1]' : 'text-[#334155]'
                  }`}
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  <span>PEOPLE</span>
                  <span className="text-[#00A896] font-black text-[10px] leading-none">•</span>
                  <span>SKILLS</span>
                  <span className="text-[#00A896] font-black text-[10px] leading-none">•</span>
                  <span>OPPORTUNITIES</span>
                </span>
                <span className={`h-px w-6 sm:w-10 ${isDark ? 'bg-white/25' : 'bg-[#94A3B8]'}`} />
              </div>
            </div>
          ) : (
            <span
              className={`text-[8.5px] font-sans font-bold tracking-[0.14em] uppercase mt-0.5 whitespace-nowrap ${
                isDark ? 'text-white' : 'text-black'
              }`}
            >
              Smart Hiring Brighter Futures
            </span>
          )}
        </div>
      )}
    </div>
  );
};
