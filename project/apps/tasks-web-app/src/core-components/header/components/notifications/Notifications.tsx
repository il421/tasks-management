import { useNotificationsStore } from "../../../../stores";
import { FunctionComponent } from "react";
import styles from "./notifications.module.css";
import { Notification } from "../../../../ui-components/notification";
import { Spinner } from "@project/ui";

export const Notifications: FunctionComponent = () => {
  const { notifications, close, showOverlay } = useNotificationsStore();
  return (
    <>
      {showOverlay && (
        <div className={styles.overlay}>
          <Spinner />
          <span>Saving</span>
        </div>
      )}

      <div className={styles.wrapper}>
        {notifications.map((n) => (
          <Notification key={n.id} {...n} onClick={() => close(n.id)} />
        ))}
      </div>
    </>
  );
};
