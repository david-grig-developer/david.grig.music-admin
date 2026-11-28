import { Box, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { getSubscriptionColumns } from "./SubscriptionDataGrid.columns";
import DeleteRowModal from "../shared/DeleteRowModal";
import muiDataGridCustomStyles from "../../styles/muiDataGridCustomStyles";
import DataGridCustomToolbar from "../shared/DataGridCustomToolbar";
import useBaseDataGrid from "../../hooks/shared/useBaseDataGrid";
import {
  getSubscriptions,
  removeSubscription,
} from "../../api/subscriptionApi";
import type {
  ISubscription,
  SubscriptionsQuerySortBy,
} from "../../types/subscription.types";

const SubscriptionDataGrid = () => {
  const {
    data: subscriptions,
    isLoadingRows,
    deleteRowAsync,
    isDeletingRow,
    paginationModel,
    setPaginationModel,
    sortModel,
    setSortModel,
    openDeleteModal,
    closeDeleteRowModal,
    isDeleteRowModalOpen,
    selectedRowToDelete,
    rowCount,
  } = useBaseDataGrid<ISubscription, SubscriptionsQuerySortBy>({
    baseQueryFn: getSubscriptions,
    deleteRowFn: removeSubscription,
    deleteRowMutationKey: ["delete-subscription"],
    queryKeyPrefix: "subscriptions",
    defaultPaginationModel: {
      page: 0,
      pageSize: 5,
    },
    defaultSortModel: {
      field: "createdAt",
      sort: "asc",
    },
  });

  return (
    <Box
      sx={{
        display: "flex",
        height: "100%",
        width: "100%",
        overflow: "hidden",
        position: "relative",
        flexGrow: 1,
      }}
    >
      <Box
        component={"main"}
        sx={{
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          width: 0,
          minWidth: 0,
          height: "100%",
          overflow: "hidden",
          transition: (theme) =>
            theme.transitions.create(["flex-grow", "width"], {
              easing: theme.transitions.easing.sharp,
              duration: theme.transitions.duration.leavingScreen,
            }),
          marginRight: 0,
        }}
      >
        <DataGrid
          rows={subscriptions || []}
          columns={getSubscriptionColumns({
            onDelete: openDeleteModal,
          })}
          loading={isLoadingRows}
          rowCount={rowCount}
          slots={{
            toolbar: DataGridCustomToolbar,
            noRowsOverlay: () => (
              <Box
                sx={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <Typography variant="subtitle1">No Rows</Typography>
              </Box>
            ),
          }}
          paginationMode="server"
          paginationModel={paginationModel}
          onPaginationModelChange={(newModel) => setPaginationModel(newModel)}
          sortingMode="server"
          sortModel={sortModel}
          onSortModelChange={(newModel) => setSortModel(newModel)}
          pageSizeOptions={[5, 10, 20]}
          slotProps={{
            toolbar: {
              title: "Subscriptions",
            },
            loadingOverlay: { variant: "skeleton", noRowsVariant: "skeleton" },
          }}
          getRowId={(row) => row._id}
          showToolbar
          sx={muiDataGridCustomStyles}
        />
      </Box>

      <DeleteRowModal
        open={isDeleteRowModalOpen}
        onClose={closeDeleteRowModal}
        isSubmitting={isDeletingRow}
        onSubmit={async () => {
          if (selectedRowToDelete?._id) {
            await deleteRowAsync(selectedRowToDelete._id);
            closeDeleteRowModal();
          }
        }}
      />
    </Box>
  );
};

export default SubscriptionDataGrid;
