import Link from "next/link";
import { buildMetadata, getFaqSchema } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site-config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SendWatchPhotoCta } from "@/components/SendWatchPhotoCta";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FloatingWatchElements } from "@/components/FloatingWatchElements";
import { HorologyDividerBar } from "@/components/HorologyDividerBar";

export const metadata = buildMetadata({
  title: "Watch Repair FAQs | Mukesh Watch Vadodara",
  description:
    "Frequently asked questions about watch repair, mechanical watch servicing, watch sales, and visiting Mukesh Watch in Gotri, Vadodara.",
  path: "/faq/",
});

const FAQS = [
  {
    question: "Where can I find a watch repair shop near me in Gotri?",
    answer:
      "You can visit Mukesh Watch at Shop No. 5, Krishnadham Apartment, Pratham Char-Rasta, Makrand Desai Road, Gotri, Vadodara, Gujarat 390007. We provide wristwatch repair, mechanical watch repair, and watch servicing.",
  },
  {
    question: "Where can I get my wristwatch repaired in Vadodara?",
    answer:
      "Mukesh Watch in Gotri, Vadodara offers wristwatch repair and maintenance for mechanical and analog watches with personalized customer attention.",
  },
  {
    question: "Do you provide mechanical watch repair in Vadodara?",
    answer:
      "Yes. Mechanical watch repair in Vadodara and Gotri is our primary area of expertise—covering manual-wind and automatic mechanical wristwatches, servicing, and maintenance.",
  },
  {
    question: "Where is Mukesh Watch located in Gotri?",
    answer:
      "Mukesh Watch is located at Shop No. 5, Krishnadham Apartment, Pratham Char-Rasta, Makrand Desai Road, Gotri, Vadodara, Gujarat 390007, India.",
  },
  {
    question: "Do you provide watch servicing and maintenance?",
    answer:
      "Yes. We provide watch servicing and wristwatch maintenance in Vadodara, including movement inspection, cleaning, lubrication, and gasket or strap checks.",
  },
  {
    question: "Can I contact Mukesh Watch on WhatsApp?",
    answer:
      "Yes. You can message Mukesh Watch on WhatsApp at +91 9574563880 or click the floating WhatsApp button on any page to share photos of your watch and ask about repair requirements.",
  },
  {
    question: "Do you repair digital watches?",
    answer:
      "No. Digital watch repairs are not offered at Mukesh Watch. We focus on mechanical and analog wristwatches.",
  },
  {
    question: "Does Mukesh Watch also have watches for sale?",
    answer:
      "Yes. Alongside watch repair and servicing, Mukesh Watch is a local watch shop in Gotri offering watches for sale. Visit our shop or message us on WhatsApp to check available watches.",
  },
];

export default function FaqPage() {
  const faqSchema = getFaqSchema(FAQS);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-[#F5F6F8] py-12 sm:py-16">
        <FloatingWatchElements />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ name: "FAQ", path: "/faq/" }]} />
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#0F1012] uppercase shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#D92D20]" />
            <span>Questions &amp; Answers</span>
          </div>
          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#0F1012] sm:text-5xl">
            Frequently Asked Questions About Watch Repair.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Clear answers about our watch repair services, mechanical watch
            expertise, watch sales, and Gotri shop location.
          </p>
        </div>
      </section>

      <HorologyDividerBar />

      <section className="bg-[#F5F6F8] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FaqAccordion faqs={FAQS} />

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8">
            <div>
              <p className="font-serif text-2xl font-semibold text-[#0F1012]">
                Still have a question?
              </p>
              <p className="mt-1 text-sm text-[#6B7280]">
                Call us at {SITE_CONFIG.phoneDisplay} or visit our contact page.
              </p>
            </div>
            <Link
              href="/contact/"
              className="rounded-full bg-[#0F1012] px-6 py-3 text-xs font-medium tracking-wider text-white uppercase transition-all hover:-translate-y-0.5 hover:bg-[#27272A]"
            >
              Contact Mukesh Watch
            </Link>
          </div>
        </div>
      </section>

      <div className="bg-[#F5F6F8] pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SendWatchPhotoCta />
        </div>
      </div>
    </>
  );
}
