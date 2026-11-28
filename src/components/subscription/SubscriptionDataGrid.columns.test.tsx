import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { GridRenderCellParams } from "@mui/x-data-grid";
import { getSubscriptionColumns } from "./SubscriptionDataGrid.columns";
import type { ISubscription } from "../../types/subscription.types";

vi.mock("@mui/icons-material", () => ({
  Delete: () => null,
}));

vi.mock("@mui/x-data-grid", () => ({
  GridActionsCellItem: ({
    onClick,
    label,
  }: {
    onClick: () => void;
    label: string;
  }) => <button onClick={onClick}>{label}</button>,
}));

describe("SubscriptionDataGrid Columns Configuration", () => {
  const mockOnDelete = vi.fn();
  const props = {
    onDelete: mockOnDelete,
  };

  it("should return the correct number of columns definitions", () => {
    const columns = getSubscriptionColumns(props);
    expect(columns.length).toBe(4);
  });

  it("renders delete action button and calls onDelete on click", async () => {
    const user = userEvent.setup();
    const columns = getSubscriptionColumns(props);
    const actionsColumn = columns.find((col) => col.field === "actions")!;
    const mockRow: ISubscription = {
      _id: "sub-123",
      email: "subscriber@example.com",
      createdAt: "2026-01-01T00:00:00.000Z",
    };

    render(
      actionsColumn.renderCell!({
        row: mockRow,
      } as unknown as GridRenderCellParams),
    );

    expect(
      screen.queryByRole("button", { name: "Edit" }),
    ).not.toBeInTheDocument();

    const deleteButton = screen.getByRole("button", { name: "Delete" });
    await user.click(deleteButton);
    expect(mockOnDelete).toHaveBeenCalledWith(mockRow);
  });
});
