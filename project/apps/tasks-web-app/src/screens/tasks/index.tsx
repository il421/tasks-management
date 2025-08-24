import { FunctionComponent } from "react";
import { TasksList } from "../__shared-sub_screens";
import { TasksFilter } from "./components/tasks-filter/TasksFilter";
import styles from "./tasks.module.css";
import { SectionHeading } from "../../ui-components/section-heading";

export const TasksScreen: FunctionComponent = () => {
  return (
    <section className={styles.section}>
      <SectionHeading>All tasks</SectionHeading>
      <TasksFilter>{(filter) => <TasksList filter={filter} />}</TasksFilter>
    </section>
  );
};
