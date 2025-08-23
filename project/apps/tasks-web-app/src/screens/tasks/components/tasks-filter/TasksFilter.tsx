import { FunctionComponent } from "react";
import {
  TaskArgs,
  TaskPriority,
  TaskStatus,
} from "../../../../services/gateways";
import { FormContextProvider } from "@project/form-api";
import { DatePickerField } from "../../../../ui-components/form-fields";
import styles from "./tasks-filter.module.css";
import { CheckboxGroupField } from "../../../../ui-components/form-fields/CheckboxGroupField";
import { ResetFilterButton } from "./ResetFilterButton";

interface TasksFilterProps {
  children: (filter: TaskArgs) => React.ReactNode;
}

export const TasksFilter: FunctionComponent<TasksFilterProps> = ({
  children,
}) => {
  return (
    <div className={styles.filter}>
      <FormContextProvider<TaskArgs>
        initialValues={{ status: [], priority: [], dueDate: undefined }}
      >
        {(state) => (
          <>
            <div className={styles.fields}>
              <DatePickerField name="dueDate" label="Due date" />

              <CheckboxGroupField
                name="priority"
                label="Priority"
                options={Object.values(TaskPriority)}
              />

              <CheckboxGroupField
                name="status"
                label="Status"
                options={Object.values(TaskStatus)}
              />
              <ResetFilterButton />
            </div>
            {children(state.values)}
          </>
        )}
      </FormContextProvider>
    </div>
  );
};
