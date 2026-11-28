import {
  Box,
  Card,
  CardContent,
  Grid,
  Skeleton,
  Typography,
  useTheme,
} from "@mui/material";
import type { ITotalMetrics } from "../../types/analytics.types";

import {
  Headphones,
  OndemandVideo,
  ContactPage,
  Event,
  Share,
  Subscriptions,
} from "@mui/icons-material";
type TotalsProps = {
  totals?: ITotalMetrics;
  isLoading?: boolean;
};
const TotalsGrid = ({
  totals = {
    audio: 0,
    video: 0,
    contacts: 0,
    events: 0,
    socials: 0,
    subscriptions: 0,
  },
  isLoading,
}: TotalsProps) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  return (
    <Box>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {[
          {
            title: "Listened Audio",
            value: totals.audio,
            icon: Headphones,
            color: "#2563eb",
            bg: "rgba(37, 99, 235, 0.06)",
          },
          {
            title: "Video Watched",
            value: totals.video,
            icon: OndemandVideo,
            color: "#7c3aed",
            bg: "rgba(124, 58, 237, 0.06)",
          },
          {
            title: "Contact Form",
            value: totals.contacts,
            icon: ContactPage,
            color: "#16a34a",
            bg: "rgba(22, 163, 74, 0.06)",
          },
          {
            title: "Subscription Form",
            value: totals.subscriptions,
            icon: Subscriptions,
            color: "#ea580c",
            bg: "rgba(234, 88, 12, 0.06)",
          },
          {
            title: "Event Clicks",
            value: totals.events,
            icon: Event,
            color: "#db2777",
            bg: "rgba(219, 39, 119, 0.06)",
          },
          {
            title: "Social Clicks",
            value: totals.socials,
            icon: Share,
            color: "#0ea5e9",
            bg: "rgba(14, 165, 233, 0.06)",
          },
        ].map((card, idx) => (
          <Grid key={idx} size={{ xs: 12, sm: 4, md: 2 }}>
            <Card
              elevation={0}
              sx={{
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 4,
                p: 0.5,
                bgcolor: "background.paper",
                transition: "0.2s",
                "&:hover": !isLoading
                  ? {
                      transform: "translateY(-2px)",
                      boxShadow: isDark
                        ? "0 12px 20px -10px rgba(0,0,0,0.5)"
                        : "0 12px 20px -10px rgba(0,0,0,0.08)",
                    }
                  : {},
              }}
            >
              <CardContent
                sx={{ display: "flex", alignItems: "center", gap: 1.5 }}
              >
                <Box
                  sx={{
                    display: "flex",
                    p: 1,
                    borderRadius: 3,
                    bgcolor: card.bg,
                    color: card.color,
                  }}
                >
                  <card.icon sx={{ fontSize: 24 }} />
                </Box>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography
                    variant="caption"
                    sx={{
                      color: "text.secondary",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                      display: "block",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {card.title}
                  </Typography>
                  {isLoading ? (
                    <Skeleton
                      variant="text"
                      width="60%"
                      height={32}
                      sx={{ mt: 0.2 }}
                    />
                  ) : (
                    <Typography
                      variant="h5"
                      sx={{ fontWeight: 800, mt: 0.2, color: "text.primary" }}
                    >
                      {Number(card.value).toLocaleString()}
                    </Typography>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};
export default TotalsGrid;
