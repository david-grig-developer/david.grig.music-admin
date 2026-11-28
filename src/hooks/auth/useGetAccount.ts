import { useQuery } from "@tanstack/react-query";
import { getAccount } from "../../api/accountApi";
const useGetAccount = () => {
  return useQuery({
    queryKey: ["account"],
    queryFn: getAccount,
    retry: false,
    refetchOnWindowFocus: false,
    staleTime: 5 * 60 * 1000,
  });
};
export default useGetAccount;
