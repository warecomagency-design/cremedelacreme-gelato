"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Mail, MapPin, Phone, Sparkles } from "lucide-react";
import { site, nav, flavours } from "@/data/site";
import { Btn, Drip, Sprinkles, SplitWords } from "@/components/ui";
import { useLead } from "@/components/lead";

export function Closer() {
  const { open } = useLead();

  return (
    <>
      <section className="relative overflow-hidden bg-crimson px-5 pb-24 pt-24 text-cream-50 md:px-8 md:pb-32 md:pt-32">
        <Drip color="#E6F0D8" anchor="top" />

        <Sprinkles />

        <motion.div
          className="pointer-events-none absolute right-[6%] top-1/2 hidden size-40 -translate-y-1/2 overflow-hidden rounded-full border-4 border-cream-50/85 shadow-2xl lg:block xl:size-52"
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <Image
            src="/photos/gelato-3.jpg"
            alt="A scoop of artisan gelato"
            width={900}
            height={900}
            className="size-full object-cover"
          />
        </motion.div>

        <motion.span
          className="absolute left-[8%] top-[26%] hidden -rotate-6 rounded-full bg-cream-300 px-5 py-2 font-display text-[13px] font-extrabold text-ink shadow-lg md:block"
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, type: "spring", damping: 12 }}
        >
          one more scoop
        </motion.span>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <h2 className="text-[clamp(2.4rem,7vw,5rem)] leading-[0.98] text-cream-50">
            <SplitWords text="Let’s put your name" />
            <br />
            <SplitWords text="on the jar." delay={0.2} />
          </h2>

          <p className="eyebrow mt-7 text-cream-50/75">
            Crème de la Crème · Artisan Gelato · {site.city}
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => open("closer")}
              className="btn-shine group/btn inline-flex items-center gap-2 rounded-full bg-cream-50 px-8 py-4 font-display text-[15.5px] font-extrabold text-ink shadow-[0_16px_36px_-18px_rgba(0,0,0,.6)] transition hover:bg-white active:scale-[0.97]"
            >
              Request samples
              <Sparkles className="size-4 transition-transform duration-300 group-hover/btn:rotate-12" />
            </button>
            <Btn href="#flavours" variant="ghost-light" className="px-8 py-4 text-[15.5px]">
              View flavours
            </Btn>
            <Btn href={`tel:${site.phoneHref}`} variant="ghost-light" icon="phone" className="px-8 py-4 text-[15.5px]">
              Call us
            </Btn>
          </div>
        </div>
      </section>

      <footer className="grain relative overflow-hidden bg-ink px-5 pb-10 pt-20 text-cream-100 md:px-8 md:pt-24">
        <div className="mx-auto grid max-w-[1360px] gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image
              src="/brand/logo.png"
              alt="Crème de la Crème — Artisan Gelato · Authentic Italian"
              width={1452}
              height={282}
              className="h-12 w-auto brightness-0 invert md:h-14"
            />
            <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-cream-100/62">
              Hand-made Italian gelato and sorbetto, produced in Ilinden, Skopje — for retail, HORECA
              and private label across Europe.
            </p>
            <div className="mt-6 flex gap-2.5">
              <a
                href={`tel:${site.phoneHref}`}
                aria-label="Call us"
                className="grid size-11 place-items-center rounded-full border border-cream-100/22 transition hover:bg-cream-50 hover:text-ink"
              >
                <Phone className="size-4" />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label="Email us"
                className="grid size-11 place-items-center rounded-full border border-cream-100/22 transition hover:bg-cream-50 hover:text-ink"
              >
                <Mail className="size-4" />
              </a>
              <a
                href={site.maps}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get directions"
                className="grid size-11 place-items-center rounded-full border border-cream-100/22 transition hover:bg-cream-50 hover:text-ink"
              >
                <MapPin className="size-4" />
              </a>
            </div>
          </div>

          <FooterCol title="Explore">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition hover:text-cream-50">
                  {n.label}
                </a>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Flavours">
            {flavours.slice(0, 5).map((f) => (
              <li key={f.slug}>
                <a href="#flavours" className="transition hover:text-cream-50">
                  {f.name}
                </a>
              </li>
            ))}
          </FooterCol>

          <FooterCol title="Find us">
            <li className="leading-relaxed">{site.address}</li>
            <li>
              <a href={`tel:${site.phoneHref}`} className="transition hover:text-cream-50">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="transition hover:text-cream-50">
                {site.email}
              </a>
            </li>
            <li className="pt-1 text-cream-100/40">VAT {site.vat}</li>
          </FooterCol>
        </div>

        <div className="mx-auto mt-14 flex max-w-[1360px] flex-col items-center justify-between gap-3 border-t border-cream-100/12 pt-7 text-[13px] text-cream-100/45 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.legal}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-3 w-1.5 rounded-l-sm bg-[#009246]" />
            <span className="inline-block h-3 w-1.5 bg-cream-50" />
            <span className="inline-block h-3 w-1.5 rounded-r-sm bg-[#CE2B37]" />
            Authentic Italian · Made in North Macedonia
          </p>
        </div>
      </footer>
    </>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="eyebrow text-cream-100/45">{title}</h3>
      <ul className="mt-5 space-y-3 text-[15px] text-cream-100/70">{children}</ul>
    </div>
  );
}
