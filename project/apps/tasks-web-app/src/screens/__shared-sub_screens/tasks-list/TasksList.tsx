import { FunctionComponent } from "react";
import { TasksListProps } from "./tasks-list.types";
import { useSearchTasks } from "../../../services/queries/tasks";
import styles from "./tasks-list.module.css";
import { TaskColumn } from "./components";
import { TasksContextProvider } from "./context/TaskListContextProvider";
import { useGroupTasksList } from "./hooks";
import { useDebounce } from "use-debounce";

export const TasksList: FunctionComponent<TasksListProps> = ({ filter }) => {
  const [args] = useDebounce(filter, 300);
  const { data = [] } = useSearchTasks(args);
  const { unassigned, completed, assigned } = useGroupTasksList(data);

  return (
    <TasksContextProvider>
      <div className={styles.wrapper}>
        <TaskColumn title="unassigned" tasks={unassigned} />
        <TaskColumn title="assigned" tasks={assigned} />
        <TaskColumn title="completed" tasks={completed} />
      </div>
    </TasksContextProvider>
  );
};
