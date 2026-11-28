import {
  Avatar,
  Box,
  Button,
  CircularProgress,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import type { IProfile } from "../../types/account.types";
import SaveIcon from "@mui/icons-material/Save";
import useFilePreview from "../../hooks/shared/useFilePreview";
import useBaseMutation from "../../hooks/shared/useBaseMutation";
import { updateProfile } from "../../api/accountApi";
import useUploadProgress from "../../hooks/shared/useUploadProgress";
import {
  profileSchema,
  type ProfileSchema,
} from "../../validation/account/profileSchema";
import { PhotoCamera } from "@mui/icons-material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
interface UpdateProfileFormProps {
  profile: IProfile;
}
const UpdateProfileForm = ({ profile }: UpdateProfileFormProps) => {
  const avatarUrlFromServer = profile?.avatarFilePreview?.url;
  const { mutate: update, isPending: isSubmitting } = useBaseMutation({
    mutationFn: updateProfile,
    invalidateQueryKey: ["admin"],
    options: {
      mutationKey: ["update-profile"],
    },
  });
  const { onUploadProgress } = useUploadProgress();
  const {
    register,
    formState: { errors },
    handleSubmit,
    setValue,
    watch,
  } = useForm<ProfileSchema>({
    defaultValues: {
      firstName: profile.firstName || "",
      lastName: profile.lastName || "",
      avatar: null,
    },
    resolver: zodResolver(profileSchema),
  });
  const handleFormSubmit = (data: ProfileSchema) => {
    update({ id: profile._id, body: data, onUploadProgress });
  };
  const avatar = watch("avatar");
  const { fileUrl: avatarUrl } = useFilePreview(avatar, avatarUrlFromServer);
  const firstTwoLetters =
    profile?.firstName && profile?.lastName
      ? `${profile.firstName[0].toUpperCase()} ${profile.lastName[0].toUpperCase()}`
      : "A";
  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        overflow: "hidden",
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <TextField
          label="firstname"
          fullWidth
          error={Boolean(errors.firstName)}
          helperText={errors.firstName?.message || ""}
          {...register("firstName")}
          size="small"
          variant="standard"
        />

        <TextField
          label="lastname"
          fullWidth
          error={Boolean(errors.lastName)}
          helperText={errors.lastName?.message || ""}
          {...register("lastName")}
          size="small"
          variant="standard"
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
            disabled={isSubmitting}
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
              disabled={isSubmitting}
              onChange={(event) =>
                setValue("avatar", event.target.files?.[0] || null, {
                  shouldValidate: true,
                })
              }
            />

            <Avatar
              src={avatarUrl ? avatarUrl : undefined}
              variant="circular"
              sx={{
                width: "100%",
                height: "100%",
                bgcolor: "primary.main",
                fontSize: "2.5rem",
                fontWeight: "bold",
              }}
            >
              {firstTwoLetters}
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

          <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
            Click circle to upload photo
          </Typography>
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
        {isSubmitting ? "Updating..." : "Update"}
      </Button>
    </form>
  );
};
export default UpdateProfileForm;
