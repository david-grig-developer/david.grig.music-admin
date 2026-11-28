import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import "@testing-library/jest-dom";
import AudiosComparison from "./AudiosComparison";
vi.mock("@mui/icons-material", () => ({
  PlayArrow: () =>
    React.createElement("svg", { "data-testid": "PlayArrowIcon" }),
}));
describe("AudiosComparison", () => {
  const mockAudios = [
    { id: "1", title: "Audio Track 1", plays: 1500, retention: 75 },
    { id: "2", title: "Audio Track 2", plays: 800, retention: 40 },
  ];
  it("should return null when not loading and audios array is empty or missing", () => {
    const { container } = render(<AudiosComparison audios={[]} />);
    expect(container.firstChild).toBeNull();
  });
  it("should render table headers and titles with strict matching", () => {
    render(<AudiosComparison audios={mockAudios} />);
    expect(
      screen.getByText(/^audio performance & comparison$/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/^audio details$/i)).toBeInTheDocument();
    expect(screen.getByText(/^total plays$/i)).toBeInTheDocument();
  });
  it("should correctly map and render audio statistics", () => {
    render(<AudiosComparison audios={mockAudios} />);
    expect(screen.getByText(/^#1$/i)).toBeInTheDocument();
    expect(screen.getByText(/^audio track 1$/i)).toBeInTheDocument();
    expect(screen.getByText(/1[\s,.]?500/)).toBeInTheDocument();
    expect(screen.getByText(/^75%$/i)).toBeInTheDocument();
    expect(screen.getByText(/^#2$/i)).toBeInTheDocument();
    expect(screen.getByText(/^audio track 2$/i)).toBeInTheDocument();
    expect(screen.getByText(/^800$/i)).toBeInTheDocument();
    expect(screen.getByText(/^40%$/i)).toBeInTheDocument();
    const playIcons = screen.getAllByTestId("PlayArrowIcon");
    expect(playIcons).toHaveLength(2);
  });
  it("should display skeleton rows and omit content when isLoading is true", () => {
    render(<AudiosComparison audios={mockAudios} isLoading={true} />);
    expect(screen.queryByText(/^audio track 1$/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/1[\s,.]?500/)).not.toBeInTheDocument();
    expect(screen.getByText(/^audio details$/i)).toBeInTheDocument();
  });
});
