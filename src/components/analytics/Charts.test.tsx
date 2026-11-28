import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Charts from "./Charts";
vi.mock("recharts", () => {
  return {
    ResponsiveContainer: ({ children }: any) => (
      <div data-testid="ResponsiveContainer">{children}</div>
    ),
    AreaChart: ({ data, children }: any) => (
      <div data-testid="AreaChart" data-chart-data={JSON.stringify(data)}>
        {children}
      </div>
    ),
    BarChart: ({ data, children }: any) => (
      <div data-testid="BarChart" data-chart-data={JSON.stringify(data)}>
        {children}
      </div>
    ),
    Area: ({ dataKey, name }: any) => (
      <div data-testid="Area" data-key={dataKey} data-name={name} />
    ),
    Bar: ({ dataKey, children }: any) => (
      <div data-testid="Bar" data-key={dataKey}>
        {children}
      </div>
    ),
    Cell: ({ fill }: any) => <div data-testid="Cell" data-fill={fill} />,
    XAxis: ({ type, hide }: any) => (
      <div data-testid="XAxis" data-type={type} data-hidden={hide} />
    ),
    YAxis: ({ dataKey, type }: any) => (
      <div data-testid="YAxis" data-key={dataKey} data-type={type} />
    ),
    CartesianGrid: () => <div data-testid="CartesianGrid" />,
    Tooltip: () => <div data-testid="Tooltip" />,
    Legend: () => <div data-testid="Legend" />,
  };
});
describe("Charts Component", () => {
  const mockChartData = [
    {
      date: "2026-11-01",
      audio: 10,
      video: 5,
      contacts: 2,
      events: 1,
      socials: 4,
      subscriptions: 3,
    },
    {
      date: "2026-11-02",
      audio: 20,
      video: 8,
      contacts: 4,
      events: 3,
      socials: 6,
      subscriptions: 5,
    },
  ];
  const mockGeoStats = [
    { name: "Armenia", value: 120 },
    { name: "USA", value: 80 },
  ];
  it("should render main headings and subheadings with strict matching", () => {
    render(<Charts chartData={mockChartData} geoStats={mockGeoStats} />);
    expect(screen.getByText(/^activity trends$/i)).toBeInTheDocument();
    expect(
      screen.getByText(/^comparison between platform engagement metrics$/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/^top locations$/i)).toBeInTheDocument();
    expect(
      screen.getByText(/^audience geography resolved from user IPs$/i),
    ).toBeInTheDocument();
  });
  it("should render skeletons instead of charts when isLoading is true", () => {
    const { container } = render(
      <Charts
        chartData={mockChartData}
        geoStats={mockGeoStats}
        isLoading={true}
      />,
    );
    expect(screen.queryByTestId("AreaChart")).not.toBeInTheDocument();
    expect(screen.queryByTestId("BarChart")).not.toBeInTheDocument();
    expect(
      container.getElementsByClassName("MuiSkeleton-root").length,
    ).toBeGreaterThan(0);
  });
  it("should render 'No logs found' block when chartData is empty", () => {
    render(<Charts chartData={[]} geoStats={mockGeoStats} />);
    expect(
      screen.getByText(/^no logs found in the database\.$/i),
    ).toBeInTheDocument();
    expect(screen.queryByTestId("AreaChart")).not.toBeInTheDocument();
    expect(screen.getByTestId("BarChart")).toBeInTheDocument();
  });
  it("should use default country list when geoStats is empty or missing", () => {
    render(<Charts chartData={mockChartData} geoStats={[]} />);
    const barChartEl = screen.getByTestId("BarChart");
    const parsedData = JSON.parse(
      barChartEl.getAttribute("data-chart-data") || "[]",
    );
    expect(parsedData).toHaveLength(5);
    expect(parsedData[0]).toEqual({ name: "Armenia", value: 0 });
    expect(parsedData[1]).toEqual({ name: "Russia", value: 0 });
  });
  it("should correctly forward passed geo statistics data and apply map cells", () => {
    render(<Charts chartData={mockChartData} geoStats={mockGeoStats} />);
    const barChartEl = screen.getByTestId("BarChart");
    const parsedData = JSON.parse(
      barChartEl.getAttribute("data-chart-data") || "[]",
    );
    expect(parsedData).toHaveLength(2);
    expect(parsedData[0]).toEqual({ name: "Armenia", value: 120 });
    const cells = screen.getAllByTestId("Cell");
    expect(cells).toHaveLength(2);
    expect(cells[0].getAttribute("data-fill")).toBe("#2563eb");
  });
  it("should transform chart data correctly when only one day of statistics is present", () => {
    const singleDayData = [
      {
        date: "2026-11-02",
        audio: 15,
        video: 3,
        contacts: 1,
        events: 0,
        socials: 2,
        subscriptions: 1,
      },
    ];
    render(<Charts chartData={singleDayData} geoStats={mockGeoStats} />);
    const areaChartEl = screen.getByTestId("AreaChart");
    const parsedData = JSON.parse(
      areaChartEl.getAttribute("data-chart-data") || "[]",
    );
    expect(parsedData).toHaveLength(2);
    expect(parsedData[0].date).toBe("2026-11-01");
    expect(parsedData[0].audio).toBe(0);
    expect(parsedData[1]).toEqual(singleDayData[0]);
  });
  it("should use fallback date 'Start' if date parsing fails in single day mode", () => {
    const invalidDateData = [
      {
        date: "Invalid Date String",
        audio: 5,
        video: 0,
        contacts: 0,
        events: 0,
        socials: 0,
        subscriptions: 0,
      },
    ];
    render(<Charts chartData={invalidDateData} geoStats={mockGeoStats} />);
    const areaChartEl = screen.getByTestId("AreaChart");
    const parsedData = JSON.parse(
      areaChartEl.getAttribute("data-chart-data") || "[]",
    );
    expect(parsedData[0].date).toBe("Start");
    expect(parsedData[0].audio).toBe(0);
  });
  it("should verify all essential Area data lines are presented with human-readable names", () => {
    render(<Charts chartData={mockChartData} geoStats={mockGeoStats} />);
    const areas = screen.getAllByTestId("Area");
    expect(areas).toHaveLength(6);
    expect(areas[0].getAttribute("data-key")).toBe("audio");
    expect(areas[0].getAttribute("data-name")).toBe("Audio Plays");
    expect(areas[1].getAttribute("data-key")).toBe("video");
    expect(areas[1].getAttribute("data-name")).toBe("Video Views");
  });
});
