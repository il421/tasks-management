import { TaskDto } from "../../../services/gateways";

export interface TaskFormProps {
  onSubmit: (values: Partial<TaskDto>) => Promise<void>;
  initialValues?: Partial<TaskDto>;
  error?: Error | null;
}
