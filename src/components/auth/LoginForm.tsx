import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  TextField,
} from "@mui/material";
import usePasswordVisibility from "../../hooks/shared/usePasswordVisibility";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
  loginSchema,
  type LoginSchema,
} from "../../validation/auth/loginSchema";
import LoginIcon from "@mui/icons-material/Login";
import useLoginAccount from "../../hooks/auth/useLoginAccount";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
const LoginForm = () => {
  const { mutate, isPending: isSubmitting } = useLoginAccount();
  const {
    register,
    formState: { errors },
    handleSubmit,
    reset,
  } = useForm<LoginSchema>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });
  const handleFormSubmit = (data: LoginSchema) => {
    mutate({
      body: data,
    });
    reset();
  };
  const { passwordVisible, togglePasswordVisibility } = usePasswordVisibility();
  return (
    <form
      style={{ width: "100%" }}
      action=""
      onSubmit={handleSubmit(handleFormSubmit)}
    >
      <Box
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
        }}
      >
        <TextField
          {...register("email")}
          helperText={errors.email ? String(errors.email.message) : " "}
          error={Boolean(errors.email)}
          type="text"
          variant="outlined"
          size="small"
          label="Email"
          fullWidth
        />

        <TextField
          {...register("password")}
          helperText={errors.password ? String(errors.password.message) : " "}
          error={Boolean(errors.password)}
          type={passwordVisible ? "text" : "password"}
          variant="outlined"
          size="small"
          label="Password"
          fullWidth
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end" sx={{ outline: "none" }}>
                  <IconButton
                    onClick={() => {
                      togglePasswordVisibility();
                    }}
                    size="small"
                    edge="end"
                  >
                    {passwordVisible ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        <Button
          type="submit"
          fullWidth
          variant="contained"
          disabled={isSubmitting}
          endIcon={
            isSubmitting ? (
              <CircularProgress size={20} color="inherit" />
            ) : (
              <LoginIcon />
            )
          }
        >
          {isSubmitting ? "Signing In..." : "Sign In"}
        </Button>
      </Box>
    </form>
  );
};
export default LoginForm;
