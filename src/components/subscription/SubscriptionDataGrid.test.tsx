import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import SubscriptionDataGrid from "./SubscriptionDataGrid";
import useBaseDataGrid from "../../hooks/shared/useBaseDataGrid";
import type { ISubscription } from "../../types/subscription.types";

type MockDataGridResult = ReturnType<typeof useBaseDataGrid>;

vi.mock("../../hooks/shared/useBaseDataGrid");

vi.mock("../shared/DeleteRowModal", () => ({
  default: ({ open, onSubmit }: { open: boolean; onSubmit: () => void }) =>
    open ? (
      <div data-testid="mock-delete-modal">
        <button onClick={onSubmit}>Submit Delete</button>
      </div>
    ) : null,
}));

vi.mock("../shared/DataGridCustomToolbar", () => ({
  default: ({
    handleAddClick,
    title,
  }: {
    handleAddClick?: () => void;
    title: string;
  }) => (
    <div data-testid="mock-toolbar">
      <span>{title}</span>
      {handleAddClick && <button onClick={handleAddClick}>Add New</button>}
    </div>
  ),
}));

vi.mock("./SubscriptionDataGrid.columns", () => ({
  getSubscriptionColumns: ({
    onDelete,
  }: {
    onDelete: (row: ISubscription) => void;
  }) => [
    {
      field: "actions",
      renderCell: (params: { row: ISubscription }) => (
        <div>
          <button onClick={() => onDelete(params.row)}>Delete</button>
        </div>
      ),
    },
  ],
}));

describe("SubscriptionDataGrid Component", () => {
  const mockDeleteRowAsync = vi.fn();
  const mockOpenDeleteModal = vi.fn();
  const mockCloseDeleteRowModal = vi.fn();
  const mockSetPaginationModel = vi.fn();
  const mockSetSortModel = vi.fn();

  const mockSubscriptions: ISubscription[] = [
    {
      _id: "sub-1",
      email: "user@example.com",
      createdAt: "2026-01-01T00:00:00.000Z",
    },
  ];

  const defaultHookReturn = {
    data: mockSubscriptions,
    isLoadingRows: false,
    deleteRowAsync: mockDeleteRowAsync,
    isDeletingRow: false,
    paginationModel: { page: 0, pageSize: 5 },
    setPaginationModel: mockSetPaginationModel,
    sortModel: [{ field: "createdAt", sort: "asc" }],
    setSortModel: mockSetSortModel,
    openDeleteModal: mockOpenDeleteModal,
    closeDeleteRowModal: mockCloseDeleteRowModal,
    isDeleteRowModalOpen: false,
    selectedRowToDelete: null,
    rowCount: 1,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useBaseDataGrid).mockReturnValue(
      defaultHookReturn as unknown as MockDataGridResult,
    );
  });

  it("renders DataGrid with subscription rows correctly without Add button", () => {
    render(<SubscriptionDataGrid />);
    expect(screen.getByTestId("mock-toolbar")).toBeInTheDocument();
    expect(screen.getByText("Subscriptions")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /add new/i }),
    ).not.toBeInTheDocument();
  });

  it("shows 'No Rows' overlay when data is empty", () => {
    vi.mocked(useBaseDataGrid).mockReturnValue({
      ...defaultHookReturn,
      data: null,
      rowCount: 0,
    } as unknown as MockDataGridResult);
    render(<SubscriptionDataGrid />);
    expect(screen.getByText("No Rows")).toBeInTheDocument();
  });

  it("triggers deleteRowAsync when confirming deletion in DeleteRowModal", async () => {
    const user = userEvent.setup();
    vi.mocked(useBaseDataGrid).mockReturnValue({
      ...defaultHookReturn,
      isDeleteRowModalOpen: true,
      selectedRowToDelete: mockSubscriptions[0],
    } as unknown as MockDataGridResult);
    render(<SubscriptionDataGrid />);
    await user.click(screen.getByRole("button", { name: /submit delete/i }));
    expect(mockDeleteRowAsync).toHaveBeenCalledWith("sub-1");
    expect(mockCloseDeleteRowModal).toHaveBeenCalledTimes(1);
  });
});
