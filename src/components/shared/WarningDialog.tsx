import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
interface WarningDialogProps {
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
  isSubmitting: boolean;
  title: string;
  subtitle: string;
}
const WarningDialog = ({
  open,
  onClose,
  onSubmit,
  isSubmitting,
  title,
  subtitle,
}: WarningDialogProps) => {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ textTransform: "capitalize" }}>{title}</DialogTitle>

      <DialogContent dividers>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
          <Box>
            <Typography variant="body1" sx={{ textTransform: "capitalize" }}>
              {subtitle}
            </Typography>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          onClick={onSubmit}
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
          {isSubmitting ? "submitting..." : "Submit"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
export default WarningDialog;
