import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import SubscriptionsComparison from "./SubscriptionsComparison";
vi.mock("@mui/icons-material", () => ({
  MarkEmailRead: () =>
    React.createElement("svg", { "data-testid": "MarkEmailReadIcon" }),
}));
describe("SubscriptionsComparison Component", () => {
  const mockSubscriptions = [
    { email: "user1@test.com", count: 120 },
    { email: "user2@test.com", count: 30 },
  ];
  it("should return null when not loading and subscriptions array is empty or missing", () => {
    const { container } = render(
      <SubscriptionsComparison subscriptions={[]} />,
    );
    expect(container.firstChild).toBeNull();
  });
  it("should render table headers and titles with strict matching", () => {
    render(<SubscriptionsComparison subscriptions={mockSubscriptions} />);
    expect(
      screen.getByText(/^top newsletter subscribers$/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/^subscriber details$/i)).toBeInTheDocument();
    expect(screen.getByText(/^total submits$/i)).toBeInTheDocument();
    expect(screen.getByText(/^share rate$/i)).toBeInTheDocument();
  });
  it("should correctly render rows with ranks, names, and formatted clicks", () => {
    render(<SubscriptionsComparison subscriptions={mockSubscriptions} />);
    expect(screen.getByText(/^#1$/i)).toBeInTheDocument();
    expect(screen.getByText(/^user1@test.com$/i)).toBeInTheDocument();
    expect(screen.getByText("120")).toBeInTheDocument();
    expect(screen.getByText(/^#2$/i)).toBeInTheDocument();
    expect(screen.getByText(/^user2@test.com$/i)).toBeInTheDocument();
    expect(screen.getByText("30")).toBeInTheDocument();
    const mailIcons = screen.getAllByTestId("MarkEmailReadIcon");
    expect(mailIcons).toHaveLength(2);
  });
  it("should calculate and render valid share rate percentages and progress bar values", () => {
    render(<SubscriptionsComparison subscriptions={mockSubscriptions} />);
    expect(screen.getByText(/100\s?%/)).toBeInTheDocument();
    expect(screen.getByText(/25\s?%/)).toBeInTheDocument();
    const progressBars = screen.getAllByRole("progressbar");
    expect(progressBars).toHaveLength(2);
    expect(progressBars[0]).toHaveAttribute("aria-valuenow", "100");
    expect(progressBars[1]).toHaveAttribute("aria-valuenow", "25");
  });
  it("should display skeleton rows and omit content when isLoading is true", () => {
    render(
      <SubscriptionsComparison
        subscriptions={mockSubscriptions}
        isLoading={true}
      />,
    );
    expect(screen.queryByText(/^user1@test.com$/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("progressbar")).not.toBeInTheDocument();
    expect(screen.getByText(/^subscriber details$/i)).toBeInTheDocument();
  });
});
