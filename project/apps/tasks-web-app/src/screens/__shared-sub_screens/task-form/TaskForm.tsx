import { FunctionComponent, useEffect } from "react";
import { FormContextProvider } from "@project/form-api";
import { TaskDto, TaskPriority } from "../../../services/gateways";
import styles from "./task-form.module.css";
import {
  CheckboxGroupField,
  DatePickerField,
  TextareaField,
  TextField,
} from "../../../ui-components/form-fields";
import { SubmitButton } from "../../../ui-components/buttons";
import { Notification } from "../../../ui-components/notification";
import { TaskFormProps } from "./task-form.types";
import { getValidationErrors } from "./task-form.validator";
import { useNotificationsStore } from "../../../stores";

export const TaskForm: FunctionComponent<TaskFormProps> = ({
  onSubmit,
  error,
  initialValues,
}) => {
  const isEdit = !!initialValues;
  const { setShowOverlay } = useNotificationsStore();

  useEffect(() => {
    if (error) {
      setShowOverlay(false);
    }
  }, [error]);

  return (
    <FormContextProvider<Partial<TaskDto>>
      initialValues={isEdit ? initialValues : { priority: TaskPriority.Low }}
      onSubmit={async (values, setErrors) => {
        const errors = getValidationErrors(values);

        if (errors) {
          setErrors(errors);
          return Promise.reject();
        }

        setShowOverlay(true);
        await onSubmit(values);
        setShowOverlay(false);
      }}
    >
      {() => (
        <form className={styles.form}>
          <TextField name="title" label="Title" required />

          <DatePickerField name="dueDate" label="due date" required />
          <TextareaField
            name="description"
            label="Description"
            className={styles.textarea}
            rows={6}
          />
          <CheckboxGroupField
            name="priority"
            label="priority"
            asRadio
            required
            options={Object.values(TaskPriority)}
          />

          <div className={styles.buttonsWrapper}>
            <SubmitButton />
            {error && <Notification type="danger" message={error?.message} />}
          </div>
        </form>
      )}
    </FormContextProvider>
  );
};
