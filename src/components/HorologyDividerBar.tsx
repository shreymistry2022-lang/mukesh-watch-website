"use client";

import { WatchGearSvg } from "./WatchGearSvg";

const ITEMS = [
  "Mechanical Watch Specialist",
  "Mechanical Watch Repair",
  "Wristwatch Repair",
  "Watch Servicing",
  "Watch Maintenance",
  "Watch Sales",
  "Manual-Wind & Automatic Repair",
  "Gotri, Vadodara",
];

export function HorologyDividerBar() {
  const track = [...ITEMS, ...ITEMS];

  return (
    <div
      className="w-full overflow-hidden border-y border-[#E5E7EB] bg-[#0F1012] py-4 text-white sm:py-5"
      aria-label="Services scrolling ticker"
    >
      <div className="animate-marquee items-center">
        {track.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="group flex shrink-0 cursor-default items-center gap-3 px-7 transition-transform duration-300 hover:scale-110 sm:px-10"
          >
            <WatchGearSvg
              className="h-5 w-5 shrink-0 animate-spin-slow sm:h-6 sm:w-6"
              teeth={10}
              variant="gold"
            />
            <span className="whitespace-nowrap text-sm font-bold tracking-[0.18em] text-white uppercase transition-colors duration-200 group-hover:text-[#F5DC8E] sm:text-base">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
