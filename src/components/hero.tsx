"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { IceCreamCone, MapPin, Sparkles, Star } from "lucide-react";
import { Badge, Btn, Chip, Sprinkles, Typewriter } from "@/components/ui";
import { useLead } from "@/components/lead";
import { site } from "@/data/site";

const FLOATERS = [
  { src: "/photos/handmade.jpg", alt: "Hand-filling a jar of gelato", cls: "left-[1%] bottom-[6%] w-[22%] rotate-[-7deg] rounded-[2rem] lg:w-[19%]", d: 0.55 },
  { src: "/photos/gelato-3.jpg", alt: "Scoops of artisan gelato", cls: "right-[2%] bottom-[16%] w-[17%] rotate-[6deg] rounded-full lg:w-[14%]", d: 0.7 },
  { src: "/photos/plant-day.jpg", alt: "Crème de la Crème production plant in Ilinden", cls: "left-1/2 -translate-x-1/2 bottom-[-14%] w-[26%] rotate-[2deg] rounded-[2rem] lg:w-[22%]", d: 0.85 },
];

export function Hero() {
  const { open } = useLead();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  return (
    <section
      id="top"
      ref={ref}
      className="topo grain relative isolate overflow-hidden bg-cream-100 px-5 pb-[26vw] pt-32 md:px-8 md:pb-[20vw] md:pt-44"
    >
      {/* soft colour blobs */}
      <div className="pointer-events-none absolute -left-40 top-10 -z-10 size-[34rem] rounded-full bg-blush-100/70 blur-[110px] animate-drift" />
      <div className="pointer-events-none absolute -right-32 top-40 -z-10 size-[30rem] rounded-full bg-amber-100/70 blur-[110px] animate-drift [animation-delay:-7s]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 -z-10 size-[26rem] rounded-full bg-pistachio-100/60 blur-[110px] animate-drift [animation-delay:-12s]" />

      {/* rotating seal */}
      <motion.div
        className="pointer-events-none absolute right-6 top-24 hidden size-28 place-items-center md:grid lg:right-16 lg:size-36"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
      >
        <span className="absolute inset-0 rounded-full border-2 border-dashed border-crimson/45 animate-spin-slow" />
        <span className="absolute inset-3 rounded-full bg-blush-100" />
        <Image src="/brand/icon-light.png" alt="" width={150} height={168} className="relative h-[38%] w-auto opacity-90" />
      </motion.div>

      <Sprinkles />

      <motion.div style={{ y, opacity: fade, scale }} className="relative z-10 mx-auto max-w-6xl text-center">
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2.5"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
        >
          <Badge className="bg-cream-300" icon={<MapPin className="size-3.5 text-crimson" />}>
            {site.city} · {site.country}
          </Badge>
          <Badge className="bg-blush-200 -rotate-2">Authentic Italian</Badge>
          <Badge className="bg-pistachio-100 rotate-1" icon={<Star className="size-3.5 fill-amber text-amber" />}>
            Hand made
          </Badge>
        </motion.div>

        <h1 className="mt-8 text-[clamp(2.9rem,9.2vw,7.4rem)] leading-[0.93]">
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 34, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            Real Italian gelato,
          </motion.span>
          <motion.span
            className="mt-1 block"
            initial={{ opacity: 0, y: 34, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-crimson">
              <Typewriter words={["hand made", "small batch", "made to travel"]} />
            </span>
          </motion.span>
        </h1>

        <motion.p
          className="mx-auto mt-7 max-w-xl text-[17px] leading-relaxed text-ink-600 md:text-[19px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.72, duration: 0.8 }}
        >
          Seven signature flavours churned the traditional way in our plant in Ilinden, Skopje — for
          retail shelves, hotel kitchens and private label across Europe.
        </motion.p>

        <motion.div
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.86, duration: 0.8 }}
        >
          <button
            onClick={() => open("hero")}
            className="btn-shine group/btn inline-flex items-center gap-2 rounded-full bg-crimson px-8 py-4 font-display text-[15.5px] font-extrabold text-white shadow-[0_14px_32px_-14px_rgba(200,69,94,.95)] transition-all duration-300 hover:bg-crimson-600 active:scale-[0.97]"
          >
            Request samples
            <Sparkles className="size-4 transition-transform duration-300 group-hover/btn:rotate-12 group-hover/btn:scale-110" />
          </button>
          <Btn href="#flavours" variant="outline" className="px-8 py-4 text-[15.5px]">
            View flavours
          </Btn>
          <Btn href={`tel:${site.phoneHref}`} variant="outline" icon="phone" className="px-8 py-4 text-[15.5px]">
            Call us
          </Btn>
        </motion.div>

        <motion.div
          className="mt-7 flex flex-wrap items-center justify-center gap-2.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05, duration: 0.8 }}
        >
          <Chip icon={<IceCreamCone className="size-4 text-crimson" />}>Gelato &amp; sorbetto</Chip>
          <Chip icon={<Star className="size-4 text-amber" />}>Vegan · sugar free · gluten free</Chip>
          <Chip icon={<Sparkles className="size-4 text-pistachio" />}>Private label ready</Chip>
        </motion.div>
      </motion.div>

      {/* floating photo cards */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 mx-auto hidden h-[30vw] max-w-[1560px] md:block">
        {FLOATERS.map((f) => (
          <motion.div
            key={f.src}
            className={`absolute overflow-hidden shadow-[0_28px_60px_-30px_rgba(54,44,39,.55)] ${f.cls}`}
            initial={{ opacity: 0, y: 70, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: f.d, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image src={f.src} alt={f.alt} width={900} height={900} className="size-full object-cover" />
          </motion.div>
        ))}
        <motion.span
          className="absolute left-[3%] bottom-[36%] -rotate-6 rounded-full bg-crimson px-5 py-2 font-display text-[13px] font-extrabold uppercase tracking-wider text-white shadow-lg"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, type: "spring", damping: 12 }}
        >
          lampone, loud
        </motion.span>
        <motion.span
          className="absolute right-[2%] bottom-[48%] rotate-3 rounded-full bg-pistachio px-5 py-2 font-display text-[13px] font-extrabold uppercase tracking-wider text-white shadow-lg"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.35, type: "spring", damping: 12 }}
        >
          pistacchio, roasted
        </motion.span>
      </div>

      {/* mobile stack */}
      <div className="relative z-10 mt-12 flex items-end justify-center gap-3 md:hidden">
        {["/flavours/lampone.png", "/flavours/pistacchio.png", "/flavours/vaniglia.png"].map((s, i) => (
          <motion.div
            key={s}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + i * 0.12, duration: 0.8 }}
            className={i === 1 ? "w-[34%]" : "w-[27%] opacity-90"}
          >
            <Image src={s} alt="" width={700} height={1016} className="h-auto w-full drop-shadow-2xl" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
