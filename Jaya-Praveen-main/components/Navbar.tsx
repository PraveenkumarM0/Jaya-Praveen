"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Work", sub: "Productions", href: "#work" },
  { label: "About", sub: "Studio", href: "#about" },
  { label: "Services", sub: "Craft", href: "#skills" },
  { label: "Focus", sub: "Specialties", href: "#team" },
  { label: "Contact", sub: "Connect", href: "#contact" },
];

const TOTAL_FRAMES = 24 * 72;

function formatTimecode(progress: number) {
  const frame = Math.min(
    TOTAL_FRAMES,
    Math.max(0, Math.round(progress * TOTAL_FRAMES))
  );
  const f = frame % 24;
  const totalSec = Math.floor(frame / 24);
  const s = totalSec % 60;
  const m = Math.floor(totalSec / 60) % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `00:${pad(m)}:${pad(s)}:${pad(f)}`;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const tcRef = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll();
  const playhead = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (tcRef.current) tcRef.current.textContent = formatTimecode(p);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Highlight the link of the section currently in view.
  useEffect(() => {
    const els = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      Boolean
    ) as Element[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const isDark = root.classList.toggle("dark");
    try {
      localStorage.setItem("jp-theme", isDark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="fixed top-3 md:top-5 inset-x-0 z-50"
      >
        <nav className="container-shell flex items-center justify-between gap-3">
          <a
            href="#home"
            data-cursor="link"
            className="pill flex items-center gap-3 p-2 pr-4 md:pr-5"
          >
            <span
              className="h-9 w-9 rounded-lg bg-ink text-bg-black flex items-center justify-center text-sm"
              style={{ fontFamily: "var(--font-display)" }}
            >
              JP
            </span>
            <span
              className="text-sm font-semibold tracking-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              JAYAPRAVEEN.
            </span>
            <span className="hidden lg:inline-flex items-center gap-1.5 border-l border-border pl-3 timecode text-[0.65rem] text-text-tertiary">
              <span className="h-1.5 w-1.5 rounded-full bg-red-600 animate-pulse" />
              <span ref={tcRef}>00:00:00:00</span>
            </span>
          </a>

          <div className="flex items-center gap-2.5">
            <ul className="pill relative hidden md:flex items-center gap-1 p-2 overflow-hidden">
              {NAV_LINKS.map((link) => {
                const on = current === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      data-cursor="link"
                      className="relative block px-5 py-1.5 text-center group"
                    >
                      <span
                        className={`block text-[0.8rem] font-semibold transition-colors ${
                          on ? "text-ink" : "text-text-tertiary group-hover:text-ink"
                        }`}
                      >
                        {link.label}
                      </span>
                      <span className="block font-mono text-[0.55rem] uppercase tracking-[0.18em] text-text-tertiary">
                        {link.sub}
                      </span>
                      {on && (
                        <motion.span
                          layoutId="nav-underline"
                          className="absolute left-5 right-5 -bottom-0.5 h-[2px] bg-ink"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-ink/25 origin-left"
                style={{ scaleX: playhead }}
              />
            </ul>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark or light mode"
              title="Switch theme"
              data-cursor="link"
              className="pill h-12 w-12 md:h-[52px] md:w-[52px] flex items-center justify-center text-ink hover:scale-105 transition-transform"
            >
              <Moon size={18} className="block dark:hidden" />
              <Sun size={18} className="hidden dark:block" />
            </button>

            <button
              aria-label="Open menu"
              data-cursor="link"
              onClick={() => setOpen(true)}
              className="md:hidden pill h-12 w-12 flex items-center justify-center text-ink"
            >
              <Menu size={22} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] cinema-surface flex flex-col"
          >
            <div className="container-shell flex items-center justify-between h-20">
              <span
                className="text-xl font-semibold"
                style={{ fontFamily: "var(--font-display)" }}
              >
                JAYAPRAVEEN.
              </span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="h-11 w-11 rounded-full border border-white/30 flex items-center justify-center"
              >
                <X size={22} />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-center container-shell">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                  className="flex items-baseline justify-between py-3 border-b border-white/15 text-4xl sm:text-5xl uppercase"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
                >
                  {link.label}
                  <span className="font-mono text-[0.65rem] tracking-[0.2em] text-white/50">
                    {link.sub}
                  </span>
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.4 }}
                className="mt-8 w-fit inline-flex items-center gap-2 rounded-xl bg-bg-black text-ink px-6 py-3.5 text-sm font-semibold"
              >
                Hire Me <ArrowUpRight size={16} />
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
