import { FunctionComponent, InputHTMLAttributes } from "react";
import styles from "./text-field.module.css";
import commonStyles from "../../common-styles/require-label.module.css";

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const TextField: FunctionComponent<TextFieldProps> = ({
  label,
  className = "",
  required,
  ...rest
}) => {
  const labelStyles = required
    ? `${styles.label} ${commonStyles.required}`
    : styles.label;

  return (
    <label className={`${styles.wrapper} ${className}`}>
      {label && <span className={labelStyles}>{label}</span>}
      <input className={styles.input} {...rest} />
    </label>
  );
};
