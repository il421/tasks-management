import { TaskStatus } from "./type-status.enum";
import { TaskPriority } from "./type-priority.enum";

export interface TaskRdo {
  id: string;
  title: string;
  status: TaskStatus;
  description?: string;
  dueDate?: string;
  priority?: TaskPriority;
  createdAt: Date;
  updatedAt: Date;
}
