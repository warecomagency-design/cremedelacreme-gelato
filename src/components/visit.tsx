"use client";

import Image from "next/image";
import { Clock, Mail, MapPin, Phone, User } from "lucide-react";
import { site } from "@/data/site";
import { Badge, Btn, Reveal, SplitWords } from "@/components/ui";

export function Visit() {
  return (
    <section id="visit" className="grain relative overflow-hidden bg-pistachio-100 px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto grid max-w-[1360px] items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
        <Reveal>
          <div className="grain relative flex h-full flex-col rounded-5xl bg-ink p-8 text-cream-100 md:p-11">
            <Badge className="bg-cream-100/10 text-cream-50" icon={<MapPin className="size-3.5" />}>
              Visit the plant
            </Badge>

            <h2 className="mt-7 text-[clamp(2rem,4.6vw,3.2rem)] leading-[1.02] text-cream-50">
              <SplitWords text="Come to the source." />
            </h2>

            <div className="mt-8 space-y-5 border-t border-cream-100/15 pt-7">
              <Row icon={<MapPin className="size-4" />} label="Address">
                {site.address}
              </Row>
              <Row icon={<Phone className="size-4" />} label="Phone">
                <a href={`tel:${site.phoneHref}`} className="transition hover:text-cream-50">
                  {site.phone}
                </a>
              </Row>
              <Row icon={<Mail className="size-4" />} label="Email">
                <a href={`mailto:${site.email}`} className="transition hover:text-cream-50">
                  {site.email}
                </a>
              </Row>
              <Row icon={<Clock className="size-4" />} label="Opening hours">
                <span className="block">
                  {site.hours.map((h) => (
                    <span key={h.d} className="block">
                      {h.d}: <span className="text-cream-50">{h.h}</span>
                    </span>
                  ))}
                </span>
              </Row>
            </div>

            <div className="mt-7 grid gap-3 border-t border-cream-100/15 pt-7 sm:grid-cols-2">
              {site.people.map((p) => (
                <div key={p.name} className="rounded-3xl bg-cream-100/7 p-4">
                  <span className="eyebrow flex items-center gap-1.5 text-cream-100/55">
                    <User className="size-3" />
                    {p.role}
                  </span>
                  <p className="mt-1.5 font-display text-[15.5px] font-extrabold text-cream-50">{p.name}</p>
                  <a
                    href={`tel:${p.phoneHref}`}
                    className="mt-0.5 block text-[13.5px] text-cream-100/70 transition hover:text-cream-50"
                  >
                    {p.phone}
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href={site.maps} variant="cream">
                Get directions
              </Btn>
              <Btn href={`tel:${site.phoneHref}`} variant="ghost-light" icon="phone">
                Call us
              </Btn>
            </div>

            <p className="mt-7 text-[12.5px] leading-relaxed text-cream-100/45">
              {site.legal} · VAT {site.vat}
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="flex h-full flex-col gap-5">
            <div className="relative aspect-16/10 overflow-hidden rounded-5xl shadow-[0_30px_70px_-40px_rgba(54,44,39,.55)]">
              <Image
                src="/photos/plant-night.jpg"
                alt="Crème de la Crème production facility at night"
                fill
                sizes="(max-width:1024px) 92vw, 640px"
                className="object-cover"
              />
            </div>
            <div className="relative min-h-[280px] flex-1 overflow-hidden rounded-5xl shadow-[0_30px_70px_-40px_rgba(54,44,39,.55)]">
              <iframe
                title="Crème de la Crème location — Ilinden, Skopje"
                src={site.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 size-full border-0"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Row({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-cream-100/10 text-cream-100/80">
        {icon}
      </span>
      <div>
        <span className="eyebrow block text-cream-100/45">{label}</span>
        <div className="mt-1 text-[15.5px] leading-relaxed text-cream-100/85">{children}</div>
      </div>
    </div>
  );
}
