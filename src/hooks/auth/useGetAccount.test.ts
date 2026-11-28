import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook } from "@testing-library/react";
import { useQuery } from "@tanstack/react-query";
import useGetAccount from "./useGetAccount";
vi.mock("@tanstack/react-query", () => ({
  useQuery: vi.fn(),
}));
vi.mock("../../api/accountApi", () => ({
  getAccount: vi.fn(),
}));
describe("useGetAccount Custom Hook", () => {
  const mockAdminPayload = {
    _id: "adm-100",
    email: "admin@davidgrig.com",
    role: "root",
  };
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it("should successfully return authenticated admin account payload on query success", () => {
    vi.mocked(useQuery).mockReturnValue({
      data: mockAdminPayload,
      isSuccess: true,
      isError: false,
      isLoading: false,
      status: "success",
    } as any);
    const { result } = renderHook(() => useGetAccount());
    const accountData = result.current.data!;
    expect(result.current.isSuccess).toBe(true);
    expect(accountData).toEqual(mockAdminPayload);
    expect(accountData.email).toBe("admin@davidgrig.com");
  });
  it("should expose proper error state flags when session retrieval fails", () => {
    vi.mocked(useQuery).mockReturnValue({
      data: undefined,
      isSuccess: false,
      isError: true,
      isLoading: false,
      error: new Error("Unauthorized"),
      status: "error",
    } as any);
    const { result } = renderHook(() => useGetAccount());
    expect(result.current.isSuccess).toBe(false);
    expect(result.current.isError).toBe(true);
    expect(result.current.data).toBeUndefined();
    expect(result.current.error).toBeInstanceOf(Error);
  });
});
