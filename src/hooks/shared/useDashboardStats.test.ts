import { renderHook } from "@testing-library/react";
import { useQuery } from "@tanstack/react-query";
import useDashboardStats from "./useDashboardStats";
vi.mock("@tanstack/react-query", () => ({
  useQuery: vi.fn(),
  keepPreviousData: vi.fn(),
}));
vi.mock("../../api/analyticsApi", () => ({
  getStats: vi.fn(),
}));
describe("useDashboardStats Custom Hook", () => {
  const mockRawStatsData = {
    chartData: [
      { date: "2026-11-01", category: "video", count: 5 },
      { date: "2026-11-01", category: "audio", count: 3 },
      { date: "2026-11-01", category: "video", count: 2 },
      { date: "2026-11-02", category: "audio", count: 10 },
      { date: "2026-11-02", category: "subscriptions", count: 4 },
    ],
    geoStats: [{ country: "Armenia", count: 150 }],
    videoStats: [{ title: "Clip A", views: 100 }],
    audioStats: [{ title: "Track B", plays: 200 }],
    socialStats: [{ platform: "YouTube", clicks: 50 }],
    pageTimeStats: [{ page: "/bio", duration: 45 }],
    subscriptionStats: [{ plan: "Premium", count: 12 }],
  };
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it("should successfully invoke useQuery configuration and correctly transform complex raw metrics via select callback", () => {
    vi.mocked(useQuery).mockImplementation((options: any) => {
      const transformed = options.select(mockRawStatsData);
      return {
        data: transformed,
        isSuccess: true,
        isError: false,
        error: null,
      } as any;
    });
    const { result } = renderHook(() => useDashboardStats());
    const data = result.current.data!;
    expect(data.chartData).toHaveLength(2);
    expect(data.chartData[0]).toEqual({
      date: "2026-11-01",
      audio: 3,
      video: 7,
      contacts: 0,
      events: 0,
      socials: 0,
      subscriptions: 0,
    });
    expect(data.totals).toEqual({
      video: 7,
      audio: 13,
      subscriptions: 4,
      contacts: 0,
      events: 0,
      socials: 0,
    });
    expect(data.geoStats).toEqual(mockRawStatsData.geoStats);
    expect(data.videoStats).toEqual(mockRawStatsData.videoStats);
    expect(data.audioStats).toEqual(mockRawStatsData.audioStats);
    expect(data.pageTimeStats).toEqual(mockRawStatsData.pageTimeStats);
  });
  it("should fall back to safe empty arrays for layout safety when optional fields are missing", () => {
    const minimalRawData = {
      chartData: [],
      geoStats: [],
      videoStats: [],
      audioStats: [],
      socialStats: [],
    };
    vi.mocked(useQuery).mockImplementation((options: any) => {
      const transformed = options.select(minimalRawData);
      return { data: transformed } as any;
    });
    const { result } = renderHook(() => useDashboardStats());
    const data = result.current.data!;
    expect(data.pageTimeStats).toEqual([]);
    expect(data.subscriptionStats).toEqual([]);
  });
});
