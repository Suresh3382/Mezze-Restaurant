"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "./Reveal";

export function ExperienceBanner() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax for the background image
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  // Subtle text drift upward
  const textY = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <section
      ref={ref}
      className="relative h-[460px] w-full overflow-hidden md:h-[640px]"
    >
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{ y: bgY, scale: 1.2 }}
      >
        <Image
          src="https://images.unsplash.com/photo-1748540459503-19efc015143b?auto=format&fit=crop&w=2400&q=85"
          alt="Shared Mediterranean plate on a wooden table"
          fill
          className="object-cover object-center"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/40 to-transparent" />

      <motion.div
        style={{ y: textY }}
        className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 md:px-10"
      >
        <Reveal>
          <p className="mb-3 text-[13px] tracking-[0.25em] text-cream/60">
            THE EXPERIENCE
          </p>
          <h2 className="font-display text-5xl leading-[1.05] text-cream md:text-6xl">
            Share
            <br />
            good food
          </h2>
          <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-cream/70">
            Gather around, enjoy authentic Mediterranean flavours and create
            moments that last.
          </p>
          <a
            href="#menu"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3.5 text-[13px] tracking-[0.08em] text-charcoal transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
          >
            Explore Menu
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </a>
        </Reveal>
      </motion.div>
    </section>
  );
}
