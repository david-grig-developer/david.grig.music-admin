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
import FileUploadIcon from "@mui/icons-material/FileUpload";
import SaveIcon from "@mui/icons-material/Save";
import FilePreview from "../shared/FilePreview";
import type { IVideo } from "../../types/video.types";
import { addVideo, updateVideo } from "../../api/videoApi";
import useUploadProgress from "../../hooks/shared/useUploadProgress";
import {
  videoFormSchema,
  type VideoFormSchema,
} from "../../validation/video/videoFormSchema";
import useBaseMutation from "../../hooks/shared/useBaseMutation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
interface VideoModalFormProps {
  open: boolean;
  onClose: () => void;
  selectedRow: IVideo | null;
}
const VideoModalForm = ({
  open,
  onClose,
  selectedRow,
}: VideoModalFormProps) => {
  const isEditMode = Boolean(selectedRow);
  const { mutateAsync: addAsync, isPending: isAdding } = useBaseMutation({
    mutationFn: addVideo,
    invalidateQueryKey: ["videos"],
    options: {
      mutationKey: ["add-video"],
    },
  });
  const { mutateAsync: updateAsync, isPending: isUpdating } = useBaseMutation({
    mutationFn: updateVideo,
    invalidateQueryKey: ["videos"],
    options: {
      mutationKey: ["update-video"],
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
  } = useForm<VideoFormSchema>({
    defaultValues: {
      title: "",
      subtitle: "",
      file: null,
      posterFile: null,
      isEdit: false,
    },
    values: {
      title: selectedRow?.title || "",
      subtitle: selectedRow?.subtitle || "",
      file: null,
      posterFile: null,
      isEdit: isEditMode,
    },
    resolver: zodResolver(videoFormSchema),
  });
  const file = watch("file");
  const posterFile = watch("posterFile");
  const handleFormSubmit = async (data: VideoFormSchema) => {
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
          {isEditMode ? "edit video" : "add video track"}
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

              <Button
                variant="contained"
                component="label"
                endIcon={<FileUploadIcon />}
                size="small"
                fullWidth={false}
                sx={{ alignSelf: "flex-start" }}
              >
                Choose Video File
                <input
                  type="file"
                  hidden
                  accept="video/*"
                  onChange={(event) =>
                    setValue("file", event.target.files?.[0] || null, {
                      shouldValidate: true,
                    })
                  }
                />
              </Button>
              {errors.file && (
                <Typography color="error" variant="caption">
                  {errors.file.message}
                </Typography>
              )}

              <FilePreview
                localFile={file}
                serverFileUrl={selectedRow?.filePreview?.url}
                type="video"
              />

              <Button
                variant="contained"
                component="label"
                endIcon={<FileUploadIcon />}
                size="small"
                fullWidth={false}
                sx={{ alignSelf: "flex-start" }}
              >
                Choose Poster Image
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
export default VideoModalForm;
