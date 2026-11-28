import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import type { IContact } from "../../types/contact.types";
import SaveIcon from "@mui/icons-material/Save";
import useBaseMutation from "../../hooks/shared/useBaseMutation";
import { addContact, updateContact } from "../../api/contactApi";
import useUploadProgress from "../../hooks/shared/useUploadProgress";
import {
  contactFormSchema,
  type ContactFormSchema,
} from "../../validation/contact/contactFormSchema";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
interface ContactModalFormProps {
  open: boolean;
  onClose: () => void;
  selectedRow: IContact | null;
}
const typeOptions: Record<string, ContactFormSchema["type"]>[] = [
  { label: "email", value: "email" },
  { label: "phone", value: "phone" },
  { label: "address", value: "address" },
];
const ContactModalForm = ({
  open,
  onClose,
  selectedRow,
}: ContactModalFormProps) => {
  const isEditMode = Boolean(selectedRow);
  const { mutateAsync: addAsync, isPending: isAdding } = useBaseMutation({
    mutationFn: addContact,
    invalidateQueryKey: ["contacts"],
    options: {
      mutationKey: ["add-contact"],
    },
  });
  const { mutateAsync: updateAsync, isPending: isUpdating } = useBaseMutation({
    mutationFn: updateContact,
    invalidateQueryKey: ["contacts"],
    options: {
      mutationKey: ["update-contact"],
    },
  });
  const isSubmitting = isAdding || isUpdating;
  const { onUploadProgress } = useUploadProgress();
  const {
    register,
    control,
    formState: { errors },
    handleSubmit,
    watch,
    reset,
  } = useForm<ContactFormSchema>({
    defaultValues: {
      type: "email",
      label: "",
      value: "",
      link: "",
      isEdit: false,
    },
    values: {
      type: selectedRow?.type || "email",
      label: selectedRow?.label || "",
      value: selectedRow?.value || "",
      link: selectedRow?.link || "",
      isEdit: isEditMode,
    },
    resolver: zodResolver(contactFormSchema),
  });
  const type = watch("type");
  const renderValueByType = (type: ContactFormSchema["type"]) => {
    switch (type) {
      case "email":
        return (
          <TextField
            label="email"
            fullWidth
            error={Boolean(errors.value)}
            helperText={errors.value?.message}
            {...register("value")}
            size="small"
          />
        );
      case "phone":
        return (
          <TextField
            label="phone"
            fullWidth
            error={Boolean(errors.value)}
            helperText={errors.value?.message}
            {...register("value")}
            size="small"
          />
        );
      case "address":
        return (
          <TextField
            label="address"
            fullWidth
            error={Boolean(errors.value)}
            helperText={errors.value?.message}
            {...register("value")}
            size="small"
          />
        );
      default:
        return null;
    }
  };
  const handleFormSubmit = async (data: ContactFormSchema) => {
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
          {isEditMode ? "edit contact" : "add contact"}
        </DialogTitle>
        <DialogContent dividers sx={{ flexGrow: 1, overflowY: "auto" }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <Box sx={{ minWidth: 120 }}>
                <Controller
                  control={control}
                  name="type"
                  render={({ field }) => (
                    <FormControl fullWidth>
                      <InputLabel id="type-select-label">Type</InputLabel>
                      <Select
                        labelId="type-select-label"
                        id="type-select"
                        {...field}
                        value={field.value}
                        onChange={field.onChange}
                      >
                        {typeOptions.map((option) => (
                          <MenuItem key={option.value} value={option.value}>
                            {option.label}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  )}
                />
              </Box>
              <TextField
                label="label"
                fullWidth
                error={Boolean(errors.label)}
                helperText={errors.label?.message}
                {...register("label")}
                size="small"
              />
              {renderValueByType(type)}

              <TextField
                label="link"
                fullWidth
                error={Boolean(errors.link)}
                helperText={errors.link?.message}
                {...register("link")}
                size="small"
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
export default ContactModalForm;
