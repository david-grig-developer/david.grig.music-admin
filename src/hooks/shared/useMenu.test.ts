import { renderHook, act } from "@testing-library/react";
import React from "react";
import useMenu from "./useMenu";
describe("useMenu Custom Hook", () => {
  it("should initialize with null anchor element and open state as false", () => {
    const { result } = renderHook(() => useMenu());
    expect(result.current.anchorEl).toBeNull();
    expect(result.current.open).toBe(false);
  });
  it("should set anchorEl and switch open state to true when handleClick is invoked", () => {
    const { result } = renderHook(() => useMenu());
    const dummyElement = document.createElement("button");
    const mockEvent = {
      currentTarget: dummyElement,
    } as unknown as React.MouseEvent<HTMLElement>;
    act(() => {
      result.current.handleClick(mockEvent);
    });
    expect(result.current.anchorEl).toBe(dummyElement);
    expect(result.current.open).toBe(true);
  });
  it("should reset anchorEl to null and switch open state back to false on handleCloseMenu", () => {
    const { result } = renderHook(() => useMenu());
    const dummyElement = document.createElement("button");
    const mockEvent = {
      currentTarget: dummyElement,
    } as unknown as React.MouseEvent<HTMLElement>;
    act(() => {
      result.current.handleClick(mockEvent);
    });
    expect(result.current.open).toBe(true);
    act(() => {
      result.current.handleCloseMenu();
    });
    expect(result.current.anchorEl).toBeNull();
    expect(result.current.open).toBe(false);
  });
});
