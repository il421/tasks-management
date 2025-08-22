import { createContext } from "react";
import { ITasksListContext } from "./tasks-list-context.interface";

export const TasksListContext = createContext<ITasksListContext>(
  {} as ITasksListContext
);
