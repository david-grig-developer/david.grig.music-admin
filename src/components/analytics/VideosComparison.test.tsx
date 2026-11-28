import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import VideosComparison from "./VideosComparison";
vi.mock("@mui/icons-material", () => ({
  PlayArrow: () =>
    React.createElement("svg", { "data-testid": "PlayArrowIcon" }),
}));
describe("VideosComparison Component", () => {
  const mockVideos = [
    { id: "v1", title: "Promo Video", plays: 25000, retention: 80 },
    { id: "v2", title: "Tutorial Video", plays: 1200, retention: 45 },
  ];
  it("should return null when not loading and videos array is empty or missing", () => {
    const { container } = render(
      <VideosComparison videos={[]} isLoading={false} />,
    );
    expect(container.firstChild).toBeNull();
  });
  it("should render table headers and titles with strict matching", () => {
    render(<VideosComparison videos={mockVideos} isLoading={false} />);
    expect(
      screen.getByText(/^video performance & comparison$/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/^video details$/i)).toBeInTheDocument();
  });
  it("should correctly render rows with ranks, titles, and formatted play counts", () => {
    render(<VideosComparison videos={mockVideos} isLoading={false} />);
    expect(screen.getByText(/^#1$/)).toBeInTheDocument();
    expect(screen.getByText(/^Promo Video$/)).toBeInTheDocument();
    expect(screen.getByText(/25[\s,.]?000/)).toBeInTheDocument();
    expect(screen.getByText(/^#2$/)).toBeInTheDocument();
    expect(screen.getByText(/^Tutorial Video$/)).toBeInTheDocument();
    expect(screen.getByText(/1[\s,.]?200/)).toBeInTheDocument();
    const playIcons = screen.getAllByTestId("PlayArrowIcon");
    expect(playIcons).toHaveLength(2);
  });
  it("should calculate and render valid retention percentages and progress bar values", () => {
    render(<VideosComparison videos={mockVideos} isLoading={false} />);
    const progressBars = screen.getAllByRole("progressbar");
    expect(progressBars).toHaveLength(2);
    expect(progressBars[0]).toHaveAttribute("aria-valuenow", "80");
    expect(progressBars[1]).toHaveAttribute("aria-valuenow", "45");
  });
  it("should display skeleton rows and omit content when isLoading is true", () => {
    render(<VideosComparison videos={mockVideos} isLoading={true} />);
    expect(screen.queryByText(/^Promo Video$/)).not.toBeInTheDocument();
    expect(screen.getByText(/^video details$/i)).toBeInTheDocument();
  });
});
