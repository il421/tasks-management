import { FunctionComponent } from "react";
import { TaskDto, TaskStatus } from "../../services/gateways";
import styles from "./create-task.module.css";
import { useCreateTask } from "../../services/queries/tasks";
import { useNavigate } from "react-router-dom";
import { DateTime } from "luxon";
import { TaskForm } from "../__shared-sub_screens";

export const CreateTaskScreen: FunctionComponent = () => {
  const { mutateAsync: createTask, error } = useCreateTask();
  const navigate = useNavigate();

  const onSubmit = async (values: Partial<TaskDto>) => {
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
  };

  return (
    <section>
      <h2 className={styles.title}>create a new task</h2>
      <TaskForm error={error} onSubmit={onSubmit} />
    </section>
  );
};
