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
  asRadio?: boolean;
}

export const Checkbox: FunctionComponent<CheckboxProps> = ({
  label,
  className = "",
  indeterminate = false,
  children,
  asRadio = false,
  ...rest
}) => {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!asRadio && ref.current) {
      ref.current.indeterminate = Boolean(indeterminate);
      // keep appearance consistent when indeterminate
      if (indeterminate) {
        ref.current.setAttribute("data-indeterminate", "true");
      } else {
        ref.current.removeAttribute("data-indeterminate");
      }
    }
  }, [indeterminate]);

  const type = asRadio ? "radio" : "checkbox";

  return (
    <label className={`${styles.wrapper} ${className}`}>
      <input
        ref={ref}
        type={type}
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
