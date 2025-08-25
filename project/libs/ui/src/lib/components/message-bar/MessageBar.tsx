import { FunctionComponent, PropsWithChildren } from "react";
import styles from "./message-bar.module.css";

interface MessageBarProps extends PropsWithChildren {
  valiant: "danger" | "success";
  className?: string;
  onClick?: () => void;
}

export const MessageBar: FunctionComponent<MessageBarProps> = ({
  children,
  valiant,
  className = "",
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`${
        valiant === "success" ? styles.messageSuccess : styles.messageDanger
      } ${className}`}
    >
      {children}
    </div>
  );
};
