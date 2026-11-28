import { render, screen } from "@testing-library/react";
import ImagesPage from "./ImagesPage";
import { vi, describe, it, expect } from "vitest";
vi.mock("../components/image/ImageDataGrid", () => ({
  default: () => <div data-testid="mock-data-grid">DataGrid</div>,
}));
describe("ImagesPage Component", () => {
  it("should render ImageDataGrid correctly", () => {
    render(<ImagesPage />);
    expect(screen.getByTestId("mock-data-grid")).toBeInTheDocument();
  });
});
