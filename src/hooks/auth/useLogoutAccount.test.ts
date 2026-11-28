import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import useLogoutAccount from "./useLogoutAccount";
vi.mock("@tanstack/react-query", () => ({
  useMutation: vi.fn(),
  useQueryClient: vi.fn(),
}));
vi.mock("react-router", () => ({
  useNavigate: vi.fn(),
}));
vi.mock("../../api/authApi", () => ({
  logoutAccount: vi.fn(),
}));
describe("useLogoutAccount Custom Hook", () => {
  const mockNavigate = vi.fn();
  const mockQueryClient = {
    clear: vi.fn(),
    setQueryData: vi.fn(),
    removeQueries: vi.fn(),
  };
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useNavigate).mockReturnValue(mockNavigate);
    vi.mocked(useQueryClient).mockReturnValue(mockQueryClient as any);
  });
  it("should execute full onSuccess pipeline workflow sequence correctly upon logout", () => {
    vi.mocked(useMutation).mockImplementation((options: any) => {
      return {
        mutate: () => {
          options.onSuccess({ message: "Logged out successfully" });
        },
        isPending: false,
      } as any;
    });
    const { result } = renderHook(() => useLogoutAccount());
    act(() => {
      result.current.mutate();
    });
    expect(mockNavigate).toHaveBeenCalledWith("/login", { replace: true });
    expect(mockQueryClient.clear).toHaveBeenCalledTimes(1);
    expect(mockQueryClient.setQueryData).toHaveBeenCalledWith(
      ["account"],
      null,
    );
    expect(mockQueryClient.removeQueries).toHaveBeenCalledWith({
      queryKey: ["account"],
    });
  });
});
