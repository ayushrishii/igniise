import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BrandMark } from "./brand-mark";

describe("BrandMark", () => {
  it("uses the supplied igniise monogram on a contrasting field", () => {
    const { container } = render(<BrandMark />);
    expect(container.querySelector("img")).toHaveAttribute(
      "src",
      "/assets/brand/logo-icon.svg",
    );
    expect(container.querySelector(".brand-symbol")).toBeInTheDocument();
  });
});
