import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import DashboardIcon from "@mui/icons-material/Dashboard";
import SettingsIcon from "@mui/icons-material/Settings";
import useThemeStore from "../../store/useThemeMode";
import useLogoutAdmin from "../../hooks/auth/useLogoutAccount";
import AdminMenu from "../account/AdminMenu";
import useMenu from "../../hooks/shared/useMenu";
import useModal from "../../hooks/shared/useModal";
import WarningDialog from "../shared/WarningDialog";
import useGetAccount from "../../hooks/auth/useGetAccount";
import { useNavigate } from "react-router";

const RootAppBar = () => {
  const { mutate: logoutMutation, isPending: isLoggingOut } = useLogoutAdmin();
  const { theme, setTheme } = useThemeStore();
  const { open, anchorEl, handleClick, handleCloseMenu } = useMenu();
  const { data: admin, isLoading } = useGetAccount();
  const navigate = useNavigate();
  const {
    isModalOpen: isWarningDialogOpen,
    handleOpenModal: handleOpenWarningDialog,
    handleCloseModal: handleCloseWarningDialog,
  } = useModal();

  return (
    <Box sx={{ flexGrow: 1, mb: 0, bgcolor: "background.paper" }}>
      <AppBar
        position="static"
        sx={{
          width: "100%",
          boxShadow: "none",
          borderBottom: 1,
          borderColor: "divider",
          borderTop: "none",
          bgcolor: "background.paper",
          color: "text.primary",
          zIndex: 1500,
        }}
      >
        <Toolbar
          variant="dense"
          disableGutters
          sx={{
            px: 1,
          }}
        >
          <Box
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                columnGap: 2,
              }}
            >
              <IconButton
                onClick={() => {
                  navigate("/");
                }}
              >
                <DashboardIcon sx={{ color: "primary.main" }} />
              </IconButton>
              <Typography variant="button" sx={{ color: "text.primary" }}>
                Admin Panel
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                columnGap: 3,
              }}
            >
              <IconButton
                color="inherit"
                sx={{ color: "text.primary" }}
                onClick={handleClick}
              >
                <SettingsIcon />
              </IconButton>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      <AdminMenu
        open={open}
        anchorEl={anchorEl}
        onClose={handleCloseMenu}
        onSignOut={() => handleOpenWarningDialog()}
        onThemeToggle={() => setTheme(theme === "dark" ? "light" : "dark")}
        theme={theme}
        admin={admin || null}
        isLoading={isLoading}
      />

      <WarningDialog
        open={isWarningDialogOpen}
        isSubmitting={isLoggingOut}
        onClose={handleCloseWarningDialog}
        onSubmit={() => logoutMutation()}
        title="Sign Out"
        subtitle="Are you sure you want to log out?"
      />
    </Box>
  );
};

export default RootAppBar;
