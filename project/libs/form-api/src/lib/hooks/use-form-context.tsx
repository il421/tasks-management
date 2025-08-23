import { useContext } from "react";
import { FormContext } from "../form.context";
import { ITasksFormContext } from "../form.types";

export const useFormContext = () =>
  useContext<ITasksFormContext<any>>(FormContext);
