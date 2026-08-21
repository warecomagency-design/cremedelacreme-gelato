"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Clapperboard, Play } from "lucide-react";
import { Badge, Drip, Reveal, SplitWords, Sprinkles } from "@/components/ui";
import { useLead } from "@/components/lead";

const VIDEO_ID = "i1T98OeZnm4";
const VIDEO_TITLE = "Crème de la Crème – Artisan Gelato";
const CHANNEL = "https://www.youtube.com/@CremedelaCremeGelato";

export function Film() {
  const { open } = useLead();
  const [playing, setPlaying] = React.useState(false);

  return (
    <section id="film" className="grain relative overflow-hidden bg-cream-200 px-5 py-24 md:px-8 md:py-32">
      <Drip color="#FBE3EA" anchor="top" />
      <Sprinkles count={6} />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <Reveal>
          <Badge className="bg-ink text-cream-50" icon={<Clapperboard className="size-3.5" />}>
            The film
          </Badge>
        </Reveal>
        <h2 className="mt-6 text-[clamp(2.1rem,5.6vw,3.9rem)] leading-[1.02]">
          <SplitWords text="Straight from" />{" "}
          <span className="text-ink-400">
            <SplitWords text="the churn." delay={0.18} />
          </span>
        </h2>
        <Reveal delay={0.18}>
          <p className="mx-auto mt-5 max-w-lg text-[17px] leading-relaxed text-ink-600 md:text-[18.5px]">
            Our own film — the ingredients, the machines and the hands behind every jar that leaves
            Ilinden.
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.12} y={40}>
        <figure className="relative z-10 mx-auto mt-14 max-w-5xl">
          <div className="relative aspect-video overflow-hidden rounded-5xl bg-ink shadow-[0_44px_100px_-45px_rgba(54,44,39,.75)] ring-1 ring-ink/10">
            {playing ? (
              <iframe
                className="absolute inset-0 size-full"
                src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                title={VIDEO_TITLE}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={`Play the film: ${VIDEO_TITLE}`}
                className="group absolute inset-0 size-full"
              >
                <Image
                  src="/photos/film-poster.jpg"
                  alt={VIDEO_TITLE}
                  fill
                  sizes="(max-width:1024px) 92vw, 1024px"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.045]"
                />
                <span className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/20 to-ink/35 transition-opacity duration-500 group-hover:opacity-90" />

                <span className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center">
                  <motion.span
                    className="absolute size-[68px] rounded-full bg-cream-50/25 sm:size-24 md:size-32"
                    animate={{ scale: [1, 1.45], opacity: [0.55, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                  />
                  <span className="relative grid size-[56px] place-items-center rounded-full bg-crimson text-cream-50 shadow-[0_18px_40px_-14px_rgba(200,69,94,.95)] transition-transform duration-300 group-hover:scale-110 sm:size-[74px] md:size-[88px]">
                    <Play className="ml-0.5 size-6 fill-current sm:ml-1 sm:size-8 md:size-9" />
                  </span>
                </span>

                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-left sm:p-6 md:p-8">
                  <span>
                    <span className="eyebrow block text-cream-50/65">Brand film</span>
                    <span className="mt-1 block max-w-[210px] font-display text-[14.5px] font-extrabold leading-tight text-cream-50 sm:max-w-none sm:mt-1.5 sm:text-[19px] md:text-[24px]">
                      {VIDEO_TITLE}
                    </span>
                  </span>
                  <span className="hidden rounded-full bg-cream-50/14 px-4 py-2 text-[12.5px] font-semibold text-cream-50 backdrop-blur-sm sm:inline-block">
                    Watch now
                  </span>
                </span>
              </button>
            )}
          </div>

          <figcaption className="mt-6 flex flex-wrap items-center justify-center gap-3 text-center">
            <a
              href={CHANNEL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-ink/12 bg-cream-50 px-5 py-2.5 text-[14.5px] font-semibold text-ink-600 transition hover:border-ink/30 hover:text-ink"
            >
              More on YouTube
            </a>
            <button
              onClick={() => open("film")}
              className="btn-shine group/btn inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 font-display text-[14.5px] font-extrabold text-cream-50 transition hover:bg-ink-800 active:scale-95"
            >
              Request samples
            </button>
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
