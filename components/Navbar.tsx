"use client";

import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/site-config";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand Mark */}
        <a
          href="#"
          className="group flex items-center gap-3 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-2"
        >
          <span className="flex h-9 w-11 shrink-0 items-center justify-center rounded-md bg-[#0B1F3A] text-sm font-extrabold tracking-wide text-white transition-colors group-hover:bg-[#163257]">
            {BUSINESS.shortMark}
          </span>
          <div className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight text-[#0B1F3A]">
              {BUSINESS.name}
            </span>
            <span className="hidden text-xs text-slate-500 sm:block">
              Ottawa &amp; Gatineau • HP Canada Partner
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#0B1F3A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Call CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 rounded-md bg-[#0B1F3A] px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#163257] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1F3A] focus-visible:ring-offset-2 sm:px-4"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{BUSINESS.phoneDisplay}</span>
            <span className="sm:hidden">Call</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-50 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-[#F4F5F7] hover:text-[#0B1F3A]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-1 border-t border-slate-100 pt-2">
              <a
                href={BUSINESS.phoneHref}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-[#0B1F3A] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163257]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {BUSINESS.phoneDisplay}
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
