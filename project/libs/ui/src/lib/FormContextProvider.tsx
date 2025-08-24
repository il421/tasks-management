import { useEffect, useReducer } from "react";
import { FormContext } from "./form.context";
import { formReducer } from "./form.reducer";
import { formDefaultState } from "./form.constants";
import {
  resetForm,
  setErrors,
  setFormValue,
  submittingFailedForm,
  submittingForm,
} from "./form.actions";
import {
  FormActionsTypes,
  FormContextActions,
  FormContextState,
} from "./form.types";

interface FormContextProviderProps<FormValues extends object> {
  initialValues: FormValues;
  onSubmit?: (
    values: FormValues,
    setErrors: FormContextActions<FormValues>["setErrors"]
  ) => Promise<void>;
  children: (state: FormContextState<FormValues>) => React.ReactNode;
}

export const FormContextProvider = <FormValues extends object>(
  props: FormContextProviderProps<FormValues>
) => {
  const { initialValues, children, onSubmit } = props;

  const [state, dispatch] = useReducer(formReducer, {
    ...formDefaultState,
    initialValues,
    values: initialValues,
  });

  // Handle form submitting
  useEffect(() => {
    if (onSubmit && state.isSubmitting) {
      onSubmit(state.values, setErrors(dispatch))
        .then(() => {
          dispatch({ type: FormActionsTypes.Submitting, payload: false });
          dispatch({ type: FormActionsTypes.Failed, payload: false });
        })
        .catch(() => {
          dispatch({ type: FormActionsTypes.Submitting, payload: false });
          dispatch({ type: FormActionsTypes.Failed, payload: true });
        });
    }
  }, [state.isSubmitting]);

  return (
    <FormContext.Provider
      value={{
        state,
        actions: {
          setValue: setFormValue(dispatch),
          reset: resetForm(dispatch),
          submitting: submittingForm(dispatch),
          failed: submittingFailedForm(dispatch),
          setErrors: setErrors(dispatch),
        },
      }}
    >
      {children(state)}
    </FormContext.Provider>
  );
};
