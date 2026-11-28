import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import UsersGeoMap from "./UsersGeoMap";
vi.mock("react-simple-maps", () => {
  return {
    ComposableMap: ({ children }: any) => (
      <div data-testid="ComposableMap">{children}</div>
    ),
    Geographies: ({ children, geography }: any) => (
      <div data-testid="Geographies" data-geo-url={geography}>
        {children({
          geographies: [
            { rsmKey: "geo-1", properties: { name: "Armenia" } },
            { rsmKey: "geo-2", properties: { name: "Russia" } },
          ],
        })}
      </div>
    ),
    Geography: ({ style }: any) => (
      <div data-testid="Geography" data-default-fill={style?.default?.fill} />
    ),
    Marker: ({
      coordinates,
      ["data-tooltip-id"]: tooltipId,
      ["data-tooltip-content"]: tooltipContent,
      children,
    }: any) => (
      <div
        data-testid="Marker"
        data-coordinates={JSON.stringify(coordinates)}
        data-tooltip-id={tooltipId}
        data-tooltip-content={tooltipContent}
      >
        {children}
      </div>
    ),
  };
});
vi.mock("react-tooltip", () => ({
  Tooltip: ({ id }: any) => (
    <div data-testid="ReactTooltip" data-tooltip-id={id} />
  ),
  ReactTooltip: ({ id }: any) => (
    <div data-testid="ReactTooltip" data-tooltip-id={id} />
  ),
}));
describe("UsersGeoMap Component", () => {
  const mockGeoStats = [
    { name: "Armenia", value: 100 },
    { name: "USA", value: 200 },
  ];
  it("should return null when not loading and geoStats array is empty or missing", () => {
    const { container } = render(<UsersGeoMap geoStats={[]} />);
    expect(container.firstChild).toBeNull();
  });
  it("should render main header text and descriptive subheadings with strict matching", () => {
    render(<UsersGeoMap geoStats={mockGeoStats} />);
    expect(
      screen.getByText(/^global user telemetry map$/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /^live ip-based geographic distribution of your platform audience$/i,
      ),
    ).toBeInTheDocument();
  });
  it("should properly propagate geography configuration and load static JSON maps", () => {
    render(<UsersGeoMap geoStats={mockGeoStats} />);
    expect(screen.getByTestId("ComposableMap")).toBeInTheDocument();
    const geographiesEl = screen.getByTestId("Geographies");
    expect(geographiesEl).toHaveAttribute(
      "data-geo-url",
      "/countries-110m.json",
    );
    expect(screen.getAllByTestId("Geography").length).toBeGreaterThan(0);
  });
  it("should correctly resolve coordinate positions and tooltip payloads for markers", () => {
    render(<UsersGeoMap geoStats={mockGeoStats} />);
    const markers = screen.getAllByTestId("Marker");
    expect(markers).toHaveLength(2);
    expect(markers[0]).toHaveAttribute("data-tooltip-id", "map-tooltip");
    expect(markers[0]).toHaveAttribute(
      "data-tooltip-content",
      "Armenia: 100 users",
    );
    expect(markers[1]).toHaveAttribute("data-tooltip-id", "map-tooltip");
    expect(markers[1]).toHaveAttribute(
      "data-tooltip-content",
      "USA: 200 users",
    );
  });
  it("should calculate scale-proportionate radii for map marker indicator circles", () => {
    render(<UsersGeoMap geoStats={mockGeoStats} />);
    const markers = screen.getAllByTestId("Marker");
    const usaCircles = markers[1].querySelectorAll("circle");
    const usaMainCircle = usaCircles[1];
    expect(usaMainCircle).toHaveAttribute("r", "16");
  });
  it("should render tooltip container component connected to the map", () => {
    render(<UsersGeoMap geoStats={mockGeoStats} />);
    expect(screen.getByTestId("ReactTooltip")).toHaveAttribute(
      "data-tooltip-id",
      "map-tooltip",
    );
  });
  it("should render layout skeletons and hide chart titles when isLoading is true", () => {
    const { container } = render(
      <UsersGeoMap geoStats={mockGeoStats} isLoading={true} />,
    );
    expect(
      screen.queryByText(/^global user telemetry map$/i),
    ).not.toBeInTheDocument();
    expect(screen.queryByTestId("ComposableMap")).not.toBeInTheDocument();
    const skeletons = container.getElementsByClassName("MuiSkeleton-root");
    expect(skeletons.length).toBeGreaterThan(0);
  });
});
