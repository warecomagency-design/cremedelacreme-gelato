"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { moments } from "@/data/site";
import { Badge, Reveal, SplitWords } from "@/components/ui";

export function Moments() {
  return (
    <section className="grain relative overflow-hidden bg-cream-100 px-5 pb-0 pt-24 md:px-8 md:pt-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <Badge className="bg-blush-200" icon={<Heart className="size-3.5 text-crimson" />}>
            Where it lands
          </Badge>
        </Reveal>
        <h2 className="mt-6 text-[clamp(2.1rem,5.6vw,3.9rem)] leading-[1.02]">
          <SplitWords text="Small rituals, sweet endings." />
        </h2>
      </div>

      <div className="mx-auto mt-14 grid max-w-[1360px] gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {moments.map((m, i) => (
          <motion.article
            key={m.title}
            initial={{ opacity: 0, y: 44 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="group"
          >
            <div className="relative aspect-3/4 overflow-hidden rounded-4xl bg-cream-200 shadow-[0_20px_50px_-30px_rgba(54,44,39,.5)]">
              <Image
                src={m.img}
                alt={m.title}
                fill
                sizes="(max-width:640px) 90vw, (max-width:1024px) 45vw, 260px"
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.09]"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
            <h3 className="mt-4 text-[1.3rem] leading-tight">{m.title}</h3>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-600">{m.caption}</p>
          </motion.article>
        ))}
      </div>

      <div className="relative -mx-5 mt-20 h-[60px] md:-mx-8 md:h-[90px]">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
          <path fill="#362C27" d="M0 90h1440V34C1200 4 960 0 720 0S240 4 0 34v56z" />
        </svg>
      </div>
    </section>
  );
}
