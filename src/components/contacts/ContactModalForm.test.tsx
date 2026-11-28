import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { describe, it, expect, vi, beforeEach } from "vitest";
import ContactModalForm from "./ContactModalForm";
import useBaseMutation from "../../hooks/shared/useBaseMutation";
import useUploadProgress from "../../hooks/shared/useUploadProgress";
type MockMutationResult = ReturnType<typeof useBaseMutation>;
vi.mock("../../hooks/shared/useBaseMutation");
vi.mock("../../hooks/shared/useUploadProgress");
vi.mock("@hookform/resolvers/zod", () => ({
  zodResolver: () => (values: any) => ({ errors: {}, values }),
}));
describe("ContactModalForm Component", () => {
  const mockOnClose = vi.fn();
  const mockMutateAsync = vi.fn();
  const defaultProps = {
    open: true,
    onClose: mockOnClose,
    selectedRow: null,
  };
  const mockSelectedRow = {
    _id: "c-789",
    type: "phone" as const,
    label: "Work Phone",
    value: "+123456789",
    link: "tel:+123456789",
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
    render(<ContactModalForm {...defaultProps} />);
    expect(screen.getByText("add contact")).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: /type/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/^label$/i)).toBeInTheDocument();
    expect(
      screen.getByRole("textbox", { name: /^email$/i }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/^link$/i)).toBeInTheDocument();
  });
  it("renders correctly in edit mode with pre-filled data", () => {
    render(
      <ContactModalForm {...defaultProps} selectedRow={mockSelectedRow} />,
    );
    expect(screen.getByText("edit contact")).toBeInTheDocument();
    expect(screen.getByLabelText(/^label$/i)).toHaveValue("Work Phone");
    expect(screen.getByRole("textbox", { name: /^phone$/i })).toHaveValue(
      "+123456789",
    );
    expect(screen.getByLabelText(/^link$/i)).toHaveValue("tel:+123456789");
  });
  it("switches input label dynamically when contact type changes", async () => {
    const user = userEvent.setup();
    render(<ContactModalForm {...defaultProps} />);
    expect(
      screen.getByRole("textbox", { name: /^email$/i }),
    ).toBeInTheDocument();
    const selectTrigger = screen.getByRole("combobox", { name: /type/i });
    await user.click(selectTrigger);
    const phoneOption = screen.getByRole("option", { name: /phone/i });
    await user.click(phoneOption);
    expect(
      screen.getByRole("textbox", { name: /^phone$/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("textbox", { name: /^email$/i }),
    ).not.toBeInTheDocument();
  });
  it("calls onClose when Cancel button is clicked", async () => {
    const user = userEvent.setup();
    render(<ContactModalForm {...defaultProps} />);
    await user.click(screen.getByRole("button", { name: /cancel/i }));
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
  it("triggers addAsync mutation on successful form submission in creation mode", async () => {
    const user = userEvent.setup();
    render(<ContactModalForm {...defaultProps} />);
    await user.type(screen.getByLabelText(/^label$/i), "Main Email");
    await user.type(
      screen.getByRole("textbox", { name: /^email$/i }),
      "main@example.com",
    );
    await user.type(
      screen.getByLabelText(/^link$/i),
      "mailto:main@example.com",
    );
    await user.click(screen.getByRole("button", { name: /save/i }));
    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          body: expect.objectContaining({
            type: "email",
            label: "Main Email",
            value: "main@example.com",
            link: "mailto:main@example.com",
          }),
        }),
      );
    });
    expect(mockOnClose).toHaveBeenCalled();
  });
  it("triggers updateAsync mutation when submitting in edit mode", async () => {
    const user = userEvent.setup();
    render(
      <ContactModalForm {...defaultProps} selectedRow={mockSelectedRow} />,
    );
    const labelInput = screen.getByLabelText(/^label$/i);
    await user.clear(labelInput);
    await user.type(labelInput, "Updated Office Phone");
    await user.click(screen.getByRole("button", { name: /save/i }));
    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledWith(
        expect.objectContaining({
          id: "c-789",
          body: expect.objectContaining({
            label: "Updated Office Phone",
          }),
        }),
      );
    });
  });
  it("shows loading indicator when submitting", () => {
    vi.mocked(useBaseMutation).mockReturnValue({
      mutateAsync: mockMutateAsync,
      isPending: true,
    } as unknown as MockMutationResult);
    render(<ContactModalForm {...defaultProps} />);
    expect(screen.getByText("Saving...")).toBeInTheDocument();
  });
});
