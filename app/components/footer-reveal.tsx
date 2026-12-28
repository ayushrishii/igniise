import { useEffect, useRef } from "react";
import { Link } from "react-router";

const BANNER_HEIGHT = 300;
const RISE = 60;

export function FooterReveal() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const update = () => {
      if (window.innerWidth < 1024 || reduced) {
        element.style.transform = "";
        return;
      }
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.max(
        0,
        Math.min(
          1,
          (window.scrollY - (maxScroll - BANNER_HEIGHT)) / BANNER_HEIGHT,
        ),
      );
      element.style.transform = `translateY(${RISE * (1 - progress)}px)`;
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section ref={section} className="footer-reveal" aria-label="igniise">
      <Link
        to="/"
        className="footer-reveal-link"
        aria-label="Back to top"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "instant"
              : "smooth",
          })
        }
      >
        <span className="footer-reveal-mark">
          <img src="/assets/brand/logo-icon.svg" alt="" aria-hidden="true" />
        </span>
        <span className="footer-reveal-word">igniise</span>
      </Link>
    </section>
  );
}
