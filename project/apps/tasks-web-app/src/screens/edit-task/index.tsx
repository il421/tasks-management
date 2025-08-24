import { FunctionComponent, useCallback, useMemo } from "react";
import { TaskDto } from "../../services/gateways";
import { useGetTask, useUpdateTask } from "../../services/queries/tasks";
import { useNavigate, useParams } from "react-router-dom";
import { DateTime } from "luxon";
import { TaskForm } from "../__shared-sub_screens";
import { SectionHeading } from "../../ui-components/section-heading";

export const EditTaskScreen: FunctionComponent = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const { data: task } = useGetTask(id);
  const { mutateAsync: updateTask, error } = useUpdateTask();

  const onSubmit = useCallback(
    async (values: Partial<TaskDto>) => {
      if (task) {
        const payload = task.mapUpdateDto({
          ...values,
          updatedAt: DateTime.now().toISODate(),
        });
        await updateTask({ id: task.id, payload });
        navigate(-1);
      }
    },
    [task]
  );

  const initialValues: Partial<TaskDto> | undefined = useMemo(() => {
    if (!task) return undefined;
    return {
      title: task?.title,
      description: task?.description,
      dueDate: task?.dueDate,
      priority: task?.priority,
    };
  }, [task]);

  return (
    <section>
      <SectionHeading>edit task</SectionHeading>
      {initialValues && (
        <TaskForm
          error={error}
          onSubmit={onSubmit}
          initialValues={initialValues}
        />
      )}
    </section>
  );
};
