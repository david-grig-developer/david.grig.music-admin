import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";
import "@testing-library/jest-dom";
import LoginForm from "./LoginForm";
const mockMutate = vi.fn();
let mockIsPending = false;
vi.mock("../../hooks/auth/useLoginAccount", () => ({
  default: () => ({
    mutate: mockMutate,
    isPending: mockIsPending,
  }),
}));
vi.mock("@hookform/resolvers/zod", () => ({
  zodResolver: () => (values: any) => {
    const errors: any = {};
    if (!values.email) errors.email = { message: "Email is required" };
    if (!values.password) errors.password = { message: "Password is required" };
    return { values, errors };
  },
}));
vi.mock("@mui/icons-material", () => ({
  Visibility: () =>
    React.createElement("svg", { "data-testid": "VisibilityIcon" }),
  VisibilityOff: () =>
    React.createElement("svg", { "data-testid": "VisibilityOffIcon" }),
  LoginIcon: () => React.createElement("svg", { "data-testid": "LoginIcon" }),
}));
describe("LoginForm Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockIsPending = false;
  });
  it("should render credentials input fields and submission action button", () => {
    render(<LoginForm />);
    expect(screen.getByLabelText(/^email$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /sign in/i }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("VisibilityIcon")).toBeInTheDocument();
  });
  it("should toggle password field type attributes when visibility icon is clicked", () => {
    render(<LoginForm />);
    const passwordInput = screen.getByLabelText(/^password$/i);
    const visibilityBtn = screen
      .getByTestId("VisibilityIcon")
      .closest("button");
    expect(passwordInput).toHaveAttribute("type", "password");
    fireEvent.click(visibilityBtn!);
    expect(passwordInput).toHaveAttribute("type", "text");
    expect(screen.getByTestId("VisibilityOffIcon")).toBeInTheDocument();
    fireEvent.click(screen.getByTestId("VisibilityOffIcon"));
    expect(passwordInput).toHaveAttribute("type", "password");
  });
  it("should trigger validation errors when trying to submit empty form fields", async () => {
    render(<LoginForm />);
    const submitBtn = screen.getByRole("button", { name: /sign in/i });
    fireEvent.click(submitBtn);
    expect(await screen.findByText("Email is required")).toBeInTheDocument();
    expect(screen.getByText("Password is required")).toBeInTheDocument();
    expect(mockMutate).not.toHaveBeenCalled();
  });
  it("should package data payload inside body property and trigger mutation endpoint upon valid submission", async () => {
    render(<LoginForm />);
    const emailInput = screen.getByLabelText(/^email$/i);
    const passwordInput = screen.getByLabelText(/^password$/i);
    const submitBtn = screen.getByRole("button", { name: /sign in/i });
    fireEvent.change(emailInput, { target: { value: "admin@davidgrig.com" } });
    fireEvent.change(passwordInput, { target: { value: "pass1234" } });
    fireEvent.click(submitBtn);
    await waitFor(() => {
      expect(mockMutate).toHaveBeenCalledWith({
        body: {
          email: "admin@davidgrig.com",
          password: "pass1234",
        },
      });
    });
  });
  it("should freeze submission controls and display loading spinner during pending transaction state", () => {
    mockIsPending = true;
    render(<LoginForm />);
    const submitBtn = screen.getByRole("button", { name: /signing in\.\.\./i });
    expect(submitBtn).toBeDisabled();
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });
});
