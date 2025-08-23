import { FunctionComponent, useMemo } from "react";
import { DatePicker } from "@project/ui";
import { useFormContext } from "@project/form-api";

interface DatePickerFieldProps {
  name: string;
}
export const DatePickerField: FunctionComponent<DatePickerFieldProps> = ({
  name,
}) => {
  const { state, actions } = useFormContext();
  const value = useMemo(() => {
    return state.values[name];
  }, [state, name]);

  return (
    <DatePicker
      selectedDate={value}
      setSelectedDate={(date) => {
        actions.setValue(name, date ?? undefined);
      }}
    />
  );
};
