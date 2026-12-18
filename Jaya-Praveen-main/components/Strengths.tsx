"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import SectionHeading from "./SectionHeading";
import {
  Lightbulb,
  ScanSearch,
  Zap,
  Clock,
  Users,
  AlarmClock,
} from "lucide-react";

const STRENGTHS = [
  {
    icon: Lightbulb,
    title: "Creative Storytelling",
    note: "Structure every cut around emotion, hook and retention.",
  },
  {
    icon: ScanSearch,
    title: "Frame-by-Frame Detail",
    note: "Clean J/L-cuts, audio dips and precision speed ramps.",
  },
  {
    icon: Users,
    title: "Unified Workflow",
    note: "Editing, color, sound and motion synced on one timeline.",
  },
  {
    icon: AlarmClock,
    title: "Reliable Deadlines",
    note: "Predictable milestones from assembly cut to final master.",
  },
  {
    icon: Zap,
    title: "Fast Turnaround",
    note: "Agile review rounds built for creators and active brands.",
  },
  {
    icon: Clock,
    title: "Clear Communication",
    note: "Direct updates on WhatsApp and timestamped review notes.",
  },
];

export default function Strengths() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 160, damping: 24 });

  return (
    <section ref={ref} className="relative py-12 md:py-16">
      <div className="container-shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="My Approach" title="How I Work." />
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-text-tertiary">
            POST-PRODUCTION PIPELINE // 01 → 06
          </p>
        </div>

        {/* Scroll-drawn pipeline progress rail */}
        <div className="mt-8 h-[2px] w-full bg-border overflow-hidden rounded-full">
          <motion.div
            className="h-full w-full bg-ink origin-left"
            style={{ scaleX: lineScale }}
          />
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {STRENGTHS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              className="group card-border rounded-3xl p-6 transition-all hover:border-border-strong"
            >
              <div className="flex items-center justify-between">
                <div className="h-11 w-11 rounded-xl bg-ink text-bg-black flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                  <item.icon size={20} />
                </div>
                <span className="font-mono text-xs text-text-tertiary">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-text-primary">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                {item.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
