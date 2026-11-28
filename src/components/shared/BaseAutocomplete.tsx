import { Autocomplete, TextField, createFilterOptions } from "@mui/material";
import { useMemo } from "react";
import {
  Controller,
  type Control,
  type FieldErrors,
  type FieldValues,
  type Path,
} from "react-hook-form";

interface AutocompleteOption {
  label: string;
  category?: string;
}

interface BaseGenericAutocompleteProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  errors?: FieldErrors<T>;
  options: AutocompleteOption[];
  label: string;
  freeSolo?: boolean;
  onChange?: (value: string) => void;
  disabled?: boolean;
}

const filter = createFilterOptions<AutocompleteOption>();

export const BaseAutocomplete = <T extends FieldValues>({
  name,
  control,
  options,
  label,
  freeSolo = true,
  disabled = false,
  onChange: customOnChange,
}: BaseGenericAutocompleteProps<T>) => {
  const sortedOptions = useMemo(() => {
    return [...options].sort((a, b) => {
      if (!a.category || !b.category) return 0;
      return a.category.localeCompare(b.category);
    });
  }, [options]);

  const resolveCurrentOption = (val: unknown): AutocompleteOption | null => {
    if (!val || typeof val !== "string") return null;
    const found = options.find((option) => option.label === val);
    return found || { label: val, category: "Other" };
  };

  return (
    <Controller
      name={name}
      control={control}
      render={({
        field: { value, onChange: reactHookFormOnChange, ref },
        fieldState: { error },
      }) => {
        const currentOption = resolveCurrentOption(value);

        return (
          <Autocomplete<AutocompleteOption, false, false, boolean>
            fullWidth
            disabled={disabled}
            options={sortedOptions}
            groupBy={(option) => {
              if (typeof option === "string") return "Other";
              return option.category || "Other";
            }}
            getOptionLabel={(option) => {
              if (typeof option === "string") return option;
              return option.label || "";
            }}
            value={currentOption}
            freeSolo={freeSolo}
            onChange={(_, newValue) => {
              let resolvedValue = "";
              if (typeof newValue === "string") {
                resolvedValue = newValue;
              } else if (
                newValue &&
                typeof newValue === "object" &&
                "label" in newValue
              ) {
                resolvedValue = newValue.label;
              }
              reactHookFormOnChange(resolvedValue);
              if (customOnChange) {
                customOnChange(resolvedValue);
              }
            }}
            filterOptions={(opts, params) => {
              const filtered = filter(opts, params);
              const { inputValue } = params;
              const isExisting = opts.some((option) => {
                const labelStr =
                  typeof option === "string" ? option : option.label;
                return inputValue.toLowerCase() === labelStr.toLowerCase();
              });
              if (inputValue !== "" && !isExisting && freeSolo) {
                filtered.push({
                  label: inputValue,
                  category: "Other",
                });
              }
              return filtered;
            }}
            isOptionEqualToValue={(option, val) => {
              const optionLabel =
                typeof option === "string" ? option : option.label;
              const valLabel = typeof val === "string" ? val : val?.label;
              return optionLabel === valLabel;
            }}
            renderInput={(params) => (
              <TextField
                {...params}
                inputRef={ref}
                label={label}
                size="small"
                fullWidth
                error={Boolean(error)}
                helperText={error?.message}
              />
            )}
          />
        );
      }}
    />
  );
};
