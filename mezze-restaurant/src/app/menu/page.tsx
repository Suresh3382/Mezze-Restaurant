"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal, RevealItem } from "@/components/Reveal";

const menuSections = [
  {
    id: "mezze",
    label: "01",
    title: "Mezze",
    description: "Small plates made for sharing.",
    items: [
      {
        name: "Classic Hummus",
        description: "Silky chickpeas, tahini, lemon, extra virgin olive oil",
        price: "₹280",
      },
      {
        name: "Hummus Royale",
        description: "Creamy hummus, roasted chickpeas, spiced lamb, herbs",
        price: "₹360",
      },
      {
        name: "Baba Ghanoush",
        description: "Smoked aubergine, tahini, pomegranate, olive oil",
        price: "₹320",
      },
      {
        name: "Whipped Feta",
        description: "Feta, roasted peppers, herbs, warm flatbread",
        price: "₹340",
      },
      {
        name: "Falafel",
        description: "Crisp chickpea fritters, tahini, pickled vegetables",
        price: "₹290",
      },
      {
        name: "Muhammara",
        description: "Roasted red peppers, walnuts, pomegranate molasses",
        price: "₹310",
      },
    ],
  },

  {
    id: "small-plates",
    label: "02",
    title: "Small Plates",
    description: "A little more to explore.",
    items: [
      {
        name: "Grilled Halloumi",
        description: "Charred halloumi, honey, sesame, fresh herbs",
        price: "₹390",
      },
      {
        name: "Crispy Calamari",
        description: "Lightly fried calamari, lemon, garlic yoghurt",
        price: "₹440",
      },
      {
        name: "Charred Broccoli",
        description: "Tenderstem broccoli, tahini, chilli, toasted almonds",
        price: "₹340",
      },
      {
        name: "Prawns Saganaki",
        description: "Tiger prawns, tomato, feta, oregano, olive oil",
        price: "₹520",
      },
    ],
  },

  {
    id: "mains",
    label: "03",
    title: "Mains",
    description: "Hearty plates with Mediterranean soul.",
    items: [
      {
        name: "Mediterranean Grain Bowl",
        description: "Herbed grains, roasted vegetables, hummus, feta",
        price: "₹460",
      },
      {
        name: "Chicken Shawarma Plate",
        description: "Spiced chicken, garlic sauce, pickles, warm pita",
        price: "₹520",
      },
      {
        name: "Moroccan Lamb",
        description: "Slow-cooked lamb, apricot, almond, fragrant couscous",
        price: "₹680",
      },
      {
        name: "Roasted Sea Bass",
        description: "Herb-roasted fish, lemon potatoes, salsa verde",
        price: "₹720",
      },
    ],
  },

  {
    id: "grills",
    label: "04",
    title: "From The Grill",
    description: "Charcoal, fire and simple seasoning.",
    items: [
      {
        name: "Chicken Shish",
        description: "Charcoal-grilled chicken, peppers, sumac yoghurt",
        price: "₹540",
      },
      {
        name: "Lamb Kofta",
        description: "Spiced lamb, grilled tomato, tahini, herbs",
        price: "₹590",
      },
      {
        name: "Prawn Skewers",
        description: "Garlic-marinated prawns, lemon, chilli, herbs",
        price: "₹620",
      },
      {
        name: "Mixed Grill",
        description: "Chicken shish, lamb kofta, prawns, grilled vegetables",
        price: "₹780",
      },
    ],
  },

  {
    id: "desserts",
    label: "05",
    title: "Desserts",
    description: "Something sweet to finish.",
    items: [
      {
        name: "Baklava",
        description: "Layers of filo, pistachio, walnut, orange blossom",
        price: "₹280",
      },
      {
        name: "Basque Cheesecake",
        description: "Burnt cheesecake, honey, seasonal berries",
        price: "₹340",
      },
      {
        name: "Orange Blossom Panna Cotta",
        description: "Silky panna cotta, citrus, pistachio",
        price: "₹320",
      },
      {
        name: "Chocolate Tahini Tart",
        description: "Dark chocolate, tahini caramel, sea salt",
        price: "₹360",
      },
    ],
  },

  {
    id: "drinks",
    label: "06",
    title: "Drinks",
    description: "Fresh, bright and made to linger.",
    items: [
      {
        name: "Mint Lemonade",
        description: "Fresh lemon, mint, chilled soda",
        price: "₹180",
      },
      {
        name: "Pomegranate Spritz",
        description: "Pomegranate, citrus, rosemary, sparkling water",
        price: "₹240",
      },
      {
        name: "Turkish Coffee",
        description: "Traditional finely ground coffee, cardamom",
        price: "₹190",
      },
      {
        name: "Moroccan Mint Tea",
        description: "Green tea, fresh mint, served traditionally",
        price: "₹170",
      },
    ],
  },
];

