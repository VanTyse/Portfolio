"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { useMediaQuery } from "@/lib/hooks";

/** A ring that trails the pointer. Elements with data-cursor="Label" fill it with that label. */
export function Cursor() {
  const enabled = useMediaQuery("(pointer: fine) and (prefers-reduced-motion: no-preference)");
  const [target, setTarget] = useState<{ label: string | null } | null>(null);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 320, damping: 30, mass: 0.5 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = e.target as Element;
      setVisible(!el.closest("[data-no-cursor]"));
    };
    const over = (e: PointerEvent) => {
      const el = e.target as Element;
      // look past the link itself: the label sits on the card around it
      const label = el.closest("[data-cursor]")?.getAttribute("data-cursor") ?? null;
      setTarget(label || el.closest("a, button") ? { label } : null);
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  const label = target?.label;
  const size = label ? 84 : target ? 48 : 30;

  return (
    <motion.div className="pointer-events-none fixed left-0 top-0 z-[90]" style={{ x: sx, y: sy }} aria-hidden>
      <motion.div
        className="absolute grid place-items-center rounded-full border text-sm font-semibold text-ink"
        initial={false}
        animate={{
          width: size,
          height: size,
          x: -size / 2,
          y: -size / 2,
          opacity: visible ? 1 : 0,
          backgroundColor: label ? "#f5f5f2" : "#f5f5f200",
          borderColor: target ? "#f5f5f2" : "#f5f5f259",
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
      >
        {label}
      </motion.div>
    </motion.div>
  );
}
