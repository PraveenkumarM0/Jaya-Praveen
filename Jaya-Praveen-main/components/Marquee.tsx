"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

const WORDS = [
  "Color Grading",
  "Motion Graphics",
  "Sound Design",
  "Reels & Shorts",
  "YouTube Editing",
  "Premiere Pro",
  "Speed Ramping",
  "Storytelling",
];

export default function Marquee() {
  const baseX = useMotionValue(0);
  const pausedRef = useRef(false);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 60,
    stiffness: 240,
  });
  const velocityFactor = useTransform(
    smoothVelocity,
    [-2000, 0, 2000],
    [-1, 0, 1]
  );
  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    if (pausedRef.current) return;

    const v = velocityFactor.get();
    if (v < -0.2) directionFactor.current = -1;
    else if (v > 0.2) directionFactor.current = 1;

    // Slow, readable base glide (~30s per loop) with a subtle scroll boost
    const clampedDelta = Math.min(delta, 50);
    const boost = Math.min(0.0018, Math.abs(v) * 0.0012);
    const moveBy = directionFactor.current * (0.0017 + boost) * clampedDelta;

    let next = baseX.get() - moveBy;
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div
      aria-hidden="true"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      className="relative cinema-surface overflow-hidden border-y border-white/15"
    >
      {/* Top 35mm film sprocket strip */}
      <div className="film-sprockets-light opacity-70" />

      <div className="py-3.5 overflow-hidden">
        <motion.div className="flex w-max" style={{ x }}>
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {[...WORDS, ...WORDS].map((w, i) => (
                <span
                  key={`${k}-${i}`}
                  className="px-6 font-mono text-[0.72rem] uppercase tracking-[0.22em] whitespace-nowrap flex items-center"
                >
                  {w}
                  <span className="ml-12 inline-block h-1.5 w-1.5 rotate-45 bg-white/45" />
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom 35mm film sprocket strip */}
      <div className="film-sprockets-light opacity-70" />
    </div>
  );
}
