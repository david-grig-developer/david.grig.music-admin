import type { IFilePreview } from "./shared/file.types";
export interface IProfile {
  _id: string;
  firstName: string;
  lastName: string;
  avatarFilePreview?: IFilePreview;
  createdAt: string;
}
export interface IAccount {
  _id: string;
  email: string;
  profile: IProfile;
  createdAt: string;
}
