import { render, screen } from "@testing-library/react";
import AudiosPage from "./AudiosPage";
vi.mock("../components/audio/AudioDataGrid", () => ({
  default: () => <div data-testid="mock-data-grid">DataGrid</div>,
}));
describe("AudiosPage Component", () => {
  it("should render AudioDataGrid correctly", () => {
    render(<AudiosPage />);
    expect(screen.getByTestId("mock-data-grid")).toBeInTheDocument();
  });
});
