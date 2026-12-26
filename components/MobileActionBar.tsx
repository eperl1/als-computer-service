import { CalendarCheck, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/site-config";

export function MobileActionBar() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2.5 shadow-[0_-2px_10px_rgba(11,31,58,0.08)] backdrop-blur-xs md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#0B1F3A] px-3 py-2.5 text-sm font-semibold text-white transition-colors active:bg-[#163257]"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          Call Now
        </a>
        <a
          href="#contact"
          className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm font-semibold text-[#0B1F3A] transition-colors active:bg-[#F4F5F7]"
        >
          <CalendarCheck className="h-4 w-4 shrink-0 text-[#1E4068]" aria-hidden="true" />
          Request Service
        </a>
      </div>
    </div>
  );
}
