let scrollOperation = 0;

export function shouldEnableSmoothScroll({
  reducedMotion,
  coarsePointer,
}: {
  reducedMotion: boolean;
  coarsePointer: boolean;
}) {
  return !reducedMotion && !coarsePointer;
}

function scrollIntoViewAsync(
  target: HTMLElement,
  options: ScrollIntoViewOptions,
) {
  const result = target.scrollIntoView(options) as unknown;
  if (result instanceof Promise) return result;
  return new Promise<void>((resolve) => {
    let timeoutId: ReturnType<typeof setTimeout>;
    const finish = () => {
      clearTimeout(timeoutId);
      window.removeEventListener("scrollend", finish);
      window.removeEventListener("scroll", onScroll);
      resolve();
    };
    const onScroll = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(finish, 100);
    };
    window.addEventListener("scrollend", finish, { once: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    timeoutId = setTimeout(finish, 100);
  });
}

export async function scrollToTarget(
  target: HTMLElement,
  { reducedMotion }: { reducedMotion: boolean },
) {
  const operation = ++scrollOperation;
  await scrollIntoViewAsync(target, {
    behavior: reducedMotion ? "instant" : "smooth",
    block: "start",
  });
  if (operation !== scrollOperation) return;
  const heading = target.matches("h1, h2, h3")
    ? target
    : target.querySelector<HTMLElement>("h1, h2, h3");
  if (heading) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
}
