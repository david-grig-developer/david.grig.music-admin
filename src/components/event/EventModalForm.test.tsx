import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import React from "react";
import "@testing-library/jest-dom";
import EventModalForm from "./EventModalForm";
vi.mock("@hookform/resolvers/zod", () => ({
  zodResolver: () => (values: any) => ({ errors: {}, values }),
}));
vi.mock("@mui/x-date-pickers", () => ({
  LocalizationProvider: ({ children }: any) => (
    <div data-testid="LocalizationProvider">{children}</div>
  ),
  DesktopDatePicker: ({ label }: any) => (
    <div data-testid="DesktopDatePicker">{label}</div>
  ),
  TimePicker: ({ label }: any) => <div data-testid="TimePicker">{label}</div>,
}));
vi.mock("@mui/x-date-pickers/AdapterDateFns", () => ({
  AdapterDateFns: class {},
}));
vi.mock("./Participants", () => ({
  default: () => <div data-testid="ParticipantsSection" />,
}));
vi.mock("../shared/BaseAutocomplete", () => ({
  BaseAutocomplete: ({ label, name }: any) => (
    <div data-testid="BaseAutocomplete" data-name={name}>
      <span>{label}</span>
    </div>
  ),
}));
vi.mock("../shared/FilePreview", () => ({
  default: () => <div data-testid="FilePreview" />,
}));
vi.mock("@mui/icons-material", () => ({
  FileUpload: () =>
    React.createElement("svg", { "data-testid": "FileUploadIcon" }),
  Save: () => React.createElement("svg", { "data-testid": "SaveIcon" }),
}));
const mockMutateAsync = vi.fn().mockResolvedValue(undefined);
const mockHookState = {
  isPending: false,
  uploadProgress: 0,
};
vi.mock("../../hooks/shared/useBaseMutation", () => ({
  default: () => ({
    mutateAsync: mockMutateAsync,
    get isPending() {
      return mockHookState.isPending;
    },
  }),
}));
vi.mock("../../hooks/shared/useUploadProgress", () => ({
  default: () => ({
    get uploadProgress() {
      return mockHookState.uploadProgress;
    },
    onUploadProgress: vi.fn(),
  }),
}));
vi.mock("../../api/eventApi", () => ({
  addEvent: vi.fn(),
  updateEvent: vi.fn(),
  getCountriesSynchronously: vi.fn(() => [
    { label: "Armenia", isoCode: "AM" },
    { label: "Russia", isoCode: "RU" },
  ]),
  getCitiesSynchronously: vi.fn((isoCode) => [
    { label: isoCode === "AM" ? "Yerevan" : "Moscow" },
  ]),
}));
describe("EventModalForm Component", () => {
  const mockOnClose = vi.fn();
  const mockSelectedRow = {
    _id: "evt-777",
    title: "Tech Conference 2026",
    subtitle: "React 19 Core",
    date: new Date("2026-11-15T00:00:00.000Z"),
    time: new Date("2026-11-15T18:30:00.000Z"),
    place: "Expo Center",
    city: "Yerevan",
    country: "Armenia",
    location: "44.5152, 40.1792",
    participants: [],
    createdAt: "2026-11-01T12:00:00.000Z",
  };
  beforeEach(() => {
    vi.clearAllMocks();
    mockHookState.isPending = false;
    mockHookState.uploadProgress = 0;
  });
  it("should render 'add event' dialog header mode when selectedRow is null", () => {
    render(
      <EventModalForm open={true} onClose={mockOnClose} selectedRow={null} />,
    );
    expect(screen.getByText(/^add event$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^title$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^subtitle$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^place$/i)).toBeInTheDocument();
  });
  it("should render 'edit event' dialog header mode and prefill values from selectedRow", () => {
    render(
      <EventModalForm
        open={true}
        onClose={mockOnClose}
        selectedRow={mockSelectedRow}
      />,
    );
    expect(screen.getByText(/^edit event$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^title$/i)).toHaveValue(
      "Tech Conference 2026",
    );
    expect(screen.getByLabelText(/^subtitle$/i)).toHaveValue("React 19 Core");
    expect(screen.getByLabelText(/^place$/i)).toHaveValue("Expo Center");
  });
  it("should render child structural subcomponents properly", () => {
    render(
      <EventModalForm open={true} onClose={mockOnClose} selectedRow={null} />,
    );
    expect(screen.getByTestId("LocalizationProvider")).toBeInTheDocument();
    expect(screen.getByTestId("ParticipantsSection")).toBeInTheDocument();
    expect(screen.getAllByTestId("BaseAutocomplete").length).toBeGreaterThan(0);
  });
  it("should display upload progress indicator when isSubmitting is true and progress > 0", () => {
    mockHookState.isPending = true;
    mockHookState.uploadProgress = 45;
    render(
      <EventModalForm open={true} onClose={mockOnClose} selectedRow={null} />,
    );
    expect(screen.getByText("uploading: 45")).toBeInTheDocument();
    const progressBars = screen.getAllByRole("progressbar");
    const linearProgress = progressBars.find(
      (el) => el.getAttribute("aria-valuenow") === "45",
    );
    expect(linearProgress).toBeDefined();
  });
  it("should block controls and render spinner button label when isSubmitting is true", () => {
    mockHookState.isPending = true;
    render(
      <EventModalForm open={true} onClose={mockOnClose} selectedRow={null} />,
    );
    const saveButton = screen.getByRole("button", { name: /saving\.\.\./i });
    expect(saveButton).toBeDisabled();
    expect(screen.getByRole("button", { name: /cancel/i })).toBeDisabled();
  });
  it("should hit correct mutate hook endpoint and wrap submit inside waitFor handler", async () => {
    render(
      <EventModalForm open={true} onClose={mockOnClose} selectedRow={null} />,
    );
    const titleInput = screen.getByLabelText(/^title$/i);
    fireEvent.change(titleInput, { target: { value: "New Global Event" } });
    const form = screen.getByText(/^add event$/i).closest("form");
    expect(form).toBeInTheDocument();
    fireEvent.submit(form!);
    await waitFor(() => {
      expect(mockMutateAsync).toHaveBeenCalledTimes(1);
    });
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });
});
