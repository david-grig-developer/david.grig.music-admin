import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import SocialModalForm from "./SocialModalForm";
import useBaseMutation from "../../hooks/shared/useBaseMutation";
import useUploadProgress from "../../hooks/shared/useUploadProgress";

type MockMutationResult = ReturnType<typeof useBaseMutation>;

vi.mock("../../hooks/shared/useBaseMutation");
vi.mock("../../hooks/shared/useUploadProgress");
vi.mock("@hookform/resolvers/zod", () => ({
  zodResolver: () => (values: Record<string, unknown>) => ({
    errors: {},
    values,
  }),
}));

describe("SocialModalForm Component", () => {
  const mockOnClose = vi.fn();
  const mockMutateAsync = vi.fn();

  const defaultProps = {
    open: true,
    onClose: mockOnClose,
    selectedRow: null,
  };

  const mockSelectedRow = {
    _id: "soc-789",
    name: "GitHub",
    url: "https://github.com",
    isAvailable: false,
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

  it("renders correctly in creation mode with Available checked by default", () => {
    render(<SocialModalForm {...defaultProps} />);
    expect(screen.getByText("add social")).toBeInTheDocument();
    expect(screen.getByLabelText(/^name$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^url$/i)).toBeInTheDocument();
    expect(screen.getByRole("switch", { name: /available/i })).toBeChecked();
  });

  it("renders correctly in edit mode with pre-filled data including isAvailable", () => {
    render(<SocialModalForm {...defaultProps} selectedRow={mockSelectedRow} />);
    expect(screen.getByText("edit social")).toBeInTheDocument();
    expect(screen.getByLabelText(/^name$/i)).toHaveValue("GitHub");
    expect(screen.getByLabelText(/^url$/i)).toHaveValue("https://github.com");
    expect(
      screen.getByRole("switch", { name: /available/i }),
    ).not.toBeChecked();
  });

  it("calls onClose when Cancel button is clicked", async () => {
    const user = userEvent.setup();
    render(<SocialModalForm {...defaultProps} />);
    await user.click(screen.getByRole("button", { name: /cancel/i }));
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it("triggers addAsync mutation with toggled isAvailable on form submission", async () => {
    const user = userEvent.setup();
    render(<SocialModalForm {...defaultProps} />);
    await user.type(screen.getByLabelText(/^name$/i), "LinkedIn");
    await user.type(screen.getByLabelText(/^url$/i), "https://linkedin.com");
    await user.click(screen.getByRole("switch", { name: /available/i }));
    await user.click(screen.getByRole("button", { name: /save/i }));

    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          body: {
            name: "LinkedIn",
            url: "https://linkedin.com",
            isAvailable: false,
          },
        }),
      );
    });
    expect(mockOnClose).toHaveBeenCalled();
  });

  it("triggers updateAsync mutation when submitting in edit mode", async () => {
    const user = userEvent.setup();
    render(<SocialModalForm {...defaultProps} selectedRow={mockSelectedRow} />);
    const nameInput = screen.getByLabelText(/^name$/i);
    await user.clear(nameInput);
    await user.type(nameInput, "GitHub Enterprise");
    await user.click(screen.getByRole("switch", { name: /available/i }));
    await user.click(screen.getByRole("button", { name: /save/i }));

    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          id: "soc-789",
          body: {
            name: "GitHub Enterprise",
            url: "https://github.com",
            isAvailable: true,
          },
        }),
      );
    });
  });

  it("shows loading indicator when submitting", () => {
    vi.mocked(useBaseMutation).mockReturnValue({
      mutateAsync: mockMutateAsync,
      isPending: true,
    } as unknown as MockMutationResult);
    render(<SocialModalForm {...defaultProps} />);
    expect(screen.getByText("Saving...")).toBeInTheDocument();
  });
});
