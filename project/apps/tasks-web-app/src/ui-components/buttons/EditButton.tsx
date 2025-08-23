import { FunctionComponent } from "react";
import { Button, ButtonProps } from "@project/ui";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEdit } from "@fortawesome/free-solid-svg-icons";

interface EditButtonProps extends Pick<ButtonProps, "onClick" | "variant"> {}

export const EditButton: FunctionComponent<EditButtonProps> = ({
  onClick,
  variant,
}) => {
  return (
    <Button onClick={onClick} variant={variant} type="button">
      <FontAwesomeIcon icon={faEdit} />
      <span>Edit</span>
    </Button>
  );
};
