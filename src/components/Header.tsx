"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex flex-col leading-none"
          aria-label="Mukesh Watch Home"
        >
          <span className="font-serif text-xl font-bold tracking-[0.12em] text-[#0F1012] sm:text-3xl sm:tracking-[0.16em] lg:text-[2.1rem]">
            MUKESH WATCH
          </span>
          <span className="mt-1 text-[9px] font-semibold tracking-[0.22em] text-[#6B7280] transition-colors group-hover:text-[#0F1012] sm:text-[11px] sm:tracking-[0.28em]">
            WATCH REPAIR &amp; SALES
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] font-medium tracking-wide transition-colors ${
                  isActive
                    ? "text-[#A78B60]"
                    : "text-[#202020]/85 hover:text-[#A78B60]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={SITE_CONFIG.phoneHref}
            onClick={() => trackEvent("phone_click", { location: "header" })}
            className="ml-2 inline-flex items-center gap-2 rounded-full bg-[#0F1012] px-4 py-2 text-xs font-medium tracking-wider text-white uppercase transition-all hover:bg-[#27272A]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Call</span>
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-sm border border-[#E8E5DE] p-2 text-[#202020] transition-colors hover:border-[#A78B60] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E8E5DE] bg-[#FAF9F6] px-4 py-5 lg:hidden"
        >
          <ul className="space-y-3">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-1.5 text-sm font-medium ${
                      isActive ? "text-[#A78B60]" : "text-[#202020]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#E8E5DE] pt-4">
            <a
              href={SITE_CONFIG.phoneHref}
              onClick={() => trackEvent("phone_click", { location: "mobile_menu" })}
              className="flex items-center justify-center gap-2 bg-[#202020] px-4 py-2.5 text-xs font-medium tracking-wider text-white uppercase"
            >
              Call Now
            </a>
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "mobile_menu" })}
              className="flex items-center justify-center gap-2 bg-[#25D366] px-4 py-2.5 text-xs font-medium tracking-wider text-white uppercase"
            >
              WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
