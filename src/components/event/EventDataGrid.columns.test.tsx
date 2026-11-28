import { describe, it, expect, vi, beforeEach } from "vitest";
import React from "react";
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { getEventColumns } from "./EventDataGrid.columns";
import type { IEvent } from "../../types/event.types";
vi.mock("@mui/icons-material", () => ({
  RemoveRedEye: () =>
    React.createElement("svg", { "data-testid": "RemoveRedEyeIcon" }),
  Edit: () => React.createElement("svg", { "data-testid": "EditIcon" }),
  Delete: () => React.createElement("svg", { "data-testid": "DeleteIcon" }),
}));
vi.mock("@mui/x-data-grid", () => ({
  GridActionsCellItem: ({ icon, label, onClick }: any) => (
    <button onClick={onClick} aria-label={label}>
      {icon}
    </button>
  ),
}));
describe("getEventColumns Configuration", () => {
  const mockOnEdit = vi.fn();
  const mockOnDelete = vi.fn();
  const mockOnFilePreviewClick = vi.fn();
  const mockRow: IEvent = {
    _id: "evt-123",
    createdAt: "2026-11-01T12:00:00.000Z",
    title: "Global React Summit",
    subtitle: "React 19 Deep Dive",
    date: new Date("2026-11-15T00:00:00.000Z"),
    time: new Date("2026-11-15T18:30:00.000Z"),
    place: "Expo Center",
    city: "Yerevan",
    country: "Armenia",
    location: "44.5152, 40.1792",
    participants: [
      {
        _id: "p-1",
        fullName: "John Doe",
        role: "Speaker",
        createdAt: "2026-11-01T12:00:00.000Z",
      },
    ],
    posterFilePreview: {
      url: "https://test.com",
      type: "image",
      name: "poster.png",
      size: 1024,
      mimetype: "image/png",
    },
  };
  const columns = getEventColumns({
    onEdit: mockOnEdit,
    onDelete: mockOnDelete,
    onFilePreviewClick: mockOnFilePreviewClick,
  });
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it("should define correct field structure and exact header matchers", () => {
    const fields = columns.map((col) => col.field);
    expect(fields).toEqual([
      "_id",
      "createdAt",
      "title",
      "subtitle",
      "date",
      "time",
      "place",
      "city",
      "country",
      "location",
      "participants",
      "posterFilePreview",
      "actions",
    ]);
    const titleColumn = columns.find((col) => col.field === "title");
    expect(titleColumn?.headerName).toMatch(/^title$/i);
  });
  it("should calculate correct participants count array length via valueGetter", () => {
    const participantsCol = columns.find((col) => col.field === "participants");
    expect(participantsCol?.valueGetter).toBeDefined();
    const count = (participantsCol!.valueGetter as any)(
      null,
      mockRow,
      null,
      null,
    );
    expect(count).toBe(1);
    const fallbackCount = (participantsCol!.valueGetter as any)(
      null,
      { ...mockRow, participants: undefined as any },
      null,
      null,
    );
    expect(fallbackCount).toBe(0);
  });
  it("should properly format date and time via valueFormatter handles", () => {
    const dateCol = columns.find((col) => col.field === "date");
    const timeCol = columns.find((col) => col.field === "time");
    expect(dateCol?.valueFormatter).toBeDefined();
    expect(timeCol?.valueFormatter).toBeDefined();
    const formattedDate = (dateCol!.valueFormatter as any)(
      mockRow.date,
      mockRow,
      null as any,
      null as any,
    );
    expect(formattedDate).toBe(new Date(mockRow.date).toLocaleDateString());
    const formattedTime = (timeCol!.valueFormatter as any)(
      mockRow.time,
      mockRow,
      null as any,
      null as any,
    );
    expect(formattedTime).toBe(
      new Date(mockRow.time).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    );
    const emptyDate = (dateCol!.valueFormatter as any)(
      undefined,
      mockRow,
      null as any,
      null as any,
    );
    expect(emptyDate).toBe("");
  });
  it("should render file preview item and trigger onFilePreviewClick callback", () => {
    const posterCol = columns.find((col) => col.field === "posterFilePreview");
    expect(posterCol?.renderCell).toBeDefined();
    render(<>{posterCol!.renderCell!({ row: mockRow } as any)}</>);
    const previewButton = screen.getByRole("button");
    expect(screen.getByTestId("RemoveRedEyeIcon")).toBeInTheDocument();
    fireEvent.click(previewButton);
    expect(mockOnFilePreviewClick).toHaveBeenCalledTimes(1);
    expect(mockOnFilePreviewClick).toHaveBeenCalledWith(
      mockRow.posterFilePreview,
      "image",
    );
  });
  it("should render typography fallback message when poster preview is missing", () => {
    const posterCol = columns.find((col) => col.field === "posterFilePreview");
    const emptyRow = { ...mockRow, posterFilePreview: undefined };
    render(<>{posterCol!.renderCell!({ row: emptyRow } as any)}</>);
    expect(screen.getByText(/^no preview$/i)).toBeInTheDocument();
    expect(screen.queryByTestId("RemoveRedEyeIcon")).not.toBeInTheDocument();
  });
  it("should correctly compile action actions arrays and trigger onEdit/onDelete callbacks", () => {
    const actionsCol = columns.find((col) => col.field === "actions");
    expect(actionsCol).toBeDefined();
    const actionItems = (actionsCol as any).getActions({ row: mockRow });
    expect(actionItems).toHaveLength(2);
    render(<>{actionItems}</>);
    const editBtn = screen.getByRole("button", { name: /^edit$/i });
    const deleteBtn = screen.getByRole("button", { name: /^delete$/i });
    fireEvent.click(editBtn);
    expect(mockOnEdit).toHaveBeenCalledTimes(1);
    expect(mockOnEdit).toHaveBeenCalledWith(mockRow);
    fireEvent.click(deleteBtn);
    expect(mockOnDelete).toHaveBeenCalledTimes(1);
    expect(mockOnDelete).toHaveBeenCalledWith(mockRow);
  });
});
