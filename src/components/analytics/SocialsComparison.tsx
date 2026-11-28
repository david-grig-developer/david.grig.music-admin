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
import { Mouse } from "@mui/icons-material";
interface SocialProps {
  socials: Array<{
    id: string;
    name: string;
    clicks: number;
  }>;
  isLoading?: boolean;
}
const SocialsComparison: React.FC<SocialProps> = ({
  socials,
  isLoading = false,
}) => {
  if (!isLoading && (!socials || socials.length === 0)) return null;
  console.log("socials", socials);
  const maxClicks =
    socials.length > 0 ? Math.max(...socials.map((c) => c.clicks), 1) : 1;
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
            Social Clicks Comparison
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Analyzing social click counts and share distribution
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
                <TableCell>Social Details</TableCell>
                <TableCell align="right">Total Clicks</TableCell>
                <TableCell sx={{ width: "40%" }}>Share Rate</TableCell>{" "}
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
                          <Skeleton variant="text" width="50%" height={20} />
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
                          <Skeleton variant="text" width={45} height={20} />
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
                : socials.map((social, idx) => {
                    const percentage = Math.round(
                      (social.clicks / maxClicks) * 100,
                    );
                    return (
                      <TableRow
                        key={social.id}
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
                              sx={{ fontWeight: 600, color: "text.primary" }}
                            >
                              {social.name}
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
                            <Mouse sx={{ fontSize: 16, color: "#7c3aed" }} />
                            {social.clicks.toLocaleString()}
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
                                    bgcolor: "#0ea5e9",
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
export default SocialsComparison;
