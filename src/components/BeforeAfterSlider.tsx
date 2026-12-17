"use client";

import { useCallback, useRef, useState } from "react";
import { Columns2, MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  title: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  title,
}: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [sideBySide, setSideBySide] = useState(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(2, Math.min(98, pct)));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((p) => Math.max(2, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((p) => Math.min(98, p + 4));
    }
  };

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-end">
        <button
          type="button"
          onClick={() => setSideBySide((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white px-3 py-1.5 text-[11px] font-medium tracking-wider text-[#6B7280] uppercase transition-colors hover:border-[#0F1012] hover:text-[#0F1012]"
        >
          <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{sideBySide ? "Slider View" : "Side-by-Side"}</span>
        </button>
      </div>

      {sideBySide ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden border border-[#E8E5DE] bg-[#F1EFE9]">
            <img
              src={beforeImage}
              alt={`${title} — Before repair`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <span className="absolute left-3 top-3 bg-[#202020]/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-white uppercase">
              BEFORE
            </span>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden border border-[#E8E5DE] bg-[#F1EFE9]">
            <img
              src={afterImage}
              alt={`${title} — After repair`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <span className="absolute right-3 top-3 bg-[#A78B60] px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-white uppercase">
              AFTER
            </span>
          </div>
        </div>
      ) : (
        <div
          ref={containerRef}
          role="slider"
          tabIndex={0}
          aria-label={`Before and after comparison for ${title}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden border border-[#E8E5DE] bg-[#F1EFE9] touch-none focus:outline-none focus:ring-2 focus:ring-[#A78B60]"
        >
          {/* After Image (base layer) */}
          <img
            src={afterImage}
            alt={`${title} — After repair`}
            className="pointer-events-none h-full w-full object-cover"
            draggable={false}
          />

          {/* Before Image (clipped overlay) */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src={beforeImage}
              alt={`${title} — Before repair`}
              className="h-full w-full object-cover"
              draggable={false}
            />
          </div>

          {/* Labels */}
          <span className="pointer-events-none absolute left-3 top-3 bg-[#202020]/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-white uppercase">
            BEFORE
          </span>
          <span className="pointer-events-none absolute right-3 top-3 bg-[#A78B60] px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-white uppercase">
            AFTER
          </span>

          {/* Divider Line & Handle */}
          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow"
            style={{ left: `${position}%` }}
          >
            <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E8E5DE] bg-white text-[#202020] shadow-md">
              <MoveHorizontal className="h-4 w-4 text-[#A78B60]" aria-hidden="true" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
