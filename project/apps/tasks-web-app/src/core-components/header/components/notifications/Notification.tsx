import { NotificationState } from "../../../../stores";
import { FunctionComponent } from "react";
import styles from "./notifications.module.css";
import { Card } from "@project/ui";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faWarning } from "@fortawesome/free-solid-svg-icons";

interface NotificationProps extends NotificationState {
  onClose: (id: string) => void;
  id: string;
}

export const Notification: FunctionComponent<NotificationProps> = ({
  type,
  id,
  onClose,
  message,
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
      onClick={() => {
        onClose(id);
      }}
    />
  );
};
