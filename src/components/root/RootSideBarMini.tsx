import * as React from "react";
import {
  styled,
  useTheme,
  type Theme,
  type CSSObject,
  alpha,
} from "@mui/material/styles";
import MuiDrawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import Typography from "@mui/material/Typography";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { useLocation, useNavigate } from "react-router";
import SmartDisplayIcon from "@mui/icons-material/SmartDisplay";
import AudiotrackIcon from "@mui/icons-material/Audiotrack";
import EventIcon from "@mui/icons-material/Event";
import InfoIcon from "@mui/icons-material/Info";
import ContactsIcon from "@mui/icons-material/Contacts";
import YouTubeIcon from "@mui/icons-material/YouTube";
import ImageIcon from "@mui/icons-material/Image";
import { Check, Message } from "@mui/icons-material";

const drawerWidth = 240;

const openedMixin = (theme: Theme): CSSObject => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme: Theme): CSSObject => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  "& .MuiDrawer-paper": {
    top: 48,
    height: "calc(100% - 48px)",
    borderRight: `1px solid ${theme.palette.divider}`,
  },
  variants: [
    {
      props: ({ open }) => open,
      style: {
        ...openedMixin(theme),
        "& .MuiDrawer-paper": {
          ...openedMixin(theme),
          top: 48,
          height: "calc(100% - 48px)",
        },
      },
    },
    {
      props: ({ open }) => !open,
      style: {
        ...closedMixin(theme),
        "& .MuiDrawer-paper": {
          ...closedMixin(theme),
          top: 48,
          height: "calc(100% - 48px)",
        },
      },
    },
  ],
}));

interface PageItem {
  id: string;
  title: string;
  icon: React.ReactNode;
  path: string;
}

const RootSideBarMini = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);

  const pages: PageItem[] = [
    { id: "2", title: "Videos", icon: <SmartDisplayIcon />, path: "videos" },
    { id: "3", title: "Audio", icon: <AudiotrackIcon />, path: "audio" },
    { id: "4", title: "Images", icon: <ImageIcon />, path: "images" },
    { id: "5", title: "Bio", icon: <InfoIcon />, path: "bio" },
    { id: "6", title: "Events", icon: <EventIcon />, path: "events" },
    { id: "7", title: "Messages", icon: <Message />, path: "messages" },
    { id: "8", title: "Subscriptions", icon: <Check />, path: "subscriptions" },
    { id: "9", title: "Contacts", icon: <ContactsIcon />, path: "contacts" },
    { id: "10", title: "Socials", icon: <YouTubeIcon />, path: "socials" },
  ];

  const handleDrawerOpen = () => setOpen(true);
  const handleDrawerClose = () => setOpen(false);

  return (
    <Drawer
      variant="permanent"
      open={open}
      sx={{
        pt: 0,
        height: "100%",
        boxShadow: 0,
      }}
    >
      <List disablePadding dense sx={{ px: 1, pt: 1 }}>
        <ListItem disablePadding sx={{ display: "block", mb: 1 }}>
          <ListItemButton
            onClick={open ? handleDrawerClose : handleDrawerOpen}
            aria-label={open ? "close drawer" : "open drawer"}
            sx={{
              minHeight: 44,
              justifyContent: open ? "flex-end" : "center",
              px: 2.5,
              borderRadius: 0,
              borderLeft: "2px solid transparent",
              color: "text.secondary",
              "&:hover": {
                backgroundColor:
                  theme.palette.mode === "dark"
                    ? "rgba(255,255,255,0.05)"
                    : "rgba(0,0,0,0.04)",
                color: "text.primary",
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                justifyContent: "center",
                color: "inherit",
              }}
            >
              {!open ? (
                <MenuIcon />
              ) : theme.direction === "rtl" ? (
                <ChevronRightIcon />
              ) : (
                <ChevronLeftIcon />
              )}
            </ListItemIcon>
          </ListItemButton>
        </ListItem>

        {pages.map(({ id, title, icon, path }) => {
          const isActive = location.pathname.includes(`/${path}`);
          return (
            <ListItem
              key={id}
              disablePadding
              sx={{ display: "block", mb: 0.5 }}
            >
              <ListItemButton
                onClick={() => navigate(path)}
                sx={{
                  minHeight: 44,
                  justifyContent: open ? "initial" : "center",
                  px: 2.5,
                  borderRadius: 0,
                  borderLeft: isActive
                    ? `2px solid ${theme.palette.primary.main}`
                    : "2px solid transparent",
                  backgroundColor: isActive
                    ? alpha(theme.palette.primary.main, 0.1)
                    : "transparent",
                  color: isActive ? "primary.main" : "text.primary",
                  "&:hover": {
                    backgroundColor: isActive
                      ? alpha(theme.palette.primary.main, 0.16)
                      : theme.palette.mode === "dark"
                        ? "rgba(255,255,255,0.05)"
                        : "rgba(0,0,0,0.04)",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: open ? 2.5 : "auto",
                    justifyContent: "center",
                    color: isActive ? "primary.main" : "text.secondary",
                  }}
                >
                  {icon}
                </ListItemIcon>
                {open && (
                  <ListItemText
                    primary={
                      <Typography
                        variant="button"
                        sx={{
                          textTransform: "none",
                          fontWeight: isActive ? 600 : 500,
                          fontSize: "0.875rem",
                        }}
                      >
                        {title}
                      </Typography>
                    }
                  />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Drawer>
  );
};

export default RootSideBarMini;
