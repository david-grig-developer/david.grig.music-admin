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
import { PlayArrow } from "@mui/icons-material";
interface VideoProps {
  videos: Array<{
    id: string;
    title: string;
    plays: number;
    retention: number;
  }>;
  isLoading?: boolean;
}
const VideosComparison: React.FC<VideoProps> = ({ videos, isLoading }) => {
  if (!isLoading && (!videos || videos.length === 0)) return null;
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
            Video Performance & Comparison
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Analyzing video view counts and user retention rates (completed
            views)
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
                  },
                }}
              >
                <TableCell>Video Details</TableCell>
                <TableCell align="right">Total Plays</TableCell>
                <TableCell sx={{ width: "40%" }}>
                  Retention (Completed)
                </TableCell>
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
                          <Skeleton variant="text" width="70%" height={20} />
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
                : videos.map((video, idx) => (
                    <TableRow
                      key={video.id}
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
                            sx={{ color: "text.primary", fontWeight: 600 }}
                          >
                            {video.title}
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
                          <PlayArrow sx={{ fontSize: 16, color: "#7c3aed" }} />
                          {video.plays.toLocaleString()}
                        </Box>
                      </TableCell>

                      <TableCell>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 2 }}
                        >
                          <Box sx={{ width: "100%" }}>
                            <LinearProgress
                              variant="determinate"
                              value={video.retention}
                              sx={{
                                height: 6,
                                borderRadius: 3,
                                bgcolor: "#f1f5f9",
                                "& .MuiLinearProgress-bar": {
                                  bgcolor:
                                    video.retention > 50
                                      ? "#16a34a"
                                      : "#ea580c",
                                  borderRadius: 3,
                                },
                              }}
                            />
                          </Box>
                          <Typography
                            variant="caption"
                            sx={{ fontWeight: 700, minWidth: 35 }}
                          >
                            {video.retention}%
                          </Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};
export default VideosComparison;
