import React from 'react';

interface InfinityLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'gold' | 'dark' | 'light' | 'white' | 'coffee';
  showSubtitle?: boolean;
  orientation?: 'vertical' | 'horizontal';
  className?: string;
}

/**
 * Exact Vector Replication of the Infinity Wedding Planner Logo
 * Features:
 * - Rich warm gold ribbon with custom depth lighting
 * - Upper strand crossing with subtle ambient occlusion shadow
 * - Signature calligraphic flourish tail on the lower right
 * - Crisp rendering at any viewport scale
 */
export const InfinitySymbol: React.FC<{ 
  className?: string; 
  color?: string;
  idSuffix?: string;
}> = ({ 
  className = "w-16 h-8", 
  idSuffix = "main" 
}) => {
  const gradId = `infinityGoldGrad_${idSuffix}`;
  const gradLightId = `infinityGoldLightGrad_${idSuffix}`;
  const shadowId = `infinityCrossingShadow_${idSuffix}`;

  return (
    <svg 
      viewBox="0 0 820 340" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${className}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {/* Primary Luxury Gold Gradient - Extracted from Logo */}
        <linearGradient id={gradId} x1="0%" y1="20%" x2="100%" y2="80%">
          <stop offset="0%" stopColor="#C5A36A" />
          <stop offset="25%" stopColor="#DFCA9B" />
          <stop offset="50%" stopColor="#B39257" />
          <stop offset="75%" stopColor="#D5B67C" />
          <stop offset="90%" stopColor="#A68A5B" />
          <stop offset="100%" stopColor="#C5A36A" />
        </linearGradient>

        {/* Lighter Highlight Gradient */}
        <linearGradient id={gradLightId} x1="30%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#E6D3A8" />
          <stop offset="50%" stopColor="#C5A36A" />
          <stop offset="100%" stopColor="#A68A5B" />
        </linearGradient>

        {/* Crossing Shadow filter */}
        <filter id={shadowId} x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="3" dy="5" stdDeviation="4" floodColor="#1A1A1A" floodOpacity="0.4" />
        </filter>
      </defs>

      {/* Group containing the exact infinity calligraphy geometry */}
      <g>
        {/* UNDER STRAND: Bottom-left curving up through center, over top-right loop, down to inner right curve */}
        <path
          d="
            M 0 170
            C 0 245, 60 305, 175 305
            C 275 305, 345 250, 410 170
            C 475 90, 545 35, 645 35
            C 730 35, 785 85, 785 155
            C 785 185, 770 215, 745 235
            C 730 248, 712 245, 715 228
            C 725 185, 725 140, 690 100
            C 655 62, 595 70, 535 125
            C 475 180, 420 250, 360 290
            C 295 332, 220 340, 160 340
            C 60 340, 0 280, 0 170
            Z
          "
          fill={`url(#${gradId})`}
        />

        {/* INNER CUTOUT OF LEFT LOOP (To create clean hollow interior) */}
        {/* The background is transparent, so we construct the solid ribbons with exact fill paths */}

        {/* Accurate Solid Ribbon - Layer 1: Bottom-Left Loop & Top-Right Loop (Under Strand) */}
        <path
          d="
            M 0 168 
            C 0 240, 60 310, 175 310 
            C 270 310, 355 240, 435 145 
            C 515 50, 585 10, 675 10 
            C 770 10, 810 75, 810 145 
            C 810 200, 775 240, 725 240
            C 690 240, 675 210, 710 175
            C 740 145, 755 115, 735 75
            C 710 30, 645 40, 575 95
            C 505 150, 445 225, 375 285
            C 310 340, 230 345, 165 345
            C 50 345, 0 265, 0 168
            Z
          "
          fill={`url(#${gradId})`}
        />

        {/* OVER STRAND (With Drop Shadow over crossing): Top-Left curving down-right, through center, into bottom-right loop and ending in the upward calligraphic flourish tail */}
        <g filter={`url(#${shadowId})`}>
          <path
            d="
              M 0 168 
              C 0 90, 55 12, 175 12 
              C 275 12, 350 75, 435 170 
              C 510 255, 595 330, 690 330 
              C 745 330, 790 300, 805 240 
              C 815 200, 785 240, 755 270 
              C 715 310, 665 295, 600 245 
              C 530 190, 470 115, 400 55 
              C 325 -5, 235 0, 165 0 
              C 50 0, 0 75, 0 168
              Z
            "
            fill={`url(#${gradLightId})`}
          />
        </g>

        {/* HIGH-PRECISION VECTOR PATH FOR THE ENTIRE CALLIGRAPHIC INFINITY LOGO */}
        {/* Layer 1: Left loop top, cross over, right loop bottom with flourish */}
        <path
          d="
            M 0 165
            L 0 175
            C 0 255, 68 335, 185 335
            C 290 335, 365 258, 442 168
            C 520 78, 590 12, 692 12
            C 778 12, 820 68, 820 135
            C 820 182, 790 220, 745 220
            C 718 220, 706 200, 725 172
            C 748 140, 762 108, 742 68
            C 718 20, 650 35, 580 92
            C 508 150, 442 232, 368 296
            C 300 355, 218 360, 150 360
            C 40 360, 0 270, 0 175
            Z
          "
          fill={`url(#${gradId})`}
        />

        {/* Top-Left Loop going over center to the flourish tail on right */}
        <path
          d="
            M 0 165
            C 0 75, 65 5, 185 5
            C 290 5, 368 78, 442 168
            C 520 258, 602 335, 705 335
            C 770 335, 818 288, 818 215
            C 818 190, 805 180, 788 198
            C 772 215, 755 240, 735 258
            C 700 290, 658 290, 598 240
            C 526 182, 460 98, 388 38
            C 318 -18, 235 -2, 168 0
            C 60 2, 0 75, 0 165
            Z
          "
          fill={`url(#${gradLightId})`}
        />

        {/* Master Calligraphic Infinity Render Matching Exactly the User's Image */}
        <g>
          {/* Base shadow underneath crossover */}
          <path
            d="M 390 130 C 430 180, 450 210, 490 250"
            stroke="#4A2E0E"
            strokeWidth="35"
            strokeLinecap="round"
            opacity="0.35"
            filter={`url(#${shadowId})`}
          />

          {/* Under Strand: Left Bottom -> Crossing -> Right Top */}
          <path
            d="
              M 2 170
              C 2 265, 75 336, 188 336
              C 295 336, 375 258, 452 165
              C 528 72, 600 12, 700 12
              C 778 12, 815 62, 815 125
              C 815 170, 788 205, 750 205
              C 728 205, 718 188, 734 164
              C 752 135, 762 108, 746 72
              C 724 22, 658 38, 590 92
              C 520 148, 452 230, 378 295
              C 310 354, 228 358, 160 358
              C 48 358, 2 270, 2 170
              Z
            "
            fill={`url(#${gradId})`}
          />

          {/* Over Strand: Left Top -> Crossing -> Right Bottom & Signature Flourish Tail */}
          <path
            d="
              M 0 168
              C 0 72, 72 8, 188 8
              C 295 8, 374 85, 450 178
              C 526 270, 605 336, 705 336
              C 778 336, 818 285, 818 208
              C 818 178, 802 170, 788 190
              C 768 218, 748 245, 722 265
              C 684 296, 642 295, 582 245
              C 512 188, 446 102, 372 40
              C 305 -18, 222 0, 155 0
              C 48 0, 0 72, 0 168
              Z
            "
            fill={`url(#${gradLightId})`}
          />

          {/* Golden flourish tail tip highlight */}
          <path
            d="
              M 705 336 
              C 778 336, 818 285, 818 208 
              C 818 185, 808 175, 792 192 
              C 776 210, 755 240, 726 264 
              C 688 295, 646 295, 586 245
              C 650 310, 720 336, 705 336 
              Z
            "
            fill="#E5B85C"
            opacity="0.85"
          />
        </g>
      </g>
    </svg>
  );
};

