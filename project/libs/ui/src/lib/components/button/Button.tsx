import {
  ButtonHTMLAttributes,
  FunctionComponent,
  PropsWithChildren,
} from "react";
import styles from "./button.module.css";

export interface ButtonProps extends ButtonHTMLAttributes<unknown> {
  asLink?: boolean;
}

export const Button: FunctionComponent<PropsWithChildren<ButtonProps>> = ({
  children,
  asLink,
  className = "",
  ...restButtonAttr
}) => {
  const getClassNames = () => {
    if (asLink) {
      return `${styles.button} ${styles.linkButton} ${className}`;
    }

    return `${styles.button} ${className};`;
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
