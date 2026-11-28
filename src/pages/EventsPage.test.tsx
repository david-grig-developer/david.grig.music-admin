import { render, screen } from "@testing-library/react";
import EventsPage from "./EventsPage";
import { vi, describe, it, expect } from "vitest";
vi.mock("../components/Event/EventDataGrid", () => ({
  default: () => <div data-testid="mock-data-grid">DataGrid</div>,
}));
describe("EventsPage Component", () => {
  it("should render EventDataGrid correctly", () => {
    render(<EventsPage />);
    expect(screen.getByTestId("mock-data-grid")).toBeInTheDocument();
  });
});
