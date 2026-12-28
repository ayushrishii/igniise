import { useEffect, useRef } from "react";
import { Link, NavLink } from "react-router";
import { BrandMark } from "./brand-mark";
import { ThemeToggle } from "./theme-toggle";

const navigation = [
  { label: "Research", to: "/research" },
  { label: "Investigations", to: "/investigations" },
  { label: "Sovereign Builder", to: "/sovereign-builder" },
  { label: "About", to: "/about" },
];

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu || typeof ResizeObserver === "undefined")
      return;

    let cancelled = false;
    let wasWide: boolean | undefined;
    let previousWidth = 0;
    const sync = () => {
      if (cancelled) return;
      const width = inner.clientWidth;
      if (wasWide === false && width <= previousWidth) return;
      previousWidth = width;
      const wasOpen = menu.matches(":popover-open");
      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      const wide = inner.scrollWidth <= width;
      wasWide = wide;
      header.classList.toggle("is-wide", wide);
      if (wide) {
        menu.removeAttribute("popover");
      } else {
        if (!menu.hasAttribute("popover")) menu.setAttribute("popover", "auto");
        if (wasOpen) menu.showPopover();
      }
      requestAnimationFrame(() => header.classList.remove("is-measuring"));
    };

    const observer = new ResizeObserver(sync);
    observer.observe(inner);
    observer.observe(menu);

    if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
      void import("@oddbird/popover-polyfill").then(sync);
    } else {
      sync();
    }

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <header ref={headerRef} className="site-header">
      <div ref={innerRef} className="header-inner">
        <Link to="/" aria-label="igniise home" className="site-logo">
          <BrandMark className="size-8" />
          <span>igniise.</span>
        </Link>
        <ThemeToggle />
        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            aria-controls="site-menu"
            {...({
              popoverTarget: "site-menu",
              popoverTargetAction: "toggle",
            } as object)}
          >
            <span>Menu</span>
            <span className="menu-glyph" aria-hidden="true" />
          </button>
          <ul
            id="site-menu"
            ref={menuRef}
            className="site-menu"
            {...({ popover: "auto" } as object)}
          >
            {navigation.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className="nav-link">
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink to="/subscribe" className="nav-link nav-subscribe">
                Subscribe
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
