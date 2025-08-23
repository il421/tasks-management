import { FunctionComponent } from "react";
import { TaskArgs } from "../../../../services/gateways";
import { FormContextProvider } from "@project/form-api";
import { DatePickerField } from "../../../../ui-components/form-fields";
import styles from "./tasks-filter.module.css";

interface TasksFilterProps {
  children: (filter: TaskArgs) => React.ReactNode;
}

export const TasksFilter: FunctionComponent<TasksFilterProps> = ({
  children,
}) => {
  return (
    <div className={styles.filter}>
      <FormContextProvider<TaskArgs> initialValues={{}}>
        {(state) => (
          <>
            <div className={styles.fields}>
              <DatePickerField name="dueDate" label="Due date" />
            </div>
            {children(state.values)}
          </>
        )}
      </FormContextProvider>
    </div>
  );
};
