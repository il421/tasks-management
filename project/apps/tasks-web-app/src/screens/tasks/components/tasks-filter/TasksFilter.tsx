import { FunctionComponent } from "react";
import { TaskArgs } from "../../../../services/gateways";
import { FormContextProvider } from "@project/form-api";
import { DatePickerField } from "../../../../ui-components/form-fields";

interface TasksFilterProps {
  children: (filter: TaskArgs) => React.ReactNode;
}

export const TasksFilter: FunctionComponent<TasksFilterProps> = ({
  children,
}) => {
  return (
    <div>
      <FormContextProvider<TaskArgs> initialValues={{}}>
        {
          <div>
            <DatePickerField name="dueDate" />
          </div>
        }
      </FormContextProvider>
    </div>
  );
};
