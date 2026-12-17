"use client";

import { useState } from "react";
import { MessageCircle, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import { WatchGearSvg } from "./WatchGearSvg";
import { AnimatedMovementCalibre } from "./AnimatedMovementCalibre";

interface WatchPart {
  id: string;
  name: string;
  shortLabel: string;
  role: string;
  symptom: string;
  careNote: string;
}

const WATCH_PARTS: WatchPart[] = [
  {
    id: "balance",
    name: "Balance Wheel & Hairspring",
    shortLabel: "01. Balance",
    role: "Acts as the heartbeat of a mechanical watch, oscillating steadily to regulate accurate timekeeping.",
    symptom:
      "Watch runs noticeably fast or slow, or stops suddenly after a knock or drop.",
    careNote:
      "Keep away from strong magnetic fields (speakers, phone cases) and avoid hard impacts.",
  },
  {
    id: "mainspring",
    name: "Mainspring & Barrel",
    shortLabel: "02. Mainspring",
    role: "Stores mechanical energy when you wind the crown or wear an automatic watch, releasing power through the day.",
    symptom:
      "Short power reserve, watch stops overnight, or crown winds endlessly without tension.",
    careNote:
      "Wind manual watches gently until resistance is felt—never force past full wind.",
  },
  {
    id: "crown",
    name: "Crown & Winding Stem",
    shortLabel: "03. Crown & Stem",
    role: "Connects your fingers to the movement for winding the spring and setting the hands and date.",
    symptom:
      "Stiff or gritty winding, loose crown, or difficulty pulling out to set the time.",
    careNote:
      "Always remove the watch from your wrist before winding to prevent bending the stem.",
  },
  {
    id: "geartrain",
    name: "Gear Train & Ruby Jewels",
    shortLabel: "04. Gear Train",
    role: "Transfers power from the barrel to the escapement and hands using low-friction synthetic ruby bearings.",
    symptom:
      "Gradual time loss, sluggish hands, or movement stopping due to dried or thickened oils.",
    careNote:
      "Periodic servicing cleans aged lubricants and protects delicate pivots from wear.",
  },
  {
    id: "gaskets",
    name: "Crystal & Case Gaskets",
    shortLabel: "05. Case & Seals",
    role: "Protects the dial and movement from dust, humidity, and moisture.",
    symptom:
      "Fogging or condensation inside the glass, or dust specks settling on the dial.",
    careNote:
      "Avoid hot showers and steam; bring the watch in promptly if moisture appears under the crystal.",
  },
];

export function InteractiveWatchAnatomy() {
  const [selectedId, setSelectedId] = useState<string>(WATCH_PARTS[0].id);
  const active =
    WATCH_PARTS.find((p) => p.id === selectedId) || WATCH_PARTS[0];

  const waHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    `Hello Mukesh Watch, I would like to enquire about an issue related to ${active.name} on my watch.`
  )}`;

  return (
    <section className="relative overflow-hidden border-t border-[#E5E7EB] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.22em] text-[#D92D20] uppercase">
            Interactive Watch Explorer
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0F1012] sm:text-4xl">
            Inside a Mechanical Watch
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6B7280] sm:text-base">
            Select any component below to see how it keeps your wristwatch
            running and what signs indicate it may need bench attention.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Selector List */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {WATCH_PARTS.map((part) => {
              const isSelected = part.id === active.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setSelectedId(part.id)}
                  className={`group flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-[#0F1012] bg-[#0F1012] text-white shadow-md sm:translate-x-1"
                      : "border-[#E5E7EB] bg-[#F5F6F8] text-[#0F1012] hover:border-[#0F1012]/40 hover:bg-white"
                  }`}
                >
                  <div>
                    <span
                      className={`block text-[10px] font-semibold tracking-[0.2em] uppercase ${
                        isSelected ? "text-[#D92D20]" : "text-[#6B7280]"
                      }`}
                    >
                      {part.shortLabel}
                    </span>
                    <span className="mt-0.5 block font-serif text-xl font-medium">
                      {part.name}
                    </span>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isSelected
                        ? "translate-x-1 text-white"
                        : "text-[#6B7280] group-hover:translate-x-1"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Interactive Detail Panel + Live Openworked Calibre */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#F5F6F8] p-5 shadow-[0_12px_36px_rgba(15,16,18,0.05)] sm:p-10 lg:col-span-7">
            <div
              className="pointer-events-none absolute -bottom-10 -right-10 text-[#111111]/10"
              aria-hidden="true"
            >
              <WatchGearSvg className="h-60 w-60 animate-spin-slow" teeth={16} />
            </div>

            <div className="relative z-10 grid items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <div className="inline-flex items-center gap-2 border border-[#E5E0D5] bg-[#F8F6F0] px-3 py-1 text-[11px] font-medium tracking-[0.18em] text-[#C59B27] uppercase">
                  <span>{active.shortLabel}</span>
                </div>

                <h3 className="mt-4 font-serif text-3xl font-medium text-[#111111] sm:text-4xl">
                  {active.name}
                </h3>

                <div className="mt-6 space-y-5">
                  <div>
                    <h4 className="text-xs font-medium tracking-[0.18em] text-[#4A4843] uppercase">
                      How It Works
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#111111] sm:text-base">
                      {active.role}
                    </p>
                  </div>

                  <div className="border-t border-[#E5E0D5] pt-4">
                    <h4 className="text-xs font-medium tracking-[0.18em] text-[#C59B27] uppercase">
                      Common Symptoms
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A4843] sm:text-base">
                      {active.symptom}
                    </p>
                  </div>

                  <div className="border-t border-[#E5E0D5] pt-4">
                    <h4 className="text-xs font-medium tracking-[0.18em] text-[#4A4843] uppercase">
                      Watchmaker Tip
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A4843]">
                      {active.careNote}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center md:col-span-5">
                <AnimatedMovementCalibre size="md" showControls />
              </div>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap items-center gap-4 border-t border-[#E8E5DE] pt-6">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    location: `anatomy_${active.id}`,
                  })
                }
                className="inline-flex items-center gap-2 bg-[#25D366] px-5 py-3 text-xs font-medium tracking-wider text-white uppercase transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#20BD5A]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enquire About This Issue</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
