import axiosInstance from "../config/axiosInstance";
import type {
  BaseQueryFnParams,
  QueryFnResponse,
} from "../hooks/shared/useBaseDataGrid";
import type { OnUploadProgress } from "../types/shared/uploadProgress.types";
import type { VideosQuerySortBy, IVideo } from "../types/video.types";
import { toFormData } from "../utils/formData";
import type { VideoFormSchema } from "../validation/video/videoFormSchema";
const getVideos = async (query: BaseQueryFnParams<VideosQuerySortBy>) => {
  const { data } = await axiosInstance.get<QueryFnResponse<IVideo>>("/videos", {
    params: query,
  });
  return data;
};
const addVideo = async ({
  body,
  onUploadProgress,
}: {
  body: VideoFormSchema;
  onUploadProgress: OnUploadProgress;
}) => {
  const formData = toFormData(body);
  const { data: resData } = await axiosInstance.post<IVideo>(
    "/videos",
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
const updateVideo = async ({
  id,
  onUploadProgress,
  body,
}: {
  id: string;
  body: Partial<VideoFormSchema>;
  onUploadProgress: OnUploadProgress;
}) => {
  const formData = toFormData(body);
  const { data: resData } = await axiosInstance.put<IVideo>(
    `/videos/${id}`,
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
const removeVideo = async (id: string) => {
  const { data } = await axiosInstance.delete<{
    message: string;
  }>(`/videos/${id}`, {
    params: {
      id,
    },
  });
  return data;
};
export { getVideos, addVideo, updateVideo, removeVideo };
