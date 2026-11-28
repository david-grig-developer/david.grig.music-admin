import { render, screen } from "@testing-library/react";
import LoginPage from "./LoginPage";
import { describe, it, expect, vi } from "vitest";
import { MemoryRouter } from "react-router";

vi.mock("../components/auth/LoginForm", () => ({
  default: () => <div data-testid="mock-login-form">LoginForm</div>,
}));

describe("LoginPage Component", () => {
  it("should render title and login form without registration elements", () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>,
    );
    expect(screen.getByText("Sign In")).toBeInTheDocument();
    expect(screen.getByTestId("mock-login-form")).toBeInTheDocument();
    expect(screen.queryByText(/don't have account/i)).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /sign up/i }),
    ).not.toBeInTheDocument();
  });
});
