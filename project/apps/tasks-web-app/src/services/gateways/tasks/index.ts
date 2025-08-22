import { ITasksGateway } from "./gateway.interface";
import { TaskArgs, TaskDto, TaskRdo } from "./types";
import { AxiosInstance } from "axios";

export class TasksGateway implements ITasksGateway {
  constructor(private api: AxiosInstance) {}
  public search = async (args?: TaskArgs): Promise<TaskRdo[]> => {
    const { dueDate: _dueDate, status, priority } = args ?? {};
    const dueDate = _dueDate ? { dueDate_lte: _dueDate } : undefined;
    const res = await this.api.get<TaskRdo[]>("tasks", {
      params: { status, priority, ...dueDate },
    });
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
