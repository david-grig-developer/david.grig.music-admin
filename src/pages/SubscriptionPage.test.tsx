import { render, screen } from "@testing-library/react";
import SubscriptionPage from "./SubscriptionPage";
import { vi, describe, it, expect } from "vitest";
vi.mock("../components/subscription/SubscriptionDataGrid", () => ({
  default: () => <div data-testid="mock-data-grid">DataGrid</div>,
}));
describe("SubscriptionPage Component", () => {
  it("should render SubscriptionDataGrid correctly", () => {
    render(<SubscriptionPage />);
    expect(screen.getByTestId("mock-data-grid")).toBeInTheDocument();
  });
});
