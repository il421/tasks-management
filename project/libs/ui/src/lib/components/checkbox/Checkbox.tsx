import {
  FunctionComponent,
  InputHTMLAttributes,
  PropsWithChildren,
  useEffect,
  useRef,
} from "react";
import styles from "./checkbox.module.css";

export interface CheckboxProps
  extends PropsWithChildren,
    InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  indeterminate?: boolean;
}

export const Checkbox: FunctionComponent<CheckboxProps> = ({
  label,
  className = "",
  indeterminate = false,
  children,
  ...rest
}) => {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.indeterminate = Boolean(indeterminate);
      // keep appearance consistent when indeterminate
      if (indeterminate) {
        ref.current.setAttribute("data-indeterminate", "true");
      } else {
        ref.current.removeAttribute("data-indeterminate");
      }
    }
  }, [indeterminate]);

  return (
    <label className={`${styles.wrapper} ${className}`}>
      <input
        ref={ref}
        type="checkbox"
        className={styles.checkbox}
        aria-checked={rest.checked}
        {...rest}
      />
      {(label || children) && (
        <span className={styles.text}>{label ?? children}</span>
      )}
    </label>
  );
};
