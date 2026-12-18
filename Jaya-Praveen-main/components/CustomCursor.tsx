"use client";

import { useEffect, useRef, useState } from "react";

type CursorState = "default" | "link" | "project";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const visibleRef = useRef(false);
  const stateRef = useRef<CursorState>("default");
  const [state, setState] = useState<CursorState>("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFine) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let dotX = 0,
      dotY = 0,
      ringX = 0,
      ringY = 0;
    let targetX = 0,
      targetY = 0;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const target = e.target as HTMLElement | null;
      const projectCard = target?.closest("[data-cursor='project']");
      const interactive = target?.closest(
        "a, button, [role='button'], [data-cursor='link']"
      );

      const next: CursorState = projectCard
        ? "project"
        : interactive
          ? "link"
          : "default";
      if (stateRef.current !== next) {
        stateRef.current = next;
        setState(next);
      }
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    const loop = () => {
      dotX += (targetX - dotX) * 0.35;
      dotY += (targetY - dotY) * 0.35;
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;

      dot.style.transform = `translate3d(${dotX - 4}px, ${dotY - 4}px, 0)`;
      ring.style.transform = `translate3d(${ringX - 20}px, ${ringY - 20}px, 0)`;

      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove);
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      className="hidden md:block"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.3s ease" }}
      aria-hidden="true"
    >
      <div ref={dotRef} className="cc-dot" />
      <div
        ref={ringRef}
        className="cc-ring"
        style={{
          width: state === "project" ? 68 : state === "link" ? 52 : 40,
          height: state === "project" ? 68 : state === "link" ? 52 : 40,
          background:
            state === "project"
              ? "rgba(243,210,122,0.14)"
              : state === "link"
              ? "rgba(243,210,122,0.08)"
              : "transparent",
          borderColor:
            state === "default" ? "var(--border-strong)" : "var(--accent-bright)",
        }}
      >
        {state === "project" ? "PLAY" : ""}
      </div>
    </div>
  );
}
