import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import { clampCrabPosition } from "~/lib/crab-position";

const frames = [
  [
    "  _      _",
    " (_)    (_)",
    "/ | \\__/ | \\",
    "|  /    \\  |",
    "|_|  ^  ^  |_|",
    "  \\_(____)_/",
    " / |    | \\",
  ].join("\n"),
  [
    "  _      _",
    " (_)    (_)",
    "/ | \\__/ | \\",
    "|  /    \\  |",
    "|_|  >  >  |_|",
    "  \\_(____)_/",
    " / |    | \\",
  ].join("\n"),
];

export function CursorCrab() {
  const root = useRef<HTMLDivElement>(null);
  const previous = useRef({ x: 0, time: 0 });
  const enabled = useRef(false);
  const reducedMotion = useReducedMotion();
  const pointerX = useMotionValue(-120);
  const pointerY = useMotionValue(-120);
  const visible = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 115, damping: 20, mass: 0.85 });
  const y = useSpring(pointerY, { stiffness: 115, damping: 20, mass: 0.85 });
  const opacity = useSpring(visible, { stiffness: 180, damping: 24 });
  const [isVisible, setIsVisible] = useState(false);
  const [direction, setDirection] = useState(1);
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    enabled.current = !matchMedia("(pointer: coarse)").matches;
  }, []);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion || !enabled.current) return;
      const target = event.target as Element | null;
      if (
        target instanceof Element &&
        target.closest("form, input, textarea, select, button")
      ) {
        visible.set(0);
        setIsVisible(false);
        return;
      }
      const now = performance.now();
      const position = clampCrabPosition({
        x: event.clientX + 42,
        y: event.clientY + 36,
        width: window.innerWidth,
        height: window.innerHeight,
      });
      pointerX.set(position.x);
      pointerY.set(position.y);
      visible.set(1);
      setIsVisible(true);
      if (event.clientX < previous.current.x) setDirection(-1);
      else if (event.clientX > previous.current.x) setDirection(1);
      if (now - previous.current.time > 120)
        setFrame((value) => (value === 0 ? 1 : 0));
      previous.current = { x: event.clientX, time: now };
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [pointerX, pointerY, visible, reducedMotion]);

  return (
    <motion.div
      ref={root}
      className="cursor-crab"
      data-visible={isVisible}
      aria-hidden="true"
      style={{ x, y, opacity, scaleX: direction, pointerEvents: "none" }}
    >
      <pre>{frames[frame]}</pre>
    </motion.div>
  );
}
