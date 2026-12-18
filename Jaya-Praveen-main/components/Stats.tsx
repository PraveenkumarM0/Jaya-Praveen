"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { AudioLines, Clapperboard, Film, Palette } from "lucide-react";

const PILLARS = [
  {
    icon: Film,
    code: "TRK 01",
    headline: "4K UHD",
    title: "Reels, Shorts & YouTube",
    detail: "Vertical 9:16 & widescreen 16:9 masters",
  },
  {
    icon: Clapperboard,
    code: "TRK 02",
    headline: "24 / 60 FPS",
    title: "Frame-Accurate Pacing",
    detail: "Speed ramping, transitions & story rhythm",
  },
  {
    icon: Palette,
    code: "TRK 03",
    headline: "COLOR + SFX",
    title: "Grade & Sound Design",
    detail: "Filmic LUTs, clean dialogue & beat sync",
  },
  {
    icon: AudioLines,
    code: "TRK 04",
    headline: "PREMIERE PRO",
    title: "End-to-End Post Suite",
    detail: "Motion graphics, keyframing & finishing",
  },
];

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 95%", "start 45%"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const scale = useTransform(smooth, [0, 1], [0.95, 1]);
  const radius = useTransform(smooth, [0, 1], [28, 0]);

  return (
    <section ref={ref} className="overflow-hidden">
      <motion.div
        style={{ scale, borderRadius: radius }}
        className="cinema-surface relative border-y border-white/10"
      >
        {/* Subtle NLE time-ruler top accent */}
        <div className="timeline-ruler h-2.5 w-full opacity-40" aria-hidden="true" />

        <div className="container-shell grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 py-8 md:py-12">
          {PILLARS.map((item, i) => (
            <motion.div
              key={item.code}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`group flex flex-col justify-between gap-4 px-5 py-6 transition-colors hover:bg-white/[0.04] rounded-2xl ${
                i > 0 ? "lg:border-l border-white/10" : ""
              } ${i % 2 === 1 ? "sm:border-l border-white/10 lg:border-l" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-white/45">
                  <span className="h-1.5 w-1.5 rotate-45 bg-white/50 group-hover:bg-red-500 transition-colors" />
                  {item.code}
                </span>
                <item.icon
                  size={18}
                  className="text-white/50 group-hover:text-white transition-colors"
                />
              </div>

              <div>
                <div
                  className="text-2xl sm:text-3xl font-semibold tracking-tight text-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {item.headline}
                </div>
                <p className="mt-1.5 text-sm font-medium text-white/85">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-white/45 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
