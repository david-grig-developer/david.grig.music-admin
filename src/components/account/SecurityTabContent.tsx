import { Box, Typography, Divider } from "@mui/material";
import { LockOutlined, MailOutline } from "@mui/icons-material";
import UpdateEmailForm from "./UpdateEmailForm";
import UpdatePasswordForm from "./UpdatePasswordForm";
import DangerZone from "./DangerZone";
type SecurityTabContentProps = {
  adminId: string;
  email: string;
  onCloseAll: () => void;
};
export const SecurityTabContent = ({
  adminId,
  email,
  onCloseAll,
}: SecurityTabContentProps) => {
  return (
    <Box
      sx={{ display: "flex", flexDirection: "column", gap: 4, height: "100%" }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
          <MailOutline color="action" fontSize="small" />
          <Typography variant="subtitle1" fontWeight="600">
            Email Address
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Your current email address is <strong>{email}</strong>. This is used
          for signing in and notifications.
        </Typography>

        <UpdateEmailForm adminId={adminId} currentEmail={email} />
      </Box>

      <Divider />

      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
          <LockOutlined color="action" fontSize="small" />
          <Typography variant="subtitle1" fontWeight="600">
            Password
          </Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Change your password regularly to keep your musician portfolio
          dashboard secure.
        </Typography>

        <UpdatePasswordForm adminId={adminId} />
      </Box>

      <Box sx={{ mt: "auto", pt: 2 }}>
        <DangerZone adminId={adminId} onParentModalClose={onCloseAll} />
      </Box>
    </Box>
  );
};
export default SecurityTabContent;
