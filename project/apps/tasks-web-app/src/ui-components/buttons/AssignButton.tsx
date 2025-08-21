import { FunctionComponent } from "react";
import { Button, ButtonProps } from "@project/ui";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUserCheck } from "@fortawesome/free-solid-svg-icons";

interface AssignButtonProps
  extends Pick<ButtonProps, "onClick" | "className"> {}

export const AssignButton: FunctionComponent<AssignButtonProps> = ({
  onClick,
  className,
}) => {
  return (
    <Button onClick={onClick} className={className}>
      <FontAwesomeIcon icon={faUserCheck} />
      <span>Assign</span>
    </Button>
  );
};
