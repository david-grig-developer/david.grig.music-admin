import axiosInstance from "../config/axiosInstance";
import type { OnUploadProgress } from "../types/shared/uploadProgress.types";
import type { SocialsQuerySortBy, ISocial } from "../types/social.types";
import type { SocialFormSchema } from "../validation/social/socialFormSchema";
import { toFormData } from "../utils/formData";
import type {
  BaseQueryFnParams,
  QueryFnResponse,
} from "../hooks/shared/useBaseDataGrid";
const getSocials = async (query: BaseQueryFnParams<SocialsQuerySortBy>) => {
  const { data } = await axiosInstance.get<QueryFnResponse<ISocial>>(
    "/socials",
    {
      params: query,
    },
  );
  return data;
};
const addSocial = async ({
  body,
  onUploadProgress,
}: {
  body: SocialFormSchema;
  onUploadProgress: OnUploadProgress;
}) => {
  const formData = toFormData(body);
  const { data: resData } = await axiosInstance.post<ISocial>(
    "/socials",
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
const updateSocial = async ({
  id,
  onUploadProgress,
  body,
}: {
  id: string;
  body: Partial<SocialFormSchema>;
  onUploadProgress?: OnUploadProgress;
}) => {
  const formData = toFormData(body);
  const { data: resData } = await axiosInstance.put<ISocial>(
    `/socials/${id}`,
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
const removeSocial = async (id: string) => {
  const { data } = await axiosInstance.delete<{
    message: string;
  }>(`/socials/${id}`);
  return data;
};
export { getSocials, addSocial, updateSocial, removeSocial };
