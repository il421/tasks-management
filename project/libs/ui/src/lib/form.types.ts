export interface FormContextState<FormValues extends Record<string, any>> {
  values: FormValues;
  initialValues: FormValues;
  fields: Record<keyof FormValues, FormFieldState>;
  isSubmitting: boolean;
  isFailedSubmit: boolean;
  dirty: boolean;
}

export interface FormContextActions<FormValues extends Record<string, any>> {
  setValue: (field: keyof FormValues, value: unknown) => void;
  reset: () => void;
  submitting: (value: boolean) => void;
  failed: (value: boolean) => void;
  setErrors: (errors: Partial<Record<keyof FormValues, string | null>>) => void;
}

export interface ITasksFormContext<FormValues extends Record<string, any>> {
  state: FormContextState<FormValues>;
  actions: FormContextActions<FormValues>;
}

export enum FormActionsTypes {
  SetValue = "SET_VALUE",
  Reset = "RESET",
  Submitting = "SUBMITTING",
  Failed = "FAILED",
  SetErrors = "SET_ERRORS",
}

type FormFieldState = {
  dirty?: boolean;
  error?: string | null;
};

export type SetFormValueAction<FormValues extends Record<string, any>> = {
  type: FormActionsTypes.SetValue;
  payload: {
    field: keyof FormValues;
    value: unknown;
  };
};

export type ResetFormAction = {
  type: FormActionsTypes.Reset;
  payload: null;
};

export type SubmittingFormAction = {
  type: FormActionsTypes.Submitting;
  payload: boolean;
};

export type FailedSubmittingFormAction = {
  type: FormActionsTypes.Failed;
  payload: boolean;
};

export type SetErrorsFormAction<FormValues extends Record<string, any>> = {
  type: FormActionsTypes.SetErrors;
  payload: Partial<Record<keyof FormValues, string | null>>;
};

export type FormActions<FormValues extends Record<string, any>> =
  | SetFormValueAction<FormValues>
  | ResetFormAction
  | FailedSubmittingFormAction
  | SubmittingFormAction
  | SetErrorsFormAction<FormValues>;
