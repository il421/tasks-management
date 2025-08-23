import { FunctionComponent, useMemo } from "react";
import { DatePicker, DatePickerProps } from "@project/ui";
import { useFormContext } from "@project/form-api";
import { DateTime } from "luxon";

interface DatePickerFieldProps
  extends Omit<DatePickerProps, "setSelectedDate" | "selectedDate"> {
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

  return (
    <DatePicker
      label={label}
      required={required}
      selectedDate={value}
      setSelectedDate={(date) => {
        actions.setValue(
          name,
          date ? DateTime.fromJSDate(date).toISODate() : undefined
        );
      }}
    />
  );
};
