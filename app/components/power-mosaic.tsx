import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

export function PowerMosaic() {
  const root = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(pointerX, { stiffness: 180, damping: 24 });
  const y = useSpring(pointerY, { stiffness: 180, damping: 24 });
  const { scrollYProgress } = useScroll({
    target: root,
    offset: ["start end", "end start"],
  });
  const rotate = useTransform(scrollYProgress, [0, 1], [-3, 3]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.96]);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 18);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 18);
  };

  const reset = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={root}
      className="power-mosaic"
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      aria-hidden="true"
    >
      <motion.div
        className="power-mosaic-inner"
        style={reduceMotion ? undefined : { x, y, rotate, scale }}
      >
        <svg viewBox="0 0 640 640" fill="none">
          <defs>
            <pattern
              id="mosaic-grid"
              width="80"
              height="80"
              patternUnits="userSpaceOnUse"
            >
              <path d="M80 0H0V80" stroke="currentColor" strokeOpacity="0.22" />
            </pattern>
            <clipPath id="signal-clip">
              <path d="M172 119 321 70 469 155 514 321 442 493 286 552 132 458 94 286Z" />
            </clipPath>
          </defs>
          <rect width="640" height="640" fill="url(#mosaic-grid)" />
          <g clipPath="url(#signal-clip)">
            <rect
              x="80"
              y="60"
              width="460"
              height="510"
              fill="currentColor"
              fillOpacity="0.06"
            />
            <path
              d="M58 462 230 292 307 366 492 163 608 264"
              stroke="currentColor"
              strokeWidth="28"
            />
            <path
              d="M52 513 236 331 311 403 503 197 603 293"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              d="M116 147 513 537M70 228l357 355M208 61l367 367"
              stroke="currentColor"
              strokeWidth="2"
              strokeOpacity="0.45"
            />
          </g>
          <path
            d="M172 119 321 70 469 155 514 321 442 493 286 552 132 458 94 286Z"
            stroke="currentColor"
            strokeWidth="3"
          />
          <circle
            cx="320"
            cy="314"
            r="105"
            fill="var(--color-paper)"
            stroke="currentColor"
            strokeWidth="3"
          />
          <circle
            cx="320"
            cy="314"
            r="74"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="5 8"
          />
          <path
            d="M320 240v148M246 314h148M268 262l104 104M372 262 268 366"
            stroke="currentColor"
            strokeWidth="5"
          />
          <circle cx="320" cy="314" r="20" fill="currentColor" />
          <path
            d="M320 70v94M469 155l-74 77M514 321h-90M442 493l-70-85M286 552l16-102M132 458l92-66M94 286l101 15M172 119l68 92"
            stroke="currentColor"
            strokeWidth="2"
          />
          {[
            [321, 70],
            [469, 155],
            [514, 321],
            [442, 493],
            [286, 552],
            [132, 458],
            [94, 286],
            [172, 119],
          ].map(([cx, cy]) => (
            <rect
              key={`${cx}-${cy}`}
              x={cx - 9}
              y={cy - 9}
              width="18"
              height="18"
              fill="var(--color-paper)"
              stroke="currentColor"
              strokeWidth="3"
            />
          ))}
        </svg>
      </motion.div>
      <span className="mosaic-tile tile-a" />
      <span className="mosaic-tile tile-b" />
      <span className="mosaic-tile tile-c" />
      <span className="mosaic-caption font-mono">
        POWER / CAPITAL / EVIDENCE
      </span>
    </div>
  );
}
