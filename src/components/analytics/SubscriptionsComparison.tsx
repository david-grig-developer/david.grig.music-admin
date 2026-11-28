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
  LinearProgress,
  Box,
  Skeleton,
} from "@mui/material";
import { MarkEmailRead } from "@mui/icons-material";
import type { ISubscriptionStatItem } from "../../types/analytics.types";
interface SubscriptionsProps {
  subscriptions: ISubscriptionStatItem[];
  isLoading?: boolean;
}
const SubscriptionsComparison: React.FC<SubscriptionsProps> = ({
  subscriptions,
  isLoading = false,
}) => {
  if (!isLoading && (!subscriptions || subscriptions.length === 0)) return null;
  const maxSubscribes =
    subscriptions.length > 0
      ? Math.max(...subscriptions.map((s) => s.count), 1)
      : 1;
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
            Top Newsletter Subscribers
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Analyzing most active emails submitting subscription forms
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
                <TableCell>Subscriber Details</TableCell>
                <TableCell align="right">Total Submits</TableCell>
                <TableCell sx={{ width: "40%" }}>Share Rate</TableCell>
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
                          <Skeleton variant="text" width="65%" height={20} />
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
                          <Skeleton variant="text" width={35} height={20} />
                        </Box>
                      </TableCell>

                      <TableCell>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 2 }}
                        >
                          <Box sx={{ width: "100%" }}>
                            <Skeleton
                              variant="rectangular"
                              height={6}
                              sx={{ borderRadius: 3 }}
                            />
                          </Box>
                          <Skeleton variant="text" width={30} height={20} />
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                : subscriptions.map((sub, idx) => {
                    const percentage = Math.round(
                      (sub.count / maxSubscribes) * 100,
                    );
                    return (
                      <TableRow
                        key={sub.email}
                        sx={{
                          "& Bird:last-child td, &:last-child th": {
                            border: 0,
                          },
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
                              sx={{ fontWeight: 600, color: "text.primary" }}
                            >
                              {sub.email}
                            </Typography>
                          </Box>
                        </TableCell>

                        <TableCell align="right" sx={{ fontWeight: 700 }}>
                          <Box
                            sx={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 0.5,
                            }}
                          >
                            <MarkEmailRead
                              sx={{ fontSize: 16, color: "#10b981" }}
                            />{" "}
                            {sub.count.toLocaleString()}
                          </Box>
                        </TableCell>

                        <TableCell>
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 2,
                            }}
                          >
                            <Box sx={{ width: "100%" }}>
                              <LinearProgress
                                variant="determinate"
                                value={percentage}
                                sx={{
                                  height: 6,
                                  borderRadius: 3,
                                  bgcolor: "#f1f5f9",
                                  "& .MuiLinearProgress-bar": {
                                    bgcolor: "#ec4899",
                                    borderRadius: 3,
                                  },
                                }}
                              />
                            </Box>
                            <Typography
                              variant="caption"
                              sx={{ fontWeight: 700, minWidth: 35 }}
                            >
                              {percentage}%
                            </Typography>
                          </Box>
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
export default SubscriptionsComparison;
