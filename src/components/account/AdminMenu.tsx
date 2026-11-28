import {
  Avatar,
  Box,
  Chip,
  Divider,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Skeleton,
  Typography,
} from "@mui/material";
import { DarkMode, LightMode, Logout, Settings } from "@mui/icons-material";
import type { IAccount } from "../../types/account.types";
import type { Theme } from "../../store/useThemeMode";
import useModal from "../../hooks/shared/useModal";
import AccountSettingsModal from "./AccountSettingsModal";
type AdminMenuProps = {
  open: boolean;
  anchorEl: HTMLElement | null;
  onClose: () => void;
  admin: IAccount | null;
  isLoading: boolean;
  onSignOut: () => void;
  onThemeToggle: () => void;
  theme: Theme;
};
const AdminMenu = ({
  open,
  anchorEl,
  onClose,
  admin,
  isLoading = false,
  onSignOut,
  onThemeToggle,
  theme,
}: AdminMenuProps) => {
  const {
    isModalOpen: isSettingsModalOpen,
    handleOpenModal: handleOpenSettingsModal,
    handleCloseModal: handleCloseSettingsModal,
  } = useModal();
  const fullName = admin
    ? `${admin.profile.firstName} ${admin.profile.lastName}`
    : "";
  const firstTwoLetters =
    admin?.profile?.firstName && admin?.profile?.lastName
      ? `${admin.profile.firstName[0].toUpperCase()} ${admin.profile.lastName[0].toUpperCase()}`
      : "A";
  return (
    <>
      <Menu
        anchorEl={anchorEl}
        id="admin-menu"
        open={open}
        onClose={onClose}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        slotProps={{
          paper: {
            elevation: 3,
            sx: {
              width: 320,
              overflow: "visible",
              filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.15))",
              mt: 1.5,
              borderRadius: 2,
              "& .MuiMenuItem-root": {
                px: 2,
                py: 1.2,
              },
            },
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            px: 2,
            py: 1.5,
            alignItems: "center",
            gap: 2,
          }}
        >
          {isLoading ? (
            <Skeleton
              variant="circular"
              width={40}
              height={40}
              animation="wave"
            />
          ) : (
            <Avatar
              src={admin?.profile?.avatarFilePreview?.url}
              sx={{ bgcolor: "text.secondary", width: 40, height: 40 }}
            >
              {firstTwoLetters}
            </Avatar>
          )}

          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            {isLoading ? (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                <Skeleton
                  variant="text"
                  width="70%"
                  height={24}
                  animation="wave"
                />
                <Skeleton
                  variant="text"
                  width="50%"
                  height={18}
                  animation="wave"
                />
              </Box>
            ) : (
              <>
                <Typography
                  variant="body1"
                  sx={{
                    color: "text.primary",
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    fontWeight: 500,
                  }}
                  noWrap
                >
                  {fullName}
                  <Chip
                    label="Admin"
                    color="primary"
                    size="small"
                    sx={{ height: 20, fontWeight: "bold", fontSize: "0.7rem" }}
                  />
                </Typography>
                <Typography variant="body2" color="text.secondary" noWrap>
                  {admin?.email}
                </Typography>
              </>
            )}
          </Box>
        </Box>
        <Divider sx={{ my: 0.5 }} />

        <MenuItem
          onClick={(event) => {
            event.stopPropagation();
            onThemeToggle();
          }}
        >
          <ListItemIcon>
            {theme === "light" ? (
              <DarkMode fontSize="small" />
            ) : (
              <LightMode fontSize="small" />
            )}
          </ListItemIcon>
          <ListItemText primary="Theme" />
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ textTransform: "capitalize" }}
          >
            {theme}
          </Typography>
        </MenuItem>

        <MenuItem
          onClick={() => {
            handleOpenSettingsModal();
          }}
        >
          <ListItemIcon>
            <Settings />
          </ListItemIcon>
          <ListItemText>Settings</ListItemText>
        </MenuItem>
        <Divider sx={{ my: 0.5 }} />
        <MenuItem
          onClick={() => {
            onClose();
            onSignOut();
          }}
        >
          <ListItemIcon>
            <Logout />
          </ListItemIcon>
          <ListItemText>Sign Out</ListItemText>
        </MenuItem>
      </Menu>
      {admin && (
        <>
          <AccountSettingsModal
            admin={admin}
            open={isSettingsModalOpen}
            onClose={handleCloseSettingsModal}
          />
        </>
      )}
    </>
  );
};
export default AdminMenu;
