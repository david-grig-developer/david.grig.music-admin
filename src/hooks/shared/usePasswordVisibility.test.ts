import { renderHook, act } from "@testing-library/react";
import usePasswordVisibility from "./usePasswordVisibility";
describe("usePasswordVisibility Custom Hook", () => {
  it("should initialize with false visibility state by default", () => {
    const { result } = renderHook(() => usePasswordVisibility());
    expect(result.current.passwordVisible).toBe(false);
  });
  it("should initialize with true visibility state when defaultPasswordVisible is passed as true", () => {
    const { result } = renderHook(() => usePasswordVisibility(true));
    expect(result.current.passwordVisible).toBe(true);
  });
  it("should toggle password visibility state from false to true when invoked", () => {
    const { result } = renderHook(() => usePasswordVisibility());
    expect(result.current.passwordVisible).toBe(false);
    act(() => {
      result.current.togglePasswordVisibility();
    });
    expect(result.current.passwordVisible).toBe(true);
  });
  it("should toggle password visibility state back to false when invoked multiple times", () => {
    const { result } = renderHook(() => usePasswordVisibility(true));
    expect(result.current.passwordVisible).toBe(true);
    act(() => {
      result.current.togglePasswordVisibility();
    });
    expect(result.current.passwordVisible).toBe(false);
  });
});
