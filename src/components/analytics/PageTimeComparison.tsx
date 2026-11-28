import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Chip,
  Skeleton,
} from "@mui/material";
import { AccessTime, Visibility } from "@mui/icons-material";
interface PageTimeProps {
  pageStats: Array<{
    page: string;
    avgTime: number;
    views: number;
  }>;
  isLoading?: boolean;
}
const formatDuration = (totalSeconds: number): string => {
  if (totalSeconds < 60) return `${totalSeconds}s`;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}m ${seconds}s`;
};
const formatPageName = (rawName: string): string => {
  return rawName
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};
const PageTimeComparison: React.FC<PageTimeProps> = ({
  pageStats,
  isLoading = false,
}) => {
  if (!isLoading && (!pageStats || pageStats.length === 0)) return null;
  const skeletonRows = Array.from(new Array(3));
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 5,
        p: 2,
        mt: 3,
      }}
    >
      <CardContent>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Page Engagement & Dwell Time
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Average time users actively spend reading or viewing specific pages
          </Typography>
        </Box>

        <TableContainer>
          <Table sx={{ minWidth: 600 }} size="small">
            <TableHead>
              <TableRow
                sx={{
                  "& th": {
                    fontWeight: 600,
                    color: "text.secondary",
                    borderBottom: "2px solid #f1f5f9",
                  },
                }}
              >
                <TableCell>Page Name</TableCell>
                <TableCell align="right">Total Views</TableCell>
                <TableCell align="right">Avg. Time on Page</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {isLoading
                ? skeletonRows.map((_, idx) => (
                    <TableRow key={`skeleton-${idx}`}>
                      <TableCell sx={{ py: 1.5 }}>
                        <Box
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1.5,
                          }}
                        >
                          <Skeleton variant="text" width={20} height={20} />
                          <Skeleton variant="text" width="55%" height={20} />
                        </Box>
                      </TableCell>

                      <TableCell align="right">
                        <Box
                          sx={{
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "flex-end",
                            width: "100%",
                          }}
                        >
                          <Skeleton variant="text" width={50} height={20} />
                        </Box>
                      </TableCell>

                      <TableCell align="right">
                        <Box
                          sx={{
                            display: "inline-flex",
                            justifyContent: "flex-end",
                            width: "100%",
                          }}
                        >
                          <Skeleton
                            variant="rectangular"
                            width={65}
                            height={24}
                            sx={{ borderRadius: 4 }}
                          />
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                : pageStats.map((stat, idx) => {
                    const isLowEngagement = stat.avgTime < 15;
                    return (
                      <TableRow
                        key={stat.page}
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },
                          "&:hover": { bgcolor: "background.default" },
                          transition: "0.2s",
                        }}
                      >
                        <TableCell component="th" scope="row" sx={{ py: 1.5 }}>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 1.5,
                            }}
                          >
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: 700,
                                color: idx === 0 ? "#eab308" : "text.secondary",
                              }}
                            >
                              #{idx + 1}
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 600 }}
                            >
                              {formatPageName(stat.page)}
                            </Typography>
                          </Box>
                        </TableCell>

                        <TableCell
                          align="right"
                          sx={{ fontWeight: 500, color: "text.secondary" }}
                        >
                          <Box
                            sx={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 0.5,
                              valign: "middle",
                            }}
                          >
                            <Visibility
                              sx={{ fontSize: 16, color: "#94a3b8" }}
                            />
                            {stat.views.toLocaleString()}
                          </Box>
                        </TableCell>

                        <TableCell align="right">
                          <Chip
                            icon={
                              <AccessTime
                                style={{
                                  color: isLowEngagement
                                    ? "#ea580c"
                                    : "#2563eb",
                                }}
                              />
                            }
                            label={formatDuration(stat.avgTime)}
                            size="small"
                            sx={{
                              fontWeight: 700,
                              fontSize: "0.75rem",
                              bgcolor: isLowEngagement
                                ? "rgba(234, 88, 12, 0.06)"
                                : "rgba(37, 99, 235, 0.06)",
                              color: isLowEngagement ? "#ea580c" : "#2563eb",
                              border: "none",
                              "& .MuiChip-icon": {
                                fontSize: 14,
                              },
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};
export default PageTimeComparison;
