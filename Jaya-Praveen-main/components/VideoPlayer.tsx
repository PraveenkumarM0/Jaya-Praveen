"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react";

type Cmd = "playVideo" | "pauseVideo" | "mute" | "unMute";

export interface VideoPlayerHandle {
  togglePlay: () => void;
  toggleMute: () => void;
  fullscreen: () => void;
}

interface VideoPlayerProps {
  id: string;
  title: string;
  vertical?: boolean;
  active?: boolean;
  studioMode?: boolean;
  onStateChange?: (state: {
    playing: boolean;
    muted: boolean;
    progress: number;
  }) => void;
}

/** Hover-to-play video screen (muted preview). Tap toggles play on touch devices. */
const VideoPlayer = forwardRef<VideoPlayerHandle, VideoPlayerProps>(
  function VideoPlayer(
    { id, title, vertical = false, active = true, studioMode = false, onStateChange },
    ref
  ) {
    const wrap = useRef<HTMLDivElement>(null);
    const frame = useRef<HTMLIFrameElement>(null);
    const ready = useRef(false);
    const wantPlay = useRef(false);
    const [playing, setPlaying] = useState(false);
    const [muted, setMuted] = useState(true);
    const [progress, setProgress] = useState(0);
    const [started, setStarted] = useState(false);
    const [mounted, setMounted] = useState(active);
    if (active && !mounted) setMounted(true);

    const send = useCallback((func: Cmd) => {
      frame.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func, args: [] }),
        "*"
      );
    }, []);

    const play = useCallback(() => {
      wantPlay.current = true;
      setPlaying(true);
      setStarted(true);
      if (ready.current) send("playVideo");
    }, [send]);

    const pause = useCallback(() => {
      wantPlay.current = false;
      setPlaying(false);
      if (ready.current) send("pauseVideo");
    }, [send]);

    const toggleMute = useCallback(() => {
      setMuted((prev) => {
        send(prev ? "unMute" : "mute");
        return !prev;
      });
    }, [send]);

    const fullscreen = useCallback(() => {
      wrap.current?.requestFullscreen?.();
    }, []);

    useImperativeHandle(
      ref,
      () => ({
        togglePlay: () => (playing ? pause() : play()),
        toggleMute,
        fullscreen,
      }),
      [playing, play, pause, toggleMute, fullscreen]
    );

    useEffect(() => {
      onStateChange?.({ playing, muted, progress });
    }, [playing, muted, progress, onStateChange]);

    // Listen to the player: ready state + current time for the progress bar.
    useEffect(() => {
      const onMsg = (e: MessageEvent) => {
        if (
          e.source !== frame.current?.contentWindow ||
          typeof e.data !== "string"
        )
          return;
        let d: {
          event?: string;
          info?: { currentTime?: number; duration?: number };
        };
        try {
          d = JSON.parse(e.data);
        } catch {
          return;
        }
        if (d.event === "onReady") {
          ready.current = true;
          send("mute");
          if (wantPlay.current) send("playVideo");
        }
        if (
          d.event === "infoDelivery" &&
          d.info?.currentTime &&
          d.info.duration
        ) {
          setProgress((d.info.currentTime / d.info.duration) * 100);
        }
      };
      window.addEventListener("message", onMsg);
      return () => window.removeEventListener("message", onMsg);
    }, [send]);

    const onLoad = () => {
      frame.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "listening", id: 1 }),
        "*"
      );
    };

    // Pause when the slider moves on to another card.
    if (!active && playing) setPlaying(false);
    useEffect(() => {
      if (!active) {
        wantPlay.current = false;
        if (ready.current) send("pauseVideo");
      }
    }, [active, send]);

    return (
      <div
        ref={wrap}
        className="video-frame group select-none"
        style={
          studioMode
            ? {
                width: "100%",
                height: "100%",
                aspectRatio: "auto",
                borderRadius: 0,
              }
            : {
                aspectRatio: vertical ? "9 / 16" : "16 / 9",
                borderRadius: vertical ? "1.25rem" : "1rem",
              }
        }
        onPointerEnter={(e) => e.pointerType === "mouse" && active && play()}
        onPointerLeave={(e) => e.pointerType === "mouse" && pause()}
        data-cursor="project"
      >
        {mounted && (
          <iframe
            ref={frame}
            onLoad={onLoad}
            loading="lazy"
            title={title}
            src={`https://www.youtube-nocookie.com/embed/${id}?enablejsapi=1&controls=0&mute=1&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&loop=1&playlist=${id}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            className="pointer-events-none"
          />
        )}

        {/* Poster covers the player until it plays, so no YouTube UI shows */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            playing && started ? "opacity-0" : "opacity-100"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            className={`h-full w-full object-cover ${
              vertical ? "" : "scale-[1.35]"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/35" />
        </div>

        {/* Click layer: tap = play/pause (touch), click = sound (mouse) */}
        <button
          type="button"
          aria-label={playing ? `Pause ${title}` : `Play ${title}`}
          onClick={(e) => {
            if ((e.nativeEvent as PointerEvent).pointerType === "mouse")
              toggleMute();
            else if (playing) pause();
            else play();
          }}
          className="absolute inset-0 z-10"
        />

        {/* Standalone Chrome (hidden in studioMode because Work renders the outer workstation HUD) */}
        {!studioMode && (
          <>
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 py-3 bg-gradient-to-b from-black/70 to-transparent">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
              </div>
              <span className="eyebrow flex items-center gap-2">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    playing ? "bg-red-500 animate-pulse" : "bg-white/50"
                  }`}
                />
                {playing ? "Playing" : "Preview"}
              </span>
            </div>

            <div
              className={`pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 transition-opacity duration-300 ${
                playing ? "opacity-0" : "opacity-100"
              }`}
            >
              <span className="relative h-16 w-16 md:h-20 md:w-20 rounded-full bg-black/55 border border-white/70 flex items-center justify-center backdrop-blur-sm">
                <span className="absolute inset-0 rounded-full border border-white/60 animate-ping" />
                <Play size={26} className="text-white fill-current ml-1" />
              </span>
              <span className="eyebrow bg-black/50 rounded-full px-3 py-1">
                <span className="hidden [@media(hover:hover)]:inline">
                  Hover to play
                </span>
                <span className="[@media(hover:hover)]:hidden">Tap to play</span>
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 z-20 px-4 pb-3 pt-8 bg-gradient-to-t from-black/85 to-transparent">
              <div className="pointer-events-none h-1 w-full rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-white to-white transition-[width] duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-white">
                <button
                  type="button"
                  aria-label={playing ? "Pause" : "Play"}
                  onClick={() => (playing ? pause() : play())}
                  className="p-2 -m-2 hover:text-white"
                >
                  {playing ? (
                    <Pause size={18} className="fill-current" />
                  ) : (
                    <Play size={18} className="fill-current" />
                  )}
                </button>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    aria-label={muted ? "Unmute" : "Mute"}
                    onClick={toggleMute}
                    className="p-2 -m-2 hover:text-white"
                  >
                    {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                  </button>
                  <button
                    type="button"
                    aria-label="Fullscreen"
                    onClick={fullscreen}
                    className="p-2 -m-2 hover:text-white"
                  >
                    <Maximize size={17} />
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    );
  }
);

export default VideoPlayer;
