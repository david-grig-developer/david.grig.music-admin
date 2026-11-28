import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  LinearProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import SaveIcon from "@mui/icons-material/Save";
import FilePreview from "../shared/FilePreview";
import { Controller, useForm } from "react-hook-form";
import {
  LocalizationProvider,
  DesktopDatePicker,
  TimePicker,
} from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import {
  addEvent,
  getCitiesSynchronously,
  getCountriesSynchronously,
  updateEvent,
} from "../../api/eventApi";
import type { IEvent } from "../../types/event.types";
import useBaseMutation from "../../hooks/shared/useBaseMutation";
import useUploadProgress from "../../hooks/shared/useUploadProgress";
import {
  eventFormSchema,
  type EventFormSchema,
} from "../../validation/event/eventFormSchema";
import Participants from "./Participants";
import { BaseAutocomplete } from "../shared/BaseAutocomplete";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";
interface EventModalFormProps {
  open: boolean;
  onClose: () => void;
  selectedRow: IEvent | null;
}
export interface GeoOption {
  label: string;
  isoCode?: string;
}
const EventModalForm = ({
  open,
  onClose,
  selectedRow,
}: EventModalFormProps) => {
  const isEditMode = Boolean(selectedRow);
  const { mutateAsync: addAsync, isPending: isAdding } = useBaseMutation({
    mutationFn: addEvent,
    invalidateQueryKey: ["events"],
    options: {
      mutationKey: ["add-event"],
    },
  });
  const { mutateAsync: updateAsync, isPending: isUpdating } = useBaseMutation({
    mutationFn: updateEvent,
    invalidateQueryKey: ["events"],
    options: {
      mutationKey: ["update-event"],
    },
  });
  const isSubmitting = isAdding || isUpdating;
  const { uploadProgress, onUploadProgress } = useUploadProgress();
  const {
    register,
    formState: { errors },
    handleSubmit,
    setValue,
    control,
    watch,
    reset,
  } = useForm<EventFormSchema>({
    defaultValues: {
      title: "",
      subtitle: "",
      date: new Date(),
      time: new Date(),
      place: "",
      country: "",
      city: "",
      location: "",
      posterFile: null,
      deletePosterFile: false,
      participants: [],
      isEdit: false,
    },
    values: {
      title: selectedRow?.title || "",
      subtitle: selectedRow?.subtitle || "",
      date: selectedRow?.date || "",
      time: selectedRow?.time || "",
      place: selectedRow?.place || "",
      country: selectedRow?.country || "",
      city: selectedRow?.city || "",
      location: selectedRow?.location || "",
      posterFile: null,
      deletePosterFile: false,
      participants:
        selectedRow?.participants?.map((participant) => ({
          _id: participant._id,
          fullName: participant.fullName || "",
          role: participant.role || "",
          isLeader: participant.isLeader ?? false,
          avatar: null,
          serverAvatarURL: participant.avatarPreview?.url,
          deleteAvatar: false,
        })) || [],
      isEdit: isEditMode,
    },
    resetOptions: {
      keepDefaultValues: true,
    },
    resolver: zodResolver(eventFormSchema),
  });
  const handleFormSubmit = async (data: EventFormSchema) => {
    selectedRow
      ? await updateAsync({ id: selectedRow._id, body: data, onUploadProgress })
      : await addAsync({ body: data, onUploadProgress });
    reset();
    onClose();
  };
  const selectedCountryLabel = watch("country");
  const countries = useMemo(() => getCountriesSynchronously(), []);
  const countryIsoCode = countries.find(
    (c) => c.label === selectedCountryLabel,
  )?.isoCode;
  const cities = useMemo(() => {
    return countryIsoCode ? getCitiesSynchronously(countryIsoCode) : [];
  }, [countryIsoCode]);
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
          {isEditMode ? "edit event" : "add event"}
        </DialogTitle>
        <DialogContent dividers sx={{ flexGrow: 1, overflowY: "auto" }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <Stack direction={{ xs: "column", sm: "row" }} gap={2}>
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
              </Stack>
              <TextField
                label="Place"
                fullWidth
                error={Boolean(errors.place)}
                helperText={errors.place?.message}
                {...register("place")}
                size="small"
              />

              <Stack direction={{ xs: "column", sm: "row" }} gap={2}>
                <BaseAutocomplete
                  name="country"
                  control={control}
                  errors={errors}
                  options={countries}
                  label="Country"
                  onChange={() => {
                    setValue("city", "");
                  }}
                />

                <BaseAutocomplete
                  name="city"
                  control={control}
                  errors={errors}
                  options={cities}
                  label="City"
                  disabled={!countryIsoCode}
                />
              </Stack>
              <TextField
                {...register("location")}
                label="Exact adrress /  link to map"
                fullWidth
                error={Boolean(errors.location)}
                helperText={errors.location?.message}
              />
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <Stack direction={{ xs: "column", sm: "row" }} gap={2}>
                  <Controller
                    name="date"
                    control={control}
                    render={({
                      field: { value, onChange, ...fieldProps },
                      fieldState: { error },
                    }) => (
                      <DesktopDatePicker
                        {...fieldProps}
                        value={
                          value instanceof Date
                            ? value
                            : value
                              ? new Date(value as string)
                              : null
                        }
                        onChange={(date: Date | null) => {
                          if (date instanceof Date && !isNaN(date.getTime())) {
                            onChange(date.toISOString());
                          } else {
                            onChange("");
                          }
                        }}
                        label="Date *"
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            error: !!error,
                            helperText: error?.message,
                            size: "small",
                          },
                        }}
                      />
                    )}
                  />

                  <Controller
                    name="time"
                    control={control}
                    render={({
                      field: { value, onChange, ...fieldProps },
                      fieldState: { error },
                    }) => (
                      <TimePicker
                        {...fieldProps}
                        value={
                          value instanceof Date
                            ? value
                            : value
                              ? new Date(value as string)
                              : null
                        }
                        onChange={(time: Date | null) => {
                          if (time instanceof Date && !isNaN(time.getTime())) {
                            onChange(time.toISOString());
                          } else {
                            onChange("");
                          }
                        }}
                        label="Time *"
                        slotProps={{
                          textField: {
                            fullWidth: true,
                            error: !!error,
                            helperText: error?.message,
                            size: "small",
                          },
                        }}
                      />
                    )}
                  />
                </Stack>
              </LocalizationProvider>
              <Button
                variant="contained"
                component="label"
                endIcon={<FileUploadIcon />}
                size="small"
                fullWidth={false}
                sx={{ alignSelf: "flex-start" }}
              >
                Select Poster Image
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
              <Participants control={control} />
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
export default EventModalForm;
