import { renderHook, act } from "@testing-library/react";
import useFilePreviewDrawer from "./useFilePreviewDrawer";
import type { IFilePreview } from "../../types/shared/file.types";
describe("useFilePreviewDrawer Custom Hook", () => {
  const mockFilePayload: IFilePreview = {
    name: "audio_track.mp3",
    url: "https://storage.com",
    type: "audio",
    mimetype: "audio/mpeg",
    size: 1024,
  };
  it("should initialize with null filePreview state by default", () => {
    const { result } = renderHook(() => useFilePreviewDrawer());
    expect(result.current.filePreview).toBeNull();
  });
  it("should update filePreview state with correct payload when openFilePreview is invoked", () => {
    const { result } = renderHook(() => useFilePreviewDrawer());
    act(() => {
      result.current.openFilePreview(mockFilePayload);
    });
    expect(result.current.filePreview).toEqual(mockFilePayload);
  });
  it("should reset filePreview state back to null when closeFilePreview is invoked", () => {
    const { result } = renderHook(() => useFilePreviewDrawer());
    act(() => {
      result.current.openFilePreview(mockFilePayload);
    });
    expect(result.current.filePreview).toEqual(mockFilePayload);
    act(() => {
      result.current.closeFilePreview();
    });
    expect(result.current.filePreview).toBeNull();
  });
});
