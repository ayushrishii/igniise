import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroGradient } from "./hero-gradient";

describe("HeroGradient", () => {
  it("allows ambient motion to be paused and resumed", () => {
    const { container } = render(<HeroGradient />);
    fireEvent.click(
      screen.getByRole("button", { name: "Pause ambient motion" }),
    );
    expect(container.firstElementChild).toHaveAttribute("data-paused", "true");
    fireEvent.click(
      screen.getByRole("button", { name: "Play ambient motion" }),
    );
    expect(container.firstElementChild).toHaveAttribute("data-paused", "false");
  });
});
