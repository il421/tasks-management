import { TaskRdo } from "./task.rdo";

export interface TaskDto
  extends Omit<TaskRdo, "id" | "createdAt" | "updatedAt"> {}
