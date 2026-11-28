import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import "@testing-library/jest-dom";
import DeleteRowModal from "./DeleteRowModal";
vi.mock("@mui/icons-material", () => ({
  SaveIcon: () => React.createElement("svg", { "data-testid": "SaveIcon" }),
}));
describe("DeleteRowModal Component", () => {
  const mockOnClose = vi.fn();
  const mockOnSubmit = vi.fn();
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it("should not render modal dialog content when open prop is false", () => {
    render(
      <DeleteRowModal
        open={false}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        isSubmitting={false}
      />,
    );
    expect(screen.queryByText(/delete row/i)).not.toBeInTheDocument();
  });
  it("should render modal text layout and default buttons when open prop is true", async () => {
    render(
      <DeleteRowModal
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        isSubmitting={false}
        title="Remove Event"
        subtitle="Confirm total permanent removal?"
      />,
    );
    expect(await screen.findByText("Remove Event")).toBeInTheDocument();
    expect(
      screen.getByText("Confirm total permanent removal?"),
    ).toBeInTheDocument();
    expect(screen.getByText("Cancel")).toBeInTheDocument();
    expect(screen.getByText("Delete")).toBeInTheDocument();
    expect(screen.getByTestId("SaveIcon")).toBeInTheDocument();
  });
  it("should trigger external submit callback handler when delete button is pressed", async () => {
    render(
      <DeleteRowModal
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        isSubmitting={false}
      />,
    );
    const deleteBtn = await screen.findByText("Delete");
    fireEvent.click(deleteBtn);
    expect(mockOnSubmit).toHaveBeenCalledTimes(1);
  });
  it("should disable cancel button and render circular loading spinner during submission active state", async () => {
    render(
      <DeleteRowModal
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        isSubmitting={true}
      />,
    );
    const deletingText = await screen.findByText("Deleting...");
    const cancelBtn = screen.getByText("Cancel").closest("button");
    expect(cancelBtn).toBeDisabled();
    expect(deletingText).toBeInTheDocument();
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });
});
