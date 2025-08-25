import { FunctionComponent } from "react";
import styles from "./notification.module.css";
import { MessageBar } from "@project/ui";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faWarning } from "@fortawesome/free-solid-svg-icons";

interface NotificationProps {
  message: string;
  type: "danger" | "success";
  onClick?: () => void;
}

export const Notification: FunctionComponent<NotificationProps> = ({
  type,
  message,
  onClick,
}) => {
  const icon = type === "danger" ? faWarning : faCheck;

  return (
    <MessageBar
      valiant={type}
      children={
        <>
          <FontAwesomeIcon icon={icon} />
          <span>{message}</span>
        </>
      }
      className={styles.notification}
      onClick={onClick}
    />
  );
};
