import { TaskModel } from "../../services/models";

export interface AgendaData {
  unassigned: TaskModel[];
  assigned: TaskModel[];
  completed: TaskModel[];
}
