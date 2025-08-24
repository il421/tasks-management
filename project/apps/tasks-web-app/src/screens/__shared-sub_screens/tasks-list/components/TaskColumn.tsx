import { FunctionComponent } from "react";
import styles from "./task-column.module.css";
import { TaskColumnProps } from "./task-column.types";
import { TaskCard } from "../../task-card";

export const TaskColumn: FunctionComponent<TaskColumnProps> = ({
  tasks,
  title,
}) => {
  return (
    <div>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.wrapper}>
        {tasks.map((task) => (
          <TaskCard task={task} key={task.id} />
        ))}
      </div>
    </div>
  );
};
