"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Loader2, X } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type Ctx = { open: (source?: string) => void; close: () => void };
const LeadCtx = React.createContext<Ctx>({ open: () => {}, close: () => {} });
export const useLead = () => React.useContext(LeadCtx);

const CHANNELS = ["Retail / supermarket", "HORECA / hotel / café", "Distributor", "Private label", "Other"];
const VOLUMES = ["Under 500 L / month", "500 – 2.000 L", "2.000 – 10.000 L", "10.000 L +", "Not sure yet"];

export function LeadProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [source, setSource] = React.useState("site");
  const [state, setState] = React.useState<"idle" | "sending" | "done">("idle");

  const open = React.useCallback((s = "site") => {
    setSource(s);
    setState("idle");
    setIsOpen(true);
  }, []);
  const close = React.useCallback(() => setIsOpen(false), []);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("sending");
    try {
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(fd), source }),
      });
    } catch {
      /* the confirmation still shows — fallback contact details are given */
    }
    setState("done");
  }

  return (
    <LeadCtx.Provider value={{ open, close }}>
      {children}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[120] flex items-end justify-center p-0 sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.button
              aria-label="Close"
              onClick={close}
              className="absolute inset-0 bg-ink/55 backdrop-blur-[3px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Request a sample kit"
              className="relative z-10 max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-4xl bg-cream-50 shadow-2xl sm:rounded-5xl"
              initial={{ y: 46, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 30, opacity: 0, scale: 0.985 }}
              transition={{ type: "spring", damping: 26, stiffness: 260 }}
            >
              <button
                onClick={close}
                aria-label="Close"
                className="absolute right-5 top-5 z-20 grid size-10 place-items-center rounded-full border border-ink/12 bg-cream-100 text-ink transition hover:bg-ink hover:text-cream-50"
              >
                <X className="size-4.5" />
              </button>

              {state === "done" ? (
                <div className="px-7 py-16 text-center sm:px-14">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", damping: 14, stiffness: 220 }}
                    className="mx-auto grid size-20 place-items-center rounded-full bg-pistachio text-white"
                  >
                    <Check className="size-9" strokeWidth={3} />
                  </motion.div>
                  <h3 className="mt-7 text-[clamp(1.7rem,4vw,2.3rem)] leading-tight">Grazie. Request received.</h3>
                  <p className="mx-auto mt-4 max-w-md text-[16.5px] leading-relaxed text-ink-600">
                    We will come back to you within two working days with the sample kit details, our
                    price list and the full specification sheet.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`tel:${site.phoneHref}`}
                      className="rounded-full bg-crimson px-6 py-3 font-display text-sm font-extrabold text-white transition hover:bg-crimson-600"
                    >
                      Call {site.phone}
                    </a>
                    <a
                      href={`mailto:${site.email}`}
                      className="rounded-full border-2 border-ink/80 px-6 py-3 font-display text-sm font-extrabold text-ink transition hover:bg-ink hover:text-cream-50"
                    >
                      {site.email}
                    </a>
                  </div>
                </div>
              ) : (
                <div className="grid sm:grid-cols-[1fr_.72fr]">
                  <form onSubmit={submit} className="order-2 px-7 pb-9 pt-7 sm:order-1 sm:px-9 sm:py-10">
                    <span className="eyebrow rounded-full bg-blush-100 px-3.5 py-1.5 text-crimson-600">
                      Sample kit
                    </span>
                    <h3 className="mt-4 text-[clamp(1.5rem,3.4vw,2rem)] leading-[1.08]">
                      Taste it before you talk numbers.
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-ink-600">
                      Tell us who you are. We send samples, the price list and the spec sheet.
                    </p>

                    <div className="mt-6 space-y-3.5">
                      <Field name="company" label="Company" required placeholder="Your company" />
                      <div className="grid gap-3.5 sm:grid-cols-2">
                        <Field name="name" label="Name" required placeholder="Full name" />
                        <Field name="country" label="Country" required placeholder="e.g. Germany" />
                      </div>
                      <div className="grid gap-3.5 sm:grid-cols-2">
                        <Field name="email" label="Email" type="email" required placeholder="you@company.com" />
                        <Field name="phone" label="Phone" placeholder="+.." />
                      </div>
                      <Select name="channel" label="Channel" options={CHANNELS} />
                      <Select name="volume" label="Estimated volume" options={VOLUMES} />
                      <div>
                        <label className="eyebrow block pb-1.5 text-ink-600" htmlFor="message">
                          Message <span className="lowercase tracking-normal opacity-60">(optional)</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={2}
                          placeholder="Flavours you are interested in, packaging, timing…"
                          className="w-full resize-none rounded-2xl border border-ink/12 bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-ink-400/70 focus:border-crimson focus:ring-4 focus:ring-crimson/12"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={state === "sending"}
                      className="btn-shine group/btn mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-crimson px-7 py-4 font-display text-[15px] font-extrabold text-white shadow-[0_12px_28px_-12px_rgba(200,69,94,.85)] transition hover:bg-crimson-600 active:scale-[0.98] disabled:opacity-70"
                    >
                      {state === "sending" ? (
                        <>
                          <Loader2 className="size-4 animate-spin" /> Sending…
                        </>
                      ) : (
                        <>
                          Send my request
                          <ArrowUpRight className="size-4 transition-transform group-hover/btn:translate-x-[3px] group-hover/btn:-translate-y-[3px]" />
                        </>
                      )}
                    </button>
                    <p className="mt-3 text-center text-[12.5px] text-ink-400">
                      No newsletter, no spam — just your samples.
                    </p>
                  </form>

                  <aside className="relative order-1 hidden overflow-hidden bg-blush-100 sm:order-2 sm:block">
                    <Image
                      src="/flavours/lampone.png"
                      alt="Sorbetto al lampone jar"
                      width={700}
                      height={1016}
                      className="absolute -right-6 top-1/2 w-[125%] max-w-none -translate-y-1/2 drop-shadow-2xl animate-float-slow"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-blush-200/90 to-transparent p-6 pt-16">
                      <p className="font-display text-[15px] font-extrabold leading-snug text-ink">
                        7 signature flavours.
                        <br />
                        Vegan, sugar-free and gluten-free builds available.
                      </p>
                    </div>
                  </aside>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </LeadCtx.Provider>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  placeholder,
  className,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="eyebrow block pb-1.5 text-ink-600" htmlFor={name}>
        {label}
        {required && <span className="text-crimson"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-ink/12 bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-ink-400/70 focus:border-crimson focus:ring-4 focus:ring-crimson/12"
      />
    </div>
  );
}

function Select({ name, label, options }: { name: string; label: string; options: string[] }) {
  return (
    <div>
      <label className="eyebrow block pb-1.5 text-ink-600" htmlFor={name}>
        {label}
      </label>
      <select
        id={name}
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
