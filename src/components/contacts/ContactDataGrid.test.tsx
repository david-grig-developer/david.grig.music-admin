import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import ContactDataGrid from "./ContactDataGrid";
import useBaseDataGrid from "../../hooks/shared/useBaseDataGrid";
type MockDataGridResult = ReturnType<typeof useBaseDataGrid>;
vi.mock("../../hooks/shared/useBaseDataGrid");
vi.mock("./ContactModalForm", () => ({
  default: ({ open }: { open: boolean }) =>
    open ? <div data-testid="mock-contact-modal" /> : null,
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
vi.mock("./ContactDataGrid.columns", () => ({
  getContactColumns: ({ onEdit, onDelete }: any) => [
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
describe("ContactDataGrid Component", () => {
  const mockDeleteRowAsync = vi.fn();
  const mockOpenAddFormModal = vi.fn();
  const mockOpenUpdateFormModal = vi.fn();
  const mockCloseFormModal = vi.fn();
  const mockOpenDeleteModal = vi.fn();
  const mockCloseDeleteRowModal = vi.fn();
  const mockSetPaginationModel = vi.fn();
  const mockSetSortModel = vi.fn();
  const mockContacts = [
    { _id: "c-1", type: "email", label: "Work", value: "work@example.com" },
  ];
  const defaultHookReturn = {
    data: mockContacts,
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
  });
  it("renders DataGrid with contact rows correctly", () => {
    render(<ContactDataGrid />);
    expect(screen.getByTestId("mock-toolbar")).toBeInTheDocument();
    expect(screen.getByText("Contacts")).toBeInTheDocument();
  });
  it("shows 'No Rows' overlay when data is empty", () => {
    vi.mocked(useBaseDataGrid).mockReturnValue({
      ...defaultHookReturn,
      data: null,
      rowCount: 0,
    } as unknown as MockDataGridResult);
    render(<ContactDataGrid />);
    expect(screen.getByText("No Rows")).toBeInTheDocument();
  });
  it("opens ContactModalForm in creation mode when Add New button is clicked", async () => {
    const user = userEvent.setup();
    vi.mocked(useBaseDataGrid).mockReturnValue({
      ...defaultHookReturn,
      isFormModalOpen: true,
    } as unknown as MockDataGridResult);
    render(<ContactDataGrid />);
    await user.click(screen.getByRole("button", { name: /add new/i }));
    expect(mockOpenAddFormModal).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId("mock-contact-modal")).toBeInTheDocument();
  });
  it("triggers deleteRowAsync when confirming deletion in DeleteRowModal", async () => {
    const user = userEvent.setup();
    vi.mocked(useBaseDataGrid).mockReturnValue({
      ...defaultHookReturn,
      isDeleteRowModalOpen: true,
      selectedRowToDelete: { _id: "c-1" },
    } as unknown as MockDataGridResult);
    render(<ContactDataGrid />);
    await user.click(screen.getByRole("button", { name: /submit delete/i }));
    expect(mockDeleteRowAsync).toHaveBeenCalledWith("c-1");
    expect(mockCloseDeleteRowModal).toHaveBeenCalledTimes(1);
  });
});
