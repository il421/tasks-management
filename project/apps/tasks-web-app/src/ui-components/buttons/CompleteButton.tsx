import { FunctionComponent } from "react";
import { Button, ButtonProps } from "@project/ui";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

interface CompleteButtonProps
  extends Pick<ButtonProps, "onClick" | "variant"> {}

export const CompleteButton: FunctionComponent<CompleteButtonProps> = ({
  onClick,
  variant,
}) => {
  return (
    <Button onClick={onClick} variant={variant} type="button">
      <FontAwesomeIcon icon={faCheck} />
      <span>Complete</span>
    </Button>
  );
};
