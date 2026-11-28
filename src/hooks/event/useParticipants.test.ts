import { renderHook, act } from "@testing-library/react";
import { useForm } from "react-hook-form";
import useParticipants from "./useParticipants";
describe("useParticipants Custom Hook", () => {
  const mockParticipant = {
    fullName: "John Doe",
    role: "Speaker",
    avatar: null,
  };
  it("should initialize with default empty states", () => {
    const { result: formResult } = renderHook(() =>
      useForm<any>({ defaultValues: { participants: [] } }),
    );
    const { result: hookResult } = renderHook(() =>
      useParticipants({ control: formResult.current.control }),
    );
    expect(hookResult.current.participants).toHaveLength(0);
    expect(hookResult.current.isModalOpen).toBe(false);
    expect(hookResult.current.selectedParticipant).toBeNull();
    expect(hookResult.current.selectedIndex).toBeNull();
  });
  it("should open modal in creation mode when handleAdd is invoked", () => {
    const { result: formResult } = renderHook(() =>
      useForm<any>({ defaultValues: { participants: [] } }),
    );
    const { result: hookResult } = renderHook(() =>
      useParticipants({ control: formResult.current.control }),
    );
    act(() => {
      hookResult.current.handleAdd();
    });
    expect(hookResult.current.isModalOpen).toBe(true);
    expect(hookResult.current.selectedParticipant).toBeNull();
    expect(hookResult.current.selectedIndex).toBeNull();
  });
  it("should append new participant payload to fields array via handleSubmit", () => {
    const { result: formResult } = renderHook(() =>
      useForm<any>({ defaultValues: { participants: [] } }),
    );
    const { result: hookResult } = renderHook(() =>
      useParticipants({ control: formResult.current.control }),
    );
    act(() => {
      hookResult.current.handleAdd();
    });
    act(() => {
      hookResult.current.handleSubmit(mockParticipant as any);
    });
    expect(hookResult.current.participants).toHaveLength(1);
    expect(hookResult.current.participants[0]).toMatchObject(mockParticipant);
    expect(hookResult.current.isModalOpen).toBe(false);
  });
  it("should prepare update state and prefill active participant on handleUpdate", () => {
    const { result: formResult } = renderHook(() =>
      useForm<any>({ defaultValues: { participants: [] } }),
    );
    const { result: hookResult } = renderHook(() =>
      useParticipants({ control: formResult.current.control }),
    );
    act(() => {
      hookResult.current.handleSubmit(mockParticipant as any);
    });
    act(() => {
      hookResult.current.handleUpdate(0, mockParticipant as any);
    });
    expect(hookResult.current.isModalOpen).toBe(true);
    expect(hookResult.current.selectedIndex).toBe(0);
    expect(hookResult.current.selectedParticipant).toMatchObject(
      mockParticipant,
    );
  });
  it("should update exact data row on subsequent handleSubmit execution", () => {
    const { result: formResult } = renderHook(() =>
      useForm<any>({ defaultValues: { participants: [] } }),
    );
    const { result: hookResult } = renderHook(() =>
      useParticipants({ control: formResult.current.control }),
    );
    act(() => {
      hookResult.current.handleSubmit(mockParticipant as any);
    });
    act(() => {
      hookResult.current.handleUpdate(0, mockParticipant as any);
    });
    const updatedPayload = { ...mockParticipant, fullName: "Jane Doe" };
    act(() => {
      hookResult.current.handleSubmit(updatedPayload as any);
    });
    expect(hookResult.current.participants).toHaveLength(1);
    expect(hookResult.current.participants[0]).toMatchObject(updatedPayload);
    expect(hookResult.current.isModalOpen).toBe(false);
  });
  it("should splice targeted index from array when handleRemove is executed", () => {
    const { result: formResult } = renderHook(() =>
      useForm<any>({ defaultValues: { participants: [] } }),
    );
    const { result: hookResult } = renderHook(() =>
      useParticipants({ control: formResult.current.control }),
    );
    act(() => {
      hookResult.current.handleSubmit(mockParticipant as any);
    });
    expect(hookResult.current.participants).toHaveLength(1);
    act(() => {
      hookResult.current.handleRemove(0);
    });
    expect(hookResult.current.participants).toHaveLength(0);
    expect(hookResult.current.selectedIndex).toBeNull();
    expect(hookResult.current.selectedParticipant).toBeNull();
  });
});
