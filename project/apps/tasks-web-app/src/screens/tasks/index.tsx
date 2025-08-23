import { FunctionComponent } from "react";
import { TasksList } from "../__shared-sub_screens";
import { TasksFilter } from "./components/tasks-filter/TasksFilter";
import styles from "./tasks.module.css";

export const TasksScreen: FunctionComponent = () => {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>All tasks</h2>
      <TasksFilter>{(filter) => <TasksList filter={filter} />}</TasksFilter>
    </section>
  );
};