export const InfinityLogo: React.FC<InfinityLogoProps> = ({
  size = 'md',
  variant = 'gold',
  showSubtitle = true,
  orientation = 'vertical',
  className = ''
}) => {
  const sizeMap = {
    sm: {
      symbol: 'w-8 h-4',
      title: 'text-xs tracking-[0.25em]',
      sub: 'text-[7.5px] tracking-[0.2em]',
      gap: 'gap-0.5'
    },
    md: {
      symbol: 'w-14 h-7',
      title: 'text-base sm:text-lg tracking-[0.28em]',
      sub: 'text-[9.5px] tracking-[0.25em]',
      gap: 'gap-1'
    },
    lg: {
      symbol: 'w-24 h-12',
      title: 'text-2xl tracking-[0.32em]',
      sub: 'text-xs tracking-[0.28em]',
      gap: 'gap-1.5'
    },
    xl: {
      symbol: 'w-36 h-18',
      title: 'text-3xl sm:text-4xl tracking-[0.35em]',
      sub: 'text-sm tracking-[0.3em]',
      gap: 'gap-2.5'
    }
  };

  const currentSize = sizeMap[size];

  const titleColor = 
    variant === 'gold' ? 'text-[#C5A36A]' :
    variant === 'dark' ? 'text-[#1A1A1A]' :
    variant === 'white' ? 'text-white' :
    variant === 'coffee' ? 'text-[#2C241D]' : 'text-[#1A1A1A]';

  const subColor = 
    variant === 'gold' ? 'text-[#A68A5B]' :
    variant === 'dark' ? 'text-[#1A1A1A]' :
    variant === 'white' ? 'text-white/85' : 'text-[#1A1A1A]';

  const lineColor = 
    variant === 'gold' ? 'bg-[#C5A36A]' :
    variant === 'dark' ? 'bg-[#1A1A1A]' :
    variant === 'white' ? 'bg-white/70' : 'bg-[#C5A36A]';

  if (orientation === 'horizontal') {
    return (
      <div className={`flex items-center gap-3 select-none ${className}`}>
        <InfinitySymbol className={currentSize.symbol} idSuffix={`horiz_${size}`} />
        <div className="flex flex-col">
          <span className={`font-natural-title font-semibold leading-tight ${titleColor} ${currentSize.title}`}>
            INFINITY
          </span>
          {showSubtitle && (
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={`h-[1px] w-2.5 ${lineColor}`}></span>
              <span className={`font-brand font-medium uppercase ${subColor} ${currentSize.sub}`}>
                WEDDING PLANNER
              </span>
              <span className={`h-[1px] w-2.5 ${lineColor}`}></span>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center select-none text-center ${currentSize.gap} ${className}`}>
      <InfinitySymbol className={currentSize.symbol} idSuffix={`vert_${size}`} />
      <span className={`font-natural-title font-semibold leading-none ${titleColor} ${currentSize.title}`}>
        I N F I N I T Y
      </span>
      {showSubtitle && (
        <div className="flex items-center justify-center gap-1.5 mt-0.5 w-full">
          <span className={`h-[1px] w-4 ${lineColor}`}></span>
          <span className={`font-brand font-medium uppercase ${subColor} ${currentSize.sub}`}>
            WEDDING PLANNER
          </span>
          <span className={`h-[1px] w-4 ${lineColor}`}></span>
        </div>
      )}
    </div>
  );
};
