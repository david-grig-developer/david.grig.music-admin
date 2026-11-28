import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getStats } from "../../api/analyticsApi";
import type {
  IAudioStatItem,
  IChartDataPoint,
  IGeoStatItem,
  IPageTimeStatItem,
  ISocialStatItem,
  ISubscriptionStatItem,
  ITotalMetrics,
  IVideoStatItem,
} from "../../types/analytics.types";
export interface IDashboardTransformedData {
  chartData: IChartDataPoint[];
  totals: ITotalMetrics;
  geoStats: IGeoStatItem[];
  videoStats: IVideoStatItem[];
  audioStats: IAudioStatItem[];
  socialStats: ISocialStatItem[];
  pageTimeStats: IPageTimeStatItem[];
  subscriptionStats: ISubscriptionStatItem[];
}
const useDashboardStats = () => {
  const queryResult = useQuery({
    queryKey: ["dashboardStats"],
    queryFn: getStats,
    refetchOnWindowFocus: true,
    select: (statsData) => {
      const chartDataMap: Record<string, IChartDataPoint> = {};
      const logsArray = statsData?.chartData || [];
      logsArray.forEach((currStat) => {
        if (!chartDataMap[currStat.date]) {
          chartDataMap[currStat.date] = {
            date: currStat.date,
            audio: 0,
            video: 0,
            contacts: 0,
            events: 0,
            socials: 0,
            subscriptions: 0,
          };
        }
        const category = currStat.category as keyof ITotalMetrics;
        if (category in chartDataMap[currStat.date]) {
          chartDataMap[currStat.date][category] += currStat.count;
        }
      });
      const chartData = Object.values(chartDataMap);
      const totals = logsArray.reduce<ITotalMetrics>(
        (acc, currStat) => {
          const category = currStat.category as keyof ITotalMetrics;
          return {
            ...acc,
            [category]: acc[category] + currStat.count,
          };
        },
        {
          audio: 0,
          video: 0,
          contacts: 0,
          events: 0,
          socials: 0,
          subscriptions: 0,
        },
      );
      return {
        chartData,
        totals,
        geoStats: statsData.geoStats,
        videoStats: statsData.videoStats,
        audioStats: statsData.audioStats,
        socialStats: statsData.socialStats,
        pageTimeStats: statsData?.pageTimeStats || [],
        subscriptionStats: statsData?.subscriptionStats || [],
      };
    },
    placeholderData: keepPreviousData,
  });

  return queryResult;
};
export default useDashboardStats;
