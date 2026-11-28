import type { IBioSection } from "./bioSection.types";
export interface IBio {
  _id: string;
  title?: string;
  subtitle?: string;
  sections: IBioSection[];
  createdAt: string;
}
