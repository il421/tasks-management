import { TaskRdo, TaskStatus } from "../../../../services/gateways";
import { TaskModel } from "../../../../services/models";

export interface ITasksListContext {
  deleteTask: (id: string) => Promise<void>;
  updateTaskStatus: (status: TaskStatus, model: TaskModel) => Promise<TaskRdo>;
}
