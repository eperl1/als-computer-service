import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS, NAV_LINKS } from "@/lib/site-config";
import { CopyrightYear } from "@/components/CopyrightYear";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#0B1F3A] text-slate-300 pb-24 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-11 shrink-0 items-center justify-center rounded-md border border-white/20 bg-white/10 text-sm font-extrabold tracking-wide text-white">
                {BUSINESS.shortMark}
              </span>
              <div>
                <p className="text-base font-bold text-white">{BUSINESS.name}</p>
                <p className="text-xs font-medium text-slate-300">
                  {BUSINESS.partnerBadge}
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              {BUSINESS.tagline}. Reliable on-site, online, and by-appointment
              computer and laser/inkjet printer repair.
            </p>
          </div>

          {/* Contact & Location */}
          <div className="md:col-span-4 space-y-3 text-sm">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Contact &amp; Location
            </h2>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS.phoneHref}
                  className="font-semibold text-white transition-colors hover:text-slate-200"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS.emailHref}
                  className="break-all transition-colors hover:text-white"
                >
                  {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-slate-200">{BUSINESS.address}</p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {BUSINESS.appointmentNote}
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Hours & Quick Links */}
          <div className="md:col-span-3 space-y-5 text-sm">
            <div className="space-y-2.5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Service Hours
              </h2>
              <ul className="space-y-1.5">
                {BUSINESS.hours.map((row) => (
                  <li key={row.days} className="flex items-start gap-2">
                    <Clock
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-slate-200">{row.days}</span>
                      <span className="text-xs text-slate-400">{row.time}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Quick Links
              </h2>
              <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-slate-300 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#faq"
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; <CopyrightYear /> {BUSINESS.name}. All rights reserved.
          </p>
          <p>Ottawa &amp; Gatineau Computer &amp; Printer Repair</p>
        </div>
      </div>
    </footer>
  );
}
