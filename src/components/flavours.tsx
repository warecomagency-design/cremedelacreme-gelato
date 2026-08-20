"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { IceCreamCone, Leaf, Droplet, Cherry, Citrus, Snowflake, Sparkles } from "lucide-react";
import { flavours } from "@/data/site";
import { Badge, Btn, SplitWords } from "@/components/ui";
import { cn } from "@/lib/utils";

const ICONS = [
  [Cherry, Droplet],
  [Sparkles, IceCreamCone],
  [Leaf, Droplet],
  [Cherry, Citrus],
  [Leaf, Sparkles],
  [Snowflake, Droplet],
  [IceCreamCone, Sparkles],
];

export function Flavours() {
  const ref = React.useRef<HTMLElement>(null);
  const [i, setI] = React.useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const stops = flavours.map((_, k) => k / (flavours.length - 1));
  const bg = useTransform(scrollYProgress, stops, flavours.map((f) => f.tint));

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(flavours.length - 1, Math.max(0, Math.round(v * (flavours.length - 1))));
    setI(next);
  });

  const active = flavours[i];

  return (
    <motion.section
      id="flavours"
      ref={ref}
      style={{ backgroundColor: bg, ["--drip-to" as string]: flavours[0].tint }}
      className="grain relative"
    >
      <div className="px-5 pt-20 md:px-8 md:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="bg-white/70 backdrop-blur" icon={<IceCreamCone className="size-3.5 text-crimson" />}>
            The range
          </Badge>
          <h2 className="mt-6 text-[clamp(2.1rem,5.6vw,3.9rem)] leading-[1.02]">
            <SplitWords text="Pick a flavour." />{" "}
            <span className="text-ink-400">
              <SplitWords text="We handle the rest." delay={0.2} />
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[17px] leading-relaxed text-ink-600 md:text-[18.5px]">
            Seven signature builds in the core range. Scroll through and see where your shelf lands.
          </p>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1360px] gap-8 px-5 pb-24 pt-14 md:px-8 md:pb-32 lg:grid-cols-2 lg:gap-14">
        {/* sticky preview */}
        <div className="hidden lg:block">
          <div className="sticky top-28">
            <motion.div
              className="overflow-hidden rounded-5xl p-6 shadow-[0_30px_70px_-40px_rgba(54,44,39,.5)] xl:p-7"
              style={{ backgroundColor: active.soft }}
            >
              <div className="relative h-[30vh] max-h-[290px] min-h-[210px] overflow-hidden rounded-4xl bg-white/45">
                <span className="absolute left-4 top-4 z-10 rounded-full bg-cream-50/95 px-4 py-1.5 font-display text-[12.5px] font-extrabold tracking-wide text-ink">
                  {active.n} / 0{flavours.length}
                </span>
                {flavours.map((f, k) => (
                  <motion.div
                    key={f.slug}
                    className="absolute inset-0 p-5"
                    animate={{ opacity: k === i ? 1 : 0, scale: k === i ? 1 : 0.9, y: k === i ? 0 : 20 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Image
                      src={f.jar}
                      alt={`${f.name} — ${f.en} gelato jar`}
                      fill
                      sizes="(max-width:1024px) 60vw, 420px"
                      className="object-contain p-4 drop-shadow-2xl"
                    />
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between">
                <span className="text-[13.5px] font-bold uppercase tracking-[0.14em] text-ink-600">
                  {active.kind}
                </span>
                <span className="block size-3 rounded-full" style={{ background: active.accent }} />
              </div>
              <h3 className="mt-2 text-[clamp(1.4rem,2.2vw,1.85rem)] leading-[1.08]">{active.name}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-ink-600">{active.blurb}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {active.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-white/75 px-3 py-1.5 text-[12.5px] font-semibold text-ink-600"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-2">
                {flavours.map((f, k) => (
                  <span
                    key={f.slug}
                    className={cn(
                      "h-2 rounded-full transition-all duration-400",
                      k === i ? "w-7" : "w-2 bg-ink/20"
                    )}
                    style={k === i ? { background: active.accent } : undefined}
                  />
                ))}
              </div>
            </motion.div>

            <div className="mt-5 flex justify-center">
              <Btn href="#partners" variant="outline">
                See how we supply
              </Btn>
            </div>
          </div>
        </div>

        {/* scrolling list */}
        <ul className="space-y-6 lg:space-y-8">
          {flavours.map((f, k) => {
            const [A, B] = ICONS[k % ICONS.length];
            return (
              <motion.li
                key={f.slug}
                initial={{ opacity: 0, y: 46 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-90px" }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-5xl border border-white/50 bg-white/50 p-7 backdrop-blur-sm transition-colors duration-500 md:p-9 lg:min-h-[58vh] lg:flex lg:flex-col lg:justify-center"
                style={{ backgroundColor: k === i ? "rgba(255,255,255,.62)" : "rgba(255,255,255,.4)" }}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className="font-display text-[clamp(2rem,5vw,3rem)] font-black leading-none"
                    style={{ color: f.accent }}
                  >
                    {f.n}
                  </span>
                  <span className="flex items-center gap-2.5 pt-1" style={{ color: f.accent }}>
                    <A className="size-5" />
                    <B className="size-5" />
                  </span>
                </div>

                <div className="mt-5 flex items-start gap-5">
                  <div className="lg:hidden">
                    <Image
                      src={f.jar}
                      alt={`${f.name} jar`}
                      width={700}
                      height={1016}
                      className="w-24 shrink-0 drop-shadow-xl sm:w-28"
                    />
                  </div>
                  <div>
                    <span className="text-[12.5px] font-bold uppercase tracking-[0.16em] text-ink-400">
                      {f.kind} · {f.en}
                    </span>
                    <h3 className="mt-1.5 text-[clamp(1.35rem,3vw,2rem)] leading-[1.08]">{f.name}</h3>
                    <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-ink-600">{f.blurb}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2">
                  {f.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-ink/8 bg-cream-50 px-3.5 py-1.5 text-[12.5px] font-semibold text-ink-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <p className="mt-5 font-display text-[15px] font-extrabold italic" style={{ color: f.accent }}>
                  “{f.note}”
                </p>

              </motion.li>
            );
          })}
        </ul>
      </div>
    </motion.section>
  );
}
