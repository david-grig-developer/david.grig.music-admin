import React from "react";
import type { ISocial } from "./social.types";
export interface IContact {
  _id: string;
  type: "phone" | "email" | "address";
  value: string;
  label: string;
  link?: string;
}
export type ContactsQuerySortBy = "createdAt" | "label";
export type ContactGridProps = {
  contacts?: IContact[];
  socials?: ISocial[];
  isLoading?: boolean;
};
export type IconMapType = Record<
  string,
  React.ComponentType<{
    size?: number | string;
    color?: string;
  }>
>;
