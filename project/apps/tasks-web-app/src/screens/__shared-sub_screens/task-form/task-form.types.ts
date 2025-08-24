import { TaskDto } from "../../../services/gateways";
import { AxiosError } from "axios";

export interface TaskFormProps {
  onSubmit: (values: Partial<TaskDto>) => Promise<void>;
  initialValues?: Partial<TaskDto>;
  error?: AxiosError | null;
}
