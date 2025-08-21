import { FunctionComponent } from "react";
import { Button, ButtonProps } from "@project/ui";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

interface CompleteButtonProps extends Pick<ButtonProps, "onClick"> {}

export const CompleteButton: FunctionComponent<CompleteButtonProps> = ({
  onClick,
}) => {
  return (
    <Button onClick={onClick}>
      <FontAwesomeIcon icon={faCheck} />
      <span>Complete</span>
    </Button>
  );
};
