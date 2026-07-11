/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface BrandLogoProps {
  className?: string;
  iconOnly?: boolean;
  light?: boolean;
  showTagline?: boolean;
}

export default function BrandLogo({
  className = '',
  iconOnly = false,
  light = false,
  showTagline = true,
}: BrandLogoProps) {
  const roofColor = light ? '#60A5FA' : '#29A6E1';
  const swooshColor = light ? '#93C5FD' : '#1B4F93';
  const windowColor = light ? '#E2E8F0' : '#5D6770';

  const textColorMain = light ? 'text-white' : 'text-slate-900';
  const textColorSub = light ? 'text-blue-400' : 'text-blue-600';
  const textColorTagline = light ? 'text-gray-300' : 'text-slate-500';

  return (
    <div className={`flex items-center gap-3 select-none shrink-0 ${className}`} id="brand-logo-container">
      {/* Authentic High-Resolution Custom Brand Logo */}
      <svg
        className="w-11 h-11 shrink-0 transition-transform duration-300 hover:scale-105"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        id="brand-logo-svg"
      >
        {/* Lighter Blue Roof & Wall Line */}
        <path
          d="M 19 56 L 19 44 L 13 46 L 50 15 L 72 35"
          stroke={roofColor}
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* 4-Pane Window Grid in Muted Grey */}
        <rect x="39" y="41" width="8" height="8" rx="1.5" fill={windowColor} />
        <rect x="51" y="41" width="8" height="8" rx="1.5" fill={windowColor} />
        <rect x="39" y="53" width="8" height="8" rx="1.5" fill={windowColor} />
        <rect x="51" y="53" width="8" height="8" rx="1.5" fill={windowColor} />

        {/* Dynamic Dark Blue Swoosh Crescent */}
        <path
          d="M 10,56 C 20,74 40,78 52,78 C 68,78 82,68 86,48 C 78,64 62,68 50,68 C 34,68 18,62 10,56 Z"
          fill={swooshColor}
        />
      </svg>

      {!iconOnly && (
        <div className="flex flex-col leading-tight" id="brand-logo-text">
          <div className="flex items-baseline gap-1">
            <span className={`font-display font-black text-xl tracking-wider ${textColorMain}`}>
              LA <span className={textColorSub}>PRO</span>
            </span>
          </div>
          <span className={`font-sans text-[10px] font-bold tracking-[0.18em] uppercase ${light ? 'text-gray-200' : 'text-slate-700'}`}>
            Building Solutions
          </span>
          {showTagline && (
            <span className={`font-sans text-[8px] font-medium tracking-wider text-opacity-80 uppercase mt-0.5 ${textColorTagline}`}>
              uPVC Doors & Windows
            </span>
          )}
        </div>
      )}
    </div>
  );
}
