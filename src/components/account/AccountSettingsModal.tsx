import { useState } from "react";
import {
  Dialog,
  DialogContent,
  Box,
  Tabs,
  Tab,
  Typography,
  IconButton,
  useMediaQuery,
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";
import { PersonOutline, LockOutlined, Close } from "@mui/icons-material";
import SecurityTabContent from "./SecurityTabContent";
import UpdateProfileForm from "./UpdateProfileForm";
import type { IAccount } from "../../types/account.types";

interface AccountSettingsModalProps {
  open: boolean;
  onClose: () => void;
  admin: IAccount;
}

const AccountSettingsModal = ({
  open,
  onClose,
  admin,
}: AccountSettingsModalProps) => {
  const [tabIndex, setTabIndex] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { _id: id, email, profile } = admin;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      PaperProps={{
        sx: {
          borderRadius: 0,
          border: 1,
          borderColor: "divider",
          height: { xs: "auto", md: 600 },
          maxHeight: { xs: "calc(100% - 24px)", md: "calc(100% - 64px)" },
          m: { xs: 1.5, sm: 3 },
          overflow: "hidden",
        },
      }}
    >
      <IconButton
        onClick={onClose}
        aria-label="Close settings"
        sx={{
          position: "absolute",
          top: { xs: 10, md: 16 },
          right: { xs: 10, md: 16 },
          borderRadius: 0,
          color: "text.secondary",
          zIndex: 10,
        }}
        size="small"
      >
        <Close fontSize="small" />
      </IconButton>

      <DialogContent
        sx={{
          p: 0,
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          height: "100%",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            width: { xs: "100%", md: 240 },
            flexShrink: 0,
            bgcolor:
              theme.palette.mode === "dark"
                ? "rgba(255,255,255,0.02)"
                : "rgba(0,0,0,0.02)",
            borderRight: { xs: 0, md: 1 },
            borderBottom: { xs: 1, md: 0 },
            borderColor: "divider",
            px: { xs: 2, md: 3 },
            pt: { xs: 2, md: 4 },
            pb: { xs: 0, md: 3 },
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Typography
            variant="caption"
            color="text.secondary"
            fontWeight="700"
            sx={{
              px: { xs: 0.5, md: 1 },
              mb: { xs: 1, md: 2 },
              fontFamily: '"JetBrains Mono", monospace',
              textTransform: "uppercase",
              letterSpacing: 1.2,
            }}
          >
            Settings
          </Typography>

          <Tabs
            orientation={isMobile ? "horizontal" : "vertical"}
            variant={isMobile ? "scrollable" : "standard"}
            scrollButtons={false}
            value={tabIndex}
            onChange={(_, newValue) => setTabIndex(newValue)}
            sx={{
              flexGrow: 1,
              minHeight: { xs: 42, md: "auto" },
              "& .MuiTabs-indicator": isMobile
                ? { height: 2 }
                : { left: 0, right: "auto", width: 2 },
              "& .MuiTab-root": {
                alignItems: isMobile ? "center" : "flex-start",
                textAlign: "left",
                justifyContent: "flex-start",
                pl: { xs: 1.5, md: 1.5 },
                pr: { xs: 2, md: 1.5 },
                borderRadius: 0,
                minHeight: { xs: 42, md: 44 },
                py: 1,
                fontSize: { xs: "0.85rem", md: "0.9rem" },
                textTransform: "none",
                fontWeight: 500,
                color: "text.secondary",
                "&.Mui-selected": {
                  color: "primary.main",
                  bgcolor: alpha(theme.palette.primary.main, 0.1),
                },
              },
            }}
          >
            <Tab
              icon={<PersonOutline fontSize="small" />}
              iconPosition="start"
              label="Profile Info"
            />
            <Tab
              icon={<LockOutlined fontSize="small" />}
              iconPosition="start"
              label="Security & Sign In"
            />
          </Tabs>
        </Box>

        <Box
          sx={{
            flexGrow: 1,
            minWidth: 0,
            p: { xs: 2.5, sm: 3, md: 4 },
            display: "flex",
            flexDirection: "column",
            overflowY: "auto",
          }}
        >
          {tabIndex === 0 && (
            <Box>
              <Typography variant="h6" fontWeight="600" sx={{ mb: 0.5 }}>
                Profile Details
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: { xs: 2.5, md: 4 } }}
              >
                Manage your public artist identity, first name, last name, and
                photo.
              </Typography>

              <UpdateProfileForm profile={profile} />
            </Box>
          )}

          {tabIndex === 1 && (
            <Box
              sx={{ display: "flex", flexDirection: "column", height: "100%" }}
            >
              <Box sx={{ mb: { xs: 2.5, md: 4 } }}>
                <Typography variant="h6" fontWeight="600" sx={{ mb: 0.5 }}>
                  Security & Credentials
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Update your account email address and change login password.
                </Typography>
              </Box>

              <SecurityTabContent
                adminId={id}
                email={email}
                onCloseAll={onClose}
              />
            </Box>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default AccountSettingsModal;
