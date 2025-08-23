import { FunctionComponent } from "react";
import { FormContextProvider } from "@project/form-api";
import { TaskDto, TaskPriority, TaskStatus } from "../../services/gateways";
import {
  CheckboxGroupField,
  DatePickerField,
  TextareaField,
  TextField,
} from "../../ui-components/form-fields";
import styles from "./create-task.module.css";
import { useCreateTask } from "../../services/queries/tasks";
import { useNavigate } from "react-router-dom";
import { SubmitButton } from "../../ui-components/buttons";
import { DateTime } from "luxon";

export const CreateTaskScreen: FunctionComponent = () => {
  const { mutateAsync: createTask } = useCreateTask();
  const navigate = useNavigate();
  return (
    <section>
      <FormContextProvider<Partial<TaskDto>>
        initialValues={{ priority: TaskPriority.Low }}
        onSubmit={async (values) => {
          if (!values.title || !values.dueDate) {
            return Promise.reject();
          }

          await createTask({
            ...values,
            title: values.title,
            description: values.title,
            status: TaskStatus.Pending,
            dueDate: values.dueDate,
            priority: values.priority,
            createdAt: DateTime.now().toISODate(),
            updatedAt: DateTime.now().toISODate(),
          });
          navigate("..");
        }}
      >
        {() => (
          <form className={styles.form}>
            <CheckboxGroupField
              name="priority"
              label="priority"
              asRadio
              required
              options={Object.values(TaskPriority)}
            />
            <DatePickerField name="dueDate" label="due date" required />
            <TextField name="title" label="Title" required />
            <TextareaField
              name="description"
              label="Description"
              className={styles.textarea}
              rows={6}
            />

            <SubmitButton />
          </form>
        )}
      </FormContextProvider>
    </section>
  );
};
