import { useContext } from "react";
import { TasksListContext } from "../context/tasks-list.context";

export const useTasksListContext = () => useContext(TasksListContext);
