import type { IFilePreview } from "./shared/file.types";
export interface IImage {
  _id: string;
  title: string;
  subtitle?: string;
  filePreview: IFilePreview;
  createdAt: string;
}
export type ImagesQuerySortBy = "createdAt" | "title";
