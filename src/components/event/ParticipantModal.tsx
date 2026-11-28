import {
  Avatar,
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import useFilePreview from "../../hooks/shared/useFilePreview";
import {
  participantSchema,
  type ParticipantSchema,
} from "../../validation/event/eventFormSchema";
import { Controller, useForm } from "react-hook-form";
import { Delete, PhotoCamera } from "@mui/icons-material";
import { BaseAutocomplete } from "../shared/BaseAutocomplete";
import { MUSIC_INSTRUMENTS } from "../../utils/constants/constats";
import { zodResolver } from "@hookform/resolvers/zod";
interface ParticipantModalProps {
  open: boolean;
  onSubmit: (data: ParticipantSchema) => void;
  onClose: () => void;
  participant:
    | (ParticipantSchema & {
        avatarPreview?: {
          url: string;
        };
      })
    | null;
}
export type ParticipantWithMeta = ParticipantSchema & {
  _id?: string;
  avatarPreview?: {
    url: string;
  };
};
const ParticipantModal = ({
  open,
  onClose,
  onSubmit,
  participant,
}: ParticipantModalProps) => {
  const isEditMode = Boolean(participant);
  const {
    register,
    control,
    formState: { errors },
    handleSubmit,
    setValue,
    watch,
    reset,
  } = useForm<ParticipantSchema>({
    defaultValues: {
      fullName: "",
      role: "",
      isLeader: false,
      avatar: null,
      deleteAvatar: false,
    },
    values: {
      fullName: participant?.fullName || "",
      role: participant?.role || "",
      isLeader: participant?.isLeader || false,
      avatar: null,
      deleteAvatar: false,
    },
    resetOptions: {
      keepDefaultValues: true,
    },
    resolver: zodResolver(participantSchema),
  });
  const handleFormSubmit = (data: ParticipantSchema) => {
    onSubmit(data);
    reset();
    onClose();
  };
  const avatar = watch("avatar");
  const deleteAvatar = watch("deleteAvatar");
  const { fileUrl: localAvatarURL } = useFilePreview(
    avatar || participant?.avatar,
  );
  const currentAvatarUrl = deleteAvatar
    ? undefined
    : localAvatarURL || participant?.serverAvatarURL;
  const firstLetter = participant?.fullName
    ? `${participant.fullName[0].toUpperCase()}`
    : "P";
  const handleRemoveAvatar = () => {
    setValue("avatar", null, { shouldValidate: true });
    if (isEditMode) {
      setValue("deleteAvatar", true);
    }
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
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          overflow: "hidden",
        }}
      >
        <DialogTitle sx={{ textTransform: "capitalize", flexShrink: 0 }}>
          {isEditMode ? "edit participant" : "add participant"}
        </DialogTitle>
        <DialogContent dividers sx={{ flexGrow: 1, overflowY: "auto" }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <TextField
                label="fullName"
                fullWidth
                error={Boolean(errors.fullName)}
                helperText={errors.fullName?.message}
                {...register("fullName")}
                size="small"
              />

              <BaseAutocomplete
                name="role"
                control={control}
                errors={errors}
                options={MUSIC_INSTRUMENTS}
                label="Instrument"
              />

              <Controller
                name={"isLeader"}
                control={control}
                render={({ field: { value, onChange } }) => (
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={Boolean(value)}
                        onChange={onChange}
                        size="small"
                      />
                    }
                    label="Leader"
                    sx={{ minWidth: 100 }}
                  />
                )}
              />

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  mt: 1,
                  mb: 1,
                }}
              >
                <IconButton
                  component="label"
                  sx={{
                    position: "relative",
                    p: 0,
                    width: 140,
                    height: 140,
                    borderRadius: "50%",
                    overflow: "hidden",
                    boxShadow: 2,
                    "&:hover .avatar-overlay": {
                      opacity: 1,
                    },
                  }}
                >
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={(event) =>
                      setValue("avatar", event.target.files?.[0] || null, {
                        shouldValidate: true,
                      })
                    }
                  />

                  <Avatar
                    src={currentAvatarUrl}
                    variant="circular"
                    sx={{
                      width: "100%",
                      height: "100%",
                      bgcolor: "primary.main",
                      fontSize: "2.5rem",
                      fontWeight: "bold",
                    }}
                  >
                    {firstLetter}
                  </Avatar>

                  <Box
                    className="avatar-overlay"
                    sx={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      bgcolor: "rgba(0, 0, 0, 0.4)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      opacity: 0,
                      transition: "opacity 0.2s ease-in-out",
                    }}
                  >
                    <PhotoCamera sx={{ fontSize: "1.8rem" }} />
                  </Box>
                </IconButton>

                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  Click circle to upload photo
                </Typography>
                {currentAvatarUrl && (
                  <Button
                    variant="text"
                    color="error"
                    size="small"
                    startIcon={<Delete />}
                    onClick={handleRemoveAvatar}
                    sx={{ mt: 0.5 }}
                  >
                    Remove Photo
                  </Button>
                )}
              </Box>

              {errors.avatar && (
                <Typography
                  color="error"
                  variant="caption"
                  align="center"
                  sx={{ mt: -2 }}
                >
                  {errors.avatar.message}
                </Typography>
              )}
            </Box>
          </Box>
        </DialogContent>

        <DialogActions sx={{ flexShrink: 0 }}>
          <Button onClick={onClose}>Cancel</Button>
          <Button
            type="button"
            variant="contained"
            startIcon={<SaveIcon />}
            onClick={handleSubmit(handleFormSubmit)}
          >
            {isEditMode ? "Save" : "Add"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
export default ParticipantModal;
