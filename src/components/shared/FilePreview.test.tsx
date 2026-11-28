import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import FilePreview from "./FilePreview";
const mockFileUrl = "blob:http://localhost:3000/mock-local-file";

vi.mock("../../hooks/shared/useFilePreview", () => ({
  default: (file: File | null) => ({
    fileUrl: file ? mockFileUrl : null,
  }),
}));
describe("FilePreview Component", () => {
  const mockServerUrl = "https://test.com";
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it("should return null and render nothing when both file sources are absent", () => {
    const { container } = render(
      <FilePreview serverFileUrl={undefined} localFile={null} type="image" />,
    );
    expect(container.firstChild).toBeNull();
  });
  it("should render an image element with correct source when type is image", () => {
    render(
      <FilePreview
        serverFileUrl="https://test.com"
        localFile={null}
        type="image"
      />,
    );
    const imgElement = screen.getByRole("img");
    expect(imgElement).toBeInTheDocument();
    expect(imgElement).toHaveAttribute("src", "https://test.com");
  });
  it("should render an audio element with controls configuration when type is audio", () => {
    const { container } = render(
      <FilePreview
        serverFileUrl={mockServerUrl}
        localFile={null}
        type="audio"
      />,
    );
    const audioElement = container.querySelector("audio");
    expect(audioElement).toBeInTheDocument();
    expect(audioElement).toHaveAttribute("src", mockServerUrl);
    expect(audioElement).toHaveProperty("controls", true);
  });
  it("should render a video element with controls configuration when type is video", () => {
    const { container } = render(
      <FilePreview
        serverFileUrl="https://test.com"
        localFile={null}
        type="video"
      />,
    );
    const videoElement = container.querySelector("video");
    expect(videoElement).toBeInTheDocument();
    expect(videoElement).toHaveAttribute("src", "https://test.com");
    expect(videoElement).toHaveProperty("controls", true);
  });
  it("should prioritize local file Blob URL over server URL when local file is provided", () => {
    const dummyFile = new File([""], "photo.png", { type: "image/png" });
    render(
      <FilePreview
        serverFileUrl="https://server.com"
        localFile={dummyFile}
        type="image"
      />,
    );
    const imgElement = screen.getByRole("img");
    expect(imgElement).toHaveAttribute("src", mockFileUrl);
  });
});
