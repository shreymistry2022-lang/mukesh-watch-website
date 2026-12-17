"use client";

import { useState } from "react";
import { Play, Pause, FastForward } from "lucide-react";

interface GearProps {
  cx: number;
  cy: number;
  r: number;
  teeth: number;
  color: string;
  stroke: string;
  durationSec: number;
  reverse?: boolean;
  paused?: boolean;
  speedMultiplier?: number;
}

function CalibreGear({
  cx,
  cy,
  r,
  teeth,
  color,
  stroke,
  durationSec,
  reverse = false,
  paused = false,
  speedMultiplier = 1,
}: GearProps) {
  const angles = Array.from({ length: teeth }, (_, i) => (360 / teeth) * i);
  const dur = `${durationSec / speedMultiplier}s`;

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <g
        style={{
          animation: `${reverse ? "spinReverseSlow" : "spinSlow"} ${dur} linear infinite`,
          animationPlayState: paused ? "paused" : "running",
        }}
      >
        {angles.map((deg) => (
          <rect
            key={deg}
            x={-2.2}
            y={-r - 3.5}
            width={4.4}
            height={5}
            rx={0.8}
            fill={color}
            stroke={stroke}
            strokeWidth={0.5}
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx={0} cy={0} r={r} fill="none" stroke={color} strokeWidth={4.5} />
        <circle cx={0} cy={0} r={r - 2} fill="none" stroke={stroke} strokeWidth={0.8} />
        {[0, 72, 144, 216, 288].map((deg) => (
          <line
            key={deg}
            x1={0}
            y1={0}
            x2={0}
            y2={-r + 2}
            stroke={color}
            strokeWidth={2.4}
            transform={`rotate(${deg})`}
          />
        ))}
        <circle cx={0} cy={0} r={4.5} fill={color} stroke={stroke} strokeWidth={0.8} />
        <circle cx={0} cy={0} r={2} fill="#8B1E3F" />
      </g>
    </g>
  );
}

export function AnimatedMovementCalibre({
  size = "lg",
  showControls = true,
}: {
  size?: "md" | "lg";
  showControls?: boolean;
}) {
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState<1 | 3>(1);

  const dims =
    size === "lg"
      ? "h-64 w-64 sm:h-96 sm:w-96"
      : "h-52 w-52 sm:h-72 sm:w-72";

  return (
    <div className="flex flex-col items-center">
      <div className="relative flex items-center justify-center">
        <svg
          viewBox="0 0 300 300"
          className={`${dims} drop-shadow-xl`}
          role="img"
          aria-label="Animated openworked mechanical watch movement with interlocking brass gears, ruby jewels, blued screws, and oscillating balance wheel"
        >
          <defs>
            <linearGradient id="roseGoldCase" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E6B98A" />
              <stop offset="40%" stopColor="#C59B27" />
              <stop offset="75%" stopColor="#9A6E3A" />
              <stop offset="100%" stopColor="#6E4B23" />
            </linearGradient>
            <radialGradient id="basePlate" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#2E3035" />
              <stop offset="75%" stopColor="#1B1D21" />
              <stop offset="100%" stopColor="#111215" />
            </radialGradient>
            <linearGradient id="germanSilver" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EAE5D8" />
              <stop offset="50%" stopColor="#D3CCB8" />
              <stop offset="100%" stopColor="#B5AD96" />
            </linearGradient>
            <linearGradient id="darkSteelBridge" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5D626B" />
              <stop offset="50%" stopColor="#3B3F46" />
              <stop offset="100%" stopColor="#23262B" />
            </linearGradient>
            <radialGradient id="rubyJewel" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FF5C8A" />
              <stop offset="55%" stopColor="#B81D4D" />
              <stop offset="100%" stopColor="#5C0922" />
            </radialGradient>
          </defs>

          {/* Outer Rose-Gold Caseback Rim */}
          <circle
            cx="150"
            cy="150"
            r="144"
            fill="url(#roseGoldCase)"
            stroke="#593B1A"
            strokeWidth="2"
          />
          <circle
            cx="150"
            cy="150"
            r="134"
            fill="#141518"
            stroke="#F5DC8E"
            strokeWidth="1.2"
          />

          {/* Main Dark Movement Plate */}
          <circle cx="150" cy="150" r="128" fill="url(#basePlate)" />

          {/* Perlage decorative rings */}
          <circle
            cx="150"
            cy="150"
            r="116"
            fill="none"
            stroke="#3A3D45"
            strokeWidth="0.8"
            strokeDasharray="3 5"
          />
          <circle
            cx="150"
            cy="150"
            r="96"
            fill="none"
            stroke="#3A3D45"
            strokeWidth="0.8"
            strokeDasharray="2 4"
          />

          {/* Mainspring Barrel (left-center) */}
          <g transform="translate(88, 152)">
            <circle cx="0" cy="0" r="34" fill="#B89B5E" stroke="#6E5523" strokeWidth="2" />
            <circle cx="0" cy="0" r="28" fill="#8E7540" opacity="0.5" />
          </g>
          <CalibreGear
            cx={88}
            cy={152}
            r={34}
            teeth={22}
            color="#D4AF37"
            stroke="#6E5523"
            durationSec={28}
            paused={paused}
            speedMultiplier={speed}
          />

          {/* Center Brass Wheel */}
          <CalibreGear
            cx={146}
            cy={148}
            r={28}
            teeth={18}
            color="#E6C35C"
            stroke="#7A5A14"
            durationSec={18}
            reverse
            paused={paused}
            speedMultiplier={speed}
          />

          {/* Upper-Left Chronograph Wheel */}
          <CalibreGear
            cx={108}
            cy={96}
            r={22}
            teeth={16}
            color="#C59B27"
            stroke="#593B1A"
            durationSec={14}
            paused={paused}
            speedMultiplier={speed}
          />

          {/* Column Wheel (upper-right, dark steel) */}
          <CalibreGear
            cx={208}
            cy={108}
            r={19}
            teeth={10}
            color="#737985"
            stroke="#1F2226"
            durationSec={12}
            reverse
            paused={paused}
            speedMultiplier={speed}
          />

          {/* Fourth Wheel (lower-right brass) */}
          <CalibreGear
            cx={206}
            cy={192}
            r={24}
            teeth={16}
            color="#D4AF37"
            stroke="#6E5523"
            durationSec={10}
            paused={paused}
            speedMultiplier={speed}
          />

          {/* Oscillating Balance Wheel & Hairspring (bottom-left) */}
          <g transform="translate(86, 212)">
            <circle cx="0" cy="0" r="28" fill="#1C1E22" stroke="#C59B27" strokeWidth="1" />
            <g
              style={{
                animation: `balanceOscillate ${0.9 / speed}s ease-in-out infinite`,
                animationPlayState: paused ? "paused" : "running",
              }}
            >
              <circle cx="0" cy="0" r="23" fill="none" stroke="#E6C35C" strokeWidth="3.2" />
              <circle
                cx="0"
                cy="0"
                r="14"
                fill="none"
                stroke="#C59B27"
                strokeWidth="1.2"
                strokeDasharray="3 2"
              />
              <line x1="-23" y1="0" x2="23" y2="0" stroke="#E6C35C" strokeWidth="2.5" />
              <line x1="0" y1="-23" x2="0" y2="23" stroke="#E6C35C" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="5" fill="#D4AF37" />
              <circle cx="0" cy="0" r="2.6" fill="url(#rubyJewel)" />
            </g>
          </g>

          {/* Dark Steel Chronograph Levers & Yoke */}
          <path
            d="M 134 62 Q 165 65 186 98 L 178 104 Q 158 76 130 74 Z"
            fill="url(#darkSteelBridge)"
            stroke="#111215"
            strokeWidth="1"
          />
          <path
            d="M 164 132 L 238 148 L 234 156 L 160 140 Z"
            fill="url(#darkSteelBridge)"
            stroke="#111215"
            strokeWidth="1"
          />

          {/* German-Silver Engraved Center Bridge */}
          <path
            d="M 122 142 Q 146 132 162 152 L 154 226 Q 134 232 118 214 Z"
            fill="url(#germanSilver)"
            stroke="#7A7360"
            strokeWidth="1.2"
          />

          {/* German-Silver Lower-Right Cock */}
          <path
            d="M 188 170 Q 214 162 228 182 L 216 218 Q 192 222 182 204 Z"
            fill="url(#germanSilver)"
            stroke="#7A7360"
            strokeWidth="1.2"
          />

          {/* Balance Cock (bottom-left) */}
          <path
            d="M 52 202 Q 72 192 94 210 L 82 222 Q 66 214 54 218 Z"
            fill="url(#germanSilver)"
            stroke="#7A7360"
            strokeWidth="1"
          />

          {/* Crimson Ruby Jewels */}
          {[
            [146, 148, 4.5],
            [108, 96, 4.2],
            [138, 186, 4],
            [206, 192, 4.2],
            [168, 108, 3.8],
            [86, 212, 3.8],
          ].map(([jx, jy, jr], idx) => (
            <g key={`jewel-${idx}`}>
              <circle
                cx={jx}
                cy={jy}
                r={jr + 1.8}
                fill="#D4AF37"
                stroke="#593B1A"
                strokeWidth="0.6"
              />
              <circle cx={jx} cy={jy} r={jr} fill="url(#rubyJewel)" />
            </g>
          ))}

          {/* Blued Steel Screws */}
          {[
            [128, 152],
            [154, 168],
            [130, 210],
            [148, 218],
            [196, 176],
            [218, 188],
            [192, 206],
            [120, 74],
            [176, 86],
            [230, 148],
          ].map(([sx, sy], idx) => (
            <g key={`screw-${idx}`} transform={`translate(${sx}, ${sy})`}>
              <circle cx="0" cy="0" r="3.2" fill="#1E4B8F" stroke="#0C2347" strokeWidth="0.6" />
              <line
                x1="-2.2"
                y1="-1"
                x2="2.2"
                y2="1"
                stroke="#8AB4F8"
                strokeWidth="0.8"
              />
            </g>
          ))}
        </svg>
      </div>

      {showControls && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 border border-[#E5E0D5] bg-white px-3.5 py-2 text-[11px] font-semibold tracking-wider text-[#111111] uppercase transition-colors hover:border-[#C59B27]"
          >
            {paused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#06402E]" aria-hidden="true" />
                <span>Resume Calibre</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#C59B27]" aria-hidden="true" />
                <span>Pause &amp; Inspect</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setSpeed((s) => (s === 1 ? 3 : 1))}
            className={`inline-flex items-center gap-1.5 border px-3.5 py-2 text-[11px] font-semibold tracking-wider uppercase transition-colors ${
              speed === 3
                ? "border-[#C59B27] bg-[#C59B27] text-[#111111]"
                : "border-[#E5E0D5] bg-white text-[#111111] hover:border-[#C59B27]"
            }`}
          >
            <FastForward className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{speed === 3 ? "3x Winding Speed" : "Wind Movement (3x)"}</span>
          </button>
        </div>
      )}
    </div>
  );
}
