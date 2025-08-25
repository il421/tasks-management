import { FunctionComponent } from "react";
import { Button, ButtonProps } from "@project/ui";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import styles from "./buttons.module.css";

interface CompleteButtonProps
  extends Pick<ButtonProps, "onClick" | "variant"> {}

export const CompleteButton: FunctionComponent<CompleteButtonProps> = ({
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
      <FontAwesomeIcon icon={faCheck} />
      <span>Complete</span>
    </Button>
  );
};
