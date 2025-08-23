import { FormActionsTypes, FormContextState } from "./form.types";
import { FormActions } from "./form.types";
import { formDefaultState } from "./form.constants";

export const formReducer = <FormValues extends Record<string, any>>(
  state: FormContextState<FormValues>,
  action: FormActions<FormValues>
): FormContextState<FormValues> => {
  switch (action.type) {
    case FormActionsTypes.Submitting:
      return { ...state, isSubmitting: action.payload, isFailedSubmit: false };

    case FormActionsTypes.Failed:
      return { ...state, isFailedSubmit: action.payload, isSubmitting: false };

    case FormActionsTypes.Reset:
      return {
        ...state,
        ...formDefaultState,
        values: state.initialValues,
      } as FormContextState<FormValues>;

    case FormActionsTypes.SetValue:
      const isDirtyField =
        state.values[action.payload.field] !== action.payload.value;

      const isFormDirty =
        Object.values(state.fields).some((f) => f.dirty) || isDirtyField;

      return {
        ...state,
        dirty: isFormDirty,
        values: {
          ...state.values,
          [action.payload.field]: action.payload.value,
        },
        fields: {
          ...state.fields,
          [action.payload.field]: {
            ...state.fields[action.payload.field],
            dirty: isDirtyField,
            error: undefined,
          },
        },
      };

    default:
      return state;
  }
};
