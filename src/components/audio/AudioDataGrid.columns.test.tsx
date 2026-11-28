import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { getAudioColumns } from "./AudioDataGrid.columns";
import React from "react";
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
describe("AudioDataGrid Columns Configuration", () => {
  const mockOnEdit = vi.fn();
  const mockOnDelete = vi.fn();
  const mockOnFilePreviewClick = vi.fn();
  const props = {
    onEdit: mockOnEdit,
    onDelete: mockOnDelete,
    onFilePreviewClick: mockOnFilePreviewClick,
  };
  it("should return the correct number of columns definitions", () => {
    const columns = getAudioColumns(props);
    expect(columns.length).toBe(7);
  });
  it("renders action buttons and calls handlers on click", async () => {
    const user = userEvent.setup();
    const columns = getAudioColumns(props);
    const actionsColumn = columns.find((col) => col.field === "actions")!;
    const mockRow = { _id: "123", title: "Test Title" };
    render(actionsColumn.renderCell!({ row: mockRow } as any));
    const editButton = screen.getByRole("button", { name: "Edit" });
    const deleteButton = screen.getByRole("button", { name: "Delete" });
    await user.click(editButton);
    expect(mockOnEdit).toHaveBeenCalledWith(mockRow);
    await user.click(deleteButton);
    expect(mockOnDelete).toHaveBeenCalledWith(mockRow);
  });
  it("renders preview icon if audio file exists and triggers click with type 'audio'", async () => {
    const user = userEvent.setup();
    const columns = getAudioColumns(props);
    const previewColumn = columns.find((col) => col.field === "filePreview")!;
    const mockFilePreview = { url: "track.mp3" };
    const mockRow = { filePreview: mockFilePreview };
    render(previewColumn.renderCell!({ row: mockRow } as any));
    const previewButton = screen.getByRole("button");
    await user.click(previewButton);
    expect(mockOnFilePreviewClick).toHaveBeenCalledWith(
      mockFilePreview,
      "audio",
    );
  });
  it("renders text 'No preview' if audio file or poster does not exist", () => {
    const columns = getAudioColumns(props);
    const audioPreviewColumn = columns.find(
      (col) => col.field === "filePreview",
    )!;
    const posterPreviewColumn = columns.find(
      (col) => col.field === "posterFilePreview",
    )!;
    const mockRow = { filePreview: null, posterFilePreview: null };
    const { rerender } = render(
      audioPreviewColumn.renderCell!({ row: mockRow } as any),
    );
    expect(screen.getByText(/No.*preview/i)).toBeInTheDocument();
    rerender(posterPreviewColumn.renderCell!({ row: mockRow } as any));
    expect(screen.getByText("No preview")).toBeInTheDocument();
  });
});
