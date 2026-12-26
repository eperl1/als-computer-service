import { BUSINESS } from "@/lib/site-config";

export function MobileActionBar() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#141413] bg-[#FAF9F6] px-3 py-2.5 md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex items-center justify-center rounded-none bg-[#0F2942] px-3 py-2.5 text-sm font-semibold tabular-nums text-white transition-colors active:bg-[#173A5C]"
        >
          Call {BUSINESS.phoneDisplay}
        </a>
        <a
          href="#contact"
          className="inline-flex items-center justify-center rounded-none border border-[#141413] bg-white px-3 py-2.5 text-sm font-semibold text-[#141413] transition-colors active:bg-[#F1EFEA]"
        >
          Request Service
        </a>
      </div>
    </div>
  );
}
