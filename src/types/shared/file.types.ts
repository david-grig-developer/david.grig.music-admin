// export type FileType = "image" | "audio" | "video";
// export interface FileMetaData {
//     name: string;
//     size: number;
//     mimetype: File["type"];
// }
// export interface IFilePreview extends FileMetaData {
//     url: string;
//     type: FileType;
// }
export type FileType = "image" | "audio" | "video";

export interface FileMetaData {
  name: string;
  size: number;
  type?: string; // "video/mp4" от сервера
  mimetype?: string; // на случай локального File
}

export interface IFilePreview extends FileMetaData {
  url: string;
  fileType?: FileType; // "video" | "audio" | "image" от сервера
}

export type HandleSetFilePreview = (
  file: File | IFilePreview,
  type: FileType,
) => void;
// export type HandleSetFilePreview = (
//   file: File | IFilePreview,
//   type: FileType,
// ) => void;
