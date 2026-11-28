import { Add, Delete, Edit, Person } from "@mui/icons-material";
import {
  Avatar,
  Box,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import ParticipantModal from "./ParticipantModal";
import useParticipants from "../../hooks/event/useParticipants";
import type { Control } from "react-hook-form";
import type { EventFormSchema } from "../../validation/event/eventFormSchema";
type ParticipantsProps = {
  control: Control<EventFormSchema>;
};
const Participants = ({ control }: ParticipantsProps) => {
  const {
    participants,
    selectedParticipant,
    selectedIndex,
    handleAdd,
    handleRemove,
    handleUpdate,
    isModalOpen,
    handleCloseModal,
    handleSubmit,
  } = useParticipants({ control });
  return (
    <Box sx={{ mt: 2 }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 1 }}
      >
        <Typography variant="h6">Participants</Typography>
        <Button
          type="button"
          variant="outlined"
          startIcon={<Add />}
          size="small"
          onClick={handleAdd}
        >
          Add Participant
        </Button>
      </Stack>

      {participants.length === 0 ? (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ fontStyle: "italic", my: 2 }}
        >
          No participants added yet.
        </Typography>
      ) : (
        <List
          dense
          sx={{
            border: "1px solid #e0e0e0",
            borderRadius: 1,
            bgcolor: "background.paper",
          }}
        >
          {participants.map((participant, index) => {
            let avatarURL = "";
            if (participant.avatar) {
              avatarURL = URL.createObjectURL(participant.avatar);
            } else if (participant.serverAvatarURL) {
              avatarURL = participant.serverAvatarURL;
            }
            return (
              <ListItem
                key={participant.id}
                secondaryAction={
                  <Stack direction="row" spacing={1}>
                    <IconButton
                      edge="end"
                      aria-label="edit"
                      onClick={() => {
                        handleUpdate(index, participant);
                      }}
                    >
                      <Edit fontSize="small" />
                    </IconButton>

                    <IconButton
                      edge="end"
                      aria-label="delete"
                      color="error"
                      onClick={() => handleRemove(index)}
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  </Stack>
                }
              >
                <ListItemAvatar>
                  <Avatar src={avatarURL}>
                    <Person />
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={`${participant.fullName} ${participant.isLeader ? "(Leader)" : ""}`}
                  secondary={participant.role}
                />
              </ListItem>
            );
          })}
        </List>
      )}
      <ParticipantModal
        key={
          selectedParticipant?._id
            ? selectedParticipant._id
            : selectedIndex !== null
              ? `edit-index-${selectedIndex}`
              : `new-participant-${participants.length}`
        }
        participant={selectedParticipant}
        open={isModalOpen}
        onSubmit={handleSubmit}
        onClose={handleCloseModal}
      />
    </Box>
  );
};
export default Participants;
