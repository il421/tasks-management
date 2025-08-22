import {
  ButtonHTMLAttributes,
  FunctionComponent,
  PropsWithChildren,
} from "react";
import styles from "./button.module.css";

export interface ButtonProps extends ButtonHTMLAttributes<unknown> {
  asLink?: boolean;
  variant?: "primary" | "success" | "warning" | "danger";
}

export const Button: FunctionComponent<PropsWithChildren<ButtonProps>> = ({
  children,
  asLink,
  className = "",
  variant = "primary",
  ...restButtonAttr
}) => {
  const getClassNames = () => {
    let baseClass = asLink
      ? `${styles.button} ${styles.linkButton}`
      : styles.button;

    switch (variant) {
      case "success":
        baseClass += ` ${styles.buttonSuccess}`;
        break;
      case "warning":
        baseClass += ` ${styles.buttonWarning}`;
        break;
      case "danger":
        baseClass += ` ${styles.buttonDanger}`;
        break;
      default:
        baseClass += ` ${styles.buttonPrimary}`;
    }

    return `${baseClass} ${className}`;
  };

  return (
    <button
      className={getClassNames()}
      {...restButtonAttr}
      role={asLink ? "link" : "button"}
      aria-disabled={restButtonAttr.disabled}
    >
      {children}
    </button>
  );
};
