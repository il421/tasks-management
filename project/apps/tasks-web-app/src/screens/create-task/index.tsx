import { FunctionComponent } from "react";
import { TaskDto, TaskStatus } from "../../services/gateways";
import { useCreateTask } from "../../services/queries/tasks";
import { useNavigate } from "react-router-dom";
import { DateTime } from "luxon";
import { TaskForm } from "../__shared-sub_screens";
import { SectionHeading } from "../../ui-components/section-heading";

export const CreateTaskScreen: FunctionComponent = () => {
  const { mutateAsync: createTask, error } = useCreateTask();
  const navigate = useNavigate();

  const onSubmit = async (values: Partial<TaskDto>) => {
    await createTask({
      ...values,
      title: values.title ? values.title.trim() : "",
      description: values.description ? values.description.trim() : "",
      status: TaskStatus.Pending,
      dueDate: values.dueDate!,
      priority: values.priority,
      createdAt: DateTime.now().toISODate(),
      updatedAt: DateTime.now().toISODate(),
    });
    navigate("../tasks");
  };

  return (
    <section>
      <SectionHeading>create a new task</SectionHeading>
      <TaskForm error={error} onSubmit={onSubmit} />
    </section>
  );
};
