import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useSnackbar } from "notistack";
import { useNavigate } from "react-router";
import { loginAccount } from "../../api/authApi";
import type { IAccount } from "../../types/account.types";

const useLoginAccount = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  return useMutation<
    IAccount,
    AxiosError<{ message?: string }>,
    Parameters<typeof loginAccount>[0]
  >({
    mutationFn: loginAccount,
    onSuccess: (account) => {
      queryClient.setQueryData(["account"], account);
      enqueueSnackbar(
        `Welcome back, ${account.profile?.firstName || "Admin"}!`,
        {
          variant: "success",
        },
      );
      navigate("/");
    },
    onError: (error) => {
      enqueueSnackbar(error.response?.data?.message || "Failed to sign in", {
        variant: "error",
      });
    },
  });
};

export default useLoginAccount;
