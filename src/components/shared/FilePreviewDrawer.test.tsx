import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import "@testing-library/jest-dom";
import FilePreviewDrawer from "./FilePreviewDrawer";

vi.mock("./FilePreview", () => ({
  default: ({ serverFileUrl, type }: any) => (
    <div
      data-testid="MockFilePreview"
      data-url={serverFileUrl}
      data-type={type}
    />
  ),
}));

vi.mock("@mui/x-data-grid", () => ({
  GridCloseIcon: () =>
    React.createElement("svg", { "data-testid": "GridCloseIcon" }),
}));

describe("FilePreviewDrawer Component", () => {
  const mockOnClose = vi.fn();

  const mockFilePayload = {
    name: "summer_track.mp3",
    url: "https://storage.com",
    fileType: "audio" as const,
    type: "audio/mpeg",
    size: 2048576,
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should stay hidden and render no container structure when filePreview is null", () => {
    render(<FilePreviewDrawer filePreview={null} onClose={mockOnClose} />);
    expect(screen.queryByText(/preview/i)).not.toBeInTheDocument();
    expect(screen.queryByTestId("MockFilePreview")).not.toBeInTheDocument();
  });

  it("should render metadata, title, size metrics and child preview when file payload exists", () => {
    render(
      <FilePreviewDrawer filePreview={mockFilePayload} onClose={mockOnClose} />,
    );
    expect(screen.getByText("audio preview")).toBeInTheDocument();
    expect(screen.getByText("summer_track.mp3")).toBeInTheDocument();
    expect(screen.getByText("audio/mpeg")).toBeInTheDocument();
    expect(screen.getByText("2.0 MB")).toBeInTheDocument();

    const childPreview = screen.getByTestId("MockFilePreview");
    expect(childPreview).toBeInTheDocument();
    expect(childPreview).toHaveAttribute("data-type", "audio");
  });

  it("should trigger external onClose callback handler when close icon button is clicked", () => {
    render(
      <FilePreviewDrawer filePreview={mockFilePayload} onClose={mockOnClose} />,
    );
    const closeIcon = screen.getByTestId("GridCloseIcon");
    const closeButton = closeIcon.closest("button");
    expect(closeButton).toBeInTheDocument();
    fireEvent.click(closeButton!);
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
});
