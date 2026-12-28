import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function HeroGradient() {
  const [paused, setPaused] = useState(
    () =>
      typeof window !== "undefined" &&
      matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const root = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0.7, y: 0.45 });
  const current = useRef({ x: 0.7, y: 0.45 });
  const moved = useRef(false);

  useEffect(() => {
    if (paused) return;
    const onMove = (event: PointerEvent) => {
      target.current = {
        x: event.clientX / window.innerWidth,
        y: event.clientY / window.innerHeight,
      };
      moved.current = true;
    };
    const tick = () => {
      current.current = {
        x: current.current.x + (target.current.x - current.current.x) * 0.055,
        y: current.current.y + (target.current.y - current.current.y) * 0.055,
      };
      const dx = (current.current.x - 0.5) * 70;
      const dy = (current.current.y - 0.5) * 40;
      if (root.current)
        root.current.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px)`;
      if (grid.current && moved.current) {
        const mask = `radial-gradient(circle 180px at ${(current.current.x * 100).toFixed(1)}% ${(current.current.y * 100).toFixed(1)}%, black 0%, transparent 100%)`;
        grid.current.style.maskImage = mask;
        grid.current.style.setProperty("-webkit-mask-image", mask);
      }
      raf = requestAnimationFrame(tick);
    };
    let raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [paused]);

  return (
    <div className="hero-gradient" data-paused={paused}>
      <div ref={root} className="fluid-layer" aria-hidden="true" />
      <div ref={grid} className="enhanced-grid" aria-hidden="true" />
      <button
        type="button"
        className="ambient-toggle"
        onClick={() => setPaused((value) => !value)}
        aria-label={paused ? "Play ambient motion" : "Pause ambient motion"}
      >
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        <span>{paused ? "Play ambient motion" : "Pause ambient motion"}</span>
      </button>
    </div>
  );
}
