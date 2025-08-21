import { FunctionComponent, useMemo } from "react";
import { useSearchTasks } from "../../services/queries/tasks";
import { TaskCard } from "../../ui-components/task-card";
import { AgendaData } from "./agenda.types";
import { TaskModel } from "../../services/models";
import styles from "./agenda.module.css";

export const AgendaScreen: FunctionComponent = () => {
  const { data = [] } = useSearchTasks({});
  // @TODO to move to another hook to reuse
  const { assigned, unassigned, completed } = useMemo(() => {
    return data?.reduce(
      (acc: AgendaData, task: TaskModel) => {
        if (task.isUnassigned)
          return { ...acc, unassigned: [...acc.unassigned, task] };
        if (task.isInProgress)
          return { ...acc, assigned: [...acc.assigned, task] };

        if (task.isCompleted)
          return { ...acc, completed: [...acc.completed, task] };
        return acc;
      },
      {
        unassigned: [],
        assigned: [],
        completed: [],
      } as AgendaData
    );
  }, [data]);

  return (
    <div className={styles.agenda}>
      <div>
        <h2 className={styles.agendaTitle}>UNASSIGNED</h2>
        <div className={styles.agendaItem}>
          {unassigned.map((task) => (
            <TaskCard task={task} key={task.id} />
          ))}
        </div>
      </div>
      <div>
        <h2 className={styles.agendaTitle}>ASSIGNED</h2>
        <div className={styles.agendaItem}>
          {assigned.map((task) => (
            <TaskCard task={task} key={task.id} />
          ))}
        </div>
      </div>
      <div>
        <h2 className={styles.agendaTitle}>COMPLETED</h2>
        <div className={styles.agendaItem}>
          {completed.map((task) => (
            <TaskCard task={task} key={task.id} />
          ))}
        </div>
      </div>
    </div>
  );
};
