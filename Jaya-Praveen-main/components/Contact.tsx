"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Mail, Phone, MapPin, ArrowRight, Check } from "lucide-react";

const CONTACT_LINKS = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 63857 57174",
    href: "tel:+916385757174",
  },
  {
    icon: Mail,
    label: "Email",
    value: "jayapraveen0704@gmail.com",
    href: "mailto:jayapraveen0704@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Chennai, Tamil Nadu",
    href: undefined,
  },
];

const PROJECT_TYPES = [
  "Reels & Shorts",
  "YouTube Edit",
  "Promo / Commercial",
  "Color & Sound",
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [selectedType, setSelectedType] = useState("Reels & Shorts");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    // Placeholder submit handler — wire this up to an API route or form service.
    setTimeout(() => setStatus("sent"), 900);
  };

  return (
    <section id="contact" className="relative scroll-mt-16 py-12 md:py-18">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Start A Dialogue Today."
          subtitle="Have footage that needs a story? Tell me about your project and let's talk edit."
        />

        <div className="mt-14 grid md:grid-cols-5 gap-10 md:gap-16">
          <div className="md:col-span-2 flex flex-col gap-4">
            {CONTACT_LINKS.map((item, i) => {
              const content = (
                <>
                  <div className="h-11 w-11 rounded-xl bg-ink text-bg-black flex items-center justify-center shrink-0">
                    <item.icon size={17} />
                  </div>
                  <div>
                    <p className="text-[0.65rem] text-text-tertiary font-mono uppercase tracking-[0.16em]">
                      {item.label}
                    </p>
                    <p className="text-text-primary text-sm font-medium mt-0.5">
                      {item.value}
                    </p>
                  </div>
                </>
              );
              const cls =
                "card-border flex items-center gap-4 rounded-2xl px-5 py-4 hover:border-border-strong transition-colors";

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                >
                  {item.href ? (
                    <a href={item.href} data-cursor="link" className={cls}>
                      {content}
                    </a>
                  ) : (
                    <div className={cls}>{content}</div>
                  )}
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="md:col-span-3 card-border rounded-3xl p-6 md:p-9 relative overflow-hidden min-h-[420px]"
          >
            <AnimatePresence mode="wait">
              {status !== "sent" ? (
                <motion.form
                  key="form"
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={onSubmit}
                  className="grid sm:grid-cols-2 gap-5"
                >
                  <div className="sm:col-span-2">
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-text-tertiary mb-2.5">
                      Project Format
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {PROJECT_TYPES.map((type) => {
                        const active = selectedType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setSelectedType(type)}
                            data-cursor="link"
                            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                              active
                                ? "bg-ink text-bg-black"
                                : "border border-border bg-bg-black/60 text-text-secondary hover:border-border-strong"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                    <input type="hidden" name="format" value={selectedType} />
                  </div>

                  <label className="flex flex-col gap-2 text-sm text-text-secondary">
                    Name
                    <input
                      required
                      type="text"
                      name="name"
                      placeholder="Your name"
                      className="rounded-xl bg-bg-black/50 border border-border px-4 py-3 text-text-primary placeholder:text-text-tertiary outline-none focus:border-ink transition-colors"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm text-text-secondary">
                    Email
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="you@email.com"
                      className="rounded-xl bg-bg-black/50 border border-border px-4 py-3 text-text-primary placeholder:text-text-tertiary outline-none focus:border-ink transition-colors"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm text-text-secondary sm:col-span-2">
                    Subject
                    <input
                      required
                      type="text"
                      name="subject"
                      placeholder={`What's the ${selectedType.toLowerCase()} project?`}
                      className="rounded-xl bg-bg-black/50 border border-border px-4 py-3 text-text-primary placeholder:text-text-tertiary outline-none focus:border-ink transition-colors"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm text-text-secondary sm:col-span-2">
                    Message
                    <textarea
                      required
                      name="message"
                      rows={4}
                      placeholder="Tell me about your footage, duration and deadline..."
                      className="rounded-xl bg-bg-black/50 border border-border px-4 py-3 text-text-primary placeholder:text-text-tertiary outline-none focus:border-ink transition-colors resize-none"
                    />
                  </label>

                  <button
                    type="submit"
                    data-cursor="link"
                    disabled={status === "sending"}
                    className="btn-primary sm:col-span-2 w-fit disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending..." : "Send Brief"}
                    <ArrowRight size={16} />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full flex flex-col items-center justify-center text-center py-16"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{
                      delay: 0.15,
                      type: "spring",
                      stiffness: 220,
                      damping: 14,
                    }}
                    className="h-16 w-16 rounded-full bg-ink text-bg-black flex items-center justify-center mb-6"
                  >
                    <Check size={28} />
                  </motion.div>
                  <h3
                    className="text-2xl uppercase"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Brief received.
                  </h3>
                  <p className="text-text-secondary mt-2 max-w-xs">
                    Thanks for reaching out — I&apos;ll get back to you soon.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    data-cursor="link"
                    className="btn-ghost mt-8"
                  >
                    Send another brief
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
