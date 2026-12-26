"use client";

import { useState } from "react";
import { BUSINESS, NAV_LINKS } from "@/lib/site-config";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-t-[3px] border-t-[#0F2942] border-b border-b-[#D6D3CD] bg-[#FAF9F6]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <a
          href="#"
          className="font-serif text-lg font-semibold tracking-tight text-[#141413] focus:outline-none focus-visible:underline sm:text-xl"
        >
          {BUSINESS.name}
        </a>

        <div className="flex items-center gap-6 md:gap-8">
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#57534E] transition-colors hover:text-[#141413]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center rounded-none bg-[#0F2942] px-3.5 py-2 text-sm font-semibold tabular-nums text-white transition-colors hover:bg-[#173A5C] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942] focus-visible:ring-offset-2 sm:px-4"
            >
              {BUSINESS.phoneDisplay}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className="inline-flex items-center justify-center rounded-none border border-[#141413] bg-white px-3 py-2 text-sm font-medium text-[#141413] transition-colors hover:bg-[#F1EFEA] md:hidden"
            >
              {mobileOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-[#D6D3CD] bg-[#FAF9F6] px-4 py-2 md:hidden"
        >
          <ul className="divide-y divide-[#D6D3CD]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-sm font-medium text-[#141413] hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
