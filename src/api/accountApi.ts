import axiosInstance from "../config/axiosInstance";
import type { IAccount } from "../types/account.types";
import type { OnUploadProgress } from "../types/shared/uploadProgress.types";
import { toFormData } from "../utils/formData";
import type { UpdateEmailSchema } from "../validation/account/updateEmailSchema";
import type { UpdatePasswordSchema } from "../validation/account/updatePasswordSchema";
import type { ProfileSchema } from "../validation/account/profileSchema";
import type { DeleteAccountSchema } from "../validation/account/deleteAccountSchema";
const getAccount = async () => {
  const { data } = await axiosInstance.get<IAccount>("/account");
  return data;
};
const updateProfile = async ({
  id,
  onUploadProgress,
  body,
}: {
  id: string;
  body: Partial<ProfileSchema>;
  onUploadProgress: OnUploadProgress;
}) => {
  const formData = toFormData(body);
  const { data: resData } = await axiosInstance.put<{
    message: string;
  }>(`/account/${id}/profile`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    onUploadProgress: onUploadProgress,
  });
  return resData;
};
const updatePassword = async ({
  id,
  body,
}: {
  id: string;
  body: Partial<UpdatePasswordSchema>;
}) => {
  const formData = toFormData(body);
  const { data: resData } = await axiosInstance.put<{
    message: string;
  }>(`/account/${id}/password`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return resData;
};
const updateEmail = async ({
  id,
  body,
}: {
  id: string;
  body: Partial<UpdateEmailSchema>;
}) => {
  const formData = toFormData(body);
  const { data: resData } = await axiosInstance.put<{
    message: string;
  }>(`/account/${id}/email`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return resData;
};
const deleteAccount = async ({
  id,
  body,
}: {
  id: string;
  body: DeleteAccountSchema;
}) => {
  const formData = toFormData(body);
  const { data } = await axiosInstance.delete<{
    message: string;
  }>(`/account/${id}`, {
    data: formData,
  });
  return data;
};
export {
  getAccount,
  updateEmail,
  updatePassword,
  updateProfile,
  deleteAccount,
};
