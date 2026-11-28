import { Box, TextField, Button } from "@mui/material";
import useBaseMutation from "../../hooks/shared/useBaseMutation";
import { updateEmail } from "../../api/accountApi";
import {
  updateEmailSchema,
  type UpdateEmailSchema,
} from "../../validation/account/updateEmailSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
export const UpdateEmailForm = ({
  adminId,
  currentEmail,
}: {
  adminId: string;
  currentEmail: string;
}) => {
  const { mutate, isPending } = useBaseMutation({
    mutationFn: updateEmail,
    invalidateQueryKey: ["admin"],
    options: {
      mutationKey: ["update-email"],
    },
  });
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<UpdateEmailSchema>({
    defaultValues: { email: currentEmail },
    values: { email: currentEmail },
    resolver: zodResolver(updateEmailSchema),
  });
  const handleFormSubmit = (data: UpdateEmailSchema) => {
    mutate({ id: adminId, body: data });
    reset();
  };
  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          gap: 2,
          maxWidth: 450,
        }}
      >
        <TextField
          {...register("email")}
          error={Boolean(errors.email)}
          helperText={errors.email?.message || " "}
          label="New Email Address"
          variant="standard"
          size="small"
          fullWidth
          disabled={isPending}
        />
        <Button
          type="submit"
          variant="outlined"
          size="small"
          disabled={isPending}
          sx={{ textTransform: "none", mt: 0.5, px: 3 }}
        >
          {isPending ? "Saving..." : "Change"}
        </Button>
      </Box>
    </form>
  );
};
export default UpdateEmailForm;
