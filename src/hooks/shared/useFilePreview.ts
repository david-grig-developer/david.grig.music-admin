import { useEffect, useMemo } from "react";

const useFilePreview = (file?: File | null, fallbackUrl?: string) => {
  const objectUrl = useMemo(() => {
    if (file instanceof File) {
      return URL.createObjectURL(file);
    }
    return null;
  }, [file]);

  useEffect(() => {
    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [objectUrl]);

  return { fileUrl: objectUrl || fallbackUrl || null };
};

export default useFilePreview;
