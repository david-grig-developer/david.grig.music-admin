import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Switch,
  TextField,
} from "@mui/material";
import type { ISocial } from "../../types/social.types";
import SaveIcon from "@mui/icons-material/Save";
import useBaseMutation from "../../hooks/shared/useBaseMutation";
import { addSocial, updateSocial } from "../../api/socialApi";
import useUploadProgress from "../../hooks/shared/useUploadProgress";
import {
  socialFormSchema,
  type SocialFormSchema,
} from "../../validation/social/socialFormSchema";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
interface SocialModalFormProps {
  open: boolean;
  onClose: () => void;
  selectedRow: ISocial | null;
}
const SocialModalForm = ({
  open,
  onClose,
  selectedRow,
}: SocialModalFormProps) => {
  const isEditMode = Boolean(selectedRow);
  const { mutateAsync: addAsync, isPending: isAdding } = useBaseMutation({
    mutationFn: addSocial,
    invalidateQueryKey: ["socials"],
    options: {
      mutationKey: ["add-social"],
    },
  });
  const { mutateAsync: updateAsync, isPending: isUpdating } = useBaseMutation({
    mutationFn: updateSocial,
    invalidateQueryKey: ["socials"],
    options: {
      mutationKey: ["update-social"],
    },
  });
  const isSubmitting = isAdding || isUpdating;
  const { onUploadProgress } = useUploadProgress();
  const {
    register,
    control,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<SocialFormSchema>({
    defaultValues: {
      name: "",
      url: "",
      isAvailable: true,
    },
    values: {
      name: selectedRow?.name || "",
      url: selectedRow?.url || "",
      isAvailable: selectedRow?.isAvailable ?? true,
    },
    resolver: zodResolver(socialFormSchema),
  });
  const handleFormSubmit = async (data: SocialFormSchema) => {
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
          {isEditMode ? "edit social" : "add social"}
        </DialogTitle>
        <DialogContent dividers sx={{ flexGrow: 1, overflowY: "auto" }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <TextField
                label="name"
                fullWidth
                error={Boolean(errors.name)}
                helperText={errors.name?.message}
                {...register("name")}
                size="small"
              />
              <TextField
                label="url"
                fullWidth
                error={Boolean(errors.url)}
                helperText={errors.url?.message}
                {...register("url")}
                size="small"
              />
              <Controller
                name="isAvailable"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={
                      <Switch
                        checked={Boolean(field.value)}
                        onChange={(e) => field.onChange(e.target.checked)}
                      />
                    }
                    label="Available"
                  />
                )}
              />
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
export default SocialModalForm;
