import { useEffect, useRef, useState } from "react";
import { createOrbGeometry } from "~/lib/logo-orb/geometry";
import { createOrbRenderer, type OrbRenderer } from "~/lib/logo-orb/renderer";
import type { LogoColorSource, OrbTone } from "~/lib/logo-orb/types";

interface LogoOrbHeroProps {
  logoSvgRaw: string;
  logoScale?: number;
  logoAspectFix?: boolean;
  tone?: OrbTone;
  logoColorSource?: LogoColorSource;
  paused?: boolean;
}

export function LogoOrbHero({
  logoSvgRaw,
  logoScale = 0.59,
  logoAspectFix = true,
  tone = "gold",
  logoColorSource = "uniform",
  paused = false,
}: LogoOrbHeroProps) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    let renderer: OrbRenderer | null = null;
    let observer: ResizeObserver | undefined;
    setFallback(false);
    setReady(false);

    const initialize = async () => {
      if (!root.current || !canvas.current) return;
      const element = canvas.current;
      try {
        const geometry = await createOrbGeometry(logoSvgRaw, {
          logoScale,
          logoAspectFix,
          logoColorSource,
        });
        if (!active) return;
        renderer = createOrbRenderer(element, geometry, tone);
        if (!renderer) {
          setFallback(true);
          return;
        }
        const render = () => {
          if (!renderer || !root.current) return;
          const bounds = root.current.getBoundingClientRect();
          renderer.resize(bounds.width, bounds.height, window.devicePixelRatio || 1);
          renderer.render({
            time: 0,
            size: [bounds.width, bounds.height],
            center: [0.53, 0.47],
            rotation: [0, 0.12],
            pointer: [0, 0, 0],
            enter: [1, 1],
            impacts: [],
            bursts: [],
            pulse: 0,
            debris: false,
          });
        };
        render();
        observer = new ResizeObserver(render);
        observer.observe(root.current);
        setReady(true);
      } catch {
        if (active) setFallback(true);
      }
    };

    void initialize();
    return () => {
      active = false;
      observer?.disconnect();
      renderer?.dispose();
    };
  }, [logoAspectFix, logoColorSource, logoScale, logoSvgRaw, tone]);

  return (
    <div
      ref={root}
      className="logo-orb-hero"
      data-paused={paused}
      data-ready={ready}
    >
      {fallback ? (
        <img
          className="logo-orb-fallback"
          src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(logoSvgRaw)}`}
          alt="igniise monogram"
        />
      ) : (
        <canvas
          ref={canvas}
          className="logo-orb-canvas"
          role="img"
          aria-label="Interactive igniise monogram particle orb"
        />
      )}
    </div>
  );
}
