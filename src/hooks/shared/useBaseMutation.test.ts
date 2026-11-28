import { renderHook, act } from "@testing-library/react";
import { useQuery } from "@tanstack/react-query";
import useBaseMutation from "./useBaseMutation";
import useBaseDataGrid from "./useBaseDataGrid";
vi.mock("@tanstack/react-query", () => ({
  useQuery: vi.fn(),
}));
vi.mock("./useBaseMutation", () => ({
  default: vi.fn(),
}));
describe("useBaseDataGrid Custom Hook", () => {
  const mockBaseQueryFn = vi.fn();
  const mockDeleteRowFn = vi.fn();
  const mockQueryResponse = {
    data: [{ _id: "1", title: "Test Row" }],
    pagination: {
      totalDocuments: 10,
      page: 1,
      limit: 5,
    },
  };
  const defaultOptions = {
    baseQueryFn: mockBaseQueryFn,
    deleteRowFn: mockDeleteRowFn,
    deleteRowMutationKey: ["deleteKey"],
    queryKeyPrefix: "testPrefix",
  };
  const mockDeleteRowAsync = vi.fn();
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useQuery).mockReturnValue({
      data: mockQueryResponse,
      isLoading: false,
    } as any);
    vi.mocked(useBaseMutation).mockReturnValue({
      mutateAsync: mockDeleteRowAsync,
      isPending: false,
    } as any);
  });
  it("should initialize with default states and correctly map server response data", () => {
    const { result } = renderHook(() =>
      useBaseDataGrid<any, string>(defaultOptions),
    );
    expect(result.current.data).toEqual(mockQueryResponse.data);
    expect(result.current.rowCount).toBe(10);
    expect(result.current.isLoadingRows).toBe(false);
    expect(result.current.paginationModel).toEqual({ page: 0, pageSize: 5 });
    expect(result.current.sortModel).toEqual([
      { field: "createdAt", sort: "asc" },
    ]);
    expect(result.current.queryParams).toEqual({
      page: 1,
      limit: 5,
      sort_by: "createdAt",
      order: "asc",
    });
  });
  it("should reset page index back to zero when handleSortModelChange is executed", () => {
    const { result } = renderHook(() =>
      useBaseDataGrid<any, string>(defaultOptions),
    );
    act(() => {
      result.current.setPaginationModel({ page: 2, pageSize: 5 });
    });
    expect(result.current.paginationModel.page).toBe(2);
    act(() => {
      result.current.setSortModel([{ field: "title", sort: "desc" }]);
    });
    expect(result.current.paginationModel.page).toBe(0);
    expect(result.current.sortModel).toEqual([
      { field: "title", sort: "desc" },
    ]);
    expect(result.current.queryParams.sort_by).toBe("title");
    expect(result.current.queryParams.order).toBe("desc");
  });
  it("should manage add and update form modal workflow sequences cleanly", () => {
    const { result } = renderHook(() =>
      useBaseDataGrid<any, string>(defaultOptions),
    );
    expect(result.current.isFormModalOpen).toBe(false);
    expect(result.current.selectedRow).toBeNull();
    act(() => {
      result.current.openAddFormModal();
    });
    expect(result.current.isFormModalOpen).toBe(true);
    expect(result.current.selectedRow).toBeNull();
    const targetRow = { _id: "777", title: "Edit Target" };
    act(() => {
      result.current.openUpdateFormModal(targetRow);
    });
    expect(result.current.isFormModalOpen).toBe(true);
    expect(result.current.selectedRow).toEqual(targetRow);
    act(() => {
      result.current.closeFormModal();
    });
    expect(result.current.isFormModalOpen).toBe(false);
    expect(result.current.selectedRow).toBeNull();
  });
  it("should orchestrate row deletion dialog states and bypass mutation triggering", () => {
    const { result } = renderHook(() =>
      useBaseDataGrid<any, string>(defaultOptions),
    );
    expect(result.current.isDeleteRowModalOpen).toBe(false);
    expect(result.current.selectedRowToDelete).toBeNull();
    const targetDeleteRow = { _id: "999", title: "Delete Target" };
    act(() => {
      result.current.openDeleteModal(targetDeleteRow);
    });
    expect(result.current.isDeleteRowModalOpen).toBe(true);
    expect(result.current.selectedRowToDelete).toEqual(targetDeleteRow);
    act(() => {
      result.current.closeDeleteRowModal();
    });
    expect(result.current.isDeleteRowModalOpen).toBe(false);
    expect(result.current.selectedRowToDelete).toBeNull();
  });
});
