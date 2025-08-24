import { FunctionComponent } from "react";
import styles from "./notification.module.css";
import { Card } from "@project/ui";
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
  const className = type === "danger" ? styles.error : styles.success;
  const icon = type === "danger" ? faWarning : faCheck;

  return (
    <Card
      variant={type}
      children={
        <div className={className}>
          <FontAwesomeIcon icon={icon} />
          <span>{message}</span>
        </div>
      }
      className={styles.notification}
      onClick={onClick}
    />
  );
};
