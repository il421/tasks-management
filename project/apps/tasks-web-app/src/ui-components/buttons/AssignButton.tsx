import { FunctionComponent } from "react";
import { Button, ButtonProps } from "@project/ui";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCheck } from "@fortawesome/free-solid-svg-icons";

interface AssignButtonProps extends Pick<ButtonProps, "onClick" | "variant"> {}

export const AssignButton: FunctionComponent<AssignButtonProps> = ({
  onClick,
  variant,
}) => {
  return (
    <Button onClick={onClick} variant={variant} type="button">
      <FontAwesomeIcon icon={faUserCheck} />
      <span>Assign</span>
    </Button>
  );
};
