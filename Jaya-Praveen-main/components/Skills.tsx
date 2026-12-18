"use client";

import { motion } from "framer-motion";
import {
  AudioLines,
  Clapperboard,
  Palette,
  Smartphone,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { skills } from "@/data/skills";

const CARDS = [
  {
    num: "01",
    tag: "CORE SUITE",
    title: "Cut & Narrative",
    icon: Clapperboard,
    dark: true,
    items: [skills[0].name, skills[1].name, skills[6].name],
    motif: "ruler" as const,
  },
  {
    num: "02",
    tag: "9:16 & PACE",
    title: "Reels & Rhythm",
    icon: Smartphone,
    dark: false,
    items: [skills[5].name, skills[8].name],
    motif: "aspect" as const,
  },
  {
    num: "03",
    tag: "LOOK & KEY",
    title: "Color & Chroma",
    icon: Palette,
    dark: false,
    items: [skills[2].name, skills[9].name],
    motif: "lut" as const,
  },
  {
    num: "04",
    tag: "SFX & MOTION",
    title: "Sound & Titles",
    icon: AudioLines,
    dark: false,
    items: [skills[3].name, skills[4].name, skills[7].name],
    motif: "eq" as const,
  },
];

const LUT_DOTS = ["#0a0a0a", "#36466d", "#8d7b68", "#d8cfc2"];
const EQ_BARS = [45, 85, 60, 100, 50];

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-16 py-12 md:py-16">
      <div className="container-shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Services"
            title="What I Do."
            subtitle="Everything I offer on every project, from rough cut to final grade."
          />
          <span className="rounded-full border border-border bg-surface px-4 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-text-secondary">
            {skills.length} Core Capabilities
          </span>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CARDS.map((card, i) => (
            <motion.div
              key={card.num}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              data-cursor="link"
              className={`group relative flex flex-col justify-between rounded-[1.75rem] p-6 transition-all overflow-hidden ${
                card.dark
                  ? "cinema-surface border border-white/10 shadow-[0_30px_60px_-30px_rgba(10,10,10,0.65)]"
                  : "card-border hover:border-border-strong"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-[0.62rem] uppercase tracking-[0.18em] ${
                      card.dark ? "text-white/55" : "text-text-tertiary"
                    }`}
                  >
                    {card.num} • {card.tag}
                  </span>
                  <div
                    className={`h-10 w-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${
                      card.dark
                        ? "bg-white/10 text-white"
                        : "bg-ink text-bg-black"
                    }`}
                  >
                    <card.icon size={18} />
                  </div>
                </div>

                <h3
                  className={`mt-6 text-2xl font-semibold tracking-tight ${
                    card.dark ? "text-white" : "text-ink"
                  }`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {card.title}
                </h3>

                <ul className="mt-5 space-y-2.5">
                  {card.items.map((item) => (
                    <li
                      key={item}
                      className={`flex items-center gap-2.5 text-sm ${
                        card.dark ? "text-white/80" : "text-text-secondary"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rotate-45 shrink-0 transition-transform duration-300 group-hover:rotate-90 ${
                          card.dark ? "bg-white/60" : "bg-ink/60"
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Unique per-card subtle studio motif */}
              <div
                className={`mt-7 pt-4 border-t ${
                  card.dark ? "border-white/10" : "border-border"
                }`}
              >
                {card.motif === "ruler" && (
                  <div className="timeline-ruler h-3 w-full opacity-50" />
                )}
                {card.motif === "aspect" && (
                  <div className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.16em] text-text-tertiary">
                    <span>9:16 • 16:9</span>
                    <span className="rounded bg-ink/5 px-2 py-0.5 text-ink">
                      Speed Ramp
                    </span>
                  </div>
                )}
                {card.motif === "lut" && (
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-text-tertiary">
                      Rec.709 LUT
                    </span>
                    <div className="flex items-center gap-1.5">
                      {LUT_DOTS.map((hex) => (
                        <span
                          key={hex}
                          className="h-3 w-3 rounded-full border border-border-strong"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                  </div>
                )}
                {card.motif === "eq" && (
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-text-tertiary">
                      48kHz Mix
                    </span>
                    <div className="flex items-end gap-1 h-3.5">
                      {EQ_BARS.map((h, idx) => (
                        <span
                          key={idx}
                          className="w-1 rounded-full bg-ink/55 transition-all duration-300 group-hover:bg-ink"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
