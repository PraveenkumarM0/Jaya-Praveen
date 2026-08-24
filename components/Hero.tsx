"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDown, Mail, Phone, MapPin, Play } from "lucide-react";
import Magnetic from "./Magnetic";

const HEADLINE_LINE_1 = ["Crafting", "Stories,"];
const HEADLINE_LINE_2 = ["Frame", "by", "Frame."];

const wordVariants: import("framer-motion").Variants = {
  hidden: { opacity: 0, y: "110%" },
  visible: (i: number) => ({
    opacity: 1,
    y: "0%",
    transition: { duration: 0.7, delay: 0.55 + i * 0.09, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function HeroBackground() {
  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const springX = useSpring(spotX, { stiffness: 60, damping: 20, mass: 0.6 });
  const springY = useSpring(spotY, { stiffness: 60, damping: 20, mass: 0.6 });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      spotX.set(e.clientX - rect.left);
      spotY.set(e.clientY - rect.top);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const particles = Array.from({ length: 20 });

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-bg-black" />
      <div className="absolute inset-0 bg-mesh" />
      <div className="absolute inset-0 bg-grid" />

      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <motion.div
          className="absolute h-[520px] w-[520px] rounded-full"
          style={{
            left: springX,
            top: springY,
            translateX: "-50%",
            translateY: "-50%",
            background:
              "radial-gradient(circle, rgba(255,171,61,0.10) 0%, rgba(255,171,61,0) 70%)",
          }}
        />
      </div>

      <motion.div
        className="blob w-[420px] h-[420px] bg-accent left-[-120px] top-[8%]"
        animate={{ x: [0, 40, -20, 0], y: [0, 30, -10, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="blob w-[340px] h-[340px] bg-accent-2 right-[-100px] top-[30%]"
        animate={{ x: [0, -30, 20, 0], y: [0, -20, 15, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="blob w-[280px] h-[280px] bg-accent left-[35%] bottom-[-140px] opacity-25"
        animate={{ x: [0, 20, -30, 0], y: [0, -15, 10, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Waveform-like animated lines, nodding to sound design */}
      <svg className="absolute inset-0 w-full h-full opacity-40" aria-hidden="true">
        <motion.line
          x1="5%"
          y1="22%"
          x2="32%"
          y2="6%"
          stroke="url(#lineGrad)"
          strokeWidth="1"
          animate={{ opacity: [0.15, 0.5, 0.15] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.line
          x1="70%"
          y1="14%"
          x2="96%"
          y2="38%"
          stroke="url(#lineGrad)"
          strokeWidth="1"
          animate={{ opacity: [0.4, 0.1, 0.4] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffab3d" stopOpacity="0" />
            <stop offset="50%" stopColor="#ffab3d" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ffab3d" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {particles.map((_, i) => {
        const left = (i * 37) % 100;
        const top = (i * 53) % 100;
        const delay = (i % 7) * 0.6;
        const duration = 6 + (i % 5);
        return (
          <motion.span
            key={i}
            className="absolute h-[3px] w-[3px] rounded-full bg-accent-bright/60"
            style={{ left: `${left}%`, top: `${top}%` }}
            animate={{ opacity: [0, 0.8, 0], y: [0, -24, 0] }}
            transition={{ duration, repeat: Infinity, delay, ease: "easeInOut" }}
          />
        );
      })}

      <div className="absolute inset-0 noise" />
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-center pt-28 pb-16"
    >
      <HeroBackground />

      {/* Cinematic letterbox bars — animate open on load */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: "top" }}
        className="absolute top-0 inset-x-0 h-14 md:h-20 bg-bg-black z-20 pointer-events-none"
      />
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 1, delay: 0.15, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: "bottom" }}
        className="absolute bottom-0 inset-x-0 h-14 md:h-20 bg-bg-black z-20 pointer-events-none"
      />

      <div className="container-shell relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="inline-flex items-center gap-2 rounded-full border border-border-strong px-4 py-1.5 mb-8"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent-bright animate-pulse" />
          <span className="eyebrow">VIDEO EDITOR</span>
        </motion.div>

        <h1
          className="text-[clamp(2.8rem,9vw,7rem)] font-normal leading-[0.98] tracking-tight max-w-4xl uppercase"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="block overflow-hidden">
            {HEADLINE_LINE_1.map((word, i) => (
              <span key={word} className="inline-block overflow-hidden mr-4 md:mr-6">
                <motion.span
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={wordVariants}
                  className={`inline-block ${word === "Stories," ? "gradient-text" : ""}`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
          <span className="block overflow-hidden mt-1">
            {HEADLINE_LINE_2.map((word, i) => (
              <span key={word} className="inline-block overflow-hidden mr-4 md:mr-6">
                <motion.span
                  custom={i + HEADLINE_LINE_1.length}
                  initial="hidden"
                  animate="visible"
                  variants={wordVariants}
                  className="inline-block text-text-secondary"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.35 }}
          className="mt-8 max-w-lg text-base md:text-lg text-text-secondary"
        >
          Creative, detail-oriented video editor working in Adobe Premiere
          Pro — reels, YouTube videos, promotional edits and cinematic
          content, cut with smooth transitions, color and sound in mind.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.55 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Magnetic strength={0.3}>
            <a href="#work" data-cursor="link" className="btn-primary">
              <Play size={15} className="fill-current" /> View Showreel
            </a>
          </Magnetic>
          <Magnetic strength={0.3}>
            <a href="/resume.pdf" data-cursor="link" className="btn-ghost" download>
              Download Resume <ArrowDown size={16} />
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.8 }}
          className="mt-14 flex flex-wrap items-center gap-x-7 gap-y-3"
        >
          {[
            { icon: Phone, text: "+91 63857 57174", href: "tel:+916385757174" },
            {
              icon: Mail,
              text: "jayapraveen0704@gmail.com",
              href: "mailto:jayapraveen0704@gmail.com",
            },
            // { icon: MapPin, text: "Chennai, Tamil Nadu", href: undefined },
          ].map(({ icon: Icon, text, href }) =>
            href ? (
              <a
                key={text}
                href={href}
                data-cursor="link"
                className="inline-flex items-center gap-2 text-sm text-text-tertiary hover:text-accent-bright transition-colors"
              >
                <Icon size={15} />
                {text}
              </a>
            ) : (
              <span
                key={text}
                className="inline-flex items-center gap-2 text-sm text-text-tertiary"
              >
                <Icon size={15} />
                {text}
              </span>
            )
          )}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-20 md:bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-text-tertiary z-10"
      >
        <span className="eyebrow">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-px bg-gradient-to-b from-accent-bright to-transparent"
        />
      </motion.div>
    </section>
  );
}
