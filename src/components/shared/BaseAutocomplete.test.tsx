import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { useForm } from "react-hook-form";
import "@testing-library/jest-dom";
import { BaseAutocomplete } from "./BaseAutocomplete";

const TestFormWrapper = ({
  options,
  customOnChange,
  freeSolo = true,
  defaultValues = { location: "" },
}: any) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues,
  });

  return (
    <form onSubmit={handleSubmit(vi.fn())}>
      <BaseAutocomplete
        name="location"
        control={control}
        errors={errors}
        options={options}
        label="Select Location"
        freeSolo={freeSolo}
        onChange={customOnChange}
      />
    </form>
  );
};

describe("BaseAutocomplete Component", () => {
  const mockOptions = [
    { label: "Armenia", category: "Countries" },
    { label: "Russia", category: "Countries" },
    { label: "Yerevan", category: "Cities" },
  ];
  const mockOnChange = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should render autocomplete input layout with appropriate label", () => {
    render(
      <TestFormWrapper options={mockOptions} customOnChange={mockOnChange} />,
    );
    expect(screen.getByLabelText(/select location/i)).toBeInTheDocument();
  });

  it("should display options grouped by category when input is focused", async () => {
    render(
      <TestFormWrapper options={mockOptions} customOnChange={mockOnChange} />,
    );
    const input = screen.getByLabelText(/select location/i);
    fireEvent.focus(input);
    fireEvent.keyDown(input, { key: "ArrowDown" });

    await waitFor(() => {
      expect(screen.getByText("Countries")).toBeInTheDocument();
      expect(screen.getByText("Cities")).toBeInTheDocument();
      expect(screen.getByText("Armenia")).toBeInTheDocument();
      expect(screen.getByText("Yerevan")).toBeInTheDocument();
    });
  });

  it("should trigger hook-form state change and custom callback when existing option is selected", async () => {
    render(
      <TestFormWrapper options={mockOptions} customOnChange={mockOnChange} />,
    );
    const input = screen.getByLabelText(/select location/i);
    fireEvent.focus(input);
    fireEvent.keyDown(input, { key: "ArrowDown" });

    const option = await screen.findByText("Armenia");
    fireEvent.click(option);

    expect(input).toHaveValue("Armenia");
    expect(mockOnChange).toHaveBeenCalledWith("Armenia");
  });

  it("should allow custom user entry and inject 'Other' category when freeSolo is active", async () => {
    render(
      <TestFormWrapper
        options={mockOptions}
        customOnChange={mockOnChange}
        freeSolo={true}
      />,
    );
    const input = screen.getByLabelText(/select location/i);
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "Georgia" } });
    fireEvent.keyDown(input, { key: "ArrowDown" });

    const customOption = await screen.findByText("Georgia");
    expect(customOption).toBeInTheDocument();

    fireEvent.click(customOption);
    expect(input).toHaveValue("Georgia");
    expect(mockOnChange).toHaveBeenCalledWith("Georgia");
  });
});
