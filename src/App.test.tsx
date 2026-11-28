import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";
vi.mock("react-router-dom", () => ({
  RouterProvider: () => (
    <div data-testid="MockRouterProvider">Application Router Active</div>
  ),
}));
const mockAdminState = {
  data: null as any,
  isPending: false,
  isFetching: false,
};
const mockThemeState = { theme: "dark" };
vi.mock("./hooks/auth/useGetAccount", () => ({
  default: () => ({
    data: mockAdminState.data,
    isPending: mockAdminState.isPending,
    isFetching: mockAdminState.isFetching,
  }),
}));
vi.mock("./store/useThemeMode", () => ({
  default: () => ({
    theme: mockThemeState.theme,
  }),
}));
vi.mock("./components/shared/BrandLoader", () => ({
  default: () => <div data-testid="MockBrandLoader">Loading Session...</div>,
}));
describe("App Root Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockAdminState.data = null;
    mockAdminState.isPending = false;
    mockAdminState.isFetching = false;
    mockThemeState.theme = "dark";
  });
  it("should display core splash brand loader layout when session query state is pending", () => {
    mockAdminState.isPending = true;
    render(<App />);
    expect(screen.getByTestId("MockBrandLoader")).toBeInTheDocument();
    expect(screen.queryByTestId("MockRouterProvider")).not.toBeInTheDocument();
  });
  it("should accurately render application core workspace router when session authentication succeeds", () => {
    mockAdminState.data = { _id: "admin-1", email: "chief@davidgrig.com" };
    mockAdminState.isPending = false;
    render(<App />);
    expect(screen.getByTestId("MockRouterProvider")).toBeInTheDocument();
    expect(screen.queryByTestId("MockBrandLoader")).not.toBeInTheDocument();
  });
});
