import { FormContextState } from "./form.types";

export const formDefaultState: FormContextState<any> = {
  values: {},
  initialValues: {},
  fields: {},
  invalid: false,
  isFailedSubmit: false,
  isSubmitting: false,
  dirty: false,
};
