"use client";

import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import SectionHeading from "./SectionHeading";
import { GraduationCap, Clapperboard, MapPin } from "lucide-react";

const STATS = [
  { value: 3, suffix: "", label: "Featured Edits" },
  { value: 10, suffix: "+", label: "Core Skills" },
  { value: 0, suffix: "", label: "Primary Tool", raw: "Premiere Pro" },
  { value: 0, suffix: "", label: "Based In", raw: "Chennai" },
];

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return <span ref={ref}>{display}</span>;
}

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="container-shell grid md:grid-cols-2 gap-16 md:gap-10 items-start">
        <div>
          <SectionHeading eyebrow="About" title="Edited With Intention." />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-8 space-y-5 text-text-secondary text-base md:text-lg leading-relaxed"
          >
            <p>
              I&apos;m a creative and detail-oriented video editor working
              mainly in{" "}
              <span className="text-text-primary">Adobe Premiere Pro</span>,
              focused on reels, YouTube videos, promotional content and
              cinematic edits.
            </p>
            <p>
              Every cut is built around{" "}
              <span className="text-text-primary">
                smooth transitions, color correction, audio sync and
                storytelling
              </span>{" "}
              — the goal is always to make footage feel intentional, not just
              assembled. Alongside editing, I hold a{" "}
              <span className="text-text-primary">
                B.E. in Computer Science Engineering
              </span>
              , which shapes how I think about structure and workflow inside
              the timeline.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            {[
              { icon: Clapperboard, text: "Adobe Premiere Pro" },
              { icon: GraduationCap, text: "B.E. Computer Science" },
              { icon: MapPin, text: "Chennai, Tamil Nadu" },
            ].map(({ icon: Icon, text }) => (
              <span
                key={text}
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-text-secondary"
              >
                <Icon size={14} className="text-accent-bright" />
                {text}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30, rotateX: -6 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          whileHover={{ y: -6 }}
          className="card-border rounded-3xl p-8 md:p-10 relative overflow-hidden"
        >
          <div
            className="absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-30 blur-[80px]"
            style={{ background: "var(--accent-2)" }}
          />
          <div className="relative">
            <p className="eyebrow mb-3">Profile</p>
            <h3
              className="text-3xl uppercase"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Jayapraveen
            </h3>
            <p className="text-text-secondary mt-1">Video Editor</p>
            <p className="text-text-tertiary text-sm mt-1">
              Chennai, Tamil Nadu
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div
                    className="text-2xl md:text-3xl uppercase text-text-primary"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {stat.raw ? (
                      stat.raw
                    ) : (
                      <>
                        <Counter value={stat.value} />
                        {stat.suffix}
                      </>
                    )}
                  </div>
                  <div className="text-sm text-text-tertiary mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
