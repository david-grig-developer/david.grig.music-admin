import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { getSocialColumns } from "./SocialDataGrid.columns";
vi.mock("@mui/icons-material", () => ({
  Edit: () => null,
  Delete: () => null,
}));
vi.mock("@mui/x-data-grid", () => ({
  GridActionsCellItem: ({ onClick, label }: any) => (
    <button onClick={onClick}>{label}</button>
  ),
}));
describe("SocialDataGrid Columns Configuration", () => {
  const mockOnEdit = vi.fn();
  const mockOnDelete = vi.fn();
  const mockOnToggleAvailable = vi.fn();
  const props = {
    onEdit: mockOnEdit,
    onDelete: mockOnDelete,
    onToggleAvailable: mockOnToggleAvailable,
  };
  it("should return the correct number of columns definitions", () => {
    const columns = getSocialColumns(props);
    expect(columns.length).toBe(6);
  });
  it("renders availability switch and calls onToggleAvailable on click", async () => {
    const user = userEvent.setup();
    const columns = getSocialColumns(props);
    const availableColumn = columns.find((col) => col.field === "isAvailable")!;
    const mockRow = {
      _id: "soc-123",
      name: "GitHub",
      url: "https://github.com",
      isAvailable: true,
    };
    render(availableColumn.renderCell!({ row: mockRow } as any));
    const toggle = screen.getByRole("switch");
    expect(toggle).toBeChecked();
    await user.click(toggle);
    expect(mockOnToggleAvailable).toHaveBeenCalledWith(mockRow, false);
  });
  it("defaults availability switch to checked when isAvailable is undefined", () => {
    const columns = getSocialColumns(props);
    const availableColumn = columns.find((col) => col.field === "isAvailable")!;
    const legacyRow = {
      _id: "soc-old",
      name: "SoundCloud",
      url: "https://soundcloud.com",
    };
    render(availableColumn.renderCell!({ row: legacyRow } as any));
    expect(screen.getByRole("switch")).toBeChecked();
  });
  it("renders action buttons and calls handlers on click", async () => {
    const user = userEvent.setup();
    const columns = getSocialColumns(props);
    const actionsColumn = columns.find((col) => col.field === "actions")!;
    const mockRow = {
      _id: "soc-123",
      name: "GitHub",
      url: "https://github.com",
      isAvailable: true,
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
