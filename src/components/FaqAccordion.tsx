"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className="rounded-2xl border border-[#E5E7EB] bg-white px-5 py-5 shadow-sm transition-shadow hover:shadow-md sm:px-7"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <h2 className="font-serif text-xl font-semibold text-[#0F1012] sm:text-2xl">
                {faq.question}
              </h2>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] transition-transform duration-300 ${
                  isOpen
                    ? "rotate-45 bg-[#0F1012] text-white"
                    : "bg-[#F5F6F8] text-[#0F1012]"
                }`}
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen
                  ? "mt-3 grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-sm leading-relaxed text-[#6B7280] sm:text-base">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
