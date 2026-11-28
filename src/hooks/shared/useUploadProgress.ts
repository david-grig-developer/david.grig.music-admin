import type { AxiosProgressEvent } from "axios";
import { useState } from "react";
const useUploadProgress = () => {
  const [uploadProgress, setUploadProgress] = useState(0);
  const onUploadProgress = (progressEvent: AxiosProgressEvent) => {
    if (progressEvent.total) {
      const percentCompleted = Math.round(
        (progressEvent.loaded * 100) / progressEvent.total,
      );
      setUploadProgress(percentCompleted);
    }
  };
  const clearUploadProgress = () => {
    setUploadProgress(0);
  };
  return { uploadProgress, onUploadProgress, clearUploadProgress };
};
export default useUploadProgress;
