import { useState } from "react";
import type { IFilePreview } from "../../types/shared/file.types";
const useFilePreviewDrawer = () => {
  const [filePreview, setFilePreview] = useState<IFilePreview | null>(null);
  const openFilePreview = (filePreview: IFilePreview) => {
    setFilePreview(filePreview);
  };
  const closeFilePreview = () => {
    setFilePreview(null);
  };
  return {
    filePreview,
    openFilePreview,
    closeFilePreview,
  };
};
export default useFilePreviewDrawer;
