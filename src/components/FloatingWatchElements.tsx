"use client";

import { WatchGearSvg } from "./WatchGearSvg";

export function FloatingWatchElements() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Top-right realistic dark steel & gold interlocking gears (subtle on mobile so text stays crisp) */}
      <div className="absolute -right-10 -top-10 opacity-10 sm:-right-12 sm:-top-12 sm:opacity-30 drop-shadow-sm">
        <WatchGearSvg
          className="h-36 w-36 sm:h-64 sm:w-64 animate-spin-slow"
          teeth={16}
          variant="steel"
        />
      </div>
      <div className="hidden sm:block absolute right-36 top-20 opacity-45 drop-shadow-sm">
        <WatchGearSvg
          className="h-32 w-32 animate-spin-reverse-slow"
          teeth={12}
          variant="gold"
        />
      </div>
      <div className="hidden sm:block absolute right-10 top-52 opacity-25">
        <WatchGearSvg
          className="h-24 w-24 animate-spin-slow"
          teeth={10}
          variant="steel"
        />
      </div>

      {/* Bottom-left realistic interlocking gear pair */}
      <div className="absolute -bottom-12 -left-12 opacity-10 sm:-bottom-20 sm:-left-16 sm:opacity-30 drop-shadow-sm">
        <WatchGearSvg
          className="h-40 w-40 sm:h-72 sm:w-72 animate-spin-reverse-slow"
          teeth={18}
          variant="steel"
        />
      </div>
      <div className="hidden md:block absolute bottom-24 left-44 opacity-45">
        <WatchGearSvg
          className="h-28 w-28 animate-spin-slow"
          teeth={12}
          variant="gold"
        />
      </div>

      {/* Top-left Oscillating Balance Wheel with Gold Hairspring */}
      <div className="animate-float-slow absolute left-[3%] top-[8%] hidden lg:block">
        <svg
          viewBox="0 0 100 100"
          className="h-20 w-20 opacity-50 animate-balance drop-shadow-sm"
          fill="none"
        >
          <circle cx="50" cy="50" r="38" stroke="#1F2226" strokeWidth="3.5" />
          <circle
            cx="50"
            cy="50"
            r="24"
            stroke="#C59B27"
            strokeWidth="2"
            strokeDasharray="5 3"
          />
          <circle cx="50" cy="50" r="7" fill="#C59B27" stroke="#1F2226" strokeWidth="1.5" />
          <line x1="12" y1="50" x2="88" y2="50" stroke="#1F2226" strokeWidth="2.5" />
          <line x1="50" y1="12" x2="50" y2="88" stroke="#1F2226" strokeWidth="2.5" />
        </svg>
      </div>

      {/* Mid-center Floating Precision Watchmaker Loupe */}
      <div className="animate-float-delayed absolute left-[43%] top-[6%] hidden lg:block">
        <svg
          viewBox="0 0 90 90"
          className="h-20 w-20 opacity-45 drop-shadow-sm"
          fill="none"
        >
          <circle cx="45" cy="45" r="28" stroke="#1F2226" strokeWidth="3.5" />
          <circle cx="45" cy="45" r="20" stroke="#C59B27" strokeWidth="2.5" />
          <circle cx="45" cy="45" r="12" fill="#FFFFFF" fillOpacity="0.6" />
          <path d="M 24 34 Q 45 22 66 34" stroke="#1F2226" strokeWidth="1.5" />
          <path d="M 24 56 Q 45 68 66 56" stroke="#1F2226" strokeWidth="1.5" />
        </svg>
      </div>

      {/* Bottom-center Floating Chronometer Dial & Hands */}
      <div className="animate-float-slow absolute bottom-[10%] left-[42%] hidden lg:block">
        <svg
          viewBox="0 0 90 90"
          className="h-20 w-20 opacity-45 drop-shadow-sm"
          fill="none"
        >
          <circle cx="45" cy="45" r="34" stroke="#1F2226" strokeWidth="3" />
          <circle cx="45" cy="45" r="28" stroke="#C59B27" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="45" y1="45" x2="45" y2="18" stroke="#1F2226" strokeWidth="3" strokeLinecap="round" />
          <line x1="45" y1="45" x2="65" y2="54" stroke="#C59B27" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="45" cy="45" r="4.5" fill="#C59B27" stroke="#1F2226" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}
