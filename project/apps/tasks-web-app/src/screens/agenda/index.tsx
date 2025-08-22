import { FunctionComponent } from "react";
import { DateTime } from "luxon";
import { TasksList } from "../__shared-sub_screens";
import styles from "./agenda.module.css";
import { DatePicker } from "@project/ui";

const today = DateTime.now().toISODate();
export const AgendaScreen: FunctionComponent = () => {
  return (
    <section>
      <DatePicker selectedDate={new Date()} setSelectedDate={() => {}} />
      <h2 className={styles.title}>Tasks due today and overdue</h2>
      <TasksList filter={{ dueDate: today }} />
    </section>
  );
};
