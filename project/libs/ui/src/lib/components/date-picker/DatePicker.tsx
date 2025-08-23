import LibDatePicker from "react-datepicker";
import { forwardRef, FunctionComponent } from "react";
import { Button, ButtonProps } from "../button";
import "react-datepicker/dist/react-datepicker.css";
import styles from "./date-picker.module.css";
import commonStyles from "../../common-styles/require-label.module.css";

export interface DatePickerProps {
  selectedDate: Date | undefined;
  setSelectedDate: (date: Date | undefined) => void;
  label?: string;
  required?: boolean;
}

const DATE_PLACEHOLDER = "__/__/____";

export const DatePicker: FunctionComponent<DatePickerProps> = ({
  selectedDate,
  setSelectedDate,
  label,
  required,
}) => {
  const labelStyles = required
    ? `${styles.label} ${commonStyles.required}`
    : styles.label;

  const ExampleCustomInput = forwardRef<typeof Button, ButtonProps>(
    ({ value, onClick }, ref) => {
      return (
        <div className={styles.wrapper}>
          {label && <label className={labelStyles}>{label}</label>}
          <Button onClick={onClick} className={styles.dataPicker} type="button">
            {value || DATE_PLACEHOLDER}
          </Button>
        </div>
      );
    }
  );

  return (
    <LibDatePicker
      selected={selectedDate || null}
      onChange={(date) => setSelectedDate(date ?? undefined)}
      customInput={<ExampleCustomInput />}
    />
  );
};
