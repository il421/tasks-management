import { FunctionComponent, useMemo } from "react";
import { Card } from "@project/ui";
import styles from "./task-card.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import { TaskModel } from "../../../services/models";
import { TaskPriority, TaskStatus } from "../../../services/gateways";
import {
  AssignButton,
  CompleteButton,
  EditButton,
} from "../../../ui-components/buttons";
import { useTasksListContext } from "../tasks-list/hooks";

interface TaskCardProps {
  task: TaskModel;
}
export const TaskCard: FunctionComponent<TaskCardProps> = ({ task }) => {
  const {
    id,
    title,
    dueDate,
    description,
    createdAt,
    priority,
    priorityText,
    isUnassigned,
    isInProgress,
    isCompleted,
    priorityCardVariant,
  } = task;

  const navigate = useNavigate();
  const { deleteTask, updateTaskStatus } = useTasksListContext();

  const priorityClassName = useMemo(() => {
    if (priority === TaskPriority.Low) return styles.priorityLow;
    if (priority === TaskPriority.Medium) return styles.priorityMedium;
    if (priority === TaskPriority.High) return styles.priorityHigh;
    return undefined;
  }, [priority]);

  return (
    <Card
      heading={title}
      description={description}
      variant={priorityCardVariant}
      className={styles.taskCard}
    >
      <FontAwesomeIcon
        icon={faClose}
        className={`${styles.closeButton} ${priorityClassName}`}
        onClick={() => {
          deleteTask(id);
        }}
      />
      <span className={priorityClassName}>{priorityText}</span>
      <div className={styles.dates}>
        <span className={styles.dateLabel}>Due</span>
        <span className={styles.dateLabel}>Created</span>
        <span className={styles.date}>{dueDate}</span>
        <span className={styles.date}>{createdAt}</span>
      </div>

      <div className={styles.buttons}>
        {!isCompleted && (
          <EditButton
            onClick={() => navigate(`../tasks/edit/${id}`)}
            variant={priorityCardVariant}
          />
        )}
        {isUnassigned && (
          <AssignButton
            onClick={() => updateTaskStatus(TaskStatus.InProgress, task)}
            variant={priorityCardVariant}
          />
        )}
        {isInProgress && (
          <CompleteButton
            onClick={() => updateTaskStatus(TaskStatus.Completed, task)}
            variant={priorityCardVariant}
          />
        )}
      </div>
    </Card>
  );
};
