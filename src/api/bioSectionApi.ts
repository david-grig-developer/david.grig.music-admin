import axiosInstance from "../config/axiosInstance";
import type { OnUploadProgress } from "../types/shared/uploadProgress.types";
import type {
  BioSetionsQuerySortBy,
  IBioSection,
} from "../types/bioSection.types";
import type { BioSectionFormSchema } from "../validation/bio-section/bioSectionFormSchema";
import { toFormData } from "../utils/formData";
import type {
  BaseQueryFnParams,
  QueryFnResponse,
} from "../hooks/shared/useBaseDataGrid";
const getBioSections = async (
  query: BaseQueryFnParams<BioSetionsQuerySortBy>,
) => {
  const { data } = await axiosInstance.get<QueryFnResponse<IBioSection>>(
    "/bio-sections",
    {
      params: query,
    },
  );
  return data;
};
const addBioSection = async ({
  body,
  onUploadProgress,
}: {
  body: BioSectionFormSchema;
  onUploadProgress: OnUploadProgress;
}) => {
  const formData = toFormData(body);
  const { data: resData } = await axiosInstance.post<IBioSection>(
    "/bio-sections",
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
const updateBioSection = async ({
  id,
  onUploadProgress,
  body,
}: {
  id: string;
  body: Partial<BioSectionFormSchema>;
  onUploadProgress: OnUploadProgress;
}) => {
  const formData = toFormData(body);
  const { data: resData } = await axiosInstance.put<IBioSection>(
    `/bio-sections/${id}`,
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
const removeBioSection = async (id: string) => {
  const { data } = await axiosInstance.delete<{
    message: string;
  }>(`/bio-sections/${id}`);
  return data;
};
export { getBioSections, addBioSection, updateBioSection, removeBioSection };
