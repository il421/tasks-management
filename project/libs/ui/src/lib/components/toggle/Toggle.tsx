import { FunctionComponent, InputHTMLAttributes } from "react";
import styles from "./toggle.module.css";

interface ToggleProps extends InputHTMLAttributes<HTMLInputElement> {}
export const Toggle: FunctionComponent<ToggleProps> = ({
  checked,
  onChange,
  disabled,
  className,
}) => {
  return (
    <label className={`${styles.switch} ${className} `}>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        aria-checked={checked}
        aria-label="Toggle"
      />
      <span className={styles.slider}></span>
    </label>
  );
};
