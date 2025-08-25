import { Button } from "@project/ui";
import { FunctionComponent } from "react";
import { useFormContext } from "@project/form-api";

export const ResetFilterButton: FunctionComponent = () => {
  const {
    state,
    actions: { reset },
  } = useFormContext();

  return (
    <Button disabled={!state.dirty} onClick={reset}>
      RESET
    </Button>
  );
};
