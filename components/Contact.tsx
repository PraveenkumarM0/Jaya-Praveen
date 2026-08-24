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

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    // Placeholder submit handler — wire this up to an API route or form service.
    setTimeout(() => setStatus("sent"), 900);
  };

  return (
    <section id="contact" className="relative py-28 md:py-36">
      <div className="container-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Cut Something Great."
          subtitle="Have footage that needs a story? Send over the details and let's talk edit."
        />

        <div className="mt-16 grid md:grid-cols-5 gap-10 md:gap-16">
          <div className="md:col-span-2 flex flex-col gap-4">
            {CONTACT_LINKS.map((item, i) => {
              const content = (
                <>
                  <div className="h-10 w-10 rounded-xl bg-accent/15 flex items-center justify-center shrink-0">
                    <item.icon size={17} className="text-accent-bright" />
                  </div>
                  <div>
                    <p className="text-xs text-text-tertiary font-mono uppercase tracking-wide">
                      {item.label}
                    </p>
                    <p className="text-text-primary text-sm mt-0.5">
                      {item.value}
                    </p>
                  </div>
                </>
              );
              const cls =
                "flex items-center gap-4 rounded-2xl border border-border px-5 py-4 hover:border-accent-bright/50 transition-colors";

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
                  <label className="flex flex-col gap-2 text-sm text-text-secondary">
                    Name
                    <input
                      required
                      type="text"
                      name="name"
                      placeholder="Your name"
                      className="rounded-xl bg-surface border border-border px-4 py-3 text-text-primary placeholder:text-text-tertiary outline-none focus:border-accent-bright transition-colors"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm text-text-secondary">
                    Email
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="you@email.com"
                      className="rounded-xl bg-surface border border-border px-4 py-3 text-text-primary placeholder:text-text-tertiary outline-none focus:border-accent-bright transition-colors"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm text-text-secondary sm:col-span-2">
                    Subject
                    <input
                      required
                      type="text"
                      name="subject"
                      placeholder="What's the project?"
                      className="rounded-xl bg-surface border border-border px-4 py-3 text-text-primary placeholder:text-text-tertiary outline-none focus:border-accent-bright transition-colors"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-sm text-text-secondary sm:col-span-2">
                    Message
                    <textarea
                      required
                      name="message"
                      rows={5}
                      placeholder="Tell me about your footage and timeline..."
                      className="rounded-xl bg-surface border border-border px-4 py-3 text-text-primary placeholder:text-text-tertiary outline-none focus:border-accent-bright transition-colors resize-none"
                    />
                  </label>

                  <button
                    type="submit"
                    data-cursor="link"
                    disabled={status === "sending"}
                    className="btn-primary sm:col-span-2 w-fit disabled:opacity-60"
                  >
                    {status === "sending" ? "Sending..." : "Send Message"}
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
                    transition={{ delay: 0.15, type: "spring", stiffness: 220, damping: 14 }}
                    className="h-16 w-16 rounded-full bg-accent/15 flex items-center justify-center mb-6"
                  >
                    <Check size={28} className="text-accent-bright" />
                  </motion.div>
                  <h3
                    className="text-2xl uppercase"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Message sent.
                  </h3>
                  <p className="text-text-secondary mt-2 max-w-xs">
                    Thanks for reaching out — I&apos;ll get back to you soon.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    data-cursor="link"
                    className="btn-ghost mt-8"
                  >
                    Send another message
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
