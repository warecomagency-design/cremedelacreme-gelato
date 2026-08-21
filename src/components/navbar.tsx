"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/data/site";
import { useLead } from "@/components/lead";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { open } = useLead();
  const { scrollY } = useScroll();
  const [stuck, setStuck] = React.useState(false);
  const [menu, setMenu] = React.useState(false);
  const [active, setActive] = React.useState<string>("");

  useMotionValueEvent(scrollY, "change", (v) => setStuck(v > 24));

  React.useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-[100] px-3 pt-3 md:px-6 md:pt-5"
      >
        <nav
          className={cn(
            "mx-auto flex max-w-[1360px] items-center gap-3 rounded-full border border-ink/8 bg-cream-50/92 px-3 py-2.5 backdrop-blur-xl transition-[box-shadow,padding,background] duration-500 md:px-4 md:py-3",
            stuck
              ? "shadow-[0_14px_40px_-18px_rgba(54,44,39,.42)]"
              : "shadow-[0_6px_22px_-16px_rgba(54,44,39,.3)]"
          )}
        >
          <a
            href="#top"
            className="group flex shrink-0 items-center pl-2 transition-transform duration-500 hover:scale-[1.03]"
            aria-label={site.name}
          >
            <Image
              src="/brand/logo.png"
              alt="Crème de la Crème — Artisan Gelato · Authentic Italian"
              width={1452}
              height={282}
              priority
              className="h-9 w-auto md:h-12"
            />
          </a>

          <ul className="mx-auto hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-[15.5px] font-semibold transition-colors duration-300",
                    active === n.href ? "text-crimson" : "text-ink-600 hover:text-ink"
                  )}
                >
                  {active === n.href && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-blush-100"
                      transition={{ type: "spring", damping: 26, stiffness: 300 }}
                    />
                  )}
                  {n.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <a
              href={`tel:${site.phoneHref}`}
              aria-label={`Call ${site.phone}`}
              className="grid size-11 shrink-0 place-items-center rounded-full border-2 border-ink/85 text-ink transition-all duration-300 hover:bg-ink hover:text-cream-50"
            >
              <Phone className="size-4" />
            </a>
            <button
              onClick={() => open("navbar")}
              className="btn-shine group/btn hidden items-center gap-2 rounded-full bg-crimson px-6 py-3 font-display text-[15px] font-extrabold text-white shadow-[0_10px_24px_-12px_rgba(200,69,94,.9)] transition-all duration-300 hover:bg-crimson-600 active:scale-95 sm:inline-flex"
            >
              Request samples
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/btn:translate-x-[3px] group-hover/btn:-translate-y-[3px]" />
            </button>
            <button
              onClick={() => setMenu(true)}
              aria-label="Open menu"
              className="grid size-11 place-items-center rounded-full bg-ink text-cream-50 lg:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menu && (
          <motion.div
            className="fixed inset-0 z-[110] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setMenu(false)} />
            <motion.div
              initial={{ y: "-100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 240 }}
              className="relative grain rounded-b-5xl bg-cream-100 px-6 pb-10 pt-6"
            >
              <div className="flex items-center justify-between">
                <Image
                  src="/brand/logo.png"
                  alt="Crème de la Crème — Artisan Gelato"
                  width={1452}
                  height={282}
                  className="h-9 w-auto"
                />
                <button
                  onClick={() => setMenu(false)}
                  aria-label="Close menu"
                  className="grid size-11 place-items-center rounded-full bg-ink text-cream-50"
                >
                  <X className="size-5" />
                </button>
              </div>
              <ul className="mt-8 space-y-1">
                {nav.map((n, i) => (
                  <motion.li
                    key={n.href}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.1 }}
                  >
                    <a
                      href={n.href}
                      onClick={() => setMenu(false)}
                      className="flex items-center justify-between border-b border-ink/10 py-4 font-display text-3xl font-black tracking-tight"
                    >
                      {n.label}
                      <ArrowUpRight className="size-6 text-crimson" />
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-7 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMenu(false);
                    open("mobile-menu");
                  }}
                  className="w-full rounded-full bg-crimson px-6 py-4 font-display text-[15px] font-extrabold text-white"
                >
                  Request samples
                </button>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="w-full rounded-full border-2 border-ink/80 px-6 py-4 text-center font-display text-[15px] font-extrabold text-ink"
                >
                  Call {site.phone}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
