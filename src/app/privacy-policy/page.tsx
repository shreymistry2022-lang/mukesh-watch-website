import { buildMetadata } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Privacy Policy | Mukesh Watch Vadodara",
  description:
    "Privacy policy for Mukesh Watch in Gotri, Vadodara, explaining how enquiry details and website information are handled.",
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#F5F6F8] py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ name: "Privacy Policy", path: "/privacy-policy/" }]}
        />
        <div className="rounded-3xl border border-[#E5E7EB] bg-white p-7 shadow-sm sm:p-10">
          <h1 className="font-serif text-4xl font-semibold text-[#0F1012] sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 text-sm text-[#6B7280]">
            Applies to {SITE_CONFIG.name}, {SITE_CONFIG.address.full}.
          </p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            <section>
              <h2 className="font-serif text-2xl font-semibold text-[#0F1012]">
                1. Information You Provide
              </h2>
              <p className="mt-2">
                When you submit an enquiry through our Contact page, we collect
                your name, phone number, watch type, and problem description
                solely to respond to your watch repair or watch sales enquiry.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-[#0F1012]">
                2. Phone &amp; WhatsApp Communication
              </h2>
              <p className="mt-2">
                If you choose to call {SITE_CONFIG.phoneDisplay} or message us
                on WhatsApp, your communication is handled directly through your
                phone carrier or WhatsApp in accordance with their respective
                privacy policies.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-[#0F1012]">
                3. Embedded Maps &amp; Analytics
              </h2>
              <p className="mt-2">
                Our website embeds Google Maps to display our Gotri, Vadodara
                shop location and may use Google Analytics when configured to
                understand aggregate website traffic and improve local search
                visibility. We do not sell or rent your personal information to
                third parties.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-semibold text-[#0F1012]">
                4. Contact Us
              </h2>
              <p className="mt-2">
                If you have questions about your enquiry data or wish to request
                deletion of a submitted contact enquiry, please call{" "}
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="font-semibold text-[#0F1012] underline decoration-[#D92D20] underline-offset-4"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>{" "}
                or visit us at {SITE_CONFIG.address.full}.
              </p>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
}
