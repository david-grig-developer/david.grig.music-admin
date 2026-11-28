import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import VideoDataGrid from "./VideoDataGrid";
import useBaseDataGrid from "../../hooks/shared/useBaseDataGrid";
import useFilePreviewDrawer from "../../hooks/shared/useFilePreviewDrawer";
type MockDataGridResult = ReturnType<typeof useBaseDataGrid>;
vi.mock("../../hooks/shared/useBaseDataGrid");
vi.mock("../../hooks/shared/useFilePreviewDrawer");
vi.mock("./VideoModalForm", () => ({
  default: ({ open }: { open: boolean }) =>
    open ? <div data-testid="mock-video-modal" /> : null,
}));
vi.mock("../shared/DeleteRowModal", () => ({
  default: ({ open, onSubmit }: { open: boolean; onSubmit: () => void }) =>
    open ? (
      <div data-testid="mock-delete-modal">
        <button onClick={onSubmit}>Submit Delete</button>
      </div>
    ) : null,
}));
vi.mock("../shared/FilePreviewDrawer", () => ({
  default: ({ filePreview }: { filePreview: any }) =>
    filePreview ? <div data-testid="mock-preview-drawer" /> : null,
}));
vi.mock("../shared/DataGridCustomToolbar", () => ({
  default: ({ handleAddClick, title }: any) => (
    <div data-testid="mock-toolbar">
      <span>{title}</span>
      <button onClick={handleAddClick}>Add New</button>
    </div>
  ),
}));
vi.mock("./VideoDataGrid.columns", () => ({
  getVideoColumns: ({ onEdit, onDelete, onFilePreviewClick }: any) => [
    {
      field: "actions",
      renderCell: (params: any) => (
        <div>
          <button onClick={() => onEdit(params.row)}>Edit</button>
          <button onClick={() => onDelete(params.row)}>Delete</button>
          <button
            onClick={() => onFilePreviewClick(params.row.filePreview, "video")}
          >
            Preview Video
          </button>
        </div>
      ),
    },
  ],
}));
describe("VideoDataGrid Component", () => {
  const mockDeleteRowAsync = vi.fn();
  const mockOpenAddFormModal = vi.fn();
  const mockOpenUpdateFormModal = vi.fn();
  const mockCloseFormModal = vi.fn();
  const mockOpenDeleteModal = vi.fn();
  const mockCloseDeleteRowModal = vi.fn();
  const mockSetPaginationModel = vi.fn();
  const mockSetSortModel = vi.fn();
  const mockOpenFilePreview = vi.fn();
  const mockVideos = [
    {
      _id: "v-1",
      title: "Video 1",
      subtitle: "Sub 1",
      filePreview: { url: "video.mp4" },
    },
  ];
  const defaultHookReturn = {
    data: mockVideos,
    isLoadingRows: false,
    deleteRowAsync: mockDeleteRowAsync,
    isDeletingRow: false,
    paginationModel: { page: 0, pageSize: 5 },
    setPaginationModel: mockSetPaginationModel,
    sortModel: [{ field: "createdAt", sort: "asc" }],
    setSortModel: mockSetSortModel,
    openAddFormModal: mockOpenAddFormModal,
    openUpdateFormModal: mockOpenUpdateFormModal,
    closeFormModal: mockCloseFormModal,
    openDeleteModal: mockOpenDeleteModal,
    closeDeleteRowModal: mockCloseDeleteRowModal,
    isDeleteRowModalOpen: false,
    isFormModalOpen: false,
    selectedRow: null,
    selectedRowToDelete: null,
    rowCount: 1,
  };
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useBaseDataGrid).mockReturnValue(
      defaultHookReturn as unknown as MockDataGridResult,
    );
    vi.mocked(useFilePreviewDrawer).mockReturnValue({
      filePreview: null,
      openFilePreview: mockOpenFilePreview,
      closeFilePreview: vi.fn(),
    });
  });
  it("renders DataGrid with video rows correctly", () => {
    render(<VideoDataGrid />);
    expect(screen.getByTestId("mock-toolbar")).toBeInTheDocument();
    expect(screen.getByText("Videos")).toBeInTheDocument();
  });
  it("shows 'No Rows' overlay when data is empty", () => {
    vi.mocked(useBaseDataGrid).mockReturnValue({
      ...defaultHookReturn,
      data: null,
      rowCount: 0,
    } as unknown as MockDataGridResult);
    render(<VideoDataGrid />);
    expect(screen.getByText("No Rows")).toBeInTheDocument();
  });
  it("opens VideoModalForm in creation mode when Add New button is clicked", async () => {
    const user = userEvent.setup();
    vi.mocked(useBaseDataGrid).mockReturnValue({
      ...defaultHookReturn,
      isFormModalOpen: true,
    } as unknown as MockDataGridResult);
    render(<VideoDataGrid />);
    await user.click(screen.getByRole("button", { name: /add new/i }));
    expect(mockOpenAddFormModal).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("mock-video-modal")).toBeInTheDocument();
  });
  it("triggers deleteRowAsync when confirming deletion in DeleteRowModal", async () => {
    const user = userEvent.setup();
    vi.mocked(useBaseDataGrid).mockReturnValue({
      ...defaultHookReturn,
      isDeleteRowModalOpen: true,
      selectedRowToDelete: { _id: "v-1" },
    } as unknown as MockDataGridResult);
    render(<VideoDataGrid />);
    await user.click(screen.getByRole("button", { name: /submit delete/i }));
    expect(mockDeleteRowAsync).toHaveBeenCalledWith("v-1");
    expect(mockCloseDeleteRowModal).toHaveBeenCalledTimes(1);
  });
});
