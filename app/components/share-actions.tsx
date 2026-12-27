import { Check, Copy, Share2 } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

function legacyCopy(text: string) {
  const previousFocus = document.activeElement;
  const field = Object.assign(document.createElement("textarea"), {
    value: text,
  });
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } finally {
    field.remove();
    if (previousFocus instanceof HTMLElement)
      previousFocus.focus({ preventScroll: true });
  }
}

export function ShareActions({ url }: { url: string }) {
  const targetId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (!feedback) return;
    const timeout = window.setTimeout(() => setFeedback(""), 2000);
    return () => window.clearTimeout(timeout);
  }, [feedback]);

  useEffect(() => {
    const copy = async () => {
      const text = inputRef.current?.value || window.location.href;
      try {
        await navigator.clipboard.writeText(text);
        setFeedback("Copied");
      } catch {
        if (legacyCopy(text)) setFeedback("Copied");
        else setFeedback("Copy failed");
      }
    };
    if ("CommandEvent" in window) {
      const onCommand = (event: Event) => {
        if ((event as Event & { command?: string }).command === "--copy")
          void copy();
      };
      document.addEventListener("command", onCommand, true);
      return () => document.removeEventListener("command", onCommand, true);
    }
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest(`button[commandfor="${targetId}"]`)
      )
        void copy();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [targetId]);

  return (
    <div className="share-actions" aria-label="Share this article">
      <input
        ref={inputRef}
        id={targetId}
        className="share-target"
        value={url}
        readOnly
        tabIndex={-1}
        aria-hidden="true"
      />
      <button
        type="button"
        className="share-button"
        aria-label="Copy article link"
        {...({ command: "--copy", commandFor: targetId } as object)}
      >
        {feedback === "Copied" ? (
          <Check aria-hidden="true" />
        ) : (
          <Copy aria-hidden="true" />
        )}
        Copy link
      </button>
      <a
        className="share-button"
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Share2 aria-hidden="true" /> Share on LinkedIn
      </a>
      <span className="share-feedback" role="status">
        {feedback}
      </span>
    </div>
  );
}
