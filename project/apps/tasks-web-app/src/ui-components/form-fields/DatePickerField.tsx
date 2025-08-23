import { FunctionComponent, useMemo } from "react";
import { DatePicker } from "@project/ui";
import { useFormContext } from "@project/form-api";
import { DateTime } from "luxon";
import styles from "./form-fields.module.css";

interface DatePickerFieldProps {
  name: string;
  label: string;
}
export const DatePickerField: FunctionComponent<DatePickerFieldProps> = ({
  name,
  label,
}) => {
  const { state, actions } = useFormContext();
  const value = useMemo(() => {
    return state.values[name];
  }, [state, name]);

  return (
    <div className={styles.wrapper}>
      <label className={styles.label}>{label}</label>
      <DatePicker
        selectedDate={value}
        setSelectedDate={(date) => {
          actions.setValue(
            name,
            date ? DateTime.fromJSDate(date).toISODate() : undefined
          );
        }}
      />
    </div>
  );
};
