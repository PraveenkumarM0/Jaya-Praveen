"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  type MotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  Clapperboard,
  Mail,
  Phone,
  Play,
} from "lucide-react";
import Magnetic from "./Magnetic";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
});

function FloatingBadge({
  children,
  className,
  dark,
  rot = 0,
  delay = 0,
  y,
}: {
  children: React.ReactNode;
  className: string;
  dark?: boolean;
  rot?: number;
  delay?: number;
  y?: MotionValue<number>;
}) {
  return (
    <motion.div
      style={{
        ["--r" as string]: `${rot}deg`,
        animationDelay: `${delay}s`,
        y,
      }}
      className={`float-tile absolute flex items-center justify-center rounded-2xl shadow-[0_18px_32px_-12px_rgba(10,10,10,0.45)] ${
        dark
          ? "cinema-surface border border-white/15"
          : "bg-surface text-ink border border-border"
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}

function HeroVisual({ progress }: { progress: MotionValue<number> }) {
  const frameY = useTransform(progress, [0, 1], [0, -28]);
  const badgeUp = useTransform(progress, [0, 1], [0, -42]);
  const badgeDown = useTransform(progress, [0, 1], [0, 28]);
  const imgScale = useTransform(progress, [0, 1], [1.02, 1.1]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      style={{ y: frameY }}
      className="relative mx-auto w-full max-w-[490px] p-5 sm:p-7 rounded-[2.25rem] bg-surface border border-border shadow-[0_40px_90px_-38px_rgba(10,10,10,0.32)]"
    >
      {/* Subtle organic brush splash behind the portrait */}
      <svg
        viewBox="0 0 400 400"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
        aria-hidden="true"
      >
        <defs>
          <filter id="rough" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.035 0.05"
              numOctaves="4"
              seed="7"
              result="n"
            />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="44" />
          </filter>
        </defs>
        <g filter="url(#rough)">
          <path
            d="M278 34 L365 92 L342 315 L170 378 L78 258 L112 104 Z"
            className="fill-[#0a0a0a] dark:fill-[#262630]"
          />
        </g>
      </svg>

      {/* Main Portrait Frame */}
      <div className="relative z-10 mx-auto w-[84%] sm:w-[80%] aspect-[4/5] overflow-hidden rounded-[1.6rem] border-[3px] border-white/90 dark:border-white/20 bg-black shadow-[0_28px_60px_-18px_rgba(10,10,10,0.7)]">
        <motion.div style={{ scale: imgScale }} className="relative h-full w-full">
          <Image
            src="/hero-photo.jpg"
            alt="Jayapraveen — Video Editor"
            fill
            priority
            sizes="(max-width: 640px) 80vw, (max-width: 1024px) 420px, 380px"
            className="object-cover object-top"
          />
        </motion.div>

        {/* Viewfinder corner crop marks */}
        <div
          className="pointer-events-none absolute inset-3.5 z-10"
          aria-hidden="true"
        >
          <span className="absolute left-0 top-0 h-4 w-4 border-l-2 border-t-2 border-white/60 rounded-tl-sm" />
          <span className="absolute right-0 top-0 h-4 w-4 border-r-2 border-t-2 border-white/60 rounded-tr-sm" />
          <span className="absolute left-0 bottom-0 h-4 w-4 border-l-2 border-b-2 border-white/60 rounded-bl-sm" />
          <span className="absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-white/60 rounded-br-sm" />
        </div>

        {/* Top viewfinder status */}
        <div className="pointer-events-none absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-md px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
            Chennai Studio
          </span>
          <span className="rounded-full bg-black/55 backdrop-blur-md px-2.5 py-1 font-mono text-[0.55rem] uppercase tracking-[0.16em] text-white/90">
            24 FPS
          </span>
        </div>

        {/* Bottom creator caption */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 pt-10 pb-4 text-white">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-white/70">
            Video Editor
          </p>
          <p
            className="mt-0.5 text-lg font-semibold tracking-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            JAYAPRAVEEN
          </p>
        </div>
      </div>

      {/* Simplified floating editing accents around the outer margin */}
      <FloatingBadge
        className="-left-2 sm:left-2 top-[12%] h-14 w-14 sm:h-15 sm:w-15 z-20"
        rot={-8}
        y={badgeUp}
      >
        <Clapperboard className="h-6 w-6" />
      </FloatingBadge>

      <FloatingBadge
        className="left-5 sm:left-8 -bottom-2 sm:bottom-4 h-14 w-14 sm:h-15 sm:w-15 text-lg sm:text-xl z-20"
        dark
        rot={-6}
        delay={0.4}
        y={badgeDown}
      >
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>
          Pr
        </span>
      </FloatingBadge>

      <motion.div
        style={{ y: badgeDown }}
        className="absolute right-2 sm:right-4 -bottom-2 sm:bottom-4 z-20 rounded-xl bg-surface px-3.5 py-2 shadow-[0_14px_28px_-12px_rgba(10,10,10,0.45)] rotate-[-4deg] border border-border"
      >
        <p className="font-mono text-[0.52rem] uppercase tracking-[0.18em] text-text-tertiary">
          Edit Suite
        </p>
        <p className="text-xs font-semibold text-ink">Premiere Pro • 4K</p>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });
  const textY = useTransform(smooth, [0, 1], [0, -24]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden pt-24 md:pt-28 pb-12 md:pb-16"
    >
      <div
        className="absolute inset-0 bg-grid pointer-events-none"
        aria-hidden="true"
      />

      {/* Cinematic top-bar opening wipe on initial load */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: "top" }}
        className="pointer-events-none fixed inset-x-0 top-0 h-1/2 bg-[#0a0a0a] z-[80]"
      />
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        style={{ transformOrigin: "bottom" }}
        className="pointer-events-none fixed inset-x-0 bottom-0 h-1/2 bg-[#0a0a0a] z-[80]"
      />

      <div className="container-shell relative z-10 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-10 items-center">
        <motion.div style={{ y: textY }}>
          <motion.div {...rise(0.25)} className="flex items-center gap-4">
            <span className="h-13 w-13 rounded-full bg-ink text-bg-black flex items-center justify-center shadow-xl">
              <Play size={18} className="fill-current ml-0.5" />
            </span>
            <div>
              <p className="eyebrow">Video editor</p>
              <p className="text-base md:text-lg font-medium">
                Jayapraveen • Chennai
              </p>
            </div>
          </motion.div>

          <h1 className="mt-7 text-[clamp(2.7rem,7.8vw,5.8rem)] leading-[0.92] uppercase">
            {["Video", "Editor"].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.75,
                    delay: 0.35 + i * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block ${i === 1 ? "gradient-text" : ""}`}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            {...rise(0.7)}
            className="mt-6 max-w-md text-base md:text-lg italic text-text-secondary"
          >
            Sculpting cinematic narratives through{" "}
            <span className="not-italic font-semibold text-ink border-b-2 border-ink">
              rhythmic editing
            </span>{" "}
            and careful post-production — reels, YouTube videos and promos.
          </motion.p>

          <motion.div
            {...rise(0.82)}
            className="mt-7 grid grid-cols-2 gap-6 max-w-md"
          >
            {[
              ["Narrative flow", "Pace and rhythm that keep audiences watching."],
              ["Visual fidelity", "Color grading and polish for a cinematic look."],
            ].map(([t, d]) => (
              <div key={t}>
                <p className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] font-medium">
                  <span className="h-1.5 w-1.5 rounded-full bg-ink" />
                  {t}
                </p>
                <p className="mt-2 text-xs text-text-secondary leading-relaxed">
                  {d}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div
            {...rise(0.95)}
            className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"
          >
            <Magnetic strength={0.25}>
              <a href="#work" data-cursor="link" className="btn-primary">
                <Play size={14} className="fill-current" /> Watch Showreel
              </a>
            </Magnetic>
            <a href="#contact" data-cursor="link" className="btn-ghost">
              Initiate Project <ArrowDown size={15} />
            </a>
          </motion.div>
        </motion.div>

        <HeroVisual progress={smooth} />
      </div>
    </section>
  );
}

export function ContactBar() {
  return (
    <div className="container-shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5 text-[0.7rem] font-mono uppercase tracking-[0.14em] text-text-secondary border-b border-border">
      <a href="#work" data-cursor="link" className="hover:text-ink transition-colors">
        • YouTube reel
      </a>
      <a
        href="tel:+916385757174"
        data-cursor="link"
        className="inline-flex items-center gap-2 hover:text-ink transition-colors"
      >
        <Phone size={13} /> +91 63857 57174
      </a>
      <a
        href="mailto:jayapraveen0704@gmail.com"
        data-cursor="link"
        className="inline-flex items-center gap-2 hover:text-ink transition-colors normal-case tracking-normal"
      >
        <Mail size={13} /> jayapraveen0704@gmail.com
      </a>
    </div>
  );
}
