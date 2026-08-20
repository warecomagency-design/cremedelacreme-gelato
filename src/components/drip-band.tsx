"use client";

import { Sparkles } from "lucide-react";
import { Drip, Marquee } from "@/components/ui";
import { marqueeWords } from "@/data/site";
import { flavours } from "@/data/site";

export function DripBand() {
  return (
    <div className="relative z-30 -mt-px bg-crimson py-7 md:py-9">
      <Marquee duration={34} pauseOnHover>
        {marqueeWords.map((w, i) => (
          <span key={`${w}-${i}`} className="flex items-center">
            <span className="px-7 font-display text-[15px] font-black uppercase tracking-[0.22em] text-cream-50 md:px-10 md:text-[19px]">
              {w}
            </span>
            <Sparkles className="size-4 shrink-0 text-cream-50/55 md:size-5" />
          </span>
        ))}
      </Marquee>
      <Drip color="#C8455E" anchor="bottom" />
    </div>
  );
}

export const firstFlavourTint = flavours[0].tint;
