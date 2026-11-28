import {
  Box,
  Card,
  CardContent,
  Grid,
  Skeleton,
  Typography,
  useTheme,
} from "@mui/material";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import type {
  IChartDataPoint,
  IGeoStatItem,
} from "../../types/analytics.types";
type ChartsProps = {
  chartData?: IChartDataPoint[];
  geoStats?: IGeoStatItem[];
  isLoading?: boolean;
};
const COLORS = ["#2563eb", "#3b82f6", "#60a5fa", "#93c5fd", "#cddffd"];
const transformChartData = (chartData: IChartDataPoint[]) => {
  if (chartData.length === 1) {
    const onlyDay = chartData[0];
    const yesterday = new Date(onlyDay.date);
    if (!isNaN(yesterday.getTime())) {
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split("T")[0];
      return [
        {
          date: yesterdayStr,
          audio: 0,
          video: 0,
          contacts: 0,
          events: 0,
          socials: 0,
          subscriptions: 0,
        },
        onlyDay,
      ];
    }
    return [
      {
        date: "Start",
        audio: 0,
        video: 0,
        contacts: 0,
        events: 0,
        socials: 0,
        subscriptions: 0,
      },
      onlyDay,
    ];
  }
  return chartData;
};
const Charts = ({ chartData = [], geoStats = [], isLoading }: ChartsProps) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const chartTransformedData = transformChartData(chartData);
  const countryData =
    geoStats?.length > 0
      ? geoStats
      : [
          { name: "Armenia", value: 0 },
          { name: "Russia", value: 0 },
          { name: "USA", value: 0 },
          { name: "Georgia", value: 0 },
          { name: "Germany", value: 0 },
        ];
  return (
    <Box>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card
            elevation={0}
            sx={{
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: 5,
              p: 3,
              bgcolor: "background.paper",
              height: "100%",
            }}
          >
            <CardContent sx={{ p: 0 }}>
              <Box sx={{ mb: 3 }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, color: "text.primary" }}
                >
                  Activity Trends
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Comparison between platform engagement metrics
                </Typography>
              </Box>

              <Box sx={{ width: "100%", height: 350, mt: 2 }}>
                {isLoading ? (
                  <Skeleton
                    variant="rounded"
                    width="100%"
                    height="100%"
                    sx={{ borderRadius: 4 }}
                  />
                ) : chartTransformedData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={chartTransformedData}
                      margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                    >
                      <defs>
                        {[
                          "Audio",
                          "Video",
                          "Contacts",
                          "Events",
                          "Socials",
                          "Subscriptions",
                        ].map((name, i) => {
                          const colors = [
                            "#2563eb",
                            "#7c3aed",
                            "#16a34a",
                            "#ea580c",
                            "#db2777",
                            "#0ea5e9",
                          ];
                          return (
                            <linearGradient
                              key={name}
                              id={`color${name}`}
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop
                                offset="5%"
                                stopColor={colors[i]}
                                stopOpacity={0.15}
                              />
                              <stop
                                offset="95%"
                                stopColor={colors[i]}
                                stopOpacity={0.01}
                              />
                            </linearGradient>
                          );
                        })}
                      </defs>
                      <CartesianGrid
                        strokeDasharray="4 4"
                        stroke={isDark ? "#334155" : "#edf2f7"}
                        vertical={false}
                      />
                      <XAxis
                        dataKey="date"
                        tickLine={false}
                        axisLine={false}
                        padding={{ left: 20, right: 20 }}
                        tick={{
                          fill: theme.palette.text.secondary,
                          fontSize: 12,
                          fontWeight: 500,
                        }}
                        dy={10}
                      />
                      <YAxis
                        tickLine={false}
                        axisLine={false}
                        allowDecimals={false}
                        tick={{
                          fill: theme.palette.text.secondary,
                          fontSize: 12,
                          fontWeight: 500,
                        }}
                        dx={-5}
                      />
                      <Tooltip
                        shared
                        contentStyle={{
                          backgroundColor: theme.palette.background.paper,
                          border: `1px solid ${theme.palette.divider}`,
                          borderRadius: "12px",
                          boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                        }}
                        labelStyle={{
                          fontWeight: 600,
                          color: theme.palette.text.primary,
                          marginBottom: "4px",
                        }}
                      />
                      <Legend
                        verticalAlign="top"
                        align="right"
                        iconType="circle"
                        iconSize={8}
                        wrapperStyle={{
                          paddingBottom: "25px",
                          fontSize: "12px",
                          fontWeight: 500,
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="audio"
                        name="Audio Plays"
                        stroke="#2563eb"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorAudio)"
                        activeDot={{ r: 6 }}
                      />
                      <Area
                        type="monotone"
                        dataKey="video"
                        name="Video Views"
                        stroke="#7c3aed"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorVideo)"
                        activeDot={{ r: 6 }}
                      />
                      <Area
                        type="monotone"
                        dataKey="contacts"
                        name="Contact Activity"
                        stroke="#16a34a"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorContacts)"
                        activeDot={{ r: 6 }}
                      />
                      <Area
                        type="monotone"
                        dataKey="subscriptions"
                        name="Subscription Activity"
                        stroke="#ea580c"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorSubscriptions)"
                        activeDot={{ r: 6 }}
                      />
                      <Area
                        type="monotone"
                        dataKey="events"
                        name="Event Clicks"
                        stroke="#db2777"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorEvents)"
                        activeDot={{ r: 6 }}
                      />
                      <Area
                        type="monotone"
                        dataKey="socials"
                        name="Social Clicks"
                        stroke="#0ea5e9"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorSocials)"
                        activeDot={{ r: 6 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "100%",
                      py: 8,
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{ color: "text.secondary", fontWeight: 500 }}
                    >
                      No logs found in the database.
                    </Typography>
                  </Box>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card
            elevation={0}
            sx={{
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: 5,
              p: 3,
              bgcolor: "background.paper",
              height: "100%",
            }}
          >
            <CardContent
              sx={{
                p: 0,
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Box sx={{ mb: 2 }}>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, color: "text.primary" }}
                >
                  Top Locations
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Audience geography resolved from user IPs
                </Typography>
              </Box>
              <Box sx={{ width: "100%", flexGrow: 1, minHeight: 250, mt: 3 }}>
                {isLoading ? (
                  <Skeleton
                    variant="rounded"
                    width="100%"
                    height="100%"
                    sx={{ borderRadius: 4 }}
                  />
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={countryData}
                      layout="vertical"
                      margin={{ top: 0, right: 10, left: 10, bottom: 0 }}
                    >
                      <XAxis type="number" hide />
                      <YAxis
                        dataKey="name"
                        type="category"
                        axisLine={false}
                        tickLine={false}
                        tick={{
                          fill: theme.palette.text.primary,
                          fontSize: 13,
                          fontWeight: 600,
                        }}
                        width={80}
                      />
                      <Bar
                        dataKey="value"
                        barSize={12}
                        radius={6}
                        fill="url(#colorAudio)"
                      >
                        {countryData.map((_: unknown, index: number) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};
export default Charts;
