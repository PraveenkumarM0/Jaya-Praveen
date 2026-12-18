"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { team } from "@/data/team";

const TRACK_LABELS = ["V1 • LEAD", "FX • COLOR", "A1 • AUDIO", "V2 • MOTION"];

const initials = (s: string) =>
  s
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

export default function Team() {
  return (
    <section id="team" className="relative scroll-mt-16 py-12 md:py-16 overflow-hidden">
      <div className="container-shell relative">
        <SectionHeading
          eyebrow="Specialties"
          title="Post-Production Craft."
          subtitle="Four core disciplines brought into every cut — from rough assembly to final export."
        />

        <div className="mt-12 md:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((m, i) => (
            <motion.div
              key={`${m.role}-${i}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="group card-border rounded-3xl p-6 flex flex-col hover:border-border-strong transition-all"
            >
              <div className="flex items-start justify-between">
                <div
                  className="relative h-16 w-16 rounded-2xl bg-ink text-bg-black flex items-center justify-center text-2xl transition-transform duration-500 group-hover:rotate-6 shadow-md"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {initials(m.name ?? m.role)}
                  <span className="absolute -inset-1 rounded-2xl border border-border-strong group-hover:scale-110 transition-transform duration-500" />
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-text-secondary">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      i === 0 ? "bg-red-600 animate-pulse" : "bg-ink/40"
                    }`}
                  />
                  {TRACK_LABELS[i] ?? `TRK • 0${i + 1}`}
                </span>
              </div>

              <p className="eyebrow mt-6">{m.role}</p>
              {m.name && (
                <h3
                  className="mt-1 text-2xl uppercase text-ink"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {m.name}
                </h3>
              )}
              <p className="mt-3 text-sm text-text-secondary leading-relaxed flex-1">
                {m.focus}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {m.tools.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-full border border-border bg-bg-black/60 text-text-secondary"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
