import { BUSINESS, NAV_LINKS } from "@/lib/site-config";
import { CopyrightYear } from "@/components/CopyrightYear";

export function Footer() {
  return (
    <footer className="bg-[#0F2942] pb-24 text-[#F1EFEA] md:pb-12">
      <div className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Wordmark & Credentials */}
          <div className="space-y-3 md:col-span-5">
            <p className="font-serif text-xl font-semibold text-white">
              {BUSINESS.name}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#F1EFEA]/80">
              Serving the Ottawa &amp; Gatineau area for over 30 years. On-site,
              remote, and by-appointment printer and computer repair.
            </p>
            <p className="pt-1 text-sm font-semibold text-white">
              {BUSINESS.partnerBadge}
            </p>
          </div>

          {/* Column 2: Contact, Address & Hours */}
          <div className="space-y-4 text-sm md:col-span-4">
            <div className="space-y-1.5">
              <p>
                <a
                  href={BUSINESS.phoneHref}
                  className="font-semibold tabular-nums text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={BUSINESS.emailHref}
                  className="break-all text-[#F1EFEA]/85 underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-white"
                >
                  {BUSINESS.email}
                </a>
              </p>
            </div>

            <div className="space-y-1 text-[#F1EFEA]/80">
              <p className="text-white">{BUSINESS.address}</p>
              <p className="text-xs text-[#F1EFEA]/70">
                {BUSINESS.appointmentNote}
              </p>
            </div>

            <div className="space-y-1 pt-1 tabular-nums text-xs text-[#F1EFEA]/80">
              {BUSINESS.hours.map((row) => (
                <p key={row.days}>
                  <span className="text-white">{row.days}:</span> {row.time}
                </p>
              ))}
            </div>
          </div>

          {/* Column 3: Quick Links */}
          <div className="space-y-2.5 text-sm md:col-span-3">
            <p className="font-serif text-base font-semibold text-white">
              Sections
            </p>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F1EFEA]/80 transition-colors hover:text-white hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/15 pt-6 text-xs text-[#F1EFEA]/70 sm:flex-row sm:items-center">
          <p className="tabular-nums">
            &copy; <CopyrightYear /> {BUSINESS.name}. All rights reserved.
          </p>
          <p>Nepean &amp; Greater Ottawa, Ontario</p>
        </div>
      </div>
    </footer>
  );
}
