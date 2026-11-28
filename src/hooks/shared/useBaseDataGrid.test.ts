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
  const mockDeleteRowAsync = vi.fn();
  const mockQueryResponse = {
    data: [{ _id: "1", title: "Test Event" }],
    pagination: {
      totalDocuments: 25,
      page: 1,
      limit: 5,
    },
  };
  const defaultOptions = {
    baseQueryFn: mockBaseQueryFn,
    deleteRowFn: mockDeleteRowFn,
    deleteRowMutationKey: ["delete-event"],
    queryKeyPrefix: "events",
  };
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
  it("should initialize with default states and correctly structure query params", () => {
    const { result } = renderHook(() =>
      useBaseDataGrid<any, string>(defaultOptions),
    );
    expect(result.current.data).toEqual(mockQueryResponse.data);
    expect(result.current.rowCount).toBe(25);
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
  it("should reset current page index to zero when sort model changes", () => {
    const { result } = renderHook(() =>
      useBaseDataGrid<any, string>(defaultOptions),
    );
    act(() => {
      result.current.setPaginationModel({ page: 3, pageSize: 5 });
    });
    expect(result.current.paginationModel.page).toBe(3);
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
  it("should handle form modal workflow sequences for addition and update modes", () => {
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
    const rowPayload = { _id: "evt-99", title: "Update Target" };
    act(() => {
      result.current.openUpdateFormModal(rowPayload);
    });
    expect(result.current.isFormModalOpen).toBe(true);
    expect(result.current.selectedRow).toEqual(rowPayload);
    act(() => {
      result.current.closeFormModal();
    });
    expect(result.current.isFormModalOpen).toBe(false);
    expect(result.current.selectedRow).toBeNull();
  });
  it("should orchestrate row deletion flow modal sequences independently", () => {
    const { result } = renderHook(() =>
      useBaseDataGrid<any, string>(defaultOptions),
    );
    expect(result.current.isDeleteRowModalOpen).toBe(false);
    expect(result.current.selectedRowToDelete).toBeNull();
    const rowPayloadToDelete = { _id: "evt-100", title: "Delete Target" };
    act(() => {
      result.current.openDeleteModal(rowPayloadToDelete);
    });
    expect(result.current.isDeleteRowModalOpen).toBe(true);
    expect(result.current.selectedRowToDelete).toEqual(rowPayloadToDelete);
    act(() => {
      result.current.closeDeleteRowModal();
    });
    expect(result.current.isDeleteRowModalOpen).toBe(false);
    expect(result.current.selectedRowToDelete).toBeNull();
  });
});
