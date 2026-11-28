import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  TextField,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import useBaseMutation from "../../hooks/shared/useBaseMutation";
import { updatePassword } from "../../api/accountApi";
import {
  updatePasswordSchema,
  type UpdatePasswordSchema,
} from "../../validation/account/updatePasswordSchema";
import usePasswordVisibility from "../../hooks/shared/usePasswordVisibility";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
interface UpdatePasswordFormProps {
  adminId: string;
}
const UpdatePasswordForm = ({ adminId }: UpdatePasswordFormProps) => {
  const { mutate, isPending: isSubmitting } = useBaseMutation({
    mutationFn: updatePassword,
    invalidateQueryKey: ["admin"],
    options: {
      mutationKey: ["update-password"],
    },
  });
  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<UpdatePasswordSchema>({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    resolver: zodResolver(updatePasswordSchema),
  });
  const {
    passwordVisible: showCurrentPassword,
    togglePasswordVisibility: toggleShowCurrentPassword,
  } = usePasswordVisibility();
  const {
    passwordVisible: showNewPassword,
    togglePasswordVisibility: toggleShowNewPassword,
  } = usePasswordVisibility();
  const {
    passwordVisible: showConfirmPassword,
    togglePasswordVisibility: toggleShowConfirmPassword,
  } = usePasswordVisibility();
  const handleFormSubmit = (data: UpdatePasswordSchema) => {
    mutate({ id: adminId, body: data });
  };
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
      <Box sx={{ display: "flex", flexDirection: "column", gap: 3, mb: 4 }}>
        <TextField
          {...register("currentPassword")}
          helperText={errors.currentPassword?.message || " "}
          error={Boolean(errors.currentPassword)}
          type={showCurrentPassword ? "text" : "password"}
          variant="standard"
          size="small"
          label="Current password"
          fullWidth
          disabled={isSubmitting}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end" sx={{ outline: "none" }}>
                  <IconButton onClick={toggleShowCurrentPassword} edge="end">
                    {showCurrentPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          {...register("newPassword")}
          helperText={errors.newPassword?.message || " "}
          error={Boolean(errors.newPassword)}
          type={showNewPassword ? "text" : "password"}
          variant="standard"
          size="small"
          label="New Password"
          fullWidth
          disabled={isSubmitting}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end" sx={{ outline: "none" }}>
                  <IconButton onClick={toggleShowNewPassword} edge="end">
                    {showNewPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <TextField
          {...register("confirmPassword")}
          helperText={errors.confirmPassword?.message || " "}
          error={Boolean(errors.confirmPassword)}
          type={showConfirmPassword ? "text" : "password"}
          variant="standard"
          size="small"
          label="Confirm Password"
          fullWidth
          disabled={isSubmitting}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end" sx={{ outline: "none" }}>
                  <IconButton onClick={toggleShowConfirmPassword} edge="end">
                    {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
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
        {isSubmitting ? "Saving..." : "Save"}
      </Button>
    </form>
  );
};
export default UpdatePasswordForm;
