import type { IFilePreview } from "./shared/file.types";
export interface IAudio {
  _id: string;
  title: string;
  subtitle?: string;
  filePreview: IFilePreview;
  posterFilePreview?: IFilePreview;
  createdAt: string;
}
export type AudiosQuerySortBy = "createdAt" | "title";
