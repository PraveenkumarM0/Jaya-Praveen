"use client";

import { motion } from "framer-motion";
import { GraduationCap, Languages as LanguagesIcon } from "lucide-react";

export default function Education() {
  return (
    <section className="relative py-16 md:py-20">
      <div className="container-shell grid md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="md:col-span-2 card-border rounded-2xl p-6 md:p-7 flex items-start gap-4 hover:border-accent-bright/50 transition-colors"
        >
          <div className="shrink-0 h-11 w-11 rounded-xl bg-accent/15 flex items-center justify-center">
            <GraduationCap size={20} className="text-accent-bright" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">
              B.E. Computer Science Engineering
            </h3>
            <p className="text-text-secondary text-sm mt-1">
              Dhanalakshmi Srinivasan College of Engineering, Coimbatore
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="card-border rounded-2xl p-6 md:p-7 flex items-start gap-4 hover:border-accent-bright/50 transition-colors"
        >
          <div className="shrink-0 h-11 w-11 rounded-xl bg-accent-2/15 flex items-center justify-center">
            <LanguagesIcon size={20} className="text-accent-2-bright" />
          </div>
          <div>
            <h3 className="font-semibold text-text-primary">Languages</h3>
            <p className="text-text-secondary text-sm mt-1">
              Tamil, English
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
