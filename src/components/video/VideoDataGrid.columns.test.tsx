import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { getVideoColumns } from "./VideoDataGrid.columns";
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
describe("VideoDataGrid Columns Configuration", () => {
  const mockOnEdit = vi.fn();
  const mockOnDelete = vi.fn();
  const mockOnFilePreviewClick = vi.fn();
  const props = {
    onEdit: mockOnEdit,
    onDelete: mockOnDelete,
    onFilePreviewClick: mockOnFilePreviewClick,
  };
  it("should return the correct number of columns definitions", () => {
    const columns = getVideoColumns(props);
    expect(columns.length).toBe(7);
  });
  it("renders action buttons and calls handlers on click", async () => {
    const user = userEvent.setup();
    const columns = getVideoColumns(props);
    const actionsColumn = columns.find((col) => col.field === "actions")!;
    const mockRow = { _id: "v-123", title: "Video Title" };
    render(actionsColumn.renderCell!({ row: mockRow } as any));
    const editButton = screen.getByRole("button", { name: "Edit" });
    const deleteButton = screen.getByRole("button", { name: "Delete" });
    await user.click(editButton);
    expect(mockOnEdit).toHaveBeenCalledWith(mockRow);
    await user.click(deleteButton);
    expect(mockOnDelete).toHaveBeenCalledWith(mockRow);
  });
  it("renders preview icon if video file exists and triggers click with type 'video'", async () => {
    const user = userEvent.setup();
    const columns = getVideoColumns(props);
    const previewColumn = columns.find((col) => col.field === "filePreview")!;
    const mockFilePreview = { url: "video-file.mp4" };
    const mockRow = { filePreview: mockFilePreview };
    render(previewColumn.renderCell!({ row: mockRow } as any));
    expect(screen.getByTestId("mock-eye-icon")).toBeInTheDocument();
    const previewButton = screen.getByRole("button");
    await user.click(previewButton);
    expect(mockOnFilePreviewClick).toHaveBeenCalledWith(
      mockFilePreview,
      "video",
    );
  });
  it("renders preview icon if poster exists and triggers click with type 'image'", async () => {
    const user = userEvent.setup();
    const columns = getVideoColumns(props);
    const posterColumn = columns.find(
      (col) => col.field === "posterFilePreview",
    )!;
    const mockPosterPreview = { url: "video-poster.jpg" };
    const mockRow = { posterFilePreview: mockPosterPreview };
    render(posterColumn.renderCell!({ row: mockRow } as any));
    expect(screen.getByTestId("mock-eye-icon")).toBeInTheDocument();
    const previewButton = screen.getByRole("button");
    await user.click(previewButton);
    expect(mockOnFilePreviewClick).toHaveBeenCalledWith(
      mockPosterPreview,
      "image",
    );
  });
  it("renders text 'No preview' if video file or poster does not exist", () => {
    const columns = getVideoColumns(props);
    const videoPreviewColumn = columns.find(
      (col) => col.field === "filePreview",
    )!;
    const posterPreviewColumn = columns.find(
      (col) => col.field === "posterFilePreview",
    )!;
    const mockRow = { filePreview: null, posterFilePreview: null };
    const { rerender } = render(
      videoPreviewColumn.renderCell!({ row: mockRow } as any),
    );
    expect(screen.getByText("No preview")).toBeInTheDocument();
    rerender(posterPreviewColumn.renderCell!({ row: mockRow } as any));
    expect(screen.getByText("No preview")).toBeInTheDocument();
  });
});
