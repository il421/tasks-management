import { FunctionComponent } from "react";
import { DateTime } from "luxon";
import { TasksList } from "../__shared-sub_screens";
import styles from "./agenda.module.css";

const today = DateTime.now().toISODate();
export const AgendaScreen: FunctionComponent = () => {
  return (
    <section>
      <h2 className={styles.title}>Tasks due today and overdue</h2>
      <TasksList filter={{ dueDate: today }} />
    </section>
  );
};
