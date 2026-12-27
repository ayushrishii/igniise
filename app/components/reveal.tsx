import { useEffect, useRef } from "react";

export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    if (
      CSS.supports("(animation-timeline: view()) and (animation-range: entry)")
    )
      return;
    if (typeof IntersectionObserver === "undefined") return;

    element.setAttribute("data-reveal-state", "pending");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target !== element) continue;
          element.setAttribute(
            "data-reveal-state",
            entry.isIntersecting ? "entered" : "exited",
          );
        }
      },
      { threshold: [0, 0.15, 0.5, 1] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
