import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { getImageColumns } from "./ImageDataGrid.columns";
vi.mock("@mui/icons-material", () => ({
  RemoveRedEye: (props: any) =>
    React.createElement("svg", { "data-testid": "mock-eye-icon", ...props }),
  Edit: () => null,
  Delete: () => null,
}));
vi.mock("@mui/x-data-grid", () => ({
  GridActionsCellItem: ({ onClick, label }: any) => (
    <button onClick={onClick}>{label}</button>
  ),
}));
describe("ImageDataGrid Columns Configuration", () => {
  const mockOnEdit = vi.fn();
  const mockOnDelete = vi.fn();
  const mockOnFilePreviewClick = vi.fn();
  const props = {
    onEdit: mockOnEdit,
    onDelete: mockOnDelete,
    onFilePreviewClick: mockOnFilePreviewClick,
  };
  it("should return the correct number of columns definitions", () => {
    const columns = getImageColumns(props);
    expect(columns.length).toBe(6);
  });
  it("renders action buttons and calls handlers on click", async () => {
    const user = userEvent.setup();
    const columns = getImageColumns(props);
    const actionsColumn = columns.find((col) => col.field === "actions")!;
    const mockRow = { _id: "img-123", title: "Artwork Title" };
    render(actionsColumn.renderCell!({ row: mockRow } as any));
    const editButton = screen.getByRole("button", { name: "Edit" });
    const deleteButton = screen.getByRole("button", { name: "Delete" });
    await user.click(editButton);
    expect(mockOnEdit).toHaveBeenCalledWith(mockRow);
    await user.click(deleteButton);
    expect(mockOnDelete).toHaveBeenCalledWith(mockRow);
  });
  it("renders preview icon if image file exists and triggers click with type 'image'", async () => {
    const user = userEvent.setup();
    const columns = getImageColumns(props);
    const previewColumn = columns.find((col) => col.field === "filePreview")!;
    const mockFilePreview = { url: "artwork.jpg" };
    const mockRow = { filePreview: mockFilePreview };
    render(previewColumn.renderCell!({ row: mockRow } as any));
    expect(screen.getByTestId("mock-eye-icon")).toBeInTheDocument();
    const previewButton = screen.getByRole("button");
    await user.click(previewButton);
    expect(mockOnFilePreviewClick).toHaveBeenCalledWith(
      mockFilePreview,
      "image",
    );
  });
  it("renders text 'No preview' if image file does not exist", () => {
    const columns = getImageColumns(props);
    const previewColumn = columns.find((col) => col.field === "filePreview")!;
    const mockRow = { filePreview: null };
    render(previewColumn.renderCell!({ row: mockRow } as any));
    expect(screen.getByText(/No.*preview/i)).toBeInTheDocument();
  });
});
