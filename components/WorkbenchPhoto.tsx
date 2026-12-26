"use client";

import { useState } from "react";
import Image from "next/image";
import { BUSINESS } from "@/lib/site-config";

export function WorkbenchPhoto() {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="m-0">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none border border-[#D6D3CD] bg-[#E5E2DC]">
        {!failed ? (
          <Image
            src={BUSINESS.heroImageUrl}
            alt={BUSINESS.heroImageAlt}
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            onError={() => setFailed(true)}
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-[#0F2942] p-6 text-[#F1EFEA]">
            <p className="font-serif text-lg font-medium">{BUSINESS.name}</p>
            <div className="border-t border-white/20 pt-3 text-xs text-[#F1EFEA]/80">
              <p>{BUSINESS.address}</p>
              <p className="mt-0.5">{BUSINESS.partnerBadge}</p>
            </div>
          </div>
        )}
      </div>
      <figcaption className="mt-2.5 text-xs text-[#57534E]">
        {BUSINESS.heroCaption}
      </figcaption>
    </figure>
  );
}
