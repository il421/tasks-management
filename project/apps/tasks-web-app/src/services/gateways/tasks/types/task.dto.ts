import { TaskRdo } from "./task.rdo";
import { TaskStatus } from "./task-status.enum";
import { TaskPriority } from "./task-priority.enum";

export interface TaskDto
  extends Omit<TaskRdo, "id" | "createdAt" | "updatedAt"> {}

export interface TaskArgs extends Partial<Pick<TaskDto, "dueDate">> {
  status?: TaskStatus[];
  priority?: TaskPriority[];
}
