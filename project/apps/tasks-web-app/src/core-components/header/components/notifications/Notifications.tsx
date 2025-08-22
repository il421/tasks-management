import { useNotificationsStore } from "../../../../stores";
import { FunctionComponent } from "react";
import styles from "./notifications.module.css";
import { Notification } from "./Notification";

export const Notifications: FunctionComponent = () => {
  const { notifications, close } = useNotificationsStore();
  return (
    <div className={styles.wrapper}>
      {notifications.map((n) => (
        <Notification key={n.id} {...n} onClose={close} />
      ))}
    </div>
  );
};
