import axiosInstance from "../config/axiosInstance";
import type { OnUploadProgress } from "../types/shared/uploadProgress.types";
import type { ContactsQuerySortBy, IContact } from "../types/contact.types";
import type { ContactFormSchema } from "../validation/contact/contactFormSchema";
import { toFormData } from "../utils/formData";
import type {
  BaseQueryFnParams,
  QueryFnResponse,
} from "../hooks/shared/useBaseDataGrid";
const getContacts = async (query: BaseQueryFnParams<ContactsQuerySortBy>) => {
  const { data } = await axiosInstance.get<QueryFnResponse<IContact>>(
    "/contacts",
    {
      params: query,
    },
  );
  return data;
};
const addContact = async ({
  body,
  onUploadProgress,
}: {
  body: ContactFormSchema;
  onUploadProgress: OnUploadProgress;
}) => {
  const formData = toFormData(body);
  const { data: resData } = await axiosInstance.post<IContact>(
    "/contacts",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: onUploadProgress,
    },
  );
  return resData;
};
const updateContact = async ({
  id,
  onUploadProgress,
  body,
}: {
  id: string;
  body: Partial<ContactFormSchema>;
  onUploadProgress: OnUploadProgress;
}) => {
  const formData = toFormData(body);
  const { data: resData } = await axiosInstance.put<IContact>(
    `/contacts/${id}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: onUploadProgress,
    },
  );
  return resData;
};
const removeContact = async (id: string) => {
  const { data } = await axiosInstance.delete<{
    message: string;
  }>(`/contacts/${id}`);
  return data;
};
export { getContacts, addContact, updateContact, removeContact };
