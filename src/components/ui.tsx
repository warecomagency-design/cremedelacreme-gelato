"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useMotionValue, useSpring, type Variants } from "motion/react";
import { ArrowUpRight, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

/* ─────────────── Reveal ─────────────── */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(7px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export function Reveal({
  children,
  delay = 0,
  className,
  y = 26,
  once = true,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(7px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-70px" }}
      transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
  gap = 0.09,
}: {
  children: React.ReactNode;
  className?: string;
  gap?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-70px" }}
      variants={{ show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────── Word-by-word headline ─────────────── */

export function SplitWords({
  text,
  className,
  wordClassName,
  delay = 0,
  highlight,
  highlightClassName = "text-crimson",
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  highlight?: string[];
  highlightClassName?: string;
}) {
  const words = text.split(" ");
  return (
    <motion.span
      className={cn("inline-block", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={{ show: { transition: { staggerChildren: 0.055, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className={cn(
              "inline-block",
              wordClassName,
              highlight?.includes(w.replace(/[.,]/g, "")) && highlightClassName
            )}
            variants={{
              hidden: { y: "108%", opacity: 0 },
              show: { y: "0%", opacity: 1 },
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </motion.span>
  );
}

/* ─────────────── Typing rotator ─────────────── */

export function Typewriter({
  words,
  className,
  speed = 92,
  pause = 1750,
}: {
  words: string[];
  className?: string;
  speed?: number;
  pause?: number;
}) {
  const [i, setI] = React.useState(0);
  const [txt, setTxt] = React.useState("");
  const [del, setDel] = React.useState(false);

  React.useEffect(() => {
    const full = words[i % words.length];
    if (!del && txt === full) {
      const t = setTimeout(() => setDel(true), pause);
      return () => clearTimeout(t);
    }
    if (del && txt === "") {
      setDel(false);
      setI((v) => (v + 1) % words.length);
      return;
    }
    const t = setTimeout(
      () => setTxt(del ? full.slice(0, txt.length - 1) : full.slice(0, txt.length + 1)),
      del ? speed / 2.1 : speed
    );
    return () => clearTimeout(t);
  }, [txt, del, i, words, speed, pause]);

  return (
    <span className={cn("relative", className)}>
      {txt}
      <span className="ml-[3px] inline-block h-[0.82em] w-[4px] translate-y-[0.08em] rounded-[2px] bg-ink align-middle animate-blink" />
    </span>
  );
}

/* ─────────────── Number ticker ─────────────── */

export function NumberTicker({
  value,
  suffix = "",
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { damping: 30, stiffness: 140, restDelta: 0.4 });
  const [display, setDisplay] = React.useState(0);

  React.useEffect(() => {
    if (inView) mv.set(value);
  }, [inView, mv, value]);

  React.useEffect(() => spring.on("change", (v) => setDisplay(Math.round(v))), [spring]);

  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}

/* ─────────────── Marquee ─────────────── */

export function Marquee({
  children,
  reverse = false,
  duration = 40,
  className,
  pauseOnHover = false,
}: {
  children: React.ReactNode;
  reverse?: boolean;
  duration?: number;
  className?: string;
  pauseOnHover?: boolean;
}) {
  return (
    <div className={cn("group flex w-full overflow-hidden", className)}>
      <div
        className={cn(
          "flex w-max shrink-0",
          reverse ? "animate-marquee-rev" : "animate-marquee",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}

/* ─────────────── Buttons ─────────────── */

type BtnProps = {
  children: React.ReactNode;
  href: string;
  variant?: "primary" | "outline" | "cream" | "ghost-light";
  className?: string;
  icon?: "arrow" | "phone" | "none";
  external?: boolean;
  onClick?: () => void;
};

export function Btn({
  children,
  href,
  variant = "primary",
  className,
  icon = "arrow",
  external,
  onClick,
}: BtnProps) {
  const styles = {
    primary: "bg-crimson text-white hover:bg-crimson-600 shadow-[0_10px_26px_-10px_rgba(200,69,94,.75)]",
    outline: "bg-transparent text-ink border-2 border-ink/85 hover:bg-ink hover:text-cream-100",
    cream: "bg-cream-50 text-ink hover:bg-white shadow-[0_10px_26px_-14px_rgba(54,44,39,.5)]",
    "ghost-light": "bg-transparent text-cream-100 border-2 border-cream-100/45 hover:bg-cream-100 hover:text-ink",
  }[variant];

  const Inner = (
    <>
      <span>{children}</span>
      {icon === "arrow" && (
        <ArrowUpRight className="size-[1.05em] shrink-0 transition-transform duration-300 group-hover/btn:translate-x-[3px] group-hover/btn:-translate-y-[3px]" />
      )}
      {icon === "phone" && <Phone className="size-[1em] shrink-0" />}
    </>
  );

  const cls = cn(
    "btn-shine group/btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-display text-[15px] font-extrabold tracking-[-0.01em] transition-all duration-300 active:scale-[0.97]",
    styles,
    className
  );

  if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        onClick={onClick}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={cls}
      >
        {Inner}
      </a>
    );
  }
  return (
    <Link href={href} onClick={onClick} className={cls}>
      {Inner}
    </Link>
  );
}

/* ─────────────── Badge / chip ─────────────── */

export function Badge({
  children,
  className,
  icon,
}: {
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "eyebrow inline-flex items-center gap-2 rounded-full px-4 py-2 text-ink",
        className
      )}
    >
      {icon}
      {children}
    </span>
  );
}

export function Chip({
  children,
  className,
  icon,
}: {
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-ink/10 bg-cream-50 px-5 py-2.5 text-[14.5px] font-semibold text-ink shadow-[0_3px_12px_-6px_rgba(54,44,39,.35)]",
        className
      )}
    >
      {icon}
      {children}
    </span>
  );
}

/* ─────────────── Sprinkles ─────────────── */

const SPRINKLES = [
  { x: "8%", y: "22%", r: -28, c: "#DFA84C", w: 20 },
  { x: "16%", y: "62%", r: 40, c: "#6E9448", w: 14 },
  { x: "5%", y: "78%", r: 12, c: "#D0455F", w: 10 },
  { x: "91%", y: "18%", r: 62, c: "#E06A85", w: 17 },
  { x: "95%", y: "55%", r: -18, c: "#DFA84C", w: 13 },
  { x: "86%", y: "84%", r: 26, c: "#6E9448", w: 15 },
  { x: "48%", y: "8%", r: -50, c: "#D0455F", w: 12 },
  { x: "70%", y: "92%", r: 34, c: "#DFA84C", w: 16 },
  { x: "30%", y: "90%", r: -12, c: "#E06A85", w: 11 },
];

export function Sprinkles({ className, count = 9 }: { className?: string; count?: number }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      {SPRINKLES.slice(0, count).map((s, i) => (
        <motion.span
          key={i}
          className="absolute block rounded-full"
          style={{
            left: s.x,
            top: s.y,
            width: s.w,
            height: 5,
            background: s.c,
            rotate: `${s.r}deg`,
          }}
          animate={{ y: [0, -13, 0], opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 4.5 + i * 0.55, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
        />
      ))}
    </div>
  );
}

/* ─────────────── Drip edge ─────────────── */

export const DRIP_PATH =
  "M0 0 H1440 V34 c0 48 -96 48 -96 0 c0 74 -60 74 -60 0 c0 36 -124 36 -124 0 c0 62 -76 62 -76 0 c0 88 -104 88 -104 0 c0 42 -66 42 -66 0 c0 68 -112 68 -112 0 c0 54 -82 54 -82 0 c0 42 -76 42 -76 0 c0 68 -104 68 -104 0 c0 54 -66 54 -66 0 c0 48 -112 48 -112 0 c0 74 -82 74 -82 0 c0 36 -96 36 -96 0 c0 62 -60 62 -60 0 c0 88 -124 88 -124 0 Z";

/**
 * Melting edge. `anchor="bottom"` hangs the drips off the bottom of a coloured
 * band (pass that band's colour). `anchor="top"` hangs the *previous* section's
 * colour into the top of this one.
 */
export function Drip({
  color = "#C8455E",
  anchor = "bottom",
  className,
}: {
  color?: string;
  anchor?: "top" | "bottom";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className={cn(
        "pointer-events-none absolute left-0 z-10 h-[58px] w-full md:h-[86px]",
        anchor === "bottom" ? "-bottom-[35px] md:-bottom-[52px]" : "-top-[23px] md:-top-[34px]",
        className
      )}
      aria-hidden
    >
      <path fill={color} d={DRIP_PATH} />
    </svg>
  );
}

/* ─────────────── Logo ─────────────── */

export function Logo({ className, variant = "dark" }: { className?: string; variant?: "dark" | "light" }) {
  return (
    <Image
      src="/brand/logo-wordmark.png"
      alt="Crème de la Crème — Artisan Gelato"
      width={1456}
      height={295}
      priority
      className={cn("h-9 w-auto md:h-10", variant === "light" && "brightness-0 invert", className)}
    />
  );
}

/* ─────────────── Section header ─────────────── */

export function SectionHead({
  badge,
  badgeClass,
  title,
  highlight,
  sub,
  align = "center",
  titleClass,
  icon,
}: {
  badge: string;
  badgeClass?: string;
  title: string;
  highlight?: string[];
  sub?: string;
  align?: "center" | "left";
  titleClass?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className={cn("relative z-10", align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl")}>
      <Reveal>
        <Badge className={cn("bg-cream-300", badgeClass)} icon={icon}>
          {badge}
        </Badge>
      </Reveal>
      <h2
        className={cn(
          "mt-6 text-[clamp(2.1rem,5.4vw,3.75rem)] leading-[1.03]",
          titleClass
        )}
      >
        <SplitWords text={title} highlight={highlight} highlightClassName="text-ink-400" />
      </h2>
      {sub && (
        <Reveal delay={0.16}>
          <p
            className={cn(
              "mt-5 text-[17px] leading-relaxed text-ink-600 md:text-[18.5px]",
              align === "center" && "mx-auto max-w-xl"
            )}
          >
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}
