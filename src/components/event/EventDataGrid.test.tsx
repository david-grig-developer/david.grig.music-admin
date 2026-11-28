import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";
import "@testing-library/jest-dom";
import EventDataGrid from "./EventDataGrid";
vi.mock("@mui/x-data-grid", () => {
  const MockToolbar = ({ children }: any) =>
    React.createElement("div", { "data-testid": "MuiToolbar" }, children);
  return {
    __esModule: true,
    Toolbar: MockToolbar,
    ToolbarButton: ({ children }: any) =>
      React.createElement("button", null, children),
    FilterPanelTrigger: ({ children }: any) =>
      React.createElement("div", null, children),
    ColumnsPanelTrigger: ({ children }: any) =>
      React.createElement("div", null, children),
    ExportCsv: ({ children }: any) =>
      React.createElement("div", null, children),
    ExportPrint: ({ children }: any) =>
      React.createElement("div", null, children),
    GridFilterListIcon: () => React.createElement("span", null),
    GridViewColumnIcon: () => React.createElement("span", null),
    DataGrid: ({ rows, columns, loading, slotProps }: any) => (
      <div data-testid="DataGrid" data-loading={loading}>
        <div data-testid="ToolbarTitle">{slotProps?.toolbar?.title}</div>
        <button
          data-testid="AddButton"
          onClick={slotProps?.toolbar?.handleAddClick}
        >
          Add
        </button>
        <div data-testid="RowCount">{rows.length}</div>
        {columns.map((col: any) => (
          <div key={col.field} data-testid={`col-${col.field}`}>
            {col.headerName}
          </div>
        ))}
      </div>
    ),
  };
});
vi.mock("./EventDataGrid.columns", () => ({
  getEventColumns: ({ onEdit, onDelete, onFilePreviewClick }: any) => [
    {
      field: "actions-mock",
      headerName: "Actions Mock",
      renderMock: () => (
        <>
          <button
            data-testid="MockEdit"
            onClick={() => onEdit({ _id: "evt-1" })}
          >
            Edit
          </button>
          <button
            data-testid="MockDelete"
            onClick={() => onDelete({ _id: "evt-1" })}
          >
            Delete
          </button>
          <button
            data-testid="MockPreview"
            onClick={() =>
              onFilePreviewClick({ url: "https://test.com" }, "image")
            }
          >
            Preview
          </button>
        </>
      ),
    },
  ],
}));
vi.mock("./EventModalForm", () => ({
  default: ({ open, onClose, selectedRow }: any) =>
    open ? (
      <div data-testid="EventModalForm">
        <span>Modal Form Active</span>
        <span data-testid="SelectedRowId">{selectedRow?._id || "none"}</span>
        <button data-testid="CloseFormBtn" onClick={onClose}>
          Close
        </button>
      </div>
    ) : null,
}));
vi.mock("../shared/DeleteRowModal", () => ({
  default: ({ open, onClose, onSubmit, isSubmitting }: any) =>
    open ? (
      <div data-testid="DeleteRowModal" data-submitting={isSubmitting}>
        <span>Delete Active</span>
        <button data-testid="ConfirmDeleteBtn" onClick={onSubmit}>
          Confirm
        </button>
        <button data-testid="CloseDeleteBtn" onClick={onClose}>
          Cancel
        </button>
      </div>
    ) : null,
}));
vi.mock("../shared/FilePreviewDrawer", () => ({
  default: ({ filePreview, onClose }: any) =>
    filePreview ? (
      <div data-testid="FilePreviewDrawer">
        <span>Preview Active: {filePreview.url}</span>
        <button data-testid="ClosePreviewBtn" onClick={onClose}>
          Close
        </button>
      </div>
    ) : null,
}));
const mockCurrentHookState: any = { value: {} };
const mockCurrentPreviewState: any = { value: {} };
const mockDeleteRowAsync = vi.fn().mockResolvedValue(undefined);
const mockSetPaginationModel = vi.fn();
const mockSetSortModel = vi.fn();
const mockOpenAddFormModal = vi.fn();
const mockOpenUpdateFormModal = vi.fn();
const mockCloseFormModal = vi.fn();
const mockOpenDeleteModal = vi.fn();
const mockCloseDeleteRowModal = vi.fn();
vi.mock("../../hooks/shared/useBaseDataGrid", () => ({
  default: () => ({
    ...Object.keys(mockCurrentHookState.value).reduce((acc: any, key) => {
      Object.defineProperty(acc, key, {
        get() {
          return mockCurrentHookState.value[key];
        },
        enumerable: true,
      });
      return acc;
    }, {}),
    deleteRowAsync: mockDeleteRowAsync,
    setPaginationModel: mockSetPaginationModel,
    setSortModel: mockSetSortModel,
    openAddFormModal: mockOpenAddFormModal,
    openUpdateFormModal: mockOpenUpdateFormModal,
    closeFormModal: mockCloseFormModal,
    openDeleteModal: mockOpenDeleteModal,
    closeDeleteRowModal: mockCloseDeleteRowModal,
  }),
}));
const mockOpenFilePreview = vi.fn();
const mockCloseFilePreview = vi.fn();
vi.mock("../../hooks/shared/useFilePreviewDrawer", () => ({
  default: () => ({
    get filePreview() {
      return mockCurrentPreviewState.value.filePreview;
    },
    openFilePreview: mockOpenFilePreview,
    closeFilePreview: mockCloseFilePreview,
  }),
}));
describe("EventDataGrid Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockCurrentHookState.value = {
      data: [{ _id: "evt-1", title: "Event 1" }],
      isLoadingRows: false,
      isDeletingRow: false,
      paginationModel: { page: 0, pageSize: 5 },
      sortModel: [{ field: "createdAt", sort: "asc" }],
      isFormModalOpen: false,
      isDeleteRowModalOpen: false,
      selectedRow: null,
      selectedRowToDelete: null,
      rowCount: 1,
    };
    mockCurrentPreviewState.value = {
      filePreview: null,
    };
  });
  it("should render DataGrid with rows and appropriate custom toolbar title", () => {
    render(<EventDataGrid />);
    expect(screen.getByTestId("DataGrid")).toBeInTheDocument();
    expect(screen.getByTestId("ToolbarTitle")).toHaveTextContent(/^events$/i);
    expect(screen.getByTestId("RowCount")).toHaveTextContent("1");
  });
  it("should display loading indicator when DataGrid is in loading state", () => {
    mockCurrentHookState.value.isLoadingRows = true;
    render(<EventDataGrid />);
    expect(screen.getByTestId("DataGrid")).toHaveAttribute(
      "data-loading",
      "true",
    );
  });
  it("should activate Add Form Modal Form based on state triggers", () => {
    mockCurrentHookState.value.isFormModalOpen = true;
    mockCurrentHookState.value.selectedRow = null;
    render(<EventDataGrid />);
    expect(screen.getByTestId("EventModalForm")).toBeInTheDocument();
    expect(screen.getByTestId("SelectedRowId")).toHaveTextContent(/^none$/i);
  });
  it("should pass selected row identity to form modal during update mode", () => {
    mockCurrentHookState.value.isFormModalOpen = true;
    mockCurrentHookState.value.selectedRow = {
      _id: "evt-99",
      title: "Edit Me",
    };
    render(<EventDataGrid />);
    expect(screen.getByTestId("EventModalForm")).toBeInTheDocument();
    expect(screen.getByTestId("SelectedRowId")).toHaveTextContent("evt-99");
  });
  it("should handle async row deletion and trigger confirmation sequences within waitFor loop", async () => {
    mockCurrentHookState.value.isDeleteRowModalOpen = true;
    mockCurrentHookState.value.selectedRowToDelete = { _id: "evt-delete" };
    render(<EventDataGrid />);
    expect(screen.getByTestId("DeleteRowModal")).toBeInTheDocument();
    const confirmBtn = screen.getByTestId("ConfirmDeleteBtn");
    fireEvent.click(confirmBtn);
    await waitFor(() => {
      expect(mockDeleteRowAsync).toHaveBeenCalledWith("evt-delete");
    });
    await waitFor(() => {
      expect(mockCloseDeleteRowModal).toHaveBeenCalledTimes(1);
    });
  });
  it("should render file preview drawer when target payload is populated", () => {
    mockCurrentPreviewState.value.filePreview = { url: "https://test.com" };
    render(<EventDataGrid />);
    expect(screen.getByTestId("FilePreviewDrawer")).toBeInTheDocument();
    expect(screen.getByText(/https:\/\/test\.com/i)).toBeInTheDocument();
  });
});
