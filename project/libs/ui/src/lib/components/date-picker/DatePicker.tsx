import LibDatePicker from "react-datepicker";
import { forwardRef, FunctionComponent } from "react";
import { Button, ButtonProps } from "../button";
import "react-datepicker/dist/react-datepicker.css";

interface DatePickerProps {
  selectedDate: Date | null;
  setSelectedDate: (date: Date | null) => void;
}

export const DatePicker: FunctionComponent<DatePickerProps> = ({
  selectedDate,
  setSelectedDate,
}) => {
  const ExampleCustomInput = forwardRef<typeof Button, ButtonProps>(
    ({ value, onClick }, ref) => <Button onClick={onClick}>{value}</Button>
  );
  return (
    <LibDatePicker
      selected={selectedDate}
      onChange={(date) => setSelectedDate(date)}
      customInput={<ExampleCustomInput />}
    />
  );
};
