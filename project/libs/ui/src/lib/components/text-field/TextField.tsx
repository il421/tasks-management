import { FunctionComponent, InputHTMLAttributes } from "react";
import styles from "./text-field.module.css";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const TextField: FunctionComponent<InputProps> = ({
  label,
  className = "",
  ...rest
}) => {
  return (
    <label className={`${styles.wrapper} ${className}`}>
      {label && <span className={styles.label}>{label}</span>}
      <input className={styles.input} {...rest} />
    </label>
  );
};
