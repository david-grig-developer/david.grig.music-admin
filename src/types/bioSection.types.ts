import type { IFilePreview } from "./shared/file.types";
export interface IBioSection {
  _id: string;
  title?: string;
  subtitle?: string;
  body: string;
  posterFilePreview?: IFilePreview;
  createdAt: string;
}
export type BioSetionsQuerySortBy = "createdAt" | "title";
