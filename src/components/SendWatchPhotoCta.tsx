"use client";

import { Camera, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

interface SendWatchPhotoCtaProps {
  compact?: boolean;
}

export function SendWatchPhotoCta({ compact = false }: SendWatchPhotoCtaProps) {
  return (
    <section
      className={`rounded-3xl border border-[#E5E7EB] bg-white shadow-[0_12px_36px_rgba(15,16,18,0.05)] ${
        compact ? "p-6 sm:p-8" : "px-6 py-10 sm:px-10 sm:py-14"
      }`}
    >
      <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F5F6F8] px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#D92D20] uppercase">
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WhatsApp Watch Enquiry</span>
          </div>
          <h2 className="font-serif text-3xl font-semibold text-[#0F1012] sm:text-4xl">
            Not Sure What&apos;s Wrong With Your Watch?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#6B7280] sm:text-base">
            Send us a photograph of your watch and explain the issue. Contact
            Mukesh Watch to discuss the repair requirements.
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#6B7280]">
            After opening WhatsApp, you can attach clear photos of your watch
            directly in the chat. Please note that a final repair assessment
            requires inspecting the watch in person at our shop.
          </p>
        </div>

        <div className="shrink-0">
          <a
            href={SITE_CONFIG.whatsappPhotoHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", { location: "send_watch_photo" })
            }
            className="inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#20BD5A]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send Your Watch Photo</span>
          </a>
        </div>
      </div>
    </section>
  );
}
