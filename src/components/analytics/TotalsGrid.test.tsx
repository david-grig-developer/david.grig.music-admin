import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import TotalsGrid from "./TotalsGrid";
vi.mock("@mui/icons-material", () => ({
  Headphones: () =>
    React.createElement("svg", { "data-testid": "HeadphonesIcon" }),
  OndemandVideo: () =>
    React.createElement("svg", { "data-testid": "OndemandVideoIcon" }),
  ContactPage: () =>
    React.createElement("svg", { "data-testid": "ContactPageIcon" }),
  Event: () => React.createElement("svg", { "data-testid": "EventIcon" }),
  Share: () => React.createElement("svg", { "data-testid": "ShareIcon" }),
  Subscriptions: () =>
    React.createElement("svg", { "data-testid": "SubscriptionsIcon" }),
}));
describe("TotalsGrid Component", () => {
  const mockTotals = {
    audio: 14200,
    video: 8500,
    contacts: 320,
    subscriptions: 11050,
    events: 450,
    socials: 980,
  };
  it("should render all metric cards with strict title matching and formatted values", () => {
    render(<TotalsGrid totals={mockTotals} />);
    expect(screen.getByText(/^listened audio$/i)).toBeInTheDocument();
    expect(screen.getByText(/^video watched$/i)).toBeInTheDocument();
    expect(screen.getByText(/^contact form$/i)).toBeInTheDocument();
    expect(screen.getByText(/^subscription form$/i)).toBeInTheDocument();
    expect(screen.getByText(/^event clicks$/i)).toBeInTheDocument();
    expect(screen.getByText(/^social clicks$/i)).toBeInTheDocument();
    expect(screen.getByText(/^14[\s,.]?200$/)).toBeInTheDocument();
    expect(screen.getByText(/^8[\s,.]?500$/)).toBeInTheDocument();
    expect(screen.getByText(/^320$/)).toBeInTheDocument();
    expect(screen.getByText(/^11[\s,.]?050$/)).toBeInTheDocument();
    expect(screen.getByText(/^450$/)).toBeInTheDocument();
    expect(screen.getByText(/^980$/)).toBeInTheDocument();
  });
  it("should verify presence of all descriptive vanilla icons", () => {
    render(<TotalsGrid totals={mockTotals} />);
    expect(screen.getByTestId("HeadphonesIcon")).toBeInTheDocument();
    expect(screen.getByTestId("OndemandVideoIcon")).toBeInTheDocument();
  });
  it("should fall back to zeroes when totals prop is omitted", () => {
    render(<TotalsGrid />);
    const zeroValues = screen.getAllByText(/^0$/);
    expect(zeroValues.length).toBe(6);
  });
  it("should display skeleton layout and hide numeric values when isLoading is true", () => {
    const { container } = render(
      <TotalsGrid totals={mockTotals} isLoading={true} />,
    );
    expect(screen.queryByText(/^14[\s,.]?200$/)).not.toBeInTheDocument();
    const skeletons = container.getElementsByClassName("MuiSkeleton-root");
    expect(skeletons.length).toBe(6);
  });
});
