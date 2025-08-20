import { ITasksGateway } from "../../gateways/tasks/gateway.interface";

export interface IGatewaysContext {
  tasks: ITasksGateway;
}
