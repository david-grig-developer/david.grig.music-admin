import type { GridRowId } from "@mui/x-data-grid";
import type { AxiosProgressEvent } from "axios";
export type OnUploadProgress = (progressEvent: AxiosProgressEvent) => void;
export type HandleUploadProgress = (
  rowId: GridRowId,
  progressEvent: AxiosProgressEvent,
) => void;
export type ClearUploadProgress = (rowId: GridRowId) => void;
export type UploadProgress = Record<GridRowId, number>;
