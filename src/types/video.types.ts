import type { IFilePreview } from "./shared/file.types";
export interface IVideo {
  _id: string;
  title: string;
  subtitle?: string;
  filePreview: IFilePreview;
  posterFilePreview?: IFilePreview;
  createdAt: string;
}
export type VideosQuerySortBy = "createdAt" | "title";
