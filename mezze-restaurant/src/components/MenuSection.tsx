"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";

const DISHES = [
  {
    name: "Hummus",
    note: "Chickpeas, tahini, olive oil",
    price: "₹450",
    img: "https://images.unsplash.com/photo-1577805947697-89e18249d767?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Falafel",
    note: "Crispy chickpea fritters",
    price: "₹500",
    img: "https://images.unsplash.com/photo-1615478503562-ec2d8aa0e24e?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Roasted Red Pepper Dip",
    note: "Smoky, fresh, bold",
    price: "₹450",
    img: "https://images.unsplash.com/photo-1600335895229-6e75511892c8?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Stuffed Grape Leaves",
    note: "Rice, herbs, lemon",
    price: "₹550",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Mixed Grill",
    note: "Kebabs, vegetables, herbs",
    price: "₹950",
    img: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=800&auto=format&fit=crop",
  },
];

export function MenuSection() {
  return (
    <section id="menu" className="bg-charcoal py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <p className="mb-3 flex items-center gap-3 text-[13px] tracking-[0.2em] text-cream/45">
              <span className="h-px w-8 bg-clay" /> OUR MENU
            </p>
            <h2 className="max-w-md font-display text-4xl leading-[1.1] text-cream md:text-5xl">
              Traditional recipes, modern twist
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-xs text-[14px] leading-relaxed text-cream/55">
              From creamy hummus to smoky kebabs, our menu is a journey through
              the Mediterranean — crafted with care, served with love.
            </p>
            <a
              href="/menu"
              className="group mt-4 inline-flex items-center gap-2 text-[13px] tracking-[0.1em] text-cream"
            >
              View Full Menu
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </a>
          </Reveal>
        </div>

        <RevealGroup
          className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 md:grid-cols-5"
          stagger={0.09}
        >
          {DISHES.map((dish) => (
            <RevealItem
              key={dish.name}
              className="flex flex-col items-center text-center"
              scale={0.92}
            >
              <motion.div
                className="group flex w-full cursor-pointer flex-col items-center text-center"
                initial="rest"
                whileHover="hover"
                animate="rest"
              >
                {/* Image + rings */}
                <motion.div
                  className="relative h-28 w-28 md:h-36 md:w-36"
                  variants={{
                    rest: {
                      y: 0,
                    },
                    hover: {
                      y: -5,
                    },
                  }}
                  transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {/* Main ring */}
                  <motion.div
                    className="absolute -inset-2 rounded-full border border-clay/60"
                    variants={{
                      rest: {
                        opacity: 0,
                        scale: 0.85,
                      },
                      hover: {
                        opacity: 1,
                        scale: 1,
                      },
                    }}
                    transition={{
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />

                  {/* Outer ring */}
                  <motion.div
                    className="absolute -inset-4 rounded-full border border-clay/20"
                    variants={{
                      rest: {
                        opacity: 0,
                        scale: 0.85,
                      },
                      hover: {
                        opacity: 1,
                        scale: 1,
                      },
                    }}
                    transition={{
                      duration: 0.55,
                      delay: 0.03,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />

                  {/* Image */}
                  <div className="relative h-full w-full overflow-hidden rounded-full ring-1 ring-cream/10">
                    <Image
                      src={dish.img}
                      alt={dish.name}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </motion.div>

                {/* Dish name */}
                <motion.h3
                  className="mt-5 text-[13px] tracking-[0.1em] text-cream"
                  variants={{
                    rest: {
                      y: 0,
                    },
                    hover: {
                      y: -2,
                    },
                  }}
                  transition={{
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {dish.name.toUpperCase()}
                </motion.h3>

                {/* Description */}
                <p className="mt-1.5 text-[12px] text-cream/45">{dish.note}</p>

                {/* Price */}
                <motion.p
                  className="mt-2 font-display text-lg"
                  variants={{
                    rest: {
                      y: 0,
                      color: "#C0693E",
                    },
                    hover: {
                      y: -2,
                      color: "#D4825A",
                    },
                  }}
                  transition={{
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {dish.price}
                </motion.p>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
