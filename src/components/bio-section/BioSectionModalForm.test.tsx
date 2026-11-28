import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import BioSectionModalForm from "./BioSectionModalForm";
import useBaseMutation from "../../hooks/shared/useBaseMutation";
import useUploadProgress from "../../hooks/shared/useUploadProgress";
type MockMutationResult = ReturnType<typeof useBaseMutation>;
vi.mock("../../hooks/shared/useBaseMutation");
vi.mock("../../hooks/shared/useUploadProgress");
vi.mock("../shared/FilePreview", () => ({
  default: () => <div data-testid="file-preview" />,
}));
describe("BioSectionModalForm Component", () => {
  const mockOnClose = vi.fn();
  const mockMutateAsync = vi.fn();
  const defaultProps = {
    open: true,
    onClose: mockOnClose,
    selectedRow: null,
  };
  const mockSelectedRow = {
    _id: "789",
    title: "Valid Bio Title",
    subtitle: "Valid Bio Subtitle",
    body: "This is a long enough bio body content that easily satisfies the minimum fifty characters requirement of the zod schema validation.",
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
    render(<BioSectionModalForm {...defaultProps} />);
    expect(screen.getByText("add bio section")).toBeInTheDocument();
    expect(screen.getByLabelText(/^title$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^subtitle$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^body$/i)).toBeInTheDocument();
    expect(screen.getByText("Select Poster")).toBeInTheDocument();
  });
  it("renders correctly in edit mode with pre-filled data", () => {
    render(
      <BioSectionModalForm
        {...defaultProps}
        selectedRow={mockSelectedRow as any}
      />,
    );
    expect(screen.getByText("edit bio section")).toBeInTheDocument();
    expect(screen.getByLabelText(/^title$/i)).toHaveValue("Valid Bio Title");
    expect(screen.getByLabelText(/^subtitle$/i)).toHaveValue(
      "Valid Bio Subtitle",
    );
    expect(screen.getByLabelText(/^body$/i)).toHaveValue(mockSelectedRow.body);
  });
  it("calls onClose when Cancel button is clicked", async () => {
    const user = userEvent.setup();
    render(<BioSectionModalForm {...defaultProps} />);
    await user.click(screen.getByRole("button", { name: /cancel/i }));
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
  it("triggers addAsync mutation on successful form submission in creation mode", async () => {
    const user = userEvent.setup();
    render(<BioSectionModalForm {...defaultProps} />);
    await user.type(screen.getByLabelText(/^title$/i), "New Bio Title");
    await user.type(screen.getByLabelText(/^subtitle$/i), "New Bio Subtitle");
    const longBodyText =
      "This is another text that contains more than fifty characters to pass validation successfully.";
    await user.type(screen.getByLabelText(/^body$/i), longBodyText);
    const imageFile = new File(["image"], "photo.jpg", { type: "image/jpeg" });
    const imageInput = screen
      .getByText("Select Poster")
      .querySelector("input") as HTMLInputElement;
    if (!imageInput) {
      throw new Error("Poster input element not found");
    }
    await user.upload(imageInput, imageFile);
    await user.click(screen.getByRole("button", { name: /save/i }));
    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          body: expect.objectContaining({
            title: "New Bio Title",
            subtitle: "New Bio Subtitle",
            body: longBodyText,
            posterFile: imageFile,
          }),
        }),
      );
    });
    expect(mockOnClose).toHaveBeenCalled();
  });
  it("triggers updateAsync mutation when submitting in edit mode", async () => {
    const user = userEvent.setup();
    render(
      <BioSectionModalForm
        {...defaultProps}
        selectedRow={mockSelectedRow as any}
      />,
    );
    const titleInput = screen.getByLabelText(/^title$/i);
    await user.clear(titleInput);
    await user.type(titleInput, "Updated Bio Title");
    await user.click(screen.getByRole("button", { name: /save/i }));
    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          id: "789",
          body: expect.objectContaining({
            title: "Updated Bio Title",
            body: mockSelectedRow.body,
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
      uploadProgress: 75,
      onUploadProgress: vi.fn(),
      clearUploadProgress: vi.fn(),
    });
    render(<BioSectionModalForm {...defaultProps} />);
    expect(screen.getByText("Saving...")).toBeInTheDocument();
    expect(screen.getByText("uploading: 75")).toBeInTheDocument();
    expect(screen.getAllByRole("progressbar").length).toBe(2);
  });
});
