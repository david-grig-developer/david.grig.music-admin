import { type GridSortModel } from "@mui/x-data-grid";
import { useCallback, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useBaseMutation from "./useBaseMutation";
type SortOrder = "asc" | "desc";
export interface QueryFnResponse<BaseGridRow> {
  data: BaseGridRow[];
  pagination: {
    totalDocuments: number;
    page: number;
    limit: number;
  };
}
export interface BaseQueryFnParams<SortByOptions> {
  page: number;
  limit: number;
  sort_by: SortByOptions;
  order: SortOrder;
}
type UseBaseDataGridOptions<BaseGridRow, SortByOptions extends string> = {
  baseQueryFn: (
    params: BaseQueryFnParams<SortByOptions>,
  ) => Promise<QueryFnResponse<BaseGridRow>>;
  queryKeyPrefix: string;
  deleteRowFn: (id: string) => Promise<{
    message: string;
  }>;
  deleteRowMutationKey: unknown[];
  defaultPaginationModel?: {
    page: number;
    pageSize: number;
  };
  defaultSortModel?: {
    field: SortByOptions;
    sort: SortOrder;
  };
};
const useBaseDataGrid = <BaseGridRow, SortByOptions extends string>({
  baseQueryFn,
  deleteRowFn,
  deleteRowMutationKey,
  queryKeyPrefix,
  defaultPaginationModel = { page: 0, pageSize: 5 },
  defaultSortModel = { field: "createdAt" as SortByOptions, sort: "asc" },
}: UseBaseDataGridOptions<BaseGridRow, SortByOptions>) => {
  const [paginationModel, setPaginationModel] = useState({
    page: defaultPaginationModel.page,
    pageSize: defaultPaginationModel.pageSize,
  });
  const [sortModel, setSortModel] = useState<GridSortModel>([
    {
      field: defaultSortModel.field,
      sort: defaultSortModel.sort,
    },
  ]);
  const activeSort = sortModel[0];
  const defaultField = defaultSortModel.field;
  const queryParams = useMemo(
    () => ({
      page: paginationModel.page + 1,
      limit: paginationModel.pageSize,
      sort_by: (activeSort?.field as SortByOptions) || defaultField,
      order: (activeSort?.sort as SortOrder) || "asc",
    }),
    [paginationModel, defaultField, activeSort?.field, activeSort?.sort],
  );
  const handleSortModelChange = useCallback((newSortModel: GridSortModel) => {
    setSortModel(newSortModel);
    setPaginationModel((prev) => ({ ...prev, page: 0 }));
  }, []);
  const { mutateAsync: deleteRowAsync, isPending: isDeleting } =
    useBaseMutation({
      mutationFn: deleteRowFn,
      invalidateQueryKey: [queryKeyPrefix],
      options: {
        mutationKey: deleteRowMutationKey,
      },
    });
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteRowModalOpen, setIsDeleteRowModalOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState<BaseGridRow | null>(null);
  const [selectedRowToDelete, setSelectedRowToDelete] =
    useState<BaseGridRow | null>(null);
  const { data, isLoading } = useQuery<QueryFnResponse<BaseGridRow>>({
    queryFn: () => baseQueryFn(queryParams),
    queryKey: [queryKeyPrefix, queryParams],
    staleTime: 1000 * 60,
  });
  const openAddFormModal = useCallback(() => {
    setIsFormModalOpen(true);
    setSelectedRow(null);
  }, []);
  const openUpdateFormModal = useCallback((row: BaseGridRow) => {
    setIsFormModalOpen(true);
    setSelectedRow(row);
  }, []);
  const openDeleteModal = useCallback((row: BaseGridRow) => {
    setIsDeleteRowModalOpen(true);
    setSelectedRowToDelete(row);
  }, []);
  const closeFormModal = useCallback(() => {
    setIsFormModalOpen(false);
    setSelectedRow(null);
  }, []);
  const closeDeleteRowModal = useCallback(() => {
    setIsDeleteRowModalOpen(false);
    setSelectedRowToDelete(null);
  }, []);
  return {
    data: data?.data,
    rowCount: data?.pagination?.totalDocuments || 0,
    deleteRowAsync,
    isDeletingRow: isDeleting,
    paginationModel,
    setPaginationModel,
    sortModel,
    setSortModel: handleSortModelChange,
    selectedRow,
    selectedRowToDelete,
    isFormModalOpen,
    openAddFormModal,
    openUpdateFormModal,
    closeFormModal,
    isDeleteRowModalOpen,
    openDeleteModal,
    closeDeleteRowModal,
    queryParams,
    isLoadingRows: isLoading,
  };
};
export default useBaseDataGrid;
