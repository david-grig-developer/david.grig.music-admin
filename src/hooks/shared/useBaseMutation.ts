import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
  type MutationFunction,
  type QueryKey,
} from "@tanstack/react-query";
import { isAxiosError } from "axios";
import { useSnackbar } from "notistack";

interface UseBaseMutationOptions<TData, TError, TVariables, TContext> {
  mutationFn: MutationFunction<TData, TVariables>;
  options?: Omit<
    UseMutationOptions<TData, TError, TVariables, TContext>,
    "mutationFn"
  >;
  invalidateQueryKey?: QueryKey;
}

const getSuccessMessage = (data: unknown): string => {
  if (
    typeof data === "object" &&
    data !== null &&
    "message" in data &&
    typeof data.message === "string" &&
    data.message.trim().length > 0
  ) {
    return data.message;
  }

  return "Success!";
};

const getErrorMessage = (error: unknown): string => {
  if (isAxiosError<{ message?: string }>(error)) {
    return (
      error.response?.data?.message || error.message || "An error occurred"
    );
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "An error occurred";
};

const useBaseMutation = <
  TData = unknown,
  TVariables = void,
  TError = Error,
  TContext = unknown,
>({
  mutationFn,
  options,
  invalidateQueryKey,
}: UseBaseMutationOptions<TData, TError, TVariables, TContext>) => {
  const queryClient = useQueryClient();
  const { enqueueSnackbar } = useSnackbar();

  return useMutation<TData, TError, TVariables, TContext>({
    ...options,
    mutationFn,
    onSuccess: (...args) => {
      const [data] = args;
      enqueueSnackbar(getSuccessMessage(data), { variant: "success" });

      if (invalidateQueryKey) {
        queryClient.invalidateQueries({ queryKey: invalidateQueryKey });
      }

      options?.onSuccess?.(...args);
    },
    onError: (...args) => {
      const [error] = args;
      console.error("Base Mutation Error:", error);
      enqueueSnackbar(getErrorMessage(error), { variant: "error" });

      options?.onError?.(...args);
    },
  });
};

export default useBaseMutation;
