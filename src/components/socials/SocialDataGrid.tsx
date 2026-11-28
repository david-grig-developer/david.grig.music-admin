import { Box, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import SocialModalForm from "./SocialModalForm";
import { getSocialColumns } from "./SocialDataGrid.columns";
import DeleteRowModal from "../shared/DeleteRowModal";
import DataGridCustomToolbar from "../shared/DataGridCustomToolbar";
import useBaseDataGrid from "../../hooks/shared/useBaseDataGrid";
import useBaseMutation from "../../hooks/shared/useBaseMutation";
import { getSocials, removeSocial, updateSocial } from "../../api/socialApi";
import muiDataGridCustomStyles from "../../styles/muiDataGridCustomStyles";
import type { SocialsQuerySortBy, ISocial } from "../../types/social.types";
const SocialDataGrid = () => {
  const {
    data: socials,
    isLoadingRows,
    deleteRowAsync,
    isDeletingRow,
    paginationModel,
    setPaginationModel,
    sortModel,
    setSortModel,
    openAddFormModal,
    openUpdateFormModal,
    closeFormModal,
    isFormModalOpen,
    openDeleteModal,
    closeDeleteRowModal,
    isDeleteRowModalOpen,
    selectedRow,
    selectedRowToDelete,
    rowCount,
  } = useBaseDataGrid<ISocial, SocialsQuerySortBy>({
    baseQueryFn: getSocials,
    deleteRowFn: removeSocial,
    deleteRowMutationKey: ["delete-social"],
    queryKeyPrefix: "socials",
    defaultPaginationModel: {
      page: 0,
      pageSize: 5,
    },
    defaultSortModel: {
      field: "createdAt",
      sort: "asc",
    },
  });
  const { mutate: toggleAvailable } = useBaseMutation({
    mutationFn: updateSocial,
    invalidateQueryKey: ["socials"],
    options: {
      mutationKey: ["toggle-social-available"],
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
          rows={socials || []}
          columns={getSocialColumns({
            onEdit: openUpdateFormModal,
            onDelete: openDeleteModal,
            onToggleAvailable: (row, isAvailable) => {
              toggleAvailable({
                id: row._id,
                body: { isAvailable },
              });
            },
          })}
          loading={isLoadingRows}
          rowCount={rowCount}
          editMode="row"
          onProcessRowUpdateError={(error) => {
            console.error("Row update rejected:", error);
          }}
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
              handleAddClick: openAddFormModal,
              title: "Social Links",
            },
            loadingOverlay: { variant: "skeleton", noRowsVariant: "skeleton" },
          }}
          getRowId={(row) => row._id}
          showToolbar
          sx={muiDataGridCustomStyles}
        />
      </Box>

      <SocialModalForm
        open={isFormModalOpen}
        onClose={closeFormModal}
        selectedRow={selectedRow}
      />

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
export default SocialDataGrid;
