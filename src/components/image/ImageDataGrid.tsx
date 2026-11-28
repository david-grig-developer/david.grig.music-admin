import { Box, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import ImageModalForm from "./ImageModalForm";
import { getImageColumns } from "./ImageDataGrid.columns";
import FilePreviewDrawer from "../shared/FilePreviewDrawer";
import DeleteRowModal from "../shared/DeleteRowModal";
import useFilePreviewDrawer from "../../hooks/shared/useFilePreviewDrawer";
import useBaseDataGrid from "../../hooks/shared/useBaseDataGrid";
import { getImages, removeImage } from "../../api/imageApi";
import DataGridCustomToolbar from "../shared/DataGridCustomToolbar";
import muiDataGridCustomStyles from "../../styles/muiDataGridCustomStyles";
import type { IImage, ImagesQuerySortBy } from "../../types/image.types";
const ImageDataGrid = () => {
  const {
    data: images,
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
  } = useBaseDataGrid<IImage, ImagesQuerySortBy>({
    baseQueryFn: getImages,
    deleteRowFn: removeImage,
    deleteRowMutationKey: ["delete-image"],
    queryKeyPrefix: "images",
    defaultPaginationModel: {
      page: 0,
      pageSize: 5,
    },
    defaultSortModel: {
      field: "createdAt",
      sort: "asc",
    },
  });
  const { filePreview, openFilePreview, closeFilePreview } =
    useFilePreviewDrawer();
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
          rows={images || []}
          columns={getImageColumns({
            onEdit: openUpdateFormModal,
            onDelete: openDeleteModal,
            onFilePreviewClick: openFilePreview,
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
            toolbar: { handleAddClick: openAddFormModal, title: "Images" },
            loadingOverlay: { variant: "skeleton", noRowsVariant: "skeleton" },
          }}
          getRowId={(row) => row._id}
          showToolbar
          sx={muiDataGridCustomStyles}
        />
      </Box>

      <ImageModalForm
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

      <FilePreviewDrawer filePreview={filePreview} onClose={closeFilePreview} />
    </Box>
  );
};
export default ImageDataGrid;
