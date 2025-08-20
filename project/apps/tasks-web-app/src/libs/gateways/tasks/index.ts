import { ITasksGateway } from "./gateway.interface";
import { TaskDto, TaskRdo } from "@project/task";
import { AxiosInstance } from "axios";

export class TasksGateway implements ITasksGateway {
  constructor(private api: AxiosInstance) {}
  public search = async (): Promise<TaskRdo[]> => {
    const res = await this.api.get<TaskRdo[]>("tasks");
    return res.data;
  };

  public get = async (id: string): Promise<TaskRdo> => {
    const res = await this.api.get<TaskRdo>(`tasks/${id}`);
    return res.data;
  };

  public create = async (payload: TaskDto): Promise<TaskRdo> => {
    const res = await this.api.post<TaskRdo>("tasks", payload);
    return res.data;
  };
  public update = async (id: string, payload: TaskDto): Promise<TaskRdo> => {
    const res = await this.api.put<TaskRdo>(`tasks/${id}`, payload);
    return res.data;
  };

  public delete = async (id: string): Promise<void> => {
    const res = await this.api.delete<void>(`tasks/${id}`);
    return res.data;
  };
}
