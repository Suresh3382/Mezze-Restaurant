"use client";

import { MapPin, Phone, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Reveal } from "./Reveal";

// ── Instagram ─────────────────────────────────────────────────────────────────
function InstagramIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

// ── Facebook ──────────────────────────────────────────────────────────────────
function FacebookIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M15 8h-2a2 2 0 0 0-2 2v10" />
      <path d="M10 13h4" />
    </svg>
  );
}

// ── WhatsApp ──────────────────────────────────────────────────────────────────
function WhatsAppIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.08 0C5.55 0 .23 5.32.23 11.85c0 2.09.55 4.13 1.6 5.94L.13 24l6.35-1.67a11.84 11.84 0 0 0 5.6 1.42h.01c6.53 0 11.85-5.32 11.85-11.85 0-3.16-1.23-6.13-3.42-8.42ZM12.09 21.7h-.01a9.83 9.83 0 0 1-5.01-1.37l-.36-.21-3.77 1 1.01-3.67-.23-.38a9.82 9.82 0 0 1-1.51-5.22C2.21 6.43 6.64 2 12.08 2a9.8 9.8 0 0 1 6.97 2.89 9.82 9.82 0 0 1 2.89 6.99c0 5.44-4.43 9.82-9.85 9.82Zm5.4-7.36c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.67-2.06-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.13 3.25 5.16 4.56.72.31 1.28.5 1.72.64.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

// ── Social button ─────────────────────────────────────────────────────────────
function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      whileHover={{
        scale: 1.12,
        backgroundColor: "rgba(242,238,228,1)",
        color: "#14120F",
      }}
      whileTap={{ scale: 0.94 }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 20,
      }}
      className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 text-cream/75"
    >
      {children}
    </motion.a>
  );
}

// ── Restaurant hours ──────────────────────────────────────────────────────────
function useRestaurantStatus() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();

      // Get current time in India
      const timeParts = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        minute: "numeric",
        hour12: false,
      }).formatToParts(now);

      const hour = Number(
        timeParts.find((part) => part.type === "hour")?.value,
      );

      const minute = Number(
        timeParts.find((part) => part.type === "minute")?.value,
      );

      const currentMinutes = hour * 60 + minute;

      // Get current day in India
      const day = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        weekday: "short",
      }).format(now);

      const isWeekend = day === "Sat" || day === "Sun";

      // Mon–Fri: 12 PM – 11 PM
      // Sat–Sun: 11 AM – 11 PM
      const openingTime = isWeekend ? 11 * 60 : 12 * 60;
      const closingTime = 23 * 60;

      const currentlyOpen =
        currentMinutes >= openingTime && currentMinutes < closingTime;

      setIsOpen(currentlyOpen);
    };

    // Check immediately
    checkStatus();

    // Re-check once every minute
    const interval = setInterval(checkStatus, 60 * 1000);

    return () => clearInterval(interval);
  }, []);

  return isOpen;
}

// ── Live restaurant status ─────────────────────────────────────────────────────
function RestaurantStatus() {
  const isOpen = useRestaurantStatus();

  return (
    <div className="mt-4 flex items-center gap-2">
      <motion.span
        animate={{
          opacity: [1, 0.3, 1],
        }}
        transition={{
          duration: isOpen ? 2 : 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={`h-2 w-2 rounded-full ${isOpen ? "bg-olive" : "bg-red-500"}`}
      />

      <span
        className={`text-[12px] tracking-[0.1em] ${
          isOpen ? "text-olive" : "text-red-400"
        }`}
      >
        {isOpen ? "OPEN NOW" : "CLOSED"}
      </span>
    </div>
  );
}

// ── Contact / Footer ──────────────────────────────────────────────────────────
export function Contact() {
  return (
    <footer id="contact" className="bg-charcoal pt-24 pb-8 md:pt-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-[1fr_1.2fr_0.8fr] md:gap-10">
          {/* Column 1 — Address */}
          <Reveal x={-28} y={0}>
            <p className="mb-3 flex items-center gap-3 text-[13px] tracking-[0.2em] text-cream/45">
              <span className="h-px w-8 bg-clay" />
              VISIT US
            </p>

            <h2 className="font-display text-4xl leading-[1.1] text-cream md:text-5xl">
              Get in touch
            </h2>

            <ul className="mt-8 space-y-5 text-[14px] text-cream/70">
              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-clay" />
                <span>123 Mediterranean Lane, Bandra West, Mumbai 400050</span>
              </li>

              <li className="flex gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-clay" />
                <span>+91 98765 43210</span>
              </li>

              <li className="flex gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-clay" />
                <span>Mon – Fri: 12 PM – 11 PM</span>
              </li>

              <li className="flex gap-3 pl-[30px]">
                <span>Sat – Sun: 11 AM – 11 PM</span>
              </li>
            </ul>
          </Reveal>

          {/* Column 2 — Map */}
          <Reveal delay={0.12}>
            <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-sm border border-cream/10 bg-[#1c1a17] md:h-full">
              <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(#c0693e_1px,transparent_1px),linear-gradient(90deg,#c0693e_1px,transparent_1px)] [background-size:28px_28px]" />

              <div className="relative flex flex-col items-center gap-2">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <MapPin size={28} className="text-clay" />
                </motion.div>

                <span className="text-[13px] tracking-[0.1em] text-cream/80">
                  MEZZE
                </span>

                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 rounded-full border border-cream/25 px-5 py-2 text-[12px] tracking-[0.08em] text-cream/80 transition-all duration-300 hover:border-cream/50 hover:bg-cream/10"
                >
                  View on Google Maps
                </a>
              </div>
            </div>
          </Reveal>

          {/* Column 3 — Social + Hours */}
          <Reveal x={28} y={0} delay={0.18}>
            <p className="mb-4 text-[13px] tracking-[0.2em] text-cream/45">
              FOLLOW US
            </p>

            <div className="flex gap-3">
              <SocialLink href="https://instagram.com" label="Instagram">
                <InstagramIcon />
              </SocialLink>

              <SocialLink href="https://facebook.com" label="Facebook">
                <FacebookIcon />
              </SocialLink>

              <SocialLink href="https://wa.me/919876543210" label="WhatsApp">
                <WhatsAppIcon />
              </SocialLink>
            </div>

            {/* Hours */}
            <div className="mt-10">
              <p className="mb-3 text-[13px] tracking-[0.2em] text-cream/45">
                HOURS
              </p>

              <div className="space-y-1.5 text-[14px] text-cream/65">
                <div className="flex justify-between gap-6">
                  <span>Mon – Fri</span>
                  <span className="text-cream/40">12 PM – 11 PM</span>
                </div>

                <div className="flex justify-between gap-6">
                  <span>Sat – Sun</span>
                  <span className="text-cream/40">11 AM – 11 PM</span>
                </div>
              </div>

              {/* Live Open / Closed status */}
              <RestaurantStatus />
            </div>
          </Reveal>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 border-t border-cream/10 pt-8">
          <div className="flex flex-col items-center gap-3 text-center md:flex-row md:justify-between md:text-left">
            <span className="font-display text-xl tracking-[0.22em] text-cream/70">
              MEZZE
            </span>

            <p className="font-display italic text-[15px] text-cream/30">
              Mediterranean soul. Shared at every table.
            </p>

            <span className="text-[11px] tracking-[0.1em] text-cream/30">
              © 2026 Mezze. All rights reserved.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
