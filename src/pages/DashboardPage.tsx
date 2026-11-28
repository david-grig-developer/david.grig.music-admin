import { Box, Typography, Grid, Alert, Skeleton } from "@mui/material";
import type { AxiosError } from "axios";
import useDashboardStats from "../hooks/shared/useDashboardStats";
import VideosComparison from "../components/analytics/VideosComparison";
import AudiosComparison from "../components/analytics/AudiosComparison";
import SocialsComparison from "../components/analytics/SocialsComparison";
import PageTimeComparison from "../components/analytics/PageTimeComparison";
import UsersGeoMap from "../components/analytics/UsersGeoMap";
import TotalsGrid from "../components/analytics/TotalsGrid";
import Charts from "../components/analytics/Charts";
import SubscriptionsComparison from "../components/analytics/SubscriptionsComparison";

const DashboardPage = () => {
  const { data, isLoading, error } = useDashboardStats();

  if (error) {
    const axiosError = error as AxiosError<{ message?: string }>;
    const serverMessage = axiosError.response?.data?.message;

    return (
      <Box sx={{ p: { xs: 2, sm: 3, md: 4 } }}>
        <Alert severity="error" variant="filled">
          Failed to load metrics: {serverMessage || error.message}
        </Alert>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 3, md: 5, lg: 8 },
        width: "100%",
        minWidth: 0,
        minHeight: "100vh",
        overflowY: "auto",
        bgcolor: "background.default",
      }}
    >
      <Box sx={{ mb: { xs: 2.5, md: 4 } }}>
        <Typography
          variant="h4"
          component="h1"
          sx={{
            fontWeight: 800,
            mb: 0.5,
            color: "text.primary",
            fontSize: { xs: "1.5rem", sm: "1.75rem", md: "2.125rem" },
          }}
        >
          Analytics Dashboard
        </Typography>
        <Typography
          variant="body2"
          sx={{ color: "text.secondary", fontWeight: 500 }}
        >
          Real-time platform activity and IP-based telemetry
        </Typography>
      </Box>

      <TotalsGrid totals={data?.totals} isLoading={isLoading} />

      <Charts
        chartData={data?.chartData}
        geoStats={data?.geoStats}
        isLoading={isLoading}
      />

      {isLoading ? (
        <Skeleton
          variant="rectangular"
          width="100%"
          height={450}
          sx={{ mb: { xs: 2.5, md: 4 } }}
        />
      ) : (
        <UsersGeoMap geoStats={data?.geoStats || []} />
      )}

      <Box sx={{ mt: { xs: 3, md: 5 } }}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 800,
            mb: 1,
            color: "text.primary",
            fontSize: { xs: "1.25rem", md: "1.5rem" },
          }}
        >
          Content Performance Analytics
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            fontWeight: 500,
            mb: { xs: 2, md: 3 },
          }}
        >
          Deep dive into the specific items driving user interaction
        </Typography>

        <Grid container spacing={{ xs: 2, md: 3 }}>
          <Grid size={{ xs: 12, lg: 4 }}>
            <VideosComparison
              videos={data?.videoStats || []}
              isLoading={isLoading}
            />
          </Grid>

          <Grid size={{ xs: 12, lg: 4 }}>
            <AudiosComparison
              audios={data?.audioStats || []}
              isLoading={isLoading}
            />
          </Grid>

          <Grid size={{ xs: 12, lg: 4 }}>
            <SocialsComparison
              socials={data?.socialStats || []}
              isLoading={isLoading}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 12 }}>
            <PageTimeComparison
              pageStats={data?.pageTimeStats || []}
              isLoading={isLoading}
            />
          </Grid>

          <Grid size={{ xs: 12, lg: 4 }}>
            <SubscriptionsComparison
              subscriptions={data?.subscriptionStats || []}
              isLoading={isLoading}
            />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default DashboardPage;
