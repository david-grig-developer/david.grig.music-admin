import axiosInstance from "../config/axiosInstance";
import type { IAccount } from "../types/account.types";
import type { LoginSchema } from "../validation/auth/loginSchema";
import { toFormData } from "../utils/formData";
const refreshAccessToken = async () => {
  const { data } = await axiosInstance.post<{
    message: string;
  }>("/auth/refresh", {}, { withCredentials: true });
  return data;
};
const logoutAccount = async () => {
  const { data } = await axiosInstance.post<{
    data: {
      message: string;
    };
  }>("/auth/logout", {});
  return data;
};

const loginAccount = async ({ body }: { body: LoginSchema }) => {
  const formData = toFormData(body);
  const { data } = await axiosInstance.post<IAccount>("/auth/login", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
};
export { loginAccount, refreshAccessToken, logoutAccount };