function MenuItem({
  name,
  description,
  price,
}: {
  name: string;
  description: string;
  price: string;
}) {
  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      className="group border-b border-ink/10 py-6"
    >
      <div className="flex items-start justify-between gap-6">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <h3 className="font-display text-[20px] leading-tight text-ink md:text-[22px]">
              {name}
            </h3>

            <motion.span
              variants={{
                rest: { opacity: 0, x: -4 },
                hover: { opacity: 1, x: 0 },
              }}
              transition={{ duration: 0.25 }}
              className="text-clay"
            >
              <ArrowUpRight size={15} strokeWidth={1.4} />
            </motion.span>
          </div>

          <p className="mt-2 max-w-md text-[13px] leading-relaxed text-ink/50">
            {description}
          </p>
        </div>

        <span className="shrink-0 pt-1 text-[13px] tracking-[0.08em] text-ink/70">
          {price}
        </span>
      </div>
    </motion.div>
  );
}

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      {/* ─────────────────────────────────────────────────────────────
          NAVIGATION
      ───────────────────────────────────────────────────────────── */}

      <nav className="absolute left-0 right-0 top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7 md:px-10">
          <Link
            href="/"
            className="font-display text-xl tracking-[0.22em] text-ink"
          >
            MEZZE
          </Link>

          <Link
            href="/"
            className="group flex items-center gap-2 text-[11px] tracking-[0.16em] text-ink/60 transition-colors duration-300 hover:text-ink"
          >
            <ArrowLeft
              size={15}
              strokeWidth={1.4}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            BACK HOME
          </Link>
        </div>
      </nav>

      {/* ─────────────────────────────────────────────────────────────
          HERO
      ───────────────────────────────────────────────────────────── */}

      <section className="relative overflow-hidden bg-cream text-ink">
        <div className="mx-auto grid min-h-[720px] max-w-[1600px] grid-cols-1 md:grid-cols-[0.95fr_1.05fr]">
          {/* LEFT — Editorial Typography */}
          <div className="relative flex flex-col justify-between px-6 pb-12 pt-32 md:px-12 md:pb-16 md:pt-40 lg:px-16">
            <Reveal x={-30} y={20}>
              <div>
                <p className="mb-6 flex items-center gap-3 text-[11px] tracking-[0.28em] text-ink/45">
                  <span className="h-px w-8 bg-clay" />
                  MEZZE / MENU
                </p>

                <h1 className="font-display text-[clamp(4.5rem,9vw,9rem)] leading-[0.78] tracking-[-0.055em]">
                  The
                  <br />
                  <span className="italic text-ink/65">Menu.</span>
                </h1>
              </div>
            </Reveal>

            <Reveal y={20} delay={0.15}>
              <div className="max-w-sm">
                <p className="text-[15px] leading-[1.8] text-ink/60">
                  Mediterranean flavours made for sharing. Start with a little,
                  stay for a lot.
                </p>

                <div className="mt-8 flex items-center gap-8 border-t border-ink/10 pt-5">
                  <div>
                    <p className="text-[9px] tracking-[0.2em] text-ink/35">
                      MENU
                    </p>
                    <p className="mt-1 text-[12px] tracking-[0.08em] text-ink/60">
                      2026
                    </p>
                  </div>

                  <div>
                    <p className="text-[9px] tracking-[0.2em] text-ink/35">
                      CUISINE
                    </p>
                    <p className="mt-1 text-[12px] tracking-[0.08em] text-ink/60">
                      MEDITERRANEAN
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT — Hero Image */}
          <Reveal x={30} y={0} delay={0.1}>
            <div className="relative h-[520px] overflow-hidden md:h-full">
              <Image
                src="https://images.unsplash.com/photo-1748540459503-19efc015143b?auto=format&fit=crop&w=1800&q=85"
                alt="Mediterranean dishes served across a table"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover object-center transition-transform duration-[1400ms] ease-out hover:scale-[1.03]"
              />

              {/* subtle overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/30 via-transparent to-transparent" />

              {/* Image label */}
              <div className="absolute bottom-6 left-6 flex items-center gap-3 text-cream">
                <span className="h-px w-8 bg-cream/60" />
                <span className="text-[10px] tracking-[0.22em]">
                  MADE TO SHARE
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          MENU
      ───────────────────────────────────────────────────────────── */}

      <section className="px-6 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-5xl">
          {menuSections.map((section, sectionIndex) => (
            <div
              key={section.id}
              id={section.id}
              className={`scroll-mt-20 ${
                sectionIndex !== 0
                  ? "mt-24 border-t border-ink/10 pt-20 md:mt-32 md:pt-28"
                  : ""
              }`}
            >
              <div className="grid gap-10 md:grid-cols-[0.35fr_1fr] md:gap-16">
                {/* Section heading */}
                <Reveal x={-25} y={15}>
                  <div className="md:sticky md:top-10">
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] tracking-[0.2em] text-clay">
                        {section.label}
                      </span>

                      <span className="h-px w-7 bg-clay/50" />
                    </div>

                    <h2 className="mt-4 font-display text-4xl leading-none text-ink md:text-5xl">
                      {section.title}
                    </h2>

                    <p className="mt-4 max-w-[190px] text-[13px] leading-relaxed text-ink/45">
                      {section.description}
                    </p>
                  </div>
                </Reveal>

                {/* Items */}
                <div>
                  {section.items.map((item, itemIndex) => (
                    <RevealItem key={item.name} y={20}>
                      <MenuItem
                        name={item.name}
                        description={item.description}
                        price={item.price}
                      />
                    </RevealItem>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          FOOTER CTA
      ───────────────────────────────────────────────────────────── */}

      <section className="border-t border-ink/10 bg-charcoal px-6 py-24 text-center text-cream md:px-10 md:py-32">
        <Reveal>
          <p className="text-[11px] tracking-[0.25em] text-cream/40">
            COME TO THE TABLE
          </p>

          <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-tight md:text-6xl">
            Good food is better
            <br />
            <span className="italic text-cream/70">when shared.</span>
          </h2>

          <Link
            href="/#contact"
            className="group mt-9 inline-flex items-center gap-3 border-b border-cream/30 pb-2 text-[12px] tracking-[0.14em] text-cream transition-colors duration-300 hover:border-cream"
          >
            FIND US
            <ArrowUpRight
              size={15}
              strokeWidth={1.3}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </Reveal>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          COPYRIGHT
      ───────────────────────────────────────────────────────────── */}

      <footer className="bg-charcoal px-6 pb-8 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-cream/10 pt-7 text-center md:flex-row md:text-left">
          <span className="font-display text-lg tracking-[0.2em] text-cream/50">
            MEZZE
          </span>

          <span className="text-[10px] tracking-[0.12em] text-cream/25">
            © 2026 MEZZE. ALL RIGHTS RESERVED.
          </span>
        </div>
      </footer>
    </main>
  );
}
