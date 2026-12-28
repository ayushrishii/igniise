import { useEffect, useRef, useState } from "react";
import { createOrbGeometry } from "~/lib/logo-orb/geometry";
import { themedOrbPalette } from "~/lib/logo-orb/palette";
import {
  createOrbController,
  type OrbController,
} from "~/lib/logo-orb/physics";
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
  const controllerRef = useRef<OrbController | null>(null);
  const pausedRef = useRef(paused);
  const [fallback, setFallback] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    let renderer: OrbRenderer | null = null;
    let controller: OrbController | null = null;
    let observer: ResizeObserver | undefined;
    let visibilityObserver: IntersectionObserver | undefined;
    const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionPreferenceChange = () =>
      controller?.setReducedMotion(motionPreference.matches);
    const onThemeChange = () => {
      if (root.current) {
        renderer?.setPalette(themedOrbPalette(root.current, tone));
        controller?.resize();
      }
    };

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
        setFallback(false);
        setReady(false);
        renderer = createOrbRenderer(element, geometry, tone);
        if (!renderer) {
          setFallback(true);
          return;
        }
        onThemeChange();
        document.addEventListener("themechange", onThemeChange);
        controller = createOrbController(element, renderer, {
          paused: pausedRef.current,
          reducedMotion: motionPreference.matches,
        });
        controllerRef.current = controller;
        controller.start();
        observer = new ResizeObserver(() => controller?.resize());
        observer.observe(root.current);
        visibilityObserver = new IntersectionObserver(
          ([entry]) => controller?.setVisible(entry?.isIntersecting ?? true),
          { rootMargin: "200px" },
        );
        visibilityObserver.observe(root.current);
        motionPreference.addEventListener("change", onMotionPreferenceChange);
        setReady(true);
      } catch {
        if (active) setFallback(true);
      }
    };

    void initialize();
    return () => {
      active = false;
      observer?.disconnect();
      visibilityObserver?.disconnect();
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
      document.removeEventListener("themechange", onThemeChange);
      controller?.dispose();
      controllerRef.current = null;
      renderer?.dispose();
    };
  }, [logoAspectFix, logoColorSource, logoScale, logoSvgRaw, tone]);

  useEffect(() => {
    pausedRef.current = paused;
    controllerRef.current?.setPaused(paused);
  }, [paused]);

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
          tabIndex={0}
          aria-label="Interactive igniise monogram particle orb. Drag to rotate, click for a ripple, or use arrow keys and Space."
        />
      )}
    </div>
  );
}
