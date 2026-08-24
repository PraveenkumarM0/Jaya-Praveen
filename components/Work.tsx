"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { projects } from "@/data/projects";
import { Play } from "lucide-react";

export default function Work() {
  return (
    <section id="work" className="relative py-28 md:py-36">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Showreel"
          title="Selected Work"
          subtitle="A few pieces that show how I approach a cut — pace, color and sound working together."
        />

        <div className="mt-16 flex flex-col gap-8">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              data-cursor="project"
              className={`group relative grid md:grid-cols-2 gap-8 md:gap-12 items-center card-border rounded-3xl p-6 md:p-10 overflow-hidden transition-colors hover:border-accent-bright/50 ${
                i % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-border">
                <motion.div
                  className="absolute inset-0"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-bg-black/80 via-transparent to-transparent" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.85, opacity: 0.85 }}
                    whileHover={{ scale: 1 }}
                    className="h-16 w-16 rounded-full bg-bg-black/60 border border-accent-bright/50 flex items-center justify-center backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Play size={22} className="text-accent-bright fill-current ml-1" />
                  </motion.div>
                </div>

                <div className="absolute bottom-4 left-4 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-text-primary/80">
                  {project.category}
                </div>
              </div>

              <div>
                <span className="font-mono text-sm text-index">
                  {project.index}
                </span>
                <h3
                  className="mt-2 text-3xl md:text-4xl uppercase tracking-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {project.title}
                </h3>
                <p className="mt-4 text-text-secondary leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((t, ti) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + ti * 0.05, duration: 0.35 }}
                      className="text-xs px-3 py-1.5 rounded-full border border-border text-text-tertiary"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 text-sm text-text-tertiary"
        >
          Thumbnails above are placeholders — swap in real showreel clips or
          exported frames from each edit.
        </motion.p>
      </div>
    </section>
  );
}
