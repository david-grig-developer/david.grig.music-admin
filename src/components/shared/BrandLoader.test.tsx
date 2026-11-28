import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import BrandLoader from "./BrandLoader";
describe("BrandLoader Component", () => {
  it("should render brand name logo text with correct content", () => {
    render(<BrandLoader />);
    const brandName = screen.getByText(/david grig/i);
    expect(brandName).toBeInTheDocument();
  });
  it("should display indeterminate linear progress bar element", () => {
    render(<BrandLoader />);
    const progressIndicator = screen.getByRole("progressbar");
    expect(progressIndicator).toBeInTheDocument();
  });
});
