import { FunctionComponent } from "react";
import { Button } from "@project/ui";
import { useFormContext } from "@project/form-api";

export const SubmitButton: FunctionComponent = () => {
  const {
    state: { isSubmitting, dirty },
    actions,
  } = useFormContext();
  const title = isSubmitting ? "Saving..." : "Submit";
  return (
    <Button
      type="button"
      disabled={isSubmitting || !dirty}
      onClick={() => actions.submitting(true)}
    >
      {title}
    </Button>
  );
};
