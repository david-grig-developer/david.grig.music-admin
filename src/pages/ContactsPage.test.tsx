import { render, screen } from "@testing-library/react";
import ContactsPage from "./ContactsPage";
import { vi, describe, it, expect } from "vitest";
vi.mock("../components/contacts/ContactDataGrid", () => ({
  default: () => <div data-testid="mock-data-grid">DataGrid</div>,
}));
describe("ContactsPage Component", () => {
  it("should render ContactDataGrid correctly", () => {
    render(<ContactsPage />);
    expect(screen.getByTestId("mock-data-grid")).toBeInTheDocument();
  });
});
