import axiosInstance from "../config/axiosInstance";
import type { IDashboardResponse } from "../types/analytics.types";

const getStats = async (params?: Record<string, unknown>) => {
  const { data } = await axiosInstance.get<IDashboardResponse>(
    "/analytics/stats",
    {
      params,
    },
  );
  return data;
};

export { getStats };