import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import AudioModalForm from "./AudioModalForm";
import useBaseMutation from "../../hooks/shared/useBaseMutation";
import useUploadProgress from "../../hooks/shared/useUploadProgress";
type MockMutationResult = ReturnType<typeof useBaseMutation>;
vi.mock("../../hooks/shared/useBaseMutation");
vi.mock("../../hooks/shared/useUploadProgress");
vi.mock("../shared/FilePreview", () => ({
  default: () => <div data-testid="file-preview" />,
}));
describe("AudioModalForm Component", () => {
  const mockOnClose = vi.fn();
  const mockMutateAsync = vi.fn();
  const defaultProps = {
    open: true,
    onClose: mockOnClose,
    selectedRow: null,
  };
  const mockSelectedRow = {
    _id: "123",
    title: "Test Title",
    subtitle: "Test Subtitle",
    filePreview: { url: "audio-url.mp3" },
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
    render(<AudioModalForm {...defaultProps} />);
    expect(screen.getByText("add audio track")).toBeInTheDocument();
    expect(screen.getByLabelText(/^title$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^subtitle$/i)).toBeInTheDocument();
    expect(screen.getByText("Choose Audio File")).toBeInTheDocument();
    expect(screen.getByText("Choose Poster Image")).toBeInTheDocument();
  });
  it("renders correctly in edit mode with pre-filled data", () => {
    render(
      <AudioModalForm {...defaultProps} selectedRow={mockSelectedRow as any} />,
    );
    expect(screen.getByText("edit audio track")).toBeInTheDocument();
    expect(screen.getByLabelText(/^title$/i)).toHaveValue("Test Title");
    expect(screen.getByLabelText(/^subtitle$/i)).toHaveValue("Test Subtitle");
  });
  it("calls onClose when Cancel button is clicked", async () => {
    const user = userEvent.setup();
    render(<AudioModalForm {...defaultProps} />);
    await user.click(screen.getByRole("button", { name: /cancel/i }));
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
  it("triggers addAsync mutation on successful form submission in creation mode", async () => {
    const user = userEvent.setup();
    render(<AudioModalForm {...defaultProps} />);
    await user.type(screen.getByLabelText(/^title$/i), "New Audio");
    await user.type(screen.getByLabelText(/^subtitle$/i), "New Subtitle");
    const audioFile = new File(["audio"], "track.mp3", { type: "audio/mp3" });
    const audioInput = screen
      .getByText("Choose Audio File")
      .querySelector("input") as HTMLInputElement;
    if (!audioInput) {
      throw new Error("Audio input element not found");
    }
    await user.upload(audioInput, audioFile);
    await user.click(screen.getByRole("button", { name: /save/i }));
    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          body: expect.objectContaining({
            title: "New Audio",
            subtitle: "New Subtitle",
            file: audioFile,
          }),
        }),
      );
    });
    expect(mockOnClose).toHaveBeenCalled();
  });
  it("triggers updateAsync mutation when submitting in edit mode", async () => {
    const user = userEvent.setup();
    render(
      <AudioModalForm {...defaultProps} selectedRow={mockSelectedRow as any} />,
    );
    const titleInput = screen.getByLabelText(/^title$/i);
    await user.clear(titleInput);
    await user.type(titleInput, "Updated Title");
    await user.click(screen.getByRole("button", { name: /save/i }));
    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          id: "123",
          body: expect.objectContaining({
            title: "Updated Title",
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
      uploadProgress: 45,
      onUploadProgress: vi.fn(),
      clearUploadProgress: vi.fn(),
    });
    render(<AudioModalForm {...defaultProps} />);
    expect(screen.getByText("Saving...")).toBeInTheDocument();
    expect(screen.getByText("uploading: 45")).toBeInTheDocument();
    expect(screen.getAllByRole("progressbar").length).toBe(2);
  });
});
