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
import * as Joi from "joi";

const schema = Joi.object({
  title: Joi.string().required(),
  dueDate: Joi.string().required(),
  priority: Joi.string().allow(Object.values(TaskPriority).join(",")),
}).messages({ "any.required": "Required." });

export const CreateTaskScreen: FunctionComponent = () => {
  const { mutateAsync: createTask } = useCreateTask();
  const navigate = useNavigate();

  return (
    <section>
      <FormContextProvider<Partial<TaskDto>>
        initialValues={{ priority: TaskPriority.Low }}
        onSubmit={async (values, setErrors) => {
          const res = schema.validate(values, {
            abortEarly: false,
            allowUnknown: true,
          });

          console.log(res);
          if (res.error?.details) {
            const errors = res.error?.details.reduce((acc, error) => {
              return { ...acc, [error.path[0]]: error.message };
            }, {});

            setErrors(errors);
            return Promise.reject();
          }

          await createTask({
            ...values,
            title: values.title!.trim(),
            description: values.description!.trim(),
            status: TaskStatus.Pending,
            dueDate: values.dueDate!,
            priority: values.priority,
            createdAt: DateTime.now().toISODate(),
            updatedAt: DateTime.now().toISODate(),
          });
          navigate(-1);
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
