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
interface AudioProps {
  audios: Array<{
    id: string;
    title: string;
    plays: number;
    retention: number;
  }>;
  isLoading?: boolean;
}
const AudiosComparison: React.FC<AudioProps> = ({
  audios,
  isLoading = false,
}) => {
  if (!isLoading && (!audios || audios.length === 0)) return null;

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
            Audio Performance & Comparison
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Analyzing audio view counts and user retention rates (completed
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
                    borderBottom: "2px solid #f1f5f9",
                  },
                }}
              >
                <TableCell>Audio Details</TableCell>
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
                          <Skeleton variant="text" width={55} height={20} />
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
                : audios.map((audio, idx) => (
                    <TableRow
                      key={audio.id}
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
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {audio.title}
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
                          {audio.plays.toLocaleString()}
                        </Box>
                      </TableCell>

                      <TableCell>
                        <Box
                          sx={{ display: "flex", alignItems: "center", gap: 2 }}
                        >
                          <Box sx={{ width: "100%" }}>
                            <LinearProgress
                              variant="determinate"
                              value={audio.retention}
                              sx={{
                                height: 6,
                                borderRadius: 3,
                                "& .MuiLinearProgress-bar": {
                                  bgcolor:
                                    audio.retention > 50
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
                            {audio.retention}%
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
export default AudiosComparison;
