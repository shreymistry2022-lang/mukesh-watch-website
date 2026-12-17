"use client";

import { Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export function FloatingContactButtons() {
  return (
    <div
      className="floating-contact-enter fixed right-[14px] top-[73%] z-50 flex -translate-y-1/2 flex-col gap-2.5 sm:right-5 sm:top-[68%] sm:gap-3"
      style={{
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
        paddingRight: "env(safe-area-inset-right, 0px)",
      }}
      aria-label="Quick contact options"
    >
      {/* Call Button */}
      <div className="group relative flex items-center justify-end">
        <span
          role="tooltip"
          className="pointer-events-none mr-3 hidden whitespace-nowrap rounded-sm border border-[#E8E5DE] bg-white px-3 py-1.5 text-xs font-medium text-[#202020] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 sm:block"
        >
          Call Mukesh Watch
        </span>
        <a
          href={SITE_CONFIG.phoneHref}
          onClick={() => trackEvent("phone_click", { location: "floating_bubble" })}
          aria-label="Call Mukesh Watch"
          title="Call Mukesh Watch"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#202020] text-white shadow-md transition-transform duration-200 hover:scale-105 hover:bg-[#333333] focus:outline-none focus:ring-2 focus:ring-[#A78B60] focus:ring-offset-2 sm:h-14 sm:w-14"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </a>
      </div>

      {/* WhatsApp Button */}
      <div className="group relative flex items-center justify-end">
        <span
          role="tooltip"
          className="pointer-events-none mr-3 hidden whitespace-nowrap rounded-sm border border-[#E8E5DE] bg-white px-3 py-1.5 text-xs font-medium text-[#202020] opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 sm:block"
        >
          Chat on WhatsApp
        </span>
        <a
          href={SITE_CONFIG.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent("whatsapp_click", { location: "floating_bubble" })
          }
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md transition-transform duration-200 hover:scale-105 hover:bg-[#20BD5A] focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2 sm:h-14 sm:w-14"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-current sm:h-6 sm:w-6"
            aria-hidden="true"
          >
            <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.344-5.141-4.547-.141-.203-1.219-1.625-1.219-3.094s.766-2.188 1.047-2.484c.266-.297.594-.375.797-.375h.563c.188 0 .438-.063.672.516.25.609.844 2.078.922 2.234.078.156.125.328.031.531-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.141.156-.297.313-.125.609.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.281.109 1.734.813 2.031.969.297.156.5.219.578.344.078.125.078.734-.172 1.438z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
