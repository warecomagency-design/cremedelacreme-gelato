"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "motion/react";

/**
 * Metallic spoon that replaces the native pointer on fine-pointer devices.
 * Springs toward the cursor, tilts with horizontal velocity and grows over
 * anything interactive. Never renders on touch or with reduced motion.
 */
export function SpoonCursor() {
  const [enabled, setEnabled] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const [hot, setHot] = React.useState(false);
  const [down, setDown] = React.useState(false);

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { damping: 26, stiffness: 420, mass: 0.55 });
  const sy = useSpring(y, { damping: 26, stiffness: 420, mass: 0.55 });

  const vx = useMotionValue(0);
  const tilt = useSpring(useTransform(vx, [-60, 0, 60], [-26, 0, 26]), {
    damping: 20,
    stiffness: 200,
  });

  React.useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(fine.matches && !calm.matches);
    sync();
    fine.addEventListener("change", sync);
    calm.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      calm.removeEventListener("change", sync);
    };
  }, []);

  React.useEffect(() => {
    if (!enabled) return;
    let px = 0;

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      vx.set(e.clientX - px);
      px = e.clientX;
      if (!visible) setVisible(true);

      const el = e.target as HTMLElement | null;
      setHot(
        !!el?.closest?.(
          'a, button, input, select, textarea, iframe, [role="button"], [data-spoon-hot]'
        )
      );
    };

    const leave = () => setVisible(false);
    const enter = () => setVisible(true);
    const dn = () => setDown(true);
    const up = () => setDown(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    document.addEventListener("pointerenter", enter);
    window.addEventListener("pointerdown", dn);
    window.addEventListener("pointerup", up);
    document.documentElement.classList.add("spoon-cursor");

    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.removeEventListener("pointerenter", enter);
      window.removeEventListener("pointerdown", dn);
      window.removeEventListener("pointerup", up);
      document.documentElement.classList.remove("spoon-cursor");
    };
  }, [enabled, visible, x, y, vx]);

  if (!enabled) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="pointer-events-none fixed left-0 top-0 z-[200] will-change-transform"
          style={{ x: sx, y: sy }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          aria-hidden
        >
          <motion.div
            style={{ rotate: tilt }}
            animate={{ scale: down ? 0.88 : hot ? 1.14 : 1, y: hot ? -4 : 0 }}
            transition={{ type: "spring", damping: 18, stiffness: 320 }}
            className="-translate-x-[19px] -translate-y-[12px]"
          >
            <Spoon glow={hot} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Spoon({ glow }: { glow: boolean }) {
  return (
    <svg
      width="46"
      height="92"
      viewBox="0 0 46 92"
      fill="none"
      className="rotate-[34deg] drop-shadow-[0_5px_10px_rgba(54,44,39,.34)]"
    >
      <defs>
        <linearGradient id="sp-body" x1="6" y1="4" x2="40" y2="88" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBFCFD" />
          <stop offset="0.28" stopColor="#D3D8E0" />
          <stop offset="0.5" stopColor="#F4F6F9" />
          <stop offset="0.74" stopColor="#B4BAC5" />
          <stop offset="1" stopColor="#E8EBF0" />
        </linearGradient>
        <linearGradient id="sp-bowl" x1="8" y1="6" x2="36" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="0.42" stopColor="#DDE1E8" />
          <stop offset="1" stopColor="#A8AEBA" />
        </linearGradient>
        <radialGradient id="sp-dish" cx="0.42" cy="0.36" r="0.72">
          <stop stopColor="#9BA2AE" />
          <stop offset="0.55" stopColor="#C6CBD4" />
          <stop offset="1" stopColor="#EDEFF3" />
        </radialGradient>
      </defs>

      {/* handle */}
      <path
        d="M20.4 40h5.2c1.5 0 2.7 1.2 2.6 2.7l-2.1 43.6c-.1 2.1-1.8 3.7-3.9 3.7h-.4c-2.1 0-3.8-1.6-3.9-3.7l-2.1-43.6c-.1-1.5 1.1-2.7 2.6-2.7z"
        fill="url(#sp-body)"
      />
      <path
        d="M22.1 44.5h1.8l-1 41.5h-.1z"
        fill="#FFFFFF"
        opacity="0.55"
      />

      {/* bowl */}
      <ellipse cx="23" cy="23.5" rx="17" ry="21.5" fill="url(#sp-bowl)" />
      <ellipse cx="23" cy="24" rx="12.6" ry="16.6" fill="url(#sp-dish)" />
      <ellipse cx="18.4" cy="16.6" rx="4.6" ry="6.4" fill="#FFFFFF" opacity="0.72" />
      <ellipse
        cx="23"
        cy="23.5"
        rx="17"
        ry="21.5"
        fill="none"
        stroke="#8E94A1"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />

      {glow && (
        <ellipse cx="23" cy="23.5" rx="19.8" ry="24.3" fill="none" stroke="#C8455E" strokeWidth="1.5" opacity="0.9" />
      )}
    </svg>
  );
}
