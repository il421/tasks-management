import { FunctionComponent, useMemo } from "react";
import { DatePicker, DatePickerProps } from "@project/ui";
import { useFormContext } from "@project/form-api";

interface DatePickerFieldProps
  extends Omit<DatePickerProps, "value" | "onChange" | "defaultValue"> {
  name: string;
}
export const DatePickerField: FunctionComponent<DatePickerFieldProps> = ({
  name,
  label,
  required,
}) => {
  const { state, actions } = useFormContext();
  const value = useMemo(() => {
    return state.values[name];
  }, [state, name]);
  const error = state.fields[name]?.error;

  return (
    <DatePicker
      name={name}
      label={label}
      required={required}
      value={value}
      error={error}
      onChange={(event) => {
        actions.setValue(name, event.target.value);
      }}
    />
  );
};
