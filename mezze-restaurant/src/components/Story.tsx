"use client";

import Image from "next/image";
import { Reveal, RevealLine } from "./Reveal";

export function Story() {
  return (
    <section id="about" className="overflow-hidden bg-cream py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-2 md:gap-16 md:px-10">
        {/* Text side */}
        <Reveal x={-40} y={0}>
          <p className="mb-3 flex items-center gap-3 text-[13px] tracking-[0.2em] text-ink/50">
            <span className="h-px w-8 bg-clay" />
            ABOUT MEZZE
          </p>

          <h2 className="font-display text-4xl leading-[1.1] text-ink md:text-5xl">
            A taste of the Mediterranean
          </h2>

          <RevealLine delay={0.3} className="mt-6 h-px w-16 bg-ink/15" />

          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/65">
            Mezze is a celebration of culture, connection and cuisine. Inspired
            by the vibrant flavours of the Mediterranean, we serve fresh,
            seasonal ingredients in a warm and inviting space where good food
            brings people together.
          </p>
        </Reveal>

        {/* Image side */}
        <Reveal x={40} y={0} delay={0.1}>
          <div className="group relative h-[340px] overflow-hidden rounded-sm md:h-[420px]">
            <Image
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop"
              alt="Warm Mediterranean-style restaurant interior"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-clay/10 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
 