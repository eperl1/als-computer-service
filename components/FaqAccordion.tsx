"use client";

import { useState } from "react";
import { FAQS } from "@/lib/site-config";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#D6D3CD] border-y border-[#D6D3CD]">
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
              className="flex w-full items-baseline justify-between gap-6 py-4 text-left transition-colors hover:text-[#0F2942] focus:outline-none focus-visible:underline sm:py-5"
            >
              <span className="font-serif text-base font-semibold text-[#141413] sm:text-lg">
                {item.question}
              </span>
              <span
                aria-hidden="true"
                className="shrink-0 font-mono text-lg leading-none text-[#141413] select-none"
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 pr-8"
            >
              <p className="text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
