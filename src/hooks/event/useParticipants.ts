import { useFieldArray, type Control } from "react-hook-form";
import {
  type EventFormSchema,
  type ParticipantSchema,
} from "../../validation/event/eventFormSchema";
import { useState } from "react";
interface UseParticipantsOptions {
  control: Control<EventFormSchema>;
}
const useParticipants = ({ control }: UseParticipantsOptions) => {
  const { fields, append, update, remove } = useFieldArray<EventFormSchema>({
    control,
    name: "participants",
  });
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [selectedParticipant, setSelectedParticipant] =
    useState<ParticipantSchema | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleAdd = () => {
    setSelectedParticipant(null);
    setSelectedIndex(null);
    setIsModalOpen(true);
  };
  const handleUpdate = (index: number, participant: ParticipantSchema) => {
    setSelectedParticipant(participant);
    setSelectedIndex(index);
    setIsModalOpen(true);
  };
  const handleRemove = (index: number) => {
    remove(index);
    setSelectedIndex(null);
    setSelectedParticipant(null);
  };
  const handleSubmit = (data: ParticipantSchema) => {
    if (selectedIndex !== null) {
      update(selectedIndex, data);
    } else {
      append(data);
    }
    handleCloseModal();
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedParticipant(null);
    setSelectedIndex(null);
  };
  return {
    participants: fields,
    selectedParticipant,
    selectedIndex,
    isModalOpen,
    handleAdd,
    handleUpdate,
    handleRemove,
    handleSubmit,
    handleCloseModal,
  };
};
export default useParticipants;
