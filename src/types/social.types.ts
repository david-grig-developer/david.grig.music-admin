export interface ISocial {
  _id: string;
  name: string;
  url: string;
  isAvailable?: boolean;
}
export type SocialsQuerySortBy = "createdAt" | "name" | "isAvailable";
