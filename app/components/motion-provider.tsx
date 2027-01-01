import Lenis from "lenis";
import { motion } from "motion/react";
import { useEffect, useSyncExternalStore } from "react";
import { useLocation } from "react-router";
import {
  shouldEnableSmoothScroll,
  scrollToTarget,
} from "~/lib/motion-preferences";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(callback: () => void) {
  const preference = matchMedia(reducedMotionQuery);
  preference.addEventListener("change", callback);
  return () => preference.removeEventListener("change", callback);
}

function useMotionPreference() {
  return useSyncExternalStore(
    subscribeToMotionPreference,
    () => matchMedia(reducedMotionQuery).matches,
    () => false,
  );
}

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const reduceMotion = useMotionPreference();

  useEffect(() => {
    const reducedMotion = matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coarsePointer = matchMedia("(pointer: coarse)").matches;
    if (!shouldEnableSmoothScroll({ reducedMotion, coarsePointer })) return;
    const lenis = new Lenis({
      autoRaf: true,
      anchors: false,
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
    });
    document.documentElement.classList.add("lenis-enabled");
    return () => {
      document.documentElement.classList.remove("lenis-enabled");
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      const anchor = (
        event.target as Element | null
      )?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.getElementById(decodeURIComponent(href.slice(1)));
      if (!target) return;
      event.preventDefault();
      history.pushState(null, "", href);
      void scrollToTarget(target, {
        reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
      });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <motion.div
      key={location.pathname}
      initial={reduceMotion ? false : { y: 12 }}
      animate={{ y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
