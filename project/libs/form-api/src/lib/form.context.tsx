import { createContext } from "react";
import { ITasksFormContext } from "./form.types";

export const FormContext = createContext<ITasksFormContext<object>>(
  {} as ITasksFormContext<object>
);
