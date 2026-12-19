"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

// ─── Shared easing ───────────────────────────────────────────────────────────
const EASE = [0.22, 1, 0.36, 1] as const;

// ─── Reveal: single element fade-up (or any direction) on scroll ─────────────
export function Reveal({
  children,
  delay = 0,
  y = 32,
  x = 0,
  scale = 1,
  duration = 0.85,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  scale?: number;
  duration?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── RevealGroup: staggered container ────────────────────────────────────────
export function RevealGroup({
  children,
  className = "",
  stagger = 0.1,
  delayChildren = 0,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── RevealItem: child of RevealGroup ────────────────────────────────────────
export function RevealItem({
  children,
  className = "",
  y = 28,
  x = 0,
  scale = 1,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  x?: number;
  scale?: number;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y, x, scale },
        visible: {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          transition: { duration: 0.75, ease: EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── RevealLine: animated horizontal rule ─────────────────────────────────────
export function RevealLine({
  delay = 0,
  className = "",
}: {
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ scaleX: 0, originX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
      style={{ transformOrigin: "left" }}
    />
  );
}
