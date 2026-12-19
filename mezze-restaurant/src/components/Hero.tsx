"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const TICKER_WORDS = [
  "Fresh",
  "·",
  "Seasonal",
  "·",
  "Shared",
  "·",
  "Mediterranean",
  "·",
  "Handcrafted",
  "·",
  "Authentic",
  "·",
  "Olive Oil",
  "·",
  "Gather",
  "·",
  "Flavours",
  "·",
  "Tradition",
  "·",
  "Local",
  "·",
  "Artisan",
  "·",
  "Organic",
  "·",
  "Together",
  "·",
  "Good Food",
  "·",
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  const contentY = useTransform(scrollYProgress, [0, 0.55], [0, -40]);

  return (
    <section
      id="home"
      ref={ref}
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden"
    >
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={{
          y: bgY,
          scale: 1.15,
        }}
      >
        <Image
          src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2400&auto=format&fit=crop"
          alt="Mediterranean spread of hummus, olives and fresh bread"
          fill
          priority
          className="object-cover object-center"
        />
      </motion.div>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/45 to-charcoal/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-charcoal/30" />

      {/* Animated Content */}
      <motion.div
        style={{
          opacity: contentOpacity,
          y: contentY,
        }}
        className="relative z-10 h-full"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="mx-auto flex h-full max-w-7xl flex-col justify-center px-6 md:px-10"
        >
          <motion.p
            variants={item}
            className="mb-4 text-[13px] tracking-[0.3em] text-cream/70"
          >
            MEDITERRANEAN CUISINE
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-[4.2rem] leading-[0.95] text-cream sm:text-[6rem] md:text-[7.5rem]"
          >
            Mezze
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 font-display text-2xl italic text-cream/90 md:text-3xl"
          >
            Small plates. Big moments.
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-[15px] leading-relaxed text-cream/70"
          >
            Inspired by Mediterranean traditions, we serve fresh, seasonal
            ingredients in a warm and inviting space — made for sharing.
          </motion.p>

          {/* CTA BUTTONS */}
          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-5"
          >
            {/* Explore Menu */}
            <a
              href="#menu"
              className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full bg-cream px-7 py-3.5 text-[13px] tracking-[0.08em] text-charcoal"
            >
              {/* Subtle background sweep */}
              <span
                className="
                  absolute inset-0
                  origin-left
                  scale-x-0
                  bg-[#c8b99b]
                  transition-transform
                  duration-500
                  ease-[cubic-bezier(0.65,0,0.35,1)]
                  group-hover:scale-x-100
                "
              />

              <span className="relative z-10">Explore Menu</span>

              {/* Arrow animation */}
              <span className="relative z-10 flex h-4 w-5 overflow-hidden">
                <span
                  className="
                    absolute
                    transition-transform
                    duration-500
                    ease-[cubic-bezier(0.65,0,0.35,1)]
                    group-hover:translate-x-6
                  "
                >
                  →
                </span>

                <span
                  className="
                    absolute
                    -translate-x-6
                    transition-transform
                    duration-500
                    ease-[cubic-bezier(0.65,0,0.35,1)]
                    group-hover:translate-x-0
                  "
                >
                  →
                </span>
              </span>
            </a>

            {/* Our Story */}
            <a
              href="#about"
              className="
                group
                relative
                inline-flex
                items-center
                gap-3
                py-3.5
                text-[13px]
                tracking-[0.08em]
                text-cream
              "
            >
              <span>Our Story</span>

              <span
                className="
                  text-base
                  transition-transform
                  duration-500
                  ease-[cubic-bezier(0.65,0,0.35,1)]
                  group-hover:translate-y-1
                  group-hover:translate-x-1
                "
              >
                ↘
              </span>

              {/* Underline */}
              <span
                className="
                  absolute
                  bottom-2
                  left-0
                  h-px
                  w-full
                  origin-right
                  scale-x-0
                  bg-clay
                  transition-transform
                  duration-500
                  ease-[cubic-bezier(0.65,0,0.35,1)]
                  group-hover:origin-left
                  group-hover:scale-x-100
                "
              />
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scrolling Ticker */}
      <div className="absolute bottom-0 left-0 right-0 z-10 overflow-hidden border-t border-cream/10 bg-charcoal/30 py-3 backdrop-blur-sm">
        <motion.div
          animate={{
            x: ["0%", "-50%"],
          }}
          transition={{
            duration: 22,
            ease: "linear",
            repeat: Infinity,
          }}
          className="flex whitespace-nowrap"
        >
         {[...TICKER_WORDS, ...TICKER_WORDS].map((word, i) => (
      <span
          key={i}
    className="mx-5 text-[11px] tracking-[0.28em] text-cream/50"
  >
    {word}
  </span>
))}
        </motion.div>
      </div>
    </section>
  );
}
