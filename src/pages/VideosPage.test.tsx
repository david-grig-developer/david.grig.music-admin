import { render, screen } from "@testing-library/react";
import VideosPage from "./VideosPage";
import { vi, describe, it, expect } from "vitest";
vi.mock("../components/video/VideoDataGrid", () => ({
  default: () => <div data-testid="mock-data-grid">DataGrid</div>,
}));
describe("VideosPage Component", () => {
  it("should render VideoDataGrid correctly", () => {
    render(<VideosPage />);
    expect(screen.getByTestId("mock-data-grid")).toBeInTheDocument();
  });
});
