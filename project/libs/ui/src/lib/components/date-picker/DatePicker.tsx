import { FunctionComponent, InputHTMLAttributes } from "react";
import styles from "./date-picker.module.css";
import requireStyles from "../../common-styles/require-label.module.css";
import errorStyles from "../../common-styles/error.module.css";

export interface DatePickerProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
  error?: string | null;
}

export const DatePicker: FunctionComponent<DatePickerProps> = ({
  label,
  className = "",
  error,
  required,
  ...rest
}) => {
  const labelStyles = required
    ? `${styles.label} ${requireStyles.required}`
    : styles.label;

  return (
    <label className={`${styles.wrapper} ${className}`}>
      {label && <span className={labelStyles}>{label}</span>}
      <input
        type="date"
        className={styles.input}
        {...rest}
        value={rest.value ?? ""}
      />
      {error && <span className={errorStyles.error}>{error}</span>}
    </label>
  );
};
