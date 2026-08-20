"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { CakeSlice, ChevronDown } from "lucide-react";
import { lanes } from "@/data/site";
import { Badge, Sprinkles, SplitWords } from "@/components/ui";

export function Lanes() {
  const ref = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section
      ref={ref}
      className="topo grain relative bg-cream-100"
      style={{ height: `${lanes.length * 105}vh` }}
    >
      <div className="sticky top-0 flex h-dvh flex-col overflow-hidden">
        <Sprinkles />

        <div className="mx-auto w-full max-w-[1360px] px-5 pt-28 md:px-8 md:pt-32">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <Badge className="bg-amber-100" icon={<CakeSlice className="size-3.5 text-amber" />}>
                Today&apos;s sweet lineup
              </Badge>
              <h2 className="mt-5 text-[clamp(2rem,5.2vw,3.5rem)] leading-[1.02]">
                <SplitWords text="What’s in the cabinet." />
              </h2>
            </div>
            <p className="max-w-sm text-[16.5px] leading-relaxed text-ink-600">
              Four lanes, seven recipes. We rotate seasonal builds and develop new ones on request —
              tell us the brief and we will churn it.
            </p>
          </div>
        </div>

        <div className="relative flex flex-1 items-center justify-center">
          <h3
            aria-hidden
            className="pointer-events-none select-none whitespace-nowrap text-[clamp(4rem,15vw,13rem)] leading-none text-ink/90"
          >
            Pick a lane.
          </h3>

          <div className="absolute inset-0 grid place-items-center">
            {lanes.map((l, k) => (
              <LaneCard key={l.n} lane={l} index={k} total={lanes.length} progress={scrollYProgress} />
            ))}
          </div>
        </div>

        <div className="pb-10 text-center">
          <span className="eyebrow text-ink-400">Keep scrolling</span>
          <ChevronDown className="mx-auto mt-1.5 size-5 animate-bounce text-ink-400" />
        </div>
      </div>
    </section>
  );
}

function LaneCard({
  lane,
  index,
  total,
  progress,
}: {
  lane: (typeof lanes)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const seg = 1 / total;
  const start = index * seg;
  const end = start + seg;

  const y = useTransform(progress, [start, end], ["0%", "-125%"]);
  const rotate = useTransform(progress, [start, end], [index % 2 === 0 ? -4 : 5, index % 2 === 0 ? -22 : 20]);
  const opacity = useTransform(progress, [start, end - seg * 0.28, end], [1, 1, 0]);
  const scale = useTransform(progress, [start, end], [1, 0.86]);

  return (
    <motion.article
      style={{ y, rotate, opacity, scale, zIndex: total - index }}
      className="absolute w-[76vw] max-w-[380px] overflow-hidden rounded-4xl shadow-[0_36px_80px_-40px_rgba(54,44,39,.62)]"
    >
      <div className="relative aspect-4/3 overflow-hidden bg-cream-200">
        <Image
          src={lane.img}
          alt={`${lane.title} gelato jar`}
          fill
          sizes="(max-width:768px) 76vw, 380px"
          className="object-contain p-4"
        />
        <span className="absolute left-4 top-4 rounded-full bg-ink/72 px-3.5 py-1.5 font-display text-[11.5px] font-extrabold uppercase tracking-[0.14em] text-cream-50 backdrop-blur">
          Cabinet · № {lane.n}
        </span>
      </div>

      <div className="relative px-6 pb-6 pt-5" style={{ backgroundColor: lane.tint }}>
        <span
          aria-hidden
          className="absolute bottom-2 right-4 font-display text-[4.5rem] font-black leading-none opacity-25"
          style={{ color: lane.accent }}
        >
          {lane.n}
        </span>
        <h4 className="relative text-[1.65rem] leading-tight" style={{ color: lane.accent }}>
          {lane.title}
        </h4>
        <p className="relative mt-2 max-w-[85%] text-[14.5px] leading-relaxed text-ink-600">{lane.desc}</p>
        <div className="relative mt-5 flex items-center gap-2 border-t border-dashed border-ink/22 pt-3">
          <span className="size-2 rounded-full" style={{ background: lane.accent }} />
          <span className="text-[11.5px] font-bold uppercase tracking-[0.18em] text-ink-600">
            Crème de la Crème · № {lane.n}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
