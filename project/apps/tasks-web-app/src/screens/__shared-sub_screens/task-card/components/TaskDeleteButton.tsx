import { FunctionComponent } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons";
import styles from "../task-card.module.css";

interface TaskDeleteButtonProps {
  onClick: () => void;
  priorityClassName: string | undefined;
}
export const TaskDeleteButton: FunctionComponent<TaskDeleteButtonProps> = ({
  onClick,
  priorityClassName,
}) => {
  return (
    <FontAwesomeIcon
      data-testid="delete-task-button"
      role="button"
      icon={faClose}
      className={`${styles.closeButton} ${priorityClassName}`}
      onClick={onClick}
    />
  );
};
