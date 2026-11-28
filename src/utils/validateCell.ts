import type { GridPreProcessEditCellProps } from "@mui/x-data-grid";
import { z } from "zod";
export const validateCell =
  (schema: z.ZodType) => (params: GridPreProcessEditCellProps) => {
    const value = params.props.value;
    const isTemporary = String(params.id).startsWith("tmp-");
    const currentSchema = isTemporary
      ? schema.nullish().or(z.literal(""))
      : schema;
    const validationResult = currentSchema.safeParse(value);
    return {
      ...params.props,
      error: !validationResult.success,
      helperText: !validationResult.success
        ? validationResult.error.issues[0].message
        : undefined,
    };
  };
