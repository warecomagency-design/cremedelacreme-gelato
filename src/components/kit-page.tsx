"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  MapPin,
  Package,
  Phone,
  Snowflake,
  Sparkles,
  Truck,
} from "lucide-react";
import { flavours, site } from "@/data/site";
import { kitContents, kitFaq, kitProof, kitSteps } from "@/data/kit";
import { KitForm } from "@/components/kit-form";
import { Badge, Chip, Drip, Marquee, Reveal, SplitWords, Sprinkles } from "@/components/ui";
import { SpoonCursor } from "@/components/spoon-cursor";
import { cn } from "@/lib/utils";

export function KitPage() {
  const { scrollY } = useScroll();
  const [showBar, setShowBar] = React.useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setShowBar(v > 900));

  return (
    <>
      <SpoonCursor />

      {/* ── brand bar — deliberately not navigation ── */}
      <header className="relative z-30 bg-cream-100 px-5 pt-6 md:px-10">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4">
          <Image
            src="/brand/logo.png"
            alt="Crème de la Crème — Artisan Gelato · Authentic Italian"
            width={1452}
            height={282}
            priority
            className="h-9 w-auto md:h-12"
          />
          <a
            href={`tel:${site.phoneHref}`}
            className="group inline-flex items-center gap-2.5 rounded-full border border-ink/12 bg-cream-50 px-4 py-2.5 text-[14.5px] font-semibold text-ink transition hover:border-ink/30 md:px-5"
          >
            <Phone className="size-4 text-crimson" />
            <span className="hidden sm:inline">{site.phone}</span>
            <span className="sm:hidden">Call</span>
          </a>
        </div>
      </header>

      {/* ── hero + primary form ── */}
      <section className="topo grain relative overflow-hidden bg-cream-100 px-5 pb-20 pt-10 md:px-10 md:pb-28 md:pt-14">
        <div className="pointer-events-none absolute -left-40 top-0 size-[32rem] rounded-full bg-blush-100/70 blur-[110px] animate-drift" />
        <div className="pointer-events-none absolute -right-32 top-32 size-[28rem] rounded-full bg-amber-100/70 blur-[110px] animate-drift [animation-delay:-7s]" />
        <Sprinkles count={7} />

        <div className="relative z-10 mx-auto grid max-w-[1240px] items-start gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div>
            <motion.div
              className="flex flex-wrap items-center gap-2.5"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <Badge className="bg-crimson text-cream-50" icon={<Package className="size-3.5" />}>
                Free sample kit
              </Badge>
              <Badge className="bg-cream-300" icon={<MapPin className="size-3.5 text-crimson" />}>
                Ships from Skopje
              </Badge>
            </motion.div>

            <h1 className="mt-7 text-[clamp(2.4rem,6vw,4.4rem)] leading-[0.98]">
              <motion.span
                className="block"
                initial={{ opacity: 0, y: 30, filter: "blur(9px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              >
                Seven flavours.
              </motion.span>
              <motion.span
                className="block text-crimson"
                initial={{ opacity: 0, y: 30, filter: "blur(9px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
              >
                One free box.
              </motion.span>
            </h1>

            <motion.p
              className="mt-6 max-w-lg text-[17.5px] leading-relaxed text-ink-600 md:text-[19px]"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Nobody lists a gelato they have not tasted. So we send the whole range, the price list
              and the technical file — and you decide afterwards.
            </motion.p>

            <motion.ul
              className="mt-7 space-y-2.5"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.5 } } }}
            >
              {[
                "All 7 signature flavours in retail jars",
                "Full price list — EXW and delivered, three volume tiers",
                "Spec sheets, allergens, shelf life and certificate file",
              ].map((t) => (
                <motion.li
                  key={t}
                  variants={{ hidden: { opacity: 0, x: -14 }, show: { opacity: 1, x: 0 } }}
                  className="flex items-start gap-3 text-[16px] leading-snug text-ink md:text-[16.5px]"
                >
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-pistachio text-white">
                    <Check className="size-3" strokeWidth={3.5} />
                  </span>
                  {t}
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              className="mt-8 flex flex-wrap gap-2.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.7 }}
            >
              <Chip icon={<Clock className="size-4 text-crimson" />}>Ships in 5 working days</Chip>
              <Chip icon={<Snowflake className="size-4 text-pistachio" />}>−18 °C cold chain</Chip>
              <Chip icon={<Truck className="size-4 text-amber" />}>Duty-free into the EU</Chip>
            </motion.div>

            {/* jars */}
            <div className="mt-10 flex items-end gap-1 sm:gap-2">
              {flavours.slice(0, 7).map((f, i) => (
                <motion.div
                  key={f.slug}
                  initial={{ opacity: 0, y: 34 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.75 + i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-1"
                >
                  <Image
                    src={f.jar}
                    alt={`${f.name} — ${f.en}`}
                    width={700}
                    height={1016}
                    className="h-auto w-full drop-shadow-xl"
                  />
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:sticky lg:top-8"
          >
            <KitForm id="kit-form" source="numune-lp-hero" />
          </motion.div>
        </div>
      </section>

      {/* ── marquee ── */}
      <div className="relative z-20 bg-crimson py-6 md:py-7">
        <Marquee duration={32} pauseOnHover>
          {[
            "SORBETTO AL LAMPONE",
            "VANIGLIA",
            "PISTACCHIO",
            "FRAGOLA AL LATTE",
            "NOCCIOLA",
            "CIOCCOLATO FONDENTE",
            "CIOCCOLATO",
          ].map((w, i) => (
            <span key={`${w}-${i}`} className="flex items-center">
              <span className="px-7 font-display text-[14px] font-black uppercase tracking-[0.2em] text-cream-50 md:px-9 md:text-[17px]">
                {w}
              </span>
              <Sparkles className="size-4 shrink-0 text-cream-50/55" />
            </span>
          ))}
        </Marquee>
        <Drip color="#C8455E" anchor="bottom" />
      </div>

      {/* ── what's in the box ── */}
      <section className="grain relative bg-cream-200 px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Badge className="bg-cream-400" icon={<Package className="size-3.5 text-crimson" />}>
              What lands on your desk
            </Badge>
          </Reveal>
          <h2 className="mt-6 text-[clamp(2rem,5.2vw,3.4rem)] leading-[1.03]">
            <SplitWords text="Three things in one box." />
          </h2>
        </div>

        <div className="mx-auto mt-14 grid max-w-[1240px] gap-5 md:grid-cols-3">
          {kitContents.map((c, i) => (
            <motion.article
              key={c.n}
              initial={{ opacity: 0, y: 42 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.7, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col rounded-5xl border border-ink/8 bg-cream-50 p-8 shadow-[0_22px_54px_-34px_rgba(54,44,39,.5)]"
            >
              <span className="font-display text-[2.6rem] font-black leading-none text-crimson">{c.n}</span>
              <h3 className="mt-5 text-[1.42rem] leading-tight">{c.title}</h3>
              <p className="mt-3 flex-1 text-[15.5px] leading-relaxed text-ink-600">{c.body}</p>
              <span className="mt-6 inline-flex w-fit rounded-full bg-blush-100 px-4 py-2 text-[12.5px] font-bold text-crimson-600">
                {c.tag}
              </span>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ── why open it ── */}
      <section className="grain relative bg-ink px-5 py-24 text-cream-100 md:px-10 md:py-32">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-28 top-16 size-[26rem] rounded-full bg-crimson/12 blur-[110px]" />
          <div className="absolute -right-20 bottom-8 size-[22rem] rounded-full bg-pistachio/12 blur-[110px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="eyebrow inline-flex items-center gap-2 rounded-full bg-cream-100/10 px-4 py-2">
              <Sparkles className="size-3.5" />
              Why it is worth opening
            </span>
          </Reveal>
          <h2 className="mt-6 text-[clamp(2rem,5.2vw,3.4rem)] leading-[1.03] text-cream-50">
            <SplitWords text="Six reasons buyers keep the second call." />
          </h2>
        </div>

        <div className="relative z-10 mx-auto mt-14 grid max-w-[1240px] gap-4 md:grid-cols-2 lg:grid-cols-3">
          {kitProof.map((p, i) => (
            <motion.div
              key={p.k}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-4xl border border-cream-100/10 bg-cream-100/5 p-7"
            >
              <span className="grid size-10 place-items-center rounded-full bg-crimson/20 text-crimson-400">
                <Check className="size-5" strokeWidth={3} />
              </span>
              <h3 className="mt-5 text-[1.2rem] leading-tight text-cream-50">{p.k}</h3>
              <p className="mt-2.5 text-[15px] leading-relaxed text-cream-100/70">{p.v}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── how it works ── */}
      <section className="grain relative bg-blush-100 px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Badge className="bg-crimson text-cream-50" icon={<Clock className="size-3.5" />}>
              How it works
            </Badge>
          </Reveal>
          <h2 className="mt-6 text-[clamp(2rem,5.2vw,3.4rem)] leading-[1.03]">
            <SplitWords text="Sixty seconds now. Five days to taste." />
          </h2>
        </div>

        <ol className="mx-auto mt-14 grid max-w-[1240px] gap-5 md:grid-cols-3">
          {kitSteps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-5xl bg-cream-50 p-8 shadow-[0_22px_54px_-34px_rgba(54,44,39,.45)]"
            >
              <span className="grid size-12 place-items-center rounded-full bg-ink font-display text-[1.35rem] font-black text-cream-50">
                {s.n}
              </span>
              <h3 className="mt-5 text-[1.42rem] leading-tight">{s.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink-600">{s.body}</p>
              {i < kitSteps.length - 1 && (
                <ArrowRight className="absolute -right-3 top-1/2 hidden size-6 -translate-y-1/2 text-crimson md:block" />
              )}
            </motion.li>
          ))}
        </ol>
      </section>

      {/* ── FAQ ── */}
      <section className="grain relative bg-cream-100 px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-16 lg:self-start">
            <Reveal>
              <Badge className="bg-pistachio-100">Straight answers</Badge>
            </Reveal>
            <h2 className="mt-6 text-[clamp(2rem,4.6vw,3.2rem)] leading-[1.03]">
              <SplitWords text="The questions everybody asks." />
            </h2>
            <Reveal delay={0.15}>
              <p className="mt-5 max-w-sm text-[16.5px] leading-relaxed text-ink-600">
                If yours is not here, put it in the form — or call {site.phone} and ask a human.
              </p>
            </Reveal>
          </div>

          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {kitFaq.map((f, i) => (
              <Faq key={f.q} q={f.q} a={f.a} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── closing CTA ── */}
      <section className="relative overflow-hidden bg-crimson px-5 py-24 text-cream-50 md:px-10 md:py-32">
        <Sprinkles count={7} />
        <div className="relative z-10 mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[1fr_.9fr] lg:gap-16">
          <div>
            <h2 className="text-[clamp(2.2rem,5.6vw,4rem)] leading-[1.0] text-cream-50">
              <SplitWords text="The box is packed." />
              <br />
              <SplitWords text="Send us an address." delay={0.18} />
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-cream-50/85 md:text-[18.5px]">
                Free samples, no obligation and no follow-up spam. Worst case, you taste excellent
                gelato and say no.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`tel:${site.phoneHref}`}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-cream-50/45 px-7 py-3.5 font-display text-[15px] font-extrabold transition hover:bg-cream-50 hover:text-ink"
                >
                  <Phone className="size-4" />
                  {site.phone}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-cream-50/45 px-7 py-3.5 font-display text-[15px] font-extrabold transition hover:bg-cream-50 hover:text-ink"
                >
                  {site.email}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} y={40}>
            <KitForm id="kit-form-bottom" source="numune-lp-closer" compact />
          </Reveal>
        </div>
      </section>

      {/* ── legal strip, no navigation ── */}
      <footer className="bg-ink px-5 pb-28 pt-9 text-cream-100/55 md:px-10 lg:pb-9">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-3 text-center text-[13px] sm:flex-row sm:text-left">
          <p>
            {site.legal} · {site.address} · VAT {site.vat}
          </p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-3 w-1.5 rounded-l-sm bg-[#009246]" />
            <span className="inline-block h-3 w-1.5 bg-cream-50" />
            <span className="inline-block h-3 w-1.5 rounded-r-sm bg-[#CE2B37]" />
            Authentic Italian · Made in North Macedonia
          </p>
        </div>
      </footer>

      {/* ── sticky mobile CTA ── */}
      <AnimatePresence>
        {showBar && (
          <motion.div
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ type: "spring", damping: 26, stiffness: 260 }}
            className="fixed inset-x-0 bottom-0 z-[90] border-t border-ink/10 bg-cream-50/95 px-4 py-3 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center gap-3">
              <a
                href={`tel:${site.phoneHref}`}
                aria-label={`Call ${site.phone}`}
                className="grid size-12 shrink-0 place-items-center rounded-full border-2 border-ink/80 text-ink"
              >
                <Phone className="size-4.5" />
              </a>
              <a
                href="#kit-form"
                className="btn-shine flex flex-1 items-center justify-center gap-2 rounded-full bg-crimson px-6 py-3.5 font-display text-[15px] font-extrabold text-white"
              >
                Get my free kit
                <ArrowRight className="size-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Faq({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = React.useState(index === 0);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: Math.min(index, 4) * 0.05 }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-start justify-between gap-6 py-6 text-left"
      >
        <span className="font-display text-[17.5px] font-extrabold leading-snug tracking-[-0.02em] text-ink md:text-[19.5px]">
          {q}
        </span>
        <span
          className={cn(
            "mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border border-ink/15 transition-all duration-300",
            open && "rotate-180 border-crimson bg-crimson text-cream-50"
          )}
        >
          <ChevronDown className="size-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-12 text-[16px] leading-relaxed text-ink-600">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
