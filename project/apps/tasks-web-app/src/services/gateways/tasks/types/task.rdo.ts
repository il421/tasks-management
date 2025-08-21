import { TaskStatus } from "./task-status.enum";
import { TaskPriority } from "./task-priority.enum";

export interface TaskRdo {
  id: string;
  title: string;
  status: TaskStatus;
  description?: string;
  dueDate: string;
  priority?: TaskPriority;
  createdAt: string;
  updatedAt: string;
}
