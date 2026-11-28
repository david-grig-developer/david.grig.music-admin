import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import {
  useMutation,
  useQueryClient,
  type QueryClient,
  type UseMutationOptions,
} from "@tanstack/react-query";
import { useNavigate } from "react-router";
import { useSnackbar, type ProviderContext } from "notistack";
import type { AxiosError } from "axios";
import useLoginAccount from "./useLoginAccount";
import type { IAccount } from "../../types/account.types";
import type { loginAccount } from "../../api/authApi";

vi.mock("@tanstack/react-query", () => ({
  useMutation: vi.fn(),
  useQueryClient: vi.fn(),
}));

vi.mock("react-router", () => ({
  useNavigate: vi.fn(),
}));

vi.mock("notistack", () => ({
  useSnackbar: vi.fn(),
}));

vi.mock("../../api/authApi", () => ({
  loginAccount: vi.fn(),
}));

type LoginVariables = Parameters<typeof loginAccount>[0];
type LoginError = AxiosError<{ message?: string }>;
type LoginMutationOptions = UseMutationOptions<
  IAccount,
  LoginError,
  LoginVariables
>;

describe("useLoginAccount Custom Hook", () => {
  const mockNavigate = vi.fn();
  const mockEnqueueSnackbar = vi.fn();
  const mockQueryClient = {
    setQueryData: vi.fn(),
  };

  const mockAccountResponse = {
    _id: "acc-123",
    email: "root@davidgrig.com",
    profile: {
      firstName: "David",
    },
  } as IAccount;

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useNavigate).mockReturnValue(mockNavigate);
    vi.mocked(useSnackbar).mockReturnValue({
      enqueueSnackbar: mockEnqueueSnackbar,
    } as unknown as ProviderContext);
    vi.mocked(useQueryClient).mockReturnValue(
      mockQueryClient as unknown as QueryClient,
    );
  });

  it("should execute full onSuccess pipeline workflow sequence correctly", () => {
    vi.mocked(useMutation).mockImplementation((options) => {
      const typedOptions = options as unknown as LoginMutationOptions;
      return {
        mutate: (variables: LoginVariables) => {
          typedOptions.onSuccess?.(
            mockAccountResponse,
            variables,
            undefined,
            {} as never,
          );
        },
        isPending: false,
      } as unknown as ReturnType<typeof useMutation>;
    });

    const { result } = renderHook(() => useLoginAccount());

    act(() => {
      result.current.mutate({
        body: { email: "root@test.com", password: "password123" },
      });
    });

    expect(mockQueryClient.setQueryData).toHaveBeenCalledWith(
      ["account"],
      mockAccountResponse,
    );
    expect(mockEnqueueSnackbar).toHaveBeenCalledWith("Welcome back, David!", {
      variant: "success",
    });
    expect(mockNavigate).toHaveBeenCalledWith("/");
  });

  it("should process custom fallback validation error messages on server mutation rejection", () => {
    const mockErrorResponse = {
      response: {
        data: {
          message: "Invalid email or secret passphrase",
        },
      },
    } as LoginError;

    vi.mocked(useMutation).mockImplementation((options) => {
      const typedOptions = options as unknown as LoginMutationOptions;
      return {
        mutate: (variables: LoginVariables) => {
          typedOptions.onError?.(
            mockErrorResponse,
            variables,
            undefined,
            {} as never,
          );
        },
        isPending: false,
      } as unknown as ReturnType<typeof useMutation>;
    });

    const { result } = renderHook(() => useLoginAccount());

    act(() => {
      result.current.mutate({
        body: { email: "wrong@test.com", password: "bad" },
      });
    });

    expect(mockEnqueueSnackbar).toHaveBeenCalledWith(
      "Invalid email or secret passphrase",
      { variant: "error" },
    );
    expect(mockNavigate).not.toHaveBeenCalled();
    expect(mockQueryClient.setQueryData).not.toHaveBeenCalled();
  });
});
