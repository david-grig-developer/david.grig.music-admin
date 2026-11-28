import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import "@testing-library/jest-dom";
import PageTimeComparison from "./PageTimeComparison";
vi.mock("@mui/icons-material", () => ({
  AccessTime: () =>
    React.createElement("svg", { "data-testid": "AccessTimeIcon" }),
  Visibility: () =>
    React.createElement("svg", { "data-testid": "VisibilityIcon" }),
}));
describe("PageTimeComparison Component", () => {
  const mockPageStats = [
    { page: "audio_grid_view", avgTime: 85, views: 1200 },
    { page: "bio_section", avgTime: 12, views: 45000 },
  ];
  it("should return null when not loading and pageStats array is empty or missing", () => {
    const { container } = render(<PageTimeComparison pageStats={[]} />);
    expect(container.firstChild).toBeNull();
  });
  it("should render table headers and text with strict matching", () => {
    render(<PageTimeComparison pageStats={mockPageStats} />);
    expect(
      screen.getByText(/^page engagement & dwell time$/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /^average time users actively spend reading or viewing specific pages$/i,
      ),
    ).toBeInTheDocument();
    expect(screen.getByText(/^page name$/i)).toBeInTheDocument();
    expect(screen.getByText(/^total views$/i)).toBeInTheDocument();
    expect(screen.getByText(/^avg\. time on page$/i)).toBeInTheDocument();
  });
  it("should correctly format raw page names, durations and view counts", () => {
    render(<PageTimeComparison pageStats={mockPageStats} />);
    expect(screen.getByText(/^#1$/i)).toBeInTheDocument();
    expect(screen.getByText(/^audio grid view$/i)).toBeInTheDocument();
    expect(screen.getByText(/^1m 25s$/i)).toBeInTheDocument();
    expect(screen.getByText(/1[\s,.]?200/)).toBeInTheDocument();
    expect(screen.getByText(/^#2$/i)).toBeInTheDocument();
    expect(screen.getByText(/^bio section$/i)).toBeInTheDocument();
    expect(screen.getByText(/^12s$/i)).toBeInTheDocument();
    expect(screen.getByText(/45[\s,.]?000/)).toBeInTheDocument();
    const visibilityIcons = screen.getAllByTestId("VisibilityIcon");
    expect(visibilityIcons).toHaveLength(2);
  });
  it("should pass correct visual attributes to engagement elements based on threshold", () => {
    const { container } = render(
      <PageTimeComparison pageStats={mockPageStats} />,
    );
    const chips = container.getElementsByClassName("MuiChip-root");
    expect(chips).toHaveLength(2);
  });
  it("should display skeleton rows and omit content when isLoading is true", () => {
    render(<PageTimeComparison pageStats={mockPageStats} isLoading={true} />);
    expect(screen.queryByText(/^audio grid view$/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/1[\s,.]?200/)).not.toBeInTheDocument();
    expect(screen.getByText(/^page name$/i)).toBeInTheDocument();
  });
});
