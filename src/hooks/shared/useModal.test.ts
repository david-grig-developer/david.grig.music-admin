import { renderHook, act } from "@testing-library/react";
import useModal from "./useModal";
describe("useModal Custom Hook", () => {
  it("should initialize with false modal open state by default", () => {
    const { result } = renderHook(() => useModal());
    expect(result.current.isModalOpen).toBe(false);
  });
  it("should switch isModalOpen state to true when handleOpenModal is invoked", () => {
    const { result } = renderHook(() => useModal());
    act(() => {
      result.current.handleOpenModal();
    });
    expect(result.current.isModalOpen).toBe(true);
  });
  it("should switch isModalOpen state back to false when handleCloseModal is invoked", () => {
    const { result } = renderHook(() => useModal());
    act(() => {
      result.current.handleOpenModal();
    });
    expect(result.current.isModalOpen).toBe(true);
    act(() => {
      result.current.handleCloseModal();
    });
    expect(result.current.isModalOpen).toBe(false);
  });
});
