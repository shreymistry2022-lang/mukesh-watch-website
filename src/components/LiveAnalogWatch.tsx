"use client";

import { useEffect, useState } from "react";

export function LiveAnalogWatch({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 50);
    return () => clearInterval(id);
  }, []);

  const seconds = now ? now.getSeconds() + now.getMilliseconds() / 1000 : 0;
  const minutes = now ? now.getMinutes() + seconds / 60 : 10;
  const hours = now ? (now.getHours() % 12) + minutes / 60 : 10;
  const dayOfMonth = now ? now.getDate() : 17;

  const secDeg = seconds * 6;
  const minDeg = minutes * 6;
  const hourDeg = hours * 30;

  const bezelTicks = Array.from({ length: 60 }, (_, i) => i * 6);

  return (
    <div
      className={`inline-flex flex-col items-center rounded-3xl border border-[#E5E7EB] bg-white p-4 shadow-[0_18px_45px_rgba(15,16,18,0.1)] ${className}`}
      aria-label="Live brushed-silver automatic wristwatch"
    >
      <svg
        viewBox="0 0 220 260"
        className="h-48 w-40 sm:h-60 sm:w-52"
        role="img"
        aria-label="Brushed silver automatic watch with black bezel and crimson red sweeping seconds hand"
      >
        <defs>
          <radialGradient id="silverSunburst" cx="45%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#E6E8EC" />
            <stop offset="100%" stopColor="#C9CDD4" />
          </radialGradient>
          <linearGradient id="brushedSteel" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A9AEB5" />
            <stop offset="35%" stopColor="#F0F2F5" />
            <stop offset="70%" stopColor="#CFD3D9" />
            <stop offset="100%" stopColor="#8E939B" />
          </linearGradient>
        </defs>

        {/* Top & Bottom Brushed Steel Bracelet Lugs */}
        <path
          d="M 64 14 L 146 14 L 154 50 L 56 50 Z"
          fill="url(#brushedSteel)"
          stroke="#7A7F87"
          strokeWidth="1"
        />
        <line x1="84" y1="14" x2="84" y2="50" stroke="#9AA0A8" strokeWidth="1" />
        <line x1="126" y1="14" x2="126" y2="50" stroke="#9AA0A8" strokeWidth="1" />

        <path
          d="M 56 210 L 154 210 L 146 246 L 64 246 Z"
          fill="url(#brushedSteel)"
          stroke="#7A7F87"
          strokeWidth="1"
        />
        <line x1="84" y1="210" x2="84" y2="246" stroke="#9AA0A8" strokeWidth="1" />
        <line x1="126" y1="210" x2="126" y2="246" stroke="#9AA0A8" strokeWidth="1" />

        {/* Steel Crown & Crown Guards */}
        <path
          d="M 191 108 L 201 114 L 201 146 L 191 152 Z"
          fill="url(#brushedSteel)"
          stroke="#7A7F87"
          strokeWidth="1"
        />
        <rect
          x="198"
          y="119"
          width="11"
          height="22"
          rx="2.5"
          fill="url(#brushedSteel)"
          stroke="#5F646B"
          strokeWidth="1"
        />

        {/* Outer Steel Case */}
        <circle
          cx="105"
          cy="130"
          r="92"
          fill="url(#brushedSteel)"
          stroke="#7A7F87"
          strokeWidth="1.5"
        />

        {/* Matte Obsidian Black Bezel Ring */}
        <circle
          cx="105"
          cy="130"
          r="84"
          fill="#111215"
          stroke="#3A3D42"
          strokeWidth="1.5"
        />

        {/* Bezel White Ticks & Numerals */}
        {bezelTicks.map((deg) => (
          <line
            key={deg}
            x1="105"
            y1="48"
            x2="105"
            y2={deg % 30 === 0 ? "55" : "51"}
            stroke="#FFFFFF"
            strokeWidth={deg % 30 === 0 ? "2" : "0.8"}
            opacity={deg % 30 === 0 ? "0.95" : "0.6"}
            transform={`rotate(${deg} 105 130)`}
          />
        ))}
        <text x="105" y="59" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF">
          60
        </text>
        <text x="176" y="133" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF">
          15
        </text>
        <text x="105" y="207" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF">
          30
        </text>
        <text x="34" y="133" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF">
          45
        </text>

        {/* Brushed Silver Automatic Dial */}
        <circle
          cx="105"
          cy="130"
          r="66"
          fill="url(#silverSunburst)"
          stroke="#9CA3AF"
          strokeWidth="1.2"
        />

        {/* Crisp Black Minute Track */}
        {bezelTicks.map((deg) => (
          <line
            key={`dial-${deg}`}
            x1="105"
            y1="66"
            x2="105"
            y2={deg % 30 === 0 ? "72" : "69"}
            stroke="#111215"
            strokeWidth={deg % 30 === 0 ? "1.6" : "0.7"}
            transform={`rotate(${deg} 105 130)`}
          />
        ))}

        {/* 12, 6, 9 High-Contrast Black-Framed Baton Markers */}
        <rect x="101.5" y="72" width="7" height="13" rx="1" fill="#FFFFFF" stroke="#111215" strokeWidth="1.6" />
        <rect x="102" y="177" width="6" height="12" rx="1" fill="#FFFFFF" stroke="#111215" strokeWidth="1.5" />
        <rect x="46" y="127" width="12" height="6" rx="1" fill="#FFFFFF" stroke="#111215" strokeWidth="1.5" />

        {/* Remaining Hour Markers */}
        {[30, 60, 120, 150, 210, 240, 300, 330].map((deg) => (
          <rect
            key={`idx-${deg}`}
            x="103"
            y="73"
            width="4"
            height="9"
            rx="0.8"
            fill="#111215"
            transform={`rotate(${deg} 105 130)`}
          />
        ))}

        {/* Date Window at 3 o'clock */}
        <rect
          x="146"
          y="122"
          width="18"
          height="16"
          rx="2.5"
          fill="#FFFFFF"
          stroke="#111215"
          strokeWidth="1.5"
        />
        <text x="155" y="133.5" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#111215">
          {dayOfMonth}
        </text>

        {/* Dial Text */}
        <text
          x="105"
          y="102"
          textAnchor="middle"
          fontSize="7.2"
          fontWeight="700"
          letterSpacing="1.6"
          fill="#111215"
        >
          MUKESH WATCH
        </text>
        <text
          x="105"
          y="110"
          textAnchor="middle"
          fontSize="4.6"
          letterSpacing="1.1"
          fill="#4B5563"
        >
          automatic
        </text>
        <text
          x="105"
          y="162"
          textAnchor="middle"
          fontSize="4.5"
          letterSpacing="0.9"
          fill="#4B5563"
        >
          GOTRI &bull; VADODARA
        </text>

        {/* High-Contrast Black & White Baton Hour Hand */}
        <g transform={`rotate(${hourDeg} 105 130)`}>
          <rect x="102" y="88" width="6" height="44" rx="1.5" fill="#111215" />
          <rect x="103.5" y="92" width="3" height="28" rx="1" fill="#FFFFFF" />
        </g>

        {/* High-Contrast Black & White Baton Minute Hand */}
        <g transform={`rotate(${minDeg} 105 130)`}>
          <rect x="102.8" y="70" width="4.4" height="63" rx="1.2" fill="#111215" />
          <rect x="104" y="74" width="2" height="46" rx="0.8" fill="#FFFFFF" />
        </g>

        {/* Sweeping Crimson Red Seconds Hand (Reference Signature) */}
        <g transform={`rotate(${secDeg} 105 130)`}>
          <line
            x1="105"
            y1="148"
            x2="105"
            y2="67"
            stroke="#D92D20"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="105" cy="130" r="3.6" fill="#D92D20" />
        </g>

        <circle cx="105" cy="130" r="1.5" fill="#FFFFFF" />
      </svg>

      <div className="mt-1 flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-[#D92D20]" />
        <span className="text-[10px] font-semibold tracking-[0.2em] text-[#0F1012] uppercase">
          Live Automatic
        </span>
      </div>
    </div>
  );
}
