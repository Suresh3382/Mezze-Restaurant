"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

const PHOTOS = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1200&auto=format&fit=crop",
];

function CornerBrackets() {
  const corners = [
    {
      position: "top-4 left-4",
      border: "border-t border-l",
      initial: { x: -5, y: -5 },
    },
    {
      position: "top-4 right-4",
      border: "border-t border-r",
      initial: { x: 5, y: -5 },
    },
    {
      position: "bottom-4 left-4",
      border: "border-b border-l",
      initial: { x: -5, y: 5 },
    },
    {
      position: "bottom-4 right-4",
      border: "border-b border-r",
      initial: { x: 5, y: 5 },
    },
  ];

  return (
    <>
      {corners.map((corner, i) => (
        <motion.div
          key={i}
          className={`absolute ${corner.position} ${corner.border} h-6 w-6 border-cream/80`}
          variants={{
            rest: {
              opacity: 0,
              x: corner.initial.x,
              y: corner.initial.y,
            },
            hover: {
              opacity: 1,
              x: 0,
              y: 0,
            },
          }}
          transition={{
            duration: 0.55,
            delay: i * 0.035,
            ease: [0.16, 1, 0.3, 1],
          }}
        />
      ))}
    </>
  );
}

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* HEADER */}
        <div className="flex items-end justify-between">
          <Reveal>
            <p className="mb-3 flex items-center gap-3 text-[13px] tracking-[0.2em] text-ink/50">
              <span className="h-px w-8 bg-clay" />
              GALLERY
            </p>

            <h2 className="font-display text-4xl leading-[1.1] text-ink md:text-5xl">
              A look inside Mezze
            </h2>
          </Reveal>
        </div>

        {/* GALLERY GRID */}
        <RevealGroup
          className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4"
          stagger={0.1}
        >
          {PHOTOS.map((src, i) => (
            <RevealItem key={src} y={50} scale={0.96}>
              <motion.button
                onClick={() => setActive(i)}
                className="group relative block aspect-[3/4] w-full overflow-hidden rounded-sm"
                initial="rest"
                whileHover="hover"
                animate="rest"
                whileTap={{ scale: 0.985 }}
              >
                {/* IMAGE */}
                <motion.div
                  className="absolute -inset-[2%]"
                  variants={{
                    rest: {
                      scale: 1,
                      x: 0,
                      y: 0,
                      filter: "brightness(1)",
                    },
                    hover: {
                      scale: 1.065,
                      x: -3,
                      y: -3,
                      filter: "brightness(0.72)",
                    },
                  }}
                  transition={{
                    duration: 0.9,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Image
                    src={src}
                    alt={`Mezze gallery photo ${i + 1}`}
                    fill
                    className="object-cover"
                  />
                </motion.div>

                {/* DARK CINEMATIC OVERLAY */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent"
                  variants={{
                    rest: {
                      opacity: 0,
                    },
                    hover: {
                      opacity: 1,
                    },
                  }}
                  transition={{
                    duration: 0.65,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />

                {/* SUBTLE CLAY WASH */}
                <motion.div
                  className="absolute inset-0 bg-clay/10 mix-blend-multiply"
                  variants={{
                    rest: {
                      opacity: 0,
                    },
                    hover: {
                      opacity: 1,
                    },
                  }}
                  transition={{
                    duration: 0.7,
                    ease: "easeOut",
                  }}
                />

                {/* CORNER FRAME */}
                <CornerBrackets />

                {/* INDEX */}
                <motion.span
                  className="absolute right-4 top-4 font-display text-[11px] tracking-[0.25em] text-cream"
                  variants={{
                    rest: {
                      opacity: 0,
                      y: -8,
                    },
                    hover: {
                      opacity: 1,
                      y: 0,
                    },
                  }}
                  transition={{
                    duration: 0.45,
                    delay: 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.span>

                {/* BOTTOM CONTENT */}
                <motion.div
                  className="absolute bottom-5 left-5 right-5 flex items-end justify-between"
                  variants={{
                    rest: {
                      opacity: 0,
                      y: 14,
                    },
                    hover: {
                      opacity: 1,
                      y: 0,
                    },
                  }}
                  transition={{
                    duration: 0.55,
                    delay: 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <span className="text-[10px] tracking-[0.25em] text-cream/80">
                    VIEW
                  </span>

                  <motion.span
                    className="text-lg text-cream"
                    variants={{
                      rest: { x: -5, opacity: 0.5 },
                      hover: { x: 0, opacity: 1 },
                    }}
                    transition={{
                      duration: 0.45,
                      delay: 0.1,
                    }}
                  >
                    ↗
                  </motion.span>
                </motion.div>

                {/* CENTER FLASH */}
                <motion.div
                  className="absolute left-1/2 top-1/2 h-px w-8 -translate-x-1/2 -translate-y-1/2 bg-cream"
                  variants={{
                    rest: {
                      scaleX: 0,
                      opacity: 0,
                    },
                    hover: {
                      scaleX: 1,
                      opacity: 0.65,
                    },
                  }}
                  transition={{
                    duration: 0.5,
                    delay: 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />
              </motion.button>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      {/* LIGHTBOX */}
      <AnimatePresence mode="wait">
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.45,
              ease: "easeOut",
            }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-charcoal/95 p-6 backdrop-blur-md"
            onClick={() => setActive(null)}
          >
            {/* IMAGE */}
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.92,
                y: 30,
                filter: "blur(8px)",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              exit={{
                opacity: 0,
                scale: 0.96,
                y: 15,
                filter: "blur(4px)",
              }}
              transition={{
                duration: 0.65,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative h-[80vh] w-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={PHOTOS[active]}
                alt="Mezze gallery photo enlarged"
                fill
                className="object-contain"
                priority
              />
            </motion.div>

            {/* CLOSE */}
            <button
              onClick={() => setActive(null)}
              className="
    group absolute right-6 top-6
    flex h-10 w-10 items-center justify-center
    rounded-full
    border border-cream/10
    text-cream/60
    transition-colors duration-300
    hover:border-cream/30
    hover:bg-cream/10
    hover:text-cream
  "
              aria-label="Close"
            >
              <X size={24} strokeWidth={1.2} />
            </button>

            {/* PREVIOUS */}
            {active > 0 && (
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group absolute left-4 top-1/2 -translate-y-1/2 p-4 text-cream/50"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive(active - 1);
                }}
                aria-label="Previous"
              >
                <span className="block text-2xl transition-transform duration-500 group-hover:-translate-x-1">
                  ←
                </span>
              </motion.button>
            )}

            {/* NEXT */}
            {active < PHOTOS.length - 1 && (
              <motion.button
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group absolute right-4 top-1/2 -translate-y-1/2 p-4 text-cream/50"
                onClick={(e) => {
                  e.stopPropagation();
                  setActive(active + 1);
                }}
                aria-label="Next"
              >
                <span className="block text-2xl transition-transform duration-500 group-hover:translate-x-1">
                  →
                </span>
              </motion.button>
            )}

            {/* COUNTER */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.25,
              }}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 font-display text-sm tracking-[0.3em] text-cream/50"
            >
              {String(active + 1).padStart(2, "0")}
              <span className="mx-2 text-cream/20">/</span>
              {String(PHOTOS.length).padStart(2, "0")}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
