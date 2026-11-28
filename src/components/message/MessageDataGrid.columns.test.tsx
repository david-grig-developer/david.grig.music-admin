import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { GridRenderCellParams } from "@mui/x-data-grid";
import { getMessageColumns } from "./MessageDataGrid.columns";
import type { IMessage } from "../../types/message.types";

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

describe("MessageDataGrid Columns Configuration", () => {
  const mockOnDelete = vi.fn();
  const props = {
    onDelete: mockOnDelete,
  };

  it("should return the correct number of columns definitions", () => {
    const columns = getMessageColumns(props);
    expect(columns.length).toBe(6);
  });

  it("renders delete action button and calls onDelete on click", async () => {
    const user = userEvent.setup();
    const columns = getMessageColumns(props);
    const actionsColumn = columns.find((col) => col.field === "actions")!;
    const mockRow: IMessage = {
      _id: "msg-123",
      name: "John Doe",
      email: "john@example.com",
      body: "Hello World",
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
