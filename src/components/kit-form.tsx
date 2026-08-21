"use client";

import * as React from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, Loader2, ShieldCheck } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const CHANNELS = [
  "Retail / supermarket",
  "HORECA / hotel / café",
  "Distributor / importer",
  "Private label",
  "Other",
];
const VOLUMES = [
  "Under 500 L / month",
  "500 – 2.000 L / month",
  "2.000 – 10.000 L / month",
  "10.000 L + / month",
  "Not sure yet",
];

export function KitForm({ id, source, compact }: { id: string; source: string; compact?: boolean }) {
  const [state, setState] = React.useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = React.useState<string | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (String(fd.get("website") || "")) return; // honeypot
    setState("sending");
    setError(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(fd), source }),
      });
      if (!res.ok) throw new Error("failed");
      setState("done");
    } catch {
      setState("idle");
      setError(
        `Something went wrong on our side. Please email ${site.email} or call ${site.phone} — we will sort it out.`
      );
    }
  }

  if (state === "done") {
    return (
      <div
        id={id}
        className="scroll-mt-28 rounded-5xl border border-pistachio/25 bg-cream-50 p-8 text-center shadow-[0_28px_70px_-38px_rgba(54,44,39,.5)] md:p-12"
      >
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 14, stiffness: 220 }}
          className="mx-auto grid size-20 place-items-center rounded-full bg-pistachio text-white"
        >
          <Check className="size-9" strokeWidth={3} />
        </motion.div>
        <h3 className="mt-7 text-[clamp(1.7rem,4vw,2.4rem)] leading-tight">Your kit is on the way.</h3>
        <p className="mx-auto mt-4 max-w-md text-[16.5px] leading-relaxed text-ink-600">
          We will confirm the courier details within two working days, together with the price list
          and the technical dossier. If it is urgent, call us — we pick up.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`tel:${site.phoneHref}`}
            className="rounded-full bg-crimson px-7 py-3.5 font-display text-[15px] font-extrabold text-white transition hover:bg-crimson-600"
          >
            Call {site.phone}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="rounded-full border-2 border-ink/80 px-7 py-3.5 font-display text-[15px] font-extrabold text-ink transition hover:bg-ink hover:text-cream-50"
          >
            {site.email}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={submit}
      className={cn(
        "scroll-mt-28 rounded-5xl border border-ink/8 bg-cream-50 p-6 shadow-[0_28px_70px_-38px_rgba(54,44,39,.5)] sm:p-8",
        compact && "md:p-8"
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="eyebrow rounded-full bg-blush-100 px-3.5 py-1.5 text-crimson-600">
            Free sample kit
          </span>
          <h3 className="mt-3.5 text-[clamp(1.35rem,2.6vw,1.75rem)] leading-[1.1]">
            Send me the kit.
          </h3>
        </div>
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-pistachio-100 px-3.5 py-2 text-[12px] font-bold text-pistachio-600 sm:inline-flex">
          <ShieldCheck className="size-3.5" />
          No obligation
        </span>
      </div>

      <div className="mt-5 space-y-3">
        <Field name="company" label="Company" required placeholder="Your company" autoComplete="organization" />
        <div className="grid gap-3 sm:grid-cols-2">
          <Field name="name" label="Your name" required placeholder="Full name" autoComplete="name" />
          <Field name="country" label="Country" required placeholder="e.g. Germany" autoComplete="country-name" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field name="email" label="Work email" type="email" required placeholder="you@company.com" autoComplete="email" />
          <Field name="phone" label="Phone" placeholder="+.." autoComplete="tel" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Select name="channel" label="What are you?" options={CHANNELS} />
          <Select name="volume" label="Rough volume" options={VOLUMES} />
        </div>
        <div>
          <label className="eyebrow block pb-1.5 text-ink-600" htmlFor={`${id}-message`}>
            Anything specific? <span className="lowercase tracking-normal opacity-60">(optional)</span>
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={2}
            placeholder="Flavours you care about, packaging format, delivery city, timing…"
            className="w-full resize-none rounded-2xl border border-ink/12 bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-ink-400/70 focus:border-crimson focus:ring-4 focus:ring-crimson/12"
          />
        </div>
      </div>

      {/* honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="absolute left-[-9999px] size-0 opacity-0"
      />

      {error && (
        <p className="mt-4 rounded-2xl bg-blush-100 px-4 py-3 text-[14px] leading-relaxed text-crimson-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "sending"}
        className="btn-shine group/btn mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-crimson px-7 py-4.5 font-display text-[16px] font-extrabold text-white shadow-[0_16px_34px_-14px_rgba(200,69,94,.9)] transition hover:bg-crimson-600 active:scale-[0.98] disabled:opacity-70"
      >
        {state === "sending" ? (
          <>
            <Loader2 className="size-4.5 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send my sample kit
            <ArrowRight className="size-4.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </>
        )}
      </button>

      <p className="mt-3.5 text-center text-[12.5px] leading-relaxed text-ink-400">
        Samples are free — you only cover the courier. No newsletter, no follow-up spam.
      </p>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  placeholder,
  autoComplete,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}) {
  const id = `f-${name}-${React.useId()}`;
  return (
    <div>
      <label className="eyebrow block pb-1.5 text-ink-600" htmlFor={id}>
        {label}
        {required && <span className="text-crimson"> *</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full rounded-2xl border border-ink/12 bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-ink-400/70 focus:border-crimson focus:ring-4 focus:ring-crimson/12"
      />
    </div>
  );
}

function Select({ name, label, options }: { name: string; label: string; options: string[] }) {
  const id = `s-${name}-${React.useId()}`;
  return (
    <div>
      <label className="eyebrow block pb-1.5 text-ink-600" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        name={name}
        defaultValue={options[0]}
        className={cn(
          "w-full appearance-none rounded-2xl border border-ink/12 bg-white px-4 py-3 text-[15px] text-ink outline-none transition focus:border-crimson focus:ring-4 focus:ring-crimson/12",
          "bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%236B5A50%22 stroke-width=%222.5%22 stroke-linecap=%22round%22><path d=%22M6 9l6 6 6-6%22/></svg>')] bg-[length:18px_18px] bg-[position:right_1rem_center] bg-no-repeat pr-11"
        )}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
