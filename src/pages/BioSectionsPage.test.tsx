import { render, screen } from "@testing-library/react";
import BioSectionsPage from "./BioSectionsPage";
import { vi, describe, it, expect } from "vitest";
vi.mock("../components/bio-section/BioSectionDataGrid", () => ({
  default: () => <div data-testid="mock-data-grid">DataGrid</div>,
}));
describe("BioSectionsPage Component", () => {
  it("should render BioSectionDataGrid correctly", () => {
    render(<BioSectionsPage />);
    expect(screen.getByTestId("mock-data-grid")).toBeInTheDocument();
  });
});
