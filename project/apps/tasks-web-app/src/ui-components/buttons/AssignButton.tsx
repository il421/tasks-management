import { FunctionComponent } from "react";
import { Button, ButtonProps } from "@project/ui";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCheck } from "@fortawesome/free-solid-svg-icons";
import styles from "./buttons.module.css";

interface AssignButtonProps extends Pick<ButtonProps, "onClick" | "variant"> {}

export const AssignButton: FunctionComponent<AssignButtonProps> = ({
  onClick,
  variant,
}) => {
  return (
    <Button
      onClick={onClick}
      variant={variant}
      type="button"
      className={styles.actionButton}
    >
      <FontAwesomeIcon icon={faUserCheck} />
      <span>Assign</span>
    </Button>
  );
};
