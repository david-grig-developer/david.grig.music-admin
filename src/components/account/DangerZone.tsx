import { useState } from "react";
import { Box, Typography, Button, Divider } from "@mui/material";
import DeleteAccountConfirmDialog from "./DeleteAccountFormDialog";
type DangerZoneProps = {
  adminId: string;
  onParentModalClose: () => void;
};
export const DangerZone = ({
  adminId,
  onParentModalClose,
}: DangerZoneProps) => {
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  return (
    <>
      <Divider sx={{ mt: 4, mb: 2 }} />

      <Typography
        variant="caption"
        color="error.main"
        fontWeight="700"
        sx={{
          display: "block",
          mb: 2,
          textTransform: "uppercase",
          letterSpacing: 0.5,
        }}
      >
        Danger Zone
      </Typography>

      <Box
        sx={{
          p: 2,
          border: "1px solid",
          borderColor: "error.light",
          borderRadius: 2,
          bgcolor: "error.lighter",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="body2" fontWeight="600" color="error.main">
            Delete Account
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Permanently remove your artist profile and all hosted music
            portfolio data.
          </Typography>
        </Box>
        <Button
          variant="outlined"
          color="error"
          size="small"
          onClick={() => setIsDeleteConfirmOpen(true)}
        >
          Delete
        </Button>
      </Box>

      <DeleteAccountConfirmDialog
        open={isDeleteConfirmOpen}
        onClose={() => setIsDeleteConfirmOpen(false)}
        adminId={adminId}
        onMainModalClose={onParentModalClose}
      />
    </>
  );
};
export default DangerZone;
