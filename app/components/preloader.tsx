import { createTimeline, set } from "animejs";
import { useEffect, useId, useRef, useState } from "react";
import { LogoPaths } from "./logo-paths";

function shouldSkip() {
  if (typeof window === "undefined") return true;
  try {
    if (sessionStorage.getItem("igniise_preloader_shown")) return true;
  } catch {
    void 0;
  }
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Preloader() {
  const [done, setDone] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const strokes = useRef<SVGGElement>(null);
  const clip = useRef<SVGRectElement>(null);
  const clipId = useId();

  useEffect(() => {
    if (shouldSkip()) {
      queueMicrotask(() => setDone(true));
      return;
    }
    if (!panel.current || !strokes.current || !clip.current) return;
    document.documentElement.setAttribute("data-preloading", "");
    const paths = Array.from(strokes.current.querySelectorAll("path"));
    for (const path of paths) {
      const length = path.getTotalLength();
      set(path, { strokeDasharray: length, strokeDashoffset: length });
    }
    set(clip.current, { y: 128 });
    const timeline = createTimeline();
    timeline.add(paths, {
      strokeDashoffset: 0,
      duration: 1800,
      ease: "sine.inOut",
      stagger: 100,
    });
    timeline.add(
      clip.current,
      { y: 0, duration: 1200, ease: "expo.out" },
      1500,
    );
    timeline.add({ duration: 700 });
    timeline.add(panel.current, {
      y: "-100%",
      duration: 900,
      ease: "power3.out",
      onStart: () =>
        document.dispatchEvent(new CustomEvent("preloader:lifting")),
      onComplete: () => {
        document.documentElement.removeAttribute("data-preloading");
        try {
          sessionStorage.setItem("igniise_preloader_shown", "1");
        } catch {
          void 0;
        }
        setDone(true);
      },
    });
    return () => {
      timeline.pause();
      document.documentElement.removeAttribute("data-preloading");
    };
  }, []);

  if (done) return null;
  return (
    <div ref={panel} className="preloader" role="status" aria-live="polite">
      <span className="sr-only">Loading igniise</span>
      <svg
        viewBox="0 0 256 128"
        className="preloader-logo"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <clipPath id={clipId}>
            <rect ref={clip} x="0" y="128" width="256" height="128" />
          </clipPath>
        </defs>
        <g ref={strokes}>
          <LogoPaths />
        </g>
        <g clipPath={`url(#${clipId})`}>
          <LogoPaths filled />
        </g>
      </svg>
    </div>
  );
}
