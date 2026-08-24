"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { skills } from "@/data/skills";
import {
  Clapperboard,
  Scissors,
  Palette,
  AudioLines,
  Sparkles,
  Smartphone,
  Video,
  Layers,
  Gauge,
  SquareDashed,
  type LucideIcon,
} from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  Clapperboard,
  Scissors,
  Palette,
  AudioLines,
  Sparkles,
  Smartphone,
  Video,
  Layers,
  Gauge,
  SquareDashed,
};

export default function Skills() {
  const marqueeItems = [...skills, ...skills];

  return (
    <section id="skills" className="relative py-28 md:py-36 overflow-hidden">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Toolkit"
          title="Built On The Timeline."
          subtitle="What I reach for on every edit, from rough cut to final grade."
        />
      </div>

      <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 container-shell">
        {skills.map((skill, i) => {
          const Icon = ICON_MAP[skill.icon] ?? Clapperboard;
          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              whileHover={{ y: -6 }}
              data-cursor="link"
              className="group relative card-border rounded-2xl p-5 flex flex-col items-start gap-4 cursor-none transition-colors hover:border-accent-bright/60"
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(120px circle at 30% 20%, rgba(255,171,61,0.16), transparent 70%)",
                }}
              />
              <Icon
                size={22}
                className="relative text-accent-bright transition-transform duration-300 group-hover:scale-110"
              />
              <span className="relative text-sm text-text-secondary group-hover:text-text-primary transition-colors">
                {skill.name}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Marquee ticker */}
      <div className="mt-16 relative border-y border-border py-5">
        <div className="flex whitespace-nowrap">
          <motion.div
            className="flex items-center gap-10 pr-10"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          >
            {marqueeItems.map((skill, i) => (
              <span
                key={`${skill.name}-${i}`}
                className="flex items-center gap-3 text-2xl uppercase text-text-tertiary/70"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {skill.name}
                <span className="text-accent-bright text-base">✦</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
