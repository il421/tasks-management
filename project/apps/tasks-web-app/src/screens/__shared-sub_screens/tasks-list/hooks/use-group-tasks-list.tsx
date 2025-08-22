import { useMemo } from "react";
import { TaskModel } from "../../../../services/models";

interface GroupedTasks {
  unassigned: TaskModel[];
  assigned: TaskModel[];
  completed: TaskModel[];
}

export const useGroupTasksList = (tasks: TaskModel[]) => {
  return useMemo(() => {
    return tasks?.reduce(
      (acc: GroupedTasks, task: TaskModel) => {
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
      } as GroupedTasks
    );
  }, [tasks]);
};
