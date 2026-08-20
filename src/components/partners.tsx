"use client";

import { motion } from "motion/react";
import { Boxes, Globe2, Leaf, Package, Quote, Sparkles, Store } from "lucide-react";
import { capabilities, stats } from "@/data/site";
import { Btn, NumberTicker, Reveal, SplitWords } from "@/components/ui";
import { useLead } from "@/components/lead";

const ICONS = [Sparkles, Leaf, Package, Boxes, Store, Globe2];
const DOTS = ["#6E9448", "#E06A85", "#DFA84C", "#C8455E", "#E9D3AC"];

export function Partners() {
  const { open } = useLead();

  return (
    <section id="partners" className="grain relative bg-ink px-5 pb-28 pt-8 text-cream-100 md:px-8 md:pb-36">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 top-20 size-[28rem] rounded-full bg-crimson/12 blur-[110px]" />
        <div className="absolute -right-24 bottom-10 size-[24rem] rounded-full bg-pistachio/12 blur-[110px]" />
      </div>

      <div className="mx-auto grid max-w-[1360px] items-start gap-14 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <span className="eyebrow inline-flex items-center gap-2 rounded-full bg-cream-100/10 px-4 py-2 text-cream-100">
              <Quote className="size-3.5" />
              Built for partners
            </span>
          </Reveal>

          <div className="mt-6 flex items-end gap-5">
            <span className="font-display text-[clamp(3.5rem,8vw,6.5rem)] font-black leading-[0.8] text-cream-50">
              <NumberTicker value={7} />
            </span>
            <div className="flex gap-2 pb-4">
              {DOTS.map((c, i) => (
                <motion.span
                  key={c}
                  className="block size-4 rounded-full"
                  style={{ background: c }}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08, type: "spring", damping: 12 }}
                />
              ))}
            </div>
          </div>

          <h2 className="mt-2 text-[clamp(1.6rem,3.2vw,2.3rem)] leading-[1.05] text-cream-50">
            <SplitWords text="Signature flavours, ready for your shelf." />
          </h2>

          <Reveal delay={0.2}>
            <p className="mt-4 max-w-md text-[16px] leading-relaxed text-cream-100/72">
              Our focus is hospitality, retail markets, hotels, restaurants and cafés — with special
              gelato packaging and a production line that scales with you.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={() => open("partners")}
                className="btn-shine group/btn inline-flex items-center gap-2 rounded-full bg-cream-50 px-7 py-3.5 font-display text-[15px] font-extrabold text-ink transition hover:bg-white active:scale-95"
              >
                Request samples
                <Sparkles className="size-4 transition-transform group-hover/btn:rotate-12" />
              </button>
              <Btn href="#visit" variant="ghost-light">
                Talk to us
              </Btn>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-cream-100/12 pt-7">
            {stats.map((s) => (
              <Reveal key={s.label} delay={0.1}>
                <p className="font-display text-[clamp(1.3rem,2.6vw,1.9rem)] font-black leading-none text-cream-50">
                  <NumberTicker value={s.v} suffix={s.suffix} />
                </p>
                <p className="mt-1.5 text-[12.5px] leading-snug text-cream-100/60">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <ul className="space-y-5">
          {capabilities.map((c, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.li
                key={c.k}
                initial={{ opacity: 0, y: 40, rotate: i % 2 ? 2.4 : -2.4 }}
                whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.1 : -1.1 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ rotate: 0, scale: 1.015 }}
                className="relative overflow-hidden rounded-4xl bg-cream-50 p-7 text-ink shadow-[0_26px_60px_-34px_rgba(0,0,0,.8)] md:p-8"
              >
                <span
                  className="absolute left-0 top-0 h-full w-1.5"
                  style={{ background: DOTS[i % DOTS.length] }}
                />
                <div className="flex items-start justify-between gap-4">
                  <span
                    className="grid size-11 shrink-0 place-items-center rounded-full"
                    style={{ background: `${DOTS[i % DOTS.length]}22`, color: DOTS[i % DOTS.length] }}
                  >
                    <Icon className="size-5" />
                  </span>
                  <span className="rounded-full bg-cream-200 px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-ink-600">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-[1.35rem] leading-tight">{c.k}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-600">{c.v}</p>
                <div className="mt-5 flex items-center justify-between border-t border-dashed border-ink/18 pt-3">
                  <span className="flex gap-1.5">
                    {DOTS.slice(0, 3).map((d) => (
                      <span key={d} className="size-2 rounded-full" style={{ background: d }} />
                    ))}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-400">
                    Crème de la Crème · Skopje
                  </span>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
