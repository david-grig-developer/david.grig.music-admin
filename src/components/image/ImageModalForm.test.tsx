import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import ImageModalForm from "./ImageModalForm";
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
describe("ImageModalForm Component", () => {
  const mockOnClose = vi.fn();
  const mockMutateAsync = vi.fn();
  const defaultProps = {
    open: true,
    onClose: mockOnClose,
    selectedRow: null,
  };
  const mockSelectedRow = {
    _id: "img-123",
    title: "Test Image Title",
    subtitle: "Test Image Subtitle",
    filePreview: { url: "image-url.jpg" },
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
    render(<ImageModalForm {...defaultProps} />);
    expect(screen.getByText("add image track")).toBeInTheDocument();
    expect(screen.getByLabelText(/^title$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^subtitle$/i)).toBeInTheDocument();
    expect(screen.getByText("Choose Image File")).toBeInTheDocument();
  });
  it("renders correctly in edit mode with pre-filled data", () => {
    render(
      <ImageModalForm {...defaultProps} selectedRow={mockSelectedRow as any} />,
    );
    expect(screen.getByText("edit image track")).toBeInTheDocument();
    expect(screen.getByLabelText(/^title$/i)).toHaveValue("Test Image Title");
    expect(screen.getByLabelText(/^subtitle$/i)).toHaveValue(
      "Test Image Subtitle",
    );
  });
  it("calls onClose when Cancel button is clicked", async () => {
    const user = userEvent.setup();
    render(<ImageModalForm {...defaultProps} />);
    await user.click(screen.getByRole("button", { name: /cancel/i }));
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
  it("triggers addAsync mutation on successful form submission in creation mode", async () => {
    const user = userEvent.setup();
    render(<ImageModalForm {...defaultProps} />);
    await user.type(screen.getByLabelText(/^title$/i), "New Artwork");
    await user.type(screen.getByLabelText(/^subtitle$/i), "New Description");
    const imageFile = new File(["image"], "photo.jpg", { type: "image/jpeg" });
    const imageInput = screen
      .getByText("Choose Image File")
      .querySelector("input") as HTMLInputElement;
    if (!imageInput) {
      throw new Error("Required file input element not found");
    }
    await user.upload(imageInput, imageFile);
    await user.click(screen.getByRole("button", { name: /save/i }));
    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          body: expect.objectContaining({
            title: "New Artwork",
            subtitle: "New Description",
            file: imageFile,
          }),
        }),
      );
    });
    expect(mockOnClose).toHaveBeenCalled();
  });
  it("triggers updateAsync mutation when submitting in edit mode", async () => {
    const user = userEvent.setup();
    render(
      <ImageModalForm {...defaultProps} selectedRow={mockSelectedRow as any} />,
    );
    const titleInput = screen.getByLabelText(/^title$/i);
    await user.clear(titleInput);
    await user.type(titleInput, "Updated Artwork Title");
    await user.click(screen.getByRole("button", { name: /save/i }));
    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          id: "img-123",
          body: expect.objectContaining({
            title: "Updated Artwork Title",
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
      uploadProgress: 90,
      onUploadProgress: vi.fn(),
      clearUploadProgress: vi.fn(),
    });
    render(<ImageModalForm {...defaultProps} />);
    expect(screen.getByText("Saving...")).toBeInTheDocument();
    expect(screen.getByText("uploading: 90")).toBeInTheDocument();
    expect(screen.getAllByRole("progressbar").length).toBe(2);
  });
});
