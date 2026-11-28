import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  LinearProgress,
  TextField,
  Typography,
} from "@mui/material";
import type { IBioSection } from "../../types/bioSection.types";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import SaveIcon from "@mui/icons-material/Save";
import FilePreview from "../shared/FilePreview";
import useBaseMutation from "../../hooks/shared/useBaseMutation";
import { addBioSection, updateBioSection } from "../../api/bioSectionApi";
import useUploadProgress from "../../hooks/shared/useUploadProgress";
import {
  bioSectionFormSchema,
  type BioSectionFormSchema,
} from "../../validation/bio-section/bioSectionFormSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
interface BioSectionModalFormProps {
  open: boolean;
  onClose: () => void;
  selectedRow: IBioSection | null;
}
const BioSectionModalForm = ({
  open,
  onClose,
  selectedRow,
}: BioSectionModalFormProps) => {
  const isEditMode = Boolean(selectedRow);
  const { mutateAsync: addAsync, isPending: isAdding } = useBaseMutation({
    mutationFn: addBioSection,
    invalidateQueryKey: ["bioSections"],
    options: {
      mutationKey: ["add-bioSection"],
    },
  });
  const { mutateAsync: updateAsync, isPending: isUpdating } = useBaseMutation({
    mutationFn: updateBioSection,
    invalidateQueryKey: ["bioSections"],
    options: {
      mutationKey: ["update-bioSection"],
    },
  });
  const isSubmitting = isAdding || isUpdating;
  const { uploadProgress, onUploadProgress } = useUploadProgress();
  const {
    register,
    formState: { errors },
    handleSubmit,
    setValue,
    watch,
    reset,
  } = useForm<BioSectionFormSchema>({
    defaultValues: {
      title: "",
      subtitle: "",
      body: "",
      posterFile: null,
      isEdit: false,
    },
    values: {
      title: selectedRow?.title || "",
      subtitle: selectedRow?.subtitle || "",
      body: selectedRow?.body || "",
      posterFile: null,
      isEdit: isEditMode,
    },
    resolver: zodResolver(bioSectionFormSchema),
  });
  const handleFormSubmit = async (data: BioSectionFormSchema) => {
    selectedRow
      ? await updateAsync({
          id: selectedRow._id,
          body: data,
          onUploadProgress,
        })
      : await addAsync({ body: data, onUploadProgress });
    reset();
    onClose();
  };
  const posterFile = watch("posterFile");
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{ sx: { maxHeight: "calc(100% - 64px)" } }}
    >
      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          overflow: "hidden",
        }}
      >
        <DialogTitle sx={{ textTransform: "capitalize", flexShrink: 0 }}>
          {isEditMode ? "edit bio section" : "add bio section"}
        </DialogTitle>
        <DialogContent dividers sx={{ flexGrow: 1, overflowY: "auto" }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <TextField
                label="title"
                fullWidth
                error={Boolean(errors.title)}
                helperText={errors.title?.message}
                {...register("title")}
                size="small"
              />
              <TextField
                label="subtitle"
                fullWidth
                error={Boolean(errors.subtitle)}
                helperText={errors.subtitle?.message}
                {...register("subtitle")}
                size="small"
              />

              <TextField
                label="body"
                fullWidth
                error={Boolean(errors.body)}
                helperText={errors.body?.message}
                {...register("body")}
                size="small"
                multiline
                rows={3}
              />

              <Button
                variant="contained"
                component="label"
                endIcon={<FileUploadIcon />}
                size="small"
                fullWidth={false}
                sx={{ alignSelf: "flex-start" }}
              >
                Select Poster
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  onChange={(event) =>
                    setValue("posterFile", event.target.files?.[0] || null, {
                      shouldValidate: true,
                    })
                  }
                />
              </Button>
              {errors.posterFile && (
                <Typography color="error" variant="caption">
                  {errors.posterFile.message}
                </Typography>
              )}

              <FilePreview
                localFile={posterFile}
                serverFileUrl={selectedRow?.posterFilePreview?.url}
                type="image"
              />

              {isSubmitting && uploadProgress > 0 && (
                <Box sx={{ width: "100%", mt: 1 }}>
                  <Typography
                    color="text.secondary"
                    variant="body2"
                  >{`uploading: ${uploadProgress}`}</Typography>
                  <LinearProgress
                    variant="determinate"
                    value={uploadProgress}
                  />
                </Box>
              )}
            </Box>
          </Box>
        </DialogContent>

        <DialogActions sx={{ flexShrink: 0 }}>
          <Button onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            endIcon={
              isSubmitting ? (
                <CircularProgress size={20} color="inherit" />
              ) : (
                <SaveIcon />
              )
            }
          >
            {isSubmitting ? "Saving..." : "Save"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
export default BioSectionModalForm;
