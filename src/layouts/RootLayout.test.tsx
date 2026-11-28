import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import RootLayout from "./RootLayout";
vi.mock("react-router", () => ({
  Navigate: ({ to, replace }: any) => (
    <div
      data-testid="MockNavigate"
      data-to={to}
      data-replace={replace ? "true" : "false"}
    />
  ),
  Outlet: () => <div data-testid="MockOutlet">Dashboard Content</div>,
}));
vi.mock("../components/root/RootAppBar", () => ({
  default: () => <div data-testid="MockRootAppBar">AppBar Panel</div>,
}));
vi.mock("../components/root/RootSideBarMini", () => ({
  default: () => (
    <div data-testid="MockRootSideBarMini">Sidebar Navigation</div>
  ),
}));
const mockAdminState = { data: null as any };
vi.mock("../hooks/auth/useGetAccount", () => ({
  default: () => ({
    data: mockAdminState.data,
  }),
}));
describe("RootLayout Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockAdminState.data = null;
  });
  it("should trigger programmatic redirect to login route when admin session is missing", () => {
    mockAdminState.data = null;
    render(<RootLayout />);
    const redirectNode = screen.getByTestId("MockNavigate");
    expect(redirectNode).toBeInTheDocument();
    expect(redirectNode).toHaveAttribute("data-to", "/login");
    expect(redirectNode).toHaveAttribute("data-replace", "true");
    expect(screen.queryByTestId("MockOutlet")).not.toBeInTheDocument();
  });
  it("should orchestrate full dashboard core workspace rendering when admin payload is populated", () => {
    mockAdminState.data = { email: "root@davidgrig.com", role: "superadmin" };
    render(<RootLayout />);
    expect(screen.queryByTestId("MockNavigate")).not.toBeInTheDocument();
    expect(screen.getByTestId("MockRootAppBar")).toBeInTheDocument();
    expect(screen.getByTestId("MockRootSideBarMini")).toBeInTheDocument();
    expect(screen.getByTestId("MockOutlet")).toBeInTheDocument();
    expect(screen.getByText("Dashboard Content")).toBeInTheDocument();
  });
});
