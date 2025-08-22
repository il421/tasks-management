import { FunctionComponent, TextareaHTMLAttributes } from "react";
import styles from "./textarea.module.css";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const Textarea: FunctionComponent<TextareaProps> = ({
  label,
  className = "",
  ...rest
}) => {
  return (
    <label className={`${styles.wrapper} ${className}`}>
      {label && <span className={styles.label}>{label}</span>}
      <textarea className={styles.textarea} {...rest} />
    </label>
  );
};
