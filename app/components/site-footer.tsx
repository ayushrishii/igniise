import { Link } from "react-router";
import { BrandMark } from "./brand-mark";

export function SiteFooter() {
  return (
    <footer className="site-footer border-t">
      <div className="site-container grid gap-12 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-5">
          <Link
            to="/"
            className="inline-flex items-center gap-3 text-xl font-medium tracking-[-0.04em]"
          >
            <BrandMark className="size-8 text-cobalt" />
            igniise.
          </Link>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">
            An open investment office studying how private capital finances the
            physical economy.
          </p>
        </div>
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm md:col-span-4"
        >
          <Link className="footer-link" to="/research">
            Research
          </Link>
          <Link className="footer-link" to="/investigations">
            Investigations
          </Link>
          <Link className="footer-link" to="/sovereign-builder">
            Sovereign Builder
          </Link>
          <Link className="footer-link" to="/about">
            About
          </Link>
          <Link className="footer-link" to="/participate">
            Participate
          </Link>
          <Link className="footer-link" to="/subscribe">
            Subscribe
          </Link>
        </nav>
        <div className="flex flex-col gap-3 text-sm text-muted md:col-span-3">
          <Link className="footer-link" to="/editorial-policy">
            Editorial policy
          </Link>
          <Link className="footer-link" to="/corrections">
            Corrections
          </Link>
          <Link className="footer-link" to="/privacy">
            Privacy
          </Link>
          <a className="footer-link" href="https://ayushrishi.substack.com">
            Substack
          </a>
          <span className="mt-4 font-mono text-xs">
            Independent research · Not investment advice
          </span>
        </div>
      </div>
    </footer>
  );
}
