import { FunctionComponent, PropsWithChildren } from "react";
import { TasksListContext } from "./tasks-list.context";
import {
  useDeleteTask,
  useUpdateTask,
} from "../../../../services/queries/tasks";
import { useNotificationsStore } from "../../../../stores";

export const TasksContextProvider: FunctionComponent<PropsWithChildren> = (
  props
) => {
  const { setShowOverlay } = useNotificationsStore();

  const { mutateAsync: deleteTask } = useDeleteTask();
  const { mutateAsync: updateTask } = useUpdateTask();

  return (
    <TasksListContext.Provider
      value={{
        deleteTask: (id) => {
          setShowOverlay(true);
          return deleteTask(id);
        },
        updateTaskStatus: (status, model) => {
          setShowOverlay(true);

          return updateTask({
            id: model.id,
            payload: model.mapUpdateStatusDto(status),
          });
        },
      }}
      {...props}
    />
  );
};
