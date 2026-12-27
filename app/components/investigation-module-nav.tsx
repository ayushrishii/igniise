import { useEffect, useState } from "react";

export function InvestigationModuleNav({
  modules,
}: {
  modules: readonly (readonly [string, string])[];
}) {
  const [active, setActive] = useState(modules[0]?.[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.15, 0.5] },
    );
    for (const [id] of modules) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [modules]);

  return (
    <nav className="module-nav" aria-label="Investigation modules">
      <div className="site-container">
        {modules.map(([id, label], index) => (
          <a
            href={`#${id}`}
            key={id}
            aria-current={active === id ? "location" : undefined}
          >
            <span>/0.{index + 1}</span>
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
