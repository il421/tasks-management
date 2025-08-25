import { useMemo } from "react";
import { TaskModel } from "../../../../services/models";

interface GroupedTasks {
  unassigned: TaskModel[];
  assigned: TaskModel[];
  completed: TaskModel[];
}

export const useGroupTasksList = (tasks: TaskModel[]) => {
  return useMemo(() => {
    const sortedTasks = Array.from(
      tasks.sort((a, b) => {
        const dateA = a.dueDate ? new Date(a.dueDate).getTime() : 0;
        const dateB = b.dueDate ? new Date(b.dueDate).getTime() : 0;
        return dateA - dateB;
      })
    );

    return sortedTasks?.reduce(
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
