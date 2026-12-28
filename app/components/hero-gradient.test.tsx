import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { HeroGradient } from "./hero-gradient";

function Harness() {
  const [paused, setPaused] = useState(false);
  return (
    <>
      <HeroGradient paused={paused} onPausedChange={setPaused} />
      <output data-testid="ambient-state">{String(paused)}</output>
    </>
  );
}

describe("HeroGradient", () => {
  it("shares ambient pause state with the parent", () => {
    const { container } = render(<Harness />);
    fireEvent.click(
      screen.getByRole("button", { name: "Pause ambient motion" }),
    );
    expect(container.firstElementChild).toHaveAttribute("data-paused", "true");
    expect(screen.getByTestId("ambient-state")).toHaveTextContent("true");
    fireEvent.click(
      screen.getByRole("button", { name: "Play ambient motion" }),
    );
    expect(container.firstElementChild).toHaveAttribute("data-paused", "false");
    expect(screen.getByTestId("ambient-state")).toHaveTextContent("false");
  });
});
