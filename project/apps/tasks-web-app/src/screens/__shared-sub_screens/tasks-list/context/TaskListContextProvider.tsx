import { FunctionComponent, PropsWithChildren } from "react";
import { TasksListContext } from "./tasks-list.context";
import {
  useDeleteTask,
  useUpdateTask,
} from "../../../../services/queries/tasks";

export const TasksContextProvider: FunctionComponent<PropsWithChildren> = (
  props
) => {
  const { mutateAsync: deleteTask } = useDeleteTask();
  const { mutateAsync: updateTask } = useUpdateTask();

  return (
    <TasksListContext.Provider
      value={{
        deleteTask,
        updateTaskStatus: (status, model) =>
          updateTask({
            id: model.id,
            payload: model.mapUpdateStatusDto(status),
          }),
      }}
      {...props}
    />
  );
};
