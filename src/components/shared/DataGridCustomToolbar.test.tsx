import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import "@testing-library/jest-dom";
import DataGridCustomToolbar from "./DataGridCustomToolbar";

type ChildrenProps = { children?: React.ReactNode };

vi.mock("@mui/x-data-grid", () => ({
  Toolbar: ({ children }: ChildrenProps) =>
    React.createElement("div", { "data-testid": "MuiToolbar" }, children),
  ToolbarButton: ({ children }: ChildrenProps) =>
    React.createElement("button", null, children),
  FilterPanelTrigger: ({ children }: ChildrenProps) =>
    React.createElement("div", { "data-testid": "FilterTrigger" }, children),
  ColumnsPanelTrigger: ({ children }: ChildrenProps) =>
    React.createElement("div", { "data-testid": "ColumnsTrigger" }, children),
  ExportCsv: ({ children }: ChildrenProps) =>
    React.createElement("div", { "data-testid": "CsvTrigger" }, children),
  ExportPrint: ({ children }: ChildrenProps) =>
    React.createElement("div", { "data-testid": "PrintTrigger" }, children),
  GridFilterListIcon: () => React.createElement("span", null, "FilterIcon"),
  GridViewColumnIcon: () => React.createElement("span", null, "ColumnIcon"),
}));

vi.mock("@mui/icons-material", () => ({
  FileDownloadIcon: () =>
    React.createElement("svg", { "data-testid": "FileDownloadIcon" }),
  PrintIcon: () => React.createElement("svg", { "data-testid": "PrintIcon" }),
  AddIcon: () => React.createElement("svg", { "data-testid": "AddIcon" }),
}));

describe("DataGridCustomToolbar Component", () => {
  const mockHandleAddClick = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should render toolbar layout with custom programmatic title", () => {
    render(
      <DataGridCustomToolbar
        title="Custom Events"
        tooltipAddTitle="Create New"
        handleAddClick={mockHandleAddClick}
      />,
    );
    expect(screen.getByText("Custom Events")).toBeInTheDocument();
    expect(screen.getByTestId("MuiToolbar")).toBeInTheDocument();
  });

  it("should render all panel trigger buttons for datagrid actions", () => {
    render(
      <DataGridCustomToolbar
        title="Events"
        tooltipAddTitle="Add"
        handleAddClick={mockHandleAddClick}
      />,
    );
    expect(screen.getByTestId("FilterTrigger")).toBeInTheDocument();
    expect(screen.getByTestId("ColumnsTrigger")).toBeInTheDocument();
    expect(screen.getByTestId("CsvTrigger")).toBeInTheDocument();
    expect(screen.getByTestId("PrintTrigger")).toBeInTheDocument();
  });

  it("should trigger external addition callback handler when add action button is clicked", () => {
    render(
      <DataGridCustomToolbar
        title="Events"
        tooltipAddTitle="Create New Item"
        handleAddClick={mockHandleAddClick}
      />,
    );
    const addIcon = screen.getByTestId("AddIcon");
    const addButton = addIcon.closest("button");
    expect(addButton).toBeInTheDocument();
    fireEvent.click(addButton!);
    expect(mockHandleAddClick).toHaveBeenCalledTimes(1);
  });

  it("should not render add button when handleAddClick is omitted", () => {
    render(<DataGridCustomToolbar title="Messages" />);
    expect(screen.getByText("Messages")).toBeInTheDocument();
    expect(screen.queryByTestId("AddIcon")).not.toBeInTheDocument();
  });
});
