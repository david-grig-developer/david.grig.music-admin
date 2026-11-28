import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  CircularProgress,
} from "@mui/material";
import { Visibility, VisibilityOff, WarningAmber } from "@mui/icons-material";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  deleteAccountSchema,
  type DeleteAccountSchema,
} from "../../validation/account/deleteAccountSchema";
import useBaseMutation from "../../hooks/shared/useBaseMutation";
import { deleteAccount } from "../../api/accountApi";
import usePasswordVisibility from "../../hooks/shared/usePasswordVisibility";
type DeleteAccountFormDialogProps = {
  open: boolean;
  onClose: () => void;
  adminId: string;
  onMainModalClose: () => void;
};
export const DeleteAccountFormDialog = ({
  open,
  onClose,
  adminId,
}: DeleteAccountFormDialogProps) => {
  const { mutate, isPending: isSubmitting } = useBaseMutation({
    mutationFn: deleteAccount,
    invalidateQueryKey: ["admin"],
    options: {
      mutationKey: ["update-account"],
    },
  });
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<DeleteAccountSchema>({
    resolver: zodResolver(deleteAccountSchema),
    defaultValues: { password: "" },
  });
  const onSubmit = (data: DeleteAccountSchema) => {
    mutate({ id: adminId, body: data });
  };
  const { passwordVisible, togglePasswordVisibility } = usePasswordVisibility();
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            color: "error.main",
          }}
        >
          <WarningAmber color="error" />
          <Typography variant="h6" fontWeight="700">
            Delete Account Permanently?
          </Typography>
        </DialogTitle>

        <DialogContent
          sx={{ display: "flex", flexDirection: "column", gap: 2.5, pt: 1 }}
        >
          <Typography variant="body2" color="text.primary" fontWeight="500">
            This action is absolute and cannot be undone.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            All your profile configurations, uploaded audio tracks, images, and
            subscriber meta-data will be permanently erased from the system
            database.
          </Typography>
          <Typography variant="body2" color="error.main" fontWeight="600">
            To confirm account deletion, please enter your current password
            below:
          </Typography>

          <Controller
            name="password"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Current Password"
                variant="outlined"
                size="small"
                fullWidth
                disabled={isSubmitting}
                type={passwordVisible ? "text" : "password"}
                error={!!errors.password}
                helperText={errors.password?.message || " "}
                slotProps={{
                  input: {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => togglePasswordVisibility()}
                          edge="end"
                          size="small"
                          disabled={isSubmitting}
                        >
                          {passwordVisible ? (
                            <VisibilityOff fontSize="small" />
                          ) : (
                            <Visibility fontSize="small" />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
              />
            )}
          />
        </DialogContent>

        <DialogActions sx={{ px: 2, py: 1.5 }}>
          <Button
            onClick={onClose}
            variant="outlined"
            color="inherit"
            size="small"
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="error"
            disabled={isSubmitting}
            startIcon={
              isSubmitting ? (
                <CircularProgress size={16} color="inherit" />
              ) : null
            }
          >
            {isSubmitting ? "Deleting..." : "Permanently Delete"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};
export default DeleteAccountFormDialog;
