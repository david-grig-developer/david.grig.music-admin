import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import React from "react";
import "@testing-library/jest-dom";
import Participants from "./Participants";
vi.mock("@mui/icons-material", () => ({
  Add: () => React.createElement("svg", { "data-testid": "AddIcon" }),
  Edit: () => React.createElement("svg", { "data-testid": "EditIcon" }),
  Delete: () => React.createElement("svg", { "data-testid": "DeleteIcon" }),
  Person: () => React.createElement("svg", { "data-testid": "PersonIcon" }),
}));
vi.mock("./ParticipantModal", () => ({
  default: ({ open, participant, onClose, onSubmit }: any) =>
    open ? (
      <div data-testid="ParticipantModal">
        <span>Modal Active</span>
        <span data-testid="ModalParticipantName">
          {participant?.fullName || "new"}
        </span>
        <button data-testid="ModalCloseBtn" onClick={onClose}>
          Close
        </button>
        <button
          data-testid="ModalSubmitBtn"
          onClick={() => onSubmit({ fullName: "Submitted" })}
        >
          Submit
        </button>
      </div>
    ) : null,
}));
const mockHandleAdd = vi.fn();
const mockHandleRemove = vi.fn();
const mockHandleUpdate = vi.fn();
const mockHandleCloseModal = vi.fn();
const mockHandleSubmit = vi.fn();
let mockHookData = {
  participants: [] as any[],
  selectedParticipant: null as any,
  selectedIndex: null as number | null,
  isModalOpen: false,
};
vi.mock("../../hooks/event/useParticipants", () => ({
  default: () => ({
    ...mockHookData,
    handleAdd: mockHandleAdd,
    handleRemove: mockHandleRemove,
    handleUpdate: mockHandleUpdate,
    handleCloseModal: mockHandleCloseModal,
    handleSubmit: mockHandleSubmit,
  }),
}));
if (typeof window !== "undefined") {
  window.URL.createObjectURL = vi.fn(() => "blob:mock-url");
}
describe("Participants Component", () => {
  const mockControl = {} as any;
  beforeEach(() => {
    vi.clearAllMocks();
    mockHookData = {
      participants: [],
      selectedParticipant: null,
      selectedIndex: null,
      isModalOpen: false,
    };
  });
  it("should render headers and 'No participants' block when list is empty", () => {
    render(<Participants control={mockControl} />);
    expect(screen.getByText(/^participants$/i)).toBeInTheDocument();
    expect(
      screen.getByText(/^no participants added yet\.$/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /add participant/i }),
    ).toBeInTheDocument();
  });
  it("should trigger handleAdd callback when add button is clicked", () => {
    render(<Participants control={mockControl} />);
    const addButton = screen.getByRole("button", { name: /add participant/i });
    fireEvent.click(addButton);
    expect(mockHandleAdd).toHaveBeenCalledTimes(1);
  });
  it("should correctly render a list of participants with regular and leader states", () => {
    mockHookData.participants = [
      {
        id: "p1",
        fullName: "Alice Smith",
        role: "Speaker",
        isLeader: true,
        serverAvatarURL: "https://test.com",
      },
      {
        id: "p2",
        fullName: "Bob Jones",
        role: "Moderator",
        isLeader: false,
        avatar: new File([], "avatar.jpg"),
      },
    ];
    render(<Participants control={mockControl} />);
    expect(screen.getByText("Alice Smith (Leader)")).toBeInTheDocument();
    expect(screen.getByText("Speaker")).toBeInTheDocument();
    expect(screen.getByText("Bob Jones")).toBeInTheDocument();
    expect(screen.getByText("Moderator")).toBeInTheDocument();
    expect(
      screen.queryByText(/^no participants added yet\.$/i),
    ).not.toBeInTheDocument();
  });
  it("should trigger handleUpdate and handleRemove actions on icon clicks", () => {
    const targetParticipant = {
      id: "p1",
      fullName: "Alice Smith",
      role: "Speaker",
    };
    mockHookData.participants = [targetParticipant];
    render(<Participants control={mockControl} />);
    const editBtn = screen.getByRole("button", { name: /^edit$/i });
    const deleteBtn = screen.getByRole("button", { name: /^delete$/i });
    fireEvent.click(editBtn);
    expect(mockHandleUpdate).toHaveBeenCalledWith(0, targetParticipant);
    fireEvent.click(deleteBtn);
    expect(mockHandleRemove).toHaveBeenCalledWith(0);
  });
  it("should mount ParticipantModal correctly when isModalOpen is true", () => {
    mockHookData.isModalOpen = true;
    mockHookData.selectedParticipant = {
      _id: "part-99",
      fullName: "Charlie Brown",
    };
    render(<Participants control={mockControl} />);
    expect(screen.getByTestId("ParticipantModal")).toBeInTheDocument();
    expect(screen.getByTestId("ModalParticipantName")).toHaveTextContent(
      "Charlie Brown",
    );
  });
});
