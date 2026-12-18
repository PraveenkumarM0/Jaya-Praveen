"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Crop,
  Film,
  Hand,
  Home,
  MousePointer,
  Pause,
  PenTool,
  Play,
  Scissors,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Square,
} from "lucide-react";

const TOOL_ICONS = [
  MousePointer,
  Scissors,
  Crop,
  PenTool,
  SlidersHorizontal,
  Square,
  Hand,
  Film,
];

const WAVE_HEIGHTS = [
  34, 62, 48, 86, 55, 92, 40, 74, 66, 95, 52, 78, 44, 88, 60, 70, 38, 82, 58,
  90, 46, 68, 54, 76,
];

const PLAYHEAD_POSITIONS = ["22%", "48%", "74%"];

export default function About() {
  const [playing, setPlaying] = useState(true);
  const [clipIdx, setClipIdx] = useState(1);
  const [activeTool, setActiveTool] = useState(0);

  return (
    <section id="about" className="relative scroll-mt-16 py-12 md:py-20">
      <div className="container-shell grid lg:grid-cols-[0.92fr_1.08fr] gap-14 lg:gap-12 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-5 inline-flex items-center gap-2.5"
          >
            <span className="inline-block h-1.5 w-1.5 rotate-45 bg-ink" />
            <span>Philosophy / About</span>
          </motion.p>

          <h2 className="text-[clamp(2.6rem,7vw,5.2rem)] leading-[0.92] uppercase">
            {["Narrative", "Precision"].map((w, i) => (
              <motion.span
                key={w}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block pb-1"
              >
                {w}
              </motion.span>
            ))}
          </h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="mt-7 max-w-lg italic text-text-secondary text-base md:text-lg leading-relaxed"
          >
            Editing is where the story truly begins. As a Chennai-based video
            editor working in Adobe Premiere Pro, I shape raw footage with
            color, sound, and motion into cinematic stories that stay with the
            viewer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <a
              href="#work"
              data-cursor="link"
              className="btn-primary mt-8 text-[0.7rem] uppercase tracking-[0.14em]"
            >
              Explore full showreel <ArrowRight size={14} />
            </a>
          </motion.div>
        </div>

        {/* Floating Layered NLE Suite Illustration (Interactive) */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[580px] pt-12 pb-6 sm:px-6"
        >
          {/* Ambient soft purple-blue glow behind workspace */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-[2.5rem] opacity-40 blur-3xl"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(124, 92, 255, 0.45), rgba(56, 189, 248, 0.2), transparent 72%)",
            }}
          />

          {/* Main Dark NLE Window */}
          <div className="relative rounded-3xl bg-[#181920] text-white border border-white/10 shadow-[0_32px_70px_-20px_rgba(10,10,20,0.65)] overflow-visible">
            {/* Top Toolbar + Motion Effects Inspector */}
            <div className="px-5 pt-4 pb-3 border-b border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-white/75">
                  <Home size={14} />
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-white/45">
                    JP_SUITE.PRPROJ
                  </span>
                </div>
                <span className="font-mono text-[0.6rem] text-sky-400">
                  100% • FULL
                </span>
              </div>

              <div className="mt-4 pl-6 sm:pl-16 pr-24 space-y-1.5 font-mono text-[0.62rem]">
                <p className="text-white/40 uppercase tracking-[0.14em]">
                  fx Motion
                </p>
                <div className="flex items-center gap-4 text-white/65">
                  <span className="w-16">Position</span>
                  <span className="text-sky-400">540.0</span>
                  <span className="text-sky-400">960.0</span>
                </div>
                <div className="flex items-center gap-4 text-white/65">
                  <span className="w-16">Scale</span>
                  <span className="text-sky-400">100.0</span>
                  <span className="text-white/40 hidden sm:inline">
                    Uniform Scale
                  </span>
                </div>
              </div>
            </div>

            {/* Timeline Section (Timecode + V1 + A1 + Cyan Playhead) */}
            <div className="relative px-4 pt-3 pb-5">
              {/* Timecode & Ruler */}
              <div className="flex items-center justify-between mb-2">
                <span className="timecode text-xs font-semibold text-sky-400">
                  00:14:10:22
                </span>
                <div className="flex items-center gap-8 font-mono text-[0.55rem] text-white/45">
                  <span>00:00</span>
                  <span className="hidden sm:inline">00:00:05:00</span>
                  <span>00:00:10:00</span>
                </div>
              </div>

              {/* Tracks Container */}
              <div className="relative space-y-2 rounded-xl bg-[#101117] p-2.5 border border-white/5">
                {/* V1 Video Track */}
                <div className="flex items-center gap-2">
                  <div className="w-10 shrink-0 rounded-md bg-indigo-500/80 py-2 text-center font-mono text-[0.65rem] font-semibold text-white">
                    V1
                  </div>
                  <div className="grid grid-cols-3 gap-1.5 flex-1">
                    {["Mask Cut", "Color Grade", "Final Cut"].map((label, i) => (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setClipIdx(i)}
                        className={`h-9 rounded-md px-2 text-left transition-all border overflow-hidden relative ${
                          clipIdx === i
                            ? "border-sky-400 bg-gradient-to-r from-indigo-600/80 via-rose-500/70 to-amber-500/70"
                            : "border-white/10 bg-gradient-to-r from-indigo-900/60 to-purple-800/50 opacity-75 hover:opacity-100"
                        }`}
                      >
                        <span className="relative z-10 font-mono text-[0.55rem] font-medium text-white drop-shadow">
                          {label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* A1 Audio Track with Emerald Waveform */}
                <div className="flex items-center gap-2">
                  <div className="w-10 shrink-0 rounded-md bg-indigo-500/60 py-2.5 text-center font-mono text-[0.65rem] font-semibold text-white">
                    A1
                  </div>
                  <div className="flex-1 h-11 rounded-md bg-emerald-500/20 border border-emerald-400/40 px-2 flex items-center gap-[3px] overflow-hidden">
                    {WAVE_HEIGHTS.map((h, idx) => (
                      <span
                        key={idx}
                        className="flex-1 rounded-full bg-emerald-400/90"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Cyan Scrubbing Playhead Needle */}
                <motion.div
                  animate={{ left: PLAYHEAD_POSITIONS[clipIdx] }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute top-0 -bottom-3 z-30"
                >
                  <div className="h-3 w-3 -ml-[5px] rounded-sm bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.85)]" />
                  <div className="w-[2px] h-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.85)]" />
                </motion.div>
              </div>
            </div>

            {/* 1. Floating Top-Left Purple/Mint Film+Audio Badge */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:flex items-center justify-center absolute -top-5 left-14 h-14 w-14 rounded-2xl bg-[#22242e] border border-white/15 shadow-2xl z-20"
            >
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-500 to-emerald-400 flex items-center justify-center text-white shadow-inner">
                <Film size={18} />
              </div>
            </motion.div>

            {/* 2. Floating Left 2-Column Tool Grid */}
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:grid grid-cols-2 gap-1.5 absolute -left-5 top-14 rounded-2xl bg-[#22242e] border border-white/15 p-2.5 shadow-2xl z-30"
            >
              {TOOL_ICONS.map((Icon, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Editor tool ${i + 1}`}
                  onClick={() => setActiveTool(i)}
                  className={`h-7 w-7 rounded-lg flex items-center justify-center transition-colors ${
                    activeTool === i
                      ? "bg-sky-400 text-[#0a0a0d]"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={13} />
                </button>
              ))}
            </motion.div>

            {/* 3. Floating Top-Center "My sequence" Program Monitor */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:block absolute -top-11 left-1/2 -translate-x-1/2 w-[210px] rounded-2xl bg-[#22242e] border border-white/15 p-2.5 shadow-[0_24px_50px_rgba(0,0,0,0.65)] z-30"
            >
              <div className="flex items-center justify-between px-1 mb-2 text-[0.62rem] font-medium text-white/85">
                <span>My sequence</span>
                <span className="font-mono text-[0.55rem] text-sky-400">
                  24 FPS
                </span>
              </div>

              {/* Stylized sunset/cinematic frame preview */}
              <div className="relative h-24 w-full rounded-xl overflow-hidden bg-gradient-to-b from-indigo-900 via-rose-500 to-amber-300">
                <svg
                  viewBox="0 0 200 100"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <circle cx="152" cy="24" r="9" fill="#fde047" opacity="0.9" />
                  <path
                    d="M0 72 L45 40 L85 65 L135 28 L200 72 L200 100 L0 100 Z"
                    fill="#1e1b4b"
                    opacity="0.88"
                  />
                  <path
                    d="M0 80 L70 58 L120 75 L170 52 L200 80 L200 100 L0 100 Z"
                    fill="#0f172a"
                  />
                </svg>
              </div>

              {/* Mini transport controls */}
              <div className="mt-2 flex items-center justify-center gap-3 text-white/75">
                <button
                  type="button"
                  aria-label="Previous frame"
                  onClick={() => setClipIdx((c) => (c + 2) % 3)}
                  className="hover:text-white transition-colors"
                >
                  <SkipBack size={12} />
                </button>
                <button
                  type="button"
                  aria-label={playing ? "Pause sequence" : "Play sequence"}
                  onClick={() => setPlaying((p) => !p)}
                  className="h-6 w-6 rounded-full bg-white text-[#181920] flex items-center justify-center hover:scale-105 transition-transform"
                >
                  {playing ? (
                    <Pause size={11} className="fill-current" />
                  ) : (
                    <Play size={11} className="fill-current ml-0.5" />
                  )}
                </button>
                <button
                  type="button"
                  aria-label="Next frame"
                  onClick={() => setClipIdx((c) => (c + 1) % 3)}
                  className="hover:text-white transition-colors"
                >
                  <SkipForward size={12} />
                </button>
              </div>
            </motion.div>

            {/* 4. Floating Top-Right "Correction" Color Wheel Card */}
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:block absolute -top-6 -right-4 w-[138px] rounded-2xl bg-[#22242e] border border-white/15 p-3 shadow-2xl z-30"
            >
              <div className="flex items-center justify-between text-[0.58rem] text-white/75 mb-2">
                <span>Correction</span>
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              </div>

              {/* RGB Color Wheel */}
              <div className="mx-auto relative h-20 w-20 rounded-full p-2.5 flex items-center justify-center">
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "conic-gradient(#f43f5e, #f59e0b, #eab308, #22c55e, #06b6d4, #6366f1, #ec4899, #f43f5e)",
                  }}
                />
                <div className="relative h-11 w-11 rounded-full bg-[#22242e]" />
              </div>

              {/* Temp & Tint bars */}
              <div className="mt-2.5 space-y-1.5">
                <div className="h-1 w-full rounded-full bg-gradient-to-r from-sky-400 to-amber-400" />
                <div className="h-1 w-full rounded-full bg-gradient-to-r from-emerald-400 to-fuchsia-500" />
              </div>
            </motion.div>

            {/* 5. Floating Bottom-Right Stereo Audio Level Meter */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:block absolute -bottom-5 -right-3 w-[94px] rounded-2xl bg-[#22242e] border border-white/15 p-3 shadow-2xl z-30"
            >
              <div className="flex items-end justify-center gap-2.5 h-16">
                {[0, 1].map((bar) => (
                  <div
                    key={bar}
                    className="w-3.5 h-full rounded-sm bg-[#121319] p-0.5 flex items-end overflow-hidden"
                  >
                    <motion.div
                      animate={
                        playing
                          ? { height: bar === 0 ? ["48%", "82%", "58%"] : ["62%", "90%", "44%"] }
                          : { height: "25%" }
                      }
                      transition={{
                        duration: bar === 0 ? 1.1 : 0.9,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="w-full rounded-sm bg-gradient-to-t from-emerald-500 via-emerald-400 to-teal-300"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-1.5 flex justify-center gap-4 font-mono text-[0.55rem] text-white/55">
                <span>L</span>
                <span>R</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
