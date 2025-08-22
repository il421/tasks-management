import { FunctionComponent, useState } from "react";
import { DatePicker } from "@project/ui";
import { TaskArgs, TaskStatus } from "../../../../services/gateways";
import { DateTime } from "luxon";

interface TasksFilterProps {
  children: (filter: TaskArgs) => React.ReactNode;
}
export const TasksFilter: FunctionComponent<TasksFilterProps> = ({
  children,
}) => {
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [status, setStatuses] = useState<TaskStatus[]>([]);
  const [priority, setPriority] = useState(undefined);

  return (
    <div>
      <div>
        <DatePicker selectedDate={dueDate} setSelectedDate={setDueDate} />
      </div>
      {children({
        dueDate: !!dueDate
          ? DateTime.fromJSDate(dueDate).toISODate() ?? ""
          : undefined,
        status,
        priority,
      })}
    </div>
  );
};
