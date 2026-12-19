"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal/90 backdrop-blur-md py-4 shadow-lg shadow-black/20"
          : "bg-transparent py-7"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 md:px-10 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#home"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="font-display text-2xl tracking-[0.2em] text-cream"
        >
          MEZZE
        </motion.a>

        {/* Desktop Navigation */}
        <motion.ul
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="hidden md:flex items-center gap-10 text-[13px] tracking-[0.12em] text-cream/75"
        >
          {LINKS.map((link) => (
            <li
              key={link.label}
              className="relative"
              onMouseEnter={() => setHovered(link.label)}
              onMouseLeave={() => setHovered(null)}
            >
              <a
                href={link.href}
                className="group relative block py-2 transition-colors duration-300 hover:text-cream"
              >
                {link.label}

                {/* Smooth underline */}
                <motion.span
                  className="absolute left-0 right-0 bottom-0 h-px bg-clay origin-left"
                  initial={{ scaleX: 0 }}
                  animate={{
                    scaleX: hovered === link.label ? 1 : 0,
                  }}
                  transition={{
                    duration: 0.45,
                    ease: [0.65, 0, 0.35, 1],
                  }}
                />
              </a>
            </li>
          ))}
        </motion.ul>

        {/* FIND US CTA */}
        <motion.a
          href="#contact"
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="hidden md:flex items-center gap-2 text-[12px] tracking-[0.18em] text-cream/80 transition-all duration-400 hover:text-cream group"
        >
          <span>FIND US</span>

          <motion.span
            className="text-base"
            animate={{
              x: hovered === "find" ? 4 : 0,
              y: hovered === "find" ? -4 : 0,
            }}
            transition={{
              duration: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            ↗
          </motion.span>
        </motion.a>

        {/* Mobile Burger */}
        <button
          className="md:hidden text-cream p-1"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{
                  duration: 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block"
              >
                <X size={22} />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{
                  duration: 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block"
              >
                <Menu size={22} />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="md:hidden overflow-hidden bg-charcoal/96 backdrop-blur-md"
          >
            <ul className="flex flex-col items-center gap-5 py-8 text-sm tracking-[0.14em] text-cream/80">
              {LINKS.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * 0.055 + 0.05,
                    duration: 0.38,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="relative py-1 transition-colors duration-300 hover:text-cream"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}

              {/* Mobile Find Us */}
              <motion.li
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: LINKS.length * 0.055 + 0.05,
                  duration: 0.38,
                }}
                className="pt-2"
              >
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 text-[12px] tracking-[0.18em] text-cream/80"
                >
                  FIND US
                  <span className="text-base">↗</span>
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
