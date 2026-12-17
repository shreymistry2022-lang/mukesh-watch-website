import Link from "next/link";
import { FOOTER_LINKS, SITE_CONFIG } from "@/lib/site-config";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E7EB] bg-white text-[#0F1012]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Address */}
          <div className="md:col-span-5">
            <div className="flex flex-col leading-none">
              <span className="font-serif text-2xl font-bold tracking-[0.14em] text-[#0F1012] sm:text-3xl">
                MUKESH WATCH
              </span>
              <span className="mt-1.5 text-[11px] font-semibold tracking-[0.22em] text-[#6B7280] uppercase">
                WATCH REPAIRING &amp; SALES
              </span>
            </div>

            <address className="mt-6 not-italic text-sm leading-relaxed text-[#6B7280]">
              <p>{SITE_CONFIG.address.line1}</p>
              <p>{SITE_CONFIG.address.line2}</p>
              <p>{SITE_CONFIG.address.line3}</p>
            </address>

            <p className="mt-4 text-sm text-[#0F1012]">
              <span className="text-[#6B7280]">Phone: </span>
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-semibold underline decoration-[#D92D20]/60 underline-offset-4 transition-colors hover:text-[#D92D20]"
              >
                {SITE_CONFIG.phoneDisplay}
              </a>
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#D92D20] uppercase">
              Explore
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5 sm:grid-cols-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#0F1012]/80 transition-colors hover:text-[#D92D20]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E5E7EB] pt-6 text-xs text-[#6B7280] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>Gotri, Vadodara, Gujarat — Mechanical Watch Repair &amp; Sales</p>
        </div>
      </div>
    </footer>
  );
}
