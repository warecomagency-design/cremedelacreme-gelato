"use client";

import Image from "next/image";
import { Camera, IceCreamCone } from "lucide-react";
import { gallery, site } from "@/data/site";
import { Badge, Btn, Marquee, Reveal, SplitWords } from "@/components/ui";

export function Gallery() {
  const half = Math.ceil(gallery.length / 2);
  return (
    <section className="grain relative overflow-hidden bg-cream-100 py-24 md:py-32">
      <div className="mx-auto flex max-w-[1360px] flex-col justify-between gap-6 px-5 md:flex-row md:items-end md:px-8">
        <div>
          <Reveal>
            <Badge className="bg-pistachio-100" icon={<Camera className="size-3.5 text-pistachio" />}>
              From the plant
            </Badge>
          </Reveal>
          <h2 className="mt-5 text-[clamp(2rem,5vw,3.4rem)] leading-[1.02]">
            <SplitWords text="Fresh from Ilinden." />
          </h2>
        </div>
        <Reveal delay={0.15}>
          <Btn href={`mailto:${site.email}`} variant="outline">
            Ask for the catalogue
          </Btn>
        </Reveal>
      </div>

      <div className="mask-fade-x mt-14 space-y-5">
        <Marquee duration={52} pauseOnHover>
          {gallery.slice(0, half).map((g, i) => (
            <Tile key={g} src={g} i={i} />
          ))}
        </Marquee>
        <Marquee duration={58} reverse pauseOnHover>
          {gallery.slice(half).map((g, i) => (
            <Tile key={g} src={g} i={i + half} />
          ))}
        </Marquee>
      </div>

      <div className="mask-fade-x mt-12 select-none opacity-[0.14]">
        <Marquee duration={44}>
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="flex items-center">
              <span className="px-8 font-display text-[clamp(1.6rem,4vw,3rem)] font-black uppercase tracking-[0.14em] text-ink">
                Crème de la Crème
              </span>
              <IceCreamCone className="size-7 shrink-0 text-ink" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function Tile({ src, i }: { src: string; i: number }) {
  return (
    <div
      className="mx-2.5 w-[62vw] shrink-0 overflow-hidden rounded-4xl bg-cream-200 shadow-[0_22px_50px_-32px_rgba(54,44,39,.55)] transition-transform duration-500 hover:scale-[1.03] sm:w-[38vw] lg:w-[24vw]"
      style={{ rotate: `${i % 2 === 0 ? -1.6 : 1.8}deg` }}
    >
      <Image
        src={src}
        alt="Crème de la Crème gelato"
        width={1200}
        height={900}
        className="aspect-4/3 size-full object-cover"
      />
    </div>
  );
}
