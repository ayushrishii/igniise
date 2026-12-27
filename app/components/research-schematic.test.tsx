import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ResearchSchematic } from "./research-schematic";

describe("ResearchSchematic", () => {
  it("presents the investigation structure as accessible ASCII research", () => {
    render(<ResearchSchematic />);
    expect(
      screen.getByLabelText("Investigation 001 research schematic"),
    ).toBeVisible();
    for (const label of [
      "POWER",
      "MANDATE",
      "C-001",
      "C-002",
      "C-003",
      "VERDICT",
    ]) {
      expect(screen.getByText(new RegExp(label))).toBeVisible();
    }
  });
});
