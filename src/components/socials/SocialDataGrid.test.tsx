import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import SocialDataGrid from "./SocialDataGrid";
import useBaseDataGrid from "../../hooks/shared/useBaseDataGrid";
import useBaseMutation from "../../hooks/shared/useBaseMutation";
type MockDataGridResult = ReturnType<typeof useBaseDataGrid>;
type MockMutationResult = ReturnType<typeof useBaseMutation>;
vi.mock("../../hooks/shared/useBaseDataGrid");
vi.mock("../../hooks/shared/useBaseMutation");
vi.mock("./SocialModalForm", () => ({
  default: ({ open }: { open: boolean }) =>
    open ? <div data-testid="mock-social-modal" /> : null,
}));
vi.mock("../shared/DeleteRowModal", () => ({
  default: ({ open, onSubmit }: { open: boolean; onSubmit: () => void }) =>
    open ? (
      <div data-testid="mock-delete-modal">
        <button onClick={onSubmit}>Submit Delete</button>
      </div>
    ) : null,
}));
vi.mock("../shared/DataGridCustomToolbar", () => ({
  default: ({ handleAddClick, title }: any) => (
    <div data-testid="mock-toolbar">
      <span>{title}</span>
      <button onClick={handleAddClick}>Add New</button>
    </div>
  ),
}));
vi.mock("./SocialDataGrid.columns", () => ({
  getSocialColumns: ({ onEdit, onDelete, onToggleAvailable }: any) => [
    {
      field: "isAvailable",
      renderCell: (params: any) => (
        <input
          type="checkbox"
          aria-label="Toggle Available"
          checked={params.row.isAvailable ?? true}
          onChange={(e) => onToggleAvailable?.(params.row, e.target.checked)}
        />
      ),
    },
    {
      field: "actions",
      renderCell: (params: any) => (
        <div>
          <button onClick={() => onEdit(params.row)}>Edit</button>
          <button onClick={() => onDelete(params.row)}>Delete</button>
        </div>
      ),
    },
  ],
}));
describe("SocialDataGrid Component", () => {
  const mockDeleteRowAsync = vi.fn();
  const mockToggleMutate = vi.fn();
  const mockOpenAddFormModal = vi.fn();
  const mockOpenUpdateFormModal = vi.fn();
  const mockCloseFormModal = vi.fn();
  const mockOpenDeleteModal = vi.fn();
  const mockCloseDeleteRowModal = vi.fn();
  const mockSetPaginationModel = vi.fn();
  const mockSetSortModel = vi.fn();
  const mockSocials = [
    {
      _id: "soc-1",
      name: "Instagram",
      url: "https://instagram.com",
      isAvailable: true,
    },
  ];
  const defaultHookReturn = {
    data: mockSocials,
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
    vi.mocked(useBaseMutation).mockReturnValue({
      mutate: mockToggleMutate,
    } as unknown as MockMutationResult);
  });
  it("renders DataGrid with social rows correctly", () => {
    render(<SocialDataGrid />);
    expect(screen.getByTestId("mock-toolbar")).toBeInTheDocument();
    expect(screen.getByText("Social Links")).toBeInTheDocument();
  });
  it("toggles availability when switch is clicked in a row", async () => {
    const user = userEvent.setup();
    render(<SocialDataGrid />);
    const toggle = screen.getByRole("checkbox", { name: /toggle available/i });
    await user.click(toggle);
    expect(mockToggleMutate).toHaveBeenCalledWith({
      id: "soc-1",
      body: { isAvailable: false },
    });
  });
  it("shows 'No Rows' overlay when data is empty", () => {
    vi.mocked(useBaseDataGrid).mockReturnValue({
      ...defaultHookReturn,
      data: null,
      rowCount: 0,
    } as unknown as MockDataGridResult);
    render(<SocialDataGrid />);
    expect(screen.getByText("No Rows")).toBeInTheDocument();
  });
  it("opens SocialModalForm in creation mode when Add New button is clicked", async () => {
    const user = userEvent.setup();
    vi.mocked(useBaseDataGrid).mockReturnValue({
      ...defaultHookReturn,
      isFormModalOpen: true,
    } as unknown as MockDataGridResult);
    render(<SocialDataGrid />);
    await user.click(screen.getByRole("button", { name: /add new/i }));
    expect(mockOpenAddFormModal).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("mock-social-modal")).toBeInTheDocument();
  });
  it("triggers deleteRowAsync when confirming deletion in DeleteRowModal", async () => {
    const user = userEvent.setup();
    vi.mocked(useBaseDataGrid).mockReturnValue({
      ...defaultHookReturn,
      isDeleteRowModalOpen: true,
      selectedRowToDelete: { _id: "soc-1" },
    } as unknown as MockDataGridResult);
    render(<SocialDataGrid />);
    await user.click(screen.getByRole("button", { name: /submit delete/i }));
    expect(mockDeleteRowAsync).toHaveBeenCalledWith("soc-1");
    expect(mockCloseDeleteRowModal).toHaveBeenCalledTimes(1);
  });
});
