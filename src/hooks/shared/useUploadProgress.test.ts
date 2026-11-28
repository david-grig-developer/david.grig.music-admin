import { renderHook, act } from "@testing-library/react";
import type { AxiosProgressEvent } from "axios";
import useUploadProgress from "./useUploadProgress";
describe("useUploadProgress Custom Hook", () => {
  it("should initialize with zero progress state", () => {
    const { result } = renderHook(() => useUploadProgress());
    expect(result.current.uploadProgress).toBe(0);
  });
  it("should correctly calculate and update progress percentage from AxiosProgressEvent", () => {
    const { result } = renderHook(() => useUploadProgress());
    const mockEvent: AxiosProgressEvent = {
      loaded: 45,
      total: 100,
      bytes: 45,
      lengthComputable: true,
    };
    act(() => {
      result.current.onUploadProgress(mockEvent);
    });
    expect(result.current.uploadProgress).toBe(45);
  });
  it("should handle floating-point values and round the final progress correctly", () => {
    const { result } = renderHook(() => useUploadProgress());
    const mockEvent: AxiosProgressEvent = {
      loaded: 1,
      total: 3,
      bytes: 1,
      lengthComputable: true,
    };
    act(() => {
      result.current.onUploadProgress(mockEvent);
    });
    expect(result.current.uploadProgress).toBe(33);
  });
  it("should reset progress state back to zero when clearUploadProgress is invoked", () => {
    const { result } = renderHook(() => useUploadProgress());
    const mockEvent: AxiosProgressEvent = {
      loaded: 80,
      total: 100,
      bytes: 80,
      lengthComputable: true,
    };
    act(() => {
      result.current.onUploadProgress(mockEvent);
    });
    expect(result.current.uploadProgress).toBe(80);
    act(() => {
      result.current.clearUploadProgress();
    });
    expect(result.current.uploadProgress).toBe(0);
  });
  it("should skip progress state updates if progressEvent total is undefined", () => {
    const { result } = renderHook(() => useUploadProgress());
    const mockEvent: AxiosProgressEvent = {
      loaded: 50,
      total: undefined,
      bytes: 50,
      lengthComputable: false,
    };
    act(() => {
      result.current.onUploadProgress(mockEvent);
    });
    expect(result.current.uploadProgress).toBe(0);
  });
});
