import {
  FunctionComponent,
  InputHTMLAttributes,
  PropsWithChildren,
} from "react";
import styles from "./radio-button.module.css";

export interface RadioButtonProps
  extends PropsWithChildren,
    InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const RadioButton: FunctionComponent<RadioButtonProps> = ({
  label,
  className = "",
  ...rest
}) => {
  return (
    <label className={`${styles.wrapper} ${className}`}>
      <input type="radio" className={styles.radio} {...rest} />
      <span className={styles.circle}></span>
      <span className={styles.text}>{label}</span>
    </label>
  );
};
