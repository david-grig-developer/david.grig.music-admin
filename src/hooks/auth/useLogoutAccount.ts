import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logoutAccount } from "../../api/authApi";
import { useNavigate } from "react-router";
const useLogoutAccount = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationKey: ["logout-account"],
    mutationFn: logoutAccount,
    onSuccess: () => {
      navigate("/login", { replace: true });
      queryClient.clear();
      queryClient.setQueryData(["account"], null);
      queryClient.removeQueries({ queryKey: ["account"] });
    },
    // onError: () => {},
  });
};
export default useLogoutAccount;
