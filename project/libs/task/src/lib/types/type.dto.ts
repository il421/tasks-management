import { TaskRdo } from "./type.rdo";

export interface TypeDto
  extends Omit<TaskRdo, "id" | "createdAt" | "updatedAt"> {}
