"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Droplet, Hand, Leaf, Wheat } from "lucide-react";
import { Badge, Chip, Reveal, SplitWords, Stagger, StaggerItem } from "@/components/ui";

export function Craft() {
  return (
    <section id="craft" className="grain relative overflow-hidden bg-blush-100 px-5 py-24 md:px-8 md:py-32">
      {/* squiggle */}
      <svg
        viewBox="0 0 1200 220"
        className="pointer-events-none absolute -top-6 left-0 w-full text-blush-300"
        fill="none"
        aria-hidden
      >
        <motion.path
          d="M20 150C160 40 300 40 420 120s180 150 300 60 220-140 340-70 120 120 120 120"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
      </svg>
      <motion.span
        className="absolute right-[12%] top-24 size-4 rounded-full bg-amber"
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="mx-auto grid max-w-[1360px] items-center gap-12 lg:grid-cols-[1fr_.85fr] lg:gap-20">
        <div>
          <Reveal>
            <Badge className="bg-crimson text-cream-50" icon={<Droplet className="size-3.5" />}>
              The Crème method
            </Badge>
          </Reveal>

          <h2 className="mt-6 text-[clamp(2.2rem,5.6vw,4rem)] leading-[1.02]">
            <SplitWords text="Hand made." />
            <br />
            <SplitWords text="Every single batch." delay={0.18} />
          </h2>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-600 md:text-[18.5px]">
              We take immense pride in upholding the time-honoured methods of producing authentic
              Italian gelato. From selecting the finest ingredients to the meticulous blending and
              churning, every batch reflects the same quality standard — a celebration of Italy&apos;s
              culinary heritage, made in Skopje.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink-600 md:text-[18.5px]">
              Our team keeps pushing the boundaries — new flavours, textures and presentations, plus
              dairy-free, sugar-free and gluten-free builds, all with a stable shelf life for the long
              journey to your freezer.
            </p>
          </Reveal>

          <Stagger className="mt-8 flex flex-wrap gap-2.5" gap={0.08}>
            {[
              { t: "Traditional Italian method", i: <Hand className="size-4 text-crimson" /> },
              { t: "Premium ingredients", i: <Leaf className="size-4 text-pistachio" /> },
              { t: "Stable long shelf life", i: <Wheat className="size-4 text-amber" /> },
            ].map((c) => (
              <StaggerItem key={c.t}>
                <Chip icon={c.i}>{c.t}</Chip>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Reveal delay={0.15} y={40}>
          <div className="relative">
            <div className="arch relative aspect-3/4 overflow-hidden shadow-[0_40px_90px_-45px_rgba(54,44,39,.6)]">
              <Image
                src="/photos/handmade.jpg"
                alt="Hand-filling a jar of Crème de la Crème gelato"
                fill
                sizes="(max-width:1024px) 90vw, 480px"
                className="object-cover"
              />
            </div>
            <motion.div
              className="absolute -bottom-6 -left-6 w-40 overflow-hidden rounded-3xl border-4 border-blush-100 shadow-xl md:-left-10 md:w-52"
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45, type: "spring", damping: 16 }}
            >
              <Image
                src="/photos/ingredients.jpg"
                alt="The finest ingredients"
                width={980}
                height={652}
                className="size-full object-cover"
              />
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
