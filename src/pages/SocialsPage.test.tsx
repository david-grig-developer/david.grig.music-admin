import { render, screen } from "@testing-library/react";
import SocialsPage from "./SocialsPage";
import { vi, describe, it, expect } from "vitest";
vi.mock("../components/socials/SocialDataGrid", () => ({
  default: () => <div data-testid="mock-data-grid">DataGrid</div>,
}));
describe("SocialsPage Component", () => {
  it("should render SocialDataGrid correctly", () => {
    render(<SocialsPage />);
    expect(screen.getByTestId("mock-data-grid")).toBeInTheDocument();
  });
});
