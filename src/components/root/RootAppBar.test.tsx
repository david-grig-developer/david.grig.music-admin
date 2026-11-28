import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import "@testing-library/jest-dom";
import RootAppBar from "./RootAppBar";
const mockNavigate = vi.fn();
vi.mock("react-router", () => ({
  useNavigate: () => mockNavigate,
}));
vi.mock("../account/AdminMenu", () => ({
  default: ({ open, onSignOut, onThemeToggle }: any) =>
    open ? (
      <div data-testid="AdminMenu">
        <button data-testid="SignOutBtn" onClick={onSignOut}>
          Sign Out Trigger
        </button>
        <button data-testid="ThemeToggleBtn" onClick={onThemeToggle}>
          Toggle Theme
        </button>
      </div>
    ) : null,
}));
vi.mock("../shared/WarningDialog", () => ({
  default: ({ open, onSubmit, onClose, title }: any) =>
    open ? (
      <div data-testid="WarningDialog">
        <span>{title}</span>
        <button data-testid="ConfirmLogoutBtn" onClick={onSubmit}>
          Confirm
        </button>
        <button data-testid="CloseWarningBtn" onClick={onClose}>
          Cancel
        </button>
      </div>
    ) : null,
}));
vi.mock("@mui/icons-material", () => ({
  DashboardIcon: () =>
    React.createElement("svg", { "data-testid": "DashboardIcon" }),
  SettingsIcon: () =>
    React.createElement("svg", { "data-testid": "SettingsIcon" }),
}));
const mockMenuState = { open: false, anchorEl: null as any };
const mockModalState = { isModalOpen: false };
const mockThemeState = { theme: "dark" };
const mockLogoutMutate = vi.fn();
const mockSetTheme = vi.fn();
const mockHandleMenuClick = vi.fn();
const mockHandleCloseMenu = vi.fn();
const mockHandleOpenModal = vi.fn();
const mockHandleCloseModal = vi.fn();
vi.mock("../../hooks/auth/useLogoutAccount", () => ({
  default: () => ({
    mutate: mockLogoutMutate,
    isPending: false,
  }),
}));
vi.mock("../../store/useThemeMode", () => ({
  default: () => ({
    theme: mockThemeState.theme,
    setTheme: mockSetTheme,
  }),
}));
vi.mock("../../hooks/shared/useMenu", () => ({
  default: () => ({
    open: mockMenuState.open,
    anchorEl: mockMenuState.anchorEl,
    handleClick: mockHandleMenuClick,
    handleCloseMenu: mockHandleCloseMenu,
  }),
}));
vi.mock("../../hooks/shared/useModal", () => ({
  default: () => ({
    isModalOpen: mockModalState.isModalOpen,
    handleOpenModal: mockHandleOpenModal,
    handleCloseModal: mockHandleCloseModal,
  }),
}));
vi.mock("../../hooks/auth/useGetAccount", () => ({
  default: () => ({
    data: { email: "admin@davidgrig.com", role: "root" },
    isLoading: false,
  }),
}));
describe("RootAppBar Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockMenuState.open = false;
    mockMenuState.anchorEl = null;
    mockModalState.isModalOpen = false;
    mockThemeState.theme = "dark";
  });
  it("should render header branding and main navigation elements smoothly", () => {
    render(<RootAppBar />);
    expect(screen.getByText(/admin panel/i)).toBeInTheDocument();
    expect(screen.getByTestId("DashboardIcon")).toBeInTheDocument();
    expect(screen.getByTestId("SettingsIcon")).toBeInTheDocument();
  });
  it("should trigger home navigation route redirect when branding dashboard icon button is clicked", () => {
    render(<RootAppBar />);
    const homeBtn = screen.getByTestId("DashboardIcon").closest("button");
    expect(homeBtn).toBeInTheDocument();
    fireEvent.click(homeBtn!);
    expect(mockNavigate).toHaveBeenCalledWith("/");
  });
  it("should invoke internal menu anchor handler click callback when settings icon is pressed", () => {
    render(<RootAppBar />);
    const settingsBtn = screen.getByTestId("SettingsIcon").closest("button");
    expect(settingsBtn).toBeInTheDocument();
    fireEvent.click(settingsBtn!);
    expect(mockHandleMenuClick).toHaveBeenCalledTimes(1);
  });
  it("should display admin context sub-menu and process light/dark theme toggle actions", () => {
    mockMenuState.open = true;
    render(<RootAppBar />);
    expect(screen.getByTestId("AdminMenu")).toBeInTheDocument();
    const themeBtn = screen.getByTestId("ThemeToggleBtn");
    fireEvent.click(themeBtn);
    expect(mockSetTheme).toHaveBeenCalledWith("light");
  });
  it("should manage full destructive log out session termination pipeline sequences cleanly via warning dialog", () => {
    mockMenuState.open = true;
    mockModalState.isModalOpen = true;
    render(<RootAppBar />);
    expect(screen.getByTestId("WarningDialog")).toBeInTheDocument();
    expect(screen.getByText(/^sign out$/i)).toBeInTheDocument();
    const confirmBtn = screen.getByTestId("ConfirmLogoutBtn");
    fireEvent.click(confirmBtn);
    expect(mockLogoutMutate).toHaveBeenCalledTimes(1);
  });
});
