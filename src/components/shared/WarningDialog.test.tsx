import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import "@testing-library/jest-dom";
import WarningDialog from "./WarningDialog";
vi.mock("@mui/icons-material", () => ({
  SaveIcon: () => React.createElement("svg", { "data-testid": "SaveIcon" }),
}));
describe("WarningDialog Component", () => {
  const mockOnClose = vi.fn();
  const mockOnSubmit = vi.fn();
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it("should not render modal dialog structure when open prop is false", () => {
    render(
      <WarningDialog
        open={false}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        isSubmitting={false}
        title="Alert Title"
        subtitle="Alert Subtitle"
      />,
    );
    expect(screen.queryByText("Alert Title")).not.toBeInTheDocument();
  });
  it("should render passed programmatic titles and buttons when open prop is true", () => {
    render(
      <WarningDialog
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        isSubmitting={false}
        title="terminate session"
        subtitle="are you sure you want to exit?"
      />,
    );
    expect(screen.getByText("terminate session")).toBeInTheDocument();
    expect(
      screen.getByText("are you sure you want to exit?"),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /cancel/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /submit/i })).toBeInTheDocument();
    expect(screen.getByTestId("SaveIcon")).toBeInTheDocument();
  });
  it("should trigger external submit callback handler when confirmation button is clicked", () => {
    render(
      <WarningDialog
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        isSubmitting={false}
        title="Confirm"
        subtitle="Proceed?"
      />,
    );
    const submitBtn = screen.getByRole("button", { name: /submit/i });
    fireEvent.click(submitBtn);
    expect(mockOnSubmit).toHaveBeenCalledTimes(1);
  });
  it("should block interface controls and render progress spinner during active async submission", () => {
    render(
      <WarningDialog
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        isSubmitting={true}
        title="Confirm"
        subtitle="Proceed?"
      />,
    );
    const cancelBtn = screen.getByRole("button", { name: /cancel/i });
    const submittingBtn = screen.getByRole("button", {
      name: /submitting\.\.\./i,
    });
    expect(cancelBtn).toBeDisabled();
    expect(submittingBtn).toBeDisabled();
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });
});
