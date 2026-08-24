"use client";

import { motion } from "framer-motion";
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
  { icon: Lightbulb, title: "Creative Storytelling" },
  { icon: ScanSearch, title: "Strong Attention to Detail" },
  { icon: Zap, title: "Fast Learner" },
  { icon: Clock, title: "Time Management" },
  { icon: Users, title: "Team Player" },
  { icon: AlarmClock, title: "Works Well Under Deadlines" },
];

export default function Strengths() {
  return (
    <section className="relative py-28 md:py-36">
      <div className="container-shell">
        <SectionHeading eyebrow="Strengths" title="How I Work." />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {STRENGTHS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ y: -6 }}
              className="group flex items-center gap-4 rounded-2xl border border-border px-6 py-5 hover:border-accent-bright/50 transition-colors"
            >
              <div className="h-11 w-11 rounded-xl bg-accent/15 flex items-center justify-center shrink-0">
                <item.icon
                  size={20}
                  className="text-accent-bright transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <span className="text-text-primary font-medium">
                {item.title}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
