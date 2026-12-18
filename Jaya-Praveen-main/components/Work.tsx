"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AudioLines,
  Clapperboard,
  Film,
  Layers,
  Maximize,
  Music,
  Palette,
  Pause,
  Pencil,
  Play,
  Plus,
  Send,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import VideoPlayer, { type VideoPlayerHandle } from "./VideoPlayer";
import { projects } from "@/data/projects";

const TOOL_DOCK = [
  { icon: Layers, label: "Masking", matchIdx: 0 },
  { icon: Clapperboard, label: "Trailer", matchIdx: 1 },
  { icon: Sparkles, label: "Story", matchIdx: 2 },
  { icon: AudioLines, label: "SFX" },
  { icon: Music, label: "Score" },
  { icon: Palette, label: "Grade" },
];

const RULER_TICKS = ["0s", "10s", "20s", "30s", "40s", "50s", "60s"];

export default function Work() {
  const playerRef = useRef<VideoPlayerHandle>(null);
  const [active, setActive] = useState(0);
  const [panelOpen, setPanelOpen] = useState(true);
  const [playerState, setPlayerState] = useState({
    playing: false,
    muted: true,
    progress: 0,
  });

  const total = projects.length;
  const current = projects[active];

  const go = useCallback(
    (idx: number) => {
      setActive((idx + total) % total);
    },
    [total]
  );

  const onStateChange = useCallback(
    (s: { playing: boolean; muted: boolean; progress: number }) => {
      setPlayerState(s);
    },
    []
  );

  return (
    <section id="work" className="relative scroll-mt-16 py-12 md:py-16">
      <div className="container-shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Showreel"
            title="Selected Reels."
            subtitle="Interactive studio timeline — switch between Video Masking, Trailer Cut, and Storytelling."
          />

          <div className="flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-text-secondary">
            <span className="h-2 w-2 rounded-full bg-red-600 animate-pulse" />
            <span>Hover canvas to play • Click clip to switch</span>
          </div>
        </div>

        {/* Studio Workstation Canvas Container */}
        <div className="mt-8 workstation-bezel">
          {/* Subtle grid backdrop behind monitor */}
          <div className="workstation-screen">
            {/* Main Video Stage */}
            <div className="workstation-stage">
              {/* Blurred atmospheric backdrop for vertical cuts so the monitor stays rich and full-bleed */}
              {current.vertical && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={`https://i.ytimg.com/vi/${current.youtubeId}/hqdefault.jpg`}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover scale-125 blur-3xl opacity-35"
                />
              )}

              {/* Active Video Layer */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{
                    opacity: 0,
                    scale: 0.97,
                    clipPath: "inset(4% 3% 4% 3% round 18px)",
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    clipPath: "inset(0% 0% 0% 0% round 0px)",
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.98,
                    clipPath: "inset(3% 4% 3% 4% round 18px)",
                  }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative z-10 h-full ${
                    current.vertical
                      ? "mx-auto w-[270px] sm:w-[310px] py-4"
                      : "w-full"
                  }`}
                >
                  <div
                    className={`h-full w-full overflow-hidden ${
                      current.vertical
                        ? "rounded-2xl border border-white/20 shadow-2xl"
                        : ""
                    }`}
                  >
                    <VideoPlayer
                      ref={playerRef}
                      id={current.youtubeId}
                      title={current.title}
                      vertical={current.vertical}
                      active
                      studioMode
                      onStateChange={onStateChange}
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Soft vignette gradients so floating HUD pills stay crisp */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 z-20 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-24 z-20 bg-gradient-to-r from-black/55 to-transparent"
              />

              {/* Top-Center Floating Project Pill (matches screenshot) */}
              <div className="pointer-events-none absolute top-4 inset-x-0 z-30 flex items-center justify-center px-4">
                <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-black/50 backdrop-blur-xl border border-white/15 px-3.5 py-1.5 text-white shadow-lg">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                  <span className="text-xs font-medium tracking-tight">
                    {current.title}
                  </span>
                  <Pencil size={11} className="text-white/60" />
                  <button
                    type="button"
                    onClick={() => setPanelOpen((v) => !v)}
                    aria-label="Toggle edit breakdown panel"
                    className="ml-1 h-5 w-5 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
                  >
                    <Plus
                      size={11}
                      className={`transition-transform duration-300 ${
                        panelOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Left Floating Circular Tool Rail (matches screenshot) */}
              <div className="hidden sm:flex flex-col gap-2 absolute left-4 top-4 z-30">
                {TOOL_DOCK.map((tool, idx) => {
                  const isActiveTool = tool.matchIdx === active;
                  return (
                    <button
                      key={tool.label}
                      type="button"
                      title={tool.label}
                      aria-label={tool.label}
                      onClick={() => {
                        if (typeof tool.matchIdx === "number") {
                          setActive(tool.matchIdx);
                        } else {
                          setPanelOpen(true);
                        }
                      }}
                      data-cursor="link"
                      className={`h-8 w-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-300 ${
                        isActiveTool
                          ? "bg-white text-[#0a0a0a] border-white shadow-md scale-105"
                          : "bg-black/45 text-white/75 border-white/15 hover:bg-white/20 hover:text-white"
                      } ${idx === 0 ? "mb-1" : ""}`}
                    >
                      <tool.icon size={13} />
                    </button>
                  );
                })}
              </div>

              {/* Center Play Button Hint (when paused and panel minimized or unobtrusive) */}
              {!playerState.playing && (
                <button
                  type="button"
                  aria-label={`Play ${current.title}`}
                  onClick={() => playerRef.current?.togglePlay()}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden sm:flex lg:left-[38%] h-14 w-14 rounded-full bg-black/50 backdrop-blur-md border border-white/30 items-center justify-center text-white hover:scale-110 transition-transform"
                >
                  <Play size={20} className="fill-current ml-0.5" />
                </button>
              )}

              {/* Right Floating Frosted Glass Card ("Prompt / Cut Breakdown" like screenshot) */}
                <AnimatePresence>
                {panelOpen && (
                  <motion.div
                    initial={{ opacity: 0, x: 24, scale: 0.96 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 24, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="hidden md:flex flex-col justify-between absolute right-4 top-4 bottom-32 w-80 z-30 rounded-2xl bg-black/65 backdrop-blur-2xl border border-white/15 p-4 text-white shadow-2xl"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-xs font-medium text-white/90">
                          <Sparkles size={13} className="text-white/75" />
                          Edit Breakdown
                        </span>
                        <button
                          type="button"
                          onClick={() => setPanelOpen(false)}
                          aria-label="Hide breakdown panel"
                          className="h-6 w-6 rounded-full hover:bg-white/15 flex items-center justify-center text-white/65 hover:text-white transition-colors"
                        >
                          <X size={13} />
                        </button>
                      </div>

                      <h3
                        className="mt-3 text-xl font-semibold tracking-tight text-white"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {current.index} — {current.title}
                      </h3>

                      <p className="mt-2 text-xs text-white/75 leading-relaxed">
                        {current.description}
                      </p>

                      {/* Overlapping Stack of Cut Thumbnails (matches screenshot stack) */}
                      <div className="mt-4 flex items-center">
                        {projects.map((p, i) => {
                          const isSelected = i === active;
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => setActive(i)}
                              aria-label={`Select ${p.title}`}
                              data-cursor="link"
                              className={`relative h-16 w-24 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                                i > 0 ? "-ml-4" : ""
                              } ${
                                isSelected
                                  ? "z-20 scale-105 border-white shadow-xl"
                                  : "z-10 border-white/25 opacity-75 hover:opacity-100 hover:z-20"
                              }`}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={`https://i.ytimg.com/vi/${p.youtubeId}/hqdefault.jpg`}
                                alt={p.title}
                                className="h-full w-full object-cover"
                              />
                              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-1.5 py-1 text-[0.55rem] font-mono text-white truncate">
                                {p.title}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Panel Footer Icons + White Action Circle (matches screenshot) */}
                    <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        {current.tags.slice(0, 2).map((t) => (
                          <span
                            key={t}
                            className="rounded-full bg-white/10 px-2.5 py-1 text-[0.62rem] text-white/80"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <a
                        href="#contact"
                        title="Book this edit style"
                        aria-label="Book this edit style"
                        data-cursor="link"
                        className="h-8 w-8 rounded-full bg-white text-[#0a0a0a] flex items-center justify-center hover:scale-110 transition-transform shadow-md"
                      >
                        <Send size={13} />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bottom In-Canvas Timeline & Filmstrip Clips (matches screenshot) */}
              <div className="absolute inset-x-0 bottom-0 z-30 px-4 pb-3 pt-2">
                {/* Range Trim Slider + Time Ruler */}
                <div className="relative mb-2">
                  <div className="relative h-5 flex items-center">
                    <div className="h-[2px] w-full bg-white/25 rounded-full" />
                    <motion.div
                      animate={{ left: `${10 + active * 30}%` }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute -translate-x-1/2 rounded-md bg-white text-[#0a0a0a] px-2 py-0.5 text-[0.6rem] font-mono font-semibold shadow"
                    >
                      &lt; &gt;
                    </motion.div>
                  </div>

                  <div className="flex items-center justify-between font-mono text-[0.58rem] text-white/55 px-1">
                    {RULER_TICKS.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>

                {/* Filmstrip Clip Pills Row */}
                <div className="relative flex items-center gap-2 overflow-x-auto pb-1">
                  {projects.map((p, i) => {
                    const isSelected = i === active;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setActive(i)}
                        data-cursor="link"
                        className={`relative flex-1 min-w-[140px] h-11 rounded-full overflow-hidden border transition-all duration-300 flex items-center gap-2.5 px-2 ${
                          isSelected
                            ? "border-white bg-white/20 backdrop-blur-md shadow-[0_0_24px_rgba(255,255,255,0.18)]"
                            : "border-white/15 bg-black/50 backdrop-blur-md opacity-70 hover:opacity-100"
                        }`}
                      >
                        <div className="h-7 w-11 rounded-full overflow-hidden shrink-0 bg-black">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={`https://i.ytimg.com/vi/${p.youtubeId}/hqdefault.jpg`}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 text-left">
                          <p className="truncate text-[0.68rem] font-semibold text-white">
                            {p.index} • {p.title}
                          </p>
                          <p className="truncate font-mono text-[0.52rem] uppercase tracking-[0.12em] text-white/60">
                            {p.category}
                          </p>
                        </div>

                        {/* White Vertical Playhead Needle on Active Clip */}
                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-[2px] bg-white shadow-[0_0_10px_#fff]"
                          >
                            <span className="absolute -top-0.5 -left-[3px] h-2 w-2 rounded-full bg-white" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Dark Transport Dock Bar (matches screenshot bottom bezel) */}
            <div className="workstation-dock px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              {/* Left Transport Controls */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous cut"
                  onClick={() => go(active - 1)}
                  data-cursor="link"
                  className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                  <SkipBack size={14} />
                </button>
                <button
                  type="button"
                  aria-label={playerState.playing ? "Pause" : "Play"}
                  onClick={() => playerRef.current?.togglePlay()}
                  data-cursor="link"
                  className="h-8 w-8 rounded-full bg-white text-black hover:scale-105 flex items-center justify-center transition-transform"
                >
                  {playerState.playing ? (
                    <Pause size={14} className="fill-current" />
                  ) : (
                    <Play size={14} className="fill-current ml-0.5" />
                  )}
                </button>
                <button
                  type="button"
                  aria-label="Next cut"
                  onClick={() => go(active + 1)}
                  data-cursor="link"
                  className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                  <SkipForward size={14} />
                </button>
                <button
                  type="button"
                  aria-label={playerState.muted ? "Unmute" : "Mute"}
                  onClick={() => playerRef.current?.toggleMute()}
                  data-cursor="link"
                  className="ml-1 h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                  {playerState.muted ? (
                    <VolumeX size={14} />
                  ) : (
                    <Volume2 size={14} />
                  )}
                </button>
              </div>

              {/* Center Capsule Metadata Pills */}
              <div className="flex flex-wrap items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/85">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1">
                  <Film size={11} /> {current.vertical ? "9:16" : "16:9"}
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
                  ★ 4K UHD
                </span>
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1">
                  24 FPS
                </span>
                <span className="hidden sm:inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1">
                  {current.category}
                </span>
              </div>

              {/* Right Panel & Fullscreen Toggles */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPanelOpen((v) => !v)}
                  aria-label="Toggle breakdown card"
                  title="Toggle Edit Breakdown"
                  data-cursor="link"
                  className={`h-8 w-8 rounded-full flex items-center justify-center transition-colors ${
                    panelOpen
                      ? "bg-white text-black"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  <SlidersHorizontal size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => playerRef.current?.fullscreen()}
                  aria-label="Fullscreen"
                  title="Fullscreen"
                  data-cursor="link"
                  className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                  <Maximize size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
