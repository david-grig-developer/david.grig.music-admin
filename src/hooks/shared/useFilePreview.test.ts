import { renderHook } from "@testing-library/react";
import useFilePreview from "./useFilePreview";
describe("useFilePreview Custom Hook", () => {
  const mockObjectUrl = "blob:http://localhost:3000/mock-uuid-string";
  beforeEach(() => {
    vi.stubGlobal("URL", {
      createObjectURL: vi.fn(() => mockObjectUrl),
      revokeObjectURL: vi.fn(),
    });
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });
  it("should initialize with null state when no file payload is provided", () => {
    const { result } = renderHook(() => useFilePreview(null));
    expect(result.current.fileUrl).toBeNull();
    expect(URL.createObjectURL).not.toHaveBeenCalled();
  });
  it("should successfully generate blob object url when valid file is injected", () => {
    const dummyFile = new File(["content"], "track.mp3", {
      type: "audio/mpeg",
    });
    const { result } = renderHook(() => useFilePreview(dummyFile));
    expect(result.current.fileUrl).toBe(mockObjectUrl);
    expect(URL.createObjectURL).toHaveBeenCalledWith(dummyFile);
  });
  it("should trigger revokeObjectURL memory cleanup routine when component unmounts", () => {
    const dummyFile = new File(["content"], "image.png", { type: "image/png" });
    const { result, unmount } = renderHook(() => useFilePreview(dummyFile));
    expect(result.current.fileUrl).toBe(mockObjectUrl);
    unmount();
    expect(URL.revokeObjectURL).toHaveBeenCalledWith(mockObjectUrl);
  });
});
