import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import VideoModalForm from "./VideoModalForm";
import useBaseMutation from "../../hooks/shared/useBaseMutation";
import useUploadProgress from "../../hooks/shared/useUploadProgress";
type MockMutationResult = ReturnType<typeof useBaseMutation>;
vi.mock("../../hooks/shared/useBaseMutation");
vi.mock("../../hooks/shared/useUploadProgress");
vi.mock("../shared/FilePreview", () => ({
  default: () => <div data-testid="file-preview" />,
}));
vi.mock("@hookform/resolvers/zod", () => ({
  zodResolver: () => (values: any) => ({ errors: {}, values }),
}));
describe("VideoModalForm Component", () => {
  const mockOnClose = vi.fn();
  const mockMutateAsync = vi.fn();
  const defaultProps = {
    open: true,
    onClose: mockOnClose,
    selectedRow: null,
  };
  const mockSelectedRow = {
    _id: "v-789",
    title: "Test Video Title",
    subtitle: "Test Video Subtitle",
    filePreview: { url: "video-url.mp4" },
    posterFilePreview: { url: "image-url.jpg" },
  };
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(useUploadProgress).mockReturnValue({
      uploadProgress: 0,
      onUploadProgress: vi.fn(),
      clearUploadProgress: vi.fn(),
    });
    vi.mocked(useBaseMutation).mockReturnValue({
      mutateAsync: mockMutateAsync,
      isPending: false,
    } as unknown as MockMutationResult);
  });
  it("renders correctly in creation mode", () => {
    render(<VideoModalForm {...defaultProps} />);
    expect(screen.getByText("add video track")).toBeInTheDocument();
    expect(screen.getByLabelText(/^title$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^subtitle$/i)).toBeInTheDocument();
    expect(screen.getByText("Choose Video File")).toBeInTheDocument();
    expect(screen.getByText("Choose Poster Image")).toBeInTheDocument();
  });
  it("renders correctly in edit mode with pre-filled data", () => {
    render(
      <VideoModalForm {...defaultProps} selectedRow={mockSelectedRow as any} />,
    );
    expect(screen.getByText("edit video")).toBeInTheDocument();
    expect(screen.getByLabelText(/^title$/i)).toHaveValue("Test Video Title");
    expect(screen.getByLabelText(/^subtitle$/i)).toHaveValue(
      "Test Video Subtitle",
    );
  });
  it("calls onClose when Cancel button is clicked", async () => {
    const user = userEvent.setup();
    render(<VideoModalForm {...defaultProps} />);
    await user.click(screen.getByRole("button", { name: /cancel/i }));
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
  it("triggers addAsync mutation on successful form submission in creation mode", async () => {
    const user = userEvent.setup();
    render(<VideoModalForm {...defaultProps} />);
    await user.type(screen.getByLabelText(/^title$/i), "New Video");
    await user.type(screen.getByLabelText(/^subtitle$/i), "New Subtitle");
    const videoFile = new File(["video"], "movie.mp4", { type: "video/mp4" });
    const posterFile = new File(["image"], "thumb.jpg", { type: "image/jpeg" });
    const videoInput = screen
      .getByText("Choose Video File")
      .querySelector("input") as HTMLInputElement;
    const posterInput = screen
      .getByText("Choose Poster Image")
      .querySelector("input") as HTMLInputElement;
    if (!videoInput || !posterInput) {
      throw new Error("Required file input elements not found");
    }
    await user.upload(videoInput, videoFile);
    await user.upload(posterInput, posterFile);
    await user.click(screen.getByRole("button", { name: /save/i }));
    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          body: expect.objectContaining({
            title: "New Video",
            subtitle: "New Subtitle",
            file: videoFile,
            posterFile: posterFile,
          }),
        }),
      );
    });
    expect(mockOnClose).toHaveBeenCalled();
  });
  it("triggers updateAsync mutation when submitting in edit mode", async () => {
    const user = userEvent.setup();
    render(
      <VideoModalForm {...defaultProps} selectedRow={mockSelectedRow as any} />,
    );
    const titleInput = screen.getByLabelText(/^title$/i);
    await user.clear(titleInput);
    await user.type(titleInput, "Updated Video Title");
    await user.click(screen.getByRole("button", { name: /save/i }));
    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          id: "v-789",
          body: expect.objectContaining({
            title: "Updated Video Title",
          }),
        }),
      );
    });
  });
  it("shows loading indicator and upload progress when submitting", () => {
    vi.mocked(useBaseMutation).mockReturnValue({
      mutateAsync: mockMutateAsync,
      isPending: true,
    } as unknown as MockMutationResult);
    vi.mocked(useUploadProgress).mockReturnValue({
      uploadProgress: 60,
      onUploadProgress: vi.fn(),
      clearUploadProgress: vi.fn(),
    });
    render(<VideoModalForm {...defaultProps} />);
    expect(screen.getByText("Saving...")).toBeInTheDocument();
    expect(screen.getByText("uploading: 60")).toBeInTheDocument();
    expect(screen.getAllByRole("progressbar").length).toBe(2);
  });
});
