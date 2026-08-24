"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Magnetic from "./Magnetic";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-400 ${
          scrolled
            ? "glass border-b border-border shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
            : "bg-transparent"
        }`}
      >
        <nav className="container-shell flex items-center justify-between h-20">
          <a
            href="#home"
            data-cursor="link"
            className="tracking-tight text-2xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            JP<span className="text-accent-bright">.</span>
          </a>

          <ul className="hidden md:flex items-center gap-9">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  data-cursor="link"
                  className="relative text-sm text-text-secondary hover:text-text-primary transition-colors group"
                >
                  {link.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-accent-bright transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <Magnetic strength={0.4} className="hidden md:block">
            <a
              href="#contact"
              data-cursor="link"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-text-primary group"
            >
              Hire Me
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 text-accent-bright"
              />
            </a>
          </Magnetic>

          <button
            aria-label="Toggle menu"
            data-cursor="link"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden text-text-primary"
          >
            <Menu size={26} />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] bg-bg-black flex flex-col"
          >
            <div className="container-shell flex items-center justify-between h-20">
              <span
                className="text-2xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                JP<span className="text-accent-bright">.</span>
              </span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="text-text-primary"
              >
                <X size={26} />
              </button>
            </div>

            <div className="flex-1 flex flex-col justify-center container-shell gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                  className="text-5xl py-3 border-b border-border text-text-primary uppercase"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.4 }}
                className="btn-primary mt-8 w-fit"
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
