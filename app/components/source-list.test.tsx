import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SourceList } from "./source-list";

describe("SourceList", () => {
  it("explains the evidence standard when Sanity returns no source array", () => {
    render(<SourceList sources={null} />);
    expect(
      screen.getByText(/No external sources are cited in this mandate/),
    ).toBeVisible();
  });
});
