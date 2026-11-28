import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";
import "@testing-library/jest-dom";
import RootSideBarMini from "./RootSideBarMini";

const mockNavigate = vi.fn();
const mockLocation = { pathname: "/admin/dashboard" };

vi.mock("react-router", () => ({
  useNavigate: () => mockNavigate,
  useLocation: () => mockLocation,
}));

type SvgProps = React.SVGProps<SVGSVGElement>;

vi.mock("@mui/icons-material", () => {
  const createMockIcon = (testId: string) => (props: SvgProps) =>
    React.createElement("svg", { ...props, "data-testid": testId });

  return {
    __esModule: true,
    Check: createMockIcon("Check"),
    Message: createMockIcon("Message"),
    default: {
      SmartDisplayIcon: createMockIcon("SmartDisplayIcon"),
      AudiotrackIcon: createMockIcon("AudiotrackIcon"),
      ImageIcon: createMockIcon("ImageIcon"),
      InfoIcon: createMockIcon("InfoIcon"),
      EventIcon: createMockIcon("EventIcon"),
      ContactsIcon: createMockIcon("ContactsIcon"),
      YouTubeIcon: createMockIcon("YouTubeIcon"),
      MenuIcon: createMockIcon("MenuIcon"),
      ChevronLeftIcon: createMockIcon("ChevronLeftIcon"),
      ChevronRightIcon: createMockIcon("ChevronRightIcon"),
    },
    SmartDisplayIcon: createMockIcon("SmartDisplayIcon"),
    AudiotrackIcon: createMockIcon("AudiotrackIcon"),
    ImageIcon: createMockIcon("ImageIcon"),
    InfoIcon: createMockIcon("InfoIcon"),
    EventIcon: createMockIcon("EventIcon"),
    ContactsIcon: createMockIcon("ContactsIcon"),
    YouTubeIcon: createMockIcon("YouTubeIcon"),
    MenuIcon: createMockIcon("MenuIcon"),
    ChevronLeftIcon: createMockIcon("ChevronLeftIcon"),
    ChevronRightIcon: createMockIcon("ChevronRightIcon"),
  };
});

describe("RootSideBarMini Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockLocation.pathname = "/admin/dashboard";
  });

  it("should render all navigation icons inside permanent drawer layout", () => {
    render(<RootSideBarMini />);
    expect(screen.getByTestId("SmartDisplayIcon")).toBeInTheDocument();
    expect(screen.getByTestId("AudiotrackIcon")).toBeInTheDocument();
    expect(screen.getByTestId("EventIcon")).toBeInTheDocument();
    expect(screen.getByTestId("MenuIcon")).toBeInTheDocument();
    expect(screen.getByTestId("Message")).toBeInTheDocument();
    expect(screen.getByTestId("Check")).toBeInTheDocument();
  });

  it("should navigate to correct path when a menu item button is clicked", async () => {
    render(<RootSideBarMini />);
    const openBtn = screen.getByRole("button", { name: /open drawer/i });
    fireEvent.click(openBtn);
    await waitFor(() => {
      expect(screen.getByText("Audio")).toBeInTheDocument();
    });
    const audioLabel = screen.getByText("Audio");
    const audioBtn =
      audioLabel.closest("[role='button']") || audioLabel.closest("button");
    expect(audioBtn).toBeInTheDocument();
    fireEvent.click(audioBtn!);
    expect(mockNavigate).toHaveBeenCalledWith("audio");
  });

  it("should handle full toggle open/close drawer workflow sequence", async () => {
    render(<RootSideBarMini />);
    expect(screen.queryByText("Videos")).not.toBeInTheDocument();
    const openBtn = screen.getByRole("button", { name: /open drawer/i });
    fireEvent.click(openBtn);
    await waitFor(() => {
      expect(screen.getByText("Videos")).toBeInTheDocument();
    });
    const closeBtn = screen.getByRole("button", { name: /close drawer/i });
    expect(closeBtn).toBeInTheDocument();
    fireEvent.click(closeBtn);
    await waitFor(() => {
      expect(screen.queryByText("Videos")).not.toBeInTheDocument();
    });
  });

  it("should accurately identify active route state including deep subpages", async () => {
    mockLocation.pathname = "/admin/events/add";
    render(<RootSideBarMini />);
    const openBtn = screen.getByRole("button", { name: /open drawer/i });
    fireEvent.click(openBtn);
    await waitFor(() => {
      const activeText = screen.getByText("Events");
      expect(activeText).toHaveStyle({ fontWeight: "600" });
    });
  });
});
