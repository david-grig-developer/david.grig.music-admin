import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { getContactColumns } from "./ContactDataGrid.columns";
vi.mock("@mui/icons-material", () => ({
  Edit: () => null,
  Delete: () => null,
}));
vi.mock("@mui/x-data-grid", () => ({
  GridActionsCellItem: ({ onClick, label }: any) => (
    <button onClick={onClick}>{label}</button>
  ),
}));
describe("ContactDataGrid Columns Configuration", () => {
  const mockOnEdit = vi.fn();
  const mockOnDelete = vi.fn();
  const props = {
    onEdit: mockOnEdit,
    onDelete: mockOnDelete,
  };
  it("should return the correct number of columns definitions", () => {
    const columns = getContactColumns(props);
    expect(columns.length).toBe(7);
  });
  it("renders action buttons and calls handlers on click", async () => {
    const user = userEvent.setup();
    const columns = getContactColumns(props);
    const actionsColumn = columns.find((col) => col.field === "actions")!;
    const mockRow = {
      _id: "c-123",
      label: "Personal Email",
      value: "test@example.com",
    };
    render(actionsColumn.renderCell!({ row: mockRow } as any));
    const editButton = screen.getByRole("button", { name: "Edit" });
    const deleteButton = screen.getByRole("button", { name: "Delete" });
    await user.click(editButton);
    expect(mockOnEdit).toHaveBeenCalledWith(mockRow);
    await user.click(deleteButton);
    expect(mockOnDelete).toHaveBeenCalledWith(mockRow);
  });
});
