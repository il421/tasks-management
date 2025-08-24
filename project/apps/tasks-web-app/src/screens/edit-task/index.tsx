import { FunctionComponent, useCallback, useMemo } from "react";
import { TaskDto } from "../../services/gateways";
import { useGetTask, useUpdateTask } from "../../services/queries/tasks";
import { useNavigate, useParams } from "react-router-dom";
import { TaskForm } from "../__shared-sub_screens";
import { SectionHeading } from "../../ui-components/section-heading";
import { Loader } from "../../ui-components/loader";
import { Notification } from "../../ui-components/notification";
import { NoDataTile } from "../../ui-components/no-data-tile";

export const EditTaskScreen: FunctionComponent = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const { data: task, isLoading, error: taskError } = useGetTask(id);
  const { mutateAsync: updateTask, error } = useUpdateTask();

  const onSubmit = useCallback(
    async (values: Partial<TaskDto>) => {
      if (task) {
        const payload = task.mapUpdateDto(values);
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
      dueDate: task?.dto.dueDate,
      priority: task?.priority,
    };
  }, [task]);

  if (isLoading) return <Loader title="Getting task data" />;
  if (taskError)
    return <Notification type="danger" message={taskError?.message} />;

  if (!isLoading && !taskError && !task)
    return <NoDataTile text="The task might have been deleted" />;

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
