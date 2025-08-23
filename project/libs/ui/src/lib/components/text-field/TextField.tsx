import { FunctionComponent, InputHTMLAttributes } from "react";
import styles from "./text-field.module.css";
import requireStyles from "../../common-styles/require-label.module.css";
import errorStyles from "../../common-styles/error.module.css";

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string | null;
}

export const TextField: FunctionComponent<TextFieldProps> = ({
  label,
  className = "",
  required,
  error,
  ...rest
}) => {
  const labelStyles = required
    ? `${styles.label} ${requireStyles.required}`
    : styles.label;

  return (
    <label className={`${styles.wrapper} ${className}`}>
      {label && <span className={labelStyles}>{label}</span>}
      <input className={styles.input} {...rest} />
      {error && <span className={errorStyles.error}>{error}</span>}
    </label>
  );
};
