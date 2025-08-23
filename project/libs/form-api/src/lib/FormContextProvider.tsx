import { useReducer } from "react";
import { FormContext } from "./form.context";
import { formReducer } from "./form.reducer";
import { formDefaultState } from "./form.constants";
import {
  resetForm,
  setFormValue,
  submittingFailedForm,
  submittingForm,
} from "./form.actions";
import { FormContextState } from "./form.types";

interface FormContextProviderProps<FormValues extends object> {
  initialValues: FormValues;
  onSubmit?: (values: FormValues) => Promise<void>;
  children: (state: FormContextState<FormValues>) => React.ReactNode;
}

export const FormContextProvider = <FormValues extends object>(
  props: FormContextProviderProps<FormValues>
) => {
  const { initialValues, children } = props;

  const [state, dispatch] = useReducer(formReducer, {
    ...formDefaultState,
    initialValues,
    values: initialValues,
  });

  return (
    <FormContext.Provider
      value={{
        state,
        actions: {
          setValue: setFormValue(dispatch),
          reset: resetForm(dispatch),
          submitting: submittingForm(dispatch),
          failed: submittingFailedForm(dispatch),
        },
      }}
    >
      {children(state)}
    </FormContext.Provider>
  );
};
