import axiosInstance from "../config/axiosInstance";
import type { OnUploadProgress } from "../types/shared/uploadProgress.types";
import type { IImage, ImagesQuerySortBy } from "../types/image.types";
import type { ImageFormSchema } from "../validation/image/imageFormSchema";
import { toFormData } from "../utils/formData";
import type {
  BaseQueryFnParams,
  QueryFnResponse,
} from "../hooks/shared/useBaseDataGrid";
const getImages = async (query: BaseQueryFnParams<ImagesQuerySortBy>) => {
  const { data } = await axiosInstance.get<QueryFnResponse<IImage>>("/images", {
    params: query,
  });
  return data;
};
const addImage = async ({
  body,
  onUploadProgress,
}: {
  body: ImageFormSchema;
  onUploadProgress: OnUploadProgress;
}) => {
  const formData = toFormData(body);
  const { data: resData } = await axiosInstance.post<IImage>(
    "/images",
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
const updateImage = async ({
  id,
  onUploadProgress,
  body,
}: {
  id: string;
  body: Partial<ImageFormSchema>;
  onUploadProgress: OnUploadProgress;
}) => {
  const formData = toFormData(body);
  const { data: resData } = await axiosInstance.put<IImage>(
    `/images/${id}`,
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
const removeImage = async (id: string) => {
  const { data } = await axiosInstance.delete<{
    message: string;
  }>(`/images/${id}`);
  return data;
};
export { getImages, addImage, updateImage, removeImage };
