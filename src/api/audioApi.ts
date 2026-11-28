import axiosInstance from "../config/axiosInstance";
import type { OnUploadProgress } from "../types/shared/uploadProgress.types";
import type { AudiosQuerySortBy, IAudio } from "../types/audio.types";
import type { AudioFormSchema } from "../validation/audio/audioFormSchema";
import { toFormData } from "../utils/formData";
import type {
  BaseQueryFnParams,
  QueryFnResponse,
} from "../hooks/shared/useBaseDataGrid";
const getAudios = async (query: BaseQueryFnParams<AudiosQuerySortBy>) => {
  const { data } = await axiosInstance.get<QueryFnResponse<IAudio>>("/audios", {
    params: query,
  });
  return data;
};
const addAudio = async ({
  body,
  onUploadProgress,
}: {
  body: AudioFormSchema;
  onUploadProgress: OnUploadProgress;
}) => {
  const formData = toFormData(body);
  const { data: resData } = await axiosInstance.post<IAudio>(
    "/audios",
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
const updateAudio = async ({
  id,
  onUploadProgress,
  body,
}: {
  id: string;
  body: Partial<AudioFormSchema>;
  onUploadProgress: OnUploadProgress;
}) => {
  const formData = toFormData(body);
  const { data: resData } = await axiosInstance.put<IAudio>(
    `/audios/${id}`,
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
const removeAudio = async (id: string) => {
  const { data } = await axiosInstance.delete<{
    message: string;
  }>(`/audios/${id}`);
  return data;
};
export { getAudios, addAudio, updateAudio, removeAudio };
