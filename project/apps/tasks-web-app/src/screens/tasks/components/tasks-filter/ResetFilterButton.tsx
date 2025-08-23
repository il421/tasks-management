import { Button } from "@project/ui";
import { FunctionComponent } from "react";
import styles from "./tasks-filter.module.css";
import { useFormContext } from "@project/form-api";

export const ResetFilterButton: FunctionComponent = () => {
  const {
    state,
    actions: { reset },
  } = useFormContext();

  console.log(state.initialValues);
  console.log(state.values);
  return (
    <Button className={styles.reset} disabled={!state.dirty} onClick={reset}>
      RESET
    </Button>
  );
};
