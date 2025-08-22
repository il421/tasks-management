import {
  FunctionComponent,
  InputHTMLAttributes,
  PropsWithChildren,
} from "react";
import styles from "./checkbox.module.css";

export interface CheckboxProps
  extends PropsWithChildren,
    InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Checkbox: FunctionComponent<CheckboxProps> = ({
  label,
  className = "",
  ...rest
}) => {
  return (
    <label className={`${styles.wrapper} ${className}`}>
      <input type="checkbox" className={styles.input} {...rest} />
      <span className={styles.buttonLike}>{label}</span>
    </label>
  );
};
