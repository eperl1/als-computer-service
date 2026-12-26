import { IS_PREVIEW } from "@/lib/site-config";
import { Info } from "lucide-react";

export function PreviewBanner() {
  if (!IS_PREVIEW) return null;

  return (
    <div className="bg-slate-900 text-slate-200 border-b border-slate-800">
      <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2 text-center text-xs sm:text-sm">
        <Info className="h-3.5 w-3.5 shrink-0 text-blue-400" aria-hidden="true" />
        <p className="leading-snug">
          <span className="font-semibold text-white">
            Concept Redesign Preview for ALS Computer Service
          </span>{" "}
          — Final edits, live form routing &amp; domain connection available upon approval.
        </p>
      </div>
    </div>
  );
}
