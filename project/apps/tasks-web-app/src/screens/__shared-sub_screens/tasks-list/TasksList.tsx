import { FunctionComponent } from "react";
import { TasksListProps } from "./tasks-list.types";
import { useSearchTasks } from "../../../services/queries/tasks";
import styles from "./tasks-list.module.css";
import { TaskColumn } from "./components";
import { TasksContextProvider } from "./context/TaskListContextProvider";
import { useGroupTasksList } from "./hooks";
import { useDebounce } from "use-debounce";
import { Loader } from "../../../ui-components/loader";
import { NoDataTile } from "../../../ui-components/no-data-tile";
import { Notification } from "../../../ui-components/notification";

export const TasksList: FunctionComponent<TasksListProps> = ({ filter }) => {
  const [args] = useDebounce(filter, 300);
  const { data = [], isLoading, error } = useSearchTasks(args);
  const { unassigned, completed, assigned } = useGroupTasksList(data);

  if (isLoading) return <Loader title="Getting your tasks" />;
  if (error) return <Notification type="danger" message={error?.message} />;
  if (!isLoading && !error && !data.length)
    return <NoDataTile text="You do not have tasks" />;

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
