import type { IFilePreview } from "./shared/file.types";
export interface IEventParticipant {
  _id: string;
  fullName: string;
  role: string;
  isLeader?: boolean;
  avatarPreview?: IFilePreview;
  createdAt: string;
}
export interface IEvent {
  _id: string;
  title: string;
  subtitle?: string;
  date: Date;
  time: Date;
  place: string;
  city?: string;
  country?: string;
  location?: string;
  posterFilePreview?: IFilePreview;
  participants: IEventParticipant[];
  createdAt: string;
}
export type EventsQuerySortBy = "createdAt" | "title";
