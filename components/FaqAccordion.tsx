"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/lib/site-config";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;

        return (
          <div key={item.question}>
            <button
              id={buttonId}
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F4F5F7]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0B1F3A] sm:px-6 sm:py-4.5"
            >
              <span className="text-[15px] font-semibold text-[#0B1F3A] sm:text-base">
                {item.question}
              </span>
              <ChevronDown
                className={`h-4.5 w-4.5 shrink-0 text-slate-500 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#0B1F3A]" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 pb-5 sm:px-6"
            >
              <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
