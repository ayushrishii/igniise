(() => {
  if (
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !matchMedia("(hover: hover)").matches
  )
    return;
  const interactive =
    'a, button, [role="button"], input, textarea, select, label, [data-interactive]';
  const target = { x: -100, y: -100 };
  const current = { x: -100, y: -100 };
  const root = document.createElement("div");
  root.className = "cursor-root";
  root.setAttribute("aria-hidden", "true");
  root.innerHTML = '<div class="cursor-ring"></div>';
  const glass = document.createElement("div");
  glass.className = "cursor-glass";
  glass.setAttribute("aria-hidden", "true");
  document.body.append(glass, root);

  const move = (event: PointerEvent) => {
    target.x = event.clientX;
    target.y = event.clientY;
    root.dataset.ready = "true";
    glass.dataset.ready = "true";
  };
  const over = (event: PointerEvent) => {
    if ((event.target as Element | null)?.closest(interactive)) {
      root.dataset.hovered = "true";
      glass.dataset.hovered = "true";
    }
  };
  const out = (event: PointerEvent) => {
    const nextInteractive =
      event.relatedTarget instanceof Element &&
      event.relatedTarget.closest(interactive);
    if (
      (event.target as Element | null)?.closest(interactive) &&
      !nextInteractive
    ) {
      root.dataset.hovered = "false";
      glass.dataset.hovered = "false";
    }
  };
  const tick = () => {
    current.x += (target.x - current.x) * 0.16;
    current.y += (target.y - current.y) * 0.16;
    root.style.transform = `translate(${current.x}px, ${current.y}px)`;
    glass.style.transform = `translate(${current.x}px, ${current.y}px)`;
    requestAnimationFrame(tick);
  };
  document.addEventListener("pointermove", move, { passive: true });
  document.addEventListener("pointerover", over);
  document.addEventListener("pointerout", out);
  window.addEventListener("pointerdown", () => {
    root.dataset.clicked = "true";
  });
  window.addEventListener("pointerup", () => {
    root.dataset.clicked = "false";
  });
  document.documentElement.addEventListener("pointerleave", () => {
    root.dataset.offscreen = "true";
    glass.dataset.offscreen = "true";
  });
  document.documentElement.addEventListener("pointerenter", () => {
    root.dataset.offscreen = "false";
    glass.dataset.offscreen = "false";
  });
  requestAnimationFrame(tick);
})();
