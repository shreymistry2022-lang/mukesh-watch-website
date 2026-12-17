import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:py-32">
      <div className="rounded-3xl border border-[#E5E7EB] bg-white p-8 shadow-[0_12px_36px_rgba(15,16,18,0.05)] sm:p-12">
        <p className="text-xs font-semibold tracking-[0.25em] text-[#D92D20] uppercase">
          404 — Page Not Found
        </p>
        <h1 className="mt-4 font-serif text-4xl font-semibold text-[#0F1012] sm:text-5xl">
          We Could Not Find That Page
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#6B7280] sm:text-base">
          The page you are looking for may have moved or is no longer available.
          Explore our watch repair services in Gotri, Vadodara, or contact us
          directly.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[#0F1012] px-6 py-3 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-[#27272A]"
          >
            Return Home
          </Link>
          <Link
            href="/watch-repair-vadodara/"
            className="rounded-full border border-[#D1D5DB] bg-white px-6 py-3 text-xs font-medium tracking-wider text-[#0F1012] uppercase transition-colors hover:border-[#0F1012]"
          >
            Watch Repair Services
          </Link>
          <a
            href={SITE_CONFIG.phoneHref}
            className="rounded-full border border-[#0F1012] px-6 py-3 text-xs font-medium tracking-wider text-[#0F1012] uppercase transition-colors hover:bg-[#0F1012] hover:text-white"
          >
            Call {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
