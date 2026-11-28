import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";
import "@testing-library/jest-dom";
import ParticipantModal from "./ParticipantModal";
vi.mock("@hookform/resolvers/zod", () => ({
  zodResolver: () => (values: any) => ({ errors: {}, values }),
}));
let mockFileUrl: string | undefined = "blob:mock-avatar-url";
vi.mock("../../hooks/shared/useFilePreview", () => ({
  default: () => ({
    fileUrl: mockFileUrl,
  }),
}));
vi.mock("../shared/BaseAutocomplete", () => ({
  BaseAutocomplete: ({ label, name }: any) => (
    <div data-testid="BaseAutocomplete" data-name={name}>
      <label>{label}</label>
    </div>
  ),
}));
vi.mock("@mui/icons-material", () => ({
  Save: () => React.createElement("svg", { "data-testid": "SaveIcon" }),
  Delete: () => React.createElement("svg", { "data-testid": "DeleteIcon" }),
  PhotoCamera: () =>
    React.createElement("svg", { "data-testid": "PhotoCameraIcon" }),
}));
describe("ParticipantModal Component", () => {
  const mockOnSubmit = vi.fn();
  const mockOnClose = vi.fn();
  const mockParticipant = {
    fullName: "John Doe",
    role: "Guitar",
    isLeader: true,
    avatar: null,
    deleteAvatar: false,
    serverAvatarURL: "https://test.com",
  };
  beforeEach(() => {
    vi.clearAllMocks();
    mockFileUrl = "blob:mock-avatar-url";
  });
  it("should render 'add participant' dialog mode when participant is null", () => {
    render(
      <ParticipantModal
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        participant={null}
      />,
    );
    expect(screen.getByText(/^add participant$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^fullname$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^leader$/i)).not.toBeChecked();
    expect(screen.getByRole("button", { name: /^add$/i })).toBeInTheDocument();
  });
  it("should render 'edit participant' dialog mode with prefilled values", () => {
    render(
      <ParticipantModal
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        participant={mockParticipant}
      />,
    );
    expect(screen.getByText(/^edit participant$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^fullname$/i)).toHaveValue("John Doe");
    expect(screen.getByLabelText(/^leader$/i)).toBeChecked();
    expect(screen.getByRole("button", { name: /^save$/i })).toBeInTheDocument();
  });
  it("should handle avatar file attachment via hidden file input click", async () => {
    render(
      <ParticipantModal
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        participant={null}
      />,
    );
    const fileInput = screen.getByText(
      (_content, element) =>
        element?.tagName.toLowerCase() === "input" &&
        element.getAttribute("type") === "file",
    );
    const testFile = new File(["avatar-content"], "avatar.png", {
      type: "image/png",
    });
    fireEvent.change(fileInput, { target: { files: [testFile] } });
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: /remove photo/i }),
      ).toBeInTheDocument();
    });
  });
  it("should hide remove button and clear url when delete action is executed", async () => {
    const { rerender } = render(
      <ParticipantModal
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        participant={mockParticipant}
      />,
    );
    const removePhotoBtn = screen.getByRole("button", {
      name: /remove photo/i,
    });
    fireEvent.click(removePhotoBtn);
    mockFileUrl = undefined;
    rerender(
      <ParticipantModal
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        participant={mockParticipant}
      />,
    );
    await waitFor(() => {
      expect(
        screen.queryByRole("button", { name: /remove photo/i }),
      ).not.toBeInTheDocument();
    });
  });
  it("should successfuly trigger onSubmit with payload when action button is clicked", async () => {
    render(
      <ParticipantModal
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        participant={null}
      />,
    );
    const fullNameInput = screen.getByLabelText(/^fullname$/i);
    fireEvent.change(fullNameInput, { target: { value: "New Musician" } });
    const submitBtn = screen.getByRole("button", { name: /^add$/i });
    fireEvent.click(submitBtn);
    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledTimes(1);
    });
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
  it("should trigger onClose callback when cancel button is clicked", () => {
    render(
      <ParticipantModal
        open={true}
        onClose={mockOnClose}
        onSubmit={mockOnSubmit}
        participant={null}
      />,
    );
    const cancelBtn = screen.getByRole("button", { name: /cancel/i });
    fireEvent.click(cancelBtn);
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
});
