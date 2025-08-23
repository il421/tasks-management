import LibDatePicker from "react-datepicker";
import { forwardRef, FunctionComponent } from "react";
import { Button, ButtonProps } from "../button";
import "react-datepicker/dist/react-datepicker.css";
import styles from "./date-picker.module.css";

interface DatePickerProps {
  selectedDate: Date | undefined;
  setSelectedDate: (date: Date | undefined) => void;
}

const DATE_PLACEHOLDER = "__/__/____";

export const DatePicker: FunctionComponent<DatePickerProps> = ({
  selectedDate,
  setSelectedDate,
}) => {
  const ExampleCustomInput = forwardRef<typeof Button, ButtonProps>(
    ({ value, onClick }, ref) => {
      return (
        <Button onClick={onClick} className={styles.dataPicker}>
          {value || DATE_PLACEHOLDER}
        </Button>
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
