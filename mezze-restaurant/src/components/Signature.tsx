"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

const FAVOURITES = [
  {
    name: "Hummus Royale",
    note: "Chickpeas, tahini, olive oil, herbs",
    hoverNote:
      "Silky hummus finished with fragrant herbs and our finest olive oil.",
    price: "₹650",
    img: "https://images.unsplash.com/photo-1577805947697-89e18249d767?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Lamb Kofta",
    note: "Charred lamb, herbs, smoked yogurt",
    hoverNote:
      "Hand-shaped lamb kofta grilled over flame for a deep smoky finish.",
    price: "₹850",
    img: "https://images.unsplash.com/photo-1529042410759-befb1204b468?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Falafel Plate",
    note: "Crispy falafel, salad, tahini",
    hoverNote:
      "Golden falafel served warm with garden herbs and creamy tahini.",
    price: "₹700",
    img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Grilled Prawns",
    note: "Garlic, lemon, chilli",
    hoverNote:
      "Fire-grilled prawns brightened with lemon, garlic and a touch of chilli.",
    price: "₹950",
    img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=900&auto=format&fit=crop",
  },
];

export function Signature() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex items-end justify-between">
          <Reveal>
            <p className="mb-3 flex items-center gap-3 text-[13px] tracking-[0.2em] text-ink/50">
              <span className="h-px w-8 bg-clay" /> FEATURED DISHES
            </p>
            <h2 className="font-display text-4xl leading-[1.1] text-ink md:text-5xl">
              Signature favourites
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="hidden sm:block">
            <a
              href="/menu"
              className="group inline-flex items-center gap-2 text-[13px] tracking-[0.1em] text-ink"
            >
              View Full Menu
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </a>
          </Reveal>
        </div>

        <RevealGroup
          className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-4"
          stagger={0.1}
        >
          {FAVOURITES.map((dish) => (
            <RevealItem key={dish.name} y={36}>
              {/*
               * HOVER EFFECT: "Rising Theatre Curtain"
               * — Image shifts up slightly (no scale)
               * — A clay-tinted strip rises via clipPath from the bottom,
               *   revealing price + note inside it
               * — Title shifts colour to clay underneath
               */}
              <motion.div
                className="group cursor-pointer"
                initial="rest"
                whileHover="hover"
                animate="rest"
              >
                <div className="relative aspect-square overflow-hidden rounded-sm">
                  {/* Image — slides up, no scale */}
                  <motion.div
                    className="absolute inset-0"
                    variants={{
                      rest: { y: 0 },
                      hover: { y: "-5%" },
                    }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image
                      src={dish.img}
                      alt={dish.name}
                      fill
                      className="object-cover"
                    />
                  </motion.div>

                  {/* Rising strip overlay */}
                  {/* Rising strip overlay */}
                  <motion.div
                    className="absolute inset-x-0 bottom-0 flex h-full flex-col justify-end bg-gradient-to-t from-charcoal/95 via-charcoal/65 to-transparent px-5 py-5"
                    variants={{
                      rest: {
                        clipPath: "inset(100% 0 0 0)",
                      },
                      hover: {
                        clipPath: "inset(0% 0 0 0)",
                      },
                    }}
                    transition={{
                      duration: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span className="mb-2 font-display text-2xl text-cream">
                      {dish.price}
                    </span>

                    <p className="max-w-[240px] text-[12px] leading-relaxed tracking-[0.03em] text-cream/70">
                      {dish.hoverNote}
                    </p>
                  </motion.div>
                </div>

                {/* Card footer */}
                <motion.h3
                  variants={{
                    rest: { color: "#1B1815" },
                    hover: { color: "#C0693E" },
                  }}
                  transition={{ duration: 0.3 }}
                  className="mt-4 text-[14px] tracking-[0.08em]"
                >
                  {dish.name.toUpperCase()}
                </motion.h3>
                <p className="mt-1 text-[13px] text-ink/50">{dish.note}</p>
                <p className="mt-1.5 font-display text-lg text-clay">
                  {dish.price}
                </p>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
