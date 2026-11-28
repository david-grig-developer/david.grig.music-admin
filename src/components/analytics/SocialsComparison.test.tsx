import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import SocialsComparison from "./SocialsComparison";
vi.mock("@mui/icons-material", () => ({
  Mouse: () => React.createElement("svg", { "data-testid": "MouseIcon" }),
}));
describe("SocialsComparison Component", () => {
  const mockSocials = [
    { id: "1", name: "Telegram", clicks: 5000 },
    { id: "2", name: "WhatsApp", clicks: 2500 },
  ];
  it("should return null when not loading and socials array is empty or missing", () => {
    const { container } = render(<SocialsComparison socials={[]} />);
    expect(container.firstChild).toBeNull();
  });
  it("should render table headers and titles with strict matching", () => {
    render(<SocialsComparison socials={mockSocials} />);
    expect(screen.getByText(/^social clicks comparison$/i)).toBeInTheDocument();
  });
  it("should correctly render rows with ranks, names, and formatted clicks", () => {
    render(<SocialsComparison socials={mockSocials} />);
    expect(screen.getByText(/^#1$/i)).toBeInTheDocument();
    expect(screen.getByText(/^telegram$/i)).toBeInTheDocument();
    expect(screen.getByText(/5[\s,.]?000/)).toBeInTheDocument();
    expect(screen.getByText(/^#2$/i)).toBeInTheDocument();
    expect(screen.getByText(/^whatsapp$/i)).toBeInTheDocument();
    expect(screen.getByText(/2[\s,.]?500/)).toBeInTheDocument();
  });
  it("should calculate and render valid share rate percentages and progress bar values", () => {
    render(<SocialsComparison socials={mockSocials} />);
    expect(screen.getByText(/100\s?%/)).toBeInTheDocument();
    expect(screen.getByText(/50\s?%/)).toBeInTheDocument();
    const progressBars = screen.getAllByRole("progressbar");
    expect(progressBars).toHaveLength(2);
    expect(progressBars[0]).toHaveAttribute("aria-valuenow", "100");
    expect(progressBars[1]).toHaveAttribute("aria-valuenow", "50");
  });
});
