import { FunctionComponent } from "react";
import styles from "./task-column.module.css";
import { TaskColumnProps } from "./task-column.types";
import { TaskCard } from "../../task-card";
import { NoDataTile } from "../../../../ui-components/no-data-tile";

export const TaskColumn: FunctionComponent<TaskColumnProps> = ({
  tasks,
  title,
}) => {
  return (
    <div>
      <h3 className={styles.title}>{title}</h3>
      {!tasks.length ? (
        <NoDataTile text="No tasks" />
      ) : (
        <div className={styles.wrapper}>
          {tasks.map((task) => (
            <TaskCard task={task} key={task.id} />
          ))}
        </div>
      )}
    </div>
  );
};
