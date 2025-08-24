import { FormActionsTypes, FormContextState } from "./form.types";
import { FormActions } from "./form.types";
import { formDefaultState } from "./form.constants";
import { getIsFieldDirty } from "./form.utils";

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
      const isDirtyField = getIsFieldDirty(
        state.initialValues[action.payload.field],
        action.payload.value
      );

      const newFields = {
        ...state.fields,
        [action.payload.field]: {
          ...state.fields[action.payload.field],
          dirty: isDirtyField,
          error: undefined,
        },
      };

      const isFormDirty =
        Object.values(newFields).some((f) => f.dirty) || isDirtyField;

      return {
        ...state,
        dirty: isFormDirty,
        values: {
          ...state.values,
          [action.payload.field]: action.payload.value,
        },
        fields: newFields,
      };

    case FormActionsTypes.SetErrors:
      const prevFields = Array.from(Object.entries(state.fields));
      const errors = Array.from(Object.entries(action.payload));

      const fields = errors.reduce((acc, field) => {
        const key = field[0];
        return { ...acc, [key]: { ...acc[key], error: action.payload[key] } };
      }, prevFields as FormContextState<FormValues>["fields"]);

      return { ...state, fields };

    default:
      return state;
  }
};
