import { render, screen } from "@testing-library/react";
import MessagesPage from "./MessagesPage";
import { vi, describe, it, expect } from "vitest";
vi.mock("../components/message/MessageDataGrid", () => ({
  default: () => <div data-testid="mock-data-grid">DataGrid</div>,
}));
describe("MessagesPage Component", () => {
  it("should render MessageDataGrid correctly", () => {
    render(<MessagesPage />);
    expect(screen.getByTestId("mock-data-grid")).toBeInTheDocument();
  });
});
