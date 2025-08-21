import { FunctionComponent, useMemo } from "react";
import { Card } from "@project/ui";
import { TaskPriority } from "../../services/gateways";
import styles from "./task-card.module.css";
import { TaskModel } from "../../services/models";
import { AssignButton, CompleteButton, EditButton } from "../buttons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons";

interface TaskCardProps {
  task: TaskModel;
}
export const TaskCard: FunctionComponent<TaskCardProps> = ({ task }) => {
  const {
    title,
    dueDate,
    description,
    createdAt,
    priority,
    priorityText,
    isUnassigned,
    isInProgress,
    isCompleted,
  } = task;

  const cardClassName = useMemo(() => {
    if (priority === TaskPriority.Low) return styles.low;
    if (priority === TaskPriority.Medium) return styles.middle;
    if (priority === TaskPriority.High) return styles.high;
    return undefined;
  }, [priority]);

  const priorityClassName = useMemo(() => {
    if (priority === TaskPriority.Low) return styles.priorityLow;
    if (priority === TaskPriority.Medium) return styles.priorityMedium;
    if (priority === TaskPriority.High) return styles.priorityHigh;
    return undefined;
  }, [priority]);

  return (
    <Card className={cardClassName} heading={title} description={description}>
      <FontAwesomeIcon
        icon={faClose}
        className={`${styles.closeButton} ${priorityClassName}`}
      />
      <span className={priorityClassName}>{priorityText}</span>
      <div className={styles.dates}>
        <span className={styles.dateLabel}>Due</span>
        <span className={styles.dateLabel}>Created</span>
        <span className={styles.date}>{dueDate}</span>
        <span className={styles.date}>{createdAt}</span>
      </div>

      <div className={styles.buttons}>
        {!isCompleted && <EditButton />}
        {isUnassigned && <AssignButton />}
        {isInProgress && <CompleteButton />}
      </div>
    </Card>
  );
};
