import { TaskRdo, TaskDto } from "./types";

export interface ITasksGateway {
  search(args: object): Promise<TaskRdo[]>;
  get(id: string): Promise<TaskRdo>;
  create(payload: TaskDto): Promise<TaskRdo>;
  update(id: string, payload: TaskDto): Promise<TaskRdo>;
  delete(id: string): Promise<void>;
}
