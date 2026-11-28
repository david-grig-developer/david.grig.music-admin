import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  useTheme,
  Skeleton,
} from "@mui/material";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import { Tooltip as ReactTooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
const countryCoordinates: Record<string, [number, number]> = {
  Armenia: [44.5152, 40.1792],
  Russia: [37.6173, 55.7558],
  USA: [-77.0369, 38.9072],
  Georgia: [44.8271, 41.7151],
  Germany: [13.405, 52.52],
  France: [2.3522, 48.8566],
};
interface GeoMapProps {
  geoStats?: Array<{
    name: string;
    value: number;
  }>;
  isLoading?: boolean;
}
const geoUrl = "/countries-110m.json";
const UsersGeoMap: React.FC<GeoMapProps> = ({
  geoStats = [],
  isLoading = false,
}) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  if (!isLoading && (!geoStats || geoStats.length === 0)) return null;
  const maxUsers =
    geoStats.length > 0 ? Math.max(...geoStats.map((c) => c.value), 1) : 1;
  const mapBgColor = isDark ? "#1e293b" : "#f8fafc";
  const geoDefaultFill = isDark ? "#334155" : "#e2e8f0";
  const geoHoverFill = isDark ? "#475569" : "#cbd5e1";
  const geoPressedFill = isDark ? "#64748b" : "#94a3b8";
  const geoStroke = isDark ? "#1e293b" : "#ffffff";
  const markerColor = isDark ? "#60a5fa" : "#2563eb";
  return (
    <Card
      elevation={0}
      sx={{
        width: "100%",
        borderRadius: 5,
        p: 2,
        mt: 3,
        border: `1px solid ${theme.palette.divider}`,
        bgcolor: "background.paper",
      }}
    >
      <CardContent>
        <Box sx={{ mb: 1 }}>
          {isLoading ? (
            <>
              <Skeleton
                variant="text"
                width={240}
                height={28}
                sx={{ mb: 0.5 }}
              />
              <Skeleton variant="text" width={420} height={18} />
            </>
          ) : (
            <>
              <Typography
                variant="h6"
                sx={{ fontWeight: 700, color: "text.primary" }}
              >
                Global User Telemetry Map
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Live IP-based geographic distribution of your platform audience
              </Typography>
            </>
          )}
        </Box>

        <Box
          sx={{
            width: "100%",
            height: { xs: 300, md: 450 },
            bgcolor: mapBgColor,
            borderRadius: 4,
            overflow: "hidden",
            position: "relative",
            transition: "background-color 0.3s ease",
          }}
        >
          {isLoading ? (
            <Skeleton
              variant="rounded"
              width="100%"
              height="100%"
              sx={{ borderRadius: 4 }}
            />
          ) : (
            <>
              <ComposableMap projectionConfig={{ scale: 140 }}>
                <Geographies geography={geoUrl}>
                  {({ geographies }) =>
                    geographies.map((geo) => (
                      <Geography
                        key={geo.rsmKey}
                        geography={geo}
                        style={{
                          default: {
                            fill: geoDefaultFill,
                            stroke: geoStroke,
                            strokeWidth: 0.5,
                            outline: "none",
                            transition: "fill 0.3s ease",
                          },
                          hover: {
                            fill: geoHoverFill,
                            stroke: geoStroke,
                            strokeWidth: 0.5,
                            outline: "none",
                          },
                          pressed: {
                            fill: geoPressedFill,
                            stroke: geoStroke,
                            strokeWidth: 0.5,
                            outline: "none",
                          },
                        }}
                      />
                    ))
                  }
                </Geographies>

                {geoStats.map(({ name, value }) => {
                  const coordinates = countryCoordinates[name];
                  if (!coordinates) return null;
                  const markerRadius = 4 + (value / maxUsers) * 12;
                  return (
                    <Marker
                      key={name}
                      coordinates={coordinates}
                      data-tooltip-id="map-tooltip"
                      data-tooltip-content={`${name}: ${value.toLocaleString()} users`}
                    >
                      <circle
                        r={markerRadius + 4}
                        fill={markerColor}
                        opacity={isDark ? 0.35 : 0.25}
                        className="animate-ping"
                        style={{ transformOrigin: "center" }}
                      />

                      <circle
                        r={markerRadius}
                        fill={markerColor}
                        stroke={geoStroke}
                        strokeWidth={2}
                        style={{
                          cursor: "pointer",
                          transition: "all 0.3s ease",
                        }}
                      />
                    </Marker>
                  );
                })}
              </ComposableMap>

              <ReactTooltip
                id="map-tooltip"
                style={{
                  backgroundColor: isDark ? "#f8fafc" : "#1e293b",
                  color: isDark ? "#0f172a" : "#ffffff",
                  borderRadius: "8px",
                  fontSize: "12px",
                  fontWeight: 600,
                  padding: "6px 12px",
                  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                  zIndex: 10,
                }}
              />
            </>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};
export default UsersGeoMap;
